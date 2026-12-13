import {describe,expect,it} from 'vitest';
import {beginPatternRecall,createPatternGame} from './pattern-recall';
import {
  createPatternRecallLanAction,isNewPatternRecallRevision,isPatternRecallAction,
  isPatternRecallLanServerMessage,
} from './pattern-recall-protocol';

describe('Pattern Recall LAN client protocol',()=>{
  it('creates typed action envelopes and rejects identity fields or malformed actions',()=>{
    expect(createPatternRecallLanAction('event-0001',{type:'begin'},0)).toEqual({
      type:'pattern_recall_action',eventId:'event-0001',expectedRevision:0,action:{type:'begin'},
    });
    expect(isPatternRecallAction({type:'choose',tile:'star'})).toBe(true);
    expect(isPatternRecallAction({type:'choose',tile:'star',actorId:'spoof'})).toBe(false);
    expect(()=>createPatternRecallLanAction('bad',{type:'begin'},0)).toThrow();
    expect(()=>createPatternRecallLanAction('event-0002',{type:'begin'},-1)).toThrow();
  });
  it('accepts the server-created revision-zero state as the initial checkpoint',()=>{
    const state=createPatternGame(['P1','P2'],42,5);
    const initial={type:'pattern_recall_state',revision:0,eventId:'pattern-init-room1',state} as const;
    expect(isPatternRecallLanServerMessage(initial)).toBe(true);
    expect(isNewPatternRecallRevision(-1,initial)).toBe(true);
    expect(isNewPatternRecallRevision(0,initial)).toBe(false);
  });
  it('accepts only valid revisioned server state and acknowledgements',()=>{
    const state=beginPatternRecall(createPatternGame(['P1'],42,1));
    const message={type:'pattern_recall_state',revision:2,eventId:'event-0002',state} as const;
    expect(isPatternRecallLanServerMessage(message)).toBe(true);
    expect(isNewPatternRecallRevision(1,message)).toBe(true);
    expect(isNewPatternRecallRevision(2,message)).toBe(false);
    expect(isPatternRecallLanServerMessage({...message,state:{...state,sequence:['unknown']}})).toBe(false);
    expect(isPatternRecallLanServerMessage({type:'pattern_recall_ack',status:'committed',eventId:'event-0002',revision:2})).toBe(true);
  });
});
