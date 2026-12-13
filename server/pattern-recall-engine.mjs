import {
  advancePatternRound, beginPatternRecall, isPatternGameState, selectPatternTile,
  type PatternGameState,
} from '../src/game/pattern-recall.ts';

const TILE_IDS = new Set(['circle', 'triangle', 'square', 'star']);
export function isPatternRecallAction(action) {
  if (!action || typeof action !== 'object' || Array.isArray(action)) return false;
  if (action.type === 'begin' || action.type === 'next') return Object.keys(action).length === 1;
  return action.type === 'choose' && Object.keys(action).length === 2 && TILE_IDS.has(action.tile);
}

/** Applies the exact browser game-engine reducer after server-side turn authorization. */
export function reducePatternRecallAction(state, action, actor) {
  if (!isPatternGameState(state) || !isPatternRecallAction(action) || !actor ||
      !Number.isInteger(actor.playerSlot) || actor.playerSlot !== state.activePlayer) return state;
  if (action.type === 'begin') return beginPatternRecall(state);
  if (action.type === 'choose') return selectPatternTile(state, action.tile);
  if (action.type === 'next') return advancePatternRound(state);
  return state;
}
export { isPatternGameState };
