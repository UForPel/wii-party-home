import {useEffect,useRef,useState,type FormEvent} from 'react';
import {advancePatternRound,beginPatternRecall,createPatternGame,PATTERN_TILES,selectPatternTile,type PatternGameState,type PatternTileId} from '../game/pattern-recall';
import {
  isNewPatternRecallRevision,isPatternRecallLanServerMessage,
  type PatternRecallAction,type PatternRecallPreviewIntent as Intent,type PatternRecallPreviewMessage as PreviewMessage,
} from '../game/pattern-recall-protocol';
import {clearSavedTvRoomCode,createRoomCode,getRoomCodeFromSearch,getSavedTvRoomCode,LanClient,saveTvRoomCode} from '../network/lan-client';
import {buildPatternRecallInviteUrl,createPatternRecallQrSvg,isShareableLanOrigin,parseLanOriginOptions,type LanOriginOption} from '../network/lan-origin';
import {describeLanDiagnostics} from '../network/lan-diagnostics';

const CHANNEL='wii-party-home-pattern-recall-preview';
type LanProbeState={api:'checking'|'available'|'unavailable';origins:LanOriginOption[];currentOriginAllowed:boolean|null};
type LanRosterEntry={id:string;name:string;playerSlot:number;connected:boolean};
type PatternRecallAssignment={participantId:string;playerSlot:number};
function TileButtons({disabled,onChoose}:{disabled?:boolean;onChoose:(tile:PatternTileId)=>void}){
 return <div className="pattern-choice-grid" role="group" aria-label="도형 선택">{PATTERN_TILES.map((tile,index)=><button className={`pattern-choice pattern-${tile.color}`} key={tile.id} type="button" disabled={disabled} aria-label={`${index+1}번 ${tile.label}, ${tile.name} 선택`} onClick={()=>onChoose(tile.id)}><strong aria-hidden="true">{tile.glyph}</strong><span>{tile.label} · {tile.name}</span><small>키보드 {index+1}</small></button>)}</div>;
}
function ScoreList({game}:{game:PatternGameState}){
 return <div className="pattern-score-list" aria-label="플레이어 점수">{game.players.map((player,index)=><article className={index===game.activePlayer?'pattern-player active':'pattern-player'} key={player.name+index}><span>{player.name}{index===game.activePlayer&&game.phase!=='game-complete'?' · 현재 차례':''}</span><strong>{player.score}점</strong><small>{player.results.length}라운드 완료</small></article>)}</div>;
}
function TvPatternRecall(){
 const [game,setGame]=useState(()=>createPatternGame()),gameRef=useRef(game),revisionRef=useRef(-1),channelRef=useRef<BroadcastChannel|null>(null),seen=useRef(new Set<string>());
 const [previewStatus,setPreviewStatus]=useState('같은 기기 미리보기는 같은 브라우저 프로필에서만 작동합니다.');
 const [lanRoom,setLanRoom]=useState(getSavedTvRoomCode),[lanStatus,setLanStatus]=useState('LAN 연결 안 됨'),[authority,setAuthority]=useState(false),[lanReady,setLanReady]=useState(false);
 const [roster,setRoster]=useState<LanRosterEntry[]>([]),[assignments,setAssignments]=useState<PatternRecallAssignment[]>([]);
 const [originOptions,setOriginOptions]=useState<LanOriginOption[]>([]),[selectedOrigin,setSelectedOrigin]=useState(''),[originStatus,setOriginStatus]=useState('LAN 호스트 주소 확인 전');
 const [originProbe,setOriginProbe]=useState<'checking'|'available'|'unavailable'>('checking'),[hostOriginAllowed,setHostOriginAllowed]=useState<boolean|null>(null),[hostRejectionReason,setHostRejectionReason]=useState('');
 const [inviteUrl,setInviteUrl]=useState(''),[qrDataUrl,setQrDataUrl]=useState(''),[qrStatus,setQrStatus]=useState('');
 const clientRef=useRef<LanClient|null>(null);
 function commit(next:PatternGameState){
  if(lanRoom||next===gameRef.current)return;
  gameRef.current=next;revisionRef.current+=1;setGame(next);
  channelRef.current?.postMessage({type:'state',revision:revisionRef.current,state:next} satisfies PreviewMessage);
 }
 function applyIntent(message:Intent){
  if(!message.id||seen.current.has(message.id))return;
  seen.current.add(message.id);if(seen.current.size>128){const oldest=seen.current.values().next().value;if(oldest)seen.current.delete(oldest);}
  const current=gameRef.current;
  const next=message.action==='begin'?beginPatternRecall(current):message.action==='next'?advancePatternRound(current):message.tile?selectPatternTile(current,message.tile):current;
  commit(next);
 }
 useEffect(()=>{
  if(typeof BroadcastChannel==='undefined'){setPreviewStatus('BroadcastChannel 미지원 · TV 화면에서 직접 조작할 수 있습니다.');return;}
  const channel=new BroadcastChannel(CHANNEL);channelRef.current=channel;
  channel.onmessage=(event:MessageEvent<PreviewMessage>)=>{
   const message=event.data;
   if(message?.type==='hello'){channel.postMessage({type:'state',revision:revisionRef.current,state:gameRef.current} satisfies PreviewMessage);setPreviewStatus('같은 기기 미리보기 컨트롤러 연결됨');}
   else if(message?.type==='intent')applyIntent(message);
  };
  channel.postMessage({type:'state',revision:revisionRef.current,state:gameRef.current} satisfies PreviewMessage);
  return()=>{channel.close();if(channelRef.current===channel)channelRef.current=null;};
 },[lanRoom]);
 useEffect(()=>{
  if(!lanRoom)return;
  const client=new LanClient(lanRoom,'tv',(data)=>{
   if(data.type==='joined'){client.sendPatternRecallInitialize();}
   else if(data.type==='roster'&&Array.isArray(data.roster)){setRoster(data.roster as LanRosterEntry[]);}
   else if(data.type==='pattern_recall_assignments'&&Array.isArray(data.assignments)){setAssignments(data.assignments as PatternRecallAssignment[]);}
   else if(data.type==='pattern_recall_assignment_ack'){
    setLanStatus(data.status==='assigned'?'컨트롤러 배정 저장 완료':'컨트롤러 배정 거부 · '+String(data.reason||'확인 필요'));
   }else if(isPatternRecallLanServerMessage(data)&&data.type==='pattern_recall_state'){
    const isNew=isNewPatternRecallRevision(revisionRef.current,data);
    const alreadyApplied=data.revision===revisionRef.current&&JSON.stringify(gameRef.current)===JSON.stringify(data.state);
    if(isNew){revisionRef.current=data.revision;gameRef.current=data.state;setGame(data.state);setAuthority(true);}
    if(data.requiresApplyAck===true&&(isNew||alreadyApplied)){
     client.sendHost({type:'pattern_recall_state_applied',revision:data.revision,appliedEventId:data.eventId});
    }
   }else if(data.type==='pattern_recall_ack'){
    const ready=data.status==='initialized'||data.status==='already_initialized';setLanReady(ready);setLanStatus(ready?'서버 상태 준비 완료':data.reason==='schema_v1_explicit_migration_required'?'기존 schema v1 보존 중 · 명시적 변환 필요':data.reason==='pattern_recall_lan_disabled'?'서버에서 Pattern Recall LAN 비활성':'서버 응답: '+String(data.status));
   }else if(data.type==='connection_rejected'){
    const reason=String(data.reason||'');setHostRejectionReason(reason);setLanStatus('연결 거부 · '+reason);
   }
  },(next)=>{setLanStatus(next);if(next==='연결됨')setHostRejectionReason('');});
  clientRef.current=client;client.start();
  return()=>{client.close();if(clientRef.current===client)clientRef.current=null;};
 },[lanRoom]);
 useEffect(()=>{
  if(!lanRoom){setOriginOptions([]);setSelectedOrigin('');setOriginStatus('LAN 호스트 주소 확인 전');setOriginProbe('checking');setHostOriginAllowed(null);setInviteUrl('');setQrDataUrl('');setQrStatus('');return;}
  let active=true;
  setOriginProbe('checking');
  fetch('/api/lan-info',{headers:{Accept:'application/json'},cache:'no-store'})
   .then(response=>{if(!response.ok)throw new Error('lan_info_unavailable');return response.json() as Promise<{origins?:LanOriginOption[]}>;})
   .then(data=>{
    if(!active)return;
    const reported=parseLanOriginOptions(data.origins);
    const options=reported.filter(item=>item.shareable===true&&isShareableLanOrigin(item.origin));
    setOriginOptions(options);setHostOriginAllowed(reported.some(item=>item.origin===window.location.origin));setOriginProbe('available');
    const current=window.location.origin;
    const preferred=options.some(item=>item.origin===current)?current:options.length===1?options[0].origin:'';
    setSelectedOrigin(preferred);
    setOriginStatus(options.length?'호스트가 확인한 로컬 주소입니다. TV와 휴대폰을 같은 Wi-Fi에 연결하고 사용할 주소를 선택하세요.':'공유 가능한 로컬 주소가 없습니다. 호스트 실행 콘솔과 네트워크 설정을 확인하세요.');
   })
   .catch(()=>{if(active){setOriginOptions([]);setSelectedOrigin('');setHostOriginAllowed(null);setOriginProbe('unavailable');setOriginStatus('LAN 호스트 주소 확인 실패 · 호스트 콘솔의 실제 LAN 주소를 확인하세요. 주소를 추측해 QR을 만들지 않습니다.');}});
  return()=>{active=false;};
 },[lanRoom]);
 useEffect(()=>{
  if(!lanRoom||!lanReady||!selectedOrigin){setInviteUrl('');setQrDataUrl('');setQrStatus('');return;}
  try{
   const url=buildPatternRecallInviteUrl(selectedOrigin,lanRoom);
   setInviteUrl(url);
   try{
    const svg=createPatternRecallQrSvg(url);
    setQrDataUrl('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));
    setQrStatus('QR을 이 기기에서 로컬 생성했습니다.');
   }catch(error){setQrDataUrl('');setQrStatus('QR 생성 불가 · 아래 초대 링크를 사용하세요. '+(error instanceof Error?error.message:'렌더링 오류'));}
  }catch(error){setInviteUrl('');setQrDataUrl('');setQrStatus(error instanceof Error?error.message:'주소 확인 필요');}
 },[lanRoom,lanReady,selectedOrigin]);
 useEffect(()=>{
  function key(event:KeyboardEvent){if(lanRoom||gameRef.current.phase!=='input'||!['1','2','3','4'].includes(event.key))return;const tile=PATTERN_TILES[Number(event.key)-1];if(tile)commit(selectPatternTile(gameRef.current,tile.id));}
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
 },[lanRoom]);
 function startLanRoom(){const code=createRoomCode();saveTvRoomCode(code);revisionRef.current=-1;setAuthority(false);setLanReady(false);setRoster([]);setAssignments([]);setLanStatus('LAN 호스트 연결 중');setLanRoom(code);}
 function stopLanRoom(){clientRef.current?.sendHost({type:'close_room'});clientRef.current?.close();clearSavedTvRoomCode();clientRef.current=null;setLanRoom('');setAuthority(false);setLanReady(false);setRoster([]);setAssignments([]);setLanStatus('LAN 연결 안 됨');}
 const current=game.players[game.activePlayer],winner=[...game.players].sort((a,b)=>b.score-a.score)[0];
 return <main className="tv-shell pattern-shell">
  <header className="tv-header"><div><p className="eyebrow">ORIGINAL PARTY GAME · 02</p><h1>Pattern Recall</h1><p className="muted">도형과 문자의 순서를 기억하고 차례대로 입력하세요.</p></div><a className="text-link" href={inviteUrl|| (lanRoom?`?game=pattern-recall&screen=controller&room=${encodeURIComponent(lanRoom)}`:'?game=pattern-recall&screen=controller')}>컨트롤러 화면 열기</a></header>
  <section className="lan-room-panel"><div><p className="eyebrow">PATTERN RECALL · LOCAL WI-FI</p><h2>{lanRoom?'LAN 방 연결':'기기 연결'}</h2><p className="muted">{lanRoom?'스마트폰에서 같은 방 코드로 참가하세요 · '+lanStatus:'서버 권위 상태로 별도 기기와 연결합니다.'}</p></div>
   {lanRoom?<>{lanReady?<strong className="room-code">{lanRoom}</strong>:<span className="status">서버 초기화 대기 · 방 코드는 준비 완료 후 표시</span>}<button className="secondary" onClick={stopLanRoom}>LAN 방 닫기</button></>:<button onClick={startLanRoom}>Pattern Recall LAN 방 만들기</button>}
  </section>
  {lanRoom&&lanReady&&<p className="notice">스마트폰에서 이 서버의 컨트롤러 링크를 열면 방 코드가 자동 입력되고 LAN 연결을 시작합니다. 플레이어 배정과 게임 입력 권한은 기존처럼 TV 호스트가 관리합니다.</p>}
  {lanRoom&&<section className="lan-diagnostic-panel" aria-label="TV LAN 연결 진단">
   <div className="section-heading"><div><h2>TV LAN 연결 진단</h2><p className="muted">읽기 전용 · 호스트 주소와 연결 상태만 확인합니다.</p></div></div>
   <p className="status" role="status">{describeLanDiagnostics({api:originProbe,currentOriginAllowed:hostOriginAllowed,connection:hostRejectionReason?'rejected':lanStatus==='재연결 대기'?'reconnecting':lanReady?'connected':lanStatus==='연결 중'?'connecting':'idle',rejectionReason:hostRejectionReason,role:'tv'})}</p>
   <p className="muted">현재 TV 접속 주소: <code>{window.location.origin}</code> · {hostOriginAllowed===true?'호스트 허용 목록에 포함':hostOriginAllowed===false?'호스트 허용 목록에 없음':'확인 전'}</p>
   {originOptions.length>0&&<div className="lan-diagnostic-origins"><strong>호스트가 보고한 공유 가능 인터페이스</strong><ul>{originOptions.map(option=><li key={option.origin}><strong>{option.label}</strong> · <code>{option.origin}</code></li>)}</ul></div>}
   {selectedOrigin&&<p className="muted">선택한 QR 주소: <code>{selectedOrigin}</code></p>}
  </section>}

  {lanRoom&&lanReady&&<section className="scoreboard pattern-invite-panel" aria-label="휴대폰 QR 연결 안내">
   <div className="section-heading"><div><h2>휴대폰 QR 연결</h2><p className="muted">호스트가 실제 네트워크 인터페이스에서 확인한 주소만 선택할 수 있습니다. TV와 휴대폰은 같은 Wi-Fi에 연결하세요.</p></div></div>
   <p className="status" role="status">{originStatus}</p>
   {originOptions.length>0&&<label className="pattern-origin-select">LAN 호스트 주소
    <select aria-label="LAN 호스트 주소" value={selectedOrigin} onChange={event=>setSelectedOrigin(event.target.value)}>
     <option value="">주소 선택</option>
     {originOptions.map(option=><option key={option.origin} value={option.origin}>{option.label} · {option.origin}</option>)}
    </select>
   </label>}
   {inviteUrl&&<div className="pattern-invite-content">
    {qrDataUrl?<img className="pattern-invite-qr" src={qrDataUrl} alt="스마트폰에서 Pattern Recall에 참가하기 위한 QR 코드"/>:<p className="notice">QR 표시를 사용할 수 없습니다. 아래 초대 링크를 열거나 복사해 주세요.</p>}
    <div className="pattern-invite-link"><a href={inviteUrl}>{inviteUrl}</a><button type="button" className="secondary" onClick={()=>{const clipboard=navigator.clipboard;if(!clipboard?.writeText){setQrStatus('클립보드 미지원 · 아래 링크를 길게 눌러 복사하세요.');return;}void clipboard.writeText(inviteUrl).then(()=>setQrStatus('초대 링크 복사 완료')).catch(()=>setQrStatus('복사할 수 없습니다 · 아래 링크를 길게 눌러 복사하세요.'));}}>초대 링크 복사</button></div>
   </div>}
   {!inviteUrl&&<p className="notice">검증된 공유 주소를 아직 선택하지 않았습니다. localhost나 추측한 IP로 QR을 만들지 않습니다.</p>}
   {qrStatus&&<p className="muted" role="status">{qrStatus}</p>}
   <p className="muted">방 코드는 참가 편의용이며 인증 수단이 아닙니다. TV의 명시적 플레이어 배정이 완료되어야 게임 입력이 허용됩니다.</p>
  </section>}
  {lanRoom&&lanReady&&<section className="scoreboard" aria-label="Pattern Recall 컨트롤러 배정">
   <div className="section-heading"><div><h2>컨트롤러 배정</h2><p className="muted">TV 호스트가 연결된 identity를 각 플레이어 슬롯에 명시적으로 배정해야 입력할 수 있습니다.</p></div></div>
   {roster.map(player=>{
    const assigned=assignments.find(entry=>entry.participantId===player.id);
    const slotTaken=(slot:number)=>assignments.some(entry=>entry.participantId!==player.id&&entry.playerSlot===slot);
    return <article className="pattern-player" key={player.id}>
     <span>{player.name} · {player.connected?'연결됨':'연결 끊김'}</span>
     {assigned?<div className="controls">
      <strong>Pattern Recall P{assigned.playerSlot+1}</strong>
      {player.connected&&[0,1].filter(slot=>slot!==assigned.playerSlot).map(slot=><button type="button" key={slot} className="secondary" disabled={slotTaken(slot)} onClick={()=>clientRef.current?.sendHost({type:'pattern_recall_assign_player',participantId:player.id,playerSlot:slot})}>P{slot+1}로 변경</button>)}
      <button type="button" className="secondary" onClick={()=>clientRef.current?.sendHost({type:'pattern_recall_unassign_player',participantId:player.id})}>배정 해제</button>
     </div>:player.connected?<div className="controls">
      {[0,1].map(slot=><button type="button" key={slot} className="secondary" disabled={slotTaken(slot)} onClick={()=>clientRef.current?.sendHost({type:'pattern_recall_assign_player',participantId:player.id,playerSlot:slot})}>P{slot+1} 배정</button>)}
     </div>:<span className="muted">미배정 · 새 연결 identity</span>}
    </article>;
   })}
   {!roster.length&&<p className="muted">아직 참가한 컨트롤러가 없습니다.</p>}
  </section>}
  <section className="pattern-hero"><div><p className="eyebrow">ROUND {game.round} / {game.totalRounds}</p><h2>{game.phase==='game-complete'?'게임 완료':`${current.name} 차례`}</h2><p className="pattern-status" role="status" aria-live="polite" aria-atomic="true">{game.feedback}</p></div><div className="pattern-phase-tag">{authority?'서버 판정':game.phase==='memorize'?'기억하기':game.phase==='input'?'순서 입력':game.phase==='round-complete'?'라운드 결과':'최종 결과'}</div></section>
  <section className="scoreboard pattern-board"><div className="section-heading"><div><h2>기억할 순서</h2><p className="muted">색상, 도형 모양, 문자 표기를 함께 확인하세요.</p></div><span className="frame-tag">{game.sequence.length}개 타일</span></div>
   {game.phase==='memorize'?<div className="pattern-sequence" aria-label="기억할 타일 순서">{game.sequence.map((id,index)=>{const tile=PATTERN_TILES.find(item=>item.id===id)!;return <div className="pattern-sequence-item" key={index}><small>{index+1}</small><div className={`pattern-mark pattern-${tile.color}`}><small>{tile.label}</small><strong aria-hidden="true">{tile.glyph}</strong><span>{tile.name}</span></div></div>;})}</div>
   :game.phase==='input'?<p className="pattern-progress" role="status">입력 진행: {game.input.length} / {game.sequence.length}</p>
   :<p className="pattern-progress">{game.phase==='game-complete'?`우승: ${winner?.name??'—'} · ${winner?.score??0}점`:'모든 플레이어가 이번 라운드를 완료했습니다.'}</p>}
   {game.phase==='memorize'&&<button type="button" disabled={Boolean(lanRoom)} onClick={()=>commit(beginPatternRecall(game))}>기억 완료 · 입력 시작</button>}
   {game.phase==='input'&&<><p className="muted">{lanRoom?'스마트폰 컨트롤러에서 입력하세요.':'타일 버튼을 누르거나 키보드 1–4를 사용하세요.'}</p><TileButtons disabled={Boolean(lanRoom)} onChoose={tile=>commit(selectPatternTile(game,tile))}/></>}
   {game.phase==='round-complete'&&<button type="button" disabled={Boolean(lanRoom)} onClick={()=>commit(advancePatternRound(game))}>다음 라운드</button>}
   {game.phase==='game-complete'&&<button type="button" disabled={Boolean(lanRoom)} onClick={()=>commit(createPatternGame())}>새 게임</button>}
  </section>
  <section className="scoreboard"><div className="section-heading"><h2>현재 점수</h2><span className="frame-tag">완전 일치 보너스 +2점</span></div><ScoreList game={game}/></section>
  <p className="notice" role="status">{lanRoom?'LAN 상태: '+lanStatus+(authority?' · 점수와 게임 상태는 서버에서만 확정됩니다.':' · 서버 초기 상태 대기 중'):'같은 기기 미리보기: '+previewStatus+' LAN 서버와 연결하지 않습니다.'}</p><footer>무료 로컬 운영 · 클라이언트는 점수를 계산하지 않는 LAN 모드</footer>
 </main>;
}
function ControllerPatternRecall(){
 const initialRoom=getRoomCodeFromSearch(window.location.search);
 const [game,setGame]=useState<PatternGameState|null>(null),[connected,setConnected]=useState(false),[mode,setMode]=useState<'preview'|'lan'>(initialRoom?'lan':'preview');
 const [status,setStatus]=useState(initialRoom?'초대 링크의 방 코드를 확인했습니다 · LAN 자동 연결 중':'TV 화면을 같은 기기·브라우저 프로필에서 먼저 열어 주세요.'),[roomInput,setRoomInput]=useState(initialRoom),[lanRoom,setLanRoom]=useState(initialRoom);
 const channelRef=useRef<BroadcastChannel|null>(null),revisionRef=useRef(-1),intentCounter=useRef(0),clientRef=useRef<LanClient|null>(null);
 const pendingAction=useRef<{eventId:string;action:PatternRecallAction;expectedRevision:number}|null>(null),[pendingEventId,setPendingEventId]=useState('');
 const [lanProbe,setLanProbe]=useState<LanProbeState>({api:'checking',origins:[],currentOriginAllowed:null}),[rejectionReason,setRejectionReason]=useState(''),[restoredAfterRestart,setRestoredAfterRestart]=useState(false);
 useEffect(()=>{
  if(mode!=='preview')return;
  if(typeof BroadcastChannel==='undefined'){setStatus('이 브라우저는 미리보기 연결을 지원하지 않습니다.');return;}
  const channel=new BroadcastChannel(CHANNEL);channelRef.current=channel;
  channel.onmessage=(event:MessageEvent<PreviewMessage>)=>{const message=event.data;if(message?.type!=='state'||!Number.isInteger(message.revision)||message.revision<=revisionRef.current)return;
   revisionRef.current=message.revision;setGame(message.state);setConnected(true);setStatus('TV 미리보기 연결됨 · 점수는 TV 화면이 판정합니다.');
  };
  channel.postMessage({type:'hello'} satisfies PreviewMessage);
  return()=>{channel.close();if(channelRef.current===channel)channelRef.current=null;setConnected(false);};
 },[mode]);
 async function refreshLanProbe(){
  setLanProbe(current=>({...current,api:'checking'}));
  try{
   const response=await fetch('/api/lan-info',{headers:{Accept:'application/json'},cache:'no-store'});
   if(!response.ok)throw new Error('lan_info_unavailable');
   const data=await response.json() as {origins?:LanOriginOption[]};
   const reported=parseLanOriginOptions(data.origins);
   const origins=reported.filter(item=>item.shareable===true&&isShareableLanOrigin(item.origin));
   setLanProbe({api:'available',origins,currentOriginAllowed:reported.some(item=>item.origin===window.location.origin)});
  }catch{
   setLanProbe({api:'unavailable',origins:[],currentOriginAllowed:null});
  }
 }
 useEffect(()=>{if(mode==='lan')void refreshLanProbe();},[mode]);
 useEffect(()=>{
  if(mode!=='lan'||!lanRoom)return;
  const client=new LanClient(lanRoom,'controller',(data)=>{
   if(data.type==='joined'){
    setConnected(true);setRejectionReason('');
    const restored= data.recoveryStatus==='restored';setRestoredAfterRestart(restored);
    if(restored)setStatus('호스트 재시작 후 저장된 방 복구 · 컨트롤러 재연결 완료');
    const pending=pendingAction.current;
    if(pending)client.sendPatternRecallAction(pending.action,pending.expectedRevision,pending.eventId);
   }else if(isPatternRecallLanServerMessage(data)&&data.type==='pattern_recall_state'&&isNewPatternRecallRevision(revisionRef.current,data)){
    revisionRef.current=data.revision;setGame(data.state);setConnected(true);setStatus('서버 상태 수신 · 점수와 턴은 호스트가 판정합니다.');
   }else if(data.type==='pattern_recall_ack'){
    const state=String(data.status),eventId=typeof data.eventId==='string'?data.eventId:'';
    if(['committed','replayed','rejected'].includes(state)&&pendingAction.current?.eventId===eventId){pendingAction.current=null;setPendingEventId('');}
    setStatus(state==='committed'?'입력 저장 완료':state==='replayed'?'재연결 후 기존 입력 확인 완료':state==='rejected'?(data.reason==='unassigned_controller_identity'?'TV 호스트의 플레이어 슬롯 배정을 기다리는 중':'입력 거부 · '+String(data.reason||'상태 확인 필요')):state==='error'?'응답 오류 · 재연결 시 같은 event ID로 재시도합니다.':'서버 응답: '+state);
   }else if(data.type==='connection_rejected'){setConnected(false);const reason=String(data.reason||'');setRejectionReason(reason);setStatus('연결 거부 · '+reason);}
  },(next)=>{setStatus(next);if(next!=='연결됨')setConnected(false);if(next==='재연결 대기')setRejectionReason('');});
  clientRef.current=client;client.start();
  return()=>{client.close();if(clientRef.current===client)clientRef.current=null;setConnected(false);};
 },[mode,lanRoom]);
 function connectLan(event:FormEvent){event.preventDefault();const code=roomInput.trim().toUpperCase();if(!/^[A-Z0-9]{4,8}$/.test(code)){setRejectionReason('invalid_room_code');setStatus('방 코드는 영문 대문자와 숫자 4–8자리입니다.');return;}setRejectionReason('');setRestoredAfterRestart(false);revisionRef.current=-1;pendingAction.current=null;setGame(null);setLanRoom(code);}
 function send(action:Intent['action'],tile?:PatternTileId){
  if(mode==='lan'){
   if(!clientRef.current||!connected)return;
   const actionValue:PatternRecallAction=action==='choose'&&tile?{type:'choose',tile}:{type:action==='choose'?'begin':action};
   const expectedRevision=revisionRef.current;
   const eventId=clientRef.current.sendPatternRecallAction(actionValue,expectedRevision);
   if(eventId){pendingAction.current={eventId,action:actionValue,expectedRevision};setPendingEventId(eventId);setStatus('서버에 입력 전송 · 확정 대기 중');}
   return;
  }
  if(!connected||!channelRef.current)return;intentCounter.current+=1;
  channelRef.current.postMessage({type:'intent',id:`preview-${Date.now()}-${intentCounter.current}`,action,...(tile?{tile}:{})} satisfies PreviewMessage);
 }
 useEffect(()=>{
  function key(event:KeyboardEvent){if(!connected||game?.phase!=='input'||!['1','2','3','4'].includes(event.key))return;event.preventDefault();const tile=PATTERN_TILES[Number(event.key)-1];if(tile)send('choose',tile.id);}
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
 },[connected,game,mode]);
 function disconnectLan(){clientRef.current?.close();clientRef.current=null;setLanRoom('');setConnected(false);setGame(null);pendingAction.current=null;setPendingEventId('');setRejectionReason('');setRestoredAfterRestart(false);setStatus('LAN 연결 해제됨');}
 return <main className="controller-shell pattern-controller-shell">
  <header className="controller-header"><div><p className="eyebrow">PHONE CONTROLLER · PATTERN RECALL</p><h1>순서 입력</h1></div><a className="text-link" href="?game=pattern-recall&screen=tv">TV 화면</a></header>
  <section className="controller-card"><div className="mode-switch"><button type="button" className={mode==='preview'?'':'secondary'} onClick={()=>{setMode('preview');setLanRoom('');}}>같은 기기 미리보기</button><button type="button" className={mode==='lan'?'':'secondary'} onClick={()=>{setMode('lan');setConnected(false);setGame(null);}}>Wi-Fi LAN 연결</button></div>
   {mode==='lan'&&<form className="lan-connect" onSubmit={connectLan}><label htmlFor="pattern-room-code">TV 화면의 Pattern Recall 방 코드</label><input id="pattern-room-code" autoComplete="off" maxLength={8} value={roomInput} onChange={event=>setRoomInput(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g,''))} placeholder="예: A7K2P9"/><div className="controls"><button type="submit" disabled={Boolean(lanRoom)}>연결</button><button type="button" className="secondary" onClick={disconnectLan} disabled={!lanRoom}>연결 해제</button></div></form>}
   <p className="pattern-status" role="status" aria-live="polite">{status}</p>
   {mode==='lan'&&<section className="lan-diagnostic-panel" aria-label="LAN 연결 진단">
    <div className="section-heading"><div><h2>LAN 연결 진단</h2><p className="muted">읽기 전용 · 인증 정보와 게임 저장 데이터는 조회하지 않습니다.</p></div><button type="button" className="secondary" disabled={lanProbe.api==='checking'} onClick={()=>void refreshLanProbe()}>주소 다시 확인</button></div>
    <p className="status" role="status">{describeLanDiagnostics({api:lanProbe.api,currentOriginAllowed:lanProbe.currentOriginAllowed,connection:connected?'connected':rejectionReason?'rejected':status==='재연결 대기'?'reconnecting':status==='연결 중'?'connecting':'idle',rejectionReason,restoredAfterRestart})}</p>
    <p className="muted">현재 접속 주소: <code>{window.location.origin}</code></p>
    {lanProbe.api==='available'&&<div className="lan-diagnostic-origins"><strong>호스트가 보고한 공유 가능 주소</strong>{lanProbe.origins.length?<ul>{lanProbe.origins.map(item=><li key={item.origin}><strong>{item.label}</strong> · <code>{item.origin}</code></li>)}</ul>:<p className="muted">공유 가능한 주소가 없습니다. TV 호스트 콘솔에서 실제 인터페이스를 확인하세요.</p>}</div>}
   </section>}
   {!game?<p className="muted">{mode==='lan'?'TV에서 Pattern Recall LAN 방을 만든 뒤 방 코드를 입력하세요.':'TV 화면을 같은 기기·브라우저 프로필에서 먼저 열어 주세요.'}</p>:<>
    <p className="eyebrow">ROUND {game.round} / {game.totalRounds}</p><h2>{game.players[game.activePlayer]?.name??'PLAYER'} · {game.phase==='memorize'?'기억하기':game.phase==='input'?'순서 입력':game.phase==='round-complete'?'라운드 완료':'게임 완료'}</h2>
    <p className="muted">{game.phase==='input'?`${game.input.length} / ${game.sequence.length}개 입력`:game.feedback}</p>
    {game.phase==='memorize'&&<button type="button" disabled={!connected||Boolean(pendingEventId)} onClick={()=>send('begin')}>기억 완료</button>}
    {game.phase==='input'&&<TileButtons disabled={!connected||Boolean(pendingEventId)} onChoose={tile=>send('choose',tile)}/>}
    {game.phase==='round-complete'&&<button type="button" disabled={!connected||Boolean(pendingEventId)} onClick={()=>send('next')}>다음 라운드</button>}
    {game.phase==='game-complete'&&<p className="notice">최종 점수는 서버가 계산하고 TV 화면에 표시합니다.</p>}
    <ScoreList game={game}/>
   </>}
   <p className="status" role="status">{connected?(mode==='lan'?'연결됨 · 서버 권위 LAN':'연결됨 · 동일 기기 미리보기'):'연결 대기 중'}</p>
  </section>
  <p className="notice">입력만 전송합니다. 점수·턴·정답 판정은 Pattern Recall 게임 엔진을 실행하는 호스트 서버가 담당합니다. 재연결 시 미확정 입력은 동일 event ID로 재시도합니다.</p><footer>무료 로컬 컨트롤러</footer>
 </main>;
}
export default function PatternRecallApp({screen}:{screen:'tv'|'controller'}){
 return screen==='controller'?<ControllerPatternRecall/>:<TvPatternRecall/>;
}
