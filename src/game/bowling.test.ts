import { describe, expect, it } from 'vitest';
import { applyRoll, createGame } from './bowling';

describe('bowling game state', () => {
  it('creates players with clean scores and ten pins', () => {
    const game = createGame(['A', 'B', 'C']);
    expect(game.players).toHaveLength(3);
    expect(game.pins).toBe(10);
    expect(game.activePlayer).toBe(0);
  });

  it('adds knocked pins to the active player and advances after two rolls', () => {
    const first = applyRoll(createGame(), 4);
    expect(first.players[0].score).toBe(4);
    expect(first.activePlayer).toBe(0);
    const second = applyRoll(first, 3);
    expect(second.players[0].score).toBe(7);
    expect(second.activePlayer).toBe(1);
    expect(second.pins).toBe(10);
  });

  it('clamps invalid pin counts to the remaining pins', () => {
    const game = applyRoll(createGame(), 99);
    expect(game.players[0].score).toBe(10);
    expect(game.pins).toBe(0);
  });
});