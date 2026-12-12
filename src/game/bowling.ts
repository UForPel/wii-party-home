export type Player = { id: string; name: string; score: number };
export type BowlingState = { players: Player[]; activePlayer: number; pins: number; roll: number };

export function createGame(names: string[] = ['PLAYER 1', 'PLAYER 2']): BowlingState {
  return { players: names.map((name, i) => ({ id: String(i + 1), name, score: 0 })), activePlayer: 0, pins: 10, roll: 0 };
}

export function applyRoll(state: BowlingState, knockedDown: number): BowlingState {
  const pins = Math.max(0, Math.min(state.pins, Math.floor(knockedDown)));
  const players = state.players.map((p, i) => i === state.activePlayer ? { ...p, score: p.score + pins } : p);
  const nextRoll = state.roll + 1;
  const nextPlayer = nextRoll % 2 === 0 ? (state.activePlayer + 1) % state.players.length : state.activePlayer;
  const nextPins = nextRoll % 2 === 0 ? 10 : state.pins - pins;
  return { players, activePlayer: nextPlayer, pins: nextPins, roll: nextRoll };
}