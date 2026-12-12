const ROOM_PATTERN = /^[A-Z0-9]{4,8}$/;
const EVENT_PATTERN = /^[a-z0-9_-]{8,64}$/i;
const MAX_CONTROLLERS = 8;
const MAX_SEEN_EVENTS = 512;
const ALLOWED_ROLLS = new Set(['roll', 'reset']);

export class RoomRegistry {
  #rooms = new Map();
  #members = new Map();

  join(socket, request) {
    if (!request || request.type !== 'join' || !ROOM_PATTERN.test(request.room || '') ||
        !['tv', 'controller'].includes(request.role) || this.#members.has(socket)) {
      return { ok: false, reason: 'invalid_join' };
    }
    let room = this.#rooms.get(request.room);
    if (!room) {
      room = { tv: null, controllers: new Set(), seenEvents: new Set() };
      this.#rooms.set(request.room, room);
    }
    if (request.role === 'tv') {
      if (room.tv) return { ok: false, reason: 'tv_already_present' };
      room.tv = socket;
    } else {
      if (room.controllers.size >= MAX_CONTROLLERS) return { ok: false, reason: 'room_full' };
      room.controllers.add(socket);
    }
    this.#members.set(socket, { room: request.room, role: request.role });
    return { ok: true, room: request.room, role: request.role, peers: room.controllers.size + (room.tv ? 1 : 0) - 1 };
  }

  relay(socket, message) {
    const member = this.#members.get(socket);
    if (!member || member.role !== 'controller' || !message || !ALLOWED_ROLLS.has(message.type) ||
        !EVENT_PATTERN.test(message.eventId || '') ||
        (message.type === 'roll' && (!Number.isInteger(message.pins) || message.pins < 0 || message.pins > 10))) {
      return { ok: false, status: 'rejected' };
    }
    const room = this.#rooms.get(member.room);
    const target = room?.tv;
    if (!target || target.readyState !== 1) return { ok: false, status: 'rejected' };
    if (room.seenEvents.has(message.eventId)) return { ok: true, status: 'duplicate' };
    room.seenEvents.add(message.eventId);
    if (room.seenEvents.size > MAX_SEEN_EVENTS) room.seenEvents.delete(room.seenEvents.values().next().value);
    target.send(JSON.stringify(message));
    return { ok: true, status: 'delivered' };
  }

  leave(socket) {
    const member = this.#members.get(socket);
    if (!member) return;
    const room = this.#rooms.get(member.room);
    if (room) {
      if (member.role === 'tv' && room.tv === socket) room.tv = null;
      if (member.role === 'controller') room.controllers.delete(socket);
      if (!room.tv && room.controllers.size === 0) this.#rooms.delete(member.room);
    }
    this.#members.delete(socket);
  }

  get roomCount() { return this.#rooms.size; }
}
