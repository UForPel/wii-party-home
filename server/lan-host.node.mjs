import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import net from 'node:net';
import { once } from 'node:events';
import { WebSocket } from 'ws';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();

async function reserveLoopbackPort() {
  const server = net.createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}

function connect(port, origin) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, {
      headers: origin ? { Origin: origin } : {},
      handshakeTimeout: 1500,
    });
    socket.once('open', () => resolve(socket));
    socket.once('error', reject);
  });
}

async function waitForHttp(url, child) {
  const deadline = Date.now() + 7000;
  let lastError;
  while (Date.now() < deadline) {
    if (child.exitCode !== null || child.signalCode !== null) throw new Error(`LAN host exited before listening (code ${child.exitCode})`);
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(500) });
      if (response.status === 200) return response;
      lastError = new Error(`Unexpected LAN info status ${response.status}`);
    } catch (error) { lastError = error; }
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
  throw new Error(`LAN host did not become ready: ${String(lastError)}`);
}

async function startRealLanHost(t, options = {}) {
  const port = await reserveLoopbackPort();
  const origin = `http://127.0.0.1:${port}`;
  const dataDirectory = options.dataDirectory || await mkdtemp(path.join(os.tmpdir(), 'wii-party-lan-diagnostics-'));
  let credential = null;
  let outputTail = '';
  const child = spawn(process.execPath, ['server/lan-host.mjs'], {
    cwd: ROOT,
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      PORT: String(port),
      WII_PARTY_HOME_DATA_DIR: dataDirectory,
      WII_PARTY_HOME_ALLOWED_ORIGINS: origin,
    },
    // Parse only the ephemeral credential in memory; never retain or print child logs.
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    outputTail = (outputTail + chunk).slice(-4096);
    const lines = outputTail.split('\n');
    for (const line of lines) {
      if (!line.includes('TV host bootstrap credential')) continue;
      const match = line.match(/: ([A-Za-z0-9_-]+)\s*$/);
      if (match) { credential = match[1]; outputTail = ''; break; }
    }
  });
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit');
      child.kill('SIGTERM');
      await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 2500))]);
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
    }
    if (!options.dataDirectory) await rm(dataDirectory, { recursive: true, force: true });
  });
  const response = await waitForHttp(`${origin}/api/lan-info`, child);
  const deadline = Date.now() + 2500;
  while (!credential && Date.now() < deadline) await new Promise((resolve) => setTimeout(resolve, 20));
  if (!credential) throw new Error('LAN host bootstrap credential was not captured in memory');
  return { port, origin, response, child, credential, dataDirectory };
}

test('real LAN host serves only allowlisted read-only diagnostics and no private room or credential data', async (t) => {
  const { response, credential } = await startRealLanHost(t);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.ok((response.headers.get('content-type') || '').includes('application/json'));

  const payload = await response.json();
  assert.deepEqual(Object.keys(payload), ['origins']);
  assert.equal(payload.origins.length, 1);
  assert.deepEqual(Object.keys(payload.origins[0]).sort(), ['label', 'origin', 'shareable', 'source']);
  assert.deepEqual(payload.origins[0], {
    origin: new URL(response.url).origin,
    label: '이 기기 전용',
    shareable: false,
    source: 'configured',
  });

  const serialized = JSON.stringify(payload);
  assert.equal(serialized.includes(credential), false, 'HTTP diagnostics exposed the TV credential');
  for (const forbidden of ['hostCredential', 'credential', 'checkpoint', 'participants', 'seenEvents',
    'sessionGeneration', 'playerId', 'playerSlot', 'eventId', 'outbox']) {
    assert.equal(serialized.includes(forbidden), false, `diagnostics leaked ${forbidden}`);
  }
});

test('real LAN host accepts only its exact configured WebSocket Origin', async (t) => {
  const { port, origin } = await startRealLanHost(t);
  const accepted = await connect(port, origin);
  assert.equal(accepted.readyState, WebSocket.OPEN);
  accepted.close();
  await once(accepted, 'close');

  await assert.rejects(connect(port, 'https://unlisted.invalid'),
    /Unexpected server response: 403|unexpected server response: 403/i);
  await assert.rejects(connect(port, null),
    /Unexpected server response: 403|unexpected server response: 403/i);
});

function createMessageInbox(socket) {
  const messages = [], waiters = [];
  socket.on('message', (raw) => {
    const value = JSON.parse(raw.toString());
    const index = waiters.findIndex((entry) => !entry.type || entry.type === value.type);
    if (index >= 0) waiters.splice(index, 1)[0].resolve(value);
    else messages.push(value);
  });
  return { next(type, timeoutMs = 1800) {
    const index = messages.findIndex((value) => !type || value.type === type);
    if (index >= 0) return Promise.resolve(messages.splice(index, 1)[0]);
    return new Promise((resolve, reject) => {
      const entry = { type, resolve: (value) => { clearTimeout(timer); resolve(value); } };
      const timer = setTimeout(() => { const i = waiters.indexOf(entry); if (i >= 0) waiters.splice(i, 1); reject(new Error('WebSocket message timeout')); }, timeoutMs);
      waiters.push(entry);
    });
  } };
}
async function stopRealLanHost(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, 'exit');
  child.kill('SIGTERM');
  await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 2500))]);
  if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
}

test('real host restart rotates TV credential and restores controller identity, slot, and session generation', async (t) => {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'wii-party-host-restart-'));
  t.after(() => rm(dataDirectory, { recursive: true, force: true }));
  const first = await startRealLanHost(t, { dataDirectory });
  const oldCredential = first.credential;
  const tv1 = await connect(first.port, first.origin);
  const tvInbox1 = createMessageInbox(tv1);
  tv1.send(JSON.stringify({ type: 'join', room: 'RST001', role: 'tv', hostCredential: oldCredential }));
  assert.equal((await tvInbox1.next('joined')).role, 'tv');
  const state = { players: [
    { id: 'player-0', name: 'P0', rolls: [], score: 0 },
    { id: 'player-1', name: 'P1', rolls: [], score: 0 },
  ], activePlayer: 1, frame: 1, ball: 1, pins: 10, complete: false };
  tv1.send(JSON.stringify({ type: 'state_sync', state, revision: 1 }));
  assert.equal((await tvInbox1.next('host_ack')).status, 'synced');
  const phone1 = await connect(first.port, first.origin);
  const phoneInbox1 = createMessageInbox(phone1);
  phone1.send(JSON.stringify({ type: 'join', room: 'RST001', role: 'controller', playerId: 'phone-id-0001', playerName: 'P1' }));
  assert.equal((await phoneInbox1.next('joined')).playerSlot, 0);
  await tvInbox1.next('roster');
  tv1.send(JSON.stringify({ type: 'assign_player', playerId: 'phone-id-0001', playerSlot: 1 }));
  assert.equal((await tvInbox1.next('host_ack')).status, 'assigned');
  phone1.close(); await once(phone1, 'close');
  tv1.close(); await once(tv1, 'close');
  await stopRealLanHost(first.child);

  const second = await startRealLanHost(t, { dataDirectory });
  assert.notEqual(second.credential, oldCredential);
  const staleTv = await connect(second.port, second.origin);
  staleTv.send(JSON.stringify({ type: 'join', room: 'RST001', role: 'tv', hostCredential: oldCredential }));
  const [staleCode] = await once(staleTv, 'close');
  assert.equal(staleCode, 1008);
  const tv2 = await connect(second.port, second.origin);
  const tvInbox2 = createMessageInbox(tv2);
  tv2.send(JSON.stringify({ type: 'join', room: 'RST001', role: 'tv', hostCredential: second.credential }));
  const restored = await tvInbox2.next('joined');
  assert.equal(JSON.stringify(restored).includes(second.credential), false, 'TV WebSocket acknowledgement exposed the credential');
  assert.equal(restored.recoveryStatus, 'restored');
  assert.equal(restored.stateRevision, 1);
  assert.deepEqual(restored.gameState, state);
  assert.equal(restored.roster[0].playerSlot, 1);
  assert.equal(restored.roster[0].connected, false);
  const phone2 = await connect(second.port, second.origin);
  const phoneInbox2 = createMessageInbox(phone2);
  phone2.send(JSON.stringify({ type: 'join', room: 'RST001', role: 'controller', playerId: 'phone-id-0001', playerName: 'P1' }));
  const rejoined = await phoneInbox2.next('joined');
  assert.equal(JSON.stringify(rejoined).includes(second.credential), false, 'controller WebSocket acknowledgement exposed the credential');
  assert.equal(rejoined.playerSlot, 1);
  assert.equal(rejoined.recoveryStatus, 'restored');
  await tvInbox2.next('roster');
  phone2.send(JSON.stringify({ type: 'roll', eventId: 'restart-roll-0001', pins: 2 }));
  const forwarded = await tvInbox2.next('roll');
  assert.equal(JSON.stringify(forwarded).includes(second.credential), false, 'forwarded WebSocket message exposed the credential');
  assert.equal(forwarded.actorId, 'phone-id-0001');
  assert.equal(forwarded.playerSlot, 1);
  assert.equal(forwarded.sessionGeneration, 2);
  const rollAck = await phoneInbox2.next('ack');
  assert.equal(JSON.stringify(rollAck).includes(second.credential), false, 'controller WebSocket ack exposed the credential');
  assert.equal(rollAck.status, 'delivered');
  tv2.send(JSON.stringify({ type: 'close_room' }));
  assert.equal((await tvInbox2.next('host_ack')).status, 'closed');
  const stalePhone = await connect(second.port, second.origin);
  stalePhone.send(JSON.stringify({ type: 'join', room: 'RST001', role: 'controller', playerId: 'phone-id-0001', playerName: 'P1' }));
  const [closedRoomCode] = await once(stalePhone, 'close');
  assert.equal(closedRoomCode, 1008);
  phone2.close(); tv2.close(); stalePhone.close();
});
