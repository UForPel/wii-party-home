import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import { WebSocket } from 'ws';
import { attachLanWebSocketHost } from './lan-websocket.mjs';
import { RoomRegistry } from './room-registry.mjs';

const ORIGIN = 'http://localhost:4173';
const ALLOW = [ORIGIN];
function listen(server) {
  server.listen(0, '127.0.0.1');
  return once(server, 'listening').then(() => server.address().port);
}
function connect(port, origin = ORIGIN) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { headers: origin === null ? {} : { Origin: origin } });
    socket.once('open', () => resolve(socket));
    socket.once('error', reject);
  });
}
const inboxes = new WeakMap();
function inbox(socket) {
  let entry = inboxes.get(socket);
  if (entry) return entry;
  entry = { messages: [], waiters: [], closed: null };
  inboxes.set(socket, entry);
  socket.on('message', (data) => {
    const message = JSON.parse(data.toString());
    const waiter = entry.waiters.shift();
    if (waiter) { clearTimeout(waiter.timer); waiter.resolve(message); }
    else entry.messages.push(message);
  });
  socket.on('close', (code, reason) => {
    entry.closed = new Error(`socket closed ${code}: ${reason.toString()}`);
    for (const waiter of entry.waiters.splice(0)) { clearTimeout(waiter.timer); waiter.reject(entry.closed); }
  });
  return entry;
}
function receive(socket) {
  const entry = inbox(socket);
  if (entry.messages.length) return Promise.resolve(entry.messages.shift());
  if (entry.closed) return Promise.reject(entry.closed);
  return new Promise((resolve, reject) => {
    const waiter = { resolve, reject, timer: null };
    waiter.timer = setTimeout(() => {
      const index = entry.waiters.indexOf(waiter);
      if (index >= 0) entry.waiters.splice(index, 1);
      reject(new Error('message timeout'));
    }, 1500);
    entry.waiters.push(waiter);
  });
}
async function receiveType(socket, type) {
  for (let i = 0; i < 12; i += 1) {
    let message;
    try { message = await receive(socket); }
    catch { throw new Error('timed out waiting for WebSocket message type ' + type); }
    if (message.type === type) return message;
  }
  throw new Error('expected message type ' + type);
}
const send = (socket, value) => socket.send(JSON.stringify(value));
const HOST = 'test-tv-credential-'.padEnd(48, 'x');
const state = { players: [{ id: 'p1', name: 'P1', rolls: [], score: 0 }], activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };

test('real HTTP upgrade rejects absent and unlisted Origin before WebSocket acceptance', async () => {
  const server = http.createServer();
  const rooms = new RoomRegistry({ hostCredential: HOST });
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: ALLOW });
  const port = await listen(server);
  try {
    await assert.rejects(connect(port, 'https://evil.example.test'));
    await assert.rejects(connect(port, null));
    assert.equal(rooms.roomCount, 0);
  } finally { host.close(); server.close(); }
});

test('real WebSocket host requires TV credential and enforces one TV owner per room', async () => {
  const server = http.createServer();
  const rooms = new RoomRegistry({ hostCredential: HOST });
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: ALLOW });
  const port = await listen(server);
  try {
    const rejected = await connect(port);
    send(rejected, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: 'wrong'.padEnd(48, 'x') });
    const close = once(rejected, 'close');
    const [code] = await close;
    assert.equal(code, 1008);
    const tv = await connect(port);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    assert.equal((await receiveType(tv, 'joined')).type, 'joined');
    const duplicate = await connect(port);
    send(duplicate, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    const duplicateClose = once(duplicate, 'close');
    const [duplicateCode] = await duplicateClose;
    assert.equal(duplicateCode, 1008);
    const otherRoomTv = await connect(port);
    send(otherRoomTv, { type: 'join', room: 'ROOM2', role: 'tv', hostCredential: HOST });
    const [otherRoomCode, otherRoomReason] = await once(otherRoomTv, 'close');
    assert.equal(otherRoomCode, 1008);
    assert.equal(otherRoomReason.toString(), 'tv_credential_room_mismatch');
    tv.close();
    duplicate.close();
  } finally { host.close(); server.close(); }
});

test('real WebSocket host derives actor identity and slot from membership, rejecting client overrides', async () => {
  const server = http.createServer();
  const rooms = new RoomRegistry({ hostCredential: HOST });
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: ALLOW });
  const port = await listen(server);
  try {
    const tv = await connect(port);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    await receiveType(tv, 'joined');
    send(tv, { type: 'state_sync', state, revision: 1 });
    await receiveType(tv, 'host_ack');
    const phone = await connect(port);
    send(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    await receiveType(phone, 'joined');
    await receiveType(tv, 'roster');
    send(phone, { type: 'roll', eventId: 'phoneabcd-1', pins: 3, actorId: 'forged', playerSlot: 7, room: 'EVIL1' });
    const ack = await receiveType(phone, 'ack');
    assert.equal(ack.status, 'rejected');
    send(phone, { type: 'roll', eventId: 'phoneabcd-2', pins: 3, actorId: 'forged' });
    assert.equal((await receiveType(phone, 'ack')).status, 'rejected');
    send(phone, { type: 'roll', eventId: 'phoneabcd-3', pins: 3 });
    const forwarded = await receiveType(tv, 'roll');
    assert.equal((await receiveType(phone, 'ack')).status, 'delivered');
    assert.deepEqual({ actorId: forwarded.actorId, playerSlot: forwarded.playerSlot, roomCode: forwarded.roomCode },
      { actorId: 'phone-identity-1', playerSlot: 0, roomCode: 'ROOM1' });
    assert.equal(Number.isInteger(forwarded.sessionGeneration), true);
    send(phone, { type: 'pattern_recall_action', eventId: 'pattern-0001', action: { type: 'begin' } });
    assert.deepEqual(await receiveType(phone, 'pattern_recall_ack'), { type: 'pattern_recall_ack', status: 'rejected', reason: 'pattern_recall_lan_disabled' });
    phone.close(); tv.close();
  } finally { host.close(); server.close(); }
});

test('real WebSocket host supports controller reconnect with a new server generation', async () => {
  const server = http.createServer();
  const rooms = new RoomRegistry({ hostCredential: HOST });
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: ALLOW });
  const port = await listen(server);
  try {
    const tv = await connect(port);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    await receiveType(tv, 'joined');
    send(tv, { type: 'state_sync', state, revision: 1 });
    await receiveType(tv, 'host_ack');
    const phone = await connect(port);
    send(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    await receiveType(phone, 'joined');
    await receiveType(tv, 'roster');
    send(phone, { type: 'roll', eventId: 'phoneabcd-11', pins: 3 });
    const firstRoll = await receiveType(tv, 'roll');
    assert.equal(firstRoll.sessionGeneration, 1);
    assert.equal((await receiveType(phone, 'ack')).status, 'delivered');
    send(tv, { type: 'state_sync', state: { ...state, ball: 2, pins: 7 }, revision: 2, appliedEventId: 'phoneabcd-11' });
    await receiveType(tv, 'host_ack');
    phone.close();
    await once(phone, 'close');
    const replacement = await connect(port);
    send(replacement, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    const joined = await receiveType(replacement, 'joined');
    assert.equal(joined.playerSlot, 0);
    await receiveType(tv, 'roster');
    send(replacement, { type: 'roll', eventId: 'phoneabcd-12', pins: 3 });
    const secondRoll = await receiveType(tv, 'roll');
    assert.equal(secondRoll.sessionGeneration, 2);
    assert.equal(secondRoll.actorId, 'phone-identity-1');
    assert.equal((await receiveType(replacement, 'ack')).status, 'delivered');
    replacement.close(); tv.close();
  } finally { host.close(); server.close(); }
});

test('expired TV bootstrap credential is rejected by the actual registry authority', async () => {
  const server = http.createServer();
  const rooms = new RoomRegistry({ hostCredential: HOST, hostCredentialExpiresAt: Date.now() - 1 });
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: ALLOW });
  const port = await listen(server);
  try {
    const tv = await connect(port);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    const [code] = await once(tv, 'close');
    assert.equal(code, 1008);
    assert.equal(rooms.roomCount, 0);
  } finally { host.close(); server.close(); }
});

test('real WebSocket host invalidates a stale invite after explicit room close', async () => {
  const server = http.createServer();
  const rooms = new RoomRegistry({ hostCredential: HOST });
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: ALLOW });
  const port = await listen(server);
  try {
    const tv = await connect(port);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    await receiveType(tv, 'joined');
    const phone = await connect(port);
    send(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    await receiveType(phone, 'joined');
    await receiveType(tv, 'roster');
    send(tv, { type: 'close_room' });
    const closedAck = await receiveType(tv, 'host_ack');
    assert.equal(closedAck.status, 'closed');
    assert.equal((await receiveType(phone, 'room_closed')).type, 'room_closed');
    const staleInvite = await connect(port);
    send(staleInvite, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-2', playerName: 'P2' });
    const [code, reason] = await once(staleInvite, 'close');
    assert.equal(code, 1008);
    assert.equal(reason.toString(), 'room_not_found');
    tv.close();
  } finally { host.close(); server.close(); }
});


test('restored host rooms report recovery state to controllers after a host restart', async () => {
  const snapshot = {
    schemaVersion: 1,
    rooms: [{
      code: 'ROOM1',
      participants: [{ id: 'phone-identity-1', name: 'P1', playerSlot: 0 }],
      state: { ...state, ball: 2, pins: 7 },
      stateRevision: 4,
      seenEvents: ['phoneabcd-11'],
      pendingRoll: null,
      lastActivityAt: Date.now(),
    }],
  };
  const rooms = new RoomRegistry({ hostCredential: HOST });
  rooms.restore(snapshot);
  rooms.setRecoveryStatus('restored');
  const server = http.createServer();
  const host = attachLanWebSocketHost(server, rooms, { allowedOrigins: ALLOW });
  const port = await listen(server);
  try {
    const tv = await connect(port);
    send(tv, { type: 'join', room: 'ROOM1', role: 'tv', hostCredential: HOST });
    const tvJoined = await receiveType(tv, 'joined');
    assert.equal(tvJoined.recoveryStatus, 'restored');
    assert.equal(tvJoined.stateRevision, 4);
    assert.deepEqual(tvJoined.gameState, { ...state, ball: 2, pins: 7 });
    const phone = await connect(port);
    send(phone, { type: 'join', room: 'ROOM1', role: 'controller', playerId: 'phone-identity-1', playerName: 'P1' });
    const phoneJoined = await receiveType(phone, 'joined');
    assert.equal(phoneJoined.recoveryStatus, 'restored');
    assert.equal(phoneJoined.playerSlot, 0);
    assert.equal(phoneJoined.stateRevision, 4);
    assert.equal(Object.hasOwn(phoneJoined, 'hostCredential'), false);
    assert.equal(Object.hasOwn(phoneJoined, 'seenEvents'), false);
    phone.close(); tv.close();
  } finally { host.close(); server.close(); }
});
