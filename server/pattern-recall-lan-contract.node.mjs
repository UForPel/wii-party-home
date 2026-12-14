import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createPatternGame } from '../src/game/pattern-recall.ts';
import {
  createMultiGameCheckpointEnvelope,
  deriveActorFromMembership,
  isAllowedWebSocketOrigin,
  processPendingAction,
  replayCommittedSnapshot,
  stagePatternRecallAction,
  validateCheckpointEnvelope,
  verifyTvCredential,
  wrapLegacyBowlingCheckpointV1,
} from './pattern-recall-lan-contract.mjs';

function stable(value) {
  if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort()
    .map((key) => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  return JSON.stringify(value);
}
const legacyPayload = {
  schemaVersion: 1,
  savedAt: '2026-12-13T00:00:00.000Z',
  rooms: [{
    code: 'ROOM1',
    participants: [{ id: 'controller-1', name: 'P1', playerSlot: 0 }],
    state: { players: [], activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false },
    stateRevision: 4,
    lastActivityAt: 123456,
    // In schema v1, pendingRoll.eventId is also present in seenEvents.
    seenEvents: ['event-0001', 'event-0002'],
    pendingRoll: { eventId: 'event-0002', playerId: 'controller-1', playerSlot: 0, pins: 3 },
  }],
};
const legacy = {
  ...legacyPayload,
  checksum: createHash('sha256').update(stable(legacyPayload)).digest('hex'),
};
const pendingSnapshot = () => ({
  state: { count: 0 },
  revision: 0,
  pendingAction: { eventId: 'action-0001', fingerprint: 'fp-1', expectedRevision: 0, action: { increment: 1 } },
  pendingPersisted: false,
  processedEvents: [],
});
function adapter(log, crashAt = null) {
  let calls = 0;
  const crash = (name) => { calls += 1; log.push(name); if (crashAt === name) throw new Error('crash:' + name); };
  return {
    persist: async (snapshot) => { crash(snapshot.pendingAction ? 'persist-pending' : 'persist-committed'); },
    apply: (state, action) => { crash('apply'); return { count: state.count + action.increment }; },
    broadcast: async () => crash('broadcast'),
    ack: async () => crash('ack'),
  };
}

test('keeps bowling schema-v1 input byte-for-byte unchanged while validating the legacy shape', () => {
  const before = JSON.stringify(legacy);
  assert.equal(validateCheckpointEnvelope(legacy), true);
  const wrapped = wrapLegacyBowlingCheckpointV1(legacy);
  assert.equal(wrapped.schemaVersion, 2);
  assert.equal(wrapped.rooms[0].games[0].gameId, 'bowling');
  assert.equal(wrapped.rooms[0].games[0].revision, 4);
  assert.equal(wrapped.rooms[0].lastActivityAt, 123456);
  assert.deepEqual(wrapped.rooms[0].games[0].legacyEventIds, ['event-0001', 'event-0002']);
  assert.equal(wrapped.rooms[0].games[0].processedEvents.length, 0);
  assert.equal(wrapped.rooms[0].games[0].pendingAction.eventId, 'event-0002');
  assert.deepEqual(legacy.rooms[0].pendingRoll, { eventId: 'event-0002', playerId: 'controller-1', playerSlot: 0, pins: 3 });
  assert.equal(JSON.stringify(legacy), before);
});

test('accepts an explicit multi-game envelope and preserves opaque unknown-game payloads', () => {
  const envelope = createMultiGameCheckpointEnvelope({
    savedAt: '2026-12-13T00:00:00.000Z',
    migration: { fromSchemaVersion: 1, mode: 'copy-only', legacySnapshotDigest: 'a'.repeat(64) },
    rooms: [{ code: 'ROOM1', participants: [], games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: {}, revision: 4, pendingAction: null, processedEvents: [] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state: createPatternGame(['P1'], 42, 1), revision: 2, pendingAction: null, processedEvents: [] },
      { gameId: 'future-mini-game', gameSchemaVersion: 7, opaquePayload: { nested: [1, 'keep-me', { flag: true }], token: 'future-v7' } },
    ] }],
  });
  assert.equal(validateCheckpointEnvelope(envelope), true);
  assert.equal(validateCheckpointEnvelope({ ...envelope, rooms: [{ ...envelope.rooms[0], games: [...envelope.rooms[0].games, envelope.rooms[0].games[0]] }] }), false);
  assert.equal(validateCheckpointEnvelope({ ...envelope, rooms: [], checksum: '0'.repeat(64) }), false);
  assert.deepEqual(envelope.rooms[0].games.find((game) => game.gameId === 'future-mini-game').opaquePayload,
    { nested: [1, 'keep-me', { flag: true }], token: 'future-v7' });
});

test('rejects absent, null, malformed, and unlisted WebSocket Origins; exact allowlist only', () => {
  const allow = ['http://192.168.1.10:4173', 'https://party.example.test'];
  for (const origin of [undefined, null, 'null', 'not-a-url', 'http://192.168.1.10:4173.evil.test']) {
    assert.equal(isAllowedWebSocketOrigin(origin, allow), false);
  }
  assert.equal(isAllowedWebSocketOrigin('http://192.168.1.10:4173', allow), true);
  assert.equal(isAllowedWebSocketOrigin('https://party.example.test', allow), true);
  assert.equal(isAllowedWebSocketOrigin('https://party.example.test/path', allow), false);
});

test('requires a strong host credential and compares it without ordinary string equality', () => {
  const secret = 'host-session-token-'.padEnd(40, 'x');
  assert.equal(verifyTvCredential(secret, secret), true);
  assert.equal(verifyTvCredential(secret, secret + 'y'), false);
  assert.equal(verifyTvCredential('short', 'short'), false);
  assert.equal(verifyTvCredential(secret, undefined), false);
});

test('derives actor identity only from server-side socket membership', () => {
  const socket = {};
  const members = new Map([[socket, { role: 'controller', participantId: 'server-known-id', playerSlot: 2, roomCode: 'ROOM1' }]]);
  assert.deepEqual(deriveActorFromMembership(members, socket), {
    actorId: 'server-known-id', playerSlot: 2, roomCode: 'ROOM1',
  });
  assert.equal(deriveActorFromMembership(members, {}), null);
  assert.equal(deriveActorFromMembership(new Map([[socket, { role: 'tv', participantId: 'tv' }]]), socket), null);
  // Extra actorId values in a client request are never passed to this resolver.
});

test('rejects stale expected revisions without staging an action', () => {
  const snapshot = { state: createPatternGame(['P1'], 42, 1), revision: 4, pendingAction: null, processedEvents: [] };
  const result = stagePatternRecallAction(snapshot, {
    eventId: 'stale-action-01', actorId: 'controller-1', playerSlot: 0,
    expectedRevision: 3, action: { type: 'begin' },
  });
  assert.equal(result.status, 'rejected');
  assert.equal(result.reason, 'stale_revision');
  assert.equal(snapshot.pendingAction, null);
});

test('persists pending intent before apply, then committed state before broadcast and ack', async () => {
  const log = [];
  const result = await processPendingAction({ snapshot: pendingSnapshot(), adapter: adapter(log) });
  assert.deepEqual(log, ['persist-pending', 'apply', 'persist-committed', 'broadcast', 'ack']);
  assert.deepEqual(result.snapshot.state, { count: 1 });
  assert.equal(result.snapshot.revision, 1);
  assert.equal(result.snapshot.pendingAction, null);
});

test('crash before or after pending persistence leaves a recoverable outbox and no ack', async () => {
  for (const crashAt of ['persist-pending', 'apply']) {
    const log = [];
    let durable = null;
    let activeCrash = crashAt;
    const storageAdapter = {
      persist: async (snapshot) => {
        log.push(snapshot.pendingAction ? 'persist-pending' : 'persist-committed');
        if (activeCrash === 'persist-pending' && snapshot.pendingAction) throw new Error('crash:persist-pending');
        durable = JSON.parse(JSON.stringify(snapshot));
      },
      apply: (state, action) => {
        log.push('apply');
        if (activeCrash === 'apply') throw new Error('crash:apply');
        return { count: state.count + action.increment };
      },
      broadcast: async () => log.push('broadcast'),
      ack: async () => log.push('ack'),
    };
    await assert.rejects(
      processPendingAction({ snapshot: pendingSnapshot(), adapter: storageAdapter }),
      new RegExp('crash:' + crashAt),
    );
    assert.equal(log.includes('ack'), false);
    assert.equal(log.includes('broadcast'), false);
    if (crashAt === 'persist-pending') {
      assert.equal(durable, null);
    } else {
      assert.equal(durable.pendingAction.eventId, 'action-0001');
      assert.equal(durable.pendingPersisted, true);
      activeCrash = null;
      const recovered = await processPendingAction({ snapshot: durable, adapter: storageAdapter });
      assert.deepEqual(recovered.snapshot.state, { count: 1 });
      assert.equal(recovered.snapshot.revision, 1);
    }
  }
});

test('crash after committed persistence never repeats apply; reconnect replays broadcast and ack', async () => {
  const log = [];
  const snapshot = {
    state: { count: 1 }, revision: 1, pendingAction: null, pendingPersisted: false,
    processedEvents: [{ eventId: 'action-0001', fingerprint: 'fp-1', revision: 1 }],
  };
  const replayLog = [];
  const replayAdapter = {
    persist: async () => replayLog.push('persist'),
    apply: () => { replayLog.push('apply'); throw new Error('must-not-apply'); },
    broadcast: async () => replayLog.push('broadcast'),
    ack: async () => replayLog.push('ack'),
  };
  const replay = await replayCommittedSnapshot({ snapshot, adapter: replayAdapter, eventId: 'action-0001' });
  assert.deepEqual(replayLog, ['broadcast', 'ack']);
  assert.deepEqual(replay, { status: 'replayed', revision: 1 });
});

test('broadcast failure can be retried from committed checkpoint without duplicate state transition', async () => {
  const log = [];
  const snapshot = {
    state: { count: 1 }, revision: 1, pendingAction: null, pendingPersisted: false,
    processedEvents: [{ eventId: 'action-0001', fingerprint: 'fp-1', revision: 1 }],
  };
  const result = await replayCommittedSnapshot({ snapshot, adapter: adapter(log), eventId: 'action-0001' });
  assert.equal(result.status, 'replayed');
  assert.deepEqual(log, ['broadcast', 'ack']);
});

test('crash at committed persistence leaves no broadcast or ack; retry starts from durable pending snapshot', async () => {
  const log = [];
  await assert.rejects(
    processPendingAction({ snapshot: pendingSnapshot(), adapter: adapter(log, 'persist-committed') }),
    /crash:persist-committed/,
  );
  assert.deepEqual(log, ['persist-pending', 'apply', 'persist-committed']);
  assert.equal(log.includes('broadcast'), false);
  assert.equal(log.includes('ack'), false);
});

test('crash during broadcast or ack is recoverable from the committed ledger without reapplying', async () => {
  for (const crashAt of ['broadcast', 'ack']) {
    const log = [];
    await assert.rejects(
      replayCommittedSnapshot({
        snapshot: {
          state: { count: 1 }, revision: 1, pendingAction: null, pendingPersisted: false,
          processedEvents: [{ eventId: 'action-0001', fingerprint: 'fp-1', revision: 1 }],
        },
        adapter: adapter(log, crashAt),
        eventId: 'action-0001',
      }),
      new RegExp('crash:' + crashAt),
    );
    assert.equal(log.includes('apply'), false);
  }
});
