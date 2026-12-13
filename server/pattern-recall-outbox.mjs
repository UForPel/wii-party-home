import {
  createMultiGameCheckpointEnvelope, processPendingAction, replayCommittedSnapshot, stagePatternRecallAction,
} from './pattern-recall-lan-contract.mjs';
import { isPatternGameState, isPatternRecallAction, reducePatternRecallAction } from './pattern-recall-engine.mjs';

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

  async handle(socket, message) {
    if (!this.enabled) return { status: 'rejected', reason: 'pattern_recall_lan_disabled' };
    const member = this.rooms?.getActor(socket);
    if (!member) return { status: 'rejected', reason: 'server_membership_required' };
    return this.#serialize(member.roomCode, () => this.#handle(socket, message));
  }

  async #handle(socket, message) {
    if (!message || message.type !== 'pattern_recall_action' || !isPatternRecallAction(message.action)) {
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
    const snapshot = {
      state: game.state, revision: game.revision, pendingAction: game.pendingAction,
      pendingPersisted: Boolean(game.pendingAction), processedEvents: game.processedEvents,
    };
    if (snapshot.pendingAction) {
      const pending = snapshot.pendingAction;
      const retryMatches = pending.eventId === message.eventId && pending.actorId === actor.actorId &&
        pending.playerSlot === actor.playerSlot && pending.action.type === message.action.type &&
        pending.action.tile === message.action.tile;
      const recovered = await this.#process(actor.roomCode, snapshot, socket);
      return retryMatches ? recovered : { status: 'rejected', reason: 'previous_pending_action_recovered_retry' };
    }
    const staged = stagePatternRecallAction(snapshot, {
      eventId: message.eventId, actorId: actor.actorId, playerSlot: actor.playerSlot,
      sessionGeneration: actor.sessionGeneration, action: message.action,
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
    if (snapshot.pendingAction) return this.#process(roomCode, snapshot, socket);
    const latest = snapshot.processedEvents.at(-1);
    if (latest) return this.#replay(roomCode, snapshot, latest.eventId, socket);
    return { status: 'empty' };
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
