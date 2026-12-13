import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { acquireCheckpointDirectoryLock, createTvHostCredential, getLanInterfaceAddresses, getLanOriginOptions, parseAllowedOrigins } from './host-security.mjs';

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

test('discovers only non-internal RFC1918 IPv4 interfaces and includes exact origins by default', () => {
  const interfaces = {
    lo: [{ address: '127.0.0.1', family: 'IPv4', internal: true }],
    wlan0: [{ address: '192.168.1.20', family: 'IPv4', internal: false }],
    eth0: [{ address: '10.0.0.12', family: 4, internal: false }],
    public0: [{ address: '8.8.8.8', family: 'IPv4', internal: false }],
    link0: [{ address: '169.254.2.3', family: 'IPv4', internal: false }],
    outside: [{ address: '172.32.0.2', family: 'IPv4', internal: false }],
  };
  const found = getLanInterfaceAddresses(interfaces, 4173);
  assert.deepEqual(found.map((item) => item.origin), ['http://10.0.0.12:4173', 'http://192.168.1.20:4173']);
  const allowed = parseAllowedOrigins(undefined, 4173, interfaces);
  assert.deepEqual(allowed, ['http://localhost:4173', 'http://127.0.0.1:4173', ...found.map((item) => item.origin)]);
  const options = getLanOriginOptions(allowed, found);
  assert.equal(options.find((item) => item.origin === 'http://localhost:4173').shareable, false);
  assert.equal(options.find((item) => item.origin === 'http://192.168.1.20:4173').shareable, true);
});
test('only explicitly configured local DNS names and private origins are shareable', () => {
  const options = getLanOriginOptions(['https://party.lan', 'https://public.example.com'], [], true);
  assert.equal(options[0].shareable, true);
  assert.equal(options[1].shareable, false);
});
