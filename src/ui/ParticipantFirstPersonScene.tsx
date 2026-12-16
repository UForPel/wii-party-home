import { useEffect, useId, useRef, useState } from 'react';
import type { BowlingState } from '../game/bowling';
import { projectParticipantFirstPersonView, type RemoteParticipantIdentity } from './participant-first-person-view';

type ParticipantFirstPersonSceneProps = {
  game: Readonly<BowlingState> | null;
  participant: RemoteParticipantIdentity;
  connectionStatus: string;
  presentation?: 'controller' | 'tv';
  spotlight?: boolean;
};

const connectionMessage = (status: string) => status === '재연결 대기'
  ? 'TV 연결이 끊겼습니다. 재연결을 기다리는 중입니다.'
  : status === '연결 중'
    ? 'TV에 연결하는 중입니다. 동기화된 경기 상태를 기다립니다.'
    : status === '연결됨'
      ? 'TV에서 동기화된 경기 상태를 기다리는 중입니다.'
      : 'TV 연결을 기다리는 중입니다.';

/** A read-only first-person scene for the already-assigned participant on this controller. */
export default function ParticipantFirstPersonScene({
  game,
  participant,
  connectionStatus,
  presentation = 'controller',
  spotlight = false,
}: ParticipantFirstPersonSceneProps) {
  const isTvPresentation = presentation === 'tv';
  const sceneTitleId = useId();
  const connected = connectionStatus === '연결됨';
  const projection = projectParticipantFirstPersonView(connected ? game : null, participant);
  const assignedPlayer = connected && game && participant.playerSlot !== null && Number.isInteger(participant.playerSlot)
    ? game.players[participant.playerSlot]
    : undefined;
  const previousRoll = useRef<{ identity: string; count: number } | null>(null);
  const [acceptedRoll, setAcceptedRoll] = useState<{ identity: string; count: number } | null>(null);
  const participantKey = `${participant.id}:${participant.playerSlot ?? 'unassigned'}`;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const restoreViewportFocusRef = useRef(false);

  useEffect(() => {
    if (!connected || projection.status !== 'ready' || !restoreViewportFocusRef.current) return;
    const activeElement = document.activeElement;
    if (activeElement && activeElement !== document.body && activeElement !== viewportRef.current) {
      restoreViewportFocusRef.current = false;
      return;
    }
    viewportRef.current?.focus({ preventScroll: true });
  }, [connected, projection.status, participantKey]);

  useEffect(() => {
    if (!connected || !assignedPlayer) {
      previousRoll.current = null;
      setAcceptedRoll(null);
      return;
    }

    const count = assignedPlayer.rolls.length;
    const prior = previousRoll.current;
    if (!prior || prior.identity !== participantKey || count < prior.count) {
      previousRoll.current = { identity: participantKey, count };
      setAcceptedRoll(null);
      return;
    }

    if (count > prior.count) setAcceptedRoll({ identity: participantKey, count });
    else setAcceptedRoll(null);
    previousRoll.current = { identity: participantKey, count };
  }, [connected, game, participantKey]);

  if (!connected || projection.status === 'waiting-for-state') {
    return (
      <section className="participant-first-person-scene" data-testid="participant-first-person-scene" data-render-state="waiting" aria-labelledby={sceneTitleId}
        onFocusCapture={(event) => { if (event.target === viewportRef.current) restoreViewportFocusRef.current = true; }}
        onBlurCapture={(event) => {
          const next = event.relatedTarget;
          if (next && next !== document.body && !event.currentTarget.contains(next as Node)) {
            restoreViewportFocusRef.current = false;
          }
        }}
      >
        <div className="section-heading">
          <div><h2 id={sceneTitleId}>{isTvPresentation ? `PLAYER ${participant.playerSlot === null ? '—' : participant.playerSlot + 1} 1인칭 시점` : '내 1인칭 화면'}</h2><p className="muted">TV가 전달한 경기 상태만 표시합니다.</p></div>
          <span className="frame-tag">FIRST PERSON</span>
        </div>
        <p className="participant-scene-status" role="status" aria-live="polite">{connectionMessage(connectionStatus)}</p>
      </section>
    );
  }

  if (projection.status === 'unassigned') {
    return (
      <section className="participant-first-person-scene" data-testid="participant-first-person-scene" data-render-state="unassigned" aria-labelledby={sceneTitleId}
        onFocusCapture={(event) => { if (event.target === viewportRef.current) restoreViewportFocusRef.current = true; }}
        onBlurCapture={(event) => {
          const next = event.relatedTarget;
          if (next && next !== document.body && !event.currentTarget.contains(next as Node)) {
            restoreViewportFocusRef.current = false;
          }
        }}
      >
        <div className="section-heading"><div><h2 id={sceneTitleId}>내 1인칭 화면</h2><p className="muted">참가자 배정을 기다립니다.</p></div><span className="frame-tag">FIRST PERSON</span></div>
        <p className="participant-scene-status" role="status" aria-live="polite">TV에서 이 기기에 플레이어 슬롯을 배정하면 화면이 표시됩니다.</p>
      </section>
    );
  }

  if (projection.status === 'invalid-slot') {
    return (
      <section className="participant-first-person-scene" data-testid="participant-first-person-scene" data-render-state="invalid-slot" aria-labelledby={sceneTitleId}
        onFocusCapture={(event) => { if (event.target === viewportRef.current) restoreViewportFocusRef.current = true; }}
        onBlurCapture={(event) => {
          const next = event.relatedTarget;
          if (next && next !== document.body && !event.currentTarget.contains(next as Node)) {
            restoreViewportFocusRef.current = false;
          }
        }}
      >
        <div className="section-heading"><div><h2 id={sceneTitleId}>내 1인칭 화면</h2><p className="muted">유효한 플레이어 슬롯이 필요합니다.</p></div><span className="frame-tag">FIRST PERSON</span></div>
        <p className="participant-scene-status" role="status">TV 참가자 관리에서 배정을 다시 확인해 주세요.</p>
      </section>
    );
  }

  const { view } = projection;
  const { scene, camera } = view;
  const ownRollAccepted = acceptedRoll?.identity === participantKey && acceptedRoll.count === assignedPlayer?.rolls.length;
  const visiblePins = Math.max(0, Math.min(10, scene.remainingPins));
  const playerCameraOffset = isTvPresentation && game
    ? (view.participant.playerSlot - (game.players.length - 1) / 2) * 3
    : 0;
  return (
    <section
      className={'participant-first-person-scene' + (isTvPresentation ? ' tv-player-first-person-scene' : '') + (isTvPresentation && scene.activeTurn ? ' is-active-turn' : '') + (isTvPresentation && spotlight ? ' is-spotlight' : '')}
      data-testid="participant-first-person-scene"
      data-render-state="ready"
      data-participant-id={view.participant.id}
      data-player-slot={view.participant.playerSlot}
      data-active-turn={scene.activeTurn}
      aria-current={isTvPresentation && scene.activeTurn ? 'true' : undefined}
      aria-labelledby={sceneTitleId}
      onFocusCapture={(event) => { if (event.target === viewportRef.current) restoreViewportFocusRef.current = true; }}
      onBlurCapture={(event) => {
        const next = event.relatedTarget;
        if (next && next !== document.body && !event.currentTarget.contains(next as Node)) {
          restoreViewportFocusRef.current = false;
        }
      }}
    >
      <div className="section-heading">
        <div>
          <h2 id={sceneTitleId}>{isTvPresentation ? `PLAYER ${view.participant.playerSlot + 1} 1인칭 시점` : '내 1인칭 화면'}</h2>
          <p className="muted">{view.participant.name} · {isTvPresentation ? (scene.activeTurn ? '현재 차례' : '대기 중') : `PLAYER ${view.participant.playerSlot + 1}`}</p>
        </div>
        <span className="frame-tag">{isTvPresentation && scene.activeTurn ? 'CURRENT TURN' : 'FIRST PERSON'}</span>
      </div>
      <div
        className="participant-first-person-viewport"
        ref={viewportRef}
        role="group"
        aria-label={`${view.participant.name}의 볼링 1인칭 레인 화면`}
        tabIndex={0}
        data-testid="participant-first-person-viewport"
        data-field-of-view={camera.fieldOfViewDeg}
        data-motion="host-accepted-roll-and-reduced-motion-safe"
        style={{
          '--participant-horizon': `${camera.horizonPercent}%`,
          '--participant-vanishing-x': `${camera.laneVanishingPointXPercent + playerCameraOffset}%`,
        } as React.CSSProperties}
      >
        <div className="participant-scene-sky" aria-hidden="true" />
        <div className="participant-scene-horizon" aria-hidden="true" />
        <div className="participant-scene-lane" aria-hidden="true" />
        <div className="participant-scene-pin-rack" aria-hidden="true">
          {Array.from({ length: visiblePins }, (_, index) => <i key={index} />)}
        </div>
        <span key={scene.ball + ':' + (assignedPlayer?.rolls.length ?? 0)} className={ownRollAccepted ? 'participant-scene-ball is-rolling' : 'participant-scene-ball'} aria-hidden="true">●</span>
        <span className="participant-scene-aim" aria-hidden="true" />
        <div className="participant-scene-hud">
          <span>FRAME {scene.frame} · BALL {scene.ball}</span>
          <strong>{scene.score}점</strong>
        </div>
      </div>
      <div className="participant-scene-footer" role={isTvPresentation ? 'group' : 'status'} aria-live={isTvPresentation ? 'off' : 'polite'} aria-atomic={isTvPresentation ? undefined : 'true'}>
        <strong>{scene.gameComplete ? '경기 종료' : isTvPresentation ? (scene.activeTurn ? '현재 차례' : '대기 중') : scene.turnLabel}</strong>
        <span>{scene.gameComplete ? '경기가 완료되었습니다.' : `남은 핀 ${scene.remainingPins}개`}</span>
        {ownRollAccepted && <span className="participant-scene-roll-feedback">{isTvPresentation ? `PLAYER ${view.participant.playerSlot + 1} 투구가 반영되었습니다.` : '내 투구가 TV에 반영되었습니다.'}</span>}
      </div>
    </section>
  );
}
