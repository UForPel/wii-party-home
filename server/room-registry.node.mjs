import test from 'node:test';
import assert from 'node:assert/strict';
import { RoomRegistry, validateRegistrySnapshot } from './room-registry.mjs';

function peer() { return { readyState: 1, sent: [], send(value) { this.sent.push(JSON.parse(value)); }, close(code, reason) { this.readyState = 3; this.closed = { code, reason }; } }; }
const HOST_CREDENTIAL = 'unit-test-tv-host-credential-'.padEnd(48, 'x');
function newRegistry(options = {}) { return new RoomRegistry({ hostCredential: HOST_CREDENTIAL, ...options }); }
const state = { players: [{ id: '1', name: 'P1', rolls: [], score: 0 }, { id: '2', name: 'P2', rolls: [], score: 0 }],
  activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
function setup(options = {}) {
  const rooms = newRegistry(options), tv = peer(), phone = peer();
  const tvJoin = rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  const initialSync = rooms.handle(tv, { type: 'state_sync', state, revision: 1 });
  const phoneJoin = rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'Phone 1' });
  return { rooms, tv, phone, tvJoin, phoneJoin, initialSync };
}

test('joins a stable controller identity and assigns a player slot', () => {
  const { phoneJoin, initialSync } = setup();
  assert.equal(initialSync.status, 'synced');
  assert.equal(phoneJoin.ok, true);
  assert.equal(phoneJoin.participantId, 'phone-identity-1');
  assert.equal(phoneJoin.playerSlot, 0);
  assert.equal(phoneJoin.stateRevision, 1);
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

test('deduplicates events and rejects overlapping rolls until matching host state sync', () => {
  const { rooms, phone, tv } = setup();
  const event = { type: 'roll', pins: 4, eventId: 'phoneabcd-1' };
  assert.equal(rooms.handle(phone, event).status, 'delivered');
  assert.equal(rooms.handle(phone, event).status, 'duplicate');
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 3, eventId: 'phoneabcd-2' }).status, 'rejected');
  assert.equal(rooms.handle(peer(), { type: 'state_sync', state, revision: 2 }).status, 'rejected');
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 3, eventId: 'phoneabcd-3' }).status, 'rejected');
  const nextState = { ...state, activePlayer: 1, ball: 2 };
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: nextState, revision: 2, appliedEventId: event.eventId }).status, 'synced');
  assert.equal(tv.sent.filter((m) => m.type === 'roll').length, 1);
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: nextState, revision: 2 }).status, 'rejected');
});

test('host can assign an unoccupied player slot and sync game state to controllers', () => {
  const { rooms, tv, phone } = setup();
  assert.deepEqual(rooms.handle(tv, { type: 'assign_player', playerId: 'phone-identity-1', playerSlot: 1 }), { ok: true, status: 'assigned' });
  const nextState = { ...state, activePlayer: 1 };
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: nextState, revision: 2 }).status, 'synced');
  assert.equal(phone.sent.at(-1).type, 'game_state');
  assert.equal(phone.sent.at(-1).state.activePlayer, 1);
  assert.equal(phone.sent.at(-1).revision, 2);
});

test('rejects reset, malformed state, invalid IDs and invalid room joins', () => {
  const rooms = newRegistry(), tv = peer();
  assert.equal(rooms.join(tv, { type: 'join', room: 'bad!', role: 'tv', hostCredential: HOST_CREDENTIAL }).ok, false);
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: { ...state, activePlayer: 9 }, revision: 1 }).status, 'rejected');
  const phone = peer();
  assert.equal(rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'x' }).reason, 'invalid_player_id');
  const valid = peer();
  rooms.join(valid, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-2' });
  assert.equal(rooms.handle(valid, { type: 'reset', eventId: 'phoneabcd-4' }).status, 'rejected');
});

test('enforces eight-controller capacity and removes a room only on explicit host close', () => {
  const rooms = newRegistry(), tv = peer();
  rooms.join(tv, { type: 'join', room: 'FULL', role: 'tv', hostCredential: HOST_CREDENTIAL });
  const phones = Array.from({ length: 9 }, () => peer());
  for (let i = 0; i < 8; i += 1) assert.equal(rooms.join(phones[i], { type: 'join', room: 'FULL', role: 'controller', playerId: 'player-id-' + i }).ok, true);
  assert.equal(rooms.join(phones[8], { type: 'join', room: 'FULL', role: 'controller', playerId: 'player-id-9' }).reason, 'room_full');
  rooms.leave(tv);
  assert.equal(rooms.roomCount, 1);
  assert.equal(rooms.handle(tv, { type: 'close_room' }).status, 'rejected');
  const newTv = peer();
  rooms.join(newTv, { type: 'join', room: 'FULL', role: 'tv', hostCredential: HOST_CREDENTIAL });
  assert.equal(rooms.handle(newTv, { type: 'close_room' }).status, 'closed');
  assert.equal(phones[0].closed.code, 1008);
  assert.equal(rooms.roomCount, 0);
});

test('restores participants, player slots, game revision, dedup IDs and a pending roll after process restart', () => {
  const { rooms, phone } = setup();
  const roll = { type: 'roll', pins: 4, eventId: 'phoneabcd-1' };
  assert.equal(rooms.handle(phone, roll).status, 'delivered');
  const snapshot = rooms.exportSnapshot();
  const restarted = newRegistry();
  restarted.restore(snapshot);
  restarted.setRecoveryStatus('restored');
  const tv = peer();
  const tvJoin = restarted.join(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  assert.equal(tvJoin.recoveryStatus, 'restored');
  assert.equal(tvJoin.stateRevision, 1);
  assert.equal(tvJoin.pendingRoll.eventId, roll.eventId);
  assert.equal(tvJoin.roster[0].connected, false);
  const phoneAfterRestart = peer();
  const phoneJoin = restarted.join(phoneAfterRestart, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1' });
  assert.equal(phoneJoin.playerSlot, 0);
  assert.equal(restarted.handle(phoneAfterRestart, roll).status, 'duplicate');
  const nextState = { ...state, activePlayer: 1, ball: 2 };
  assert.equal(restarted.handle(tv, { type: 'state_sync', state: nextState, revision: 2, appliedEventId: roll.eventId }).status, 'synced');
  assert.equal(restarted.exportSnapshot().rooms[0].pendingRoll, null);
  assert.equal(restarted.exportSnapshot().rooms[0].stateRevision, 2);
});

test('persists the pending roll before forwarding it to the TV', () => {
  const tv = peer(), saved = [];
  const rooms = newRegistry({ persist: (snapshot) => {
    saved.push(snapshot);
    const room = snapshot.rooms.find((entry) => entry.code === 'ROOM1');
    if (room?.pendingRoll) assert.equal(tv.sent.some((message) => message.type === 'roll'), false);
  } });
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  rooms.handle(tv, { type: 'state_sync', state, revision: 1 });
  const phone = peer();
  rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1' });
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 3, eventId: 'phoneabcd-9' }).status, 'delivered');
  assert.ok(saved.some((snapshot) => snapshot.rooms[0].pendingRoll?.eventId === 'phoneabcd-9'));
  assert.equal(tv.sent.at(-1).type, 'roll');
});

test('checkpoint write failure rejects a roll without forwarding or retaining its event ID', () => {
  let fail = false;
  const rooms = newRegistry({ persist: () => { if (fail) throw new Error('disk full'); } });
  const tv = peer(), phone = peer();
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  rooms.handle(tv, { type: 'state_sync', state, revision: 1 });
  rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1' });
  const before = tv.sent.length;
  fail = true;
  assert.equal(rooms.handle(phone, { type: 'roll', pins: 2, eventId: 'phoneabcd-8' }).status, 'rejected');
  assert.equal(tv.sent.length, before);
  assert.equal(rooms.exportSnapshot().rooms[0].pendingRoll, null);
  assert.equal(rooms.exportSnapshot().rooms[0].seenEvents.includes('phoneabcd-8'), false);
});

test('after a rejected checkpoint is quarantined, only the first room shows the recovery warning', () => {
  const rooms = newRegistry({ persist: () => {} });
  rooms.setRecoveryStatus('rejected');
  const tv = peer();
  const first = rooms.join(tv, { type: 'join', room: 'FIRST', role: 'tv', hostCredential: HOST_CREDENTIAL });
  assert.equal(first.recoveryStatus, 'rejected');
  assert.equal(rooms.handle(tv, { type: 'state_sync', state, revision: 1 }).status, 'synced');
  rooms.handle(tv, { type: 'close_room' });
  const nextTv = peer();
  const next = rooms.join(nextTv, { type: 'join', room: 'NEXT', role: 'tv', hostCredential: HOST_CREDENTIAL });
  assert.equal(next.recoveryStatus, 'missing');
});

test('rejects participant ID and player-slot collisions in imported snapshots', () => {
  const { rooms } = setup();
  const snapshot = rooms.exportSnapshot();
  snapshot.rooms[0].participants.push({ id: 'phone-identity-2', name: 'Phone 2', playerSlot: 0 });
  assert.equal(validateRegistrySnapshot(snapshot), false);
});

test('rejects assignment to an already occupied player slot without changing either participant', () => {
  const { rooms, tv } = setup();
  const second = peer();
  assert.equal(rooms.join(second, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-2', playerName: 'Phone 2' }).playerSlot, 1);
  const result = rooms.handle(tv, { type: 'assign_player', playerId: 'phone-identity-2', playerSlot: 0 });
  assert.equal(result.status, 'rejected');
  const roster = tv.sent.filter((m) => m.type === 'roster').at(-1).roster;
  assert.deepEqual(roster.map((p) => p.playerSlot).sort(), [0, 1]);
});

test('prunes only disconnected rooms older than the configured age and persists the result', () => {
  const saved = [];
  const rooms = newRegistry({ persist: (snapshot) => saved.push(snapshot) });
  const oldTv = peer();
  rooms.join(oldTv, { type: 'join', room: 'OLD1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  rooms.leave(oldTv);
  const snapshot = rooms.exportSnapshot();
  snapshot.rooms[0].lastActivityAt = 1000;
  const restored = newRegistry({ persist: (next) => saved.push(next) });
  restored.restore(snapshot);
  const liveTv = peer();
  restored.join(liveTv, { type: 'join', room: 'LIVE', role: 'tv', hostCredential: HOST_CREDENTIAL });
  assert.equal(restored.pruneStaleRooms({ now: 1000 + 31 * 24 * 60 * 60 * 1000, maxAgeMs: 30 * 24 * 60 * 60 * 1000 }), 1);
  assert.equal(restored.roomCount, 1);
  assert.equal(saved.at(-1).rooms.length, 1);
});

test('retains stale rooms with an unacknowledged pending roll', () => {
  const { rooms, phone } = setup();
  rooms.handle(phone, { type: 'roll', pins: 2, eventId: 'phoneabcd-77' });
  const snapshot = rooms.exportSnapshot();
  snapshot.rooms[0].lastActivityAt = 1;
  const restored = newRegistry();
  restored.restore(snapshot);
  assert.equal(restored.pruneStaleRooms({ now: 99_999_999, maxAgeMs: 1 }), 0);
});


test('accepts only one of two racing rolls and rejects stale state-sync revisions', () => {
  const { rooms, phone, tv } = setup();
  const first = rooms.handle(phone, { type: 'roll', pins: 2, eventId: 'phoneabcd-81' });
  const competing = rooms.handle(phone, { type: 'roll', pins: 3, eventId: 'phoneabcd-82' });
  const duplicate = rooms.handle(phone, { type: 'roll', pins: 2, eventId: 'phoneabcd-81' });
  assert.equal(first.status, 'delivered');
  assert.equal(competing.status, 'rejected');
  assert.equal(duplicate.status, 'duplicate');
  assert.equal(tv.sent.filter((m) => m.type === 'roll').length, 1);
  const next = { ...state, activePlayer: 1, ball: 2 };
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: next, revision: 2, appliedEventId: 'phoneabcd-81' }).status, 'synced');
  assert.equal(rooms.handle(tv, { type: 'state_sync', state, revision: 2 }).status, 'rejected');
  assert.equal(rooms.handle(tv, { type: 'state_sync', state: next, revision: 4 }).status, 'rejected');
});


test('committed bowling state is durably persisted before controller broadcast', () => {
  const tv = peer(), phone = peer();
  let rooms;
  rooms = newRegistry({ persist: (snapshot) => {
    const room = snapshot.rooms.find((entry) => entry.code === 'ROOM1');
    if (room?.stateRevision === 2) {
      assert.equal(phone.sent.some((message) => message.type === 'game_state' && message.revision === 2), false);
    }
  } });
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  rooms.handle(tv, { type: 'state_sync', state, revision: 1 });
  rooms.join(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
  rooms.handle(phone, { type: 'roll', pins: 4, eventId: 'phoneabcd-91' });
  const nextState = { ...state, activePlayer: 0, ball: 2, pins: 6 };
  const committed = rooms.handle(tv, { type: 'state_sync', state: nextState, revision: 2, appliedEventId: 'phoneabcd-91' });
  assert.equal(committed.status, 'synced');
  assert.equal(phone.sent.at(-1).type, 'game_state');
  assert.equal(phone.sent.at(-1).revision, 2);
});


test('stale controller close after reconnect cannot disconnect the new session generation', () => {
  const rooms = newRegistry(), tv = peer(), oldPhone = peer(), newPhone = peer();
  rooms.join(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST_CREDENTIAL });
  rooms.join(oldPhone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1' });
  assert.equal(rooms.getActor(oldPhone).sessionGeneration, 1);
  rooms.leave(oldPhone);
  rooms.join(newPhone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1' });
  assert.equal(rooms.getActor(newPhone).sessionGeneration, 2);
  rooms.leave(oldPhone);
  assert.equal(rooms.getActor(newPhone).sessionGeneration, 2);
});

test('rejects a stale controller invite after the TV explicitly closes the room', () => {
  const { rooms, tv } = setup();
  assert.equal(rooms.handle(tv, { type: 'close_room' }).status, 'closed');
  assert.equal(rooms.roomCount, 0);
  const stalePhone = peer();
  assert.deepEqual(rooms.join(stalePhone, {
    type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1',
  }), { ok: false, reason: 'room_not_found' });
  assert.equal(rooms.roomCount, 0);
});
