import test from 'node:test';
import assert from 'node:assert/strict';
import { RoomRegistry } from './room-registry.mjs';

function peer() {
  return { readyState: 1, sent: [], send(value) { this.sent.push(JSON.parse(value)); } };
}

test('controller joins an existing room and relays a uniquely identified roll to the TV', () => {
  const rooms = new RoomRegistry();
  const tv = peer(), phone = peer();
  assert.equal(rooms.join(tv, { type: 'join', room: 'AB12', role: 'tv' }).ok, true);
  assert.equal(rooms.join(phone, { type: 'join', room: 'AB12', role: 'controller' }).ok, true);
  const payload = { type: 'roll', pins: 6, eventId: 'phoneabcd-1' };
  assert.deepEqual(rooms.relay(phone, payload), { ok: true, status: 'delivered' });
  assert.deepEqual(tv.sent, [payload]);
});

test('duplicate event IDs are acknowledged but never forwarded twice', () => {
  const rooms = new RoomRegistry();
  const tv = peer(), phone = peer();
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv' });
  rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller' });
  const payload = { type: 'roll', pins: 5, eventId: 'phoneabcd-2' };
  assert.equal(rooms.relay(phone, payload).status, 'delivered');
  assert.equal(rooms.relay(phone, payload).status, 'duplicate');
  assert.equal(tv.sent.length, 1);
});

test('rejects invalid rooms, duplicate TV hosts, invalid event IDs and invalid rolls', () => {
  const rooms = new RoomRegistry();
  const tv = peer(), secondTv = peer(), phone = peer();
  assert.equal(rooms.join(tv, { type: 'join', room: 'bad!', role: 'tv' }).ok, false);
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv' });
  assert.equal(rooms.join(secondTv, { type: 'join', room: 'ROOM1', role: 'tv' }).reason, 'tv_already_present');
  rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller' });
  assert.equal(rooms.relay(phone, { type: 'roll', pins: 11, eventId: 'phoneabcd-3' }).status, 'rejected');
  assert.equal(rooms.relay(phone, { type: 'roll', pins: 2, eventId: 'x' }).status, 'rejected');
  assert.equal(rooms.relay(phone, { type: 'unknown', eventId: 'phoneabcd-4' }).status, 'rejected');
});

test('removes empty rooms when all peers disconnect', () => {
  const rooms = new RoomRegistry(), tv = peer(), phone = peer();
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
