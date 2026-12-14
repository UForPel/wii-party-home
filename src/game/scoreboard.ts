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
  /** True while a completed strike/spare frame still awaits bonus deliveries. */
  pendingBonus: boolean;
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
  return state.players.map((player, playerIndex) => {
    const frames = projectFrames(player, state, playerIndex);
    return {
      playerId: player.id,
      playerName: player.name,
      total: player.score,
      active: playerIndex === state.activePlayer && !state.complete,
      pendingBonus: frames.some((frame) => frame.complete && frame.cumulative === null),
      frames,
    };
  });
}


/**
 * Describes tenth-frame bonus opportunities from the current scorecard
 * projection. This is presentation only; scoreRolls remains authoritative.
 */
export function describeTenthFrameGuidance(state: BowlingState): string | null {
  if (state.frame !== 10) return null;
  const card = projectBowlingScorecards(state)[state.activePlayer];
  if (!card) return null;
  const marks = card.frames[9].marks;
  if (state.complete) return `10프레임 완료 · 최종 점수 ${card.total}점`;
  if (state.ball === 1) {
    return '10프레임 첫 투구입니다. 스트라이크를 기록하면 보너스 투구 2회가 주어집니다.';
  }
  if (state.ball === 2 && marks[0] === 'X') {
    return '첫 투구 스트라이크! 두 번째 투구도 스트라이크면 세 번째 보너스 투구가 이어집니다.';
  }
  if (state.ball === 2) {
    return '두 번째 투구입니다. 남은 핀을 모두 쓰러뜨려 스페어를 만들면 보너스 투구 1회가 주어집니다.';
  }
  if (marks[0] === 'X' && marks[1] === 'X') {
    return '보너스 투구 2회차입니다. 두 번의 스트라이크에 이어 마지막 투구를 진행하세요.';
  }
  if (marks[0] === 'X') {
    return '스트라이크 보너스 투구 2회차입니다. 첫 보너스 투구 후 남은 핀을 확인하세요.';
  }
  return '스페어 보너스 투구입니다. 마지막 투구를 진행하면 10프레임이 완료됩니다.';
}


export type PlayerGameResult = {
  playerId: string;
  playerName: string;
  total: number;
  rank: number;
  tied: boolean;
};

/**
 * Returns a final, display-only ranking after the authoritative game ends.
 * Totals come directly from Player.score via the existing scorecard projection.
 * Competition ranking preserves shared places (1, 1, 3) for tied totals.
 */
export function projectBowlingResults(state: BowlingState): PlayerGameResult[] {
  if (!state.complete || state.players.length === 0) return [];
  const cards = projectBowlingScorecards(state).sort((left, right) => right.total - left.total);
  const counts = new Map<number, number>();
  for (const card of cards) counts.set(card.total, (counts.get(card.total) ?? 0) + 1);
  let rank = 0;
  let previousTotal: number | undefined;
  return cards.map((card, index) => {
    if (previousTotal === undefined || card.total !== previousTotal) rank = index + 1;
    previousTotal = card.total;
    return {
      playerId: card.playerId,
      playerName: card.playerName,
      total: card.total,
      rank,
      tied: (counts.get(card.total) ?? 0) > 1,
    };
  });
}
