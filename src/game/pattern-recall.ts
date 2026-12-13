export const PATTERN_TILES = [
  { id: 'circle', label: 'A', name: '원', glyph: '●', color: 'coral' },
  { id: 'triangle', label: 'B', name: '삼각형', glyph: '▲', color: 'gold' },
  { id: 'square', label: 'C', name: '네모', glyph: '■', color: 'blue' },
  { id: 'star', label: 'D', name: '별', glyph: '★', color: 'mint' },
] as const;
export type PatternTileId = (typeof PATTERN_TILES)[number]['id'];
export type PatternPhase = 'memorize' | 'input' | 'round-complete' | 'game-complete';
export type PatternRoundResult = { round:number; correct:number; total:number; exact:boolean; points:number };
export type PatternPlayer = { name:string; score:number; results:PatternRoundResult[] };
export type PatternGameState = {
  seed:number; round:number; totalRounds:number; sequence:PatternTileId[];
  players:PatternPlayer[]; activePlayer:number; phase:PatternPhase; input:PatternTileId[]; feedback:string;
};
const DEFAULT_SEED=20261213, MAX_PLAYERS=8, MAX_ROUNDS=10, MAX_SEQUENCE_LENGTH=8;
function sequenceFor(seed:number,round:number):PatternTileId[]{
  let value=((seed>>>0)^Math.imul(round,0x9e3779b1))>>>0;
  const sequence:PatternTileId[]=[];
  for(let i=0;i<Math.min(2+round,MAX_SEQUENCE_LENGTH);i++){
    value=(Math.imul(value,1664525)+1013904223)>>>0;
    sequence.push(PATTERN_TILES[(value>>>28)&3].id);
  }
  return sequence;
}
/** Creates a reproducible game. The seed is explicit for deterministic tests and replays. */
export function createPatternGame(playerNames:readonly string[]=['PLAYER 1','PLAYER 2'],seed=DEFAULT_SEED,totalRounds=5):PatternGameState{
  const names=playerNames.slice(0,MAX_PLAYERS).map((name,index)=>{
    const value=typeof name==='string'?name.trim().slice(0,24):'';
    return value||`PLAYER ${index+1}`;
  });
  if(names.length===0) names.push('PLAYER 1');
  const safeSeed=Number.isFinite(seed)?Math.trunc(seed)>>>0:DEFAULT_SEED;
  const safeRounds=Number.isFinite(totalRounds)?Math.max(1,Math.min(MAX_ROUNDS,Math.trunc(totalRounds))):5;
  return {seed:safeSeed,round:1,totalRounds:safeRounds,sequence:sequenceFor(safeSeed,1),
    players:names.map(name=>({name,score:0,results:[]})),activePlayer:0,phase:'memorize',input:[],
    feedback:'순서를 잘 기억하세요. 준비되면 기억 완료를 선택하세요.'};
}
export function beginPatternRecall(state:PatternGameState):PatternGameState{
  if(state.phase!=='memorize') return state;
  return {...state,phase:'input',input:[],feedback:`${state.players[state.activePlayer].name} 차례입니다. 기억한 순서를 입력하세요.`};
}
/** Invalid actions are no-ops; scoring and turn advancement live only in this engine. */
export function selectPatternTile(state:PatternGameState,tile:PatternTileId):PatternGameState{
  if(state.phase!=='input'||!PATTERN_TILES.some(item=>item.id===tile)||state.input.length>=state.sequence.length) return state;
  const input=[...state.input,tile];
  if(input.length<state.sequence.length) return {...state,input,feedback:`${input.length} / ${state.sequence.length}개 입력했습니다.`};
  const correct=input.reduce((sum,selected,index)=>sum+(selected===state.sequence[index]?1:0),0);
  const exact=correct===state.sequence.length, points=correct+(exact?2:0);
  const players=state.players.map((player,index)=>index===state.activePlayer?{...player,score:player.score+points,
    results:[...player.results,{round:state.round,correct,total:state.sequence.length,exact,points}]}:player);
  if(state.activePlayer<players.length-1){
    const next=state.activePlayer+1;
    return {...state,players,activePlayer:next,phase:'memorize',input:[],
      feedback:`${state.players[state.activePlayer].name}: ${correct}/${state.sequence.length} 정답, +${points}점. 이제 ${players[next].name} 차례입니다.`};
  }
  return {...state,players,phase:'round-complete',input:[],
    feedback:`라운드 ${state.round} 완료! ${state.players[state.activePlayer].name}: ${correct}/${state.sequence.length} 정답, +${points}점.`};
}
export function advancePatternRound(state:PatternGameState):PatternGameState{
  if(state.phase!=='round-complete') return state;
  if(state.round>=state.totalRounds) return {...state,phase:'game-complete',feedback:'모든 라운드가 끝났습니다. 최종 점수를 확인하세요.'};
  const round=state.round+1;
  return {...state,round,sequence:sequenceFor(state.seed,round),activePlayer:0,phase:'memorize',input:[],
    feedback:`라운드 ${round} 시작! ${state.players[0].name}, 순서를 기억하세요.`};
}

/** Runtime schema guard shared by the local UI and the LAN host adapter. */
export function isPatternGameState(value: unknown): value is PatternGameState {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const state = value as Record<string, unknown>;
  const exactKeys = (entry: Record<string, unknown>, keys: string[]) =>
    Object.keys(entry).length === keys.length && keys.every((key) => Object.hasOwn(entry, key));
  if (!exactKeys(state, ['seed', 'round', 'totalRounds', 'sequence', 'players', 'activePlayer', 'phase', 'input', 'feedback'])) return false;
  const tiles = new Set<string>(PATTERN_TILES.map((tile) => tile.id));
  const phases = new Set<PatternPhase>(['memorize', 'input', 'round-complete', 'game-complete']);
  if (!Number.isInteger(state.seed) || (state.seed as number) < 0 || (state.seed as number) > 0xffffffff ||
      !Number.isInteger(state.round) || !Number.isInteger(state.totalRounds) ||
      (state.round as number) < 1 || (state.totalRounds as number) < 1 ||
      (state.totalRounds as number) > MAX_ROUNDS || (state.round as number) > (state.totalRounds as number) ||
      !Array.isArray(state.sequence) || state.sequence.length !== Math.min(2 + (state.round as number), MAX_SEQUENCE_LENGTH) ||
      !state.sequence.every((tile) => typeof tile === 'string' && tiles.has(tile)) ||
      !Array.isArray(state.players) || state.players.length < 1 || state.players.length > MAX_PLAYERS ||
      !Number.isInteger(state.activePlayer) || (state.activePlayer as number) < 0 ||
      (state.activePlayer as number) >= state.players.length ||
      typeof state.phase !== 'string' || !phases.has(state.phase as PatternPhase) ||
      !Array.isArray(state.input) || !state.input.every((tile) => typeof tile === 'string' && tiles.has(tile)) ||
      typeof state.feedback !== 'string' || state.feedback.length > 500) return false;
  for (const player of state.players) {
    if (!player || typeof player !== 'object' || Array.isArray(player)) return false;
    const entry = player as Record<string, unknown>;
    if (!exactKeys(entry, ['name', 'score', 'results']) || typeof entry.name !== 'string' || !entry.name.trim() || entry.name.length > 24 ||
        !Number.isSafeInteger(entry.score) || (entry.score as number) < 0 || !Array.isArray(entry.results) ||
        entry.results.length > (state.totalRounds as number)) return false;
    let score = 0;
    const rounds = new Set<number>();
    for (const result of entry.results) {
      if (!result || typeof result !== 'object' || Array.isArray(result)) return false;
      const row = result as Record<string, unknown>;
      if (!exactKeys(row, ['round', 'correct', 'total', 'exact', 'points']) || !Number.isInteger(row.round) || (row.round as number) < 1 ||
          (row.round as number) > (state.round as number) || rounds.has(row.round as number) ||
          !Number.isInteger(row.total) || row.total !== Math.min(2 + (row.round as number), MAX_SEQUENCE_LENGTH) ||
          !Number.isInteger(row.correct) || (row.correct as number) < 0 ||
          (row.correct as number) > (row.total as number) || typeof row.exact !== 'boolean' ||
          !Number.isInteger(row.points) || row.points !== (row.correct as number) + (row.exact ? 2 : 0) ||
          row.exact !== (row.correct === row.total)) return false;
      rounds.add(row.round as number);
      score += row.points as number;
    }
    if (score !== entry.score) return false;
  }
  const phase = state.phase as PatternPhase;
  if (phase === 'memorize' && state.input.length !== 0) return false;
  if (phase === 'input' && state.input.length >= state.sequence.length) return false;
  if ((phase === 'round-complete' || phase === 'game-complete') && state.input.length !== 0) return false;
  if (phase === 'game-complete' && state.round !== state.totalRounds) return false;
  return true;
}
