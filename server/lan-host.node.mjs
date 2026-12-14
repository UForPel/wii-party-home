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

async function startRealLanHost(t) {
  const port = await reserveLoopbackPort();
  const origin = `http://127.0.0.1:${port}`;
  const dataDirectory = await mkdtemp(path.join(os.tmpdir(), 'wii-party-lan-diagnostics-'));
  const child = spawn(process.execPath, ['server/lan-host.mjs'], {
    cwd: ROOT,
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      PORT: String(port),
      WII_PARTY_HOME_DATA_DIR: dataDirectory,
      WII_PARTY_HOME_ALLOWED_ORIGINS: origin,
    },
    // The host intentionally prints its ephemeral TV credential to its own console.
    // Keep child output private; these integration tests must never echo credentials.
    stdio: ['ignore', 'ignore', 'ignore'],
  });
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit');
      child.kill('SIGTERM');
      await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 2500))]);
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
    }
    await rm(dataDirectory, { recursive: true, force: true });
  });
  const response = await waitForHttp(`${origin}/api/lan-info`, child);
  return { port, origin, response };
}

test('real LAN host serves only allowlisted read-only diagnostics and no private room or credential data', async (t) => {
  const { response } = await startRealLanHost(t);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.ok((response.headers.get('content-type') || '').includes('application/json'));

  const payload = await response.json();
  assert.deepEqual(Object.keys(payload), ['origins']);
  assert.equal(payload.origins.length, 1);
  assert.deepEqual(Object.keys(payload.origins[0]).sort(), ['label', 'origin', 'shareable', 'source']);
  assert.deepEqual(payload.origins[0], {
    origin: response.url.replace(/\\/api\\/lan-info$/, ''),
    label: '이 기기 전용',
    shareable: false,
    source: 'configured',
  });

  const serialized = JSON.stringify(payload);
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
