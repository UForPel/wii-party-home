import { useState } from 'react';
import { applyRoll, createGame } from '../game/bowling';
import { readMotion, requestMotionPermission } from '../controller/motion';

export default function App() {
  const [game, setGame] = useState(() => createGame());
  const [tilt, setTilt] = useState(0);
  const [motion, setMotion] = useState(false);
  const [lastRoll, setLastRoll] = useState<number | null>(null);

  async function enableMotion() {
    const granted = await requestMotionPermission();
    setMotion(granted);
    if (granted) {
      window.addEventListener('devicemotion', (event) => setTilt(readMotion(event).tilt), { passive: true });
    }
  }

  function roll() {
    const pins = Math.max(0, Math.min(10, Math.round(5 + tilt * 5 + Math.random() * 3)));
    setLastRoll(pins);
    setGame((current) => applyRoll(current, pins));
  }

  return <main className="shell">
    <header><div><p className="eyebrow">FREE BROWSER PARTY GAME</p><h1>Wii Party Home</h1></div><span className="pill">v0.1 · LOCAL DEMO</span></header>
    <section className="hero">
      <div><p className="eyebrow">TV GAME SCREEN</p><h2>🎳 Bowling Party</h2><p className="muted">스마트폰을 컨트롤러로 연결하는 첫 번째 실험실</p></div>
      <div className="lane" aria-label="볼링 레인"><div className="pins">🎳</div><div className="ball">●</div></div>
    </section>
    <section className="scoreboard"><h2>현재 점수</h2><div className="scores">{game.players.map((p, i) => <article className={i === game.activePlayer ? 'score active' : 'score'} key={p.id}><span>{p.name}</span><strong>{p.score}</strong>{i === game.activePlayer && <small>YOUR TURN</small>}</article>)}</div></section>
    <section className="controller">
      <div><p className="eyebrow">PHONE CONTROLLER PREVIEW</p><h2>컨트롤러</h2><p className="muted">기울기: {tilt.toFixed(2)} · {motion ? '모션 연결됨' : '터치 모드'}</p></div>
      <div className="controls"><button className="secondary" onClick={enableMotion}>모션 권한 켜기</button><button onClick={roll}>공 던지기</button><button className="secondary" onClick={() => { setGame(createGame()); setLastRoll(null); }}>다시 시작</button></div>
      {lastRoll !== null && <p role="status">이번 투구: {lastRoll}핀</p>}
    </section>
    <footer>무료 우선 · 센서 데이터는 기기에서 처리 · 네트워크 멀티플레이는 다음 단계</footer>
  </main>;
}