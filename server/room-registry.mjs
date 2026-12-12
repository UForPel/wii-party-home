const ROOM_PATTERN = /^[A-Z0-9]{4,8}$/;
const MAX_CONTROLLERS = 8;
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
      room = { tv: null, controllers: new Set() };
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
    if (!member || member.role !== 'controller' || !message || !ALLOWED_ROLLS.has(message.type)) return false;
    if (message.type === 'roll' && (!Number.isInteger(message.pins) || message.pins < 0 || message.pins > 10)) return false;
    const target = this.#rooms.get(member.room)?.tv;
    if (!target || target.readyState !== 1) return false;
    target.send(JSON.stringify(message));
    return true;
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
