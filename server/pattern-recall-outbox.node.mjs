import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { WebSocket } from 'ws';
import { createPatternGame, beginPatternRecall, selectPatternTile, advancePatternRound } from '../src/game/pattern-recall.ts';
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
    // In-process protocol harness: model the TV applying the exact revision/event
    // before acknowledging it. The separate OS-process suite exercises negative acks.
    if (message.type === 'pattern_recall_state' && message.requiresApplyAck === true) {
      socket.send(JSON.stringify({ type: 'pattern_recall_state_applied',
        revision: message.revision, appliedEventId: message.eventId }));
    }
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
async function receiveMatching(socket, predicate, label) {
  for (let i = 0; i < 30; i += 1) {
    let message;
    try { message = await receive(socket); }
    catch { throw new Error('timed out waiting for ' + label); }
    if (predicate(message)) return message;
  }
  throw new Error('expected ' + label);
}
const receiveType = (socket, type) => receiveMatching(socket, (message) => message.type === type, type);
const send = (socket, value) => socket.send(JSON.stringify(value));
async function closeSocket(socket) {
  if (!socket || socket.readyState >= 2) return;
  const closed = once(socket, 'close');
  socket.close();
  await closed;
}

test('real LAN host explicitly provisions a fresh v2 Pattern Recall room and serves server-authoritative state', async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-pattern-init-'));
  const file = path.join(directory, 'lan-checkpoint.json');
  const store = new CheckpointStore(file);
  assert.equal(store.load(validateRegistrySnapshot).status, 'missing');
  const rooms = new RoomRegistry({ hostCredential: HOST, persist: (snapshot) => store.save(snapshot, validateRegistrySnapshot) });
  const outbox = new PatternRecallOutbox({ store, rooms, enabled: true });
  const server = http.createServer();
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: [ORIGIN], patternRecallOutbox: outbox });
  const port = await listen(server);
  let tv, phone;
  try {
    tv = await connect(port); inbox(tv);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    await receiveType(tv, 'joined');
    send(tv, { type: 'pattern_recall_initialize' });
    const initial = await receiveType(tv, 'pattern_recall_state');
    assert.equal(initial.revision, 0);
    assert.equal(initial.state.phase, 'memorize');
    assert.equal((await receiveType(tv, 'pattern_recall_ack')).status, 'initialized');
    const saved = JSON.parse(readFileSync(file, 'utf8'));
    assert.equal(saved.schemaVersion, 2);
    assert.deepEqual(saved.rooms[0].games.map((game) => game.gameId).sort(), ['bowling', 'pattern-recall']);
    assert.equal(saved.rooms[0].games.find((game) => game.gameId === 'bowling').state, null);

    phone = await connect(port); inbox(phone);
    send(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    await receiveType(phone, 'joined');
    const recovered = await receiveType(phone, 'pattern_recall_state');
    const tvRecovered = await receiveType(tv, 'pattern_recall_state');
    assert.equal(tvRecovered.revision, 0);
    send(tv, { type: 'pattern_recall_assign_player', participantId: 'phone-identity-1', playerSlot: 0 });
    assert.equal((await receiveType(tv, 'pattern_recall_assignment_ack')).status, 'assigned');
    assert.equal(recovered.revision, 0);
    send(phone, { type: 'pattern_recall_action', eventId: 'pattern-begin-01', expectedRevision: 0, action: { type: 'begin' } });
    const committed = await receiveType(phone, 'pattern_recall_state');
    if (committed.revision !== 1) { const ack = await receiveType(phone, 'pattern_recall_ack'); assert.fail('unexpected state frame ' + JSON.stringify(committed) + ' ack ' + JSON.stringify(ack)); }
    assert.equal(committed.state.phase, 'input');
    assert.equal((await receiveType(phone, 'pattern_recall_ack')).status, 'committed');
    assert.equal((await receiveType(tv, 'pattern_recall_state')).revision, 1);
    const latest = JSON.parse(readFileSync(file, 'utf8'));
    assert.equal(latest.rooms[0].games.find((game) => game.gameId === 'pattern-recall').revision, 1);
  } finally {
    await closeSocket(phone); await closeSocket(tv); host.close(); server.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('Pattern Recall room initialization refuses schema-v1 auto-migration and preserves exact source bytes', async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-pattern-v1-gate-'));
  const file = path.join(directory, 'lan-checkpoint.json');
  const store = new CheckpointStore(file);
  store.save({ schemaVersion: 1, rooms: [] }, validateRegistrySnapshot);
  const original = readFileSync(file);
  assert.equal(store.load(validateRegistrySnapshot).schemaVersion, 1);
  const rooms = new RoomRegistry({ hostCredential: HOST });
  const outbox = new PatternRecallOutbox({ store, rooms, enabled: true });
  const server = http.createServer();
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: [ORIGIN], patternRecallOutbox: outbox });
  const port = await listen(server);
  let tv;
  try {
    tv = await connect(port); inbox(tv);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    await receiveType(tv, 'joined');
    send(tv, { type: 'pattern_recall_initialize' });
    const ack = await receiveType(tv, 'pattern_recall_ack');
    assert.equal(ack.reason, 'schema_v1_explicit_migration_required');
    assert.deepEqual(readFileSync(file), original);
  } finally {
    await closeSocket(tv); host.close(); server.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('real WebSocket + RoomRegistry uses the actual reducer across every durable crash boundary and reconnect', async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-pattern-outbox-'));
  const file = path.join(directory, 'lan-checkpoint.json');
  const historyFile = file + '.restore-history.jsonl';
  const historyBytes = Buffer.from('append-only-history-fixture\n');
  writeFileSync(historyFile, historyBytes);
  const store = new CheckpointStore(file);
  const seed = createPatternGame(['P1'], 42, 1);
  const bowlingState = { players: [{ id: 'bowler-1', name: 'Bowler', rolls: [], score: 0 }],
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
  const initial = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'integration-fixture', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'ROOM1', participants: [], lastActivityAt: Date.now(), games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: bowlingState, revision: 4,
        pendingAction: null, processedEvents: [], legacyEventIds: ['bowling-event-1'] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: seed, revision: 0,
        pendingAction: null, processedEvents: [] },
    ] }],
  });
  store.saveMultiGame(initial, { explicitOptIn: true });
  const loaded = store.load(validateRegistrySnapshot);
  assert.equal(loaded.status, 'restored');

  const rooms = new RoomRegistry({
    hostCredential: HOST,
    persist: (snapshot) => store.save(snapshot, validateRegistrySnapshot),
  });
  rooms.restore(loaded.snapshot);
  const crashStages = ['persist-pending', 'apply', 'persist-committed', 'broadcast', 'ack'];
  const steps = [];
  let applyCalls = 0, crashStage = null, crashUsed = false;
  const outbox = new PatternRecallOutbox({
    store, rooms, enabled: true,
    onStep: (step) => {
      steps.push(step);
      if (step === 'apply') applyCalls += 1;
      if (step === crashStage && !crashUsed) {
        crashUsed = true;
        throw new Error('crash:' + step);
      }
    },
  });
  const server = http.createServer();
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: [ORIGIN], patternRecallOutbox: outbox });
  const port = await listen(server);
  const sockets = [];
  let tv, currentPhone;
  try {
    tv = await connect(port); sockets.push(tv);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    assert.equal((await receiveType(tv, 'joined')).role, 'tv');

    currentPhone = await connect(port); sockets.push(currentPhone);
    send(currentPhone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    assert.equal((await receiveType(currentPhone, 'joined')).playerSlot, 0);
    await receiveType(tv, 'roster');

    const wrongTurn = await connect(port); sockets.push(wrongTurn);
    send(wrongTurn, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-2', playerName: 'P2' });
    assert.equal((await receiveType(wrongTurn, 'joined')).playerSlot, 1);
    await receiveType(tv, 'roster');
    send(wrongTurn, { type: 'pattern_recall_action', eventId: 'wrong-turn-001', expectedRevision: 0, action: { type: 'begin' } });
    assert.equal((await receiveType(wrongTurn, 'pattern_recall_ack')).reason, 'unassigned_controller_identity');
    await closeSocket(wrongTurn);
    send(tv, { type: 'pattern_recall_assign_player', participantId: 'phone-identity-1', playerSlot: 0 });
    assert.equal((await receiveType(tv, 'pattern_recall_assignment_ack')).status, 'assigned');

    const actions = [
      { type: 'begin' },
      { type: 'choose', tile: seed.sequence[0] },
      { type: 'choose', tile: seed.sequence[1] },
      { type: 'choose', tile: seed.sequence[2] },
      { type: 'next' },
    ];
    const crashRecoveryStatuses = ['committed', 'committed', 'replayed', 'replayed', 'replayed'];
    for (let index = 0; index < actions.length; index += 1) {
      crashStage = crashStages[index];
      crashUsed = false;
      const eventId = `pattern-action-00${index + 1}`;
      send(currentPhone, { type: 'pattern_recall_action', eventId, expectedRevision: index, action: actions[index] });
      const failedAck = await receiveMatching(currentPhone,
        (message) => message.type === 'pattern_recall_ack' && message.status === 'error',
        'injected crash acknowledgement ' + index);
      assert.equal(failedAck.reason, 'outbox_failure');
      crashStage = null;

      await closeSocket(currentPhone);
      currentPhone = await connect(port); sockets.push(currentPhone);
      send(currentPhone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
      assert.equal((await receiveType(currentPhone, 'joined')).playerSlot, 0);
      await receiveType(tv, 'roster');
      const stateFrame = await receiveType(currentPhone, 'pattern_recall_state');
      assert.equal(stateFrame.revision, index + 1);
      const recoveredAck = await receiveMatching(currentPhone,
        (message) => message.type === 'pattern_recall_ack' && ['committed', 'replayed'].includes(message.status),
        'reconnect recovery acknowledgement ' + index);
      assert.equal(recoveredAck.status, crashRecoveryStatuses[index]);
    }

    const saved = JSON.parse(readFileSync(file, 'utf8'));
    const game = saved.rooms[0].games.find((entry) => entry.gameId === 'pattern-recall');
    const expected = actions.reduce((state, action) => action.type === 'begin'
      ? beginPatternRecall(state)
      : action.type === 'choose' ? selectPatternTile(state, action.tile) : advancePatternRound(state), seed);
    assert.deepEqual(game.state, expected);
    assert.equal(game.state.phase, 'game-complete');
    assert.equal(game.state.players[0].score, seed.sequence.length + 2);
    assert.equal(game.revision, actions.length);
    assert.equal(game.pendingAction, null);
    assert.equal(game.processedEvents.length, actions.length);
    assert.equal(game.processedEvents[0].actorId, 'phone-identity-1');
    assert.equal(game.processedEvents[0].playerSlot, 0);
    assert.equal(game.processedEvents[0].sessionGeneration, 1);
    assert.equal(applyCalls, actions.length + 1); // Only the pre-commit apply crash is re-executed.
    const savedBowling = saved.rooms[0].games.find((entry) => entry.gameId === 'bowling');
    assert.deepEqual(savedBowling, initial.rooms[0].games[0]);
    assert.deepEqual(readFileSync(historyFile), historyBytes);

    send(currentPhone, { type: 'pattern_recall_action', eventId: 'pattern-action-spoof', expectedRevision: 5, actorId: 'forged',
      action: { type: 'next' } });
    assert.equal((await receiveType(currentPhone, 'pattern_recall_ack')).reason, 'client_identity_override');
    send(currentPhone, { type: 'pattern_recall_action', eventId: 'pattern-action-001', expectedRevision: 0, action: { type: 'begin' } });
    const duplicateAck = await receiveType(currentPhone, 'pattern_recall_ack');
    assert.equal(duplicateAck.status, 'replayed');
    send(currentPhone, { type: 'pattern_recall_action', eventId: 'pattern-action-001', expectedRevision: 0, action: { type: 'next' } });
    assert.equal((await receiveType(currentPhone, 'pattern_recall_ack')).reason, 'event_id_conflict');
  } finally {
    for (const socket of sockets) await closeSocket(socket);
    host.close();
    await new Promise((resolve) => server.close(resolve));
    rmSync(directory, { recursive: true, force: true });
  }
});


test('real WebSocket Pattern Recall requires explicit TV assignments, enforces two-player turns, and rejects stale sessions', async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-pattern-assignments-'));
  const file = path.join(directory, 'lan-checkpoint.json');
  const historyFile = file + '.restore-history.jsonl';
  const historyBytes = Buffer.from('two-player-assignment-history\\n');
  writeFileSync(historyFile, historyBytes);
  const store = new CheckpointStore(file);
  const seed = createPatternGame(['P1', 'P2'], 73, 1);
  const bowlingState = { players: [{ id: 'bowler-1', name: 'Bowler', rolls: [], score: 0 }],
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
  const initial = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'assignment-integration-fixture', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'ROOM2', participants: [], lastActivityAt: Date.now(), games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: bowlingState, revision: 0,
        pendingAction: null, processedEvents: [], legacyEventIds: [] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: seed, revision: 0,
        pendingAction: null, processedEvents: [], playerAssignments: [] },
    ] }],
  });
  store.saveMultiGame(initial, { explicitOptIn: true });
  const rooms = new RoomRegistry({ hostCredential: HOST,
    persist: (snapshot) => store.save(snapshot, validateRegistrySnapshot) });
  const outbox = new PatternRecallOutbox({ store, rooms, enabled: true });
  const server = http.createServer();
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: [ORIGIN], patternRecallOutbox: outbox });
  const port = await listen(server);
  let tv, phoneOne, phoneTwo, duplicate;
  try {
    tv = await connect(port); inbox(tv);
    send(tv, { type: 'join', room: 'ROOM2', role: 'tv', hostCredential: HOST });
    await receiveType(tv, 'joined');
    send(tv, { type: 'pattern_recall_initialize' });
    await receiveType(tv, 'pattern_recall_ack');

    phoneOne = await connect(port); inbox(phoneOne);
    send(phoneOne, { type: 'join', room: 'ROOM2', role: 'controller', playerId: 'pattern-controller-1', playerName: 'P1' });
    await receiveType(phoneOne, 'joined');
    await receiveType(tv, 'roster');

    phoneTwo = await connect(port); inbox(phoneTwo);
    send(phoneTwo, { type: 'join', room: 'ROOM2', role: 'controller', playerId: 'pattern-controller-2', playerName: 'P2' });
    await receiveType(phoneTwo, 'joined');
    await receiveType(tv, 'roster');

    duplicate = await connect(port); inbox(duplicate);
    send(duplicate, { type: 'join', room: 'ROOM2', role: 'controller', playerId: 'pattern-controller-2', playerName: 'P2 duplicate' });
    const [duplicateCode, duplicateReason] = await once(duplicate, 'close');
    assert.equal(duplicateCode, 1008);
    assert.equal(duplicateReason.toString(), 'participant_already_connected');
    duplicate = null;

    send(phoneOne, { type: 'pattern_recall_action', eventId: 'unassigned-001', expectedRevision: 0, action: { type: 'begin' } });
    assert.equal((await receiveType(phoneOne, 'pattern_recall_ack')).reason, 'unassigned_controller_identity');

    send(tv, { type: 'pattern_recall_assign_player', participantId: 'pattern-controller-1', playerSlot: 0 });
    assert.equal((await receiveType(tv, 'pattern_recall_assignment_ack')).status, 'assigned');
    send(tv, { type: 'pattern_recall_assign_player', participantId: 'pattern-controller-2', playerSlot: 1 });
    assert.equal((await receiveType(tv, 'pattern_recall_assignment_ack')).status, 'assigned');
    const savedAssignments = JSON.parse(readFileSync(file, 'utf8')).rooms[0].games
      .find((game) => game.gameId === 'pattern-recall').playerAssignments;
    assert.deepEqual(savedAssignments, [
      { participantId: 'pattern-controller-1', playerSlot: 0 },
      { participantId: 'pattern-controller-2', playerSlot: 1 },
    ]);

    send(phoneTwo, { type: 'pattern_recall_action', eventId: 'wrong-turn-002', expectedRevision: 0, action: { type: 'begin' } });
    assert.equal((await receiveType(phoneTwo, 'pattern_recall_ack')).reason, 'wrong_player_turn');

    send(phoneOne, { type: 'pattern_recall_action', eventId: 'p1-begin-0001', expectedRevision: 0, action: { type: 'begin' } });
    await receiveMatching(phoneOne, (message) => message.type === 'pattern_recall_ack' && message.status === 'committed', 'P1 begin commit');
    let revision = 1;
    for (let index = 0; index < seed.sequence.length; index += 1) {
      send(phoneOne, { type: 'pattern_recall_action', eventId: `p1-tile-000${index}`, expectedRevision: revision,
        action: { type: 'choose', tile: seed.sequence[index] } });
      await receiveMatching(phoneOne, (message) => message.type === 'pattern_recall_ack' && message.status === 'committed', 'P1 tile commit ' + index);
      revision += 1;
    }
    const afterFirstTurn = JSON.parse(readFileSync(file, 'utf8')).rooms[0].games
      .find((game) => game.gameId === 'pattern-recall');
    assert.equal(afterFirstTurn.state.activePlayer, 1);
    assert.equal(afterFirstTurn.state.phase, 'memorize');

    send(phoneOne, { type: 'pattern_recall_action', eventId: 'p1-out-of-turn', expectedRevision: revision, action: { type: 'begin' } });
    assert.equal((await receiveType(phoneOne, 'pattern_recall_ack')).reason, 'wrong_player_turn');
    send(phoneTwo, { type: 'pattern_recall_action', eventId: 'p2-begin-0001', expectedRevision: revision, action: { type: 'begin' } });
    await receiveMatching(phoneTwo, (message) => message.type === 'pattern_recall_ack' && message.status === 'committed', 'P2 begin commit');
    revision += 1;

    const staleSocket = phoneTwo;
    await closeSocket(phoneTwo);
    phoneTwo = await connect(port); inbox(phoneTwo);
    send(phoneTwo, { type: 'join', room: 'ROOM2', role: 'controller', playerId: 'pattern-controller-2', playerName: 'P2' });
    const rejoined = await receiveType(phoneTwo, 'joined');
    assert.equal(rejoined.playerSlot, 1);
    await receiveMatching(phoneTwo, (message) => message.type === 'pattern_recall_ack' && message.status === 'replayed', 'P2 reconnect replay');
    const staleResult = await outbox.handle(staleSocket, {
      type: 'pattern_recall_action', eventId: 'stale-session-01', expectedRevision: revision, action: { type: 'choose', tile: seed.sequence[0] },
    });
    assert.deepEqual(staleResult, { status: 'rejected', reason: 'server_membership_required' });

    send(phoneTwo, { type: 'pattern_recall_action', eventId: 'p2-tile-new-session', expectedRevision: revision,
      action: { type: 'choose', tile: seed.sequence[0] } });
    await receiveMatching(phoneTwo, (message) => message.type === 'pattern_recall_ack' && message.status === 'committed', 'P2 action after reconnect');
    const committed = JSON.parse(readFileSync(file, 'utf8')).rooms[0].games
      .find((game) => game.gameId === 'pattern-recall');
    assert.equal(committed.state.players[0].score, seed.sequence.length + 2);
    assert.equal(committed.state.players[1].score, 0);
    assert.equal(committed.state.activePlayer, 1);
    assert.equal(committed.processedEvents.at(-1).sessionGeneration, 2);
    assert.deepEqual(readFileSync(historyFile), historyBytes);
  } finally {
    await closeSocket(duplicate); await closeSocket(phoneTwo); await closeSocket(phoneOne); await closeSocket(tv);
    host.close();
    await new Promise((resolve) => server.close(resolve));
    rmSync(directory, { recursive: true, force: true });
  }
});

test('host process restart replays a durable pending Pattern Recall outbox exactly once with assignments intact', async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-pattern-host-restart-'));
  const file = path.join(directory, 'lan-checkpoint.json');
  const historyFile = file + '.restore-history.jsonl';
  const historyBytes = Buffer.from('append-only-restore-history-must-not-change\\n');
  writeFileSync(historyFile, historyBytes);
  const store = new CheckpointStore(file);
  const seed = createPatternGame(['P1'], 91, 1);
  const bowlingState = { players: [{ id: 'bowler-1', name: 'Bowler', rolls: [], score: 0 }],
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
  const initial = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'host-restart-fixture', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'RSTR1', participants: [], lastActivityAt: Date.now(), games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: bowlingState, revision: 2,
        pendingAction: null, processedEvents: [], legacyEventIds: ['bowling-event-01'] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: seed, revision: 0,
        pendingAction: null, processedEvents: [], playerAssignments: [] },
    ] }],
  });
  store.saveMultiGame(initial, { explicitOptIn: true });
  const startup = store.load(validateRegistrySnapshot);
  assert.equal(startup.status, 'restored');
  const rooms = new RoomRegistry({ hostCredential: HOST,
    persist: (snapshot) => store.save(snapshot, validateRegistrySnapshot) });
  rooms.restore(startup.snapshot);
  const outbox = new PatternRecallOutbox({ store, rooms, enabled: true,
    onStep: (step) => { if (step === 'persist-pending') throw new Error('simulated_host_process_loss'); } });
  const server = http.createServer();
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: [ORIGIN], patternRecallOutbox: outbox });
  const port = await listen(server);
  let tv, phone;
  let restartServer, restartHost, restartTv, restartPhone;
  try {
    tv = await connect(port); inbox(tv);
    send(tv, { type: 'join', room: 'RSTR1', role: 'tv', hostCredential: HOST });
    await receiveType(tv, 'joined');
    send(tv, { type: 'pattern_recall_initialize' });
    await receiveType(tv, 'pattern_recall_ack');
    phone = await connect(port); inbox(phone);
    send(phone, { type: 'join', room: 'RSTR1', role: 'controller', playerId: 'restart-controller-1', playerName: 'P1' });
    await receiveType(phone, 'joined');
    await receiveType(tv, 'roster');
    send(tv, { type: 'pattern_recall_assign_player', participantId: 'restart-controller-1', playerSlot: 0 });
    assert.equal((await receiveType(tv, 'pattern_recall_assignment_ack')).status, 'assigned');
    send(phone, { type: 'pattern_recall_action', eventId: 'restart-pending-01', expectedRevision: 0, action: { type: 'begin' } });
    const failed = await receiveType(phone, 'pattern_recall_ack');
    assert.equal(failed.reason, 'outbox_failure');
    const pendingSaved = JSON.parse(readFileSync(file, 'utf8')).rooms[0].games
      .find((game) => game.gameId === 'pattern-recall');
    assert.equal(pendingSaved.pendingAction.eventId, 'restart-pending-01');
    assert.equal(pendingSaved.pendingAction.sessionGeneration, 1);

    await closeSocket(phone); phone = null;
    await closeSocket(tv); tv = null;
    host.close();
    await new Promise((resolve) => server.close(resolve));

    const restartedStore = new CheckpointStore(file);
    const loaded = restartedStore.load(validateRegistrySnapshot);
    assert.equal(loaded.status, 'restored');
    const restartedRooms = new RoomRegistry({ hostCredential: HOST,
      persist: (snapshot) => restartedStore.save(snapshot, validateRegistrySnapshot) });
    restartedRooms.restore(loaded.snapshot);
    const restartedOutbox = new PatternRecallOutbox({ store: restartedStore, rooms: restartedRooms, enabled: true });
    restartServer = http.createServer();
    restartHost = attachLanWebSocketHost(restartServer, restartedRooms,
      { allowedOrigins: [ORIGIN], patternRecallOutbox: restartedOutbox });
    const restartPort = await listen(restartServer);
    restartTv = await connect(restartPort); inbox(restartTv);
    send(restartTv, { type: 'join', room: 'RSTR1', role: 'tv', hostCredential: HOST });
    await receiveType(restartTv, 'joined');
    const hostRecovered = await receiveType(restartTv, 'pattern_recall_state');
    assert.equal(hostRecovered.revision, 1);
    assert.equal(hostRecovered.state.phase, 'input');

    restartPhone = await connect(restartPort); inbox(restartPhone);
    send(restartPhone, { type: 'join', room: 'RSTR1', role: 'controller', playerId: 'restart-controller-1', playerName: 'P1' });
    await receiveType(restartPhone, 'joined');
    const phoneRecovered = await receiveType(restartPhone, 'pattern_recall_state');
    assert.equal(phoneRecovered.revision, 1);
    const replayAck = await receiveType(restartPhone, 'pattern_recall_ack');
    assert.equal(replayAck.status, 'replayed');
    const saved = JSON.parse(readFileSync(file, 'utf8'));
    const patternGame = saved.rooms[0].games.find((game) => game.gameId === 'pattern-recall');
    assert.equal(patternGame.pendingAction, null);
    assert.equal(patternGame.processedEvents.length, 1);
    assert.deepEqual(patternGame.playerAssignments, [{ participantId: 'restart-controller-1', playerSlot: 0 }]);
    assert.deepEqual(saved.rooms[0].games.find((game) => game.gameId === 'bowling'), initial.rooms[0].games[0]);
    assert.deepEqual(readFileSync(historyFile), historyBytes);
  } finally {
    await closeSocket(phone); await closeSocket(tv);
    await closeSocket(restartPhone); await closeSocket(restartTv);
    restartHost?.close(); host.close();
    if (restartServer?.listening) await new Promise((resolve) => restartServer.close(resolve));
    rmSync(directory, { recursive: true, force: true });
  }
});


test('TV can safely reassign and unassign a disconnected Pattern Recall identity without changing game history', async () => {
  const seed = createPatternGame(['P1', 'P2'], 37, 1);
  const bowling = { players: [{ id: 'bowler-1', name: 'Bowler', rolls: [], score: 0 }],
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
  let envelope = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'assignment-lifecycle-test', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'ROOM3', participants: [
      { id: 'lifecycle-controller-1', name: 'P1', playerSlot: 0 },
      { id: 'lifecycle-controller-2', name: 'P2', playerSlot: 1 },
    ], games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: bowling, revision: 7,
        pendingAction: null, processedEvents: [], legacyEventIds: ['bowling-event-01'] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: seed, revision: 4,
        pendingAction: null, processedEvents: [{ eventId: 'pattern-event-01', fingerprint: 'f'.repeat(64), revision: 4 }],
        playerAssignments: [{ participantId: 'lifecycle-controller-1', playerSlot: 0 }, { participantId: 'lifecycle-controller-2', playerSlot: 1 }] },
    ] }],
  });
  const savedBowling = JSON.parse(JSON.stringify(envelope.rooms[0].games[0]));
  const savedHistory = JSON.parse(JSON.stringify(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').processedEvents));
  const store = {
    getMultiGameEnvelope: () => envelope,
    saveMultiGame: (next) => { envelope = next; },
  };
  const broadcasts = [];
  const rooms = {
    getHostRoom: (socket) => socket === 'tv' ? 'ROOM3' : null,
    getConnectedParticipant: (roomCode, participantId) =>
      roomCode === 'ROOM3' && participantId === 'lifecycle-controller-1' ? { id: participantId } : null,
    broadcastToRoom: (roomCode, message) => { broadcasts.push({ roomCode, message }); return true; },
  };
  const outbox = new PatternRecallOutbox({ store, rooms, enabled: true });

  const occupied = await outbox.assignPlayer('tv', {
    type: 'pattern_recall_assign_player', participantId: 'lifecycle-controller-1', playerSlot: 1,
  });
  assert.deepEqual(occupied, { status: 'rejected', reason: 'pattern_player_slot_already_assigned' });

  const released = await outbox.unassignPlayer('tv', {
    type: 'pattern_recall_unassign_player', participantId: 'lifecycle-controller-1',
  });
  assert.deepEqual(released, { status: 'unassigned', participantId: 'lifecycle-controller-1' });
  assert.deepEqual(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').playerAssignments,
    [{ participantId: 'lifecycle-controller-2', playerSlot: 1 }]);

  const blockedReassignment = await outbox.assignPlayer('tv', {
    type: 'pattern_recall_assign_player', participantId: 'lifecycle-controller-1', playerSlot: 1,
  });
  assert.deepEqual(blockedReassignment, { status: 'rejected', reason: 'pattern_player_slot_already_assigned' });
  const releaseDisconnected = await outbox.unassignPlayer('tv', {
    type: 'pattern_recall_unassign_player', participantId: 'lifecycle-controller-2',
  });
  assert.equal(releaseDisconnected.status, 'unassigned');
  const reassigned = await outbox.assignPlayer('tv', {
    type: 'pattern_recall_assign_player', participantId: 'lifecycle-controller-1', playerSlot: 1,
  });
  assert.deepEqual(reassigned, { status: 'assigned', participantId: 'lifecycle-controller-1', playerSlot: 1 });

  // Identity is now disconnected: explicit TV unassignment is still allowed because
  // the persisted participant identity is known. No new socket is trusted or created.
  rooms.getConnectedParticipant = () => null;
  const disconnectedRelease = await outbox.unassignPlayer('tv', {
    type: 'pattern_recall_unassign_player', participantId: 'lifecycle-controller-1',
  });
  assert.equal(disconnectedRelease.status, 'unassigned');
  assert.deepEqual(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').playerAssignments, []);
  assert.deepEqual(envelope.rooms[0].games[0], savedBowling);
  assert.deepEqual(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').processedEvents, savedHistory);
  assert.equal(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').revision, 4);
  assert.equal(broadcasts.length, 4);
  assert.ok(broadcasts.every((entry) => entry.roomCode === 'ROOM3' && entry.message.type === 'pattern_recall_assignments'));
});


test('pending delivery retries are bounded, TV-only, single-flight, and idempotent across disconnect/reconnect', async () => {
  const seed = createPatternGame(['P1'], 123, 1);
  let envelope = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'bounded-delivery-retry-test', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'RETRY1', participants: [], lastActivityAt: 0, games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: null, revision: 0,
        pendingAction: null, processedEvents: [], legacyEventIds: [] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: seed, revision: 1,
        pendingAction: null, pendingDelivery: { eventId: 'retry-event-1', revision: 1 },
        processedEvents: [{ eventId: 'retry-event-1', fingerprint: 'a'.repeat(64), revision: 1 }],
        playerAssignments: [] },
    ] }],
  });
  const store = {
    getMultiGameEnvelope: () => envelope,
    saveMultiGame: (next) => { envelope = next; },
  };
  let outbox;
  let retryCalls = 0;
  let initialBroadcasts = 0;
  let pendingDeliveryBroadcasts = 0;
  const diagnostics = [];
  const rooms = {
    getHostRoom: (socket) => socket === 'tv' ? 'RETRY1' : null,
    broadcastToRoom: (_roomCode, message) => {
      initialBroadcasts += 1;
      if (message.requiresApplyAck === true) pendingDeliveryBroadcasts += 1;
      return true;
    },
    broadcastToTv: (roomCode, message) => {
      assert.equal(roomCode, 'RETRY1');
      assert.equal(message.eventId, 'retry-event-1');
      assert.equal(message.requiresApplyAck, true);
      retryCalls += 1;
      if (retryCalls <= 2) return false; // TV is disconnected during the first two retries.
      if (retryCalls === 3) {
        // The final retry reaches the reconnected TV; its acknowledgement arrives
        // asynchronously inside the final acknowledgement grace window.
        setTimeout(() => {
          void outbox.acknowledgeState('tv', { type: 'pattern_recall_state_applied',
            revision: 1, appliedEventId: 'retry-event-1' });
        }, 1);
        return true;
      }
      return true;
    },
  };
  outbox = new PatternRecallOutbox({ store, rooms, enabled: true, retryDelaysMs: [5, 10, 20],
    onDiagnostic: (entry) => diagnostics.push(entry) });

  const [first, duplicate] = await Promise.all([
    outbox.recoverRoom('RETRY1', 'tv'),
    outbox.recoverRoom('RETRY1', 'tv'),
  ]);
  assert.equal(first.status, 'replayed');
  assert.equal(duplicate.status, 'replayed');
  assert.equal(retryCalls, 3, 'concurrent recovery must share one bounded retry loop');
  assert.equal(initialBroadcasts, 4, 'both serialized recoveries publish assignments and state replay');
  assert.equal(pendingDeliveryBroadcasts, 1, 'the follow-up recovery must not redeliver the pending event after its acknowledgement');
  assert.equal(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').pendingDelivery, null);
  const repeatedAck = await outbox.acknowledgeState('tv', { type: 'pattern_recall_state_applied',
    revision: 1, appliedEventId: 'retry-event-1' });
  assert.deepEqual(repeatedAck, { status: 'already_cleared' });
  const controllerAck = await outbox.acknowledgeState('controller', { type: 'pattern_recall_state_applied',
    revision: 1, appliedEventId: 'retry-event-1' });
  assert.deepEqual(controllerAck, { status: 'rejected', reason: 'tv_membership_required' });
  assert.deepEqual(outbox.getDiagnostics(), {
    pendingDeliveries: 0, activeDeliveryWaiters: 0, activeDeliveryRuns: 0, scheduledDeliveryRetries: 0,
    metrics: {
      deliveryRetryAttempts: 3, deliveryRetrySendFailures: 2, deliveryRetrySendErrors: 0,
      deliveryRetryExhaustions: 0, deliveryAcknowledgements: 1, deliveryAckMismatches: 0,
      duplicateDeliveryAcknowledgements: 1, pendingDeliveryRecoveryReplays: 1,
      pendingDeliveryRecoveryCompletions: 1,
    },
  });
  assert.ok(diagnostics.some((entry) => entry.event === 'pattern_recall_delivery_retry_exhausted') === false);
  assert.ok(diagnostics.some((entry) => entry.event === 'pattern_recall_delivery_acknowledged'));
  assert.ok(diagnostics.some((entry) => entry.event === 'pattern_recall_delivery_ack_duplicate'));
  assert.ok(diagnostics.every((entry) => !('eventId' in entry) && !('roomCode' in entry)));
});

test('pending delivery retry exhaustion is bounded and leaves the durable marker untouched', async () => {
  const seed = createPatternGame(['P1'], 321, 1);
  let envelope = createMultiGameCheckpointEnvelope({
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'bounded-delivery-exhaustion-test', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'RETRY2', participants: [], lastActivityAt: 0, games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: null, revision: 0,
        pendingAction: null, processedEvents: [], legacyEventIds: [] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: seed, revision: 2,
        pendingAction: null, pendingDelivery: { eventId: 'retry-event-2', revision: 2 },
        processedEvents: [{ eventId: 'retry-event-2', fingerprint: 'b'.repeat(64), revision: 2 }],
        playerAssignments: [] },
    ] }],
  });
  const store = { getMultiGameEnvelope: () => envelope, saveMultiGame: (next) => { envelope = next; } };
  let retries = 0;
  const rooms = { getHostRoom: (socket) => socket === 'tv' ? 'RETRY2' : null,
    broadcastToRoom: () => true, broadcastToTv: () => { retries += 1; return false; } };
  const diagnostics = [];
  const outbox = new PatternRecallOutbox({ store, rooms, enabled: true, retryDelaysMs: [3, 6],
    onDiagnostic: (entry) => diagnostics.push(entry) });
  await assert.rejects(outbox.recoverRoom('RETRY2', 'tv'), /tv_state_ack_pending/);
  assert.equal(retries, 2);
  assert.equal(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').pendingDelivery.eventId,
    'retry-event-2');
  const diagnosticsSnapshot = outbox.getDiagnostics();
  assert.equal(diagnosticsSnapshot.pendingDeliveries, 1);
  assert.equal(diagnosticsSnapshot.activeDeliveryWaiters, 0);
  assert.equal(diagnosticsSnapshot.metrics.deliveryRetryAttempts, 2);
  assert.equal(diagnosticsSnapshot.metrics.deliveryRetrySendFailures, 2);
  assert.equal(diagnosticsSnapshot.metrics.deliveryRetryExhaustions, 1);
  assert.ok(diagnostics.some((entry) => entry.event === 'pattern_recall_delivery_retry_exhausted'));
  assert.equal(envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').pendingDelivery.revision, 2);
});