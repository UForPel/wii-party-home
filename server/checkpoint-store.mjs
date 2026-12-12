import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { chmodSync, closeSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const SCHEMA_VERSION = 1;
const MAX_BYTES = 8_000_000;

function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map((key) => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  }
  return JSON.stringify(value);
}
function digest(value) { return createHash('sha256').update(stable(value)).digest('hex'); }
function validDigest(actual, expected) {
  if (typeof actual !== 'string' || !/^[a-f0-9]{64}$/.test(actual) || typeof expected !== 'string' || !/^[a-f0-9]{64}$/.test(expected)) return false;
  return timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}

export class CheckpointStore {
  constructor(filePath) {
    this.filePath = path.resolve(filePath);
    this.directory = path.dirname(this.filePath);
  }

  load(validateSnapshot) {
    let raw;
    try { raw = readFileSync(this.filePath); }
    catch (error) {
      if (error.code === 'ENOENT') return { status: 'missing', snapshot: null };
      return { status: 'rejected', snapshot: null, reason: 'read_failed' };
    }
    if (raw.length > MAX_BYTES) return this.#reject('oversize');
    let envelope;
    try { envelope = JSON.parse(raw.toString('utf8')); }
    catch { return this.#reject('invalid_json'); }
    if (!envelope || envelope.schemaVersion !== SCHEMA_VERSION || typeof envelope.savedAt !== 'string' ||
        !Array.isArray(envelope.rooms) || !validDigest(envelope.checksum, digest({
          schemaVersion: envelope.schemaVersion, savedAt: envelope.savedAt, rooms: envelope.rooms,
        }))) return this.#reject('invalid_schema_or_checksum');
    const snapshot = { schemaVersion: SCHEMA_VERSION, rooms: envelope.rooms };
    if (typeof validateSnapshot === 'function' && !validateSnapshot(snapshot)) return this.#reject('invalid_snapshot');
    return { status: 'restored', snapshot, savedAt: envelope.savedAt };
  }

  save(snapshot, validateSnapshot) {
    if (!snapshot || snapshot.schemaVersion !== SCHEMA_VERSION || !Array.isArray(snapshot.rooms) ||
        (typeof validateSnapshot === 'function' && !validateSnapshot(snapshot))) throw new Error('Refusing invalid LAN checkpoint snapshot');
    const payload = { schemaVersion: SCHEMA_VERSION, savedAt: new Date().toISOString(), rooms: snapshot.rooms };
    const envelope = { ...payload, checksum: digest(payload) };
    const contents = JSON.stringify(envelope);
    if (Buffer.byteLength(contents, 'utf8') > MAX_BYTES) throw new Error('LAN checkpoint exceeds the safe size limit');
    mkdirSync(this.directory, { recursive: true, mode: 0o700 });
    try { chmodSync(this.directory, 0o700); } catch { /* Some host filesystems do not implement POSIX directory modes. */ }
    const tempPath = this.filePath + '.tmp-' + process.pid + '-' + randomBytes(6).toString('hex');
    let fd;
    try {
      fd = openSync(tempPath, 'wx', 0o600);
      writeFileSync(fd, contents, 'utf8');
      fsyncSync(fd);
      closeSync(fd); fd = undefined;
      renameSync(tempPath, this.filePath);
      try {
        const dirFd = openSync(this.directory, 'r');
        try { fsyncSync(dirFd); } finally { closeSync(dirFd); }
      } catch { /* File fsync is mandatory; directory fsync is best-effort across host OSes. */ }
    } catch (error) {
      if (fd !== undefined) closeSync(fd);
      try { unlinkSync(tempPath); } catch {}
      throw error;
    }
    return { savedAt: payload.savedAt, checksum: envelope.checksum };
  }

  #reject(reason) {
    const rejectedPath = this.filePath + '.rejected-' + Date.now() + '-' + randomBytes(3).toString('hex');
    try { renameSync(this.filePath, rejectedPath); }
    catch { /* Preserve the original if quarantine is not possible. */ }
    return { status: 'rejected', snapshot: null, reason };
  }
}
