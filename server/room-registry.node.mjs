import test from 'node:test';
import assert from 'node:assert/strict';
import { RoomRegistry } from './room-registry.mjs';

function peer() {
  return { readyState: 1, sent: [], send(value) { this.sent.push(JSON.parse(value)); } };
}

test('controller can join an existing room and relay valid rolls to the TV only', () => {
  const rooms = new RoomRegistry();
  const tv = peer();
  const phone = peer();
  assert.equal(rooms.join(tv, { type: 'join', room: 'AB12', role: 'tv' }).ok, true);
  assert.equal(rooms.join(phone, { type: 'join', room: 'AB12', role: 'controller' }).ok, true);
  assert.equal(rooms.relay(phone, { type: 'roll', pins: 6 }), true);
  assert.deepEqual(tv.sent, [{ type: 'roll', pins: 6 }]);
  assert.deepEqual(phone.sent, []);
});

test('rejects invalid rooms, duplicate TV hosts, and invalid roll payloads', () => {
  const rooms = new RoomRegistry();
  const tv = peer();
  const secondTv = peer();
  const phone = peer();
  assert.equal(rooms.join(tv, { type: 'join', room: 'bad!', role: 'tv' }).ok, false);
  assert.equal(rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv' }).ok, true);
  assert.equal(rooms.join(secondTv, { type: 'join', room: 'ROOM1', role: 'tv' }).reason, 'tv_already_present');
  assert.equal(rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller' }).ok, true);
  assert.equal(rooms.relay(phone, { type: 'roll', pins: 11 }), false);
  assert.equal(rooms.relay(phone, { type: 'unknown' }), false);
});

test('removes empty rooms when all peers disconnect', () => {
  const rooms = new RoomRegistry();
  const tv = peer();
  const phone = peer();
  rooms.join(tv, { type: 'join', room: 'ZX90', role: 'tv' });
  rooms.join(phone, { type: 'join', room: 'ZX90', role: 'controller' });
  rooms.leave(phone);
  assert.equal(rooms.roomCount, 1);
  rooms.leave(tv);
  assert.equal(rooms.roomCount, 0);
});

test('limits a room to eight controllers', () => {
  const rooms = new RoomRegistry();
  rooms.join(peer(), { type: 'join', room: 'FULL', role: 'tv' });
  const phones = Array.from({ length: 9 }, () => peer());
  for (const phone of phones.slice(0, 8)) assert.equal(rooms.join(phone, { type: 'join', room: 'FULL', role: 'controller' }).ok, true);
  assert.equal(rooms.join(phones[8], { type: 'join', room: 'FULL', role: 'controller' }).reason, 'room_full');
});
