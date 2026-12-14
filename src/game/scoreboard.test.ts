import { describe, expect, it } from 'vitest';
import { applyRoll, createGame } from './bowling';
import { describeTenthFrameGuidance, projectBowlingResults, projectBowlingScorecards } from './scoreboard';

function play(rolls: number[]) {
  let state = createGame(['A']);
  for (const pins of rolls) state = applyRoll(state, pins);
  return state;
}

describe('bowling scorecard projection', () => {
  it('projects ten frames and highlights the active player/frame', () => {
    const state = createGame(['A', 'B']);
    const [first, second] = projectBowlingScorecards(state);
    expect(first.frames).toHaveLength(10);
    expect(first.frames[0].active).toBe(true);
    expect(second.active).toBe(false);
    expect(second.frames.every((frame) => !frame.active)).toBe(true);
  });

  it('shows strike marks and settles the cumulative total after two bonus balls', () => {
    const state = play([10, 3, 4]);
    const [card] = projectBowlingScorecards(state);
    expect(card.frames[0].marks).toEqual(['X', '']);
    expect(card.frames[0].cumulative).toBe(17);
    expect(card.frames[1].cumulative).toBe(24);
  });

  it('shows spare marks and waits for the bonus ball before cumulative scoring', () => {
    const state = play([7, 3, 4]);
    const [card] = projectBowlingScorecards(state);
    expect(card.frames[0].marks).toEqual(['7', '/']);
    expect(card.frames[0].cumulative).toBe(14);
    expect(card.frames[1].cumulative).toBeNull();
  });

  it('flags a strike as awaiting bonus deliveries until the engine projection settles it', () => {
    const waiting = play([10, 3]);
    const [waitingCard] = projectBowlingScorecards(waiting);
    expect(waitingCard.total).toBe(16);
    expect(waitingCard.pendingBonus).toBe(true);
    expect(waitingCard.frames[0].cumulative).toBeNull();

    const settled = play([10, 3, 4]);
    const [settledCard] = projectBowlingScorecards(settled);
    expect(settledCard.total).toBe(24);
    expect(settledCard.pendingBonus).toBe(false);
    expect(settledCard.frames[0].cumulative).toBe(17);
  });

  it('renders open-frame zero marks without inventing a spare', () => {
    const state = play([0, 8]);
    const [card] = projectBowlingScorecards(state);
    expect(card.frames[0].marks).toEqual(['–', '8']);
    expect(card.frames[0].cumulative).toBe(8);
  });

  it('shows all three tenth-frame rolls and bonus scoring for a spare', () => {
    const state = play([...Array(18).fill(0), 7, 3, 8]);
    const [card] = projectBowlingScorecards(state);
    expect(card.frames[9].marks).toEqual(['7', '/', '8']);
    expect(card.frames[9].complete).toBe(true);
    expect(card.frames[9].cumulative).toBe(18);
    expect(card.total).toBe(18);
  });

  it('shows three tenth-frame strike marks and the perfect-game total', () => {
    const state = play(Array(12).fill(10));
    const [card] = projectBowlingScorecards(state);
    expect(card.frames[9].marks).toEqual(['X', 'X', 'X']);
    expect(card.frames[9].cumulative).toBe(300);
    expect(card.total).toBe(300);
  });
});


describe('tenth-frame guidance', () => {
  it('explains the two bonus deliveries earned by a first-ball strike', () => {
    const state = play([...Array(18).fill(0), 10]);
    expect(state.frame).toBe(10);
    expect(state.ball).toBe(2);
    expect(describeTenthFrameGuidance(state)).toContain('두 번째 투구도 스트라이크');
  });

  it('explains the final bonus delivery earned by a spare', () => {
    const state = play([...Array(18).fill(0), 7, 3]);
    expect(state.frame).toBe(10);
    expect(state.ball).toBe(3);
    expect(describeTenthFrameGuidance(state)).toContain('스페어 보너스 투구');
  });

  it('explains the second bonus delivery after two tenth-frame strikes', () => {
    const state = play([...Array(18).fill(0), 10, 10]);
    expect(state.frame).toBe(10);
    expect(state.ball).toBe(3);
    expect(describeTenthFrameGuidance(state)).toContain('보너스 투구 2회차');
  });

  it('explains the second bonus delivery after a strike and a partial bonus roll', () => {
    const state = play([...Array(18).fill(0), 10, 4]);
    expect(state.frame).toBe(10);
    expect(state.ball).toBe(3);
    expect(describeTenthFrameGuidance(state)).toContain('보너스 투구 2회차');
  });

  it('returns no guidance before the tenth frame', () => {
    expect(describeTenthFrameGuidance(createGame(['A']))).toBeNull();
  });
});


describe('completed bowling results', () => {
  it('does not publish rankings until the authoritative game is complete', () => {
    expect(projectBowlingResults(createGame(['A', 'B']))).toEqual([]);
  });

  it('ranks every player and gives equal scores a shared competition rank', () => {
    let state = createGame(['A', 'B', 'C']);
    while (!state.complete) {
      state = applyRoll(state, state.activePlayer === 2 ? 0 : 10);
    }
    const results = projectBowlingResults(state);
    expect(results.map((result) => result.playerName)).toEqual(['A', 'B', 'C']);
    expect(results.map((result) => result.total)).toEqual([300, 300, 0]);
    expect(results.map((result) => result.rank)).toEqual([1, 1, 3]);
    expect(results.map((result) => result.tied)).toEqual([true, true, false]);
  });

  it('keeps a single-player final result at first place', () => {
    let state = createGame(['Solo']);
    while (!state.complete) state = applyRoll(state, 0);
    expect(projectBowlingResults(state)).toEqual([
      { playerId: '1', playerName: 'Solo', total: 0, rank: 1, tied: false },
    ]);
  });
});
