import test from 'node:test';
import assert from 'node:assert/strict';
import { RoomRegistry } from './room-registry.mjs';

function peer() { return { readyState: 1, sent: [], send(value) { this.sent.push(JSON.parse(value)); } }; }
const state = { players: [{ id: '1', name: 'P1', rolls: [], score: 0 }, { id: '2', name: 'P2', rolls: [], score: 0 }],
  activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
function setup() {
  const rooms = new RoomRegistry(), tv = peer(), phone = peer();
  const tvJoin = rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv' });
  rooms.handle(tv, { type: 'state_sync', state });
  const phoneJoin = rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'Phone 1' });
  return { rooms, tv, phone, tvJoin, phoneJoin };
}

test('joins a stable controller identity and assigns a player slot', () => {
  const { phoneJoin } = setup();
  assert.equal(phoneJoin.ok, true);
  assert.equal(phoneJoin.participantId, 'phone-identity-1');
  assert.equal(phoneJoin.playerSlot, 0);
});
test('preserves participant identity and slot after disconnect/reconnect', () => {
  const { rooms, phone, phoneJoin } = setup();
  rooms.leave(phone);
  const replacement = peer();
  const joined = rooms.join(replacement, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'Phone 1' });
  assert.equal(joined.playerSlot, phoneJoin.playerSlot);
  assert.equal(joined.roster[0].connected, true);
});
test('rejects a second live socket claiming the same participant identity', () => {
  const { rooms } = setup();
  assert.equal(rooms.join(peer(), { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1' }).reason, 'participant_already_connected');
});
test('shows connection state in roster after a controller leaves', () => {
  const { rooms, tv, phone } = setup();
  rooms.leave(phone);
  assert.equal(tv.sent.at(-1).type, 'roster');
  assert.equal(tv.sent.at(-1).roster[0].connected, false);
});
test('only the assigned active player may roll and pins cannot exceed the remaining rack', () => {
  const { rooms, tv, phone } = setup();
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 11, eventId: 'phoneabcd-1' }).status, 'rejected');
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 4, eventId: 'phoneabcd-1' }).status, 'delivered');
  assert.equal(tv.sent.at(-1).playerSlot, 0);
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 4, eventId: 'phoneabcd-2' }).status, 'rejected');
});
test('deduplicates events and rejects overlapping rolls until host state sync', () => {
  const { rooms, phone } = setup();
  const event = { type: 'roll', pins: 4, eventId: 'phoneabcd-1' };
  assert.equal(rooms.handle(phone, event).status, 'delivered');
  assert.equal(rooms.handle(phone, event).status, 'duplicate');
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 3, eventId: 'phoneabcd-2' }).status, 'rejected');
  rooms.handle(peer(), { type: 'state_sync', state }); // non-member cannot update state
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 3, eventId: 'phoneabcd-3' }).status, 'rejected');
});
test('host can assign an unoccupied player slot and sync game state to controllers', () => {
  const { rooms, tv, phone } = setup();
  assert.deepEqual(rooms.handle(tv, { type: 'assign_player', playerId: 'phone-identity-1', playerSlot: 1 }), { ok: true, status: 'assigned' });
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: { ...state, activePlayer: 1 } }).status, 'synced');
  assert.equal(phone.sent.at(-1).type, 'game_state');
  assert.equal(phone.sent.at(-1).state.activePlayer, 1);
});
test('rejects reset, malformed state, invalid IDs and invalid room joins', () => {
  const rooms = new RoomRegistry(), tv = peer();
  assert.equal(rooms.join(tv, { type: 'join', room: 'bad!', role: 'tv' }).ok, false);
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv' });
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: { ...state, activePlayer: 9 } }).status, 'rejected');
  const phone = peer();
  assert.equal(rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'x' }).reason, 'invalid_player_id');
  const valid = peer();
  rooms.join(valid, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-2' });
  assert.equal(rooms.handle(valid, { type: 'reset', eventId: 'phoneabcd-4' }).status, 'rejected');
});
test('enforces eight-controller capacity and removes fully empty rooms', () => {
  const rooms = new RoomRegistry(), tv = peer();
  rooms.join(tv, { type: 'join', room: 'FULL', role: 'tv' });
  const phones = Array.from({ length: 9 }, (_, i) => peer());
  for (let i = 0; i < 8; i += 1) assert.equal(rooms.join(phones[i], { type: 'join', room: 'FULL', role: 'controller', playerId: 'player-id-' + i }).ok, true);
  assert.equal(rooms.join(phones[8], { type: 'join', room: 'FULL', role: 'controller', playerId: 'player-id-9' }).reason, 'room_full');
  rooms.leave(tv);
  for (const phone of phones.slice(0, 8)) rooms.leave(phone);
  assert.equal(rooms.roomCount, 0);
});
