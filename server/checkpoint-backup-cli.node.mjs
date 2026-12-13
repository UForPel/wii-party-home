import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CheckpointStore } from './checkpoint-store.mjs';
import { validateRegistrySnapshot } from './room-registry.mjs';

const cliPath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'checkpoint-backup.mjs');
const empty = { schemaVersion: 1, rooms: [] };

function fixture() {
  const root = mkdtempSync(path.join(os.tmpdir(), 'wii-party-history-cli-'));
  const dataDir = path.join(root, 'data');
  const checkpoint = path.join(dataDir, 'lan-checkpoint.json');
  new CheckpointStore(checkpoint).save(empty, validateRegistrySnapshot);
  return { root, dataDir, checkpoint, history: checkpoint + '.restore-history.jsonl' };
}

function runCli(dataDir, ...args) {
  return spawnSync(process.execPath, [cliPath, ...args], {
    cwd: path.dirname(dataDir),
    env: { ...process.env, WII_PARTY_HOME_DATA_DIR: dataDir },
    encoding: 'utf8',
  });
}

function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  return JSON.stringify(value);
}

function writeRows(historyPath, payloads) {
  let previousDigest = null;
  const rows = payloads.map(payload => {
    const rowPayload = { previousDigest, ...payload };
    const recordDigest = createHash('sha256').update(stable(rowPayload)).digest('hex');
    previousDigest = recordDigest;
    return { ...rowPayload, recordDigest };
  });
  writeFileSync(historyPath, rows.map(row => JSON.stringify(row)).join(String.fromCharCode(10)) + String.fromCharCode(10));
  return rows;
}

function preparedPayload(sequence = 1, transactionId = 'cli-recovery-1') {
  return {
    sequence, at: '2026-12-13T00:00:00.000Z', status: 'prepared', transactionId,
    selectedRoomCodes: [], addedRoomCodes: [], replacedRoomCodes: [], preservedRoomCodes: [],
    beforeDigest: null,
  };
}

test('real CLI processes inspect an empty ledger and verify it without modifying the checkpoint', () => {
  const f = fixture();
  try {
    const checkpointBefore = readFileSync(f.checkpoint);
    for (const command of ['history', 'history:verify', 'recover']) {
      const result = runCli(f.dataDir, command);
      assert.equal(result.status, 0, result.stderr);
      const output = JSON.parse(result.stdout);
      assert.equal(output.valid, true);
      if (command === 'recover') assert.deepEqual(output.pendingPrepared, []);
      else assert.equal(output.recordCount, 0);
    }
    assert.equal(readFileSync(f.checkpoint).equals(checkpointBefore), true);
  } finally { rmSync(f.root, { recursive: true, force: true }); }
});

test('real CLI processes block unresolved prepared work and require the exact --confirm-digest to reconcile it', () => {
  const f = fixture();
  try {
    const checkpointBefore = readFileSync(f.checkpoint);
    const beforeDigest = createHash('sha256').update(checkpointBefore).digest('hex');
    writeRows(f.history, [{ ...preparedPayload(), beforeDigest }]);

    const recover = runCli(f.dataDir, 'recover');
    assert.equal(recover.status, 2);
    assert.equal(JSON.parse(recover.stdout).pendingPrepared.length, 1);

    const verify = runCli(f.dataDir, 'history:verify');
    assert.equal(verify.status, 2);
    assert.equal(JSON.parse(verify.stdout).pendingPrepared[0].checkpointState, 'matches_before');

    const wrongConfirmation = runCli(f.dataDir, 'recover', '--resolve-unchanged', '1', '--confirm-digest', '0'.repeat(64));
    assert.equal(wrongConfirmation.status, 1);
    assert.match(wrongConfirmation.stderr, /일치하지 않습니다/);

    const reconcile = runCli(f.dataDir, 'recover', '--resolve-unchanged', '1', '--confirm-digest', beforeDigest);
    assert.equal(reconcile.status, 0, reconcile.stderr);
    assert.equal(JSON.parse(reconcile.stdout).reconciled, true);

    const verified = runCli(f.dataDir, 'history:verify');
    assert.equal(verified.status, 0, verified.stderr);
    assert.deepEqual(JSON.parse(verified.stdout).records.map(row => row.status), ['prepared', 'reconciled_unchanged']);
    assert.equal(readFileSync(f.checkpoint).equals(checkpointBefore), true);
  } finally { rmSync(f.root, { recursive: true, force: true }); }
});

test('real CLI diagnoses a partial final JSONL record and preserves both files', () => {
  const f = fixture();
  try {
    const checkpointBefore = readFileSync(f.checkpoint);
    const partial = '{"sequence":1,"status":"prepared"';
    writeFileSync(f.history, partial);
    const result = runCli(f.dataDir, 'history');
    assert.equal(result.status, 2);
    assert.match(JSON.parse(result.stdout).error, /부분 기록입니다 \\(line 1\\)/);
    assert.equal(readFileSync(f.history, 'utf8'), partial);
    assert.equal(readFileSync(f.checkpoint).equals(checkpointBefore), true);
  } finally { rmSync(f.root, { recursive: true, force: true }); }
});

test('real CLI distinguishes duplicate sequence numbers from broken previousDigest links', () => {
  const f = fixture();
  try {
    writeRows(f.history, [preparedPayload(1), preparedPayload(2, 'cli-recovery-2')]);
    const rows = readFileSync(f.history, 'utf8').trim().split(String.fromCharCode(10)).map(JSON.parse);
    rows[1].sequence = 1;
    const { recordDigest, ...payload } = rows[1];
    rows[1].recordDigest = createHash('sha256').update(stable(payload)).digest('hex');
    writeFileSync(f.history, rows.map(row => JSON.stringify(row)).join(String.fromCharCode(10)) + String.fromCharCode(10));
    const duplicate = runCli(f.dataDir, 'history:verify');
    assert.equal(duplicate.status, 2);
    assert.match(JSON.parse(duplicate.stdout).error, /중복 sequence 1 \(line 2\)/);

    writeRows(f.history, [preparedPayload(1), preparedPayload(2, 'cli-recovery-2')]);
    const validRows = readFileSync(f.history, 'utf8').trim().split(String.fromCharCode(10)).map(JSON.parse);
    validRows[1].previousDigest = 'f'.repeat(64);
    const { recordDigest: ignored, ...brokenPayload } = validRows[1];
    validRows[1].recordDigest = createHash('sha256').update(stable(brokenPayload)).digest('hex');
    writeFileSync(f.history, validRows.map(row => JSON.stringify(row)).join(String.fromCharCode(10)) + String.fromCharCode(10));
    const brokenChain = runCli(f.dataDir, 'history');
    assert.equal(brokenChain.status, 2);
    assert.match(JSON.parse(brokenChain.stdout).error, /previousDigest 연결 오류 \(line 2/);
  } finally { rmSync(f.root, { recursive: true, force: true }); }
});
