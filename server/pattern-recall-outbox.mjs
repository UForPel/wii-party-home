import {
  createMultiGameCheckpointEnvelope, processPendingAction, replayCommittedSnapshot, stagePatternRecallAction,
} from './pattern-recall-lan-contract.mjs';
import { isPatternGameState, isPatternRecallAction, reducePatternRecallAction } from './pattern-recall-engine.mjs';
import { createPatternGame } from '../src/game/pattern-recall.ts';

export class PatternRecallOutbox {
  #queues = new Map();
  #deliveryWaiters = new Map();
  #deliveryRuns = new Map();
  #retryDelaysMs;
  #metrics = {
    deliveryRetryAttempts: 0,
    deliveryRetrySendFailures: 0,
    deliveryRetrySendErrors: 0,
    deliveryRetryExhaustions: 0,
    deliveryAcknowledgements: 0,
    deliveryAckMismatches: 0,
    duplicateDeliveryAcknowledgements: 0,
    pendingDeliveryRecoveryReplays: 0,
    pendingDeliveryRecoveryCompletions: 0,
  };

  constructor({ store, rooms, enabled = false, onStep = null, onDiagnostic = null,
    retryDelaysMs = [250, 500, 1000, 2000] } = {}) {
    this.store = store;
    this.rooms = rooms;
    this.enabled = enabled === true;
    this.onStep = typeof onStep === 'function' ? onStep : null;
    this.onDiagnostic = typeof onDiagnostic === 'function' ? onDiagnostic : null;
    if (!Array.isArray(retryDelaysMs) || retryDelaysMs.length === 0 || retryDelaysMs.length > 6 ||
        retryDelaysMs.some((delay) => !Number.isSafeInteger(delay) || delay < 1 || delay > 10000)) {
      throw new Error('Invalid bounded delivery retry delays');
    }
    this.#retryDelaysMs = [...retryDelaysMs];
  }

  shutdown() {
    let cancelledDeliveryRetries = 0;
    let cancelledDeliveryWaiters = 0;
    for (const waiter of this.#deliveryWaiters.values()) {
      if (waiter.retryTimer !== null) {
        clearTimeout(waiter.retryTimer);
        waiter.retryTimer = null;
        cancelledDeliveryRetries += 1;
      }
      cancelledDeliveryWaiters += 1;
      waiter.resolve({ status: 'host_shutdown', eventId: waiter.eventId, revision: waiter.revision });
    }
    return { cancelledDeliveryRetries, cancelledDeliveryWaiters };
  }

  #emitDiagnostic(event, details = {}) {
    if (!this.onDiagnostic) return;
    try { this.onDiagnostic({ event, ...details, metrics: { ...this.#metrics } }); }
    catch { /* Diagnostics must never change delivery or authorization outcomes. */ }
  }

  getDiagnostics() {
    const envelope = this.store?.getMultiGameEnvelope?.();
    const pendingDeliveries = (envelope?.rooms || []).reduce((total, room) =>
      total + (room.games || []).filter((game) => game.pendingDelivery).length, 0);
    return {
      pendingDeliveries,
      activeDeliveryWaiters: this.#deliveryWaiters.size,
      activeDeliveryRuns: this.#deliveryRuns.size,
      scheduledDeliveryRetries: [...this.#deliveryWaiters.values()].filter((waiter) => waiter.retryTimer !== null).length,
      metrics: { ...this.#metrics },
    };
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
    if (game.pendingDelivery) return { status: 'rejected', reason: 'previous_delivery_unacknowledged' };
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

  async acknowledgeState(socket, message) {
    const roomCode = this.rooms?.getHostRoom(socket);
    if (!roomCode || !message || message.type !== 'pattern_recall_state_applied') {
      return { status: 'rejected', reason: 'tv_membership_required' };
    }
    const game = this.#findGame(roomCode);
    const pending = game?.pendingDelivery;
    if (!pending) {
      this.#metrics.duplicateDeliveryAcknowledgements += 1;
      this.#emitDiagnostic('pattern_recall_delivery_ack_duplicate');
      return { status: 'already_cleared' };
    }
    if (message.revision !== pending.revision || message.appliedEventId !== pending.eventId) {
      this.#metrics.deliveryAckMismatches += 1;
      this.#emitDiagnostic('pattern_recall_delivery_ack_rejected', {
        mismatch: message.revision !== pending.revision ? 'revision' : 'event',
      });
      return { status: 'rejected', reason: 'delivery_ack_mismatch' };
    }
    this.#persist(roomCode, {
      state: game.state, revision: game.revision, pendingAction: game.pendingAction,
      pendingDelivery: null, processedEvents: game.processedEvents,
    });
    this.#metrics.deliveryAcknowledgements += 1;
    this.#emitDiagnostic('pattern_recall_delivery_acknowledged');
    const key = roomCode + '\\0' + pending.eventId;
    const waiter = this.#deliveryWaiters.get(key);
    if (waiter) waiter.resolve({ status: 'acknowledged', eventId: pending.eventId, revision: pending.revision });
    return { status: 'acknowledged', eventId: pending.eventId, revision: pending.revision };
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
    if (game.pendingDelivery) return this.#deliverPending(roomCode, snapshot, game.pendingDelivery, socket);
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
          pendingAction: snapshot.pendingAction, pendingDelivery: snapshot.pendingDelivery ?? null,
          processedEvents: snapshot.processedEvents,
        })),
      })),
    });
    const phase = snapshot.pendingAction ? 'persist-pending' : 'persist-committed';
    this.#step('before-' + phase);
    this.store.saveMultiGame(next, { explicitOptIn: true });
    this.#step(phase);
  }

  #scheduleDeliveryRetry(roomCode, eventId, revision, waiter) {
    if (this.#deliveryWaiters.get(roomCode + '\\0' + eventId) !== waiter) return;
    if (waiter.attempts >= this.#retryDelaysMs.length) {
      // Give the final TV delivery one last acknowledgement window. WebSocket
      // acknowledgements arrive asynchronously after send() returns.
      if (!waiter.finalAckWindowScheduled) {
        waiter.finalAckWindowScheduled = true;
        waiter.retryTimer = setTimeout(() => {
          waiter.retryTimer = null;
          if (this.#deliveryWaiters.get(roomCode + '\\0' + eventId) === waiter) {
            this.#metrics.deliveryRetryExhaustions += 1;
            this.#emitDiagnostic('pattern_recall_delivery_retry_exhausted', { attempts: waiter.attempts });
            waiter.resolve({ status: 'retry_exhausted', eventId, revision, attempts: waiter.attempts });
          }
        }, this.#retryDelaysMs.at(-1));
      }
      return;
    }
    const delay = this.#retryDelaysMs[waiter.attempts];
    waiter.retryTimer = setTimeout(() => {
      waiter.retryTimer = null;
      if (this.#deliveryWaiters.get(roomCode + '\\0' + eventId) !== waiter) return;
      const game = this.#findGame(roomCode);
      const pending = game?.pendingDelivery;
      if (pending?.eventId !== eventId || pending.revision !== revision) {
        waiter.resolve({ status: 'delivery_no_longer_pending', eventId, revision, attempts: waiter.attempts });
        return;
      }
      waiter.attempts += 1;
      this.#metrics.deliveryRetryAttempts += 1;
      this.#step('delivery-retry-' + waiter.attempts);
      // Retries target only the current TV membership. Controllers never receive
      // a retry as a substitute for TV delivery or acknowledgement.
      try {
        if (typeof this.rooms.broadcastToTv === 'function') {
          const sent = this.rooms.broadcastToTv(roomCode, { type: 'pattern_recall_state', state: game.state,
            revision, eventId, requiresApplyAck: true, deliveryAttempt: waiter.attempts + 1 });
          if (sent !== true) {
            this.#metrics.deliveryRetrySendFailures += 1;
            this.#emitDiagnostic('pattern_recall_delivery_retry_unavailable', { attempt: waiter.attempts });
          } else {
            this.#emitDiagnostic('pattern_recall_delivery_retry_sent', { attempt: waiter.attempts });
          }
        }
      } catch {
        // A transient socket/send failure is another retryable delivery miss.
        this.#metrics.deliveryRetrySendErrors += 1;
        this.#step('delivery-retry-error-' + waiter.attempts);
        this.#emitDiagnostic('pattern_recall_delivery_retry_error', { attempt: waiter.attempts });
      }
      this.#scheduleDeliveryRetry(roomCode, eventId, revision, waiter);
    }, delay);
  }

  #ensureDeliveryWaiter(roomCode, eventId, revision) {
    const key = roomCode + '\\0' + eventId;
    if (this.#deliveryWaiters.has(key)) return this.#deliveryWaiters.get(key);
    let resolvePromise;
    const promise = new Promise((done) => { resolvePromise = done; });
    const waiter = {
      promise, eventId, revision, attempts: 0, retryTimer: null, finalAckWindowScheduled: false,
      resolve: (value) => {
        if (waiter.retryTimer !== null) clearTimeout(waiter.retryTimer);
        waiter.retryTimer = null;
        if (this.#deliveryWaiters.get(key) === waiter) this.#deliveryWaiters.delete(key);
        resolvePromise(value);
      },
    };
    this.#deliveryWaiters.set(key, waiter);
    this.#scheduleDeliveryRetry(roomCode, eventId, revision, waiter);
    return waiter;
  }

  async #deliverPending(roomCode, snapshot, pendingDelivery, socket = null) {
    const key = roomCode + '\\0' + pendingDelivery.eventId;
    const existing = this.#deliveryRuns.get(key);
    if (existing) return existing;
    this.#metrics.pendingDeliveryRecoveryReplays += 1;
    this.#emitDiagnostic('pattern_recall_pending_delivery_replay_started');
    const run = (async () => {
      const adapter = this.#adapter(roomCode, socket, 'replayed', true);
      await adapter.broadcast({ state: snapshot.state, revision: pendingDelivery.revision,
        eventId: pendingDelivery.eventId });
      await adapter.ack({ eventId: pendingDelivery.eventId, revision: pendingDelivery.revision });
      this.#metrics.pendingDeliveryRecoveryCompletions += 1;
      this.#emitDiagnostic('pattern_recall_pending_delivery_replay_completed');
      return { status: 'replayed', eventId: pendingDelivery.eventId, revision: pendingDelivery.revision };
    })();
    this.#deliveryRuns.set(key, run);
    try { return await run; }
    finally { if (this.#deliveryRuns.get(key) === run) this.#deliveryRuns.delete(key); }
  }

  #adapter(roomCode, socket, ackStatus = 'committed', requireTvAck = false) {
    return {
      requiresTvAck: requireTvAck,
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
        if (requireTvAck) this.#ensureDeliveryWaiter(roomCode, eventId, revision);
        this.rooms.broadcastToRoom(roomCode, { type: 'pattern_recall_state', state, revision, eventId,
          ...(requireTvAck ? { requiresApplyAck: true } : {}) });
        if (requireTvAck) this.#emitDiagnostic('pattern_recall_pending_delivery_broadcast');
        this.#step('broadcast');
      },
      ack: async ({ eventId, revision }) => {
        this.#step('before-ack');
        if (requireTvAck) {
          const waiter = this.#ensureDeliveryWaiter(roomCode, eventId, revision);
          const result = await waiter.promise;
          if (result.status !== 'acknowledged') throw new Error('tv_state_ack_pending');
          if (socket?.readyState === 1) socket.send(JSON.stringify({
            type: 'pattern_recall_ack', status: ackStatus, eventId, revision,
          }));
        } else if (socket?.readyState === 1) socket.send(JSON.stringify({
          type: 'pattern_recall_ack', status: ackStatus, eventId, revision,
        }));
        this.#step('ack');
      },
    };
  }

  async #process(roomCode, snapshot, socket) {
    const result = await processPendingAction({ snapshot, adapter: this.#adapter(roomCode, socket, 'committed', true) });
    return { status: result.status, eventId: snapshot.pendingAction?.eventId, revision: result.snapshot.revision };
  }

  async #replay(roomCode, snapshot, eventId, socket) {
    const adapter = this.#adapter(roomCode, socket, 'replayed', false);
    const result = await replayCommittedSnapshot({ snapshot, eventId, adapter });
    return { status: result.status, eventId, revision: result.revision };
  }
}
