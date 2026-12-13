import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { WebSocket } from 'ws';
import { createPatternGame, beginPatternRecall, selectPatternTile } from '../src/game/pattern-recall.ts';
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
  for (let i = 0; i < 20; i += 1) {
    let message;
    try { message = await receive(socket); }
    catch { throw new Error('timed out waiting for WebSocket message type ' + type); }
    if (message.type === type) return message;
  }
  throw new Error('expected message type ' + type);
}
const send = (socket, value) => socket.send(JSON.stringify(value));

test('real WebSocket + RoomRegistry applies the actual game reducer, recovers crashes, and broadcasts revisioned state', async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-pattern-outbox-'));
  const file = path.join(directory, 'lan-checkpoint.json');
  const historyFile = file + '.restore-history.jsonl';
  const historyBytes = Buffer.from('append-only-history-fixture\n');
  writeFileSync(historyFile, historyBytes);
  const store = new CheckpointStore(file);
  const seed = createPatternGame(['P1'], 42, 1);
  const initialState = beginPatternRecall(seed);
  const bowlingState = { players: [{ id: 'bowler-1', name: 'Bowler', rolls: [], score: 0 }],
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
  const initial = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'integration-fixture', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'ROOM1', participants: [], lastActivityAt: Date.now(), games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: bowlingState, revision: 4,
        pendingAction: null, processedEvents: [], legacyEventIds: ['bowling-event-1'] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: initialState, revision: 0,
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
  let applyCalls = 0, crashAfterApply = true, crashAfterBroadcast = true;
  const outbox = new PatternRecallOutbox({
    store, rooms, enabled: true,
    onStep: (step) => {
      steps.push(step);
      if (step === 'apply') applyCalls += 1;
      if (step === 'apply' && crashAfterApply) { crashAfterApply = false; throw new Error('crash:after-apply-before-commit'); }
      if (step === 'broadcast' && crashAfterBroadcast) { crashAfterBroadcast = false; throw new Error('crash:after-broadcast-before-ack'); }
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
    await receiveType(tv, 'roster');

    const firstEvent = 'pattern-action-001';
    send(phone1, { type: 'pattern_recall_action', eventId: firstEvent, action: { type: 'choose', tile: seed.sequence[0] } });
    assert.deepEqual(await receiveType(phone1, 'pattern_recall_ack'),
      { type: 'pattern_recall_ack', status: 'error', reason: 'outbox_failure' });
    phone1.close();
    await once(phone1, 'close');

    phone2 = await connect(port);
    send(phone2, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    assert.equal((await receiveType(phone2, 'joined')).type, 'joined');
    await receiveType(tv, 'roster');
    assert.deepEqual(await receiveType(phone2, 'pattern_recall_ack'),
      { type: 'pattern_recall_ack', status: 'error', reason: 'outbox_recovery_failed' });
    phone2.close();
    await once(phone2, 'close');

    phone3 = await connect(port);
    send(phone3, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    assert.equal((await receiveType(phone3, 'joined')).type, 'joined');
    await receiveType(tv, 'roster');
    const [recoveredState, replayAck] = await Promise.all([
      receiveType(phone3, 'pattern_recall_state'), receiveType(phone3, 'pattern_recall_ack'),
    ]);
    assert.equal(recoveredState.revision, 1);
    assert.deepEqual(recoveredState.state.input, [seed.sequence[0]]);
    assert.deepEqual(replayAck, { type: 'pattern_recall_ack', status: 'replayed', eventId: firstEvent, revision: 1 });

    for (let index = 1; index < seed.sequence.length; index += 1) {
      const eventId = `pattern-action-00${index + 1}`;
      send(phone3, { type: 'pattern_recall_action', eventId, action: { type: 'choose', tile: seed.sequence[index] } });
      const ack = await receiveType(phone3, 'pattern_recall_ack');
      assert.equal(ack.status, 'committed');
    }

    const saved = JSON.parse(readFileSync(file, 'utf8'));
    const game = saved.rooms[0].games.find((entry) => entry.gameId === 'pattern-recall');
    const expected = seed.sequence.reduce((state, tile) => selectPatternTile(state, tile), initialState);
    assert.deepEqual(game.state, expected);
    assert.equal(game.state.phase, 'round-complete');
    assert.equal(game.state.players[0].score, seed.sequence.length + 2);
    assert.equal(game.revision, seed.sequence.length);
    assert.equal(game.pendingAction, null);
    assert.equal(game.processedEvents.length, seed.sequence.length);
    assert.equal(game.processedEvents[0].actorId, 'phone-identity-1');
    assert.equal(game.processedEvents[0].playerSlot, 0);
    assert.equal(game.processedEvents[0].sessionGeneration, 1);
    assert.equal(applyCalls, seed.sequence.length + 1);
    const savedBowling = saved.rooms[0].games.find((entry) => entry.gameId === 'bowling');
    assert.deepEqual(savedBowling, initial.rooms[0].games[0]);
    assert.deepEqual(readFileSync(historyFile), historyBytes);

    send(phone3, { type: 'pattern_recall_action', eventId: 'pattern-action-spoof', actorId: 'forged',
      action: { type: 'choose', tile: 'circle' } });
    const rejected = await receiveType(phone3, 'pattern_recall_ack');
    assert.equal(rejected.reason, 'client_identity_override');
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
