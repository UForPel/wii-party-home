import {
  beginPatternRecall,
  selectPatternTile,
  PATTERN_TILES,
  type PatternGameState,
  type PatternTileId,
} from '../game/pattern-recall';

export type PatternRecallAction =
  | { type: 'begin' }
  | { type: 'select'; tile: PatternTileId };

export type PatternRecallParticipant = { id: string; playerSlot: number };
export type PatternRecallPendingAction = {
  eventId: string;
  actorId: string;
  playerSlot: number;
  expectedRevision: number;
  fingerprint: string;
  action: PatternRecallAction;
};
export type PatternRecallProcessedEvent = {
  eventId: string;
  fingerprint: string;
  revision: number;
};
export type PatternRecallAuthoritySnapshot = {
  schemaVersion: 1;
  state: PatternGameState;
  revision: number;
  participants: PatternRecallParticipant[];
  processedEvents: PatternRecallProcessedEvent[];
  pendingAction: PatternRecallPendingAction | null;
};
export type PatternRecallCommand = {
  eventId: string;
  actorId: string;
  playerSlot: number;
  expectedRevision: number;
  action: PatternRecallAction;
};

const EVENT_ID = /^[a-z0-9_-]{8,64}$/i;
const PARTICIPANT_ID = /^[a-z0-9_-]{8,64}$/i;
const MAX_PROCESSED_EVENTS = 512;
const TILE_IDS = new Set<string>(PATTERN_TILES.map((tile) => tile.id));

function copy<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function fingerprint(command: PatternRecallCommand): string {
  return JSON.stringify([
    command.actorId,
    command.playerSlot,
    command.expectedRevision,
    command.action.type,
    command.action.type === 'select' ? command.action.tile : null,
  ]);
}

function validAction(action: unknown): action is PatternRecallAction {
  if (!action || typeof action !== 'object') return false;
  const candidate = action as Record<string, unknown>;
  if (candidate.type === 'begin') return Object.keys(candidate).length === 1;
  return candidate.type === 'select' && typeof candidate.tile === 'string' && TILE_IDS.has(candidate.tile) &&
    Object.keys(candidate).length === 2;
}

function validState(state: PatternGameState): boolean {
  return Boolean(state && Number.isInteger(state.seed) && state.seed >= 0 &&
    Number.isInteger(state.round) && state.round >= 1 && Number.isInteger(state.totalRounds) &&
    state.totalRounds >= state.round && state.totalRounds <= 10 &&
    Array.isArray(state.sequence) && state.sequence.length >= 1 && state.sequence.length <= 8 &&
    state.sequence.every((tile) => TILE_IDS.has(tile)) &&
    Array.isArray(state.players) && state.players.length >= 1 && state.players.length <= 8 &&
    state.players.every((player) => player && typeof player.name === 'string' &&
      Number.isInteger(player.score) && player.score >= 0 && Array.isArray(player.results)) &&
    Number.isInteger(state.activePlayer) && state.activePlayer >= 0 && state.activePlayer < state.players.length &&
    ['memorize', 'input', 'round-complete', 'game-complete'].includes(state.phase) &&
    Array.isArray(state.input) && state.input.length <= state.sequence.length &&
    state.input.every((tile) => TILE_IDS.has(tile)) && typeof state.feedback === 'string');
}

export function createPatternRecallAuthority(
  state: PatternGameState,
  participants: readonly PatternRecallParticipant[],
): PatternRecallAuthoritySnapshot {
  const snapshot: PatternRecallAuthoritySnapshot = {
    schemaVersion: 1,
    state: copy(state),
    revision: 0,
    participants: participants.map((participant) => ({ ...participant })),
    processedEvents: [],
    pendingAction: null,
  };
  if (!validatePatternRecallAuthority(snapshot)) throw new Error('Invalid Pattern Recall authority snapshot');
  return snapshot;
}

export function validatePatternRecallAuthority(value: unknown): value is PatternRecallAuthoritySnapshot {
  if (!value || typeof value !== 'object') return false;
  const snapshot = value as PatternRecallAuthoritySnapshot;
  if (snapshot.schemaVersion !== 1 || !validState(snapshot.state) ||
      !Number.isInteger(snapshot.revision) || snapshot.revision < 0 ||
      !Array.isArray(snapshot.participants) || snapshot.participants.length !== snapshot.state.players.length ||
      !Array.isArray(snapshot.processedEvents) || snapshot.processedEvents.length > MAX_PROCESSED_EVENTS ||
      !(snapshot.pendingAction === null || (snapshot.pendingAction && typeof snapshot.pendingAction === 'object'))) return false;

  const ids = new Set<string>(), slots = new Set<number>();
  for (const participant of snapshot.participants) {
    if (!participant || !PARTICIPANT_ID.test(participant.id || '') || ids.has(participant.id) ||
        !Number.isInteger(participant.playerSlot) || participant.playerSlot < 0 ||
        participant.playerSlot >= snapshot.state.players.length || slots.has(participant.playerSlot)) return false;
    ids.add(participant.id);
    slots.add(participant.playerSlot);
  }
  if (slots.size !== snapshot.state.players.length) return false;

  const events = new Set<string>();
  let previousRevision = 0;
  for (const event of snapshot.processedEvents) {
    if (!event || !EVENT_ID.test(event.eventId || '') || events.has(event.eventId) ||
        typeof event.fingerprint !== 'string' || !Number.isInteger(event.revision) ||
        event.revision < 1 || event.revision > snapshot.revision || event.revision <= previousRevision) return false;
    previousRevision = event.revision;
    events.add(event.eventId);
  }
  if (snapshot.pendingAction !== null) {
    const pending = snapshot.pendingAction;
    const participant = snapshot.participants.find((entry) => entry.id === pending.actorId);
    if (!pending || !EVENT_ID.test(pending.eventId || '') || events.has(pending.eventId) ||
        !participant || participant.playerSlot !== pending.playerSlot ||
        pending.expectedRevision !== snapshot.revision || pending.playerSlot !== snapshot.state.activePlayer ||
        !validAction(pending.action) || typeof pending.fingerprint !== 'string' ||
        pending.fingerprint !== fingerprint({ eventId: pending.eventId, actorId: pending.actorId,
          playerSlot: pending.playerSlot, expectedRevision: pending.expectedRevision, action: pending.action }) ||
        (pending.action.type === 'begin' && snapshot.state.phase !== 'memorize') ||
        (pending.action.type === 'select' && snapshot.state.phase !== 'input')) return false;
  }
  return true;
}

/**
 * Stages one controller intent. actorId must come from trusted server-side connection
 * membership, never from an untrusted client payload. The caller must durably persist the
 * returned snapshot before applying/forwarding. This module opens no sockets and writes no files.
 */
export function stagePatternRecallAction(
  snapshot: PatternRecallAuthoritySnapshot,
  command: PatternRecallCommand,
): { status: 'staged' | 'pending_duplicate' | 'duplicate' | 'rejected'; reason?: string; snapshot: PatternRecallAuthoritySnapshot } {
  if (!validatePatternRecallAuthority(snapshot) || !command ||
      !EVENT_ID.test(command.eventId || '') || !PARTICIPANT_ID.test(command.actorId || '') ||
      !Number.isInteger(command.playerSlot) || !Number.isInteger(command.expectedRevision) ||
      !validAction(command.action)) return { status: 'rejected', reason: 'malformed_command', snapshot };

  const nextFingerprint = fingerprint(command);
  const processed = snapshot.processedEvents.find((event) => event.eventId === command.eventId);
  if (processed) return processed.fingerprint === nextFingerprint
    ? { status: 'duplicate', snapshot }
    : { status: 'rejected', reason: 'event_id_conflict', snapshot };

  if (snapshot.pendingAction) {
    const pending = snapshot.pendingAction;
    return pending.eventId === command.eventId && pending.fingerprint === nextFingerprint
      ? { status: 'pending_duplicate', snapshot }
      : { status: 'rejected', reason: 'pending_action_exists', snapshot };
  }
  if (command.expectedRevision !== snapshot.revision) {
    return { status: 'rejected', reason: 'stale_revision', snapshot };
  }
  const participant = snapshot.participants.find((entry) => entry.id === command.actorId);
  if (!participant || participant.playerSlot !== command.playerSlot ||
      command.playerSlot !== snapshot.state.activePlayer) {
    return { status: 'rejected', reason: 'out_of_turn', snapshot };
  }
  if ((command.action.type === 'begin' && snapshot.state.phase !== 'memorize') ||
      (command.action.type === 'select' && snapshot.state.phase !== 'input')) {
    return { status: 'rejected', reason: 'invalid_phase', snapshot };
  }

  const pendingAction: PatternRecallPendingAction = {
    ...copy(command),
    fingerprint: nextFingerprint,
  };
  return {
    status: 'staged',
    snapshot: { ...copy(snapshot), pendingAction },
  };
}

/**
 * Commits the already-checkpointed pending action exactly once.
 * Persist the returned committed snapshot before broadcasting its state/revision.
 */
export function commitPatternRecallPendingAction(
  snapshot: PatternRecallAuthoritySnapshot,
): { status: 'committed' | 'empty' | 'rejected' | 'duplicate'; reason?: string; snapshot: PatternRecallAuthoritySnapshot } {
  if (!validatePatternRecallAuthority(snapshot)) return { status: 'rejected', reason: 'invalid_snapshot', snapshot };
  const pending = snapshot.pendingAction;
  if (!pending) return { status: 'empty', snapshot };

  const command: PatternRecallCommand = {
    eventId: pending.eventId,
    actorId: pending.actorId,
    playerSlot: pending.playerSlot,
    expectedRevision: pending.expectedRevision,
    action: pending.action,
  };
  const processed = snapshot.processedEvents.find((event) => event.eventId === pending.eventId);
  if (processed) {
    if (processed.fingerprint !== pending.fingerprint) return { status: 'rejected', reason: 'event_id_conflict', snapshot };
    return { status: 'duplicate', snapshot: { ...copy(snapshot), pendingAction: null } };
  }
  if (pending.expectedRevision !== snapshot.revision ||
      fingerprint(command) !== pending.fingerprint ||
      pending.playerSlot !== snapshot.state.activePlayer) {
    return { status: 'rejected', reason: 'pending_action_invalid', snapshot };
  }

  const nextState = pending.action.type === 'begin'
    ? beginPatternRecall(snapshot.state)
    : selectPatternTile(snapshot.state, pending.action.tile);
  if (nextState === snapshot.state) return { status: 'rejected', reason: 'action_not_applicable', snapshot };

  const revision = snapshot.revision + 1;
  const processedEvents = [...snapshot.processedEvents, {
    eventId: pending.eventId,
    fingerprint: pending.fingerprint,
    revision,
  }].slice(-MAX_PROCESSED_EVENTS);
  return {
    status: 'committed',
    snapshot: {
      ...copy(snapshot),
      state: copy(nextState),
      revision,
      processedEvents,
      pendingAction: null,
    },
  };
}

/** Returns the exact state envelope a reconnected controller should reconcile against. */
export function getPatternRecallReconnectState(snapshot: PatternRecallAuthoritySnapshot): {
  state: PatternGameState;
  revision: number;
  pendingAction: PatternRecallPendingAction | null;
} {
  if (!validatePatternRecallAuthority(snapshot)) throw new Error('Invalid Pattern Recall authority snapshot');
  return copy({ state: snapshot.state, revision: snapshot.revision, pendingAction: snapshot.pendingAction });
}
