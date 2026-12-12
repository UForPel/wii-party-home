export type Player = { id: string; name: string; rolls: number[]; score: number };
export type BowlingState = { players: Player[]; activePlayer: number; frame: number; ball: number; pins: number; complete: boolean };

function frameStartIndex(rolls: number[], frame: number): number {
  let index = 0;
  for (let current = 1; current < frame; current += 1) index += rolls[index] === 10 ? 1 : 2;
  return index;
}
function currentFrameRolls(rolls: number[], frame: number): number[] {
  return rolls.slice(frameStartIndex(rolls, frame));
}
export function isFrameComplete(rolls: number[], frame: number): boolean {
  const current = currentFrameRolls(rolls, frame);
  if (frame < 10) return current.length > 0 && (current[0] === 10 || current.length >= 2);
  if (current.length < 2) return false;
  return current[0] + current[1] < 10 || current.length >= 3;
}
export function scoreRolls(rolls: number[]): number {
  let score = 0;
  let index = 0;
  for (let frame = 1; frame <= 9; frame += 1) {
    const first = rolls[index] ?? 0;
    if (first === 10) { score += 10 + (rolls[index + 1] ?? 0) + (rolls[index + 2] ?? 0); index += 1; }
    else {
      const second = rolls[index + 1] ?? 0;
      score += first + second === 10 ? 10 + (rolls[index + 2] ?? 0) : first + second;
      index += 2;
    }
  }
  return score + rolls.slice(index).reduce((sum, pins) => sum + pins, 0);
}
function pinsForNextBall(rolls: number[], frame: number): number {
  const current = currentFrameRolls(rolls, frame);
  if (frame < 10) return current.length === 0 || current[0] === 10 ? 10 : 10 - current[0];
  if (current.length === 0) return 10;
  if (current.length === 1) return current[0] === 10 ? 10 : 10 - current[0];
  if (current.length === 2) {
    if (current[0] === 10 && current[1] < 10) return 10 - current[1];
    return current[0] + current[1] >= 10 ? 10 : 10 - current[1];
  }
  return current[0] === 10 && current[1] < 10 ? 10 - current[2] : 10;
}
export function createGame(names: string[] = ['PLAYER 1', 'PLAYER 2']): BowlingState {
  const safeNames = names.length ? names : ['PLAYER 1'];
  return { players: safeNames.map((name, i) => ({ id: String(i + 1), name, rolls: [], score: 0 })), activePlayer: 0, frame: 1, ball: 1, pins: 10, complete: false };
}
export function applyRoll(state: BowlingState, knockedDown: number): BowlingState {
  if (state.complete || !state.players.length) return state;
  const player = state.players[state.activePlayer];
  const pins = Math.max(0, Math.min(state.pins, Math.floor(Number.isFinite(knockedDown) ? knockedDown : 0)));
  const rolls = [...player.rolls, pins];
  const players = state.players.map((entry, i) => i === state.activePlayer ? { ...entry, rolls, score: scoreRolls(rolls) } : entry);
  const currentComplete = isFrameComplete(rolls, state.frame);
  const everyoneComplete = players.every((entry) => isFrameComplete(entry.rolls, state.frame));
  if (everyoneComplete) {
    if (state.frame === 10) return { ...state, players, complete: true, pins: 0, ball: 3 };
    return { ...state, players, frame: state.frame + 1, activePlayer: 0, ball: 1, pins: 10 };
  }
  if (currentComplete) {
    const nextPlayer = players.findIndex((entry) => !isFrameComplete(entry.rolls, state.frame));
    const nextRolls = currentFrameRolls(players[nextPlayer].rolls, state.frame);
    return { ...state, players, activePlayer: nextPlayer, ball: nextRolls.length + 1, pins: pinsForNextBall(players[nextPlayer].rolls, state.frame) };
  }
  const frameRolls = currentFrameRolls(rolls, state.frame);
  return { ...state, players, ball: frameRolls.length + 1, pins: pinsForNextBall(rolls, state.frame) };
}
