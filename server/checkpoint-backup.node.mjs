import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { CheckpointStore } from './checkpoint-store.mjs';
import { createBackup, exportBackup, importBackup, previewBackup } from './checkpoint-backup.mjs';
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
    assert.throws(() => importBackup(f.checkpoint, f.backup), /checksum mismatch/);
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
