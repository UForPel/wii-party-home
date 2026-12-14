import { createHash, timingSafeEqual } from 'node:crypto';
import { isPatternGameState, isPatternRecallAction } from './pattern-recall-engine.mjs';

const EVENT_ID = /^[a-z0-9_-]{8,64}$/i;
const ORIGIN_MAX = 16;
const PROCESSED_LIMIT = 512;

function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort()
    .map((key) => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  return JSON.stringify(value);
}
function digest(value) { return createHash('sha256').update(stable(value)).digest('hex'); }
function isObject(value) { return Boolean(value && typeof value === 'object' && !Array.isArray(value)); }

/**
 * Schema v1 is the existing bowling-only checkpoint. It is accepted as-is and never
 * rewritten by this contract. Schema v2 is a separate, explicit multi-game envelope.
 */
export function validateCheckpointEnvelope(value) {
  if (!isObject(value)) return false;
  if (value.schemaVersion === 1) {
    if (typeof value.savedAt !== 'string' || !Array.isArray(value.rooms) || value.rooms.length > 100) return false;
    const codes = new Set();
    const validRooms = value.rooms.every((room) => {
      if (!isObject(room) || !/^[A-Z0-9]{4,8}$/.test(room.code || '') ||
          codes.has(room.code) || !Array.isArray(room.participants) || room.participants.length > 8 ||
          !(room.state === null || isObject(room.state)) ||
          !Number.isInteger(room.stateRevision) || room.stateRevision < 0 ||
          !Array.isArray(room.seenEvents) || room.seenEvents.length > PROCESSED_LIMIT ||
          !(room.pendingRoll === null || isObject(room.pendingRoll))) return false;
      codes.add(room.code);
      const ids = new Set(), slots = new Set();
      for (const participant of room.participants) {
        if (!isObject(participant) || typeof participant.id !== 'string' ||
            typeof participant.name !== 'string' || !Number.isInteger(participant.playerSlot) ||
            participant.playerSlot < 0 || participant.playerSlot > 7 ||
            ids.has(participant.id) || slots.has(participant.playerSlot)) return false;
        ids.add(participant.id); slots.add(participant.playerSlot);
      }
      return room.seenEvents.every((id) => typeof id === 'string' && EVENT_ID.test(id)) &&
        new Set(room.seenEvents).size === room.seenEvents.length;
    });
    const { checksum, ...payload } = value;
    return validRooms && typeof checksum === 'string' &&
      /^[a-f0-9]{64}$/.test(checksum) && checksum === digest(payload);
  }
  if (value.schemaVersion !== 2 || typeof value.savedAt !== 'string' ||
      !isObject(value.migration) || !Array.isArray(value.rooms) || value.rooms.length > 100) return false;
  const roomCodes = new Set();
  for (const room of value.rooms) {
    if (!isObject(room) || !/^[A-Z0-9]{4,8}$/.test(room.code || '') ||
        roomCodes.has(room.code) || !Array.isArray(room.participants) ||
        room.participants.length > 8 || !Array.isArray(room.games) || room.games.length > 4 ||
        (room.lastActivityAt !== undefined && (!Number.isFinite(room.lastActivityAt) || room.lastActivityAt < 0))) return false;
    roomCodes.add(room.code);
    const participantIds = new Set(), participantSlots = new Set();
    for (const participant of room.participants) {
      if (!isObject(participant) || !/^[a-z0-9_-]{8,64}$/i.test(participant.id || '') ||
          typeof participant.name !== 'string' || participant.name.length > 16 ||
          !Number.isInteger(participant.playerSlot) || participant.playerSlot < 0 ||
          participant.playerSlot > 7 || participantIds.has(participant.id) ||
          participantSlots.has(participant.playerSlot)) return false;
      participantIds.add(participant.id);
      participantSlots.add(participant.playerSlot);
    }
    const gameIds = new Set();
    for (const game of room.games) {
      if (!isObject(game) || typeof game.gameId !== 'string' ||
          !/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(game.gameId) || gameIds.has(game.gameId) ||
          !Number.isInteger(game.gameSchemaVersion) || game.gameSchemaVersion < 1) return false;
      gameIds.add(game.gameId);
      // Unknown game payloads are opaque, checksum-protected data. Do not project,
      // normalize, or discard them while another game's outbox is updated.
      if (!['bowling', 'pattern-recall'].includes(game.gameId)) continue;
      if (game.gameSchemaVersion !== 1 ||
          !Number.isInteger(game.revision) || game.revision < 0 ||
          !(game.state === null || isObject(game.state)) ||
          !(game.pendingAction === null || isObject(game.pendingAction)) ||
          !Array.isArray(game.processedEvents) || game.processedEvents.length > PROCESSED_LIMIT ||
          (game.legacyEventIds !== undefined && (!Array.isArray(game.legacyEventIds) ||
            game.legacyEventIds.length > PROCESSED_LIMIT ||
            new Set(game.legacyEventIds).size !== game.legacyEventIds.length ||
            !game.legacyEventIds.every((id) => EVENT_ID.test(id || ''))))) return false;
      if (game.pendingDelivery !== undefined && game.pendingDelivery !== null) {
        const delivery = game.pendingDelivery;
        const committed = game.processedEvents.find((entry) => entry.eventId === delivery.eventId);
        if (game.gameId !== 'pattern-recall' || !isObject(delivery) ||
            !EVENT_ID.test(delivery.eventId || '') || !Number.isSafeInteger(delivery.revision) ||
            delivery.revision !== game.revision || !committed || committed.revision !== delivery.revision) return false;
      }
      if (game.gameId === 'pattern-recall' && game.playerAssignments !== undefined) {
        if (!Array.isArray(game.playerAssignments) || game.playerAssignments.length > 8) return false;
        const assignedIds = new Set(), assignedSlots = new Set();
        for (const assignment of game.playerAssignments) {
          if (!isObject(assignment) || !participantIds.has(assignment.participantId) ||
              !Number.isInteger(assignment.playerSlot) || assignment.playerSlot < 0 ||
              !game.state || assignment.playerSlot >= game.state.players.length ||
              assignedIds.has(assignment.participantId) || assignedSlots.has(assignment.playerSlot)) return false;
          assignedIds.add(assignment.participantId);
          assignedSlots.add(assignment.playerSlot);
        }
      }
      if (game.gameId === 'pattern-recall' && !(game.state === null || isPatternGameState(game.state))) return false;
      if (game.gameId === 'pattern-recall' && game.state === null && (game.revision !== 0 || game.pendingAction)) return false;
      const eventIds = new Set();
      for (const event of game.processedEvents) {
        if (!isObject(event) || !EVENT_ID.test(event.eventId || '') ||
            eventIds.has(event.eventId) || typeof event.fingerprint !== 'string' ||
            !Number.isInteger(event.revision) || event.revision < 1 ||
            event.revision > game.revision) return false;
        eventIds.add(event.eventId);
      }
      if (game.pendingAction) {
        const pending = game.pendingAction;
        const legacyBowlingRoll = game.gameId === 'bowling' && pending.action?.type === 'roll' &&
          game.legacyEventIds?.includes(pending.eventId) && pending.fingerprint === undefined;
        if (!EVENT_ID.test(pending.eventId || '') || eventIds.has(pending.eventId) ||
            pending.expectedRevision !== game.revision || typeof pending.actorId !== 'string' || !pending.actorId ||
            !Number.isInteger(pending.playerSlot) || pending.playerSlot < 0 || pending.playerSlot > 7 ||
            (!legacyBowlingRoll && typeof pending.fingerprint !== 'string') || !isObject(pending.action) ||
            (pending.sessionGeneration !== undefined &&
              (!Number.isInteger(pending.sessionGeneration) || pending.sessionGeneration < 1)) ||
            (game.gameId === 'pattern-recall' && (!game.state || !isPatternRecallAction(pending.action) ||
              pending.playerSlot !== game.state.activePlayer || pending.expectedRevision !== game.revision))) return false;
      }
    }
  }
  const { checksum, ...payload } = value;
  if (typeof checksum !== 'string' || !/^[a-f0-9]{64}$/.test(checksum) || checksum !== digest(payload)) return false;
  return true;
}

export function createMultiGameCheckpointEnvelope({ savedAt, migration, rooms }) {
  const payload = { schemaVersion: 2, savedAt, migration, rooms };
  const envelope = { ...payload, checksum: digest(payload) };
  if (!validateCheckpointEnvelope(envelope)) throw new Error('Invalid multi-game checkpoint envelope');
  return envelope;
}

/** Explicit, non-destructive adapter. It returns a new value and never mutates v1 input. */
export function wrapLegacyBowlingCheckpointV1(snapshot, savedAt = new Date(0).toISOString()) {
  if (!validateCheckpointEnvelope(snapshot)) {
    throw new Error('Unsupported legacy bowling checkpoint');
  }
  return createMultiGameCheckpointEnvelope({
    savedAt,
    migration: { fromSchemaVersion: 1, mode: 'copy-only', legacySnapshotDigest: digest(snapshot) },
    rooms: snapshot.rooms.map((room) => ({
      code: room.code,
      participants: room.participants,
      ...(room.lastActivityAt === undefined ? {} : { lastActivityAt: room.lastActivityAt }),
      games: [{
        gameId: 'bowling',
        gameSchemaVersion: 1,
        state: room.state,
        revision: room.stateRevision,
        pendingAction: room.pendingRoll === null ? null : {
          eventId: room.pendingRoll.eventId,
          actorId: room.pendingRoll.playerId,
          playerSlot: room.pendingRoll.playerSlot,
          action: { type: 'roll', pins: room.pendingRoll.pins },
          expectedRevision: room.stateRevision,
        },
        // Schema v1's bounded seenEvents set does not retain fingerprints or commit revisions.
        // Preserve it opaquely instead of fabricating processed-event metadata.
        legacyEventIds: [...(room.seenEvents || [])],
        processedEvents: [],
      }],
    })),
  });
}

export function isAllowedWebSocketOrigin(origin, allowedOrigins) {
  if (typeof origin !== 'string' || origin === 'null' || !Array.isArray(allowedOrigins) ||
      allowedOrigins.length === 0 || allowedOrigins.length > ORIGIN_MAX) return false;
  let parsed;
  try { parsed = new URL(origin); } catch { return false; }
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.origin !== origin) return false;
  return allowedOrigins.some((allowed) => {
    try { return new URL(allowed).origin === allowed && allowed === origin; } catch { return false; }
  });
}

export function verifyTvCredential(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string' ||
      Buffer.byteLength(provided) < 32 || Buffer.byteLength(expected) < 32) return false;
  const a = Buffer.from(provided), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** actorId is resolved only from the host's socket-membership map, never request data. */
export function deriveActorFromMembership(memberships, socket) {
  if (!(memberships instanceof Map)) return null;
  const member = memberships.get(socket);
  if (!member || member.role !== 'controller' ||
      typeof member.participantId !== 'string' || !member.participantId) return null;
  return { actorId: member.participantId, playerSlot: member.playerSlot, roomCode: member.roomCode };
}

export function stagePatternRecallAction(snapshot, { eventId, actorId, playerSlot, sessionGeneration, action, expectedRevision = snapshot?.revision } = {}) {
  if (!snapshot || !isPatternGameState(snapshot.state) || !Number.isInteger(snapshot.revision) || snapshot.revision < 0 ||
      !EVENT_ID.test(eventId || '') || typeof actorId !== 'string' || !actorId ||
      !Number.isInteger(playerSlot) || playerSlot < 0 || playerSlot > 7 ||
      !Number.isSafeInteger(expectedRevision) || expectedRevision < 0 ||
      (sessionGeneration !== undefined && (!Number.isInteger(sessionGeneration) || sessionGeneration < 1)) || !isPatternRecallAction(action)) {
    return { status: 'rejected', reason: 'invalid_action' };
  }
  if (snapshot.pendingAction) return { status: 'pending', eventId: snapshot.pendingAction.eventId };
  const fingerprint = digest({ eventId, actorId, playerSlot, action, expectedRevision });
  const duplicate = (snapshot.processedEvents || []).find((event) => event.eventId === eventId);
  if (duplicate) {
    const originalFingerprint = digest({ eventId, actorId, playerSlot, action, expectedRevision: duplicate.revision - 1 });
    return { status: 'duplicate', eventId, fingerprint, matches: duplicate.fingerprint === originalFingerprint };
  }
  if (expectedRevision !== snapshot.revision) return { status: 'rejected', reason: 'stale_revision' };
  if (playerSlot !== snapshot.state.activePlayer) return { status: 'rejected', reason: 'wrong_player_turn' };
  return {
    status: 'staged',
    snapshot: {
      ...snapshot,
      pendingPersisted: false,
      pendingAction: { eventId, actorId, playerSlot, ...(sessionGeneration === undefined ? {} : { sessionGeneration }),
        expectedRevision: snapshot.revision, fingerprint, action },
    },
  };
}

/**
 * Durable outbox contract. adapter.persist must resolve only after durable commit.
 * apply must be deterministic/pure. Broadcast and ack are post-commit notifications.
 */
export async function processPendingAction({ snapshot, adapter }) {
  if (!snapshot || !adapter || typeof adapter.persist !== 'function' ||
      typeof adapter.apply !== 'function' || typeof adapter.broadcast !== 'function' ||
      typeof adapter.ack !== 'function') throw new Error('Invalid outbox adapter');
  const pending = snapshot.pendingAction;
  if (!pending) return { status: 'empty', snapshot };

  if (!snapshot.pendingPersisted) {
    await adapter.persist({ ...snapshot, pendingPersisted: true });
  }
  const applied = adapter.apply(snapshot.state, pending.action, pending.eventId, pending);
  if (!applied || applied === snapshot.state) throw new Error('Action was not applicable');
  const committed = {
    ...snapshot,
    state: applied,
    revision: snapshot.revision + 1,
    pendingAction: null,
    pendingDelivery: adapter.requiresTvAck === true
      ? { eventId: pending.eventId, revision: snapshot.revision + 1 } : null,
    pendingPersisted: false,
    processedEvents: [...(snapshot.processedEvents || []), {
      eventId: pending.eventId,
      actorId: pending.actorId,
      playerSlot: pending.playerSlot,
      ...(pending.sessionGeneration === undefined ? {} : { sessionGeneration: pending.sessionGeneration }),
      fingerprint: pending.fingerprint,
      revision: snapshot.revision + 1,
    }].slice(-PROCESSED_LIMIT),
  };
  await adapter.persist(committed);
  await adapter.broadcast({ state: committed.state, revision: committed.revision, eventId: pending.eventId });
  await adapter.ack({ eventId: pending.eventId, revision: committed.revision });
  return { status: 'committed', snapshot: committed };
}

/** Recovery resends a committed snapshot without re-applying its action. */
export async function replayCommittedSnapshot({ snapshot, adapter, eventId }) {
  if (!snapshot || snapshot.pendingAction || !Array.isArray(snapshot.processedEvents)) {
    throw new Error('A committed snapshot is required for replay');
  }
  const event = snapshot.processedEvents.find((entry) => entry.eventId === eventId);
  if (!event) return { status: 'unknown_event' };
  await adapter.broadcast({ state: snapshot.state, revision: snapshot.revision, eventId });
  await adapter.ack({ eventId, revision: snapshot.revision });
  return { status: 'replayed', revision: snapshot.revision };
}
