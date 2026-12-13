import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { acquireCheckpointDirectoryLock, createTvHostCredential, parseAllowedOrigins } from './host-security.mjs';

test('creates a high-entropy short-lived TV credential without writing it to disk', () => {
  const credential = createTvHostCredential({ now: 1000, ttlMs: 60_000 });
  assert.equal(Buffer.from(credential.token, 'base64url').length, 32);
  assert.equal(credential.expiresAt, 61_000);
});

test('parses only a bounded set of exact HTTP(S) origins', () => {
  assert.deepEqual(parseAllowedOrigins('http://192.168.1.20:4173,https://party.example.test', 4173),
    ['http://192.168.1.20:4173', 'https://party.example.test']);
  for (const value of ['https://example.test/path', 'https://*.example.test', 'http://u:p@example.test',
    'http://example.test, http://example.test', Array.from({length: 17}, (_, i) => `http://host${i}.test`).join(',')]) {
    assert.throws(() => parseAllowedOrigins(value), /origin/i);
  }
});

test('exclusive checkpoint lock rejects concurrent hosts and releases only its own token', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-host-lock-'));
  try {
    const lock = acquireCheckpointDirectoryLock(directory);
    assert.ok(readFileSync(lock.lockPath, 'utf8').includes(String(process.pid)));
    assert.throws(() => acquireCheckpointDirectoryLock(directory), /already locked/);
    assert.equal(lock.release(), true);
    assert.equal(lock.release(), false);
    assert.deepEqual(readdirSync(directory), []);
  } finally { rmSync(directory, { recursive: true, force: true }); }
});

test('does not automatically remove a stale lock; manual recovery remains explicit', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'wii-host-stale-'));
  try {
    const lock = acquireCheckpointDirectoryLock(directory);
    const pathName = lock.lockPath;
    lock.release();
    const stale = acquireCheckpointDirectoryLock(directory);
    const record = JSON.parse(readFileSync(pathName, 'utf8'));
    record.pid = 99999999;
    writeFileSync(pathName, JSON.stringify(record));
    assert.throws(() => acquireCheckpointDirectoryLock(directory), /manual stale-lock recovery/);
    stale.release();
  } finally { rmSync(directory, { recursive: true, force: true }); }
});
