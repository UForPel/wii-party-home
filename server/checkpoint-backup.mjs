import { createHash, timingSafeEqual } from 'node:crypto';
import { closeSync, existsSync, fsyncSync, linkSync, mkdirSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CheckpointStore } from './checkpoint-store.mjs';
import { validateRegistrySnapshot } from './room-registry.mjs';

const FORMAT_VERSION = 2;
const MAX_BYTES = 8_000_000;
function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map((key) => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  return JSON.stringify(value);
}
function digest(value) { return createHash('sha256').update(stable(value)).digest('hex'); }
function matches(actual, expected) {
  return typeof actual === 'string' && /^[a-f0-9]{64}$/.test(actual) &&
    typeof expected === 'string' && /^[a-f0-9]{64}$/.test(expected) &&
    timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}
function validateCheckpoint(checkpoint) {
  if (!checkpoint || checkpoint.schemaVersion !== 1 || typeof checkpoint.savedAt !== 'string' ||
      !Array.isArray(checkpoint.rooms) || !matches(checkpoint.checksum, digest({
        schemaVersion: checkpoint.schemaVersion, savedAt: checkpoint.savedAt, rooms: checkpoint.rooms,
      }))) throw new Error('Backup checkpoint checksum or schema is invalid');
  const snapshot = { schemaVersion: 1, rooms: checkpoint.rooms };
  if (!validateRegistrySnapshot(snapshot)) throw new Error('Backup checkpoint data failed validation');
  return snapshot;
}
export function previewBackup(input) {
  const raw = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  if (raw.length > MAX_BYTES) throw new Error('Backup exceeds the 8 MB limit');
  let backup;
  try { backup = JSON.parse(raw.toString('utf8')); } catch { throw new Error('Backup is not valid JSON'); }
  if (!backup || ![1, FORMAT_VERSION].includes(backup.formatVersion) ||
      typeof backup.exportedAt !== 'string' || !backup.checkpoint) throw new Error('Unsupported backup format');
  const payload = { formatVersion: backup.formatVersion, exportedAt: backup.exportedAt, checkpoint: backup.checkpoint };
  if (!matches(backup.checksum, digest(payload))) throw new Error('Backup checksum mismatch');
  const snapshot = validateCheckpoint(backup.checkpoint);
  return { valid: true, migrated: backup.formatVersion === 1, fromVersion: backup.formatVersion, toVersion: FORMAT_VERSION, snapshot };
}
export function createBackup(checkpointEnvelope) {
  validateCheckpoint(checkpointEnvelope);
  const payload = { formatVersion: FORMAT_VERSION, exportedAt: new Date().toISOString(), checkpoint: checkpointEnvelope };
  return { ...payload, checksum: digest(payload) };
}
function atomicWrite(filePath, contents, exclusive = false) {
  const directory = path.dirname(filePath);
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const temp = filePath + '.tmp-' + process.pid + '-' + Date.now();
  let fd;
  try {
    fd = openSync(temp, 'wx', 0o600);
    writeFileSync(fd, contents);
    fsyncSync(fd);
    closeSync(fd); fd = undefined;
    if (exclusive) { linkSync(temp, filePath); unlinkSync(temp); }
    else renameSync(temp, filePath);
  } catch (error) {
    if (fd !== undefined) closeSync(fd);
    try { unlinkSync(temp); } catch {}
    throw error;
  }
}
export function exportBackup(checkpointPath, backupPath) {
  const source = path.resolve(checkpointPath), destination = path.resolve(backupPath);
  if (source === destination) throw new Error('Backup destination must not replace the live checkpoint');
  if (existsSync(destination)) throw new Error('Backup destination already exists; choose a new filename');
  const envelope = JSON.parse(readFileSync(source, 'utf8'));
  const backup = createBackup(envelope);
  atomicWrite(destination, JSON.stringify(backup, null, 2) + '\n');
  return { backupPath: destination, formatVersion: FORMAT_VERSION, roomCount: backup.checkpoint.rooms.length };
}
export function importBackup(checkpointPath, backupPath, store = new CheckpointStore(checkpointPath)) {
  const source = path.resolve(checkpointPath), input = path.resolve(backupPath);
  if (source === input) throw new Error('Backup source must not be the live checkpoint');
  let preview;
  try { preview = previewBackup(readFileSync(input)); }
  catch (error) {
    const quarantined = input + '.rejected-' + Date.now();
    try { renameSync(input, quarantined); } catch { /* Keep the invalid source in place if quarantine is unavailable. */ }
    throw new Error(error.message + '; invalid backup quarantined when possible');
  }
  const previous = existsSync(source) ? readFileSync(source) : null;
  try {
    store.save(preview.snapshot, validateRegistrySnapshot);
    const verified = store.load(validateRegistrySnapshot);
    if (verified.status !== 'restored' || JSON.stringify(verified.snapshot) !== JSON.stringify(preview.snapshot)) {
      throw new Error('Imported checkpoint failed post-write verification');
    }
  } catch (error) {
    if (previous) atomicWrite(source, previous);
    else { try { unlinkSync(source); } catch {} }
    throw error;
  }
  return { imported: true, migrated: preview.migrated, roomCount: preview.snapshot.rooms.length, rolledBackOnFailure: true };
}
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [command, file] = process.argv.slice(2);
  const dataDir = path.resolve(process.env.WII_PARTY_HOME_DATA_DIR || path.join(process.cwd(), '.wii-party-home-data'));
  const checkpointPath = path.join(dataDir, 'lan-checkpoint.json');
  try {
    if (command === 'export' && file) console.log(JSON.stringify(exportBackup(checkpointPath, file), null, 2));
    else if (command === 'preview' && file) {
      const { snapshot, ...info } = previewBackup(readFileSync(file));
      console.log(JSON.stringify({ ...info, roomCount: snapshot.rooms.length }, null, 2));
    } else if (command === 'import' && file) console.log(JSON.stringify(importBackup(checkpointPath, file), null, 2));
    else throw new Error('Usage: npm run lan:backup -- export <new-file> | preview <file> | import <file>');
  } catch (error) {
    console.error('LAN backup operation failed: ' + error.message);
    process.exitCode = 1;
  }
}
