import { describe, expect, it } from 'vitest';
import { applyRoll, createGame, isFrameComplete, scoreRolls } from './bowling';

describe('ten-frame bowling rules', () => {
  it('creates a clean game and supports one or more players', () => {
    expect(createGame(['A', 'B', 'C']).players).toHaveLength(3);
    expect(createGame([]).players).toHaveLength(1);
  });
  it('scores a spare with the next ball as bonus', () => expect(scoreRolls([7, 3, 4])).toBe(18));
  it('scores a strike with the next two balls as bonus', () => expect(scoreRolls([10, 3, 4])).toBe(24));
  it('scores a perfect game as 300', () => expect(scoreRolls(Array(12).fill(10))).toBe(300));
  it('scores an all-open 4/5 game as 90', () => expect(scoreRolls(Array(10).fill([4, 5]).flat())).toBe(90));
  it('advances player and frame correctly', () => {
    let game = createGame(['A', 'B']);
    game = applyRoll(game, 4); expect(game.ball).toBe(2);
    game = applyRoll(game, 3); expect(game.activePlayer).toBe(1);
    game = applyRoll(game, 10); expect(game.activePlayer).toBe(0); expect(game.frame).toBe(2);
  });
  it('handles a strike as a one-ball frame', () => {
    const game = applyRoll(createGame(['A', 'B']), 10);
    expect(game.activePlayer).toBe(1); expect(game.frame).toBe(1);
  });
  it('handles a tenth-frame spare bonus ball', () => {
    let game = createGame(['A']);
    for (let i = 0; i < 18; i += 1) game = applyRoll(game, 0);
    game = applyRoll(game, 7); game = applyRoll(game, 3);
    expect(game.ball).toBe(3);
    game = applyRoll(game, 8);
    expect(game.complete).toBe(true); expect(game.players[0].score).toBe(18);
  });
  it('clamps pins and ignores rolls after completion', () => {
    let game = createGame(['A']);
    for (let i = 0; i < 20; i += 1) game = applyRoll(game, 99);
    expect(game.complete).toBe(true); expect(game.players[0].score).toBe(200);
    expect(applyRoll(game, 4)).toBe(game);
  });
  it('recognizes an incomplete tenth frame', () => expect(isFrameComplete(Array(18).fill(0), 10)).toBe(false));
});
