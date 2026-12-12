const ROOM_PATTERN = /^[A-Z0-9]{4,8}$/;
const EVENT_PATTERN = /^[a-z0-9_-]{8,64}$/i;
const PLAYER_PATTERN = /^[a-z0-9_-]{8,64}$/i;
const MAX_CONTROLLERS = 8;
const MAX_ROOMS = 100;
const MAX_SEEN_EVENTS = 512;

function safeName(value) {
  return String(value || '플레이어').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 16) || '플레이어';
}
function validState(state) {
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

export class RoomRegistry {
  #rooms = new Map();
  #members = new Map();

  #room(code) {
    let room = this.#rooms.get(code);
    if (!room) {
      if (this.#rooms.size >= MAX_ROOMS) return null;
      room = { tv: null, controllers: new Map(), participants: new Map(), seenEvents: new Set(), state: null, pendingRoll: null };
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
    if (socket && socket.readyState === 1) socket.send(JSON.stringify(value));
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
    const room = this.#room(request.room);
    if (!room) return { ok: false, reason: 'room_limit' };
    if (request.role === 'tv') {
      if (room.tv) return { ok: false, reason: 'tv_already_present' };
      room.tv = socket;
      this.#members.set(socket, { room: request.room, role: 'tv' });
      return { ok: true, room: request.room, role: 'tv', roster: this.#roster(room), gameState: room.state };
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
    const participant = { id: request.playerId, name: safeName(request.playerName), playerSlot, connected: true };
    room.participants.set(participant.id, participant);
    room.controllers.set(socket, participant.id);
    this.#members.set(socket, { room: request.room, role: 'controller', playerId: participant.id });
    this.#publishRoster(room);
    return { ok: true, room: request.room, role: 'controller', participantId: participant.id,
      playerSlot, roster: this.#roster(room), gameState: room.state };
  }

  handle(socket, message) {
    const member = this.#members.get(socket);
    if (!member || !message || typeof message !== 'object') return { ok: false, status: 'rejected' };
    const room = this.#rooms.get(member.room);
    if (!room) return { ok: false, status: 'rejected' };
    if (member.role === 'tv') return this.#handleHost(room, socket, message);
    return this.#handleController(room, socket, member, message);
  }

  #handleHost(room, socket, message) {
    if (room.tv !== socket) return { ok: false, status: 'rejected' };
    if (message.type === 'state_sync') {
      if (!validState(message.state)) return { ok: false, status: 'rejected' };
      room.state = message.state;
      room.pendingRoll = null;
      for (const peer of room.controllers.keys()) this.#send(peer, { type: 'game_state', state: room.state });
      return { ok: true, status: 'synced' };
    }
    if (message.type === 'assign_player') {
      if (!PLAYER_PATTERN.test(message.playerId || '') || !Number.isInteger(message.playerSlot) ||
          message.playerSlot < 0 || message.playerSlot >= MAX_CONTROLLERS) return { ok: false, status: 'rejected' };
      const participant = room.participants.get(message.playerId);
      if (!participant || [...room.participants.values()].some((p) => p.id !== participant.id && p.playerSlot === message.playerSlot)) {
        return { ok: false, status: 'rejected' };
      }
      participant.playerSlot = message.playerSlot;
      this.#publishRoster(room);
      return { ok: true, status: 'assigned' };
    }
    return { ok: false, status: 'rejected' };
  }

  #handleController(room, socket, member, message) {
    const participant = room.participants.get(member.playerId);
    if (!participant || !participant.connected || participant.playerSlot === null ||
        message.type !== 'roll' || !EVENT_PATTERN.test(message.eventId || '') ||
        !Number.isInteger(message.pins) || message.pins < 0 || message.pins > 10) {
      return { ok: false, status: 'rejected', eventId: message.eventId };
    }
    if (room.seenEvents.has(message.eventId)) return { ok: true, status: 'duplicate', eventId: message.eventId };
    if (!room.tv || room.tv.readyState !== 1 || !room.state || room.state.complete ||
        room.pendingRoll || participant.playerSlot !== room.state.activePlayer ||
        message.pins > room.state.pins) {
      return { ok: false, status: 'rejected', eventId: message.eventId };
    }
    room.seenEvents.add(message.eventId);
    if (room.seenEvents.size > MAX_SEEN_EVENTS) room.seenEvents.delete(room.seenEvents.values().next().value);
    room.pendingRoll = message.eventId;
    this.#send(room.tv, { type: 'roll', pins: message.pins, eventId: message.eventId,
      playerId: participant.id, playerSlot: participant.playerSlot });
    return { ok: true, status: 'delivered', eventId: message.eventId };
  }

  leave(socket) {
    const member = this.#members.get(socket);
    if (!member) return;
    const room = this.#rooms.get(member.room);
    if (room) {
      if (member.role === 'tv' && room.tv === socket) { room.tv = null; room.pendingRoll = null; }
      if (member.role === 'controller') {
        room.controllers.delete(socket);
        const participant = room.participants.get(member.playerId);
        if (participant) participant.connected = false;
      }
      this.#publishRoster(room);
      if (!room.tv && room.controllers.size === 0) this.#rooms.delete(member.room);
    }
    this.#members.delete(socket);
  }

  get roomCount() { return this.#rooms.size; }
}
