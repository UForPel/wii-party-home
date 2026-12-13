import { createHash, randomBytes } from 'node:crypto';
import { chmodSync, closeSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createMultiGameCheckpointEnvelope, validateCheckpointEnvelope } from './pattern-recall-lan-contract.mjs';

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
export class CheckpointStore {
  constructor(filePath) {
    this.filePath = path.resolve(filePath);
    this.directory = path.dirname(this.filePath);
    this.loadedSchemaVersion = null;
    this.loadedMultiGameEnvelope = null;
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
    if (!validateCheckpointEnvelope(envelope)) return this.#reject('invalid_schema_or_checksum');
    if (envelope.schemaVersion === 1) {
      const snapshot = { schemaVersion: 1, rooms: envelope.rooms };
      if (typeof validateSnapshot === 'function' && !validateSnapshot(snapshot)) return this.#reject('invalid_snapshot');
      this.loadedSchemaVersion = 1;
      this.loadedMultiGameEnvelope = null;
      return { status: 'restored', schemaVersion: 1, snapshot, savedAt: envelope.savedAt, envelope };
    }
    let rooms;
    try { rooms = envelope.rooms.map((room) => {
      const bowling = room.games.find((game) => game.gameId === 'bowling');
      const pending = bowling?.pendingAction;
      if (pending && (pending.action?.type !== 'roll' || !Number.isInteger(pending.action.pins))) {
        throw new Error('Unsupported v2 bowling pending action');
      }
      return {
        code: room.code, participants: room.participants,
        ...(room.lastActivityAt === undefined ? {} : { lastActivityAt: room.lastActivityAt }),
        state: bowling?.state ?? null,
        stateRevision: bowling?.revision ?? 0,
        seenEvents: [...new Set([...(bowling?.legacyEventIds || []), ...(bowling?.processedEvents || []).map((event) => event.eventId)])],
        pendingRoll: pending ? { eventId: pending.eventId, playerId: pending.actorId,
          playerSlot: pending.playerSlot, pins: pending.action.pins } : null,
      };
    }); } catch { return this.#reject('invalid_v2_bowling_projection'); }
    const snapshot = { schemaVersion: 1, rooms };
    if (typeof validateSnapshot === 'function' && !validateSnapshot(snapshot)) return this.#reject('invalid_v2_bowling_projection');
    this.loadedSchemaVersion = 2;
    this.loadedMultiGameEnvelope = envelope;
    return { status: 'restored', schemaVersion: 2, snapshot, savedAt: envelope.savedAt,
      envelope, bowlingProjection: true };
  }

  save(snapshot, validateSnapshot) {
    if (!snapshot || snapshot.schemaVersion !== SCHEMA_VERSION || !Array.isArray(snapshot.rooms) ||
        (typeof validateSnapshot === 'function' && !validateSnapshot(snapshot))) throw new Error('Refusing invalid LAN checkpoint snapshot');
    if (this.loadedSchemaVersion === 2 && this.loadedMultiGameEnvelope) {
      const previous = this.loadedMultiGameEnvelope;
      const rooms = snapshot.rooms.map((room) => {
        const oldRoom = previous.rooms.find((entry) => entry.code === room.code);
        const oldBowling = oldRoom?.games.find((game) => game.gameId === 'bowling');
        const processedEvents = oldBowling?.processedEvents || [];
        const processedIds = new Set(processedEvents.map((event) => event.eventId));
        const bowling = {
          gameId: 'bowling', gameSchemaVersion: 1, state: room.state, revision: room.stateRevision,
          pendingAction: room.pendingRoll ? {
            eventId: room.pendingRoll.eventId, actorId: room.pendingRoll.playerId,
            playerSlot: room.pendingRoll.playerSlot, expectedRevision: room.stateRevision,
            action: { type: 'roll', pins: room.pendingRoll.pins },
          } : null,
          legacyEventIds: room.seenEvents.filter((eventId) => !processedIds.has(eventId)),
          processedEvents,
        };
        const games = oldRoom ? oldRoom.games.filter((game) => game.gameId !== 'bowling') : [];
        games.push(bowling);
        return { code: room.code, participants: room.participants, lastActivityAt: room.lastActivityAt, games };
      });
      const next = createMultiGameCheckpointEnvelope({
        savedAt: new Date().toISOString(), migration: previous.migration, rooms,
      });
      const result = this.saveMultiGame(next, { explicitOptIn: true });
      this.loadedSchemaVersion = 2;
      this.loadedMultiGameEnvelope = next;
      return result;
    }
    let existing;
    try { existing = JSON.parse(readFileSync(this.filePath, 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (existing?.schemaVersion === 2) throw new Error('Refusing to overwrite an existing schema-v2 multi-game checkpoint with schema v1');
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
    this.loadedSchemaVersion = 1;
    this.loadedMultiGameEnvelope = null;
    return { savedAt: payload.savedAt, checksum: envelope.checksum };
  }

  getMultiGameEnvelope() {
    return this.loadedSchemaVersion === 2 && this.loadedMultiGameEnvelope
      ? JSON.parse(JSON.stringify(this.loadedMultiGameEnvelope)) : null;
  }

  saveMultiGame(envelope, { explicitOptIn = false, validateLegacySnapshot = null } = {}) {
    if (explicitOptIn !== true) throw new Error('Schema-v2 writes require explicit opt-in');
    if (!validateCheckpointEnvelope(envelope) || envelope.schemaVersion !== 2) {
      throw new Error('Refusing invalid schema-v2 multi-game checkpoint');
    }
    mkdirSync(this.directory, { recursive: true, mode: 0o700 });
    let current = null;
    try { current = readFileSync(this.filePath); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (current) {
      let parsed;
      try { parsed = JSON.parse(current.toString('utf8')); } catch { throw new Error('Refusing schema-v2 write over an unreadable checkpoint'); }
      if (parsed.schemaVersion === 1) {
        if (!validateCheckpointEnvelope(parsed) || typeof validateLegacySnapshot !== 'function' ||
            !validateLegacySnapshot({ schemaVersion: 1, rooms: parsed.rooms }) ||
            envelope.migration?.fromSchemaVersion !== 1 || envelope.migration?.mode !== 'copy-only' ||
            envelope.migration?.legacySnapshotDigest !== digest(parsed)) {
          throw new Error('Refusing to migrate an invalid or mismatched schema-v1 checkpoint');
        }
        const topLevelKeys = new Set(['schemaVersion', 'savedAt', 'rooms', 'checksum']);
        const roomKeys = new Set(['code', 'participants', 'state', 'stateRevision', 'seenEvents', 'pendingRoll', 'lastActivityAt']);
        const pendingKeys = new Set(['eventId', 'playerId', 'playerSlot', 'pins']);
        if (Object.keys(parsed).some((key) => !topLevelKeys.has(key)) ||
            parsed.rooms.some((room) => Object.keys(room).some((key) => !roomKeys.has(key)) ||
              (room.pendingRoll && Object.keys(room.pendingRoll).some((key) => !pendingKeys.has(key))))) {
          throw new Error('Refusing to drop unknown schema-v1 checkpoint fields during migration');
        }
        const migratedRooms = new Map(envelope.rooms.map((room) => [room.code, room]));
        if (migratedRooms.size !== parsed.rooms.length || parsed.rooms.some((legacyRoom) => {
          const target = migratedRooms.get(legacyRoom.code);
          const bowling = target?.games.find((game) => game.gameId === 'bowling');
          const expectedPending = legacyRoom.pendingRoll ? {
            eventId: legacyRoom.pendingRoll.eventId, actorId: legacyRoom.pendingRoll.playerId,
            playerSlot: legacyRoom.pendingRoll.playerSlot, expectedRevision: legacyRoom.stateRevision,
            action: { type: 'roll', pins: legacyRoom.pendingRoll.pins },
          } : null;
          return !target || stable(target.participants) !== stable(legacyRoom.participants) ||
            target.lastActivityAt !== legacyRoom.lastActivityAt ||
            !bowling || stable(bowling.state) !== stable(legacyRoom.state) ||
            bowling.revision !== legacyRoom.stateRevision ||
            stable(bowling.legacyEventIds || []) !== stable(legacyRoom.seenEvents) ||
            stable(bowling.pendingAction) !== stable(expectedPending) ||
            (bowling.processedEvents || []).length !== 0;
        })) throw new Error('Schema-v2 migration does not preserve the complete schema-v1 bowling snapshot');
        const sourceDigest = createHash('sha256').update(current).digest('hex');
        const backupPath = this.filePath + '.schema-v1-preserved-' + sourceDigest + '.json';
        try {
          const backupFd = openSync(backupPath, 'wx', 0o600);
          try { writeFileSync(backupFd, current); fsyncSync(backupFd); } finally { closeSync(backupFd); }
        } catch (error) {
          if (error.code !== 'EEXIST') throw error;
          if (!readFileSync(backupPath).equals(current)) throw new Error('Preserved schema-v1 backup digest collision');
        }
      } else if (parsed.schemaVersion !== 2 || !validateCheckpointEnvelope(parsed)) {
        throw new Error('Refusing to overwrite an unsupported checkpoint');
      }
    }
    const contents = JSON.stringify(envelope);
    if (Buffer.byteLength(contents, 'utf8') > MAX_BYTES) throw new Error('LAN checkpoint exceeds the safe size limit');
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
      } catch { /* Directory fsync is best-effort on host filesystems that do not support it. */ }
    } catch (error) {
      if (fd !== undefined) closeSync(fd);
      try { unlinkSync(tempPath); } catch {}
      throw error;
    }
    this.loadedSchemaVersion = 2;
    this.loadedMultiGameEnvelope = envelope;
    return { schemaVersion: 2, checksum: envelope.checksum };
  }

  #reject(reason) {
    const rejectedPath = this.filePath + '.rejected-' + Date.now() + '-' + randomBytes(3).toString('hex');
    try { renameSync(this.filePath, rejectedPath); }
    catch { /* Preserve the original if quarantine is not possible. */ }
    return { status: 'rejected', snapshot: null, reason };
  }
}
