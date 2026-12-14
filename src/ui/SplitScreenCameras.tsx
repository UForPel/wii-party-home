import type { CSSProperties } from 'react';

export type SplitScreenPlayer = { id: string; name: string; score: number };

export type PlayerCameraProjection = {
  yawDeg: number;
  panPercent: number;
  pitchDeg: number;
  perspectivePx: number;
  horizonPercent: number;
};

/** Each player gets a distinct, deterministic view transform in its own clipped viewport. */
export function projectPlayerCamera(playerSlot: number): PlayerCameraProjection {
  const side = playerSlot === 0 ? -1 : 1;
  return {
    yawDeg: side * 11,
    panPercent: side * 4,
    pitchDeg: 48,
    perspectivePx: 720,
    horizonPercent: 34,
  };
}

type SplitScreenCamerasProps = {
  players: SplitScreenPlayer[];
  activePlayer: number;
  frame: number;
  ball: number;
  rollSequence: number;
};

export default function SplitScreenCameras({
  players,
  activePlayer,
  frame,
  ball,
  rollSequence,
}: SplitScreenCamerasProps) {
  const visiblePlayers = players.slice(0, 2);
  return (
    <section className="split-screen-cameras" aria-labelledby="split-screen-cameras-title">
      <div className="section-heading">
        <div>
          <h2 id="split-screen-cameras-title">2인 독립 시점</h2>
          <p className="muted">각 플레이어는 별도 카메라 투영과 화면 영역을 사용합니다. 점수와 경기 진행은 기존 TV 게임 상태를 표시합니다.</p>
        </div>
        <span className="frame-tag">DUAL VIEW</span>
      </div>
      <div className="split-screen-cameras-grid">
        {visiblePlayers.map((player, playerSlot) => {
          const camera = projectPlayerCamera(playerSlot);
          const cameraStyle = {
            '--camera-yaw': `${camera.yawDeg}deg`,
            '--camera-pan': `${camera.panPercent}%`,
            '--camera-pitch': `${camera.pitchDeg}deg`,
            '--camera-perspective': `${camera.perspectivePx}px`,
            '--camera-horizon': `${camera.horizonPercent}%`,
          } as CSSProperties;
          const active = activePlayer === playerSlot;
          return (
            <article
              className={`player-camera${active ? ' active' : ''}`}
              key={player.id}
              data-testid="player-camera"
              data-camera-id={player.id}
              data-camera-slot={playerSlot}
              data-camera-yaw={camera.yawDeg}
              aria-label={`PLAYER ${playerSlot + 1} ${player.name} 독립 카메라`}
            >
              <header className="player-camera-header">
                <div>
                  <strong>PLAYER {playerSlot + 1} · {player.name}</strong>
                  <small>{active ? '현재 차례' : '대기 중'} · FRAME {frame} · BALL {ball}</small>
                </div>
                <span>{player.score}점</span>
              </header>
              <div className="split-camera-stage" style={cameraStyle} data-testid="camera-viewport">
                <div className="split-camera-world" data-testid="camera-world">
                  <div className="split-camera-lane" />
                  <div className="split-camera-pins" aria-hidden="true">
                    {Array.from({ length: 10 }, (_, index) => <i key={index} />)}
                  </div>
                  <span
                    key={`${player.id}-${rollSequence}`}
                    className={rollSequence > 0 ? 'split-camera-ball is-rolling' : 'split-camera-ball'}
                    data-testid="camera-ball"
                    aria-hidden="true"
                  >●</span>
                  <span className="split-camera-sightline" aria-hidden="true" />
                </div>
              </div>
              <footer className="player-camera-footer">
                <span>CAMERA {playerSlot + 1} · {camera.yawDeg < 0 ? 'LEFT' : 'RIGHT'} ANGLE</span>
                <span>독립 뷰포트</span>
              </footer>
            </article>
          );
        })}
      </div>
      <p className="split-camera-note">현재 구현은 기존 볼링 레인 표현을 사용하는 독립 2.5D CSS 카메라 뷰입니다. 별도 3D 엔진 카메라나 원격 참가자 first-person 렌더링을 의미하지 않습니다.</p>
    </section>
  );
}
