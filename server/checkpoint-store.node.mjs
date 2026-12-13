import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { CheckpointStore } from './checkpoint-store.mjs';
import { createMultiGameCheckpointEnvelope, processPendingAction, replayCommittedSnapshot, wrapLegacyBowlingCheckpointV1 } from './pattern-recall-lan-contract.mjs';
import { validateRegistrySnapshot } from './room-registry.mjs';
import { beginPatternRecall, createPatternGame } from '../src/game/pattern-recall.ts';

const patternState = createPatternGame(['P1'], 42, 1);

function fixture() {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-party-checkpoint-'));
  return { directory, file: path.join(directory, 'lan-checkpoint.json'), store: new CheckpointStore(path.join(directory, 'lan-checkpoint.json')) };
}
const emptySnapshot = { schemaVersion: 1, rooms: [] };

test('writes a versioned checkpoint atomically and restores it with a valid digest', () => {
  const f = fixture();
  try {
    const saved = f.store.save(emptySnapshot, validateRegistrySnapshot);
    const loaded = f.store.load(validateRegistrySnapshot);
    assert.equal(loaded.status, 'restored');
    assert.deepEqual(loaded.snapshot, emptySnapshot);
    assert.match(saved.checksum, /^[a-f0-9]{64}$/);
    assert.equal(statSync(f.file).mode & 0o777, 0o600);
    assert.equal(readdirSync(f.directory).some((name) => name.includes('.tmp-')), false);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});

test('returns missing without creating storage when no checkpoint exists', () => {
  const f = fixture();
  try {
    assert.deepEqual(f.store.load(validateRegistrySnapshot), { status: 'missing', snapshot: null });
    assert.equal(readdirSync(f.directory).length, 0);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});

test('quarantines malformed JSON instead of silently treating it as a valid empty game', () => {
  const f = fixture();
  try {
    writeFileSync(f.file, '{broken', 'utf8');
    const loaded = f.store.load(validateRegistrySnapshot);
    assert.equal(loaded.status, 'rejected');
    assert.equal(loaded.reason, 'invalid_json');
    assert.equal(readdirSync(f.directory).some((name) => name.startsWith('lan-checkpoint.json.rejected-')), true);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});

test('rejects a modified checkpoint whose checksum no longer matches', () => {
  const f = fixture();
  try {
    f.store.save(emptySnapshot, validateRegistrySnapshot);
    const envelope = JSON.parse(readFileSync(f.file, 'utf8'));
    envelope.rooms.push({ code: 'ROOM1' });
    writeFileSync(f.file, JSON.stringify(envelope), 'utf8');
    const loaded = f.store.load(validateRegistrySnapshot);
    assert.equal(loaded.status, 'rejected');
    assert.equal(loaded.reason, 'invalid_schema_or_checksum');
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});

test('refuses unsupported schemas and invalid snapshots on save', () => {
  const f = fixture();
  try {
    assert.throws(() => f.store.save({ schemaVersion: 99, rooms: [] }, validateRegistrySnapshot), /Refusing invalid/);
    writeFileSync(f.file, JSON.stringify({ schemaVersion: 99, savedAt: new Date().toISOString(), rooms: [], checksum: '0'.repeat(64) }));
    assert.equal(f.store.load(validateRegistrySnapshot).status, 'rejected');
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});


function multiGameEnvelope(patternGame = { gameId: 'pattern-recall', gameSchemaVersion: 1, state: patternState,
  revision: 0, pendingAction: null, processedEvents: [] }) {
  const bowlingState = { players: [{ id: 'p1', name: 'P1', rolls: [], score: 0 }],
    activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
  return createMultiGameCheckpointEnvelope({
    savedAt: '2026-12-13T00:00:00.000Z',
    migration: { fromSchemaVersion: 2, mode: 'explicit-opt-in', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'ROOM1', participants: [{ id: 'phone-identity-1', name: 'P1', playerSlot: 0 }], games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: bowlingState, revision: 3,
        pendingAction: null, processedEvents: [], legacyEventIds: ['event-0001'] },
      patternGame,
    ] }],
  });
}

test('dual reader preserves schema-v1 bytes and exposes a validated bowling projection from schema v2', () => {
  const f = fixture();
  try {
    const legacySnapshot = { schemaVersion: 1, rooms: [{
      code: 'ROOM1', participants: [{ id: 'phone-identity-1', name: 'P1', playerSlot: 0 }],
      state: { players: [{ id: 'p1', name: 'P1', rolls: [], score: 0 }],
        activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false },
      stateRevision: 3, seenEvents: ['event-0001'], pendingRoll: null, lastActivityAt: 123456,
    }] };
    f.store.save(legacySnapshot, validateRegistrySnapshot);
    const original = readFileSync(f.file);
    const historyPath = f.file + '.restore-history.jsonl';
    const historyBytes = Buffer.from('{"sequence":1,"status":"committed"}\n');
    writeFileSync(historyPath, historyBytes);
    const legacyEnvelope = JSON.parse(original.toString('utf8'));
    const wrapped = wrapLegacyBowlingCheckpointV1(legacyEnvelope);
    const v2 = createMultiGameCheckpointEnvelope({ savedAt: wrapped.savedAt, migration: wrapped.migration,
      rooms: wrapped.rooms.map((room) => ({ ...room, games: [...room.games,
        { gameId: 'pattern-recall', gameSchemaVersion: 1, state: patternState, revision: 0,
          pendingAction: null, processedEvents: [] }] })) });
    assert.throws(() => f.store.saveMultiGame(v2), /explicit opt-in/);
    assert.deepEqual(readFileSync(f.file), original);
    f.store.saveMultiGame(v2, { explicitOptIn: true, validateLegacySnapshot: validateRegistrySnapshot });
    const backup = readdirSync(f.directory).find((name) => name.includes('.schema-v1-preserved-'));
    assert.ok(backup);
    assert.deepEqual(readFileSync(path.join(f.directory, backup)), original);
    assert.deepEqual(readFileSync(historyPath), historyBytes);
    const reader = new CheckpointStore(f.file);
    const loaded = reader.load(validateRegistrySnapshot);
    assert.equal(loaded.status, 'restored');
    assert.equal(loaded.schemaVersion, 2);
    assert.equal(loaded.bowlingProjection, true);
    assert.equal(loaded.snapshot.rooms[0].stateRevision, 3);
    assert.equal(loaded.snapshot.rooms[0].lastActivityAt, 123456);
    assert.deepEqual(loaded.snapshot.rooms[0].seenEvents, ['event-0001']);
    const nextSnapshot = JSON.parse(JSON.stringify(loaded.snapshot));
    nextSnapshot.rooms[0].stateRevision = 4;
    nextSnapshot.rooms[0].state.ball = 2;
    reader.save(nextSnapshot, validateRegistrySnapshot);
    const updatedEnvelope = JSON.parse(readFileSync(f.file, 'utf8'));
    assert.deepEqual(updatedEnvelope.rooms[0].games.map((game) => game.gameId), ['pattern-recall', 'bowling']);
    assert.deepEqual(updatedEnvelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall').state, patternState);
    assert.equal(updatedEnvelope.rooms[0].games.find((game) => game.gameId === 'bowling').revision, 4);
    assert.equal(updatedEnvelope.rooms[0].lastActivityAt, 123456);
    assert.throws(() => new CheckpointStore(f.file).save({ schemaVersion: 1, rooms: [] }, validateRegistrySnapshot), /existing schema-v2/);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});

test('v2 multi-game checkpoint persists pending intent and recovers committed notification without reapplying', async () => {
  const f = fixture();
  try {
    const pendingGame = { gameId: 'pattern-recall', gameSchemaVersion: 1, state: patternState, revision: 0,
      pendingAction: { eventId: 'action-0001', actorId: 'actor-0001', playerSlot: 0,
        expectedRevision: 0, fingerprint: 'a'.repeat(64), action: { type: 'begin' } }, processedEvents: [] };
    const initial = multiGameEnvelope(pendingGame);
    f.store.saveMultiGame(initial, { explicitOptIn: true });
    const makeAdapter = ({ crashAt = null, log = [] } = {}) => ({
      persist: async (snapshot) => {
        log.push(snapshot.pendingAction ? 'persist-pending' : 'persist-committed');
        const current = JSON.parse(readFileSync(f.file, 'utf8'));
        const next = createMultiGameCheckpointEnvelope({ savedAt: current.savedAt, migration: current.migration,
          rooms: current.rooms.map((room) => ({ ...room, games: room.games.map((game) =>
            game.gameId === 'pattern-recall' ? { ...game, state: snapshot.state, revision: snapshot.revision,
              pendingAction: snapshot.pendingAction, processedEvents: snapshot.processedEvents } : game) })) });
        f.store.saveMultiGame(next, { explicitOptIn: true });
        if (crashAt === log.at(-1)) throw new Error('crash:' + crashAt);
      },
      apply: (state) => { log.push('apply'); if (crashAt === 'apply') throw new Error('crash:apply'); return beginPatternRecall(state); },
      broadcast: async () => { log.push('broadcast'); if (crashAt === 'broadcast') throw new Error('crash:broadcast'); },
      ack: async () => { log.push('ack'); if (crashAt === 'ack') throw new Error('crash:ack'); },
    });
    const source = { state: pendingGame.state, revision: 0, pendingAction: pendingGame.pendingAction,
      pendingPersisted: false, processedEvents: [] };
    const log = [];
    await assert.rejects(processPendingAction({ snapshot: source, adapter: makeAdapter({ crashAt: 'broadcast', log }) }), /crash:broadcast/);
    assert.deepEqual(log, ['persist-pending', 'apply', 'persist-committed', 'broadcast']);
    const recoveredStore = new CheckpointStore(f.file);
    const recovered = recoveredStore.load(validateRegistrySnapshot).envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall');
    assert.deepEqual(recovered.state, beginPatternRecall(patternState));
    assert.equal(recovered.revision, 1);
    assert.equal(recovered.pendingAction, null);
    let applyCalls = 0;
    const replayLog = [];
    const replay = await replayCommittedSnapshot({
      snapshot: { state: recovered.state, revision: recovered.revision, pendingAction: recovered.pendingAction,
        processedEvents: recovered.processedEvents },
      eventId: 'action-0001',
      adapter: { broadcast: async () => replayLog.push('broadcast'), ack: async () => replayLog.push('ack'),
        apply: () => { applyCalls += 1; } },
    });
    assert.equal(replay.status, 'replayed');
    assert.deepEqual(replayLog, ['broadcast', 'ack']);
    assert.equal(applyCalls, 0);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});

test('v2 write rejects unsupported schema without changing the existing v1 checkpoint', () => {
  const f = fixture();
  try {
    f.store.save({ schemaVersion: 1, rooms: [] }, validateRegistrySnapshot);
    const before = readFileSync(f.file);
    const bad = { ...multiGameEnvelope(), schemaVersion: 99 };
    assert.throws(() => f.store.saveMultiGame(bad, { explicitOptIn: true }), /invalid schema-v2/);
    assert.deepEqual(readFileSync(f.file), before);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});

test('crash before committed fsync leaves pending intent durable for deterministic restart replay', async () => {
  const f = fixture();
  try {
    const pendingGame = { gameId: 'pattern-recall', gameSchemaVersion: 1, state: patternState, revision: 0,
      pendingAction: { eventId: 'action-0002', actorId: 'actor-0001', playerSlot: 0,
        expectedRevision: 0, fingerprint: 'b'.repeat(64), action: { type: 'begin' } }, processedEvents: [] };
    f.store.saveMultiGame(multiGameEnvelope(pendingGame), { explicitOptIn: true });
    const persist = async (snapshot) => {
      const current = JSON.parse(readFileSync(f.file, 'utf8'));
      const next = createMultiGameCheckpointEnvelope({ savedAt: current.savedAt, migration: current.migration,
        rooms: current.rooms.map((room) => ({ ...room, games: room.games.map((game) =>
          game.gameId === 'pattern-recall' ? { ...game, state: snapshot.state, revision: snapshot.revision,
            pendingAction: snapshot.pendingAction, processedEvents: snapshot.processedEvents } : game) })) });
      f.store.saveMultiGame(next, { explicitOptIn: true });
    };
    const initial = { state: pendingGame.state, revision: 0, pendingAction: pendingGame.pendingAction,
      pendingPersisted: false, processedEvents: [] };
    await assert.rejects(processPendingAction({ snapshot: initial, adapter: {
      persist: async (snapshot) => {
        if (!snapshot.pendingAction) throw new Error('crash:before-committed-fsync');
        await persist(snapshot);
      },
      apply: (state) => beginPatternRecall(state),
      broadcast: async () => {}, ack: async () => {},
    } }), /crash:before-committed-fsync/);
    const restarted = new CheckpointStore(f.file).load(validateRegistrySnapshot).envelope.rooms[0].games.find((game) => game.gameId === 'pattern-recall');
    assert.deepEqual(restarted.state, patternState);
    assert.equal(restarted.revision, 0);
    assert.equal(restarted.pendingAction.eventId, 'action-0002');
    const log = [];
    const result = await processPendingAction({ snapshot: { state: restarted.state, revision: restarted.revision,
      pendingAction: restarted.pendingAction, pendingPersisted: true, processedEvents: restarted.processedEvents },
      adapter: { persist, apply: (state) => { log.push('apply'); return beginPatternRecall(state); },
        broadcast: async () => log.push('broadcast'), ack: async () => log.push('ack') } });
    assert.deepEqual(log, ['apply', 'broadcast', 'ack']);
    assert.deepEqual(result.snapshot.state, beginPatternRecall(patternState));
    assert.equal(result.snapshot.revision, 1);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});


test('refuses copy-only migration when a schema-v1 room has unknown fields that v2 would drop', () => {
  const f = fixture();
  try {
    const legacySnapshot = { schemaVersion: 1, rooms: [{
      code: 'ROOM1', participants: [], state: null, stateRevision: 0,
      seenEvents: [], pendingRoll: null, experimentalMeta: { keep: true },
    }] };
    f.store.save(legacySnapshot, validateRegistrySnapshot);
    const before = readFileSync(f.file);
    const wrapped = wrapLegacyBowlingCheckpointV1(JSON.parse(before.toString('utf8')));
    assert.throws(() => f.store.saveMultiGame(wrapped, {
      explicitOptIn: true, validateLegacySnapshot: validateRegistrySnapshot,
    }), /unknown schema-v1 checkpoint fields/);
    assert.deepEqual(readFileSync(f.file), before);
  } finally { rmSync(f.directory, { recursive: true, force: true }); }
});
