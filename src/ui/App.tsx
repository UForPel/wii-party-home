import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { applyRoll, createGame, type BowlingState } from '../game/bowling';
import { describeTenthFrameGuidance, projectBowlingResults, projectBowlingScorecards, type PlayerGameResult } from '../game/scoreboard';
import { readMotion, requestMotionPermission, type MotionSample } from '../controller/motion';
import { calibrateSwing, detectSwing, type SwingCalibration } from '../controller/swing';
import { bowlingMotionAdapter, createMotionAction, type BowlingToolMotion } from '../controller/motion-action';
import { resolveControllerPinsForLimit } from '../controller/input';
import { LanClient, createRoomCode, isValidRoomCode, getSavedTvRoomCode, saveTvRoomCode, clearSavedTvRoomCode } from '../network/lan-client';
import PatternRecallApp from './PatternRecall';
import TvFirstPersonViews from './TvFirstPersonViews';
import ParticipantFirstPersonScene from './ParticipantFirstPersonScene';

const CHANNEL = 'wii-party-home-local-preview';
type ControllerMessage = { type: 'roll'; pins: number };
type Participant = { id: string; name: string; playerSlot: number; connected: boolean };

/** Build a match roster from the TV-assigned contiguous player slots. */
export function projectLanMatchPlayerNames(
  roster: Participant[],
  options: { requireConnected?: boolean; expectedCount?: number } = {},
): string[] | null {
  const { requireConnected = true, expectedCount } = options;
  const participants = roster
    .filter((person) => expectedCount === undefined || person.playerSlot < expectedCount)
    .sort((a, b) => a.playerSlot - b.playerSlot);
  const count = expectedCount ?? participants.length;
  if (count < 2 || count > 8 || participants.length !== count) return null;
  if (participants.some((person, index) => person.playerSlot !== index || (requireConnected && !person.connected))) return null;
  return participants.map((person) => person.name);
}
/** Display-only connectivity cue for the host-authoritative active player. */
export function describeLanTurnConnectivity(
  gameState: Pick<BowlingState, 'activePlayer' | 'complete'> | null,
  roster: Participant[],
  lanStatus: string,
): string {
  if (!gameState) return 'TV 경기 상태를 기다리는 중입니다.';
  if (gameState.complete) return '경기 종료 · 스마트폰 연결 상태 안내가 종료되었습니다.';
  const slot = gameState.activePlayer;
  const participant = roster.find((person) => person.playerSlot === slot);
  if (!participant) return '현재 차례 PLAYER ' + (slot + 1) + ' · 참가자 연결 상태를 확인하고 있습니다.';
  if (lanStatus !== '연결됨') {
    return '연결 복구 중 · 마지막 확인 차례 PLAYER ' + (slot + 1) + ' · ' + participant.name + ' · 최신 연결 상태는 확인 전입니다.';
  }
  return participant.connected
    ? '현재 차례 PLAYER ' + (slot + 1) + ' · ' + participant.name + ' 스마트폰 연결됨.'
    : '현재 차례 PLAYER ' + (slot + 1) + ' · ' + participant.name + ' 스마트폰 연결 끊김 · 재연결을 기다려 주세요. 경기와 점수는 TV에 유지됩니다.';
}

type MatchHistoryEntry = { id: number; results: PlayerGameResult[] };
type PlayerMatchTrend = {
  playerId: string;
  playerName: string;
  matches: Array<{ matchId: number; total: number; rank: number; scoreDelta: number | null; previousRank: number | null }>;
};

/** Groups only identical player-slot and player-name pairs across session history. */
export function projectPlayerMatchTrends(history: MatchHistoryEntry[]): PlayerMatchTrend[] {
  const trends = new Map<string, PlayerMatchTrend>();
  for (const match of [...history].reverse()) {
    for (const result of match.results) {
      const key = JSON.stringify([result.playerId, result.playerName]);
      let trend = trends.get(key);
      if (!trend) {
        trend = { playerId: result.playerId, playerName: result.playerName, matches: [] };
        trends.set(key, trend);
      }
      const previous = trend.matches[trend.matches.length - 1];
      trend.matches.push({
        matchId: match.id, total: result.total, rank: result.rank,
        scoreDelta: previous ? result.total - previous.total : null,
        previousRank: previous ? previous.rank : null,
      });
    }
  }
  return [...trends.values()].filter((trend) => trend.matches.length > 0);
}
type RollFeedback = { kind: 'idle' | 'strike' | 'spare' | 'open' | 'bonus' | 'roll'; text: string; nextTurn: string };
export function describeNextTurn(state: BowlingState): string {
  if (state.complete) return '경기 종료 · 최종 점수와 순위를 확인하세요.';
  const player = state.players[state.activePlayer]?.name ?? '다음 선수';
  return `다음 ${state.ball === 1 ? '차례' : '투구'}: ${player} · ${state.frame}프레임 ${state.ball}구`;
}
export function findAcceptedRoll(previous: BowlingState | null, next: BowlingState): number | null {
  if (!previous || previous.players.length !== next.players.length) return null;
  const changed = next.players.flatMap((player, index) => {
    const prior = previous.players[index];
    return prior && prior.id === player.id && player.rolls.length === prior.rolls.length + 1
      ? [player.rolls[prior.rolls.length]] : [];
  });
  return changed.length === 1 && Number.isInteger(changed[0]) ? changed[0] : null;
}
export function describeRollFeedback(state: BowlingState, pins: number, nextState: BowlingState): RollFeedback {
  const player = state.players[state.activePlayer]?.name ?? '현재 플레이어';
  let kind: RollFeedback['kind'] = 'roll';
  let outcome: string;
  if (state.frame === 10 && state.ball === 3) {
    kind = 'bonus'; outcome = '10프레임 보너스 투구';
  } else if (state.frame === 10 && state.ball === 2 &&
      projectBowlingScorecards(state)[state.activePlayer]?.frames[9]?.marks[0] === 'X') {
    kind = pins === 10 ? 'strike' : 'bonus';
    outcome = pins === 10 ? `10프레임 연속 스트라이크 · ${player}` : '10프레임 스트라이크 보너스 1구';
  } else if (state.frame === 10 && state.ball === 2 && pins === state.pins) {
    kind = 'spare'; outcome = `10프레임 스페어 · ${player}`;
  } else if (state.ball === 1 && pins === 10) {
    kind = 'strike'; outcome = `스트라이크 · ${player} · ${state.frame}프레임`;
  } else if (state.ball === 2 && pins === state.pins) {
    kind = 'spare'; outcome = `스페어 · ${player} · ${state.frame}프레임`;
  } else if (state.ball === 2) {
    kind = 'open'; outcome = `오픈 프레임 · ${player} · ${state.frame}프레임 · 누적 ${10 - state.pins + pins}핀`;
  } else {
    outcome = `${player} · ${state.frame}프레임 첫 투구`;
  }
  return { kind, text: `${outcome} · 이번 투구 ${pins}핀`, nextTurn: describeNextTurn(nextState) };
}

/** Explains controller turn availability without changing host-owned game state. */
export function describeControllerTurnStatus(
  gameState: Pick<BowlingState, 'activePlayer' | 'complete'> | null,
  playerSlot: number | null,
): string {
  if (!gameState) return 'TV 게임 상태를 기다리는 중입니다. TV에서 참가자 배정을 마치고 경기를 시작하면 투구할 수 있습니다.';
  if (gameState.complete) return '경기 종료 · TV에서 재경기를 시작하면 다시 투구할 수 있습니다.';
  const activePlayer = gameState.activePlayer + 1;
  if (playerSlot === null) {
    return '내 기기가 아직 플레이어 슬롯에 배정되지 않았습니다. TV 참가자 관리에서 배정해 주세요. 현재 PLAYER ' + activePlayer + ' 차례입니다.';
  }
  const assignedPlayer = playerSlot + 1;
  if (gameState.activePlayer === playerSlot) {
    return 'PLAYER ' + assignedPlayer + ' 차례 · 내 차례입니다. 지금 투구할 수 있습니다.';
  }
  return '현재 PLAYER ' + activePlayer + ' 차례입니다. 내 배정은 PLAYER ' + assignedPlayer + '입니다. 차례를 기다려 주세요.';
}

/** Display-only explanation of why the LAN controller can or cannot roll. */
export function describeControllerRollAvailability(
  gameState: Pick<BowlingState, 'activePlayer' | 'complete'> | null,
  playerSlot: number | null,
  lanStatus: string,
  rollPending: boolean,
): string {
  if (lanStatus !== '연결됨') return '투구 불가 · TV 연결이 필요합니다. 방 코드를 확인하고 Wi-Fi LAN 연결을 완료해 주세요.';
  if (rollPending) return '투구 대기 · 이전 투구가 TV에 반영되고 있습니다. 점수판 갱신을 기다려 주세요.';
  if (!gameState) return '투구 불가 · TV 경기 상태를 기다리는 중입니다. TV에서 참가자 배정과 경기 시작을 완료해 주세요.';
  if (gameState.complete) return '투구 종료 · 경기가 끝났습니다. TV에서 재경기를 시작해 주세요.';
  if (playerSlot === null) return '투구 불가 · 내 기기가 선수로 배정되지 않았습니다. TV 참가자 관리에서 PLAYER 슬롯을 배정해 주세요.';
  if (gameState.activePlayer !== playerSlot) return '대기 중 · PLAYER ' + (gameState.activePlayer + 1) + ' 차례입니다. 내 차례가 되면 투구 버튼이 활성화됩니다.';
  return '내 차례 · PLAYER ' + (playerSlot + 1) + '입니다. 핀 수를 확인하고 투구 버튼을 눌러 주세요.';
}

function ControllerScreen() {
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [tilt, setTilt] = useState(0);
  const [swingCalibration, setSwingCalibration] = useState<SwingCalibration | null>(null);
  const [calibrating, setCalibrating] = useState(false);
  const [calibrationCount, setCalibrationCount] = useState(0);
  const [swingStatus, setSwingStatus] = useState('준비 자세 보정 필요');
  const [toolMotion, setToolMotion] = useState<BowlingToolMotion | null>(null);
  const [toolMotionSequence, setToolMotionSequence] = useState(0);
  const calibrationSamplesRef = useRef<MotionSample[]>([]);
  const lastSwingAtRef = useRef(Number.NEGATIVE_INFINITY);
  const [touchPins, setTouchPins] = useState(5);
  const [message, setMessage] = useState('터치 조작을 사용할 수 있습니다.');
  const [mode, setMode] = useState<'preview' | 'lan'>('preview');
  const [roomInput, setRoomInput] = useState('');
  const [lanRoom, setLanRoom] = useState('');
  const [lanStatus, setLanStatus] = useState('연결 안 됨');
  const participantIdRef = useRef('');
  const joinedRef = useRef(false);
  const gameRevisionRef = useRef(-1);
  const [playerSlot, setPlayerSlot] = useState<number | null>(null);
  const [gameState, setGameState] = useState<BowlingState | null>(null);
  const gameStateRef = useRef<BowlingState | null>(null);
  const [controllerRollFeedback, setControllerRollFeedback] = useState<RollFeedback>({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' });
  const [rollPending, setRollPending] = useState(false);
  const rollPendingRef = useRef(false);
  const [roster, setRoster] = useState<Participant[]>([]);
  const clientRef = useRef<LanClient | null>(null);
  const pins = resolveControllerPinsForLimit(motionEnabled, tilt, touchPins, gameState?.pins ?? 10);
  const myTurn = playerSlot !== null && gameState?.activePlayer === playerSlot && !gameState.complete;
  const rollUnavailable = lanStatus !== '연결됨' || !myTurn || rollPending;

  useEffect(() => {
    if (!motionEnabled) return;
    const handleMotion = (event: DeviceMotionEvent) => {
      const sample = readMotion(event);
      setTilt(sample.tilt);
      if (calibrating) {
        const samples = [...calibrationSamplesRef.current, sample];
        calibrationSamplesRef.current = samples;
        setCalibrationCount(samples.length);
        if (samples.length >= 12) {
          const baseline = calibrateSwing(samples);
          setSwingCalibration(baseline);
          setCalibrating(false);
          setCalibrationCount(0);
          setSwingStatus(baseline ? '준비 자세 보정 완료 · 스윙 인식 준비됨' : '보정 실패 · 다시 시도하세요');
          setMessage(baseline ? '보정 완료 · 동적 스윙이 감지되면 현재 투구 입력을 전달합니다.' : '센서 샘플이 부족해 보정하지 못했습니다.');
        }
        return;
      }
      if (!swingCalibration) return;
      const swing = detectSwing(sample, swingCalibration);
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (!swing || now - lastSwingAtRef.current < 700) return;
      lastSwingAtRef.current = now;
      setSwingStatus(`스윙 감지 · ${swing.axis.toUpperCase()}축 ${swing.direction > 0 ? '+' : '−'} 방향`);
      const action = { gameId: 'bowling' as const, toolId: 'ball' as const, ...createMotionAction(swing) };
      setToolMotion(bowlingMotionAdapter.project(action));
      setToolMotionSequence((sequence) => sequence + 1);
      send({ type: 'roll', pins: Math.min(pins, gameState?.pins ?? 10) });
    };
    window.addEventListener('devicemotion', handleMotion, { passive: true });
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [motionEnabled, calibrating, swingCalibration, pins, gameState?.pins, mode, myTurn, lanStatus]);

  useEffect(() => {
    if (!lanRoom) { clientRef.current = null; setLanStatus('연결 안 됨'); setPlayerSlot(null); gameStateRef.current = null; setGameState(null); setControllerRollFeedback({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' }); setRoster([]); return; }
    const client = new LanClient(lanRoom, 'controller', (data) => {
      if (data.type === 'joined') {
        joinedRef.current = true;
        const previousParticipantId = participantIdRef.current;
        participantIdRef.current = String(data.participantId || '');
        const sameParticipant = previousParticipantId !== '' && previousParticipantId === participantIdRef.current;
        gameRevisionRef.current = Number.isInteger(data.stateRevision) ? Number(data.stateRevision) : 0;
        const pendingRoll = data.pendingRoll && typeof data.pendingRoll === 'object'
          ? data.pendingRoll as { playerId?: string } : null;
        const ownPendingRoll = pendingRoll?.playerId === participantIdRef.current;
        rollPendingRef.current = ownPendingRoll;
        setRollPending(ownPendingRoll);
        if (ownPendingRoll) setMessage('이전 투구가 호스트에 보존되어 TV 반영을 기다립니다.');
        setPlayerSlot(typeof data.playerSlot === 'number' && Number.isInteger(data.playerSlot) ? data.playerSlot : null);
        if (Array.isArray(data.roster)) setRoster(data.roster as Participant[]);
        const joinedState = data.gameState && typeof data.gameState === 'object' ? data.gameState as BowlingState : null;
        const previousState = gameStateRef.current;
        const acceptedPins = sameParticipant && joinedState ? findAcceptedRoll(previousState, joinedState) : null;
        if (acceptedPins !== null && previousState && joinedState) {
          setControllerRollFeedback(describeRollFeedback(previousState, acceptedPins, joinedState));
          if (!ownPendingRoll) setMessage('연결 복구 · 끊긴 동안 반영된 투구 결과를 동기화했습니다.');
        } else if (!sameParticipant) {
          setControllerRollFeedback({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' });
        }
        gameStateRef.current = joinedState;
        setGameState(joinedState);
      } else if (data.type === 'roster' && Array.isArray(data.roster)) {
        const next = data.roster as Participant[]; setRoster(next);
        if (joinedRef.current) {
          const mine = next.find((entry) => entry.id === participantIdRef.current);
          setPlayerSlot(mine ? mine.playerSlot : null);
        }
      } else if (data.type === 'game_state' && data.state && Number.isInteger(data.revision) &&
          Number(data.revision) > gameRevisionRef.current) {
        gameRevisionRef.current = Number(data.revision);
        const nextState = data.state as BowlingState;
        const previousState = gameStateRef.current;
        const acceptedPins = findAcceptedRoll(previousState, nextState);
        if (acceptedPins !== null && previousState) setControllerRollFeedback(describeRollFeedback(previousState, acceptedPins, nextState));
        else if (previousState && (previousState.players.length !== nextState.players.length ||
            nextState.players.some((player, index) => player.id !== previousState.players[index]?.id ||
              player.rolls.length < (previousState.players[index]?.rolls.length ?? 0)))) {
          setControllerRollFeedback({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' });
        }
        gameStateRef.current = nextState;
        setGameState(nextState);
        if (rollPendingRef.current) {
          rollPendingRef.current = false;
          setRollPending(false);
          setMessage('투구 결과가 TV 화면에 반영되었습니다.');
        }
      } else if (data.type === 'ack') {
        if (data.status === 'delivered' || data.status === 'duplicate') {
          setMessage(data.status === 'delivered'
            ? 'TV가 투구를 받았습니다. 점수판과 시점 갱신을 기다리는 중입니다.'
            : '중복 투구 확인 · 기존 투구의 TV 반영을 기다리는 중입니다.');
        } else {
          rollPendingRef.current = false;
          setRollPending(false);
          setMessage(data.reason === 'checkpoint_write_failed'
            ? '호스트 저장 장치에 기록하지 못해 투구를 전달하지 않았습니다.'
            : '투구가 승인되지 않았습니다. 내 차례와 연결 상태를 확인하세요.');
        }
      }
      else if (data.type === 'connection_rejected') setMessage('이미 연결된 브라우저 프로필이거나 방에 참가할 수 없습니다. 다른 탭을 닫거나 TV의 방 상태를 확인하세요.');
    }, (status) => {
      setLanStatus(status);
      if (status !== '연결됨') {
        joinedRef.current = false;
        gameRevisionRef.current = -1;
        // Keep the last host-confirmed snapshot visible while input remains disabled.
        // The next joined message replaces it with the authoritative current snapshot.
      }
    });
    clientRef.current = client; client.start();
    return () => { client.close(); if (clientRef.current === client) clientRef.current = null; };
  }, [lanRoom]);

  async function enableMotion() {
    const granted = await requestMotionPermission();
    setMotionEnabled(granted);
    if (granted) {
      setSwingCalibration(null);
      setCalibrating(false);
      setSwingStatus('준비 자세 보정 필요');
      setMessage('모션 연결됨 · 먼저 준비 자세 보정을 진행하세요.');
    } else {
      setSwingCalibration(null);
      setCalibrating(false);
      setMessage('모션을 사용할 수 없어 터치 조작을 유지합니다.');
    }
  }
  function startSwingCalibration() {
    setToolMotion(null);
    calibrationSamplesRef.current = [];
    setCalibrationCount(0);
    setSwingCalibration(null);
    setCalibrating(true);
    setSwingStatus('준비 자세 샘플 수집 중');
    setMessage('평소 준비 자세로 움직임 없이 유지하세요. 센서 샘플 12개를 모읍니다.');
  }
  function useTouchControls() {
    setToolMotion(null);
    setMotionEnabled(false);
    setSwingCalibration(null);
    setCalibrating(false);
    setCalibrationCount(0);
    calibrationSamplesRef.current = [];
    setSwingStatus('터치 조작 모드');
    setMessage('터치 조작 모드로 전환했습니다.');
  }
  function send(data: ControllerMessage) {
    if (mode === 'preview') {
      if (typeof BroadcastChannel === 'undefined') { setMessage('BroadcastChannel 미지원 · LAN 연결 모드를 사용하세요.'); return; }
      const channel = new BroadcastChannel(CHANNEL); channel.postMessage(data); channel.close();
      setMessage('같은 기기·브라우저 프로필의 TV 미리보기로 입력했습니다.'); return;
    }
    if (rollPendingRef.current) { setMessage('이전 투구가 TV 화면에 반영되기를 기다려 주세요.'); return; }
    if (!myTurn) { setMessage('현재 내 플레이어 차례가 아닙니다.'); return; }
    if (clientRef.current?.send(data)) {
      rollPendingRef.current = true;
      setRollPending(true);
      setMessage('투구 입력을 전달했습니다. TV 화면 반영을 기다리는 중입니다.');
    } else setMessage('LAN 연결 중입니다. 연결 완료 후 다시 입력하세요.');
  }
  function connectRoom(event: React.FormEvent) {
    event.preventDefault(); const code = roomInput.trim().toUpperCase();
    if (!isValidRoomCode(code)) { setMessage('방 코드는 영문 대문자와 숫자 4~8자리입니다.'); return; }
    setLanRoom(code);
  }
  const assigned = playerSlot === null ? '배정 대기' : 'PLAYER ' + (playerSlot + 1);
  const ownParticipant = roster.find((entry) => entry.id === participantIdRef.current);
  const firstPersonIdentity = {
    id: participantIdRef.current || 'pending-controller',
    name: ownParticipant?.name || '내 기기',
    playerSlot,
  };
  return <main className="controller-shell">
    <header className="controller-header"><div><p className="eyebrow">PHONE CONTROLLER</p><h1>컨트롤러</h1></div><a className="text-link" href="?screen=tv">TV 화면 보기</a></header>
    <section className="controller-card"><p className="eyebrow">CONNECTION MODE</p><div className="mode-switch"><button className={mode === 'preview' ? '' : 'secondary'} onClick={() => setMode('preview')} disabled={Boolean(lanRoom)} aria-describedby={lanRoom ? 'controller-mode-guidance' : undefined}>같은 기기 미리보기</button><button className={mode === 'lan' ? '' : 'secondary'} onClick={() => setMode('lan')}>Wi-Fi LAN 연결</button></div>
      {lanRoom && <p className="controller-mode-guidance" id="controller-mode-guidance">LAN 연결 중에는 입력 경로가 섞이지 않도록 미리보기 전환을 잠급니다. 먼저 ‘연결 해제’를 눌러 LAN 세션을 종료한 뒤 전환하세요.</p>}
      {mode === 'lan' ? <form className="lan-connect" onSubmit={connectRoom}>
        <label htmlFor="room-code">TV에 표시된 방 코드</label><input id="room-code" autoComplete="off" maxLength={8} value={roomInput} onChange={(event) => setRoomInput(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} placeholder="예: A7K2P9" />
        <div className="controls"><button type="submit" disabled={Boolean(lanRoom)}>연결</button><button type="button" className="secondary" onClick={() => setLanRoom('')} disabled={!lanRoom}>연결 해제</button></div>
        <p className="status" role="status">방 {lanRoom || '—'} · {lanStatus} · {assigned}</p>
        <p className="notice controller-turn-status">{gameState ? (lanStatus === '연결됨' ? '' : '연결 복구 중 · 마지막 확인 상태: ') + gameState.frame + '프레임 · ' + gameState.ball + '구 · ' + describeControllerTurnStatus(gameState, playerSlot) : describeControllerTurnStatus(null, playerSlot)}</p>
        {gameState && <p className="notice lan-active-player-status" role="status" aria-live="polite">{describeLanTurnConnectivity(gameState, roster, lanStatus)}</p>}
        <p className="controller-roll-guidance" id="controller-roll-guidance" role="status" aria-live="polite" aria-atomic="true">{describeControllerRollAvailability(gameState, playerSlot, lanStatus, rollPending)}</p>
        {roster.length > 0 && <p className="muted">참가자 {roster.length}명 · {roster.find((p) => p.id === participantIdRef.current)?.name || '내 기기'}{lanStatus === '연결됨' ? ' · 명단 동기화됨' : ' · 마지막 확인 명단 · 연결 복구 중'}</p>}
      </form> : <p className="notice">미리보기는 같은 기기·같은 브라우저 프로필 안에서만 작동합니다. 다른 스마트폰과 TV는 Wi-Fi LAN 연결 모드를 사용하세요.</p>}
      {mode === 'lan' && lanRoom && <ParticipantFirstPersonScene game={gameState} participant={firstPersonIdentity} connectionStatus={lanStatus} />}
      {mode === 'lan' && controllerRollFeedback.kind !== 'idle' && <div className="controller-roll-result" aria-label="최근 투구 결과">
        <p className={`roll-feedback ${controllerRollFeedback.kind}`} role="status" aria-live="polite" aria-atomic="true">{controllerRollFeedback.text}</p>
        <p className="next-turn-cue controller-next-turn" role="status" aria-live="polite">{controllerRollFeedback.nextTurn}</p>
      </div>}
      <p className="eyebrow">PLAYER INPUT</p><h2>볼링 투구</h2>
      <p className="muted">{motionEnabled ? '기울기 ' + tilt.toFixed(2) + ' · ' + (calibrating ? '준비 자세 보정 ' + calibrationCount + '/12' : swingCalibration ? '스윙 인식 준비 완료' : '준비 자세 보정 필요') : '터치 조작 모드'}</p>
      {motionEnabled && <p className="motion-status" role="status" aria-live="polite">{swingStatus}</p>}
      {motionEnabled && <div className="motion-tool-preview" role="group" aria-label="볼링 도구 움직임 미리보기">
        <div className="motion-tool-track"><span key={toolMotionSequence} data-testid="motion-tool-preview" className="motion-tool-ball" style={{
          '--motion-x': `${toolMotion?.translateX ?? 0}px`,
          '--motion-y': `${toolMotion?.translateY ?? 0}px`,
          '--motion-scale': toolMotion?.scale ?? 1,
          animationDuration: `${toolMotion?.durationMs ?? 420}ms`,
        } as CSSProperties}>●</span></div>
        <p className="motion-tool-caption">{toolMotion ? `도구 반응 · ${toolMotion.direction.x ? 'X' : toolMotion.direction.y ? 'Y' : 'Z'}축 · 속도 ${Math.round(toolMotion.speed * 100)}% · 강도 ${Math.round(toolMotion.intensity * 100)}%` : '스윙을 감지하면 방향·속도·강도가 도구 움직임에 반영됩니다.'}</p>
      </div>}
      <div className="pin-value"><strong>{pins}</strong><span>핀 예상 수</span></div>
      <label className="range-label" htmlFor="pin-power">터치 강도</label>
      <input id="pin-power" type="range" min="0" max={gameState?.pins ?? 10} step="1" value={Math.min(touchPins, gameState?.pins ?? 10)} onChange={(event) => setTouchPins(Number(event.target.value))} disabled={motionEnabled} />
      <div className="controls vertical"><button className="secondary" onClick={motionEnabled ? useTouchControls : enableMotion}>{motionEnabled ? '터치 조작으로 전환' : '모션 권한 켜기'}</button><button className="secondary" onClick={startSwingCalibration} disabled={!motionEnabled || calibrating}>{calibrating ? '준비 자세 보정 중 ' + calibrationCount + '/12' : '준비 자세 보정'}</button><button aria-describedby={mode === 'lan' ? 'controller-roll-guidance' : undefined} onClick={() => send({ type: 'roll', pins: Math.min(pins, gameState?.pins ?? 10) })} disabled={mode === 'lan' && rollUnavailable}>{mode === 'lan' && rollPending ? 'TV 반영 대기 중…' : '터치로 던지기'}</button></div>
      <p className="status" role="status">{message}</p>
    </section>
    <p className="notice">모션 센서는 브라우저 권한과 보안 컨텍스트에 따라 사용할 수 없습니다. 권한이 없거나 거부되면 터치 조작을 계속 사용할 수 있습니다.</p>
  </main>;
}

function TvScreen() {
  const [game, setGame] = useState(() => createGame());
  // Session-only, read-only history. It never enters checkpoint or LAN payloads.
  const [matchHistory, setMatchHistory] = useState<MatchHistoryEntry[]>([]);
  const recordedCompleteRef = useRef(false);
  const nextMatchIdRef = useRef(1);
  const [localPins, setLocalPins] = useState(5);
  const [rollSequence, setRollSequence] = useState(0);
  // Presentation-only feedback; never consumed by bowling rules or LAN messages.
  const [lastRollPins, setLastRollPins] = useState(0);
  const [lastRollFeedback, setLastRollFeedback] = useState<RollFeedback>({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' });
  const [lanRoom, setLanRoom] = useState(() => getSavedTvRoomCode());
  const [lanMatchStarted, setLanMatchStarted] = useState(false);
  const [recoveryNotice, setRecoveryNotice] = useState('');
  const [gameRevision, setGameRevision] = useState(0);
  const gameRef = useRef(game);
  const revisionRef = useRef(0);
  const syncRevisionRef = useRef(0);
  const appliedEventIdRef = useRef<string | undefined>(undefined);
  const pendingRollEventIdRef = useRef<string | undefined>(undefined);
  const [lanStatus, setLanStatus] = useState('연결 안 됨');
  const [roster, setRoster] = useState<Participant[]>([]);
  const clientRef = useRef<LanClient | null>(null);
  const seenEvents = useRef(new Set<string>());
  const rematchFocusPending = useRef(false);
  const rollButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!game.complete) {
      recordedCompleteRef.current = false;
      return;
    }
    if (recordedCompleteRef.current) return;
    recordedCompleteRef.current = true;
    const results = projectBowlingResults(game);
    if (results.length > 0) {
      const entry = { id: nextMatchIdRef.current++, results };
      setMatchHistory((current) => [entry, ...current].slice(0, 20));
    }
  }, [game]);

  useEffect(() => {
    if (!game.complete && rematchFocusPending.current) {
      rematchFocusPending.current = false;
      rollButtonRef.current?.focus();
    }
  }, [game.complete]);

  useEffect(() => {
    if (lanRoom || typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel(CHANNEL);
    channel.onmessage = (event: MessageEvent<ControllerMessage>) => {
      const data = event.data;
      if (data?.type === 'roll' && Number.isInteger(data.pins) && data.pins >= 0 && data.pins <= 10) {
        const current = gameRef.current;
        const next = applyRoll(current, data.pins);
        gameRef.current = next; setGame(next);
        setLastRollFeedback(describeRollFeedback(current, data.pins, next));
        setLastRollPins(data.pins);
        setRollSequence((current) => current + 1);
      }
    };
    return () => channel.close();
  }, [lanRoom]);

  useEffect(() => {
    if (!lanRoom) { clientRef.current = null; setLanStatus('연결 안 됨'); setRoster([]); return; }
    const client = new LanClient(lanRoom, 'tv', (data) => {
      if (data.type === 'joined' || data.type === 'roster') {
        if (Array.isArray(data.roster)) setRoster(data.roster as Participant[]);
        if (data.type === 'joined') {
          seenEvents.current.clear();
          const serverRevision = typeof data.stateRevision === 'number' && Number.isInteger(data.stateRevision) ? data.stateRevision : 0;
          revisionRef.current = serverRevision; syncRevisionRef.current = serverRevision;
          appliedEventIdRef.current = undefined; pendingRollEventIdRef.current = undefined; setGameRevision(serverRevision);
          const hasSavedMatch = Boolean(data.gameState && typeof data.gameState === 'object');
          const restored = hasSavedMatch ? data.gameState as BowlingState : createGame();
          gameRef.current = restored; setGame(restored); setLanMatchStarted(hasSavedMatch);
          if (data.pendingRoll && typeof data.pendingRoll === 'object') {
            const pending = data.pendingRoll as { eventId?: string; pins?: number; playerSlot?: number };
            if (typeof pending.eventId === 'string' && Number.isInteger(pending.pins) &&
                pending.playerSlot === restored.activePlayer && Number(pending.pins) >= 0 && Number(pending.pins) <= restored.pins) {
              const next = applyRoll(restored, Number(pending.pins));
              gameRef.current = next; setGame(next);
              setLastRollFeedback(describeRollFeedback(restored, Number(pending.pins), next));
              setLastRollPins(Number(pending.pins)); seenEvents.current.add(pending.eventId);
              appliedEventIdRef.current = pending.eventId; pendingRollEventIdRef.current = pending.eventId;
              revisionRef.current = serverRevision + 1; setGameRevision(serverRevision + 1);
            }
          }
          setRecoveryNotice(data.recoveryStatus === 'rejected'
            ? '이전 체크포인트가 손상되어 격리되었습니다. 빈 게임 상태로 복구했습니다.'
            : data.recoveryStatus === 'restored'
              ? '로컬 체크포인트에서 게임과 참가자 정보를 복원했습니다.'
              : '');
        }
      } else if (data.type === 'roll') {
        if (typeof data.eventId !== 'string' || seenEvents.current.has(data.eventId)) return;
        const current = gameRef.current;
        if (data.playerSlot !== current.activePlayer || !Number.isInteger(data.pins) ||
            Number(data.pins) < 0 || Number(data.pins) > current.pins || current.complete) return;
        seenEvents.current.add(data.eventId);
        if (seenEvents.current.size > 256) seenEvents.current.delete(seenEvents.current.values().next().value as string);
        const next = applyRoll(current, Number(data.pins));
        gameRef.current = next; setGame(next);
        setLastRollFeedback(describeRollFeedback(current, Number(data.pins), next));
        setLastRollPins(Number(data.pins)); setRollSequence((current) => current + 1);
        appliedEventIdRef.current = data.eventId; pendingRollEventIdRef.current = data.eventId;
        revisionRef.current += 1; setGameRevision(revisionRef.current);
      } else if (data.type === 'connection_rejected') {
        setRecoveryNotice(data.reason === 'room_closed' ? 'TV에서 LAN 방을 닫았습니다.' : '호스트가 연결을 거부했습니다. 같은 브라우저 프로필의 다른 TV 연결 또는 방 상태를 확인하세요.');
      } else if (data.type === 'room_closed') {
        setRecoveryNotice('TV에서 LAN 방을 닫았습니다.');
      } else if (data.type === 'host_ack' && data.command === 'state_sync') {
        if (data.status === 'synced') {
          pendingRollEventIdRef.current = undefined; appliedEventIdRef.current = undefined;
        } else if (data.status === 'rejected' && typeof data.revision === 'number') {
          const serverRevision = data.revision;
          revisionRef.current = serverRevision; syncRevisionRef.current = serverRevision;
          appliedEventIdRef.current = undefined; pendingRollEventIdRef.current = undefined;
          const hasSavedMatch = Boolean(data.gameState && typeof data.gameState === 'object');
          const restored = hasSavedMatch ? data.gameState as BowlingState : createGame();
          gameRef.current = restored; setGame(restored); setLanMatchStarted(hasSavedMatch);
          if (data.reason === 'checkpoint_write_failed') {
            setRecoveryNotice('저장 장치 기록에 실패했습니다. 진행 상태를 보존했고, 저장 복구 후 TV 화면을 다시 연결하세요.');
            const failedPending = data.pendingRoll as { eventId?: string } | null;
            if (failedPending && typeof failedPending.eventId === 'string') pendingRollEventIdRef.current = failedPending.eventId;
            setGameRevision(serverRevision);
            return;
          }
          let nextRevision = serverRevision;
          if (data.pendingRoll && typeof data.pendingRoll === 'object') {
            const pending = data.pendingRoll as { eventId?: string; pins?: number; playerSlot?: number };
            if (typeof pending.eventId === 'string' && Number.isInteger(pending.pins) &&
                pending.playerSlot === restored.activePlayer && Number(pending.pins) >= 0 && Number(pending.pins) <= restored.pins) {
              const next = applyRoll(restored, Number(pending.pins));
              gameRef.current = next; setGame(next);
              setLastRollFeedback(describeRollFeedback(restored, Number(pending.pins), next));
              appliedEventIdRef.current = pending.eventId;
              pendingRollEventIdRef.current = pending.eventId; nextRevision += 1;
            }
          }
          revisionRef.current = nextRevision; setGameRevision(nextRevision);
        }
      }
    }, setLanStatus);
    clientRef.current = client; client.start();
    return () => { client.close(); if (clientRef.current === client) clientRef.current = null; };
  }, [lanRoom]);

  useEffect(() => {
    if (lanRoom && lanMatchStarted && lanStatus === '연결됨' && gameRevision > syncRevisionRef.current) {
      const payload = { type: 'state_sync' as const, state: game, revision: gameRevision,
        ...(appliedEventIdRef.current ? { appliedEventId: appliedEventIdRef.current } : {}) };
      if (clientRef.current?.sendHost(payload)) syncRevisionRef.current = gameRevision;
    }
  }, [game, gameRevision, lanMatchStarted, lanRoom, lanStatus]);

  function startLanRoom() {
    seenEvents.current.clear();
    const code = createRoomCode();
    saveTvRoomCode(code);
    const next = createGame();
    gameRef.current = next; setGame(next); setLanMatchStarted(false); setLastRollPins(0); setLastRollFeedback({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' });
    setLanRoom(code);
  }
  function startLanMatch() {
    const playerNames = projectLanMatchPlayerNames(roster);
    if (!playerNames) {
      setRecoveryNotice('경기를 시작하려면 모든 참가자가 연결되어 있고 PLAYER 1부터 연속으로 배정되어야 합니다.');
      return;
    }
    const next = createGame(playerNames);
    gameRef.current = next; setGame(next); setLanMatchStarted(true); setLocalPins(5);
    setLastRollPins(0); setLastRollFeedback({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' });
    appliedEventIdRef.current = undefined; pendingRollEventIdRef.current = undefined;
    revisionRef.current += 1; setGameRevision(revisionRef.current); setRecoveryNotice('');
  }
  function stopLanRoom() {
    clientRef.current?.sendHost({ type: 'close_room' });
    clearSavedTvRoomCode();
    setLanRoom(''); setRoster([]); setLanMatchStarted(false); const next = createGame();
    gameRef.current = next; setGame(next); setLastRollPins(0); setLastRollFeedback({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' }); seenEvents.current.clear(); setRecoveryNotice('');
  }
  function resetGame() {
    if (pendingRollEventIdRef.current) return;
    rematchFocusPending.current = true;
    const playerNames = lanRoom
      ? projectLanMatchPlayerNames(roster, { requireConnected: false, expectedCount: gameRef.current.players.length })
      : gameRef.current.players.map((player) => player.name);
    if (lanRoom && !playerNames) {
      setRecoveryNotice('현재 경기의 참가자 슬롯을 확인할 수 없어 재경기를 시작하지 않았습니다. 참가자 명단을 확인하세요.');
      return;
    }
    const next = createGame(playerNames && playerNames.length ? playerNames : undefined);
    gameRef.current = next; setGame(next); setLanMatchStarted(Boolean(lanRoom)); setLocalPins(5); setLastRollPins(0);
    setLastRollFeedback({ kind: 'idle', text: '투구 결과가 여기에 표시됩니다.', nextTurn: '' });
    if (lanRoom) { appliedEventIdRef.current = undefined; revisionRef.current += 1; setGameRevision(revisionRef.current); }
  }
  function localRoll() {
    if ((lanRoom && !lanMatchStarted) || pendingRollEventIdRef.current) return;
    const rollPins = Math.min(localPins, gameRef.current.pins);
    const next = applyRoll(gameRef.current, rollPins);
    if (next !== gameRef.current) {
      setLastRollFeedback(describeRollFeedback(gameRef.current, rollPins, next));
      setRollSequence((current) => current + 1); setLastRollPins(rollPins);
    }
    gameRef.current = next; setGame(next);
    if (lanRoom) { appliedEventIdRef.current = undefined; revisionRef.current += 1; setGameRevision(revisionRef.current); }
  }
  const scorecards = projectBowlingScorecards(game);
  const finalResults = projectBowlingResults(game);
  const recentMatch = matchHistory[0];
  const previousMatch = matchHistory[1];
  const playerMatchTrends = projectPlayerMatchTrends(matchHistory);
  const firstAppearanceTrends = playerMatchTrends.filter((trend) => trend.matches.length === 1);
  const tenthFrameGuidance = describeTenthFrameGuidance(game);
  const activePlayerName = game.players[game.activePlayer]?.name ?? '—';
  const lanLobbyPlayerNames = projectLanMatchPlayerNames(roster);
  const canStartLanMatch = Boolean(lanRoom && !lanMatchStarted && lanLobbyPlayerNames);

  function assignPlayer(playerId: string, playerSlot: number) {
    clientRef.current?.sendHost({ type: 'assign_player', playerId, playerSlot });
  }
  return <main className="tv-shell">
    <header className="tv-header"><div><p className="eyebrow">TV GAME DISPLAY</p><h1>Wii Party Home</h1></div><a className="text-link" href="?screen=controller">컨트롤러 화면 열기</a></header>
    <section className="lan-room-panel"><div><p className="eyebrow">CROSS-DEVICE WI-FI</p><h2>{lanRoom ? 'LAN 방 연결' : '기기 연결'}</h2><p className="muted">{lanRoom ? '스마트폰에 이 방 코드를 입력하세요 · ' + lanStatus : '같은 Wi-Fi에 연결된 스마트폰을 초대하세요.'}</p></div>
      {lanRoom ? <><strong className="room-code">{lanRoom}</strong><button className="secondary" onClick={stopLanRoom}>LAN 방 닫기</button></> : <button onClick={startLanRoom}>LAN 방 만들기</button>}
    </section>
    {recoveryNotice && <p className="notice" role="status">{recoveryNotice}</p>}
    {lanRoom && <section className="scoreboard"><div className="section-heading"><h2>참가자 관리</h2><span className="frame-tag">{roster.filter((p) => p.connected).length} / {roster.length} 연결</span></div>
      {roster.length === 0 ? <p className="muted">스마트폰에서 방 코드를 입력하면 참가자가 표시됩니다.</p> :
        <div className="participant-list">{roster.map((person) => <div className="participant-row" key={person.id}>
          <div><strong>{person.name}</strong><small>{person.connected ? '연결됨' : '연결 끊김'} · PLAYER {person.playerSlot + 1}</small></div>
          <label>플레이어 배정<select value={person.playerSlot} disabled={lanMatchStarted} onChange={(event) => assignPlayer(person.id, Number(event.target.value))}>
            {Array.from({ length: 8 }, (_, index) => <option value={index} key={index}>PLAYER {index + 1}</option>)}
          </select></label>
        </div>)}</div>}
    </section>}
    {lanRoom && !lanMatchStarted ? <section className="scoreboard lan-match-lobby" aria-labelledby="lan-match-lobby-title">
      <div className="section-heading"><div><h2 id="lan-match-lobby-title">볼링 경기 대기실</h2><p className="muted">연결된 컨트롤러를 PLAYER 슬롯에 배정한 뒤 실제 참가자만으로 경기를 시작합니다.</p></div><span className="frame-tag">{roster.filter((person) => person.connected).length}명 연결</span></div>
      <p className="notice">참가자 {roster.length}명 · 최대 8명. 경기 시작 후 선수 배정은 고정됩니다.</p>
      <button type="button" onClick={startLanMatch} disabled={!canStartLanMatch}>{lanLobbyPlayerNames ? lanLobbyPlayerNames.length + '명으로 경기 시작' : '참가자 연결 및 슬롯 배정 대기'}</button>
      {!canStartLanMatch && <p className="status" role="status">최소 2명 모두 연결하고 PLAYER 1부터 빈 슬롯 없이 연속 배정해 주세요.</p>}
    </section> : <>
    <section className="hero"><div><p className="eyebrow">LOCAL BOWLING</p><h2>🎳 볼링 파티</h2><p className="muted">{game.complete ? '모든 플레이어의 게임이 종료되었습니다.' : game.frame + ' 프레임 · ' + game.ball + '구 · ' + game.pins + '핀 남음'}</p><p className="turn-status" role="status" aria-live="polite">{game.complete ? 'FINAL SCORE · 게임 종료' : '현재 차례: ' + activePlayerName}</p>
        {lanRoom && lanMatchStarted && <p className="notice lan-active-player-status" role="status" aria-live="polite">{describeLanTurnConnectivity(game, roster, lanStatus)}</p>}<p className={`roll-feedback ${lastRollFeedback.kind}`} role="status" aria-live="polite" aria-atomic="true">{lastRollFeedback.text}</p>{lastRollFeedback.nextTurn && <p className="next-turn-cue" role="status" aria-live="polite">{lastRollFeedback.nextTurn}</p>}</div><div className="lane" aria-label="볼링 레인"><div className={lastRollPins > 0 ? "pins falling" : "pins"} key={`pins-${rollSequence}`} aria-hidden="true">{Array.from({ length: 10 }, (_, index) => <span className="pin" key={index} />)}</div><div className={rollSequence ? 'ball rolling' : 'ball'} key={rollSequence}>●</div></div></section>
    <TvFirstPersonViews game={game} />
    <section className="scoreboard bowling-scoreboard"><div className="section-heading"><div><h2>프레임별 점수판</h2><p className="muted">투구 기호와 확정된 누적 점수 · 총점은 기존 게임 엔진에서 가져옵니다.</p></div><span className="frame-tag">{game.complete ? 'FINAL' : 'FRAME ' + game.frame + ' / 10'}</span></div>
      {tenthFrameGuidance && <p className="tenth-frame-guidance" role="status" aria-live="polite" aria-atomic="true">{tenthFrameGuidance}</p>}
      <p id="score-grid-help" className="score-grid-help">점수표에 초점을 둔 뒤 좌우 방향키로 프레임을 이동하고 Home 또는 End로 처음·마지막 열에 접근할 수 있습니다. 화면이 좁으면 가로로 스크롤하세요.</p>
      <div className="score-grid-scroll" role="region" tabIndex={0} aria-label="볼링 프레임 점수표" aria-describedby="score-grid-help" aria-keyshortcuts="ArrowLeft ArrowRight Home End" onKeyDown={(event) => {
        const step = Math.max(120, Math.floor(event.currentTarget.clientWidth * 0.7));
        if (event.key === 'ArrowRight') { event.preventDefault(); event.currentTarget.scrollBy?.({ left: step, behavior: 'auto' }); }
        else if (event.key === 'ArrowLeft') { event.preventDefault(); event.currentTarget.scrollBy?.({ left: -step, behavior: 'auto' }); }
        else if (event.key === 'Home') { event.preventDefault(); event.currentTarget.scrollTo?.({ left: 0, behavior: 'auto' }); }
        else if (event.key === 'End') { event.preventDefault(); event.currentTarget.scrollTo?.({ left: event.currentTarget.scrollWidth, behavior: 'auto' }); }
      }}>
        <table className="frame-score-grid" aria-label="볼링 프레임별 점수">
          <caption className="visually-hidden">선수별 10개 프레임 투구 결과와 확정 누적 점수. TOTAL은 게임 엔진의 현재 계산 합계이며 보너스 대기 시 미확정 상태를 함께 표시합니다.</caption>
          <thead><tr><th scope="col">PLAYER</th>{Array.from({ length: 10 }, (_, index) => <th scope="col" key={index}>F{index + 1}</th>)}<th scope="col">TOTAL</th></tr></thead>
          <tbody>{scorecards.map((card) => <tr className={card.active ? 'active-player-row' : ''} aria-current={card.active ? 'true' : undefined} key={card.playerId}>
            <th scope="row"><span>{card.playerName}</span><small>{card.active ? '현재 차례' : ''}{card.pendingBonus ? (card.active ? ' · ' : '') + '보너스 대기' : !card.active ? card.total + '점' : ''}</small></th>
            {card.frames.map((frame) => <td className={frame.active ? 'current-frame' : ''} aria-current={frame.active ? 'step' : undefined} key={frame.frame}>
              <span className="frame-rolls">{frame.marks.map((mark, markIndex) => <span className="roll-mark" role="img" aria-label={mark === 'X' ? '스트라이크' : mark === '/' ? '스페어' : mark === '–' ? '거터' : mark ? `${mark}핀` : '미기록'} key={markIndex}>{mark || '·'}</span>)}</span>
              <strong className="frame-cumulative">{frame.cumulative === null ? '—' : frame.cumulative}</strong>
            </td>)}
            <td className="total-cell" aria-label={card.pendingBonus ? `현재 합계 ${card.total}점, 보너스 점수 미확정` : `합계 ${card.total}점`}><strong>{card.total}</strong>{card.pendingBonus && <small className="score-pending-bonus">보너스 대기</small>}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="score-legend">X 스트라이크 · / 스페어 · – 거터 · — 아직 확정되지 않은 누적 점수</p>
    </section>
    {game.complete && <section className="scoreboard bowling-results" aria-labelledby="bowling-results-title">
      <div className="section-heading"><div><h2 id="bowling-results-title">선수별 경기 종료 결과</h2><p className="muted">최종 순위와 점수 · 기존 BowlingState의 점수만 표시합니다.</p></div><span className="frame-tag">FINAL RESULTS</span></div>
      <ol className="bowling-results-list" aria-label="최종 선수 순위">
        {finalResults.map((result) => <li className="bowling-result-row" key={result.playerId}>
          <span className="bowling-result-rank" aria-label={result.tied ? `공동 ${result.rank}위` : `${result.rank}위`}>{result.tied ? `공동 ${result.rank}위` : `${result.rank}위`}</span>
          <span className="bowling-result-player">{result.playerName}</span>
          <strong className="bowling-result-total">{result.total}점</strong>
        </li>)}
      </ol>
      <p className="bowling-results-status" role="status" aria-live="polite">경기가 종료되었습니다. 모든 선수의 최종 점수와 순위를 확인하세요.</p>
      <div className="controls bowling-rematch-actions">
        <button type="button" onClick={resetGame}>같은 선수로 다시 경기</button>
      </div>
    </section>}
    {matchHistory.length > 0 && <section className="scoreboard bowling-history" aria-labelledby="bowling-history-title">
      <div className="section-heading"><div><h2 id="bowling-history-title">로컬 경기 기록</h2><p className="muted">현재 TV 화면 세션의 최근 완료 경기 · 최대 20경기 · 새로고침하면 초기화됩니다.</p></div><span className="frame-tag">{matchHistory.length} MATCH{matchHistory.length === 1 ? '' : 'ES'}</span></div>
      {recentMatch && previousMatch && <div className="bowling-history-comparison" aria-labelledby="bowling-history-comparison-title">
        <h3 id="bowling-history-comparison-title">최근 경기와 이전 경기 비교</h3>
        <div className="bowling-history-table-scroll" role="region" tabIndex={0} aria-label="최근 두 경기 점수 비교">
          <table>
            <caption className="visually-hidden">동일한 선수 이름과 플레이어 슬롯이 유지된 경우 최근 경기와 이전 경기의 점수 차이를 비교합니다.</caption>
            <thead><tr><th scope="col">선수</th><th scope="col">최근 #{recentMatch.id}</th><th scope="col">이전 #{previousMatch.id}</th><th scope="col">점수 차이</th></tr></thead>
            <tbody>{recentMatch.results.map((result) => {
              const prior = previousMatch.results.find((candidate) => candidate.playerId === result.playerId && candidate.playerName === result.playerName);
              const difference = prior ? result.total - prior.total : null;
              return <tr key={result.playerId}>
                <th scope="row">{result.playerName}</th>
                <td>{result.total}점</td>
                <td>{prior ? prior.total + '점' : '비교 대상 없음'}</td>
                <td>{difference === null ? '—' : difference > 0 ? '+' + difference + '점' : difference < 0 ? difference + '점' : '±0점'}</td>
              </tr>;
            })}</tbody>
          </table>
        </div>
        <p className="bowling-history-note">이름과 플레이어 슬롯이 모두 일치하는 선수만 비교합니다. 점수 차이는 최근 경기에서 이전 경기 점수를 뺀 값입니다.</p>
      </div>}
      {playerMatchTrends.length > 0 && <div className="bowling-history-trends" aria-labelledby="bowling-history-trends-title">
        <h3 id="bowling-history-trends-title">선수별 연속 경기 추세</h3>
        <p className="bowling-history-note">최근 20경기 안에서 플레이어 슬롯과 선수 이름이 모두 같은 기록만 시간순으로 연결합니다. 참가하지 않은 경기는 해당 선수의 비교에서 제외됩니다.</p>
        <div className="bowling-history-table-scroll" role="region" tabIndex={0} aria-label="선수별 최근 경기 점수와 순위 추세">
          <table>
            <caption className="visually-hidden">동일한 플레이어 슬롯과 이름으로 확인된 선수별 경기 점수, 순위, 직전 기록 대비 변화</caption>
            <thead><tr><th scope="col">선수</th><th scope="col">경기</th><th scope="col">점수</th><th scope="col">순위</th><th scope="col">점수 변화</th><th scope="col">순위 흐름</th></tr></thead>
            <tbody>{playerMatchTrends.flatMap((trend) => trend.matches.map((entry) => {
              const rankDelta = entry.previousRank === null ? null : entry.previousRank - entry.rank;
              const rankFlow = rankDelta === null ? '첫 기록' : rankDelta > 0
                ? `상승 ${rankDelta}단계` : rankDelta < 0 ? `하락 ${Math.abs(rankDelta)}단계` : '유지';
              const scoreFlow = entry.scoreDelta === null ? '첫 기록' : entry.scoreDelta > 0
                ? `+${entry.scoreDelta}점 상승` : entry.scoreDelta < 0
                  ? `${entry.scoreDelta}점 하락` : '변화 없음';
              return <tr key={JSON.stringify([trend.playerId, trend.playerName, entry.matchId])}>
                <th scope="row">{trend.playerName}</th><td>#{entry.matchId}</td><td>{entry.total}점</td>
                <td>{entry.rank}위</td><td>{scoreFlow}</td><td>{rankFlow}</td>
              </tr>;
            }))}</tbody>
          </table>
        </div>
        {firstAppearanceTrends.length > 0 && <ul className="bowling-history-trend-empty-state" aria-label="비교할 이전 경기 기록이 아직 없는 선수">
          {firstAppearanceTrends.map((trend) => <li key={JSON.stringify([trend.playerId, trend.playerName])}>
            <strong>{trend.playerName}</strong>
            <span>일치하는 기록이 1경기뿐입니다. 비교할 이전 경기 기록이 없습니다.</span>
          </li>)}
        </ul>}
      </div>}
      <ol className="bowling-history-list" aria-label="최근 완료 경기 목록">
        {matchHistory.map((match) => <li key={match.id}>
          <article className="bowling-history-match">
            <h3>경기 #{match.id}</h3>
            <ol className="bowling-history-results">
              {match.results.map((result) => <li key={result.playerId}>
                <span>{result.tied ? '공동 ' + result.rank + '위' : result.rank + '위'} · {result.playerName}</span>
                <strong>{result.total}점</strong>
              </li>)}
            </ol>
          </article>
        </li>)}
      </ol>
    </section>}
    <section className="tv-fallback"><div><p className="eyebrow">LOCAL TEST INPUT</p><h2>직접 조작</h2><p className="muted">컨트롤러 연결 전에도 이 화면에서 게임을 진행할 수 있습니다.</p></div>
      <label htmlFor="local-pins">이번 투구 핀 수: {localPins}</label><input id="local-pins" type="range" min="0" max={game.pins} value={Math.min(localPins, game.pins)} onChange={(event) => setLocalPins(Number(event.target.value))} />
      <div className="controls"><button ref={rollButtonRef} onClick={localRoll} disabled={game.complete}>던지기</button><button className="secondary" onClick={resetGame}>다시 시작</button></div>
    </section>
    </>}
    <footer>무료 정적 웹앱 · LAN 중계기는 신뢰하는 사설 Wi-Fi에서만 사용</footer>
  </main>;
}
export default function App() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('game') === 'pattern-recall') return <PatternRecallApp screen={params.get('screen') === 'controller' ? 'controller' : 'tv'} />;
  return params.get('screen') === 'controller' ? <ControllerScreen /> : <TvScreen />;
}