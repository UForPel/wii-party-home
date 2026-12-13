import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { WebSocket } from 'ws';
import { CheckpointStore } from './checkpoint-store.mjs';
import { createMultiGameCheckpointEnvelope } from './pattern-recall-lan-contract.mjs';
import { PatternRecallOutbox } from './pattern-recall-outbox.mjs';
import { RoomRegistry, validateRegistrySnapshot } from './room-registry.mjs';
import { attachLanWebSocketHost } from './lan-websocket.mjs';

const ORIGIN = 'http://localhost:4173';
const HOST = 'pattern-recall-tv-credential-'.padEnd(48, 'x');
function listen(server) {
  server.listen(0, '127.0.0.1');
  return once(server, 'listening').then(() => server.address().port);
}
function connect(port) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { headers: { Origin: ORIGIN } });
    socket.once('open', () => resolve(socket));
    socket.once('error', reject);
  });
}
const inboxes = new WeakMap();
function inbox(socket) {
  let entry = inboxes.get(socket);
  if (entry) return entry;
  entry = { messages: [], waiters: [], closed: null };
  inboxes.set(socket, entry);
  socket.on('message', (data) => {
    const message = JSON.parse(data.toString());
    const waiter = entry.waiters.shift();
    if (waiter) { clearTimeout(waiter.timer); waiter.resolve(message); }
    else entry.messages.push(message);
  });
  socket.on('close', (code, reason) => {
    entry.closed = new Error(`socket closed ${code}: ${reason.toString()}`);
    for (const waiter of entry.waiters.splice(0)) { clearTimeout(waiter.timer); waiter.reject(entry.closed); }
  });
  return entry;
}
function receive(socket) {
  const entry = inbox(socket);
  if (entry.messages.length) return Promise.resolve(entry.messages.shift());
  if (entry.closed) return Promise.reject(entry.closed);
  return new Promise((resolve, reject) => {
    const waiter = { resolve, reject, timer: null };
    waiter.timer = setTimeout(() => {
      const index = entry.waiters.indexOf(waiter);
      if (index >= 0) entry.waiters.splice(index, 1);
      reject(new Error('message timeout'));
    }, 2000);
    entry.waiters.push(waiter);
  });
}
async function receiveType(socket, type) {
  for (let i = 0; i < 12; i += 1) {
    let message;
    try { message = await receive(socket); }
    catch { throw new Error('timed out waiting for WebSocket message type ' + type); }
    if (message.type === type) return message;
  }
  throw new Error('expected message type ' + type);
}
const send = (socket, value) => socket.send(JSON.stringify(value));

test('real RoomRegistry/WebSocket path durably recovers Pattern Recall pending and committed actions without duplicate apply', async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-pattern-outbox-'));
  const file = path.join(directory, 'lan-checkpoint.json');
  const store = new CheckpointStore(file);
  const initial = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'integration-fixture', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'ROOM1', participants: [], lastActivityAt: Date.now(), games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: null, revision: 0,
        pendingAction: null, processedEvents: [], legacyEventIds: [] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: { count: 0 }, revision: 0,
        pendingAction: null, processedEvents: [] },
    ] }],
  });
  store.saveMultiGame(initial, { explicitOptIn: true });
  assert.equal(store.load(validateRegistrySnapshot).status, 'restored');

  const rooms = new RoomRegistry({
    hostCredential: HOST,
    persist: (snapshot) => store.save(snapshot, validateRegistrySnapshot),
  });
  const steps = [];
  let applyCalls = 0, crashAfterApply = true, crashBeforeBroadcast = true;
  const outbox = new PatternRecallOutbox({
    store, rooms, enabled: true,
    applyAction: (state, action) => { applyCalls += 1; return { count: state.count + action.increment }; },
    onStep: (step) => {
      steps.push(step);
      if (step === 'apply' && crashAfterApply) { crashAfterApply = false; throw new Error('crash:after-apply-before-commit'); }
      if (step === 'broadcast' && crashBeforeBroadcast) { crashBeforeBroadcast = false; throw new Error('crash:after-commit-before-broadcast'); }
    },
  });
  const server = http.createServer();
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: [ORIGIN], patternRecallOutbox: outbox });
  const port = await listen(server);
  let tv, phone1, phone2, phone3;
  try {
    tv = await connect(port);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    assert.equal((await receiveType(tv, 'joined')).type, 'joined');

    phone1 = await connect(port);
    send(phone1, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    assert.equal((await receiveType(phone1, 'joined')).type, 'joined');
    assert.equal((await receiveType(tv, 'roster')).type, 'roster');
    send(phone1, { type: 'pattern_recall_action', eventId: 'pattern-0001', action: { increment: 1 } });
    const firstFailure = await receiveType(phone1, 'pattern_recall_ack');
    assert.deepEqual(firstFailure, { type: 'pattern_recall_ack', status: 'error', reason: 'outbox_failure' });
    phone1.close();
    await once(phone1, 'close');

    phone2 = await connect(port);
    send(phone2, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    assert.equal((await receiveType(phone2, 'joined')).type, 'joined');
    assert.equal((await receiveType(tv, 'roster')).type, 'roster');
    const secondFailure = await receiveType(phone2, 'pattern_recall_ack');
    assert.deepEqual(secondFailure, { type: 'pattern_recall_ack', status: 'error', reason: 'outbox_recovery_failed' });
    phone2.close();
    await once(phone2, 'close');

    phone3 = await connect(port);
    send(phone3, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    assert.equal((await receiveType(phone3, 'joined')).type, 'joined');
    assert.equal((await receiveType(tv, 'roster')).type, 'roster');
    const [stateMessage, replayAck] = await Promise.all([receiveType(tv, 'pattern_recall_state'), receiveType(phone3, 'pattern_recall_ack')]);
    assert.equal(stateMessage.type, 'pattern_recall_state');
    assert.deepEqual(stateMessage.state, { count: 1 });
    assert.equal(stateMessage.revision, 1);
    assert.deepEqual(replayAck, { type: 'pattern_recall_ack', status: 'replayed', eventId: 'pattern-0001', revision: 1 });

    const saved = JSON.parse(readFileSync(file, 'utf8'));
    const game = saved.rooms[0].games.find((entry) => entry.gameId === 'pattern-recall');
    assert.deepEqual(game.state, { count: 1 });
    assert.equal(game.revision, 1);
    assert.equal(game.pendingAction, null);
    assert.equal(game.processedEvents.length, 1);
    assert.equal(game.processedEvents[0].actorId, 'phone-identity-1');
    assert.equal(game.processedEvents[0].sessionGeneration, 1);
    assert.equal(applyCalls, 2);
    assert.deepEqual(steps, ['persist-pending', 'apply', 'apply', 'persist-committed', 'broadcast', 'broadcast', 'ack']);
  } finally {
    for (const socket of [phone1, phone2, phone3, tv]) {
      if (socket && socket.readyState < 2) {
        const closed = once(socket, 'close');
        socket.close();
        await closed;
      }
    }
    host.close();
    await new Promise((resolve) => server.close(resolve));
    rmSync(directory, { recursive: true, force: true });
  }
});
