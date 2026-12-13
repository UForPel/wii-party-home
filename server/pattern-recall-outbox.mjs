import {
  createMultiGameCheckpointEnvelope, processPendingAction, replayCommittedSnapshot, stagePatternRecallAction,
} from './pattern-recall-lan-contract.mjs';
import { isPatternGameState, isPatternRecallAction, reducePatternRecallAction } from './pattern-recall-engine.mjs';
import { createPatternGame } from '../src/game/pattern-recall.ts';

export class PatternRecallOutbox {
  #queues = new Map();

  constructor({ store, rooms, enabled = false, onStep = null } = {}) {
    this.store = store;
    this.rooms = rooms;
    this.enabled = enabled === true;
    this.onStep = typeof onStep === 'function' ? onStep : null;
  }

  #step(name) { this.onStep?.(name); }

  #serialize(roomCode, work) {
    const previous = this.#queues.get(roomCode) || Promise.resolve();
    const current = previous.catch(() => {}).then(work);
    this.#queues.set(roomCode, current);
    return current.finally(() => { if (this.#queues.get(roomCode) === current) this.#queues.delete(roomCode); });
  }

  async initializeRoom(socket) {
    if (!this.enabled) return { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
    const roomCode = this.rooms?.getHostRoom(socket);
    if (!roomCode) return { status: 'rejected', reason: 'tv_membership_required' };
    return this.#serialize(roomCode, async () => {
      const current = this.store?.getMultiGameEnvelope();
      if (this.store?.loadedSchemaVersion === 1) {
        return { status: 'rejected', reason: 'schema_v1_explicit_migration_required' };
      }
      const registryRoom = this.rooms.exportSnapshot().rooms.find((room) => room.code === roomCode);
      if (!registryRoom) return { status: 'rejected', reason: 'room_not_found' };
      const existingRoom = current?.rooms.find((room) => room.code === roomCode);
      const existingGame = existingRoom?.games.find((game) => game.gameId === 'pattern-recall');
      if (existingGame && existingGame.state !== null) {
        if (!isPatternGameState(existingGame.state)) return { status: 'rejected', reason: 'invalid_pattern_recall_state' };
        this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_assignments',
          assignments: existingGame.playerAssignments || [] });
        this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_state', revision: existingGame.revision,
          eventId: 'pattern-init-' + roomCode.toLowerCase(), state: existingGame.state });
        return { status: 'already_initialized', revision: existingGame.revision };
      }
      const patternGame = {
        gameId: 'pattern-recall', gameSchemaVersion: 1, state: createPatternGame(), revision: 0,
        pendingAction: null, processedEvents: [], playerAssignments: [],
      };
      const baseGames = existingRoom?.games || [{
        gameId: 'bowling', gameSchemaVersion: 1, state: registryRoom.state,
        revision: registryRoom.stateRevision, pendingAction: null, processedEvents: [],
      }];
      const rooms = current ? current.rooms.map((room) => room.code === roomCode
        ? { ...room, participants: registryRoom.participants, lastActivityAt: registryRoom.lastActivityAt,
            games: [...baseGames.filter((game) => game.gameId !== 'pattern-recall'), patternGame] }
        : room) : [{
          code: roomCode, participants: registryRoom.participants, lastActivityAt: registryRoom.lastActivityAt,
          games: [...baseGames, patternGame],
        }];
      if (current && !existingRoom) rooms.push({
        code: roomCode, participants: registryRoom.participants, lastActivityAt: registryRoom.lastActivityAt,
        games: [...baseGames, patternGame],
      });
      const envelope = createMultiGameCheckpointEnvelope({
        savedAt: new Date().toISOString(),
        migration: current?.migration || { fromSchemaVersion: 2, mode: 'fresh-local-room', legacySnapshotDigest: '0'.repeat(64) },
        rooms,
      });
      this.store.saveMultiGame(envelope, { explicitOptIn: true });
      this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_assignments', assignments: [] });
      this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_state', revision: 0,
        eventId: 'pattern-init-' + roomCode.toLowerCase(), state: patternGame.state });
      return { status: 'initialized', revision: 0 };
    });
  }

  /** TV-only, durable mapping from connected LAN identities to Pattern Recall player slots. */
  async assignPlayer(socket, message) {
    if (!this.enabled) return { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
    const roomCode = this.rooms?.getHostRoom(socket);
    if (!roomCode) return { status: 'rejected', reason: 'tv_membership_required' };
    return this.#serialize(roomCode, async () => {
      if (!message || message.type !== 'pattern_recall_assign_player' ||
          typeof message.participantId !== 'string' || !Number.isInteger(message.playerSlot)) {
        return { status: 'rejected', reason: 'invalid_player_assignment' };
      }
      const participant = this.rooms.getConnectedParticipant(roomCode, message.participantId);
      if (!participant) return { status: 'rejected', reason: 'connected_controller_required' };
      const envelope = this.store?.getMultiGameEnvelope();
      const room = envelope?.rooms.find((entry) => entry.code === roomCode);
      const game = room?.games.find((entry) => entry.gameId === 'pattern-recall');
      if (!game || !isPatternGameState(game.state)) return { status: 'rejected', reason: 'pattern_recall_game_not_initialized' };
      if (message.playerSlot < 0 || message.playerSlot >= game.state.players.length) {
        return { status: 'rejected', reason: 'invalid_pattern_player_slot' };
      }
      const assignments = game.playerAssignments || [];
      if (assignments.some((entry) => entry.participantId !== participant.id && entry.playerSlot === message.playerSlot)) {
        return { status: 'rejected', reason: 'pattern_player_slot_already_assigned' };
      }
      const nextAssignments = [...assignments.filter((entry) => entry.participantId !== participant.id),
        { participantId: participant.id, playerSlot: message.playerSlot }]
        .sort((a, b) => a.playerSlot - b.playerSlot);
      const next = createMultiGameCheckpointEnvelope({
        savedAt: new Date().toISOString(), migration: envelope.migration,
        rooms: envelope.rooms.map((entry) => entry.code !== roomCode ? entry : ({
          ...entry,
          games: entry.games.map((item) => item.gameId !== 'pattern-recall' ? item : ({
            ...item, playerAssignments: nextAssignments,
          })),
        })),
      });
      this.store.saveMultiGame(next, { explicitOptIn: true });
      this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_assignments', assignments: nextAssignments });
      return { status: 'assigned', participantId: participant.id, playerSlot: message.playerSlot };
    });
  }

  /** TV-only, durable removal of an identity-to-player mapping; game history is untouched. */
  async unassignPlayer(socket, message) {
    if (!this.enabled) return { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
    const roomCode = this.rooms?.getHostRoom(socket);
    if (!roomCode) return { status: 'rejected', reason: 'tv_membership_required' };
    return this.#serialize(roomCode, async () => {
      if (!message || message.type !== 'pattern_recall_unassign_player' ||
          typeof message.participantId !== 'string') {
        return { status: 'rejected', reason: 'invalid_player_unassignment' };
      }
      const envelope = this.store?.getMultiGameEnvelope();
      const room = envelope?.rooms.find((entry) => entry.code === roomCode);
      const game = room?.games.find((entry) => entry.gameId === 'pattern-recall');
      if (!game || !isPatternGameState(game.state)) {
        return { status: 'rejected', reason: 'pattern_recall_game_not_initialized' };
      }
      // The participant may be disconnected. Its durable identity remains in the room
      // roster, so the TV can explicitly release a stale assignment after a phone reset.
      if (!room.participants.some((entry) => entry.id === message.participantId)) {
        return { status: 'rejected', reason: 'known_controller_identity_required' };
      }
      const assignments = game.playerAssignments || [];
      if (!assignments.some((entry) => entry.participantId === message.participantId)) {
        return { status: 'rejected', reason: 'controller_identity_not_assigned' };
      }
      const nextAssignments = assignments.filter((entry) => entry.participantId !== message.participantId);
      const next = createMultiGameCheckpointEnvelope({
        savedAt: new Date().toISOString(), migration: envelope.migration,
        rooms: envelope.rooms.map((entry) => entry.code !== roomCode ? entry : ({
          ...entry,
          games: entry.games.map((item) => item.gameId !== 'pattern-recall' ? item : ({
            ...item, playerAssignments: nextAssignments,
          })),
        })),
      });
      this.store.saveMultiGame(next, { explicitOptIn: true });
      this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_assignments', assignments: nextAssignments });
      return { status: 'unassigned', participantId: message.participantId };
    });
  }

  async handle(socket, message) {
    if (!this.enabled) return { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
    const member = this.rooms?.getActor(socket);
    if (!member) return { status: 'rejected', reason: 'server_membership_required' };
    return this.#serialize(member.roomCode, () => this.#handle(socket, message));
  }

  async #handle(socket, message) {
    if (!message || message.type !== 'pattern_recall_action' || !isPatternRecallAction(message.action) ||
        !Number.isSafeInteger(message.expectedRevision) || message.expectedRevision < 0) {
      return { status: 'rejected', reason: 'invalid_pattern_recall_action' };
    }
    if (['actorId', 'playerSlot', 'sessionGeneration', 'role', 'room', 'roomCode'].some((key) => Object.hasOwn(message, key))) {
      return { status: 'rejected', reason: 'client_identity_override' };
    }
    const actor = this.rooms?.getActor(socket);
    if (!actor) return { status: 'rejected', reason: 'server_membership_required' };
    const envelope = this.store?.getMultiGameEnvelope();
    if (!envelope) return { status: 'rejected', reason: 'schema_v2_checkpoint_required' };
    const room = envelope.rooms.find((entry) => entry.code === actor.roomCode);
    const game = room?.games.find((entry) => entry.gameId === 'pattern-recall');
    if (!game) return { status: 'rejected', reason: 'pattern_recall_game_not_initialized' };
    if (!isPatternGameState(game.state)) return { status: 'rejected', reason: 'invalid_pattern_recall_state' };
    const assignment = (game.playerAssignments || []).find((entry) => entry.participantId === actor.actorId);
    if (!assignment) return { status: 'rejected', reason: 'unassigned_controller_identity' };
    const snapshot = {
      state: game.state, revision: game.revision, pendingAction: game.pendingAction,
      pendingPersisted: Boolean(game.pendingAction), processedEvents: game.processedEvents,
    };
    if (snapshot.pendingAction) {
      const pending = snapshot.pendingAction;
      const retryMatches = pending.eventId === message.eventId && pending.actorId === actor.actorId &&
        pending.playerSlot === assignment.playerSlot && pending.expectedRevision === message.expectedRevision && pending.action.type === message.action.type &&
        pending.action.tile === message.action.tile;
      const recovered = await this.#process(actor.roomCode, snapshot, socket);
      return retryMatches ? recovered : { status: 'rejected', reason: 'previous_pending_action_recovered_retry' };
    }
    const staged = stagePatternRecallAction(snapshot, {
      eventId: message.eventId, actorId: actor.actorId, playerSlot: assignment.playerSlot,
      sessionGeneration: actor.sessionGeneration, action: message.action, expectedRevision: message.expectedRevision,
    });
    if (staged.status === 'duplicate') {
      if (!staged.matches) return { status: 'rejected', reason: 'event_id_conflict' };
      return this.#replay(actor.roomCode, snapshot, message.eventId, socket);
    }
    if (staged.status !== 'staged') return staged;
    return this.#process(actor.roomCode, staged.snapshot, socket);
  }

  async recoverRoom(roomCode, socket = null) {
    if (!this.enabled) return { status: 'disabled' };
    return this.#serialize(roomCode, () => this.#recoverRoom(roomCode, socket));
  }

  async #recoverRoom(roomCode, socket = null) {
    const game = this.#findGame(roomCode);
    if (!game) return { status: 'empty' };
    const snapshot = { state: game.state, revision: game.revision, pendingAction: game.pendingAction,
      pendingPersisted: Boolean(game.pendingAction), processedEvents: game.processedEvents };
    this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_assignments',
      assignments: game.playerAssignments || [] });
    if (snapshot.pendingAction) return this.#process(roomCode, snapshot, socket);
    const latest = snapshot.processedEvents.at(-1);
    if (latest) return this.#replay(roomCode, snapshot, latest.eventId, socket);
    this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_state', revision: snapshot.revision,
      eventId: 'pattern-init-' + roomCode.toLowerCase(), state: snapshot.state });
    return { status: 'replayed', revision: snapshot.revision };
  }

  #findGame(roomCode) {
    const envelope = this.store?.getMultiGameEnvelope();
    return envelope?.rooms.find((room) => room.code === roomCode)?.games.find((game) => game.gameId === 'pattern-recall') || null;
  }

  #persist(roomCode, snapshot) {
    const current = this.store?.getMultiGameEnvelope();
    if (!current) throw new Error('schema_v2_checkpoint_required');
    const roomExists = current.rooms.some((room) => room.code === roomCode);
    if (!roomExists || !current.rooms.find((room) => room.code === roomCode)?.games.some((game) => game.gameId === 'pattern-recall')) {
      throw new Error('pattern_recall_game_missing');
    }
    const next = createMultiGameCheckpointEnvelope({
      savedAt: new Date().toISOString(),
      migration: current.migration,
      rooms: current.rooms.map((room) => room.code !== roomCode ? room : ({
        ...room,
        games: room.games.map((game) => game.gameId !== 'pattern-recall' ? game : ({
          ...game, state: snapshot.state, revision: snapshot.revision,
          pendingAction: snapshot.pendingAction, processedEvents: snapshot.processedEvents,
        })),
      })),
    });
    const phase = snapshot.pendingAction ? 'persist-pending' : 'persist-committed';
    this.#step('before-' + phase);
    this.store.saveMultiGame(next, { explicitOptIn: true });
    this.#step(phase);
  }

  #adapter(roomCode, socket, ackStatus = 'committed') {
    return {
      persist: async (snapshot) => this.#persist(roomCode, snapshot),
      apply: (state, action, eventId, pending) => {
        const next = reducePatternRecallAction(state, action, {
          actorId: pending.actorId, playerSlot: pending.playerSlot,
          sessionGeneration: pending.sessionGeneration, roomCode,
        });
        if (next === state) throw new Error('Pattern Recall action rejected by authoritative reducer');
        this.#step('apply');
        return next;
      },
      broadcast: async ({ state, revision, eventId }) => {
        this.#step('before-broadcast');
        this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_state', state, revision, eventId });
        this.#step('broadcast');
      },
      ack: async ({ eventId, revision }) => {
        this.#step('before-ack');
        if (socket?.readyState === 1) socket.send(JSON.stringify({
          type: 'pattern_recall_ack', status: ackStatus, eventId, revision,
        }));
        this.#step('ack');
      },
    };
  }

  async #process(roomCode, snapshot, socket) {
    const result = await processPendingAction({ snapshot, adapter: this.#adapter(roomCode, socket) });
    return { status: result.status, eventId: snapshot.pendingAction?.eventId, revision: result.snapshot.revision };
  }

  async #replay(roomCode, snapshot, eventId, socket) {
    const adapter = this.#adapter(roomCode, socket, 'replayed');
    const result = await replayCommittedSnapshot({ snapshot, eventId, adapter });
    return { status: result.status, eventId, revision: result.revision };
  }
}
