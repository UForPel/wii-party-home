import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import net from 'node:net';
import { once } from 'node:events';
import { WebSocket } from 'ws';
import { JSDOM } from 'jsdom';
import { LanClient } from '../src/network/lan-client.ts';
import { mkdtemp, rm, readFile, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createPatternGame } from '../src/game/pattern-recall.ts';
import { CheckpointStore } from './checkpoint-store.mjs';
import { createMultiGameCheckpointEnvelope, stagePatternRecallAction } from './pattern-recall-lan-contract.mjs';
import { validateRegistrySnapshot } from './room-registry.mjs';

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

async function waitForOutput(host, marker, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (host.output().includes(marker)) return host.output();
    if (host.child.exitCode !== null || host.child.signalCode !== null) {
      throw new Error('LAN host exited before expected diagnostic event');
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error('Timed out waiting for safe host diagnostic event: ' + marker);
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
  return { port, origin, response, child, credential, dataDirectory, output: () => outputTail };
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
  return { next(type, timeoutMs = 1800, label = type || 'any message') {
    const index = messages.findIndex((value) => !type || value.type === type);
    if (index >= 0) return Promise.resolve(messages.splice(index, 1)[0]);
    return new Promise((resolve, reject) => {
      const entry = { type, resolve: (value) => { clearTimeout(timer); resolve(value); } };
      const timer = setTimeout(() => { const i = waiters.indexOf(entry); if (i >= 0) waiters.splice(i, 1); reject(new Error(`WebSocket message timeout waiting for ${label}`)); }, timeoutMs);
      waiters.push(entry);
    });
  } };
}
async function closeSocket(socket) {
  if (!socket || socket.readyState >= WebSocket.CLOSING) return;
  const closed = once(socket, 'close');
  socket.close();
  await closed;
}
async function stopRealLanHost(child) {
  if (child.exitCode === null && child.signalCode === null) {
    const exited = once(child, 'exit');
    child.kill('SIGTERM');
    await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 2500))]);
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
  }
  assert.equal(child.exitCode, 0, 'LAN host must complete its graceful SIGTERM shutdown');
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
  const firstRoster = await phoneInbox1.next('roster');
  assert.deepEqual(firstRoster.roster.map((entry) => ({ id: entry.id, playerSlot: entry.playerSlot, connected: entry.connected })),
    [{ id: 'phone-id-0001', playerSlot: 0, connected: true }]);
  const firstJoined = await phoneInbox1.next('joined');
  assert.equal(firstJoined.participantId, 'phone-id-0001');
  assert.equal(firstJoined.playerSlot, 0);
  assert.equal(firstJoined.stateRevision, 1);
  assert.deepEqual(firstJoined.gameState, state);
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
  const reconnectRoster = await phoneInbox2.next('roster');
  assert.deepEqual(reconnectRoster.roster.map((entry) => ({ id: entry.id, playerSlot: entry.playerSlot, connected: entry.connected })),
    [{ id: 'phone-id-0001', playerSlot: 1, connected: true }]);
  const rejoined = await phoneInbox2.next('joined');
  assert.equal(JSON.stringify(rejoined).includes(second.credential), false, 'controller WebSocket acknowledgement exposed the credential');
  assert.equal(rejoined.participantId, 'phone-id-0001');
  assert.equal(rejoined.playerSlot, 1);
  assert.equal(rejoined.stateRevision, 1);
  assert.deepEqual(rejoined.gameState, state);
  assert.equal(rejoined.recoveryStatus, 'restored');
  await tvInbox2.next('roster');

  tv2.send(JSON.stringify({ type: 'state_sync', state, revision: 1 }));
  const staleSync = await tvInbox2.next('host_ack');
  assert.equal(staleSync.status, 'rejected');
  assert.equal(staleSync.reason, 'stale_state');
  await assert.rejects(phoneInbox2.next('game_state', 120, 'no stale game_state broadcast'));

  tv2.send(JSON.stringify({ type: 'state_sync', state, revision: 2 }));
  assert.equal((await tvInbox2.next('host_ack')).status, 'synced');
  const freshSync = await phoneInbox2.next('game_state');
  assert.equal(freshSync.revision, 2);
  assert.deepEqual(freshSync.state, state);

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


test('real OS host restart delivers a schema-v2 pending event once and clears it only after matching TV revision/event acknowledgement', async (t) => {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'wii-party-pattern-outbox-process-'));
  t.after(() => rm(dataDirectory, { recursive: true, force: true }));
  const checkpointPath = path.join(dataDirectory, 'lan-checkpoint.json');
  const historyPath = checkpointPath + '.restore-history.jsonl';
  const historyBytes = Buffer.from([0x7b, 0x22, 0x68, 0x69, 0x73, 0x74, 0x6f, 0x72, 0x79, 0x22, 0x3a, 0x5b, 0x31, 0x2c, 0x32, 0x5d, 0x7d, 0x0a, 0xff, 0x00]);
  await writeFile(historyPath, historyBytes);

  const participantId = 'controller-identity-1';
  const eventId = 'pending-event-0001';
  const patternState = createPatternGame(['P1'], 42, 1);
  const staged = stagePatternRecallAction({
    state: patternState, revision: 0, pendingAction: null, processedEvents: [],
  }, {
    eventId, actorId: participantId, playerSlot: 0, sessionGeneration: 1,
    expectedRevision: 0, action: { type: 'begin' },
  });
  assert.equal(staged.status, 'staged');
  const bowlingState = { players: [{ id: 'bowler-1', name: 'Bowler', rolls: [], score: 0 }],
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
  const unknownGame = { gameId: 'future-mini-game', gameSchemaVersion: 7,
    opaquePayload: { nested: [1, 'preserve-exactly', { flag: true }], futureToken: 'v7-payload' } };
  const bowlingGame = { gameId: 'bowling', gameSchemaVersion: 1, state: bowlingState, revision: 3,
    pendingAction: null, processedEvents: [], legacyEventIds: ['bowling-event-01'] };
  const initial = createMultiGameCheckpointEnvelope({
    savedAt: new Date().toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'v0.42-process-restart-fixture', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{
      code: 'PROC42', lastActivityAt: Date.now(),
      participants: [{ id: participantId, name: 'P1', playerSlot: 0, sessionGeneration: 1 }],
      games: [
        bowlingGame,
        { gameId: 'pattern-recall', gameSchemaVersion: 1, state: patternState, revision: 0,
          pendingAction: staged.snapshot.pendingAction, pendingDelivery: null, processedEvents: [],
          playerAssignments: [{ participantId, playerSlot: 0 }] },
        unknownGame,
      ],
    }],
  });
  const seedStore = new CheckpointStore(checkpointPath);
  seedStore.saveMultiGame(initial, { explicitOptIn: true });
  const originalUnknown = JSON.parse(JSON.stringify(unknownGame));
  const originalBowling = JSON.parse(JSON.stringify(bowlingGame));

  // First real OS process restores and applies the durable intent, but the TV does not
  // acknowledge it. The committed delivery marker must survive this process exit.
  const first = await startRealLanHost(t, { dataDirectory });
  const firstTv = await connect(first.port, first.origin);
  const firstInbox = createMessageInbox(firstTv);
  firstTv.send(JSON.stringify({ type: 'join', room: 'PROC42', role: 'tv', hostCredential: first.credential }));
  await firstInbox.next('joined');
  const firstDelivery = await firstInbox.next('pattern_recall_state', 1800, 'first-process delivery');
  assert.equal(firstDelivery.eventId, eventId);
  assert.equal(firstDelivery.revision, 1);
  assert.equal(firstDelivery.requiresApplyAck, true);
  // Simulate an applied state whose TV acknowledgement is lost. The real child
  // process must retry a bounded number of times, then retain the durable marker.
  const firstOutput = await waitForOutput(first, '"event":"pattern_recall_delivery_retry_exhausted"');
  const firstDiagnostics = firstOutput.split('\n').filter((line) => line.startsWith('{'))
    .map((line) => { try { return JSON.parse(line); } catch { return null; } }).filter(Boolean);
  const retryEvents = firstDiagnostics.filter((entry) => entry.event === 'pattern_recall_delivery_retry_sent');
  assert.deepEqual(retryEvents.map((entry) => entry.attempt), [1, 2, 3, 4]);
  const exhausted = firstDiagnostics.find((entry) => entry.event === 'pattern_recall_delivery_retry_exhausted');
  assert.equal(exhausted.attempts, 4);
  assert.equal(exhausted.metrics.deliveryRetryExhaustions, 1);
  // All retransmissions carry the same committed revision/event, never a new apply.
  for (let attempt = 2; attempt <= 5; attempt += 1) {
    const retryFrame = await firstInbox.next('pattern_recall_state', 1800, 'bounded retry frame ' + attempt);
    assert.equal(retryFrame.eventId, eventId);
    assert.equal(retryFrame.revision, 1);
    assert.equal(retryFrame.deliveryAttempt, attempt);
    assert.equal(retryFrame.requiresApplyAck, true);
  }
  // Retry exhaustion is not data loss: the same pending marker remains on disk.
  let persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  let persistedPattern = persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall');
  assert.equal(persistedPattern.pendingDelivery.eventId, eventId);
  assert.equal(persistedPattern.pendingDelivery.revision, 1);
  assert.equal(persistedPattern.pendingAction, null);
  await stopRealLanHost(first.child);
  assert.match(first.output(), /"event":"host_shutdown_started"/);
  assert.match(first.output(), /"scheduledDeliveryRetries":0/);
  assert.match(first.output(), /"cancelledDeliveryRetries":0/);
  assert.match(first.output(), /"event":"host_shutdown_complete"/);
  assert.match(first.output(), /"closedSockets":1/);
  assert.match(first.output(), /"pendingDeliveries":1/);
  assert.match(first.output(), /"deliveryRetryExhaustions":1/);
  assert.equal(first.output().includes(first.credential), false, 'shutdown observability exposed the TV credential');
  const firstStructuredOutput = first.output().split('\n').filter((line) => line.startsWith('{')).join('\n');
  for (const forbidden of [eventId, participantId, 'PROC42', 'hostCredential', 'checkpoint']) {
    assert.equal(firstStructuredOutput.includes(forbidden), false, 'recovery diagnostics leaked ' + forbidden);
  }
  assert.deepEqual(await readFile(historyPath), historyBytes);

  // Second OS process uses the exact same directory. A wrong revision or event ID
  // cannot clear the pending delivery. Only the exact TV appliedEventId is accepted.
  const second = await startRealLanHost(t, { dataDirectory });
  assert.notEqual(second.credential, first.credential);
  const tv = await connect(second.port, second.origin);
  const tvInbox = createMessageInbox(tv);
  tv.send(JSON.stringify({ type: 'join', room: 'PROC42', role: 'tv', hostCredential: second.credential }));
  const joined = await tvInbox.next('joined');
  assert.equal(joined.recoveryStatus, 'restored');
  const recovered = await tvInbox.next('pattern_recall_state', 1800, 'second-process delivery replay');
  assert.equal(recovered.eventId, eventId);
  assert.equal(recovered.revision, 1);
  assert.equal(recovered.requiresApplyAck, true);

  // Controller sockets are never TV acknowledgement authorities.
  const staleController = await connect(second.port, second.origin);
  const staleControllerInbox = createMessageInbox(staleController);
  staleController.send(JSON.stringify({ type: 'join', room: 'PROC42', role: 'controller',
    playerId: participantId, playerName: 'P1' }));
  await staleControllerInbox.next('joined');
  staleController.send(JSON.stringify({ type: 'pattern_recall_state_applied',
    revision: 1, appliedEventId: eventId }));
  const staleAckAttempt = await staleControllerInbox.next('pattern_recall_delivery_ack');
  assert.equal(staleAckAttempt.status, 'rejected');
  assert.equal(staleAckAttempt.reason, 'tv_membership_required');
  persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  assert.equal(persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall').pendingDelivery.eventId, eventId);
  await closeSocket(staleController);

  persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  persistedPattern = persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall');
  assert.equal(persistedPattern.pendingDelivery.eventId, eventId);

  tv.send(JSON.stringify({ type: 'pattern_recall_state_applied', revision: 0, appliedEventId: eventId }));
  const wrongRevision = await tvInbox.next('pattern_recall_delivery_ack');
  assert.equal(wrongRevision.status, 'rejected');
  assert.equal(wrongRevision.reason, 'delivery_ack_mismatch');
  persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  assert.equal(persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall').pendingDelivery.eventId, eventId);

  tv.send(JSON.stringify({ type: 'pattern_recall_state_applied', revision: 1, appliedEventId: 'different-event-0001' }));
  const wrongEvent = await tvInbox.next('pattern_recall_delivery_ack');
  assert.equal(wrongEvent.status, 'rejected');
  persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  assert.equal(persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall').pendingDelivery.eventId, eventId);

  tv.send(JSON.stringify({ type: 'pattern_recall_state_applied', revision: 1, appliedEventId: eventId }));
  const accepted = await tvInbox.next('pattern_recall_delivery_ack');
  assert.equal(accepted.status, 'acknowledged');
  assert.equal(accepted.eventId, eventId);
  assert.equal(accepted.revision, 1);
  // An exact duplicate acknowledgement after durable clear is idempotent.
  tv.send(JSON.stringify({ type: 'pattern_recall_state_applied', revision: 1, appliedEventId: eventId }));
  assert.equal((await tvInbox.next('pattern_recall_delivery_ack')).status, 'already_cleared');
  // The queued controller recovery now resumes and can only replay the exact
  // already-committed revision/eventId after the TV acknowledgement is accepted.
  const staleRecoveryReplay = await tvInbox.next('pattern_recall_state', 1800, 'queued stale-controller recovery replay');
  assert.equal(staleRecoveryReplay.revision, 1);
  assert.equal(staleRecoveryReplay.eventId, eventId);
  persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  persistedPattern = persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall');
  assert.equal(persistedPattern.pendingDelivery, null);
  assert.equal(persistedPattern.processedEvents.filter((entry) => entry.eventId === eventId).length, 1);
  assert.equal(persistedPattern.revision, 1);
  assert.deepEqual(persisted.rooms[0].games.find((game) => game.gameId === 'bowling'), originalBowling);
  assert.deepEqual(persisted.rooms[0].games.find((game) => game.gameId === 'future-mini-game'), originalUnknown);
  assert.deepEqual(await readFile(historyPath), historyBytes);
  const secondOutput = second.output();
  assert.ok(secondOutput.includes('pattern_recall_delivery_ack_rejected'));
  assert.ok(secondOutput.includes('pattern_recall_delivery_acknowledged'));
  assert.ok(secondOutput.includes('pattern_recall_delivery_ack_duplicate'));
  for (const forbidden of [eventId, participantId, 'PROC42', second.credential]) {
    assert.equal(secondOutput.includes(forbidden), false, 'recovery diagnostics leaked private process data');
  }

  // Rejoining the same identity creates generation 3. The previous transport
  // is closed and cannot submit an action; the replacement generation is used.
  const controller = await connect(second.port, second.origin);
  const controllerInbox = createMessageInbox(controller);
  controller.send(JSON.stringify({ type: 'join', room: 'PROC42', role: 'controller',
    playerId: participantId, playerName: 'P1' }));
  await controllerInbox.next('joined');
  const secondReplay = await tvInbox.next('pattern_recall_state', 1800, 'generation-3 controller recovery replay');
  assert.equal(secondReplay.revision, 1);
  assert.equal(secondReplay.eventId, eventId);
  assert.equal((await controllerInbox.next('pattern_recall_ack')).status, 'replayed');
  assert.equal(staleController.readyState, WebSocket.CLOSED);
  controller.send(JSON.stringify({ type: 'pattern_recall_action', eventId: 'session-generation-0003',
    expectedRevision: 1, action: { type: 'choose', tile: patternState.sequence[0] } }));
  const nextState = await tvInbox.next('pattern_recall_state', 1800, 'generation-3 committed action state');
  assert.equal(nextState.revision, 2);
  assert.equal(nextState.eventId, 'session-generation-0003');
  controller.send(JSON.stringify({ type: 'pattern_recall_state_applied',
    revision: 2, appliedEventId: 'session-generation-0003' }));
  const controllerAckAttempt = await controllerInbox.next('pattern_recall_delivery_ack');
  assert.equal(controllerAckAttempt.status, 'rejected');
  assert.equal(controllerAckAttempt.reason, 'tv_membership_required');
  persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  assert.equal(persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall').pendingDelivery.eventId, 'session-generation-0003');

  tv.send(JSON.stringify({ type: 'pattern_recall_state_applied',
    revision: 2, appliedEventId: 'session-generation-0003' }));
  assert.equal((await tvInbox.next('pattern_recall_delivery_ack')).status, 'acknowledged');
  assert.equal((await controllerInbox.next('pattern_recall_ack')).status, 'committed');
  persisted = JSON.parse(await readFile(checkpointPath, 'utf8'));
  persistedPattern = persisted.rooms[0].games.find((game) => game.gameId === 'pattern-recall');
  assert.equal(persistedPattern.revision, 2);
  assert.equal(persistedPattern.pendingDelivery, null);
  assert.equal(persistedPattern.processedEvents.filter((entry) => entry.eventId === eventId).length, 1);
  assert.equal(persistedPattern.processedEvents.find((entry) => entry.eventId === 'session-generation-0003').sessionGeneration, 3);
  assert.deepEqual(await readFile(historyPath), historyBytes);
  await closeSocket(controller);
  await closeSocket(tv);
  // Stop the second host before temporary storage teardown to avoid a race
  // between its final checkpoint activity and recursive directory removal.
  await stopRealLanHost(second.child);
});


test('real host controller reconnect race preserves the replacement socket after the stale socket closes', async (t) => {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'wii-party-controller-race-'));
  t.after(() => rm(dataDirectory, { recursive: true, force: true }));
  const host = await startRealLanHost(t, { dataDirectory });

  let tv, oldController, replacement;
  // Close every client socket even when an assertion fails. Otherwise a failed
  // integration test can keep node:test alive until the CI job timeout.
  t.after(async () => {
    await closeSocket(replacement);
    await closeSocket(oldController);
    await closeSocket(tv);
  });

  tv = await connect(host.port, host.origin);
  const tvInbox = createMessageInbox(tv);
  tv.send(JSON.stringify({ type: 'join', room: 'RACE01', role: 'tv', hostCredential: host.credential }));
  await tvInbox.next('joined');
  tv.send(JSON.stringify({ type: 'pattern_recall_initialize' }));
  await tvInbox.next('pattern_recall_state');
  assert.equal((await tvInbox.next('pattern_recall_ack')).status, 'initialized');

  oldController = await connect(host.port, host.origin);
  const oldInbox = createMessageInbox(oldController);
  oldController.send(JSON.stringify({ type: 'join', room: 'RACE01', role: 'controller',
    playerId: 'race-controller-01', playerName: 'P1' }));
  await oldInbox.next('joined');
  await tvInbox.next('roster');
  // The first controller join replays revision 0 to the TV. Consume it now so
  // the later reconnect assertion cannot mistake this queued frame for a new action.
  const firstControllerReplay = await tvInbox.next('pattern_recall_state');
  assert.equal(firstControllerReplay.revision, 0);
  assert.equal(firstControllerReplay.eventId, 'pattern-init-race01');
  tv.send(JSON.stringify({ type: 'pattern_recall_assign_player',
    participantId: 'race-controller-01', playerSlot: 0 }));
  assert.equal((await tvInbox.next('pattern_recall_assignment_ack')).status, 'assigned');

  // Close the old transport first, then reconnect the same browser identity.
  // The RoomRegistry unit suite separately invokes the stale close callback again
  // after generation 2 is installed to prove that it cannot disconnect the replacement.
  await closeSocket(oldController);
  await tvInbox.next('roster');
  assert.equal(oldController.readyState, WebSocket.CLOSED);

  replacement = await connect(host.port, host.origin);
  const replacementInbox = createMessageInbox(replacement);
  replacement.send(JSON.stringify({ type: 'join', room: 'RACE01', role: 'controller',
    playerId: 'race-controller-01', playerName: 'P1' }));
  const joined = await replacementInbox.next('joined');
  assert.equal(joined.role, 'controller');
  await tvInbox.next('roster');
  // The TV-authorized player assignment survives controller reconnect; the
  // reconnect must replay current state without implicitly changing the slot.
  const reconnectState = await tvInbox.next('pattern_recall_state');
  assert.equal(reconnectState.revision, 0);

  replacement.send(JSON.stringify({ type: 'pattern_recall_action', eventId: 'race-action-0001',
    expectedRevision: 0, action: { type: 'begin' } }));
  const applied = await tvInbox.next('pattern_recall_state');
  assert.equal(applied.revision, 1);
  assert.equal(applied.eventId, 'race-action-0001');
  // The server commits the action before delivery; only an exact TV apply
  // acknowledgement releases the controller completion acknowledgement.
  tv.send(JSON.stringify({ type: 'pattern_recall_state_applied',
    revision: applied.revision, appliedEventId: applied.eventId }));
  assert.equal((await tvInbox.next('pattern_recall_delivery_ack')).status, 'acknowledged');
  assert.equal((await replacementInbox.next('pattern_recall_ack')).status, 'committed');

  const checkpoint = JSON.parse(await readFile(path.join(dataDirectory, 'lan-checkpoint.json'), 'utf8'));
  const participant = checkpoint.rooms[0].participants.find((entry) => entry.id === 'race-controller-01');
  assert.equal(participant.sessionGeneration, 2);
  assert.equal(checkpoint.rooms[0].games.find((game) => game.gameId === 'pattern-recall').revision, 1);
  // Stop the second child process before the shared temporary directory is
  // removed; otherwise teardown can race the host's final checkpoint writes.
  await closeSocket(replacement);
  await closeSocket(tv);
  await stopRealLanHost(host.child);
  assert.match(host.output(), /"event":"host_shutdown_complete"/);
  assert.equal(host.output().includes(host.credential), false);
});

test('real OS LAN host serializes concurrent multi-controller reconnects without identity or player-slot collisions', async (t) => {
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'wii-party-multi-reconnect-'));
  t.after(() => rm(dataDirectory, { recursive: true, force: true }));
  const host = await startRealLanHost(t, { dataDirectory });
  const tv = await connect(host.port, host.origin);
  const tvInbox = createMessageInbox(tv);
  const state = {
    players: Array.from({ length: 3 }, (_, index) => ({
      id: 'player-' + index, name: 'P' + (index + 1), rolls: [], score: 0,
    })),
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false,
  };
  const initialIds = ['phone-identity-01', 'phone-identity-02'];
  const initialSockets = [];
  const replacementSockets = [];
  let newIdentitySocket;
  t.after(async () => {
    await Promise.all([...replacementSockets, newIdentitySocket, ...initialSockets, tv].map(closeSocket));
  });

  tv.send(JSON.stringify({ type: 'join', room: 'MULTI01', role: 'tv', hostCredential: host.credential }));
  assert.equal((await tvInbox.next('joined')).role, 'tv');
  tv.send(JSON.stringify({ type: 'state_sync', state, revision: 1 }));
  assert.equal((await tvInbox.next('host_ack')).status, 'synced');

  const initialConnections = await Promise.all(initialIds.map(async (playerId) => {
    const socket = await connect(host.port, host.origin);
    initialSockets.push(socket);
    const inbox = createMessageInbox(socket);
    socket.send(JSON.stringify({ type: 'join', room: 'MULTI01', role: 'controller', playerId, playerName: playerId }));
    const roster = await inbox.next('roster');
    const joined = await inbox.next('joined');
    assert.equal(roster.roster.find((entry) => entry.id === playerId)?.connected, true);
    return { socket, inbox, joined };
  }));
  await tvInbox.next('roster');
  await tvInbox.next('roster');
  assert.deepEqual(initialConnections.map((entry) => entry.joined.playerSlot), [0, 1]);

  tv.send(JSON.stringify({ type: 'assign_player', playerId: initialIds[1], playerSlot: 2 }));
  assert.equal((await tvInbox.next('host_ack')).status, 'assigned');
  await tvInbox.next('roster');
  await Promise.all(initialSockets.map(closeSocket));
  await tvInbox.next('roster');
  await tvInbox.next('roster');

  // A replacement browser identity claims only the genuinely free slot; the
  // disconnected identities retain their reserved slots for simultaneous return.
  newIdentitySocket = await connect(host.port, host.origin);
  const newIdentityInbox = createMessageInbox(newIdentitySocket);
  newIdentitySocket.send(JSON.stringify({ type: 'join', room: 'MULTI01', role: 'controller',
    playerId: 'phone-identity-03', playerName: 'Replacement profile' }));
  const newIdentityRoster = await newIdentityInbox.next('roster');
  const newIdentityJoined = await newIdentityInbox.next('joined');
  assert.equal(newIdentityRoster.roster.find((entry) => entry.id === 'phone-identity-03')?.connected, true);
  assert.equal(newIdentityJoined.playerSlot, 1);
  await tvInbox.next('roster');

  const concurrent = await Promise.all(initialIds.map(async (playerId) => {
    const socket = await connect(host.port, host.origin);
    replacementSockets.push(socket);
    const inbox = createMessageInbox(socket);
    socket.send(JSON.stringify({ type: 'join', room: 'MULTI01', role: 'controller', playerId, playerName: playerId }));
    const roster = await inbox.next('roster');
    const joined = await inbox.next('joined');
    assert.equal(roster.roster.find((entry) => entry.id === playerId)?.connected, true);
    return { socket, inbox, joined };
  }));
  await tvInbox.next('roster');
  await tvInbox.next('roster');
  assert.deepEqual(concurrent.map((entry) => entry.joined.playerSlot), [0, 2]);
  assert.deepEqual([...concurrent.map((entry) => entry.joined.playerSlot), newIdentityJoined.playerSlot].sort(), [0, 1, 2]);
  assert.deepEqual(concurrent.map((entry) => entry.joined.stateRevision), [1, 1]);
  for (const entry of concurrent) {
    let visible = entry.joined.roster.filter((participant) => participant.connected).map((participant) => participant.id).sort();
    // The first concurrent join may legitimately snapshot a roster before the
    // second join is processed; its subsequent roster event must converge.
    while (visible.length < 3) {
      const update = await entry.inbox.next('roster');
      visible = update.roster.filter((participant) => participant.connected).map((participant) => participant.id).sort();
    }
    assert.deepEqual(visible, ['phone-identity-01', 'phone-identity-02', 'phone-identity-03']);
  }

  // The next authoritative revision reaches every simultaneously connected
  // controller; a duplicate/old revision is rejected and never rebroadcast.
  const nextState = { ...state, activePlayer: 2, ball: 2, pins: 7 };
  tv.send(JSON.stringify({ type: 'state_sync', state: nextState, revision: 2 }));
  assert.equal((await tvInbox.next('host_ack')).status, 'synced');
  const freshStates = await Promise.all([
    ...concurrent.map((entry) => entry.inbox.next('game_state')),
    newIdentityInbox.next('game_state'),
  ]);
  assert.deepEqual(freshStates.map((entry) => entry.revision), [2, 2, 2]);
  assert.ok(freshStates.every((entry) => entry.state.activePlayer === 2));

  tv.send(JSON.stringify({ type: 'state_sync', state, revision: 2 }));
  const stale = await tvInbox.next('host_ack');
  assert.equal(stale.status, 'rejected');
  assert.equal(stale.reason, 'stale_state');
  await Promise.all([
    ...concurrent.map((entry) => assert.rejects(entry.inbox.next('game_state', 120, 'no stale revision broadcast'))),
    assert.rejects(newIdentityInbox.next('game_state', 120, 'no stale revision broadcast')),
  ]);

  const checkpoint = JSON.parse(await readFile(path.join(dataDirectory, 'lan-checkpoint.json'), 'utf8'));
  const participants = checkpoint.rooms[0].participants;
  assert.deepEqual(participants.map((entry) => [entry.id, entry.playerSlot, entry.sessionGeneration])
    .sort((a, b) => a[0].localeCompare(b[0])), [
    ['phone-identity-01', 0, 2],
    ['phone-identity-02', 2, 2],
    ['phone-identity-03', 1, 1],
  ]);
  assert.equal(checkpoint.rooms[0].stateRevision, 2);
});


test('independent browser profiles reconnect concurrently and converge on host identity, slots, and revisions', async (t) => {
  const host = await startRealLanHost(t);
  const tv = await connect(host.port, host.origin);
  const tvInbox = createMessageInbox(tv);
  tv.send(JSON.stringify({ type: 'join', room: 'BROW67', role: 'tv', hostCredential: host.credential }));
  await tvInbox.next('joined');
  const initialState = {
    players: Array.from({ length: 3 }, (_, index) => ({ id: 'player-' + index, name: 'P' + (index + 1), rolls: [], score: 0 })),
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false,
  };
  tv.send(JSON.stringify({ type: 'state_sync', state: initialState, revision: 1 }));
  assert.equal((await tvInbox.next('host_ack')).status, 'synced');

  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const profiles = [
    new JSDOM('', { url: host.origin }),
    new JSDOM('', { url: host.origin }),
  ];
  const makeProfile = (profile) => {
    Object.defineProperty(globalThis, 'window', { configurable: true, writable: true, value: profile.window });
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: profile.window.localStorage });
    const messages = [], history = [], waiters = [], sockets = [];
    const inbox = {
      history,
      push(value) {
        messages.push(value);
        history.push(value);
        const index = waiters.findIndex((entry) => entry.type === value.type);
        if (index >= 0) waiters.splice(index, 1)[0].resolve(value);
      },
      next(type, timeoutMs = 1800) {
        const index = messages.findIndex((value) => value.type === type);
        if (index >= 0) return Promise.resolve(messages.splice(index, 1)[0]);
        return new Promise((resolve, reject) => {
          const entry = { type, resolve: (value) => { clearTimeout(timer); resolve(value); } };
          const timer = setTimeout(() => {
            const index = waiters.indexOf(entry);
            if (index >= 0) waiters.splice(index, 1);
            reject(new Error('Browser profile timed out waiting for ' + type));
          }, timeoutMs);
          waiters.push(entry);
        });
      },
      drain(type) {
        for (let index = messages.length - 1; index >= 0; index -= 1) {
          if (messages[index].type === type) messages.splice(index, 1);
        }
      },
    };
    const client = new LanClient('BROW67', 'controller', (value) => inbox.push(value), () => {}, (url) => {
      const socket = new WebSocket(url, { origin: host.origin });
      sockets.push(socket);
      return socket;
    });
    return { client, inbox, sockets, profile };
  };
  const profileA = makeProfile(profiles[0]);
  const profileAId = profiles[0].window.localStorage.getItem('wii-party-home.controller-id');
  const profileB = makeProfile(profiles[1]);
  const profileBId = profiles[1].window.localStorage.getItem('wii-party-home.controller-id');
  if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow); else delete globalThis.window;
  if (previousStorage) Object.defineProperty(globalThis, 'localStorage', previousStorage); else delete globalThis.localStorage;
  assert.ok(profileAId && profileBId && profileAId !== profileBId,
    'separate browser profile storage must create distinct stable controller identities');

  t.after(async () => {
    profileA.client.close();
    profileB.client.close();
    await Promise.all([...profileA.sockets, ...profileB.sockets].map(closeSocket));
    await closeSocket(tv);
    for (const profile of profiles) profile.window.close();
  });

  // Establish durable identities and player slots in two isolated browser profiles.
  profileA.client.start();
  const firstARoster = await profileA.inbox.next('roster');
  const firstAJoined = await profileA.inbox.next('joined');
  profileB.client.start();
  const firstBRoster = await profileB.inbox.next('roster');
  const firstBJoined = await profileB.inbox.next('joined');
  assert.equal(firstAJoined.participantId, profileAId);
  assert.equal(firstBJoined.participantId, profileBId);
  assert.notEqual(firstAJoined.playerSlot, firstBJoined.playerSlot);
  const initialConvergence = await profileA.inbox.next('roster');
  assert.equal(initialConvergence.roster.find((entry) => entry.id === profileBId)?.connected, true);
  assert.equal(firstARoster.roster.find((entry) => entry.id === profileAId)?.connected, true);
  assert.equal(firstBRoster.roster.find((entry) => entry.id === profileBId)?.connected, true);

  // Reassign one controller, then disconnect both profiles before a simultaneous return.
  tv.send(JSON.stringify({ type: 'assign_player', playerId: profileAId, playerSlot: 2 }));
  assert.equal((await tvInbox.next('host_ack')).status, 'assigned');
  const assignedRosterA = await profileA.inbox.next('roster');
  const assignedRosterB = await profileB.inbox.next('roster');
  assert.equal(assignedRosterA.roster.find((entry) => entry.id === profileAId)?.playerSlot, 2);
  assert.equal(assignedRosterB.roster.find((entry) => entry.id === profileAId)?.playerSlot, 2);

  const firstCloseA = Promise.all(profileA.sockets.map((socket) => once(socket, 'close')));
  const firstCloseB = Promise.all(profileB.sockets.map((socket) => once(socket, 'close')));
  profileA.client.close();
  profileB.client.close();
  await Promise.all([firstCloseA, firstCloseB]);
  profileA.inbox.drain('roster');
  profileB.inbox.drain('roster');

  const historyStartA = profileA.inbox.history.length;
  const historyStartB = profileB.inbox.history.length;
  profileA.client.start();
  profileB.client.start();
  const reconnectRosterA = await profileA.inbox.next('roster');
  const reconnectJoinedA = await profileA.inbox.next('joined');
  const reconnectRosterB = await profileB.inbox.next('roster');
  const reconnectJoinedB = await profileB.inbox.next('joined');

  assert.deepEqual(profileA.inbox.history.slice(historyStartA, historyStartA + 2).map((entry) => entry.type), ['roster', 'joined']);
  assert.deepEqual(profileB.inbox.history.slice(historyStartB, historyStartB + 2).map((entry) => entry.type), ['roster', 'joined']);
  assert.equal(reconnectJoinedA.participantId, profileAId);
  assert.equal(reconnectJoinedB.participantId, profileBId);
  assert.equal(reconnectJoinedA.playerSlot, 2);
  assert.equal(reconnectJoinedB.playerSlot, firstBJoined.playerSlot);

  const snapshotCounts = [
    reconnectJoinedA.roster.filter((entry) => entry.connected).length,
    reconnectJoinedB.roster.filter((entry) => entry.connected).length,
  ].sort((a, b) => a - b);
  assert.deepEqual(snapshotCounts, [1, 2],
    'concurrent joined messages are point-in-time snapshots and may differ by one processed join');

  const convergedA = reconnectJoinedA.roster.filter((entry) => entry.connected).length === 2
    ? reconnectJoinedA.roster : (await profileA.inbox.next('roster')).roster;
  const convergedB = reconnectJoinedB.roster.filter((entry) => entry.connected).length === 2
    ? reconnectJoinedB.roster : (await profileB.inbox.next('roster')).roster;
  for (const roster of [convergedA, convergedB]) {
    assert.deepEqual(roster.filter((entry) => entry.connected).map((entry) => entry.id).sort(), [profileAId, profileBId].sort());
  }
  assert.equal(reconnectRosterA.roster.find((entry) => entry.id === profileAId)?.connected, true);
  assert.equal(reconnectRosterB.roster.find((entry) => entry.id === profileBId)?.connected, true);

  const nextState = { ...initialState, activePlayer: 2, ball: 2, pins: 7 };
  tv.send(JSON.stringify({ type: 'state_sync', state: nextState, revision: 2 }));
  assert.equal((await tvInbox.next('host_ack')).status, 'synced');
  const freshStates = await Promise.all([profileA.inbox.next('game_state'), profileB.inbox.next('game_state')]);
  assert.deepEqual(freshStates.map((entry) => entry.revision), [2, 2]);
  assert.ok(freshStates.every((entry) => entry.state.activePlayer === 2));

  tv.send(JSON.stringify({ type: 'state_sync', state: initialState, revision: 2 }));
  const staleAck = await tvInbox.next('host_ack');
  assert.deepEqual({ status: staleAck.status, reason: staleAck.reason }, { status: 'rejected', reason: 'stale_state' });
  await Promise.all([
    assert.rejects(profileA.inbox.next('game_state', 140), /timed out/),
    assert.rejects(profileB.inbox.next('game_state', 140), /timed out/),
  ]);
});
