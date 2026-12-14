const ROOM_PATTERN = /^[A-Z0-9]{4,8}$/;
const EVENT_PATTERN = /^[a-z0-9_-]{8,64}$/i;
const PLAYER_PATTERN = /^[a-z0-9_-]{8,64}$/i;
const MAX_CONTROLLERS = 8;
const MAX_ROOMS = 100;
const MAX_SEEN_EVENTS = 512;
const SCHEMA_VERSION = 1;
import { verifyTvCredential } from './pattern-recall-lan-contract.mjs';

function safeName(value) {
  return String(value || '플레이어').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 16) || '플레이어';
}
export function validBowlingState(state) {
  return Boolean(state && Array.isArray(state.players) && state.players.length >= 1 &&
    state.players.length <= MAX_CONTROLLERS && Number.isInteger(state.activePlayer) &&
    state.activePlayer >= 0 && state.activePlayer < state.players.length &&
    Number.isInteger(state.frame) && state.frame >= 1 && state.frame <= 10 &&
    Number.isInteger(state.ball) && state.ball >= 1 && state.ball <= 3 &&
    Number.isInteger(state.pins) && state.pins >= 0 && state.pins <= 10 &&
    typeof state.complete === 'boolean' &&
    state.players.every((p) => p && typeof p.id === 'string' && typeof p.name === 'string' &&
      Array.isArray(p.rolls) && p.rolls.length <= 21 &&
      p.rolls.every((n) => Number.isInteger(n) && n >= 0 && n <= 10) &&
      Number.isInteger(p.score) && p.score >= 0 && p.score <= 300));
}

export function validateRegistrySnapshot(snapshot) {
  if (!snapshot || snapshot.schemaVersion !== SCHEMA_VERSION || !Array.isArray(snapshot.rooms) || snapshot.rooms.length > MAX_ROOMS) return false;
  const roomCodes = new Set();
  for (const room of snapshot.rooms) {
    if (!room || !ROOM_PATTERN.test(room.code || '') || roomCodes.has(room.code) ||
        !Array.isArray(room.participants) || room.participants.length > MAX_CONTROLLERS ||
        !Array.isArray(room.seenEvents) || room.seenEvents.length > MAX_SEEN_EVENTS ||
        !(room.state === null || validBowlingState(room.state)) ||
        !Number.isInteger(room.stateRevision) || room.stateRevision < 0 ||
        (room.lastActivityAt !== undefined && (!Number.isFinite(room.lastActivityAt) || room.lastActivityAt < 0)) ||
        !(room.pendingRoll === null || (room.pendingRoll && typeof room.pendingRoll === 'object'))) return false;
    roomCodes.add(room.code);
    const ids = new Set(), slots = new Set();
    for (const participant of room.participants) {
      if (!participant || !PLAYER_PATTERN.test(participant.id || '') || ids.has(participant.id) ||
          typeof participant.name !== 'string' || participant.name.length > 16 ||
          !Number.isInteger(participant.playerSlot) || participant.playerSlot < 0 ||
          participant.playerSlot >= MAX_CONTROLLERS || slots.has(participant.playerSlot)) return false;
      if (participant.sessionGeneration !== undefined && (!Number.isInteger(participant.sessionGeneration) || participant.sessionGeneration < 0)) return false;
      ids.add(participant.id); slots.add(participant.playerSlot);
    }
    const events = new Set();
    for (const eventId of room.seenEvents) {
      if (!EVENT_PATTERN.test(eventId || '') || events.has(eventId)) return false;
      events.add(eventId);
    }
    if (room.pendingRoll !== null) {
      const pending = room.pendingRoll;
      const participant = room.participants.find((p) => p.id === pending.playerId);
      if (!room.state || !pending || !EVENT_PATTERN.test(pending.eventId || '') ||
          !events.has(pending.eventId) || !participant || participant.playerSlot !== pending.playerSlot ||
          !Number.isInteger(pending.playerSlot) || pending.playerSlot !== room.state.activePlayer ||
          !Number.isInteger(pending.pins) || pending.pins < 0 || pending.pins > room.state.pins) return false;
    }
    if (room.state === null && room.stateRevision !== 0) return false;
  }
  return true;
}

function clone(value) { return value === undefined ? undefined : JSON.parse(JSON.stringify(value)); }

export class RoomRegistry {
  #rooms = new Map();
  #members = new Map();
  #persist;
  #hostCredential;
  #hostCredentialExpiresAt;
  #hostCredentialRoom = null;
  #generations = new Map();
  recoveryStatus = 'missing';

  constructor({ persist = null, hostCredential = null, hostCredentialExpiresAt = Number.POSITIVE_INFINITY } = {}) {
    this.#persist = persist;
    this.#hostCredential = hostCredential;
    this.#hostCredentialExpiresAt = hostCredentialExpiresAt;
  }
  setRecoveryStatus(status) { this.recoveryStatus = status; }
  restore(snapshot) {
    if (!validateRegistrySnapshot(snapshot)) throw new Error('Invalid LAN registry snapshot');
    this.#rooms.clear(); this.#members.clear();
    for (const saved of snapshot.rooms) {
      const participants = new Map(saved.participants.map((p) => [p.id, { ...p, connected: false }]));
      for (const participant of participants.values()) {
        if (Number.isInteger(participant.sessionGeneration) && participant.sessionGeneration > 0) this.#generations.set(saved.code + '\\0' + participant.id, participant.sessionGeneration);
      }
      this.#rooms.set(saved.code, {
        tv: null, controllers: new Map(), participants, seenEvents: new Set(saved.seenEvents),
        state: clone(saved.state), stateRevision: saved.stateRevision, pendingRoll: clone(saved.pendingRoll),
        lastActivityAt: Number.isFinite(saved.lastActivityAt) ? saved.lastActivityAt : Date.now(), recoveryStatus: 'restored',
      });
    }
  }
  exportSnapshot() {
    const rooms = [...this.#rooms.entries()].map(([code, room]) => ({
      code,
      participants: [...room.participants.values()].map(({ id, name, playerSlot, sessionGeneration }) => ({ id, name, playerSlot, ...(Number.isInteger(sessionGeneration) ? { sessionGeneration } : {}) }))
        .sort((a, b) => a.id.localeCompare(b.id)),
      state: clone(room.state),
      stateRevision: room.stateRevision,
      seenEvents: [...room.seenEvents],
      pendingRoll: clone(room.pendingRoll),
      lastActivityAt: room.lastActivityAt,
    })).sort((a, b) => a.code.localeCompare(b.code));
    return { schemaVersion: SCHEMA_VERSION, rooms };
  }
  #save() {
    if (this.#persist) {
      this.#persist(this.exportSnapshot());
      if (this.recoveryStatus === 'rejected') this.recoveryStatus = 'missing';
    }
  }
  #room(code) {
    let room = this.#rooms.get(code);
    if (!room) {
      if (this.#rooms.size >= MAX_ROOMS) return null;
      room = { tv: null, controllers: new Map(), participants: new Map(), seenEvents: new Set(),
        state: null, stateRevision: 0, pendingRoll: null, lastActivityAt: Date.now(), recoveryStatus: this.recoveryStatus === 'rejected' ? 'rejected' : 'missing' };
      this.#rooms.set(code, room);
    }
    return room;
  }
  #roster(room) {
    return [...room.participants.values()].map((p) => ({
      id: p.id, name: p.name, playerSlot: p.playerSlot, connected: p.connected,
    })).sort((a, b) => a.playerSlot - b.playerSlot);
  }
  #send(socket, value) {
    if (!socket || socket.readyState !== 1) return false;
    socket.send(JSON.stringify(value));
    return true;
  }
  #publishRoster(room) {
    const roster = this.#roster(room);
    this.#send(room.tv, { type: 'roster', roster });
    for (const socket of room.controllers.keys()) this.#send(socket, { type: 'roster', roster });
  }

  join(socket, request) {
    if (!request || request.type !== 'join' || !ROOM_PATTERN.test(request.room || '') ||
        !['tv', 'controller'].includes(request.role) || this.#members.has(socket)) {
      return { ok: false, reason: 'invalid_join' };
    }
    if (request.role === 'tv') {
      if (!this.#hostCredential || Date.now() >= this.#hostCredentialExpiresAt ||
          !verifyTvCredential(request.hostCredential, this.#hostCredential)) {
        return { ok: false, reason: 'invalid_tv_credential' };
      }
      if (this.#hostCredentialRoom && this.#hostCredentialRoom !== request.room) {
        return { ok: false, reason: 'tv_credential_room_mismatch' };
      }
    }
    if (request.role === 'controller' && !this.#rooms.has(request.room)) return { ok: false, reason: 'room_not_found' };
    const room = this.#room(request.room);
    if (!room) return { ok: false, reason: 'room_limit' };
    if (request.role === 'tv') {
      if (room.tv) return { ok: false, reason: 'tv_already_present' };
      this.#hostCredentialRoom = request.room;
      room.tv = socket;
      room.lastActivityAt = Date.now();
      this.#members.set(socket, { room: request.room, role: 'tv' });
      return { ok: true, room: request.room, role: 'tv', roster: this.#roster(room),
        gameState: clone(room.state), stateRevision: room.stateRevision, pendingRoll: clone(room.pendingRoll),
        recoveryStatus: room.recoveryStatus };
    }

    if (!PLAYER_PATTERN.test(request.playerId || '')) return { ok: false, reason: 'invalid_player_id' };
    const existing = room.participants.get(request.playerId);
    if (existing?.connected) return { ok: false, reason: 'participant_already_connected' };
    if (!existing && room.participants.size >= MAX_CONTROLLERS) return { ok: false, reason: 'room_full' };
    let playerSlot = existing?.playerSlot;
    if (!existing) {
      const occupied = new Set([...room.participants.values()].map((p) => p.playerSlot));
      playerSlot = Array.from({ length: MAX_CONTROLLERS }, (_, i) => i).find((i) => !occupied.has(i));
      if (playerSlot === undefined) return { ok: false, reason: 'room_full' };
    }
    const generationKey = request.room + '\\0' + request.playerId;
    const previousGeneration = this.#generations.get(generationKey) || existing?.sessionGeneration || 0;
    const sessionGeneration = previousGeneration + 1;
    const participant = { id: request.playerId, name: safeName(request.playerName), playerSlot, connected: true, sessionGeneration };
    room.lastActivityAt = Date.now();
    room.participants.set(participant.id, participant);
    room.controllers.set(socket, participant.id);
    this.#generations.set(generationKey, sessionGeneration);
    this.#members.set(socket, { room: request.room, role: 'controller', playerId: participant.id,
      actorId: participant.id, playerSlot, roomCode: request.room, sessionGeneration });
    try { this.#save(); }
    catch {
      room.controllers.delete(socket); this.#members.delete(socket);
      if (previousGeneration) this.#generations.set(generationKey, previousGeneration);
      else this.#generations.delete(generationKey);
      if (existing) room.participants.set(existing.id, { ...existing, connected: false });
      else room.participants.delete(participant.id);
      return { ok: false, reason: 'checkpoint_write_failed' };
    }
    this.#publishRoster(room);
    return { ok: true, room: request.room, role: 'controller', participantId: participant.id,
      playerSlot, roster: this.#roster(room), gameState: clone(room.state),
      stateRevision: room.stateRevision, pendingRoll: clone(room.pendingRoll), recoveryStatus: room.recoveryStatus };
  }

  getHostRoom(socket) {
    const member = this.#members.get(socket);
    if (!member || member.role !== 'tv') return null;
    const room = this.#rooms.get(member.room);
    return room?.tv === socket ? member.room : null;
  }

  /** Return a controller only while its current socket membership is live. */
  getConnectedParticipant(roomCode, participantId) {
    const room = this.#rooms.get(roomCode);
    const participant = room?.participants.get(participantId);
    if (!participant?.connected) return null;
    for (const [socket, id] of room.controllers) {
      if (id !== participantId) continue;
      const actor = this.getActor(socket);
      return actor ? { id: participant.id, name: participant.name, sessionGeneration: actor.sessionGeneration } : null;
    }
    return null;
  }

  getActor(socket) {
    const member = this.#members.get(socket);
    if (!member || member.role !== 'controller') return null;
    const room = this.#rooms.get(member.roomCode);
    const participant = room?.participants.get(member.participantId || member.playerId);
    if (!participant || !participant.connected || participant.sessionGeneration !== member.sessionGeneration ||
        participant.playerSlot !== member.playerSlot) return null;
    return { actorId: member.actorId, playerSlot: participant.playerSlot, roomCode: member.roomCode,
      sessionGeneration: member.sessionGeneration };
  }

  handle(socket, message) {
    const member = this.#members.get(socket);
    if (!member || !message || typeof message !== 'object') return { ok: false, status: 'rejected' };
    if (member.role === 'controller' && !this.getActor(socket)) return { ok: false, status: 'rejected', reason: 'stale_session' };
    const room = this.#rooms.get(member.room);
    if (!room) return { ok: false, status: 'rejected' };
    if (member.role === 'tv') return this.#handleHost(room, socket, message);
    return this.#handleController(room, socket, member, message);
  }

  #handleHost(room, socket, message) {
    if (room.tv !== socket) return { ok: false, status: 'rejected' };
    if (message.type === 'state_sync') {
      if (!validBowlingState(message.state) || !Number.isInteger(message.revision) ||
          message.revision !== room.stateRevision + 1 ||
          (room.pendingRoll && message.appliedEventId !== room.pendingRoll.eventId) ||
          (!room.pendingRoll && message.appliedEventId)) return { ok: false, status: 'rejected', reason: 'stale_state', revision: room.stateRevision, gameState: clone(room.state), pendingRoll: clone(room.pendingRoll) };
      const previous = { state: room.state, stateRevision: room.stateRevision, pendingRoll: room.pendingRoll };
      room.state = clone(message.state);
      room.lastActivityAt = Date.now();
      room.stateRevision = message.revision;
      room.pendingRoll = null;
      try { this.#save(); }
      catch {
        room.state = previous.state; room.stateRevision = previous.stateRevision; room.pendingRoll = previous.pendingRoll;
        return { ok: false, status: 'rejected', reason: 'checkpoint_write_failed', revision: room.stateRevision, gameState: clone(room.state), pendingRoll: clone(room.pendingRoll) };
      }
      for (const peer of room.controllers.keys()) this.#send(peer, { type: 'game_state', state: room.state, revision: room.stateRevision });
      return { ok: true, status: 'synced', revision: room.stateRevision };
    }
    if (message.type === 'assign_player') {
      if (!PLAYER_PATTERN.test(message.playerId || '') || !Number.isInteger(message.playerSlot) ||
          message.playerSlot < 0 || message.playerSlot >= MAX_CONTROLLERS || (room.state && message.playerSlot >= room.state.players.length)) return { ok: false, status: 'rejected' };
      const participant = room.participants.get(message.playerId);
      if (!participant || [...room.participants.values()].some((p) => p.id !== participant.id && p.playerSlot === message.playerSlot)) {
        return { ok: false, status: 'rejected' };
      }
      const previous = participant.playerSlot;
      room.lastActivityAt = Date.now();
      participant.playerSlot = message.playerSlot;
      const roomCode = [...this.#rooms.entries()].find(([, candidate]) => candidate === room)?.[0];
      for (const member of this.#members.values()) {
        if (member.role === 'controller' && member.room === roomCode && member.playerId === participant.id) member.playerSlot = message.playerSlot;
      }
      try { this.#save(); }
      catch {
        participant.playerSlot = previous;
        for (const member of this.#members.values()) {
          if (member.role === 'controller' && member.room === roomCode && member.playerId === participant.id) member.playerSlot = previous;
        }
        return { ok: false, status: 'rejected', reason: 'checkpoint_write_failed' };
      }
      this.#publishRoster(room);
      return { ok: true, status: 'assigned' };
    }
    if (message.type === 'close_room') {
      const code = [...this.#rooms.entries()].find(([, candidate]) => candidate === room)?.[0];
      if (!code) return { ok: false, status: 'rejected' };
      this.#rooms.delete(code);
      const previousHostCredentialRoom = this.#hostCredentialRoom;
      if (this.#hostCredentialRoom === code) this.#hostCredentialRoom = null;
      try { this.#save(); }
      catch {
        this.#rooms.set(code, room);
        this.#hostCredentialRoom = previousHostCredentialRoom;
        return { ok: false, status: 'rejected', reason: 'checkpoint_write_failed' };
      }
      for (const peer of room.controllers.keys()) {
        this.#send(peer, { type: 'room_closed' });
        if (typeof peer.close === 'function') peer.close(1008, 'room_closed');
      }
      this.#members.delete(socket);
      return { ok: true, status: 'closed' };
    }
    return { ok: false, status: 'rejected' };
  }

  #handleController(room, socket, member, message) {
    if (message.type === 'pattern_recall_action') return { ok: false, status: 'rejected', reason: 'pattern_recall_lan_disabled' };
    const participant = room.participants.get(member.playerId);
    const actor = this.getActor(socket);
    if (!participant || !actor || !participant.connected || participant.playerSlot === null ||
        ['actorId', 'playerSlot', 'role', 'room', 'roomCode'].some((key) => Object.hasOwn(message, key)) ||
        message.type !== 'roll' || !EVENT_PATTERN.test(message.eventId || '') ||
        !Number.isInteger(message.pins) || message.pins < 0 || message.pins > 10) {
      return { ok: false, status: 'rejected', eventId: message.eventId };
    }
    if (room.seenEvents.has(message.eventId)) return { ok: true, status: 'duplicate', eventId: message.eventId };
    if (!room.tv || room.tv.readyState !== 1 || !room.state || room.state.complete || room.pendingRoll ||
        participant.playerSlot !== room.state.activePlayer || message.pins > room.state.pins) {
      return { ok: false, status: 'rejected', eventId: message.eventId };
    }
    const previousSeenEvents = [...room.seenEvents];
    const pending = { eventId: message.eventId, pins: message.pins, playerId: participant.id, playerSlot: participant.playerSlot };
    room.seenEvents.add(message.eventId);
    if (room.seenEvents.size > MAX_SEEN_EVENTS) room.seenEvents.delete(room.seenEvents.values().next().value);
    room.pendingRoll = pending;
    room.lastActivityAt = Date.now();
    try { this.#save(); }
    catch {
      room.seenEvents = new Set(previousSeenEvents);
      room.pendingRoll = null;
      return { ok: false, status: 'rejected', eventId: message.eventId, reason: 'checkpoint_write_failed' };
    }
    this.#send(room.tv, { type: 'roll', pins: pending.pins, eventId: pending.eventId,
      playerId: pending.playerId, actorId: actor.actorId, playerSlot: actor.playerSlot,
      roomCode: actor.roomCode, sessionGeneration: actor.sessionGeneration });
    return { ok: true, status: 'delivered', eventId: message.eventId };
  }

  leave(socket) {
    const member = this.#members.get(socket);
    if (!member) return;
    const room = this.#rooms.get(member.room);
    if (room) {
      if (member.role === 'tv' && room.tv === socket) room.tv = null;
      if (member.role === 'controller') {
        room.controllers.delete(socket);
        const participant = room.participants.get(member.playerId);
        if (participant && participant.sessionGeneration === member.sessionGeneration) participant.connected = false;
      }
      room.lastActivityAt = Date.now();
      try { this.#save(); } catch { /* Keep the previous durable checkpoint if cleanup cannot be persisted. */ }
      this.#publishRoster(room);
    }
    this.#members.delete(socket);
  }

  pruneStaleRooms({ now = Date.now(), maxAgeMs = 30 * 24 * 60 * 60 * 1000 } = {}) {
    if (!Number.isFinite(now) || !Number.isFinite(maxAgeMs) || maxAgeMs < 0) throw new Error('Invalid stale-room cleanup bounds');
    const expired = [...this.#rooms.entries()].filter(([, room]) =>
      !room.tv && room.controllers.size === 0 && room.pendingRoll === null &&
      Number.isFinite(room.lastActivityAt) && now - room.lastActivityAt > maxAgeMs);
    if (!expired.length) return 0;
    for (const [code] of expired) this.#rooms.delete(code);
    try { this.#save(); }
    catch { for (const [code, room] of expired) this.#rooms.set(code, room); return 0; }
    return expired.length;
  }

  get roomCount() { return this.#rooms.size; }
  broadcastToRoom(roomCode, message) {
    const room = this.#rooms.get(roomCode);
    if (!room) return false;
    let delivered = this.#send(room.tv, message);
    for (const socket of room.controllers.keys()) delivered = this.#send(socket, message) || delivered;
    return delivered;
  }
  broadcastToTv(roomCode, message) {
    const room = this.#rooms.get(roomCode);
    if (!room?.tv) return false;
    return this.#send(room.tv, message);
  }
}
