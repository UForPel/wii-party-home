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
