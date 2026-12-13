import { isFrameComplete, scoreRolls, type BowlingState, type Player } from './bowling';

export type FrameScore = {
  frame: number;
  marks: string[];
  cumulative: number | null;
  complete: boolean;
  active: boolean;
};

export type PlayerScorecard = {
  playerId: string;
  playerName: string;
  total: number;
  active: boolean;
  frames: FrameScore[];
};

function pinMark(pins: number | undefined): string {
  if (pins === undefined) return '';
  return pins === 0 ? '–' : String(pins);
}

/**
 * Projects display-only frame marks and settled cumulative totals.
 * All numeric scoring remains delegated to bowling.ts (scoreRolls).
 */
function projectFrames(player: Player, state: BowlingState, playerIndex: number): FrameScore[] {
  const rolls = player.rolls;
  let cursor = 0;
  const frames: FrameScore[] = [];

  for (let frame = 1; frame <= 10; frame += 1) {
    const start = cursor;
    let marks: string[];
    let complete = false;
    let cumulative: number | null = null;

    if (frame < 10) {
      const first = rolls[cursor];
      if (first === undefined) {
        marks = ['', ''];
      } else if (first === 10) {
        marks = ['X', ''];
        cursor += 1;
        complete = true;
      } else {
        const second = rolls[cursor + 1];
        marks = [pinMark(first), second === undefined ? '' : first + second === 10 ? '/' : pinMark(second)];
        if (second === undefined) cursor += 1;
        else {
          cursor += 2;
          complete = true;
        }
      }

      if (complete) {
        const first = rolls[start] ?? 0;
        const second = rolls[start + 1] ?? 0;
        const bonusRolls = first === 10 ? 2 : first + second === 10 ? 1 : 0;
        const scoreEnd = cursor + bonusRolls;
        if (rolls.length >= scoreEnd) {
          const scoredPrefix = scoreRolls(rolls.slice(0, scoreEnd));
          const bonusPins = rolls.slice(cursor, scoreEnd).reduce((sum, pins) => sum + pins, 0);
          cumulative = scoredPrefix - bonusPins;
        }
      }
    } else {
      const first = rolls[cursor];
      const second = rolls[cursor + 1];
      const third = rolls[cursor + 2];
      marks = ['', '', ''];

      if (first !== undefined) marks[0] = first === 10 ? 'X' : pinMark(first);
      if (second !== undefined) {
        if (first === 10) marks[1] = second === 10 ? 'X' : pinMark(second);
        else marks[1] = first !== undefined && first + second === 10 ? '/' : pinMark(second);
      }
      if (third !== undefined && first !== undefined && second !== undefined) {
        if (first === 10 && second === 10) marks[2] = third === 10 ? 'X' : pinMark(third);
        else if (first === 10) marks[2] = second + third === 10 ? '/' : pinMark(third);
        else if (first + second === 10) marks[2] = third === 10 ? 'X' : pinMark(third);
      }

      complete = isFrameComplete(rolls, 10);
      cursor = rolls.length;
      if (complete) cumulative = scoreRolls(rolls);
    }

    frames.push({
      frame,
      marks,
      cumulative,
      complete,
      active: frame === state.frame && playerIndex === state.activePlayer && !state.complete,
    });
  }

  return frames;
}

export function projectBowlingScorecards(state: BowlingState): PlayerScorecard[] {
  return state.players.map((player, playerIndex) => ({
    playerId: player.id,
    playerName: player.name,
    total: player.score,
    active: playerIndex === state.activePlayer && !state.complete,
    frames: projectFrames(player, state, playerIndex),
  }));
}
