import { useEffect, useRef, useState } from 'react';
import { applyRoll, createGame } from '../game/bowling';
import { readMotion, requestMotionPermission } from '../controller/motion';
import { resolveControllerPins } from '../controller/input';
import { LanClient, createRoomCode, isValidRoomCode } from '../network/lan-client';

const CHANNEL = 'wii-party-home-local-preview';
type ControllerMessage = { type: 'roll'; pins: number } | { type: 'reset' };
type LanMessage = { type: string; eventId?: string; pins?: number; status?: string; [key: string]: unknown };

function ControllerScreen() {
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [tilt, setTilt] = useState(0);
  const [touchPins, setTouchPins] = useState(5);
  const [message, setMessage] = useState('터치 조작을 사용할 수 있습니다.');
  const [mode, setMode] = useState<'preview' | 'lan'>('preview');
  const [roomInput, setRoomInput] = useState('');
  const [lanRoom, setLanRoom] = useState('');
  const [lanStatus, setLanStatus] = useState('연결 안 됨');
  const clientRef = useRef<LanClient | null>(null);
  const pins = resolveControllerPins(motionEnabled, tilt, touchPins);

  useEffect(() => {
    if (!motionEnabled) return;
    const handleMotion = (event: DeviceMotionEvent) => {
      const sample = readMotion(event); setTilt(sample.tilt);
      if (sample.shake > 4) setMessage('흔들림 감지됨 · 던지기 버튼을 눌러 투구하세요.');
    };
    window.addEventListener('devicemotion', handleMotion, { passive: true });
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [motionEnabled]);

  useEffect(() => {
    if (!lanRoom) { clientRef.current = null; setLanStatus('연결 안 됨'); return; }
    const client = new LanClient(lanRoom, 'controller', (data: LanMessage) => {
      if (data.type === 'ack') setMessage(data.status === 'duplicate' ? '중복 입력이 서버에서 차단되었습니다.' : data.status === 'delivered' ? 'TV에 입력을 전달했습니다.' : 'TV 입력 전달에 실패했습니다.');
    }, setLanStatus);
    clientRef.current = client;
    client.start();
    return () => { client.close(); if (clientRef.current === client) clientRef.current = null; };
  }, [lanRoom]);

  async function enableMotion() {
    const granted = await requestMotionPermission(); setMotionEnabled(granted);
    setMessage(granted ? '모션 연결됨 · 기울기로 투구 강도를 조절하세요.' : '모션을 사용할 수 없어 터치 조작을 유지합니다.');
  }
  function send(data: ControllerMessage) {
    if (mode === 'preview') {
      if (typeof BroadcastChannel === 'undefined') { setMessage('BroadcastChannel 미지원 · LAN 연결 모드를 사용하세요.'); return; }
      const channel = new BroadcastChannel(CHANNEL); channel.postMessage(data); channel.close();
      setMessage('같은 기기·브라우저 프로필의 TV 미리보기로 입력했습니다.');
      return;
    }
    if (!clientRef.current?.send(data)) setMessage('LAN 연결 중입니다. 연결 완료 후 다시 입력하세요.');
  }
  function connectRoom(event: React.FormEvent) {
    event.preventDefault();
    const code = roomInput.trim().toUpperCase();
    if (!isValidRoomCode(code)) { setMessage('방 코드는 영문 대문자와 숫자 4~8자리입니다.'); return; }
    setLanRoom(code);
  }

  return <main className="controller-shell">
    <header className="controller-header"><div><p className="eyebrow">PHONE CONTROLLER</p><h1>컨트롤러</h1></div><a className="text-link" href="?screen=tv">TV 화면 보기</a></header>
    <section className="controller-card"><p className="eyebrow">CONNECTION MODE</p><div className="mode-switch"><button className={mode === 'preview' ? '' : 'secondary'} onClick={() => setMode('preview')}>같은 기기 미리보기</button><button className={mode === 'lan' ? '' : 'secondary'} onClick={() => setMode('lan')}>Wi-Fi LAN 연결</button></div>
      {mode === 'lan' ? <form className="lan-connect" onSubmit={connectRoom}>
        <label htmlFor="room-code">TV에 표시된 방 코드</label><input id="room-code" autoComplete="off" maxLength={8} value={roomInput} onChange={(event) => setRoomInput(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} placeholder="예: A7K2P9" />
        <div className="controls"><button type="submit" disabled={Boolean(lanRoom)}>연결</button><button type="button" className="secondary" onClick={() => setLanRoom('')} disabled={!lanRoom}>연결 해제</button></div>
        <p className="status" role="status">방 {lanRoom || '—'} · {lanStatus}</p>
      </form> : <p className="notice">미리보기는 같은 기기·같은 브라우저 프로필 안에서만 작동합니다. 다른 스마트폰과 TV는 Wi-Fi LAN 연결 모드를 사용하세요.</p>}
      <p className="eyebrow">PLAYER INPUT</p><h2>볼링 투구</h2>
      <p className="muted">{motionEnabled ? `기울기 ${tilt.toFixed(2)} · 모션 사용 중` : '터치 조작 모드'}</p>
      <div className="pin-value"><strong>{pins}</strong><span>핀 예상 수</span></div>
      <label className="range-label" htmlFor="pin-power">터치 강도</label>
      <input id="pin-power" type="range" min="0" max="10" step="1" value={touchPins} onChange={(event) => setTouchPins(Number(event.target.value))} disabled={motionEnabled} />
      <div className="controls vertical"><button className="secondary" onClick={enableMotion}>{motionEnabled ? '모션 다시 확인' : '모션 권한 켜기'}</button><button onClick={() => send({ type: 'roll', pins })} disabled={mode === 'lan' && lanStatus !== '연결됨'}>던지기</button><button className="secondary" onClick={() => send({ type: 'reset' })} disabled={mode === 'lan' && lanStatus !== '연결됨'}>게임 초기화</button></div>
      <p className="status" role="status">{message}</p>
    </section>
    <p className="notice">모션 센서는 브라우저 권한과 보안 컨텍스트에 따라 사용할 수 없습니다. 권한이 없거나 거부되면 터치 조작을 계속 사용할 수 있습니다.</p>
  </main>;
}

function TvScreen() {
  const [game, setGame] = useState(() => createGame());
  const [localPins, setLocalPins] = useState(5);
  const [lanRoom, setLanRoom] = useState('');
  const [lanStatus, setLanStatus] = useState('연결 안 됨');
  const clientRef = useRef<LanClient | null>(null);
  const seenEvents = useRef(new Set<string>());

  useEffect(() => {
    if (lanRoom) return;
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel(CHANNEL);
    channel.onmessage = (event: MessageEvent<ControllerMessage>) => {
      const data = event.data;
      if (data?.type === 'roll') setGame((current) => applyRoll(current, data.pins));
      else if (data?.type === 'reset') setGame(createGame());
    };
    return () => channel.close();
  }, [lanRoom]);

  useEffect(() => {
    if (!lanRoom) { clientRef.current = null; setLanStatus('연결 안 됨'); return; }
    const client = new LanClient(lanRoom, 'tv', (data) => {
      if (data.type !== 'roll' && data.type !== 'reset') return;
      if (typeof data.eventId !== 'string' || seenEvents.current.has(data.eventId)) return;
      seenEvents.current.add(data.eventId);
      if (seenEvents.current.size > 256) seenEvents.current.delete(seenEvents.current.values().next().value as string);
      if (data.type === 'roll' && typeof data.pins === 'number' && Number.isInteger(data.pins)) setGame((current) => applyRoll(current, data.pins as number));
      else if (data.type === 'reset') setGame(createGame());
    }, setLanStatus);
    clientRef.current = client;
    client.start();
    return () => { client.close(); if (clientRef.current === client) clientRef.current = null; };
  }, [lanRoom]);

  function startLanRoom() { setGame(createGame()); seenEvents.current.clear(); setLanRoom(createRoomCode()); }
  function stopLanRoom() { setLanRoom(''); seenEvents.current.clear(); }

  return <main className="tv-shell">
    <header className="tv-header"><div><p className="eyebrow">TV GAME DISPLAY</p><h1>Wii Party Home</h1></div><a className="text-link" href="?screen=controller">컨트롤러 화면 열기</a></header>
    <section className="lan-room-panel"><div><p className="eyebrow">CROSS-DEVICE WI-FI</p><h2>{lanRoom ? 'LAN 방 연결' : '기기 연결'}</h2><p className="muted">{lanRoom ? `스마트폰에 이 방 코드를 입력하세요 · ${lanStatus}` : '같은 Wi-Fi에 연결된 스마트폰을 초대하세요.'}</p></div>
      {lanRoom ? <><strong className="room-code">{lanRoom}</strong><button className="secondary" onClick={stopLanRoom}>LAN 방 닫기</button></> : <button onClick={startLanRoom}>LAN 방 만들기</button>}
    </section>
    <section className="hero"><div><p className="eyebrow">LOCAL BOWLING</p><h2>🎳 볼링 파티</h2><p className="muted">{game.complete ? '게임 종료' : `${game.frame} 프레임 · ${game.ball}구 · ${game.pins}핀 남음`}</p></div><div className="lane" aria-label="볼링 레인"><div className="pins">🎳</div><div className="ball">●</div></div></section>
    <section className="scoreboard"><div className="section-heading"><h2>점수판</h2><span className="frame-tag">{game.complete ? 'FINAL' : `FRAME ${game.frame} / 10`}</span></div>
      <div className="scores">{game.players.map((player, index) => <article className={index === game.activePlayer && !game.complete ? 'score active' : 'score'} key={player.id}><span>{player.name}</span><strong>{player.score}</strong><small>{index === game.activePlayer && !game.complete ? 'YOUR TURN' : `${player.rolls.length} 투구`}</small></article>)}</div>
    </section>
    <section className="tv-fallback"><div><p className="eyebrow">LOCAL TEST INPUT</p><h2>직접 조작</h2><p className="muted">컨트롤러 연결 전에도 이 화면에서 게임을 진행할 수 있습니다.</p></div>
      <label htmlFor="local-pins">이번 투구 핀 수: {localPins}</label><input id="local-pins" type="range" min="0" max={game.pins} value={Math.min(localPins, game.pins)} onChange={(event) => setLocalPins(Number(event.target.value))} />
      <div className="controls"><button onClick={() => setGame((current) => applyRoll(current, localPins))} disabled={game.complete}>던지기</button><button className="secondary" onClick={() => setGame(createGame())}>다시 시작</button></div>
    </section><footer>무료 정적 웹앱 · LAN 중계기는 신뢰하는 사설 Wi-Fi에서만 사용</footer>
  </main>;
}
export default function App() {
  return new URLSearchParams(window.location.search).get('screen') === 'controller' ? <ControllerScreen /> : <TvScreen />;
}
