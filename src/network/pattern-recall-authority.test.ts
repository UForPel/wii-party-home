import { describe, expect, it } from 'vitest';
import { beginPatternRecall, createPatternGame } from '../game/pattern-recall';
import {
  commitPatternRecallPendingAction,
  createPatternRecallAuthority,
  getPatternRecallReconnectState,
  stagePatternRecallAction,
  validatePatternRecallAuthority,
  type PatternRecallAuthoritySnapshot,
  type PatternRecallCommand,
} from './pattern-recall-authority';

const participants = [
  { id: 'controller-one', playerSlot: 0 },
  { id: 'controller-two', playerSlot: 1 },
];
function initial(): PatternRecallAuthoritySnapshot {
  return createPatternRecallAuthority(createPatternGame(['P1', 'P2'], 41, 2), participants);
}
function command(overrides: Partial<PatternRecallCommand> = {}): PatternRecallCommand {
  return {
    eventId: 'controller-one-0001',
    actorId: 'controller-one',
    playerSlot: 0,
    expectedRevision: 0,
    action: { type: 'begin' },
    ...overrides,
  };
}
function apply(snapshot: PatternRecallAuthoritySnapshot, action: PatternRecallCommand) {
  const staged = stagePatternRecallAction(snapshot, action);
  expect(staged.status).toBe('staged');
  const committed = commitPatternRecallPendingAction(staged.snapshot);
  expect(committed.status).toBe('committed');
  return committed.snapshot;
}
function completeTurn(snapshot: PatternRecallAuthoritySnapshot, prefix: string) {
  let next = apply(snapshot, command({ eventId: prefix + '-begin' }));
  for (let i = 0; i < next.state.sequence.length; i += 1) {
    next = apply(next, command({
      eventId: prefix + '-tile-' + i,
      expectedRevision: next.revision,
      action: { type: 'select', tile: next.state.sequence[i] },
    }));
  }
  return next;
}

describe('Pattern Recall LAN boundary contract (pure; no socket or checkpoint writes)', () => {
  it('replays the same command log deterministically to the same state and revision', () => {
    const log: PatternRecallCommand[] = [
      command({ eventId: 'controller-one-begin' }),
      ...beginPatternRecall(initial().state).sequence.map((tile, index) => command({
        eventId: 'controller-one-tile-' + index,
        expectedRevision: index + 1,
        action: { type: 'select', tile },
      })),
    ];
    const replay = () => log.reduce((snapshot, entry) => apply(snapshot, entry), initial());
    expect(replay()).toEqual(replay());
    expect(replay().revision).toBe(log.length);
  });

  it('rejects a controller acting for another slot or out of turn', () => {
    const snapshot = initial();
    const forgedSlot = stagePatternRecallAction(snapshot, command({ playerSlot: 1 }));
    const otherPlayer = stagePatternRecallAction(snapshot, command({ actorId: 'controller-two', playerSlot: 1 }));
    expect(forgedSlot).toMatchObject({ status: 'rejected', reason: 'out_of_turn' });
    expect(otherPlayer).toMatchObject({ status: 'rejected', reason: 'out_of_turn' });
    expect(snapshot.revision).toBe(0);
  });

  it('rejects stale revisions before staging an intent', () => {
    const result = stagePatternRecallAction(initial(), command({ expectedRevision: 9 }));
    expect(result).toMatchObject({ status: 'rejected', reason: 'stale_revision' });
    expect(result.snapshot.pendingAction).toBeNull();
  });

  it('deduplicates a committed event and rejects reuse of its ID with a different payload', () => {
    const first = apply(initial(), command());
    const duplicate = stagePatternRecallAction(first, command());
    const conflicting = stagePatternRecallAction(first, command({ action: { type: 'begin' }, expectedRevision: 1 }));
    expect(duplicate.status).toBe('duplicate');
    expect(conflicting).toMatchObject({ status: 'rejected', reason: 'event_id_conflict' });
    expect(first.revision).toBe(1);
  });

  it('allows only one in-flight action when two commands race', () => {
    const first = stagePatternRecallAction(initial(), command());
    const competing = stagePatternRecallAction(first.snapshot, command({
      eventId: 'controller-one-0002',
      action: { type: 'begin' },
    }));
    const duplicate = stagePatternRecallAction(first.snapshot, command());
    expect(first.status).toBe('staged');
    expect(competing).toMatchObject({ status: 'rejected', reason: 'pending_action_exists' });
    expect(duplicate.status).toBe('pending_duplicate');
    expect(commitPatternRecallPendingAction(first.snapshot).snapshot.revision).toBe(1);
  });

  it('restores a pending action after reconnect and commits it exactly once', () => {
    const staged = stagePatternRecallAction(initial(), command());
    const checkpoint = JSON.parse(JSON.stringify(staged.snapshot)) as PatternRecallAuthoritySnapshot;
    const restored = JSON.parse(JSON.stringify(checkpoint)) as PatternRecallAuthoritySnapshot;
    expect(validatePatternRecallAuthority(restored)).toBe(true);
    expect(getPatternRecallReconnectState(restored)).toMatchObject({
      revision: 0,
      pendingAction: { eventId: 'controller-one-0001', actorId: 'controller-one' },
      state: { phase: 'memorize' },
    });
    const recovered = commitPatternRecallPendingAction(restored);
    expect(recovered.status).toBe('committed');
    expect(recovered.snapshot.revision).toBe(1);
    expect(recovered.snapshot.pendingAction).toBeNull();
    expect(stagePatternRecallAction(recovered.snapshot, command()).status).toBe('duplicate');
    expect(commitPatternRecallPendingAction(recovered.snapshot).status).toBe('empty');
  });

  it('rejects malformed checkpoints and keeps an invalid pending action fail-closed', () => {
    const staged = stagePatternRecallAction(initial(), command());
    const invalid = JSON.parse(JSON.stringify(staged.snapshot)) as PatternRecallAuthoritySnapshot;
    invalid.pendingAction!.expectedRevision = 99;
    expect(validatePatternRecallAuthority(invalid)).toBe(false);
    expect(commitPatternRecallPendingAction(invalid)).toMatchObject({ status: 'rejected', reason: 'invalid_snapshot' });
  });

  it('requires each action in a replayed sequence to carry the matching monotonic revision', () => {
    const first = apply(initial(), command());
    const stale = stagePatternRecallAction(first, command({
      eventId: 'controller-one-next',
      expectedRevision: 0,
      action: { type: 'select', tile: first.state.sequence[0] },
    }));
    expect(stale).toMatchObject({ status: 'rejected', reason: 'stale_revision' });
    expect(first.revision).toBe(1);
  });

  it('replays a full turn without duplicating score after a process restart', () => {
    const afterTurn = completeTurn(initial(), 'controller-one-turn');
    const restarted = JSON.parse(JSON.stringify(afterTurn)) as PatternRecallAuthoritySnapshot;
    const duplicateLastTile = stagePatternRecallAction(restarted, command({
      eventId: 'controller-one-turn-tile-' + (restarted.state.sequence.length - 1),
      expectedRevision: restarted.revision - 1,
      action: { type: 'select', tile: restarted.state.sequence.at(-1)! },
    }));
    expect(duplicateLastTile.status).toBe('duplicate');
    expect(restarted.state.players[0].score).toBe(afterTurn.state.players[0].score);
    expect(restarted.revision).toBe(afterTurn.revision);
  });

  it('rejects wrong actor IDs and unknown tile actions without mutating the snapshot', () => {
    const started = apply(initial(), command());
    const wrongActor = stagePatternRecallAction(started, command({
      eventId: 'controller-one-next',
      actorId: 'controller-two',
      playerSlot: 1,
      expectedRevision: started.revision,
      action: { type: 'select', tile: started.state.sequence[0] },
    }));
    const unknownTile = stagePatternRecallAction(started, command({
      eventId: 'controller-one-next',
      expectedRevision: started.revision,
      action: { type: 'select', tile: 'unknown' as never },
    }));
    expect(wrongActor).toMatchObject({ status: 'rejected', reason: 'out_of_turn' });
    expect(unknownTile).toMatchObject({ status: 'rejected', reason: 'malformed_command' });
    expect(started.state.input).toEqual([]);
  });
});
