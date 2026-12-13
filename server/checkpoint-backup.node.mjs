import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { CheckpointStore } from './checkpoint-store.mjs';
import { createBackup, createRestorePlan, exportBackup, importBackup, inspectRestoreHistory, previewBackup, previewBackupReport, reconcileUnchangedPreparedRestore } from './checkpoint-backup.mjs';
import { validateRegistrySnapshot } from './room-registry.mjs';

function fixture() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'wii-party-backup-'));
  const checkpoint = path.join(dir, 'lan-checkpoint.json');
  const backup = path.join(dir, 'portable-backup.json');
  const store = new CheckpointStore(checkpoint);
  return { dir, checkpoint, backup, store };
}
const empty = { schemaVersion: 1, rooms: [] };
function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map((key) => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  return JSON.stringify(value);
}

test('exports a versioned, checksummed backup and previews it without changing live storage', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const before = readFileSync(f.checkpoint, 'utf8');
    const result = exportBackup(f.checkpoint, f.backup);
    const preview = previewBackup(readFileSync(f.backup));
    assert.equal(result.formatVersion, 2);
    assert.equal(preview.valid, true);
    assert.equal(preview.migrated, false);
    assert.equal(preview.snapshot.rooms.length, 0);
    assert.equal(readFileSync(f.checkpoint, 'utf8'), before);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('rejects tampered backups before touching the existing checkpoint', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const before = readFileSync(f.checkpoint, 'utf8');
    const bad = createBackup(JSON.parse(before));
    bad.checkpoint.rooms.push({ code: 'BROKEN' });
    writeFileSync(f.backup, JSON.stringify(bad));
    assert.throws(() => importBackup(f.checkpoint, f.backup), /체크섬이 일치하지 않습니다/);
    assert.equal(readFileSync(f.checkpoint, 'utf8'), before);
    assert.equal(readdirSync(f.dir).some((name) => name.startsWith('portable-backup.json.rejected-')), true);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('migrates a valid format-v1 backup to format v2 during read-only preview', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const checkpoint = JSON.parse(readFileSync(f.checkpoint, 'utf8'));
    const payload = { formatVersion: 1, exportedAt: '2026-01-01T00:00:00.000Z', checkpoint };
    payload.checksum = createHash('sha256').update(stable(payload)).digest('hex');
    const preview = previewBackup(JSON.stringify(payload));
    assert.equal(preview.migrated, true);
    assert.equal(preview.fromVersion, 1);
    assert.equal(preview.toVersion, 2);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('restores the original checkpoint when post-write verification fails', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const original = readFileSync(f.checkpoint, 'utf8');
    const sourceStore = new CheckpointStore(f.checkpoint + '.source');
    sourceStore.save(empty, validateRegistrySnapshot);
    const backup = createBackup(JSON.parse(readFileSync(f.checkpoint + '.source', 'utf8')));
    writeFileSync(f.backup, JSON.stringify(backup));
    const failingStore = new CheckpointStore(f.checkpoint);
    failingStore.load = () => ({ status: 'rejected' });
    assert.throws(() => importBackup(f.checkpoint, f.backup, failingStore), /post-write verification/);
    assert.equal(readFileSync(f.checkpoint, 'utf8'), original);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('refuses to overwrite an existing backup or alias the live checkpoint', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    writeFileSync(f.backup, 'keep');
    assert.throws(() => exportBackup(f.checkpoint, f.backup), /already exists/);
    assert.throws(() => exportBackup(f.checkpoint, f.checkpoint), /must not replace/);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

function roomCheckpoint(participants = [{ id: 'phone-identity-1', name: 'Player 1', playerSlot: 0 }]) {
  const room = {
    code: 'ROOM1', participants, state: {
      players: [{ id: 'phone-identity-1', name: 'Player 1', rolls: [], score: 0 }],
      activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false,
    },
    stateRevision: 7, seenEvents: ['phoneabcd-77'],
    pendingRoll: { eventId: 'phoneabcd-77', pins: 3, playerId: 'phone-identity-1', playerSlot: 0 },
    lastActivityAt: 1000,
  };
  const snapshot = { schemaVersion: 1, rooms: [room] };
  const savedAt = '2026-12-13T00:00:00.000Z';
  const checkpointPayload = { schemaVersion: 1, savedAt, rooms: snapshot.rooms };
  const checkpoint = { ...checkpointPayload, checksum: createHash('sha256').update(stable(checkpointPayload)).digest('hex') };
  const payload = { formatVersion: 2, exportedAt: savedAt, checkpoint };
  return { snapshot, checkpoint, backup: { ...payload, checksum: createHash('sha256').update(stable(payload)).digest('hex') } };
}

test('preview report lists room participant IDs, player slots, revision, and pending roll without writing', () => {
  const f = fixture();
  try {
    const data = roomCheckpoint();
    const before = 'existing-checkpoint-must-not-change';
    writeFileSync(f.checkpoint, before);
    writeFileSync(f.backup, JSON.stringify(data.backup));
    const report = previewBackupReport(readFileSync(f.backup));
    assert.equal(report.valid, true);
    assert.equal(report.roomCount, 1);
    assert.equal(report.participantCount, 1);
    assert.equal(report.pendingRollCount, 1);
    assert.deepEqual(report.rooms[0].participants, [{
      participantId: 'phone-identity-1', name: 'Player 1', playerSlot: 0,
    }]);
    assert.equal(report.rooms[0].stateRevision, 7);
    assert.deepEqual(report.rooms[0].pendingRoll, {
      eventId: 'phoneabcd-77', participantId: 'phone-identity-1',
      playerSlot: 0, pins: 3, status: 'awaiting-tv-acknowledgement',
    });
    assert.equal(readFileSync(f.checkpoint, 'utf8'), before);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('preview explains participant ID and player-slot collisions before restore', () => {
  const f = fixture();
  try {
    const data = roomCheckpoint([
      { id: 'phone-identity-1', name: 'One', playerSlot: 0 },
      { id: 'phone-identity-2', name: 'Two', playerSlot: 0 },
    ]);
    data.backup.checkpoint.rooms[0].pendingRoll = null;
    data.backup.checkpoint.checksum = createHash('sha256').update(stable({
      schemaVersion: 1, savedAt: data.backup.checkpoint.savedAt,
      rooms: data.backup.checkpoint.rooms,
    })).digest('hex');
    const payload = { formatVersion: 2, exportedAt: data.backup.exportedAt, checkpoint: data.backup.checkpoint };
    data.backup.checksum = createHash('sha256').update(stable(payload)).digest('hex');
    const report = previewBackupReport(JSON.stringify(data.backup));
    assert.equal(report.valid, false);
    assert.equal(report.error.code, 'restore_conflict');
    assert.equal(report.error.details.some(issue => issue.code === 'duplicate_player_slot' && issue.playerSlot === 0), true);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('preview describes v1 to v2 migration and leaves the source backup unchanged', () => {
  const f = fixture();
  try {
    const data = roomCheckpoint();
    const payload = { formatVersion: 1, exportedAt: data.backup.exportedAt, checkpoint: data.checkpoint };
    const backup = { ...payload, checksum: createHash('sha256').update(stable(payload)).digest('hex') };
    const original = JSON.stringify(backup);
    const report = previewBackupReport(original);
    assert.equal(report.valid, true);
    assert.deepEqual(report.migration, {
      required: true, fromVersion: 1, toVersion: 2, applied: true,
      scope: 'backup-envelope-only; nested-room-checkpoint-remains-schema-v1',
    });
    assert.equal(original, JSON.stringify(backup));
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('reports pending-roll participant mismatch as a restore conflict', () => {
  const f = fixture();
  try {
    const data = roomCheckpoint([{ id: 'phone-identity-2', name: 'Other', playerSlot: 0 }]);
    data.backup.checkpoint.checksum = createHash('sha256').update(stable({
      schemaVersion: 1, savedAt: data.backup.checkpoint.savedAt, rooms: data.backup.checkpoint.rooms,
    })).digest('hex');
    const payload = { formatVersion: 2, exportedAt: data.backup.exportedAt, checkpoint: data.backup.checkpoint };
    data.backup.checksum = createHash('sha256').update(stable(payload)).digest('hex');
    const report = previewBackupReport(JSON.stringify(data.backup));
    assert.equal(report.valid, false);
    assert.equal(report.error.details.some(issue => issue.code === 'pending_roll_participant_missing'), true);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});


test('selective restore replaces selected rooms and preserves unselected live rooms', () => {
  const f = fixture();
  try {
    const existingA = roomCheckpoint(); existingA.snapshot.rooms[0].code = 'ROOM1';
    const existingB = roomCheckpoint(); existingB.snapshot.rooms[0].code = 'ROOM2';
    const incomingA = roomCheckpoint(); incomingA.snapshot.rooms[0].code = 'ROOM1'; incomingA.snapshot.rooms[0].stateRevision = 19;
    const incomingB = roomCheckpoint(); incomingB.snapshot.rooms[0].code = 'ROOM3';
    f.store.save({ schemaVersion: 1, rooms: [...existingA.snapshot.rooms, ...existingB.snapshot.rooms] }, validateRegistrySnapshot);
    const payload = { schemaVersion: 1, savedAt: '2026-12-13T00:00:00.000Z', rooms: [...incomingA.snapshot.rooms, ...incomingB.snapshot.rooms] };
    const checkpoint = { ...payload, checksum: createHash('sha256').update(stable(payload)).digest('hex') };
    const backupPayload = { formatVersion: 2, exportedAt: payload.savedAt, checkpoint };
    const backup = { ...backupPayload, checksum: createHash('sha256').update(stable(backupPayload)).digest('hex') };
    writeFileSync(f.backup, JSON.stringify(backup));
    const plan = createRestorePlan(readFileSync(f.backup), ['ROOM1'], f.checkpoint);
    assert.equal(plan.checkpointDigest, createHash('sha256').update(readFileSync(f.checkpoint)).digest('hex'));
    assert.deepEqual(plan.replaceRoomCodes, ['ROOM1']);
    assert.deepEqual(plan.preservedRoomCodes, ['ROOM2']);
    const result = importBackup(f.checkpoint, f.backup, f.store, { roomCodes: ['ROOM1'] });
    assert.deepEqual(result.selectedRoomCodes, ['ROOM1']);
    assert.deepEqual(f.store.load(validateRegistrySnapshot).snapshot.rooms.map(room => [room.code, room.stateRevision]), [['ROOM2', 7], ['ROOM1', 19]]);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('restore plan rejects unknown and duplicate room selections', () => {
  const f = fixture();
  try {
    const data = roomCheckpoint(); writeFileSync(f.backup, JSON.stringify(data.backup));
    assert.throws(() => createRestorePlan(readFileSync(f.backup), ['MISSING'], f.checkpoint), /없는 방 코드/);
    assert.throws(() => createRestorePlan(readFileSync(f.backup), ['ROOM1', 'ROOM1'], f.checkpoint), /중복 없이/);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('restore history records append-only hash-chained verified rollback', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const original = readFileSync(f.checkpoint);
    const sourceStore = new CheckpointStore(f.checkpoint + '.source'); sourceStore.save(empty, validateRegistrySnapshot);
    writeFileSync(f.backup, JSON.stringify(createBackup(JSON.parse(readFileSync(f.checkpoint + '.source', 'utf8')))));
    const failingStore = new CheckpointStore(f.checkpoint); failingStore.load = () => ({ status: 'rejected' });
    assert.throws(() => importBackup(f.checkpoint, f.backup, failingStore), /post-write verification/);
    assert.equal(readFileSync(f.checkpoint).equals(original), true);
    const history = readFileSync(f.checkpoint + '.restore-history.jsonl', 'utf8').trim().split('\n').map(JSON.parse);
    assert.deepEqual(history.map(row => row.status), ['prepared', 'rolled_back']);
    assert.equal(history[1].rollbackVerified, true);
    assert.equal(history[1].previousDigest, history[0].recordDigest);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});


test('restore planning refuses an invalid live checkpoint without quarantining or changing it', () => {
  const f = fixture();
  try {
    const data = roomCheckpoint(); writeFileSync(f.backup, JSON.stringify(data.backup));
    const invalid = Buffer.from('existing-invalid-checkpoint');
    writeFileSync(f.checkpoint, invalid);
    assert.throws(() => createRestorePlan(readFileSync(f.backup), ['ROOM1'], f.checkpoint), /원본 파일은 변경하거나 격리하지 않았습니다/);
    assert.equal(readFileSync(f.checkpoint).equals(invalid), true);
    assert.equal(readdirSync(f.dir).some(name => name.includes('.rejected-')), false);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('restore import rejects a stale confirmation digest before writing', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const before = readFileSync(f.checkpoint);
    const sourceStore = new CheckpointStore(f.checkpoint + '.source'); sourceStore.save(empty, validateRegistrySnapshot);
    writeFileSync(f.backup, JSON.stringify(createBackup(JSON.parse(readFileSync(f.checkpoint + '.source', 'utf8')))));
    assert.throws(() => importBackup(f.checkpoint, f.backup, f.store, { expectedCheckpointDigest: '0'.repeat(64) }), /확인 이후 기존 체크포인트가 변경/);
    assert.equal(readFileSync(f.checkpoint).equals(before), true);
    assert.equal(readdirSync(f.dir).some(name => name.endsWith('.restore-history.jsonl')), false);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});


test('restore history inspection detects interrupted prepared work and resolves only unchanged checkpoint bytes', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const original = readFileSync(f.checkpoint);
    const beforeDigest = createHash('sha256').update(original).digest('hex');
    const payload = {
      sequence: 1, at: '2026-12-13T00:00:00.000Z', status: 'prepared',
      previousDigest: null, transactionId: 'interrupted-tx-1',
      selectedRoomCodes: ['ROOM1'], addedRoomCodes: ['ROOM1'],
      replacedRoomCodes: [], preservedRoomCodes: [], beforeDigest,
    };
    const row = { ...payload, recordDigest: createHash('sha256').update(stable(payload)).digest('hex') };
    writeFileSync(f.checkpoint + '.restore-history.jsonl', JSON.stringify(row) + '\n');
    const report = inspectRestoreHistory(f.checkpoint);
    assert.equal(report.valid, true);
    assert.equal(report.pendingPrepared.length, 1);
    assert.equal(report.pendingPrepared[0].checkpointState, 'matches_before');
    assert.equal(readFileSync(f.checkpoint).equals(original), true);
    writeFileSync(f.backup, JSON.stringify(createBackup(JSON.parse(original.toString('utf8')))));
    assert.throws(() => importBackup(f.checkpoint, f.backup, f.store, { expectedCheckpointDigest: beforeDigest }), /미해결 prepared 복원 작업/);
    assert.equal(readFileSync(f.checkpoint).equals(original), true);
    const recovered = reconcileUnchangedPreparedRestore(f.checkpoint, 1, beforeDigest);
    assert.equal(recovered.reconciled, true);
    assert.equal(recovered.checkpointChanged, false);
    const verified = inspectRestoreHistory(f.checkpoint);
    assert.equal(verified.valid, true);
    assert.equal(verified.pendingPrepared.length, 0);
    assert.deepEqual(verified.records.map(record => record.status), ['prepared', 'reconciled_unchanged']);
    assert.equal(readFileSync(f.checkpoint).equals(original), true);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('restore recovery refuses to reconcile a prepared operation after checkpoint bytes changed', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const beforeDigest = createHash('sha256').update(readFileSync(f.checkpoint)).digest('hex');
    const payload = {
      sequence: 1, at: '2026-12-13T00:00:00.000Z', status: 'prepared',
      previousDigest: null, transactionId: 'interrupted-tx-2',
      selectedRoomCodes: ['ROOM1'], addedRoomCodes: ['ROOM1'],
      replacedRoomCodes: [], preservedRoomCodes: [], beforeDigest,
    };
    const row = { ...payload, recordDigest: createHash('sha256').update(stable(payload)).digest('hex') };
    writeFileSync(f.checkpoint + '.restore-history.jsonl', JSON.stringify(row) + '\n');
    writeFileSync(f.checkpoint, 'changed-after-prepared');
    const changed = readFileSync(f.checkpoint);
    const report = inspectRestoreHistory(f.checkpoint);
    assert.equal(report.pendingPrepared[0].checkpointState, 'changed_or_missing');
    assert.throws(() => reconcileUnchangedPreparedRestore(f.checkpoint, 1, createHash('sha256').update(changed).digest('hex')), /자동 정리를 거부/);
    assert.equal(readFileSync(f.checkpoint).equals(changed), true);
    assert.equal(inspectRestoreHistory(f.checkpoint).pendingPrepared.length, 1);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('restore history verifier reports a modified record without changing history or checkpoint', () => {
  const f = fixture();
  try {
    f.store.save(empty, validateRegistrySnapshot);
    const before = readFileSync(f.checkpoint);
    writeFileSync(f.checkpoint + '.restore-history.jsonl', '{"sequence":1,"status":"prepared","previousDigest":null,"recordDigest":"bad"}' + String.fromCharCode(10));
    const historyBefore = readFileSync(f.checkpoint + '.restore-history.jsonl');
    const report = inspectRestoreHistory(f.checkpoint);
    assert.equal(report.valid, false);
    assert.match(report.error, /recordDigest SHA-256/);
    assert.equal(readFileSync(f.checkpoint).equals(before), true);
    assert.equal(readFileSync(f.checkpoint + '.restore-history.jsonl').equals(historyBefore), true);
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});
