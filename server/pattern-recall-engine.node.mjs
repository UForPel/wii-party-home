import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advancePatternRound, beginPatternRecall, createPatternGame, isPatternGameState, selectPatternTile,
} from '../src/game/pattern-recall.ts';
import { isPatternRecallAction, reducePatternRecallAction } from './pattern-recall-engine.mjs';
import { createMultiGameCheckpointEnvelope, stagePatternRecallAction, validateCheckpointEnvelope } from './pattern-recall-lan-contract.mjs';

test('LAN adapter is exactly the shipped Pattern Recall engine reducer for each supported action', () => {
  const initial = createPatternGame(['P1'], 42, 1);
  assert.deepEqual(reducePatternRecallAction(initial, { type: 'begin' }, { playerSlot: 0 }), beginPatternRecall(initial));
  const input = beginPatternRecall(initial);
  assert.deepEqual(reducePatternRecallAction(input, { type: 'choose', tile: input.sequence[0] }, { playerSlot: 0 }),
    selectPatternTile(input, input.sequence[0]));
  const completed = input.sequence.reduce((state, tile) => selectPatternTile(state, tile), input);
  assert.equal(completed.phase, 'round-complete');
  assert.deepEqual(reducePatternRecallAction(completed, { type: 'next' }, { playerSlot: 0 }), advancePatternRound(completed));
});

test('server authority rejects wrong player slots, malformed actions, and no-op transitions', () => {
  const state = createPatternGame(['P1', 'P2'], 9, 2);
  assert.equal(reducePatternRecallAction(state, { type: 'begin' }, { playerSlot: 1 }), state);
  assert.equal(reducePatternRecallAction(state, { type: 'begin', actorId: 'spoof' }, { playerSlot: 0 }), state);
  assert.equal(reducePatternRecallAction(state, { type: 'choose', tile: 'unknown' }, { playerSlot: 0 }), state);
  assert.equal(isPatternRecallAction({ type: 'begin', role: 'tv' }), false);
  assert.equal(isPatternRecallAction({ type: 'choose', tile: 'star', playerSlot: 3 }), false);
});

test('Pattern Recall state schema validates complete engine states and rejects tampering', () => {
  const state = createPatternGame(['P1'], 7, 2);
  assert.equal(isPatternGameState(state), true);
  assert.equal(isPatternGameState({ ...state, sequence: ['laser'] }), false);
  assert.equal(isPatternGameState({ ...state, players: [{ ...state.players[0], score: 99 }] }), false);
  assert.equal(isPatternGameState({ ...state, input: [...state.sequence] }), false);
  assert.equal(isPatternGameState({ ...state, round: 99 }), false);
});

test('a duplicate committed event replays by its original revision even after the active player advances', () => {
  const initial = createPatternGame(['P1', 'P2'], 15, 1);
  const staged = stagePatternRecallAction({ state: initial, revision: 0, pendingAction: null, processedEvents: [] }, {
    eventId: 'event-duplicate-01', actorId: 'controller-1', playerSlot: 0, sessionGeneration: 1,
    action: { type: 'begin' },
  });
  assert.equal(staged.status, 'staged');
  let advanced = beginPatternRecall(initial);
  for (const tile of initial.sequence) advanced = selectPatternTile(advanced, tile);
  assert.equal(advanced.activePlayer, 1);
  const duplicateSnapshot = {
    state: advanced, revision: 2, pendingAction: null,
    processedEvents: [{ eventId: 'event-duplicate-01', actorId: 'controller-1', playerSlot: 0,
      sessionGeneration: 1, fingerprint: staged.snapshot.pendingAction.fingerprint, revision: 1 }],
  };
  const retry = stagePatternRecallAction(duplicateSnapshot, {
    eventId: 'event-duplicate-01', actorId: 'controller-1', playerSlot: 0, sessionGeneration: 2,
    action: { type: 'begin' },
  });
  assert.equal(retry.status, 'duplicate');
  assert.equal(retry.matches, true);
  const conflict = stagePatternRecallAction(duplicateSnapshot, {
    eventId: 'event-duplicate-01', actorId: 'controller-1', playerSlot: 0, sessionGeneration: 2,
    action: { type: 'next' },
  });
  assert.equal(conflict.status, 'duplicate');
  assert.equal(conflict.matches, false);
});

test('schema-v2 accepts real Pattern Recall state and rejects invalid state or pending turn provenance', () => {
  const state = createPatternGame(['P1'], 7, 1);
  const base = {
    savedAt: new Date(0).toISOString(),
    migration: { fromSchemaVersion: 2, mode: 'test-fixture', legacySnapshotDigest: '0'.repeat(64) },
    rooms: [{ code: 'ROOM1', participants: [], games: [
      { gameId: 'bowling', gameSchemaVersion: 1, state: null, revision: 0, pendingAction: null, processedEvents: [], legacyEventIds: [] },
      { gameId: 'pattern-recall', gameSchemaVersion: 1, state, revision: 0, pendingAction: null, processedEvents: [] },
    ] }],
  };
  const valid = createMultiGameCheckpointEnvelope(base);
  assert.equal(validateCheckpointEnvelope(valid), true);
  assert.throws(() => createMultiGameCheckpointEnvelope({
    ...base, rooms: [{ ...base.rooms[0], games: [
      base.rooms[0].games[0], { ...base.rooms[0].games[1], state: { ...state, sequence: ['invalid'] } },
    ] }],
  }));
  const invalidPending = createMultiGameCheckpointEnvelope({
    ...base, rooms: [{ ...base.rooms[0], games: [
      base.rooms[0].games[0], { ...base.rooms[0].games[1], pendingAction: {
        eventId: 'action-0001', actorId: 'controller-1', playerSlot: 1, expectedRevision: 0,
        fingerprint: 'a'.repeat(64), action: { type: 'begin' },
      } },
    ] }],
  });
  assert.equal(validateCheckpointEnvelope(invalidPending), false);
});
