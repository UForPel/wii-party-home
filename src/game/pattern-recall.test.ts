import {describe,expect,it} from 'vitest';
import {advancePatternRound,beginPatternRecall,createPatternGame,selectPatternTile,type PatternGameState} from './pattern-recall';
function finishTurn(state:PatternGameState,choices=state.sequence){
  let next=beginPatternRecall(state); for(const tile of choices) next=selectPatternTile(next,tile); return next;
}
describe('Pattern Recall deterministic engine',()=>{
  it('creates identical sequences for the same seed and different sequences for different seeds',()=>{
    expect(createPatternGame(['A','B'],42).sequence).toEqual(createPatternGame(['A','B'],42).sequence);
    expect(createPatternGame(['A','B'],42).sequence).not.toEqual(createPatternGame(['A','B'],43).sequence);
  });
  it('normalizes player names and bounds player and round counts',()=>{
    const state=createPatternGame([' ','B','C','D','E','F','G','H','I'],1,99);
    expect(state.players).toHaveLength(8); expect(state.players[0].name).toBe('PLAYER 1'); expect(state.totalRounds).toBe(10);
  });
  it('requires observation before input and rejects invalid phase actions',()=>{
    const state=createPatternGame(['A'],7);
    expect(beginPatternRecall(beginPatternRecall(state))).toEqual(beginPatternRecall(state));
    expect(selectPatternTile(state,'circle')).toBe(state);
  });
  it('awards one point per correct position plus two for an exact sequence',()=>{
    const initial=createPatternGame(['A'],7,1), completed=finishTurn(initial);
    expect(completed.phase).toBe('round-complete');
    expect(completed.players[0].results[0]).toEqual({round:1,correct:initial.sequence.length,total:initial.sequence.length,exact:true,points:initial.sequence.length+2});
    expect(completed.players[0].score).toBe(initial.sequence.length+2);
  });
  it('scores correct positions without the perfect bonus for an inexact sequence',()=>{
    const initial=createPatternGame(['A'],7,1);
    const altered=initial.sequence.map((tile,index)=>index===0?(tile==='circle'?'star':'circle'):tile);
    const completed=finishTurn(initial,altered);
    expect(completed.players[0].results[0].exact).toBe(false);
    expect(completed.players[0].results[0].correct).toBe(initial.sequence.length-1);
    expect(completed.players[0].score).toBe(initial.sequence.length-1);
  });
  it('advances player ownership only after a full sequence and resets observation',()=>{
    const initial=createPatternGame(['A','B'],11), first=finishTurn(initial);
    expect(first.phase).toBe('memorize'); expect(first.activePlayer).toBe(1); expect(first.input).toEqual([]);
    expect(first.players[0].score).toBeGreaterThan(0); expect(first.players[1].score).toBe(0);
    const second=finishTurn(first);
    expect(second.phase).toBe('round-complete'); expect(second.activePlayer).toBe(1); expect(second.players[1].score).toBeGreaterThan(0);
  });
  it('rejects unknown tiles and input after round completion',()=>{
    const initial=createPatternGame(['A'],5,1), input=beginPatternRecall(initial), complete=finishTurn(initial);
    expect(selectPatternTile(input,'unknown' as never)).toBe(input);
    expect(selectPatternTile(complete,'circle')).toBe(complete);
    expect(advancePatternRound(input)).toBe(input);
  });
  it('advances seeded rounds and completes at the configured round limit',()=>{
    const seed=19;
    let state=finishTurn(createPatternGame(['A'],seed,2)); state=advancePatternRound(state);
    const expected=advancePatternRound(finishTurn(createPatternGame(['A'],seed,2)));
    expect(state.round).toBe(2); expect(state.sequence).toEqual(expected.sequence);
    state=finishTurn(state); state=advancePatternRound(state);
    expect(state.phase).toBe('game-complete'); expect(advancePatternRound(state)).toBe(state);
  });
  it('caps sequence growth at eight tiles',()=>{
    let state=createPatternGame(['A'],23,10);
    for(let round=1;round<10;round++){state=finishTurn(state);state=advancePatternRound(state);}
    expect(state.sequence).toHaveLength(8);
  });
});
