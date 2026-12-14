// @vitest-environment jsdom
import {act} from 'react';
import {createRoot,type Root} from 'react-dom/client';
import {afterEach,describe,expect,it,vi} from 'vitest';
import * as lanOrigin from '../network/lan-origin';
import PatternRecallApp from './PatternRecall';
import {clearSavedTvRoomCode,saveTvRoomCode} from '../network/lan-client';
import {advancePatternRound,beginPatternRecall,createPatternGame,selectPatternTile} from '../game/pattern-recall';
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT?:boolean}).IS_REACT_ACT_ENVIRONMENT=true;

class FakePatternLanSocket {
 static clients:FakePatternLanSocket[]=[];
 static state=createPatternGame(['P1'],42,1);
 static revision=0;
 static assignments:{participantId:string;playerSlot:number}[]=[];
 static roster:{id:string;name:string;playerSlot:number;connected:boolean}[]=[];
 static nextJoinRejection:string|null=null;
 static nextRecoveryStatus:string|null=null;
 static nextTvJoinRejection:string|null=null;
 static appliedAcks:{revision:number;appliedEventId:string}[]=[];
 static dropNextAppliedAck=false;
 static replayOnTvJoin=false;
 static preserveStateOnInitialize=false;
 readyState=0;
 onopen:(()=>void)|null=null;
 onmessage:((event:{data:string})=>void)|null=null;
 onclose:((event?:{code?:number;reason?:string})=>void)|null=null;
 onerror:(()=>void)|null=null;
 room='';
 role='';
 constructor(_url:string){FakePatternLanSocket.clients.push(this);queueMicrotask(()=>{this.readyState=1;this.onopen?.();});}
 send(raw:string){
  const message=JSON.parse(raw) as Record<string,unknown>;
  if(message.type==='join'){
   this.room=String(message.room);this.role=String(message.role);
   const participantId=String(message.playerId||'browser-player-1');
   if(this.role==='controller'&&FakePatternLanSocket.nextJoinRejection){
    const reason=FakePatternLanSocket.nextJoinRejection;FakePatternLanSocket.nextJoinRejection=null;
    queueMicrotask(()=>this.close(1008,reason));return;
   }
   if(this.role==='tv'&&FakePatternLanSocket.nextTvJoinRejection){
    const reason=FakePatternLanSocket.nextTvJoinRejection;FakePatternLanSocket.nextTvJoinRejection=null;
    queueMicrotask(()=>this.close(1008,reason));return;
   }
   const recoveryStatus=FakePatternLanSocket.nextRecoveryStatus;FakePatternLanSocket.nextRecoveryStatus=null;
   queueMicrotask(()=>this.receive({type:'joined',room:this.room,role:this.role,playerSlot:0,participantId,...(recoveryStatus?{recoveryStatus}:{})}));
   if(this.role==='tv'&&FakePatternLanSocket.replayOnTvJoin){
    queueMicrotask(()=>this.broadcastState('lost-ack-event-0001',true));
   }
   if(this.role==='controller'){
    FakePatternLanSocket.roster=[{id:participantId,name:String(message.playerName||'Phone'),playerSlot:0,connected:true}];
    this.broadcastRoster();
    if(FakePatternLanSocket.revision>=0){this.broadcastAssignments();this.broadcastState();}
   }
  }else if(message.type==='pattern_recall_initialize'){
   if(!FakePatternLanSocket.preserveStateOnInitialize){
    FakePatternLanSocket.state=createPatternGame(['P1'],42,1);FakePatternLanSocket.revision=0;FakePatternLanSocket.assignments=[];
   }
   this.broadcastAssignments();this.broadcastState();
   queueMicrotask(()=>this.receive({type:'pattern_recall_ack',status:FakePatternLanSocket.revision===0?'initialized':'already_initialized',revision:FakePatternLanSocket.revision}));
  }else if(message.type==='pattern_recall_assign_player'){
   FakePatternLanSocket.assignments=[...FakePatternLanSocket.assignments.filter(entry=>entry.participantId!==message.participantId),{participantId:String(message.participantId),playerSlot:Number(message.playerSlot)}];
   this.broadcastAssignments();queueMicrotask(()=>this.receive({type:'pattern_recall_assignment_ack',status:'assigned'}));
  }else if(message.type==='pattern_recall_unassign_player'){
   FakePatternLanSocket.assignments=FakePatternLanSocket.assignments.filter(entry=>entry.participantId!==message.participantId);
   this.broadcastAssignments();queueMicrotask(()=>this.receive({type:'pattern_recall_assignment_ack',status:'unassigned'}));
  }else if(message.type==='pattern_recall_action'){
   if(message.expectedRevision!==FakePatternLanSocket.revision){queueMicrotask(()=>this.receive({type:'pattern_recall_ack',status:'rejected',eventId:message.eventId,reason:'stale_revision'}));return;}
   const action=message.action as {type:string;tile?:'circle'|'triangle'|'square'|'star'};
   const next=action.type==='begin'?beginPatternRecall(FakePatternLanSocket.state):action.type==='next'?advancePatternRound(FakePatternLanSocket.state):action.type==='choose'&&action.tile?selectPatternTile(FakePatternLanSocket.state,action.tile):FakePatternLanSocket.state;
   if(next!==FakePatternLanSocket.state){FakePatternLanSocket.state=next;FakePatternLanSocket.revision+=1;this.broadcastState(String(message.eventId));}
   queueMicrotask(()=>this.receive({type:'pattern_recall_ack',status:'committed',eventId:message.eventId,revision:FakePatternLanSocket.revision}));
  }else if(message.type==='pattern_recall_state_applied'){
   if(FakePatternLanSocket.dropNextAppliedAck){FakePatternLanSocket.dropNextAppliedAck=false;return;}
   FakePatternLanSocket.appliedAcks.push({revision:Number(message.revision),appliedEventId:String(message.appliedEventId)});
  }else if(message.type==='close_room'){this.close();}
 }
 broadcastState(eventId='pattern-init-room1',requiresApplyAck=false){
  for(const client of FakePatternLanSocket.clients)if(client.room===this.room&&client.readyState===1){
   client.receive({type:'pattern_recall_state',revision:FakePatternLanSocket.revision,eventId,state:FakePatternLanSocket.state,
    ...(requiresApplyAck?{requiresApplyAck:true}:{})});
  }
 }
 broadcastAssignments(){
  for(const client of FakePatternLanSocket.clients)if(client.room===this.room&&client.readyState===1){
   client.receive({type:'pattern_recall_assignments',assignments:FakePatternLanSocket.assignments});
  }
 }
 broadcastRoster(){
  for(const client of FakePatternLanSocket.clients)if(client.room===this.room&&client.readyState===1){
   client.receive({type:'roster',roster:FakePatternLanSocket.roster});
  }
 }
 receive(value:object){this.onmessage?.({data:JSON.stringify(value)});}
 close(code=1000,reason='closed'){if(this.readyState>=2)return;this.readyState=3;this.onclose?.({code,reason});}
}

describe('Pattern Recall TV and controller presentation',()=>{
 let root:Root|undefined,host:HTMLDivElement|undefined;
 function mount(screen:'tv'|'controller'='tv'){host=document.createElement('div');document.body.append(host);root=createRoot(host);act(()=>root?.render(<PatternRecallApp screen={screen}/>));return host;}
 afterEach(()=>{if(root)act(()=>root?.unmount());host?.remove();root=undefined;host=undefined;FakePatternLanSocket.nextJoinRejection=null;FakePatternLanSocket.nextRecoveryStatus=null;FakePatternLanSocket.nextTvJoinRejection=null;FakePatternLanSocket.appliedAcks=[];FakePatternLanSocket.replayOnTvJoin=false;FakePatternLanSocket.dropNextAppliedAck=false;FakePatternLanSocket.preserveStateOnInitialize=false;clearSavedTvRoomCode();window.history.replaceState({},'', '/');});


 it('TV acknowledges a restored state only after applying its matching revision and event ID',async()=>{
  FakePatternLanSocket.clients=[];FakePatternLanSocket.appliedAcks=[];
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[]})})});
  saveTvRoomCode('AB12CD');
  try{
   mount('tv');
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   const tv=FakePatternLanSocket.clients.find(client=>client.role==='tv');
   expect(tv).toBeDefined();
   FakePatternLanSocket.revision=1;
   FakePatternLanSocket.state=beginPatternRecall(FakePatternLanSocket.state);
   await act(async()=>{tv?.broadcastState('pending-event-0001',true);await Promise.resolve();});
   expect(FakePatternLanSocket.appliedAcks).toEqual([{revision:1,appliedEventId:'pending-event-0001'}]);
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('reconnects after a lost TV acknowledgement and re-acks the identical state without applying it twice',async()=>{
  FakePatternLanSocket.clients=[];FakePatternLanSocket.appliedAcks=[];
  FakePatternLanSocket.state=createPatternGame(['P1'],42,1);FakePatternLanSocket.revision=0;
  FakePatternLanSocket.dropNextAppliedAck=true;FakePatternLanSocket.replayOnTvJoin=false;
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[]})})});
  saveTvRoomCode('AB12CD');
  try{
   const target=mount('tv');
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   const firstTv=FakePatternLanSocket.clients.find(client=>client.role==='tv');
   expect(firstTv).toBeDefined();
   FakePatternLanSocket.revision=1;
   FakePatternLanSocket.state=beginPatternRecall(FakePatternLanSocket.state);
   const appliedState=JSON.stringify(FakePatternLanSocket.state);
   await act(async()=>{firstTv?.broadcastState('lost-ack-event-0001',true);await Promise.resolve();});
   expect(FakePatternLanSocket.appliedAcks).toEqual([]);
   expect(target.textContent).toContain('입력 진행: 0 / 3');
   const visibleState=target.textContent;

   // Force a transport loss; LanClient reconnects and the fake server replays the
   // exact durable revision/eventId/payload to the replacement TV socket.
   FakePatternLanSocket.replayOnTvJoin=true;
   FakePatternLanSocket.preserveStateOnInitialize=true;
   await act(async()=>{
    firstTv?.close(1006,'simulated_network_loss');
    await new Promise(resolve=>setTimeout(resolve,850));
   });
   const tvSockets=FakePatternLanSocket.clients.filter(client=>client.role==='tv');
   expect(tvSockets).toHaveLength(2);
   expect(FakePatternLanSocket.appliedAcks).toEqual([{revision:1,appliedEventId:'lost-ack-event-0001'}]);
   expect(JSON.stringify(FakePatternLanSocket.state)).toBe(appliedState);
   expect(target.textContent).toBe(visibleState);
  }finally{
   FakePatternLanSocket.replayOnTvJoin=false;FakePatternLanSocket.dropNextAppliedAck=false;
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('keeps valid TV LAN candidates when one server-reported origin entry is malformed',async()=>{
  FakePatternLanSocket.clients=[];
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[
   {origin:'not-an-origin',label:'bad entry',shareable:true,source:'interface'},
   {origin:window.location.origin,label:'이 기기 전용',shareable:false,source:'loopback'},
   {origin:'http://192.168.1.20:4173',label:'wlan0 · 192.168.1.20',shareable:true,source:'interface'}
  ]})})});
  try{
   const target=mount('tv');
   const create=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('LAN 방 만들기'));
   await act(async()=>{create?.click();await Promise.resolve();await Promise.resolve();});
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.textContent).toContain('wlan0 · 192.168.1.20');
   expect(target.querySelector('.pattern-invite-qr')).not.toBeNull();
   expect(target.textContent).not.toContain('LAN 호스트 주소 확인 실패');
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('shows TV-side read-only diagnostics using only server-reported interfaces',async()=>{
  FakePatternLanSocket.clients=[];
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[
   {origin:window.location.origin,label:'이 기기 전용',shareable:false,source:'loopback'},
   {origin:'http://192.168.1.20:4173',label:'wlan0 · 192.168.1.20',shareable:true,source:'interface'}
  ]})})});
  try{
   const target=mount('tv');
   const create=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('LAN 방 만들기'));
   await act(async()=>{create?.click();await Promise.resolve();await Promise.resolve();});
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.textContent).toContain('TV LAN 연결 진단');
   expect(target.textContent).toContain('호스트 허용 목록에 포함');
   expect(target.textContent).toContain('wlan0 · 192.168.1.20');
   expect(target.textContent).not.toContain('test-tv-host-credential');
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('explains a rotated TV host credential without exposing the credential value',async()=>{
  FakePatternLanSocket.clients=[];FakePatternLanSocket.nextTvJoinRejection='invalid_tv_credential';
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[]})})});
  try{
   const target=mount('tv');
   const create=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('LAN 방 만들기'));
   await act(async()=>{create?.click();await Promise.resolve();await Promise.resolve();});
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.textContent).toContain('TV 호스트 인증 정보가 더 이상 유효하지 않습니다');
   expect(target.textContent).toContain('TV 페이지를 새로고침');
   expect(target.textContent).not.toContain('test-tv-host-credential');
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('shows a numbered shape-and-text sequence on TV',()=>{
  const target=mount();expect(target.textContent).toContain('Pattern Recall');expect(target.querySelectorAll('.pattern-sequence-item')).toHaveLength(3);
  expect(target.querySelector('.pattern-sequence')?.textContent).toMatch(/[ABCD]/);
  expect(target.querySelector('.pattern-sequence')?.textContent).toMatch(/원|삼각형|네모|별/);
  expect(target.querySelector('[role="status"][aria-live="polite"]')).not.toBeNull();
 });
 it('transitions from memorizing to accessible tile input',()=>{
  const target=mount(),start=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('기억 완료'));
  expect(start).toBeTruthy();act(()=>start?.click());expect(target.textContent).toContain('순서 입력');
  expect(target.querySelectorAll('.pattern-choice')).toHaveLength(4);
  expect(target.querySelector('.pattern-choice')?.getAttribute('aria-label')).toContain('원');
  expect(target.textContent).toContain('키보드 1–4');
 });
 it('keeps keyboard input and essential status feedback when reduced motion is requested',()=>{
  Object.defineProperty(window,'matchMedia',{configurable:true,value:(query:string)=>({matches:query==='(prefers-reduced-motion: reduce)',media:query,onchange:null,addListener:()=>undefined,removeListener:()=>undefined,addEventListener:()=>undefined,removeEventListener:()=>undefined,dispatchEvent:()=>false})});
  const target=mount();const start=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('기억 완료'));
  act(()=>start?.click());act(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'1',bubbles:true})));
  expect(target.querySelector('.pattern-progress')?.textContent).toContain('1 / 3');
  expect(target.querySelector('[role="status"][aria-live="polite"]')?.textContent).toContain('1 / 3개 입력했습니다');
 });
 it('connects TV and phone over the typed LAN protocol and accepts only server-scored revisions',async()=>{
  FakePatternLanSocket.clients=[];FakePatternLanSocket.state=createPatternGame(['P1'],42,1);FakePatternLanSocket.revision=-1;FakePatternLanSocket.assignments=[];FakePatternLanSocket.roster=[];
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[{origin:'http://192.168.1.20:4173',label:'wlan0 · 192.168.1.20',shareable:true,source:'interface'}]})})});
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  const tvHost=document.createElement('div'),phoneHost=document.createElement('div');document.body.append(tvHost,phoneHost);
  const tvRoot=createRoot(tvHost),phoneRoot=createRoot(phoneHost);
  try{
   await act(async()=>{tvRoot.render(<PatternRecallApp screen="tv"/>);});
   const create=Array.from(tvHost.querySelectorAll('button')).find(button=>button.textContent?.includes('LAN 방 만들기'));
   await act(async()=>{create?.click();await Promise.resolve();await Promise.resolve();});
   const room=tvHost.querySelector('.room-code')?.textContent;
   expect(room).toMatch(/^[A-Z0-9]{6}$/);
   const joinLink=tvHost.querySelector<HTMLAnchorElement>('a[href*="screen=controller"]');
   expect(joinLink?.getAttribute('href')).toContain(`room=${room}`);
   window.history.replaceState({},'', `/?game=pattern-recall&screen=controller&room=${room}`);
   await act(async()=>{phoneRoot.render(<PatternRecallApp screen="controller"/>);await Promise.resolve();await Promise.resolve();});
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(tvHost.querySelector('.pattern-invite-qr')?.getAttribute('src')).toContain('data:image/svg+xml');
   expect(tvHost.querySelector('.pattern-invite-link a')?.getAttribute('href')).toContain('http://192.168.1.20:4173/?game=pattern-recall');
   const input=phoneHost.querySelector<HTMLInputElement>('#pattern-room-code');
   expect(input?.value).toBe(room);
   expect(phoneHost.textContent).toContain('연결됨 · 서버 권위 LAN');
   const assign=Array.from(tvHost.querySelectorAll('button')).find(button=>button.textContent?.trim()==='P1 배정');
   expect(assign).toBeTruthy();
   await act(async()=>{assign?.click();await Promise.resolve();await Promise.resolve();});
   expect(tvHost.textContent).toContain('Pattern Recall P1');
   const release=Array.from(tvHost.querySelectorAll('button')).find(button=>button.textContent?.trim()==='배정 해제');
   expect(release).toBeTruthy();
   await act(async()=>{release?.click();await Promise.resolve();await Promise.resolve();});
   expect(tvHost.querySelectorAll('button').length).toBeGreaterThan(0);
   const assignAgain=Array.from(tvHost.querySelectorAll('button')).find(button=>button.textContent?.trim()==='P1 배정');
   expect(assignAgain).toBeTruthy();
   await act(async()=>{assignAgain?.click();await Promise.resolve();await Promise.resolve();});
   expect(tvHost.textContent).toContain('Pattern Recall P1');
   const begin=Array.from(phoneHost.querySelectorAll('button')).find(button=>button.textContent?.trim()==='기억 완료');
   await act(async()=>{begin?.click();await Promise.resolve();await Promise.resolve();});
   expect(FakePatternLanSocket.state.phase).toBe('input');
   expect(tvHost.textContent).toContain('입력 진행: 0 / 3');
   const sequence=[...FakePatternLanSocket.state.sequence];
   for(const tile of sequence){
    const choice=phoneHost.querySelector<HTMLButtonElement>(`.pattern-choice[aria-label*="${({circle:1,triangle:2,square:3,star:4} as Record<string,number>)[tile]}번"]`);
    const all=Array.from(phoneHost.querySelectorAll<HTMLButtonElement>('.pattern-choice'));
    const selected=all.find(button=>button.getAttribute('aria-label')?.includes(({circle:'A',triangle:'B',square:'C',star:'D'} as Record<string,string>)[tile]));
    await act(async()=>{(choice||selected)?.click();await Promise.resolve();});
   }
   expect(FakePatternLanSocket.state.phase).toBe('round-complete');
   expect(FakePatternLanSocket.state.players[0].score).toBe(5);
   expect(tvHost.textContent).toContain('5점');
   expect(phoneHost.textContent).toContain('입력 저장 완료');
  }finally{
   await act(async()=>{phoneRoot.unmount();tvRoot.unmount();});
   phoneHost.remove();tvHost.remove();
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });

 it('does not create an invite from a malformed room query',()=>{
  window.history.replaceState({},'', '/?game=pattern-recall&screen=controller&room=bad!');
  const target=mount('controller');
  expect(target.querySelector('#pattern-room-code')).toBeNull();
  expect(target.textContent).toContain('같은 기기 미리보기');
 });

 it('shows a manual fallback instead of guessing an address when no local origin is verified',async()=>{
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[]})})});
  try{
   const target=mount('tv');
   const create=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('LAN 방 만들기'));
   await act(async()=>{create?.click();await Promise.resolve();await Promise.resolve();});
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.querySelector('.pattern-invite-qr')).toBeNull();
   expect(target.textContent).toContain('검증된 공유 주소를 아직 선택하지 않았습니다');
   expect(target.querySelector('.pattern-invite-link a')).toBeNull();
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });

 it('falls back to a manual invite link when local QR rendering is unsupported',async()=>{
  FakePatternLanSocket.clients=[];FakePatternLanSocket.state=createPatternGame(['P1'],42,1);FakePatternLanSocket.revision=-1;FakePatternLanSocket.assignments=[];FakePatternLanSocket.roster=[];
  const originalWebSocket=globalThis.WebSocket,originalPrompt=window.prompt,originalFetch=globalThis.fetch;
  const qrSpy=vi.spyOn(lanOrigin,'createPatternRecallQrSvg').mockImplementation(()=>{throw new Error('qr_renderer_unsupported');});
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(window,'prompt',{configurable:true,value:()=> 'test-tv-host-credential-'.padEnd(48,'x')});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[{origin:'http://192.168.1.20:4173',label:'wlan0 · 192.168.1.20',shareable:true,source:'interface'}]})})});
  try{
   const target=mount('tv');
   const create=Array.from(target.querySelectorAll('button')).find(button=>button.textContent?.includes('LAN 방 만들기'));
   await act(async()=>{create?.click();await Promise.resolve();await Promise.resolve();});
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.querySelector('.pattern-invite-qr')).toBeNull();
   expect(target.querySelector('.pattern-invite-link a')?.getAttribute('href')).toContain('http://192.168.1.20:4173/?game=pattern-recall');
   expect(target.textContent).toContain('QR 표시를 사용할 수 없습니다');
  }finally{
   qrSpy.mockRestore();
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(window,'prompt',{configurable:true,value:originalPrompt});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });


 it('shows only host-reported origin candidates when the current phone origin is not allowlisted',async()=>{
  const originalWebSocket=globalThis.WebSocket,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[{origin:'http://192.168.1.20:4173',label:'wlan0 · 192.168.1.20',shareable:true,source:'interface'}]})})});
  window.history.replaceState({},'', '/?game=pattern-recall&screen=controller&room=AB12CD');
  try{
   const target=mount('controller');
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.textContent).toContain('현재 접속 주소가 호스트의 허용 목록에 없습니다');
   expect(target.textContent).toContain('wlan0 · 192.168.1.20');
   expect(target.textContent).not.toContain('test-tv-host-credential');
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('shows actionable diagnostics when a stale or explicitly closed room invite is rejected',async()=>{
  FakePatternLanSocket.clients=[];FakePatternLanSocket.nextJoinRejection='room_not_found';
  const originalWebSocket=globalThis.WebSocket,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[{origin:'http://192.168.1.20:4173',label:'wlan0 · 192.168.1.20',shareable:true,source:'interface'}]})})});
  window.history.replaceState({},'', '/?game=pattern-recall&screen=controller&room=AB12CD');
  try{
   const target=mount('controller');
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.textContent).toContain('초대가 오래되었거나 TV에서 방을 닫았습니다');
   expect(target.textContent).toContain('LAN 연결 진단');
   expect(target.textContent).not.toContain('test-tv-host-credential');
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('distinguishes host HTTP discovery failure without inventing an address',async()=>{
  const originalWebSocket=globalThis.WebSocket,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>{throw new Error('network unavailable');}});
  window.history.replaceState({},'', '/?game=pattern-recall&screen=controller&room=AB12CD');
  try{
   const target=mount('controller');
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.textContent).toContain('현재 접속 주소에서 LAN 호스트 정보를 읽지 못했습니다');
   expect(target.textContent).not.toContain('192.168.1.');
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('identifies a restored room after the LAN host restarts',async()=>{
  FakePatternLanSocket.clients=[];FakePatternLanSocket.nextRecoveryStatus='restored';
  const originalWebSocket=globalThis.WebSocket,originalFetch=globalThis.fetch;
  Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:FakePatternLanSocket});
  Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:async()=>({ok:true,json:async()=>({origins:[]})})});
  window.history.replaceState({},'', '/?game=pattern-recall&screen=controller&room=AB12CD');
  try{
   const target=mount('controller');
   await act(async()=>{await new Promise(resolve=>setTimeout(resolve,0));});
   expect(target.textContent).toContain('호스트 재시작 후 저장된 방 복구');
   expect(target.textContent).toContain('컨트롤러 연결이 복구되었습니다');
  }finally{
   Object.defineProperty(globalThis,'WebSocket',{configurable:true,writable:true,value:originalWebSocket});
   Object.defineProperty(globalThis,'fetch',{configurable:true,writable:true,value:originalFetch});
  }
 });
 it('shows the local-only controller and a disconnected state',()=>{
  const target=mount('controller');expect(target.textContent).toContain('TV 화면을 같은 기기');
  expect(target.textContent).toContain('Wi-Fi LAN 연결');expect(target.querySelector('.pattern-choice-grid')).toBeNull();
 });
});
