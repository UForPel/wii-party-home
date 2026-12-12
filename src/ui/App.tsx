import { useEffect, useState } from 'react';
import { applyRoll, createGame } from '../game/bowling';
import { pinsFromTilt, readMotion, requestMotionPermission } from '../controller/motion';
import { resolveControllerPins } from '../controller/input';
const CHANNEL = 'wii-party-home-local-preview';
type ControllerMessage = { type: 'roll'; pins: number } | { type: 'reset' };

function ControllerScreen() {
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [tilt, setTilt] = useState(0);
  const [touchPins, setTouchPins] = useState(5);
  const [message, setMessage] = useState('터치 조작을 사용할 수 있습니다.');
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
  async function enableMotion() {
    const granted = await requestMotionPermission(); setMotionEnabled(granted);
    setMessage(granted ? '모션 연결됨 · 기울기로 투구 강도를 조절하세요.' : '모션을 사용할 수 없어 터치 조작을 유지합니다.');
  }
  function send(data: ControllerMessage) {
    if (typeof BroadcastChannel === 'undefined') { setMessage('BroadcastChannel 미지원 · TV 화면 직접 조작을 이용하세요.'); return; }
    const channel = new BroadcastChannel(CHANNEL); channel.postMessage(data); channel.close();
    setMessage(data.type === 'roll' ? 'TV 미리보기로 투구 입력을 보냈습니다.' : 'TV 미리보기를 초기화했습니다.');
  }
  return <main className="controller-shell">
    <header className="controller-header"><div><p className="eyebrow">PHONE CONTROLLER</p><h1>컨트롤러</h1></div><a className="text-link" href="?screen=tv">TV 화면 보기</a></header>
    <section className="controller-card"><p className="eyebrow">PLAYER INPUT</p><h2>볼링 투구</h2>
      <p className="muted">{motionEnabled ? `기울기 ${tilt.toFixed(2)} · 모션 사용 중` : '터치 조작 모드'}</p>
      <div className="pin-value"><strong>{pins}</strong><span>핀 예상 수</span></div>
      <label className="range-label" htmlFor="pin-power">터치 강도</label>
      <input id="pin-power" type="range" min="0" max="10" step="1" value={touchPins} onChange={(event) => setTouchPins(Number(event.target.value))} disabled={motionEnabled} />
      <div className="controls vertical"><button className="secondary" onClick={enableMotion}>{motionEnabled ? '모션 다시 확인' : '모션 권한 켜기'}</button><button onClick={() => send({ type: 'roll', pins })}>던지기</button><button className="secondary" onClick={() => send({ type: 'reset' })}>게임 초기화</button></div>
      <p className="status" role="status">{message}</p>
    </section>
    <p className="notice">현재 연결은 같은 기기·브라우저 프로필의 TV 탭 미리보기 전용입니다. 별도 스마트폰과 TV 사이 네트워크 연결·QR 페어링은 아직 구현되지 않았습니다.</p>
  </main>;
}
function TvScreen() {
  const [game, setGame] = useState(() => createGame());
  const [localPins, setLocalPins] = useState(5);
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel(CHANNEL);
    channel.onmessage = (event: MessageEvent<ControllerMessage>) => {
      const data = event.data;
      if (data?.type === 'roll') setGame((current) => applyRoll(current, data.pins));
      else if (data?.type === 'reset') setGame(createGame());
    };
    return () => channel.close();
  }, []);
  return <main className="tv-shell">
    <header className="tv-header"><div><p className="eyebrow">TV GAME DISPLAY</p><h1>Wii Party Home</h1></div><a className="text-link" href="?screen=controller">컨트롤러 화면 열기</a></header>
    <section className="hero"><div><p className="eyebrow">LOCAL BOWLING</p><h2>🎳 볼링 파티</h2><p className="muted">{game.complete ? '게임 종료' : `${game.frame} 프레임 · ${game.ball}구 · ${game.pins}핀 남음`}</p></div><div className="lane" aria-label="볼링 레인"><div className="pins">🎳</div><div className="ball">●</div></div></section>
    <section className="scoreboard"><div className="section-heading"><h2>점수판</h2><span className="frame-tag">{game.complete ? 'FINAL' : `FRAME ${game.frame} / 10`}</span></div>
      <div className="scores">{game.players.map((player, index) => <article className={index === game.activePlayer && !game.complete ? 'score active' : 'score'} key={player.id}><span>{player.name}</span><strong>{player.score}</strong><small>{index === game.activePlayer && !game.complete ? 'YOUR TURN' : `${player.rolls.length} 투구`}</small></article>)}</div>
    </section>
    <section className="tv-fallback"><div><p className="eyebrow">LOCAL TEST INPUT</p><h2>직접 조작</h2><p className="muted">컨트롤러 연결 전에도 이 화면에서 게임을 진행할 수 있습니다.</p></div>
      <label htmlFor="local-pins">이번 투구 핀 수: {localPins}</label><input id="local-pins" type="range" min="0" max={game.pins} value={Math.min(localPins, game.pins)} onChange={(event) => setLocalPins(Number(event.target.value))} />
      <div className="controls"><button onClick={() => setGame((current) => applyRoll(current, localPins))} disabled={game.complete}>던지기</button><button className="secondary" onClick={() => setGame(createGame())}>다시 시작</button></div>
    </section><footer>무료 정적 웹앱 · 다른 기기 연결 및 TV 호환성은 별도 검증 필요</footer>
  </main>;
}
export default function App() {
  return new URLSearchParams(window.location.search).get('screen') === 'controller' ? <ControllerScreen /> : <TvScreen />;
}
