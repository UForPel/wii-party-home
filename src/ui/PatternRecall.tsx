import {useEffect,useRef,useState} from 'react';
import {advancePatternRound,beginPatternRecall,createPatternGame,PATTERN_TILES,selectPatternTile,type PatternGameState,type PatternTileId} from '../game/pattern-recall';
const CHANNEL='wii-party-home-pattern-recall-preview';
type Intent={type:'intent';id:string;action:'begin'|'choose'|'next';tile?:PatternTileId};
type Message=Intent|{type:'hello'}|{type:'state';revision:number;state:PatternGameState};
function TileButtons({disabled,onChoose}:{disabled?:boolean;onChoose:(tile:PatternTileId)=>void}){
 return <div className="pattern-choice-grid" role="group" aria-label="도형 선택">{PATTERN_TILES.map((tile,index)=><button className={`pattern-choice pattern-${tile.color}`} key={tile.id} type="button" disabled={disabled} aria-label={`${index+1}번 ${tile.label}, ${tile.name} 선택`} onClick={()=>onChoose(tile.id)}><strong aria-hidden="true">{tile.glyph}</strong><span>{tile.label} · {tile.name}</span><small>키보드 {index+1}</small></button>)}</div>;
}
function ScoreList({game}:{game:PatternGameState}){
 return <div className="pattern-score-list" aria-label="플레이어 점수">{game.players.map((player,index)=><article className={index===game.activePlayer?'pattern-player active':'pattern-player'} key={player.name+index}><span>{player.name}{index===game.activePlayer&&game.phase!=='game-complete'?' · 현재 차례':''}</span><strong>{player.score}점</strong><small>{player.results.length}라운드 완료</small></article>)}</div>;
}
function TvPatternRecall(){
 const [game,setGame]=useState(()=>createPatternGame()),gameRef=useRef(game),revisionRef=useRef(0),channelRef=useRef<BroadcastChannel|null>(null),seen=useRef(new Set<string>());
 const [previewStatus,setPreviewStatus]=useState('같은 기기·같은 브라우저 프로필의 컨트롤러 탭에서 연결할 수 있습니다.');
 function commit(next:PatternGameState){
  if(next===gameRef.current)return;
  gameRef.current=next;revisionRef.current+=1;setGame(next);
  channelRef.current?.postMessage({type:'state',revision:revisionRef.current,state:next} satisfies Message);
 }
 function applyIntent(message:Intent){
  if(!message.id||seen.current.has(message.id))return;
  seen.current.add(message.id);if(seen.current.size>128){const oldest=seen.current.values().next().value;if(oldest)seen.current.delete(oldest);}
  const current=gameRef.current;
  const next=message.action==='begin'?beginPatternRecall(current):message.action==='next'?advancePatternRound(current):message.tile?selectPatternTile(current,message.tile):current;
  commit(next);
 }
 useEffect(()=>{
  if(typeof BroadcastChannel==='undefined'){setPreviewStatus('이 브라우저는 미리보기 연결을 지원하지 않습니다. TV 화면의 직접 조작을 사용할 수 있습니다.');return;}
  const channel=new BroadcastChannel(CHANNEL);channelRef.current=channel;
  channel.onmessage=(event:MessageEvent<Message>)=>{
   const message=event.data;
   if(message?.type==='hello'){channel.postMessage({type:'state',revision:revisionRef.current,state:gameRef.current} satisfies Message);setPreviewStatus('컨트롤러 미리보기 연결됨 · 같은 기기 전용');}
   else if(message?.type==='intent')applyIntent(message);
  };
  channel.postMessage({type:'state',revision:revisionRef.current,state:gameRef.current} satisfies Message);
  return()=>{channel.close();if(channelRef.current===channel)channelRef.current=null;};
 },[]);
 useEffect(()=>{
  function key(event:KeyboardEvent){if(gameRef.current.phase!=='input'||!['1','2','3','4'].includes(event.key))return;const tile=PATTERN_TILES[Number(event.key)-1];if(tile)commit(selectPatternTile(gameRef.current,tile.id));}
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
 },[]);
 const current=game.players[game.activePlayer],winner=[...game.players].sort((a,b)=>b.score-a.score)[0];
 return <main className="tv-shell pattern-shell">
  <header className="tv-header"><div><p className="eyebrow">ORIGINAL PARTY GAME · 02</p><h1>Pattern Recall</h1><p className="muted">도형과 문자의 순서를 기억하고 차례대로 입력하세요.</p></div><a className="text-link" href="?game=pattern-recall&screen=controller">컨트롤러 화면 열기</a></header>
  <section className="pattern-hero"><div><p className="eyebrow">ROUND {game.round} / {game.totalRounds}</p><h2>{game.phase==='game-complete'?'게임 완료':`${current.name} 차례`}</h2><p className="pattern-status" role="status" aria-live="polite" aria-atomic="true">{game.feedback}</p></div><div className="pattern-phase-tag">{game.phase==='memorize'?'기억하기':game.phase==='input'?'순서 입력':game.phase==='round-complete'?'라운드 결과':'최종 결과'}</div></section>
  <section className="scoreboard pattern-board"><div className="section-heading"><div><h2>기억할 순서</h2><p className="muted">색상, 도형 모양, 문자 표기를 함께 확인하세요.</p></div><span className="frame-tag">{game.sequence.length}개 타일</span></div>
   {game.phase==='memorize'?<div className="pattern-sequence" aria-label="기억할 타일 순서">{game.sequence.map((id,index)=>{const tile=PATTERN_TILES.find(item=>item.id===id)!;return <div className="pattern-sequence-item" key={index}><small>{index+1}</small><div className={`pattern-mark pattern-${tile.color}`}><small>{tile.label}</small><strong aria-hidden="true">{tile.glyph}</strong><span>{tile.name}</span></div></div>;})}</div>
   :game.phase==='input'?<p className="pattern-progress" role="status">입력 진행: {game.input.length} / {game.sequence.length}</p>
   :<p className="pattern-progress">{game.phase==='game-complete'?`우승: ${winner?.name??'—'} · ${winner?.score??0}점`:'모든 플레이어가 이번 라운드를 완료했습니다.'}</p>}
   {game.phase==='memorize'&&<button type="button" onClick={()=>commit(beginPatternRecall(game))}>기억 완료 · 입력 시작</button>}
   {game.phase==='input'&&<><p className="muted">타일 버튼을 누르거나 키보드 1–4를 사용하세요.</p><TileButtons onChoose={tile=>commit(selectPatternTile(game,tile))}/></>}
   {game.phase==='round-complete'&&<button type="button" onClick={()=>commit(advancePatternRound(game))}>다음 라운드</button>}
   {game.phase==='game-complete'&&<button type="button" onClick={()=>commit(createPatternGame())}>새 게임</button>}
  </section>
  <section className="scoreboard"><div className="section-heading"><h2>현재 점수</h2><span className="frame-tag">완전 일치 보너스 +2점</span></div><ScoreList game={game}/></section>
  <p className="notice" role="status">{previewStatus} LAN 방, 서버, 외부 서비스와 연결하지 않습니다.</p><footer>무료 로컬 미리보기 · 볼링 및 기존 LAN 권한과 분리된 게임</footer>
 </main>;
}
function ControllerPatternRecall(){
 const [game,setGame]=useState<PatternGameState|null>(null),[connected,setConnected]=useState(false);
 const [status,setStatus]=useState('TV 화면을 같은 기기·브라우저 프로필에서 먼저 열어 주세요.');
 const channelRef=useRef<BroadcastChannel|null>(null),revisionRef=useRef(-1),intentCounter=useRef(0);
 const controllerId=useRef(globalThis.crypto?.randomUUID?.()??`controller-${Date.now()}-${Math.random().toString(36).slice(2)}`);
 useEffect(()=>{
  if(typeof BroadcastChannel==='undefined'){setStatus('이 브라우저는 미리보기 연결을 지원하지 않습니다. TV 화면에서 직접 조작할 수 있습니다.');return;}
  const channel=new BroadcastChannel(CHANNEL);channelRef.current=channel;
  channel.onmessage=(event:MessageEvent<Message>)=>{const message=event.data;if(message?.type!=='state'||!Number.isInteger(message.revision)||message.revision<=revisionRef.current)return;
   revisionRef.current=message.revision;setGame(message.state);setConnected(true);setStatus('TV 미리보기 연결됨 · 입력 순서와 점수는 TV가 판정합니다.');};
  channel.postMessage({type:'hello'} satisfies Message);
  return()=>{channel.close();if(channelRef.current===channel)channelRef.current=null;};
 },[]);
 function send(action:Intent['action'],tile?:PatternTileId){
  if(!connected||!channelRef.current)return;intentCounter.current+=1;
  channelRef.current.postMessage({type:'intent',id:`${controllerId.current}-${intentCounter.current}`,action,...(tile?{tile}:{})} satisfies Message);
 }
 useEffect(()=>{
  function key(event:KeyboardEvent){if(!connected||game?.phase!=='input'||!['1','2','3','4'].includes(event.key))return;event.preventDefault();const tile=PATTERN_TILES[Number(event.key)-1];if(tile)send('choose',tile.id);}
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
 },[connected,game]);
 return <main className="controller-shell pattern-controller-shell">
  <header className="controller-header"><div><p className="eyebrow">PHONE CONTROLLER · PATTERN RECALL</p><h1>순서 입력</h1></div><a className="text-link" href="?game=pattern-recall&screen=tv">TV 화면</a></header>
  <section className="controller-card"><p className="pattern-status" role="status" aria-live="polite">{status}</p>
   {!game?<p className="muted">TV에서 Pattern Recall을 연 다음 연결을 기다리세요.</p>:<>
    <p className="eyebrow">ROUND {game.round} / {game.totalRounds}</p><h2>{game.players[game.activePlayer]?.name??'PLAYER'} · {game.phase==='memorize'?'기억하기':game.phase==='input'?'순서 입력':game.phase==='round-complete'?'라운드 완료':'게임 완료'}</h2>
    <p className="muted">{game.phase==='input'?`${game.input.length} / ${game.sequence.length}개 입력`:game.feedback}</p>
    {game.phase==='memorize'&&<button type="button" disabled={!connected} onClick={()=>send('begin')}>기억 완료</button>}
    {game.phase==='input'&&<TileButtons disabled={!connected} onChoose={tile=>send('choose',tile)}/>}
    {game.phase==='round-complete'&&<button type="button" disabled={!connected} onClick={()=>send('next')}>다음 라운드</button>}
    {game.phase==='game-complete'&&<p className="notice">최종 점수는 TV 화면에서 확인할 수 있습니다.</p>}
   </>}
   <p className="status" role="status">{connected?'연결됨 · 동일 기기 미리보기':'연결 대기 중'}</p>
  </section>
  <p className="notice">도형과 문자(A–D)를 함께 표시합니다. 버튼은 터치와 키보드 1–4로 조작할 수 있습니다. 별도 스마트폰과 TV 사이의 LAN 통신은 제공하지 않습니다.</p><footer>무료 로컬 컨트롤러 미리보기</footer>
 </main>;
}
export default function PatternRecallApp({screen}:{screen:'tv'|'controller'}){
 return screen==='controller'?<ControllerPatternRecall/>:<TvPatternRecall/>;
}
