import { describe, expect, it } from 'vitest';
import { createGame, applyRoll } from '../game/bowling';
import { projectParticipantFirstPersonView } from './participant-first-person-view';

describe('projectParticipantFirstPersonView', () => {
  it('waits for the host-synchronized game state without inventing a scene', () => {
    expect(projectParticipantFirstPersonView(null, { id: 'remote-a', name: 'A', playerSlot: 0 }))
      .toEqual({ status: 'waiting-for-state' });
  });

  it('distinguishes an unassigned participant from an invalid assigned slot', () => {
    const game = createGame(['A', 'B']);
    expect(projectParticipantFirstPersonView(game, { id: 'remote-a', name: 'A', playerSlot: null }))
      .toEqual({ status: 'unassigned' });
    expect(projectParticipantFirstPersonView(game, { id: 'remote-a', name: 'A', playerSlot: 8 }))
      .toEqual({ status: 'invalid-slot' });
  });

  it('projects only the assigned participant perspective from existing host state', () => {
    const game = applyRoll(applyRoll(createGame(['A', 'B']), 7), 2);
    const before = JSON.stringify(game);
    const first = projectParticipantFirstPersonView(game, { id: 'remote-a', name: 'Phone A', playerSlot: 0 });
    const second = projectParticipantFirstPersonView(game, { id: 'remote-b', name: 'Phone B', playerSlot: 1 });

    expect(first.status).toBe('ready');
    expect(second.status).toBe('ready');
    if (first.status !== 'ready' || second.status !== 'ready') throw new Error('Expected assigned views');
    expect(first.view.participant).toEqual({ id: 'remote-a', name: 'Phone A', playerSlot: 0 });
    expect(first.view.scene).toMatchObject({ score: 9, activeTurn: false, turnLabel: '다른 플레이어 차례' });
    expect(second.view.scene).toMatchObject({ score: 0, activeTurn: true, turnLabel: '내 차례' });
    expect(first.view.camera).toEqual({
      projection: 'first-person', fieldOfViewDeg: 72, horizonPercent: 38, laneVanishingPointXPercent: 50,
    });
    expect(first.view.rendering).toBe('component-renderer');
    expect(JSON.stringify(game)).toBe(before);
  });

  it('keeps completed-game status independent of the active slot', () => {
    const complete = { ...createGame(['A']), complete: true };
    const projected = projectParticipantFirstPersonView(complete, { id: 'remote-a', name: 'A', playerSlot: 0 });
    expect(projected.status).toBe('ready');
    if (projected.status !== 'ready') throw new Error('Expected assigned view');
    expect(projected.view.scene).toMatchObject({ activeTurn: false, gameComplete: true, turnLabel: '경기 종료' });
  });
});
