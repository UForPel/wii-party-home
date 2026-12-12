import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { CheckpointStore } from './checkpoint-store.mjs';
import { validateRegistrySnapshot } from './room-registry.mjs';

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
