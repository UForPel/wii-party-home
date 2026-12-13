import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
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
function inspectRegistry(snapshot) {
  const issues = [];
  const roomCodes = new Set();
  for (const room of snapshot.rooms) {
    if (!room || typeof room !== 'object') {
      issues.push({ code: 'invalid_room', message: '방 데이터가 객체가 아닙니다.' });
      continue;
    }
    if (roomCodes.has(room.code)) issues.push({ code: 'duplicate_room_code', roomCode: room.code, message: '방 코드가 중복됩니다.' });
    roomCodes.add(room.code);
    const ids = new Set(), slots = new Set();
    for (const participant of Array.isArray(room.participants) ? room.participants : []) {
      if (!participant || typeof participant !== 'object') {
        issues.push({ code: 'invalid_participant', roomCode: room.code, message: '참가자 항목이 올바르지 않습니다.' });
        continue;
      }
      if (ids.has(participant.id)) issues.push({ code: 'duplicate_participant_id', roomCode: room.code, participantId: participant.id, message: '참가자 ID가 방 안에서 중복됩니다.' });
      if (slots.has(participant.playerSlot)) issues.push({ code: 'duplicate_player_slot', roomCode: room.code, playerSlot: participant.playerSlot, message: '플레이어 슬롯이 방 안에서 중복됩니다.' });
      ids.add(participant.id); slots.add(participant.playerSlot);
    }
    if (room.pendingRoll !== null && room.pendingRoll !== undefined) {
      const pending = room.pendingRoll;
      const participant = (room.participants || []).find((p) => p?.id === pending?.playerId);
      if (!participant) issues.push({ code: 'pending_roll_participant_missing', roomCode: room.code, eventId: pending?.eventId, message: '미확정 투구의 참가자를 찾을 수 없습니다.' });
      else if (participant.playerSlot !== pending.playerSlot) issues.push({ code: 'pending_roll_slot_mismatch', roomCode: room.code, eventId: pending.eventId, message: '미확정 투구의 슬롯과 참가자 슬롯이 다릅니다.' });
      if (!room.state) issues.push({ code: 'pending_roll_without_game_state', roomCode: room.code, eventId: pending?.eventId, message: '게임 상태가 없는 방에 미확정 투구가 있습니다.' });
    }
  }
  if (!validateRegistrySnapshot(snapshot) && issues.length === 0) {
    issues.push({ code: 'registry_schema_invalid', message: '방·게임 상태 데이터가 체크포인트 스키마 규칙을 통과하지 못했습니다.' });
  }
  return issues;
}
function roomPreview(room) {
  return {
    roomCode: room.code,
    participants: (room.participants || []).map((p) => ({
      participantId: p.id, name: p.name, playerSlot: p.playerSlot,
    })).sort((a, b) => a.playerSlot - b.playerSlot),
    stateRevision: room.stateRevision,
    gameState: room.state ? {
      frame: room.state.frame, ball: room.state.ball, activePlayer: room.state.activePlayer,
      complete: room.state.complete, playerCount: room.state.players.length,
    } : null,
    pendingRoll: room.pendingRoll ? {
      eventId: room.pendingRoll.eventId, participantId: room.pendingRoll.playerId,
      playerSlot: room.pendingRoll.playerSlot, pins: room.pendingRoll.pins,
      status: 'awaiting-tv-acknowledgement',
    } : null,
  };
}
export function previewBackupReport(input) {
  const raw = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  if (raw.length > MAX_BYTES) return { valid: false, error: { code: 'backup_too_large', message: '백업이 8MB 제한을 초과했습니다.' }, quarantineOnImport: true };
  let backup;
  try { backup = JSON.parse(raw.toString('utf8')); }
  catch { return { valid: false, error: { code: 'invalid_json', message: 'JSON 형식이 올바르지 않습니다.' }, quarantineOnImport: true }; }
  if (!backup || ![1, FORMAT_VERSION].includes(backup.formatVersion) ||
      typeof backup.exportedAt !== 'string' || !backup.checkpoint) {
    return { valid: false, error: { code: 'unsupported_backup_format', message: '지원하지 않는 백업 포맷입니다.' }, quarantineOnImport: true };
  }
  const payload = { formatVersion: backup.formatVersion, exportedAt: backup.exportedAt, checkpoint: backup.checkpoint };
  if (!matches(backup.checksum, digest(payload))) {
    return { valid: false, error: { code: 'backup_checksum_mismatch', message: '백업 외부 체크섬이 일치하지 않습니다.' }, quarantineOnImport: true };
  }
  const checkpoint = backup.checkpoint;
  if (!checkpoint || checkpoint.schemaVersion !== 1 || typeof checkpoint.savedAt !== 'string' ||
      !Array.isArray(checkpoint.rooms) || !matches(checkpoint.checksum, digest({
        schemaVersion: checkpoint.schemaVersion, savedAt: checkpoint.savedAt, rooms: checkpoint.rooms,
      }))) {
    return { valid: false, error: { code: 'checkpoint_checksum_or_schema_invalid', message: '내부 체크포인트 체크섬 또는 스키마가 올바르지 않습니다.' }, quarantineOnImport: true };
  }
  const snapshot = { schemaVersion: 1, rooms: checkpoint.rooms };
  const issues = inspectRegistry(snapshot);
  const migration = {
    required: backup.formatVersion === 1,
    fromVersion: backup.formatVersion,
    toVersion: FORMAT_VERSION,
    applied: backup.formatVersion === 1,
    scope: 'backup-envelope-only; nested-room-checkpoint-remains-schema-v1',
  };
  if (issues.length) return {
    valid: false, error: { code: 'restore_conflict', message: '복원 데이터에서 충돌 또는 스키마 오류를 발견했습니다.', details: issues },
    migration, roomCount: snapshot.rooms.length, rooms: snapshot.rooms.filter(Boolean).map(roomPreview), quarantineOnImport: true,
  };
  return {
    valid: true, formatVersion: backup.formatVersion, exportedAt: backup.exportedAt,
    migration, roomCount: snapshot.rooms.length,
    participantCount: snapshot.rooms.reduce((sum, room) => sum + room.participants.length, 0),
    pendingRollCount: snapshot.rooms.filter((room) => room.pendingRoll !== null).length,
    rooms: snapshot.rooms.map(roomPreview), snapshot,
  };
}
export function previewBackup(input) {
  const report = previewBackupReport(input);
  if (!report.valid) {
    const error = new Error(report.error.message);
    error.code = report.error.code;
    error.details = report.error.details || [];
    throw error;
  }
  return {
    valid: true, migrated: report.migration.applied,
    fromVersion: report.migration.fromVersion, toVersion: report.migration.toVersion,
    snapshot: report.snapshot, report,
  };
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

function restoreHistoryPath(checkpointPath) { return path.resolve(checkpointPath) + '.restore-history.jsonl'; }
function readRestoreHistory(historyPath) {
  if (!existsSync(historyPath)) return [];
  const raw = readFileSync(historyPath, 'utf8');
  if (!raw.length) throw new Error('복원 이력 파일이 비어 있습니다 (0 records). 파일을 변경하지 않고 복원을 중단합니다.');
  const newline = String.fromCharCode(10);
  const lines = raw.split(newline);
  if (raw.endsWith(newline)) lines.pop();
  else throw new Error('복원 이력 마지막 레코드가 부분 기록입니다 (line ' + lines.length + '). 원본을 보존하고 복원을 중단합니다.');
  const seenSequences = new Set();
  let previousDigest = null;
  const rows = [];
  for (let index = 0; index < lines.length; index++) {
    const lineNumber = index + 1;
    const line = lines[index];
    if (!line.trim()) throw new Error('복원 이력 빈 JSONL 레코드 (line ' + lineNumber + ').');
    let row;
    try { row = JSON.parse(line); }
    catch { throw new Error('복원 이력 JSON 파싱 실패 (line ' + lineNumber + ').'); }
    if (!row || typeof row !== 'object' || Array.isArray(row)) {
      throw new Error('복원 이력 레코드 형식 오류 (line ' + lineNumber + '): object가 필요합니다.');
    }
    const { recordDigest, ...payload } = row;
    if (seenSequences.has(payload.sequence)) {
      throw new Error('복원 이력 중복 sequence ' + String(payload.sequence) + ' (line ' + lineNumber + '). 원본을 보존하고 복원을 중단합니다.');
    }
    if (payload.sequence !== index + 1) {
      throw new Error('복원 이력 sequence 연속성 오류 (line ' + lineNumber + '): expected ' + (index + 1) + ', received ' + String(payload.sequence) + '.');
    }
    if (payload.previousDigest !== previousDigest) {
      throw new Error('복원 이력 previousDigest 연결 오류 (line ' + lineNumber + ', sequence ' + payload.sequence + ').');
    }
    if (!matches(recordDigest, digest(payload))) {
      throw new Error('복원 이력 recordDigest SHA-256 검증 실패 (line ' + lineNumber + ', sequence ' + payload.sequence + ').');
    }
    seenSequences.add(payload.sequence);
    rows.push(row);
    previousDigest = recordDigest;
  }
  return rows;
}
function historyTransactionKey(row) {
  if (row.transactionId) return 'transaction:' + row.transactionId;
  return 'legacy:' + digest({
    selectedRoomCodes: row.selectedRoomCodes, addedRoomCodes: row.addedRoomCodes,
    replacedRoomCodes: row.replacedRoomCodes, preservedRoomCodes: row.preservedRoomCodes,
    beforeDigest: row.beforeDigest,
  });
}
export function inspectRestoreHistory(checkpointPath) {
  const historyPath = restoreHistoryPath(checkpointPath);
  let rows;
  try { rows = readRestoreHistory(historyPath); }
  catch (error) { return { valid: false, historyPath, error: error.message, recordCount: null, pendingPrepared: [], records: [] }; }
  const resolvedSequences = new Set(rows.filter((row) => Number.isInteger(row.resolvesSequence)).map((row) => row.resolvesSequence));
  const terminalKeys = new Set(rows.filter((row) => ['committed', 'rolled_back', 'rollback_failed', 'reconciled_unchanged'].includes(row.status)).map(historyTransactionKey));
  const currentDigest = existsSync(checkpointPath) ? createHash('sha256').update(readFileSync(checkpointPath)).digest('hex') : null;
  const pendingPrepared = rows.filter((row) => row.status === 'prepared' &&
    !resolvedSequences.has(row.sequence) && !terminalKeys.has(historyTransactionKey(row))).map((row) => ({
      sequence: row.sequence, transactionId: row.transactionId || null,
      beforeDigest: row.beforeDigest ?? null,
      checkpointState: currentDigest === (row.beforeDigest ?? null) ? 'matches_before' : 'changed_or_missing',
      currentDigest,
      guidance: currentDigest === (row.beforeDigest ?? null)
        ? '체크포인트 바이트가 prepared 기록의 beforeDigest와 같습니다. 이 digest를 다시 확인한 뒤 recover --resolve-unchanged로 이력만 정리할 수 있습니다.'
        : '체크포인트가 prepared 시점과 다릅니다. 자동 롤백하지 마세요. 별도 백업과 현재 파일을 수동 대조하고, 확인 전에는 새 복원을 실행하지 마세요.',
    }));
  return { valid: true, historyPath, recordCount: rows.length, lastRecord: rows.at(-1) || null, pendingPrepared, records: rows, currentCheckpointDigest: currentDigest };
}
export function reconcileUnchangedPreparedRestore(checkpointPath, sequence, expectedCheckpointDigest) {
  const report = inspectRestoreHistory(checkpointPath);
  if (!report.valid) throw new Error(report.error);
  const pending = report.pendingPrepared.find((row) => row.sequence === sequence);
  if (!pending) throw new Error('지정한 prepared 작업이 미해결 상태가 아닙니다.');
  if (pending.checkpointState !== 'matches_before' || report.currentCheckpointDigest !== expectedCheckpointDigest) {
    throw new Error('현재 체크포인트가 prepared 기록의 beforeDigest와 일치하지 않습니다. 자동 정리를 거부합니다.');
  }
  const prepared = report.records.find((row) => row.sequence === sequence);
  const record = appendRestoreHistory(checkpointPath, 'reconciled_unchanged', {
    transactionId: prepared.transactionId || null, resolvesSequence: sequence,
    beforeDigest: prepared.beforeDigest ?? null, confirmedCheckpointDigest: expectedCheckpointDigest,
    note: 'Operator confirmed checkpoint bytes remain unchanged; no checkpoint write performed.',
  });
  return { reconciled: true, sequence, record: record.record, checkpointChanged: false };
}
function appendRestoreHistory(checkpointPath, status, details) {
  const historyPath = restoreHistoryPath(checkpointPath);
  const rows = readRestoreHistory(historyPath);
  const previousDigest = rows.length ? rows[rows.length - 1].recordDigest : null;
  const payload = { sequence: rows.length + 1, at: new Date().toISOString(), status, previousDigest, ...details };
  const record = { ...payload, recordDigest: digest(payload) };
  mkdirSync(path.dirname(historyPath), { recursive: true, mode: 0o700 });
  const fd = openSync(historyPath, 'a', 0o600);
  try { writeFileSync(fd, JSON.stringify(record) + '\n'); fsyncSync(fd); } finally { closeSync(fd); }
  return { historyPath, record };
}
export function createRestorePlan(input, selectedRoomCodes, checkpointPath) {
  const preview = previewBackup(input);
  const available = preview.snapshot.rooms.map((room) => room.code);
  const selected = selectedRoomCodes === undefined ? [...available] : [...selectedRoomCodes];
  if (!Array.isArray(selected) || (selectedRoomCodes !== undefined && selected.length === 0) || new Set(selected).size !== selected.length) throw new Error('복원할 방 코드를 하나 이상 중복 없이 선택해야 합니다.');
  const unknown = selected.filter((code) => !available.includes(code));
  if (unknown.length) throw new Error('백업에 없는 방 코드가 선택되었습니다: ' + unknown.join(', '));
  let current = { schemaVersion: 1, rooms: [] };
  let checkpointDigest = null;
  if (checkpointPath && existsSync(checkpointPath)) {
    try {
      const existingBytes = readFileSync(checkpointPath);
      checkpointDigest = createHash('sha256').update(existingBytes).digest('hex');
      current = validateCheckpoint(JSON.parse(existingBytes.toString('utf8')));
    }
    catch { throw new Error('기존 체크포인트가 유효하지 않아 선택 복원을 중단합니다. 원본 파일은 변경하거나 격리하지 않았습니다.'); }
  }
  const chosen = new Set(selected);
  const preserved = current.rooms.filter((room) => !chosen.has(room.code));
  const replacements = preview.snapshot.rooms.filter((room) => chosen.has(room.code));
  const combined = { schemaVersion: 1, rooms: [...preserved, ...replacements] };
  if (!validateRegistrySnapshot(combined)) throw new Error('선택 복원 결과가 체크포인트 스키마 검증을 통과하지 못했습니다.');
  return {
    valid: true, confirmationRequired: true, checkpointDigest, selectedRoomCodes: selected,
    addRoomCodes: replacements.filter((room) => !current.rooms.some((old) => old.code === room.code)).map((room) => room.code),
    replaceRoomCodes: replacements.filter((room) => current.rooms.some((old) => old.code === room.code)).map((room) => room.code),
    preservedRoomCodes: preserved.map((room) => room.code),
    roomCountBefore: current.rooms.length, roomCountAfter: combined.rooms.length,
    participantCount: replacements.reduce((sum, room) => sum + room.participants.length, 0),
    pendingRollCount: replacements.filter((room) => room.pendingRoll !== null).length,
    migration: preview.report.migration, snapshot: combined,
  };
}
export function importBackup(checkpointPath, backupPath, store = new CheckpointStore(checkpointPath), options = {}) {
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
  const plan = createRestorePlan(readFileSync(input), options.roomCodes, source);
  const beforeDigest = previous ? createHash('sha256').update(previous).digest('hex') : null;
  if (options.expectedCheckpointDigest !== undefined && options.expectedCheckpointDigest !== beforeDigest) throw new Error('복원 확인 이후 기존 체크포인트가 변경되어 복원을 중단했습니다.');
  const audit = inspectRestoreHistory(source);
  if (!audit.valid) throw new Error(audit.error);
  if (audit.pendingPrepared.length) throw new Error('미해결 prepared 복원 작업이 있어 새 복원을 중단했습니다. lan:backup recover로 먼저 상태를 확인하세요.');
  const transactionId = randomUUID();
  const details = { transactionId, selectedRoomCodes: plan.selectedRoomCodes, addedRoomCodes: plan.addRoomCodes, replacedRoomCodes: plan.replaceRoomCodes, preservedRoomCodes: plan.preservedRoomCodes, beforeDigest, migration: plan.migration };
  appendRestoreHistory(source, 'prepared', details);
  try {
    store.save(plan.snapshot, validateRegistrySnapshot);
    const verified = store.load(validateRegistrySnapshot);
    if (verified.status !== 'restored' || JSON.stringify(verified.snapshot) !== JSON.stringify(plan.snapshot)) throw new Error('Imported checkpoint failed post-write verification');
    appendRestoreHistory(source, 'committed', { ...details, afterDigest: createHash('sha256').update(readFileSync(source)).digest('hex'), rollbackVerified: null });
  } catch (error) {
    let rollbackVerified = false;
    try {
      if (previous) atomicWrite(source, previous);
      else { try { unlinkSync(source); } catch (removeError) { if (existsSync(source)) throw removeError; } }
      rollbackVerified = previous ? readFileSync(source).equals(previous) : !existsSync(source);
    } catch { rollbackVerified = false; }
    try { appendRestoreHistory(source, rollbackVerified ? 'rolled_back' : 'rollback_failed', { ...details, failure: error.message, rollbackVerified }); }
    catch (historyError) { throw new Error(error.message + '; rollback verified=' + rollbackVerified + '; restore history write failed: ' + historyError.message); }
    if (!rollbackVerified) throw new Error(error.message + '; 기존 체크포인트 롤백 검증에 실패했습니다. 수동 복구가 필요합니다.');
    throw error;
  }
  return { imported: true, transactionId, migration: plan.migration, roomCount: plan.roomCountAfter, selectedRoomCodes: plan.selectedRoomCodes, addedRoomCodes: plan.addRoomCodes, replacedRoomCodes: plan.replaceRoomCodes, preservedRoomCodes: plan.preservedRoomCodes, historyPath: restoreHistoryPath(source), rollbackVerified: null };
}
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [command, file] = process.argv.slice(2);
  const dataDir = path.resolve(process.env.WII_PARTY_HOME_DATA_DIR || path.join(process.cwd(), '.wii-party-home-data'));
  const checkpointPath = path.join(dataDir, 'lan-checkpoint.json');
  try {
    if (command === 'export' && file) console.log(JSON.stringify(exportBackup(checkpointPath, file), null, 2));
    else if (command === 'preview' && file) {
      const report = previewBackupReport(readFileSync(file));
      const { snapshot, ...output } = report;
      console.log(JSON.stringify(output, null, 2));
      if (!report.valid) process.exitCode = 2;
    } else if (command === 'plan' && file) {
      const codes = process.argv.slice(4).flatMap((value) => value.split(',')).filter(Boolean);
      const plan = createRestorePlan(readFileSync(file), codes.length ? codes : undefined, checkpointPath);
      const { snapshot, ...summary } = plan;
      console.log(JSON.stringify(summary, null, 2));
    } else if (command === 'import' && file) {
      const args = process.argv.slice(4);
      const digestIndex = args.indexOf('--confirm-digest');
      const confirmation = digestIndex >= 0 ? args[digestIndex + 1] : undefined;
      if (confirmation === undefined || !(confirmation === 'missing' || /^[a-f0-9]{64}$/.test(confirmation))) {
        throw new Error('먼저 plan 명령을 실행한 뒤 --confirm-digest <checkpointDigest> 값을 전달해야 합니다.');
      }
      const codes = args.slice(0, digestIndex < 0 ? args.length : digestIndex).flatMap((value) => value.split(',')).filter(Boolean);
      console.log(JSON.stringify(importBackup(checkpointPath, file, new CheckpointStore(checkpointPath), {
        roomCodes: codes.length ? codes : undefined,
        expectedCheckpointDigest: confirmation === 'missing' ? null : confirmation,
      }), null, 2));
    } else if (command === 'history' || command === 'history:verify') {
      const report = inspectRestoreHistory(checkpointPath);
      console.log(JSON.stringify({ ...report, records: report.records?.slice(-100) }, null, 2));
      if (!report.valid || report.pendingPrepared.length) process.exitCode = 2;
    } else if (command === 'recover') {
      const args = process.argv.slice(3);
      const resolveIndex = args.indexOf('--resolve-unchanged');
      if (resolveIndex >= 0) {
        const sequence = Number(args[resolveIndex + 1]);
        const digestIndex = args.indexOf('--confirm-digest');
        const confirmation = digestIndex >= 0 ? args[digestIndex + 1] : undefined;
        if (!Number.isInteger(sequence) || sequence < 1 || !(confirmation === 'missing' || (typeof confirmation === 'string' && /^[a-f0-9]{64}$/.test(confirmation)))) throw new Error('Usage: recover --resolve-unchanged <prepared-sequence> --confirm-digest <checkpointDigest|missing>');
        console.log(JSON.stringify(reconcileUnchangedPreparedRestore(checkpointPath, sequence, confirmation === 'missing' ? null : confirmation), null, 2));
      } else {
        const report = inspectRestoreHistory(checkpointPath);
        console.log(JSON.stringify({ valid: report.valid, historyPath: report.historyPath, pendingPrepared: report.pendingPrepared, error: report.error || null }, null, 2));
        if (!report.valid || report.pendingPrepared.length) process.exitCode = 2;
      }
    }
    else throw new Error('Usage: npm run lan:backup -- export <new-file> | preview <file> | plan <file> [ROOM1,ROOM2] | import <file> [ROOM1,ROOM2] --confirm-digest <checkpointDigest> | history [--verify] | recover [--resolve-unchanged <sequence> --confirm-digest <digest>]');
  } catch (error) {
    console.error('LAN backup operation failed: ' + error.message);
    process.exitCode = 1;
  }
}
