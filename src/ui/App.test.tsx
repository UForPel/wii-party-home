// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App, { describeControllerRollAvailability, describeControllerTurnStatus, describeLanTurnConnectivity, describeRollFeedback, findAcceptedRoll, projectLanMatchPlayerNames, projectPlayerMatchTrends } from './App';
import { applyRoll, createGame } from '../game/bowling';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('TV bowling scorecard UI', () => {
  let root: Root | undefined;
  let host: HTMLDivElement | undefined;

  function mount() {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(<App />));
    return host;
  }

  function setPins(target: HTMLDivElement, pins: number) {
    const input = target.querySelector<HTMLInputElement>('#local-pins');
    if (!input) throw new Error('Local pin slider not found');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    act(() => {
      setter?.call(input, String(pins));
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  function roll(target: HTMLDivElement, pins: number) {
    setPins(target, pins);
    const button = Array.from(target.querySelectorAll('button')).find((item) => item.textContent?.trim() === '던지기');
    if (!button) throw new Error('Roll button not found');
    act(() => button.click());
  }

  afterEach(() => {
    vi.unstubAllGlobals();
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    window.history.replaceState({}, '', '/');
    Object.defineProperty(window, 'matchMedia', { configurable: true, value: undefined });
  });

  it('renders ten frame columns, total, and an accessible active-turn status', () => {
    const target = mount();
    const table = target.querySelector('table[aria-label="볼링 프레임별 점수"]');
    expect(table).not.toBeNull();
    expect(table?.querySelectorAll('thead th')).toHaveLength(12);
    expect(table?.querySelectorAll('tbody tr')).toHaveLength(2);
    const playerViews = target.querySelectorAll('[data-testid="participant-first-person-scene"]');
    expect(playerViews).toHaveLength(2);
    expect(playerViews[0].getAttribute('data-active-turn')).toBe('true');
    expect(playerViews[1].getAttribute('data-active-turn')).toBe('false');
    expect(target.querySelector('#tv-first-person-views-title')?.textContent).toContain('현재 선수 집중 화면');
    expect(target.textContent).toContain('현재 차례: PLAYER 1');
    expect(target.textContent).toContain('FRAME 1 / 10');
  });

  it('updates the scorecard and advances the active player after both balls', () => {
    const target = mount();
    roll(target, 5);
    expect(target.textContent).toContain('현재 차례: PLAYER 1');
    expect(target.querySelector('.lane .pins.falling')).not.toBeNull();
    expect(target.querySelector('.lane .ball.rolling')).not.toBeNull();

    roll(target, 5);
    expect(target.textContent).toContain('현재 차례: PLAYER 2');
    expect(target.querySelector('tbody tr:first-child td:last-child strong')?.textContent).toBe('10');

    roll(target, 5);
    roll(target, 5);
    expect(target.textContent).toContain('FRAME 2 / 10');
    expect(target.textContent).toContain('현재 차례: PLAYER 1');
  });

  it('announces strike, spare, and open-frame outcomes with persistent text feedback', () => {
    const target = mount();
    const feedback = () => target.querySelector('.roll-feedback[role="status"]')?.textContent ?? '';
    roll(target, 10);
    expect(feedback()).toContain('스트라이크');
    expect(target.querySelector('.next-turn-cue')?.textContent).toContain('다음 차례: PLAYER 2 · 1프레임 1구');
    roll(target, 7);
    roll(target, 3);
    expect(feedback()).toContain('스페어');
    expect(target.querySelector('.next-turn-cue')?.textContent).toContain('다음 차례: PLAYER 1 · 2프레임 1구');
    roll(target, 7);
    roll(target, 2);
    expect(feedback()).toContain('오픈 프레임');
    expect(feedback()).toContain('9핀');
  });

  it('keeps essential roll feedback when reduced motion is requested', () => {
    Object.defineProperty(window, 'matchMedia', { configurable: true, value: (query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)', media: query, onchange: null,
      addListener: () => undefined, removeListener: () => undefined,
      addEventListener: () => undefined, removeEventListener: () => undefined, dispatchEvent: () => false,
    }) });
    expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
    const target = mount();
    const feedback = target.querySelector('.roll-feedback[role="status"]');
    expect(feedback?.textContent).toContain('투구 결과');
    roll(target, 10);
    expect(feedback?.textContent).toContain('스트라이크');
    expect(target.textContent).toContain('현재 차례: PLAYER 2');
  });

  it('shows tenth-frame spare bonus marks, final totals, and completed-game state', () => {
    const target = mount();

    // Complete frames 1-9 for both players with gutter balls.
    for (let index = 0; index < 36; index += 1) roll(target, 0);

    // Both players receive a spare and the earned bonus delivery in frame 10.
    for (let index = 0; index < 2; index += 1) {
      roll(target, 7);
      roll(target, 3);
      roll(target, 8);
    }

    const rows = target.querySelectorAll('.frame-score-grid tbody tr');
    expect(rows).toHaveLength(2);
    expect(rows[0].querySelectorAll('td')[9]?.textContent).toContain('7');
    expect(rows[0].querySelectorAll('td')[9]?.textContent).toContain('/');
    expect(rows[0].querySelectorAll('td')[9]?.textContent).toContain('8');
    expect(rows[0].querySelector('td:last-child strong')?.textContent).toBe('18');
    expect(rows[1].querySelector('td:last-child strong')?.textContent).toBe('18');
    expect(target.textContent).toContain('FINAL SCORE · 게임 종료');
    expect(target.querySelector('.bowling-scoreboard .frame-tag')?.textContent).toBe('FINAL');
    expect(target.querySelector('thead')?.textContent).toContain('F10');
    const results = target.querySelector('.bowling-results[aria-labelledby="bowling-results-title"]');
    expect(results?.textContent).toContain('선수별 경기 종료 결과');
    expect(results?.querySelectorAll('.bowling-result-row')).toHaveLength(2);
    expect(results?.textContent).toContain('공동 1위');
    expect(results?.textContent).toContain('18점');
    expect(results?.querySelector('[role="status"]')?.textContent).toContain('경기가 종료되었습니다');
  });
});


 
describe('tenth-frame guidance and scorecard accessibility', () => {
  let root: Root | undefined;
  let host: HTMLDivElement | undefined;
  function mount() {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(<App />));
    return host;
  }
  function setPins(target: HTMLDivElement, pins: number) {
    const input = target.querySelector<HTMLInputElement>('#local-pins');
    if (!input) throw new Error('Local pin slider not found');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    act(() => {
      setter?.call(input, String(pins));
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }
  function roll(target: HTMLDivElement, pins: number) {
    setPins(target, pins);
    const button = Array.from(target.querySelectorAll('button')).find((item) => item.textContent?.trim() === '던지기');
    if (!button) throw new Error('Roll button not found');
    act(() => button.click());
  }
  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
  });
  it('provides keyboard instructions and semantic navigation for the scorecard', () => {
    const target = mount();
    const region = target.querySelector('[role="region"][aria-keyshortcuts="ArrowLeft ArrowRight Home End"]');
    expect(region).not.toBeNull();
    expect(region?.getAttribute('aria-describedby')).toBe('score-grid-help');
    expect(target.querySelector('#score-grid-help')?.textContent).toContain('좌우 방향키');
    expect(target.querySelector('table caption')?.textContent).toContain('10개 프레임');
    expect(target.querySelector('.roll-mark[role="img"][aria-label="미기록"]')).not.toBeNull();
  });
  it('labels the first and second bonus deliveries after a first-ball strike', () => {
    const target = mount();
    for (let index = 0; index < 36; index += 1) roll(target, 0);
    roll(target, 10);
    roll(target, 4);
    expect(target.querySelector('.roll-feedback')?.textContent).toContain('보너스 1구');
    expect(target.querySelector('.tenth-frame-guidance')?.textContent).toContain('보너스 투구 2회차');
    roll(target, 6);
    expect(target.querySelector('.roll-feedback')?.textContent).toContain('10프레임 보너스 투구');
  });
  it('explains the tenth-frame strike bonus before the final two deliveries', () => {
    const target = mount();
    for (let index = 0; index < 36; index += 1) roll(target, 0);
    expect(target.textContent).toContain('10프레임 첫 투구');
    roll(target, 10);
    expect(target.querySelector('.tenth-frame-guidance[role="status"]')?.textContent).toContain('두 번째 투구도 스트라이크');
    roll(target, 10);
    expect(target.querySelector('.tenth-frame-guidance[role="status"]')?.textContent).toContain('보너스 투구 2회차');
  });
});


describe('scorecard bonus-pending clarity', () => {
  let root: Root | undefined;
  let host: HTMLDivElement | undefined;
  function mount() {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(<App />));
    return host;
  }
  function roll(target: HTMLDivElement, pins: number) {
    const input = target.querySelector<HTMLInputElement>('#local-pins');
    if (!input) throw new Error('Local pin slider not found');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    act(() => {
      setter?.call(input, String(pins));
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const button = Array.from(target.querySelectorAll('button')).find((item) => item.textContent?.trim() === '던지기');
      if (!button) throw new Error('Roll button not found');
      button.click();
    });
  }
  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    window.history.replaceState({}, '', '/');
  });
  it('announces provisional totals until the required strike bonus deliveries settle', () => {
    const target = mount();
    roll(target, 10);
    const firstRow = target.querySelector('tbody tr:first-child');
    expect(firstRow?.querySelector('th small')?.textContent).toContain('보너스 대기');
    expect(firstRow?.querySelector('.total-cell')?.getAttribute('aria-label')).toContain('보너스 점수 미확정');
    expect(firstRow?.querySelector('.score-pending-bonus')?.textContent).toBe('보너스 대기');

    roll(target, 5);
    roll(target, 5);
    roll(target, 3);
    roll(target, 4);
    expect(firstRow?.querySelector('th small')?.textContent).not.toContain('보너스 대기');
    expect(firstRow?.querySelector('.total-cell')?.getAttribute('aria-label')).toBe('합계 24점');
    expect(firstRow?.querySelector('.score-pending-bonus')).toBeNull();
  });
});


describe('completed-game rematch action', () => {
  let root: Root | undefined;
  let host: HTMLDivElement | undefined;
  function mount() {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(<App />));
    return host;
  }
  function roll(target: HTMLDivElement, pins: number) {
    const input = target.querySelector<HTMLInputElement>('#local-pins');
    if (!input) throw new Error('Local pin slider not found');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    act(() => {
      setter?.call(input, String(pins));
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const button = Array.from(target.querySelectorAll('button')).find((item) => item.textContent?.trim() === '던지기');
      if (!button) throw new Error('Roll button not found');
      button.click();
    });
  }
  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    window.history.replaceState({}, '', '/');
  });
  it('offers a keyboard-operable rematch only after completion and preserves the local player roster', () => {
    const target = mount();
    expect(Array.from(target.querySelectorAll('button')).some((button) => button.textContent?.trim() === '같은 선수로 다시 경기')).toBe(false);
    for (let index = 0; index < 40; index += 1) roll(target, 0);
    const resultAction = Array.from(target.querySelectorAll<HTMLButtonElement>('.bowling-rematch-actions button'))
      .find((button) => button.textContent?.trim() === '같은 선수로 다시 경기');
    expect(resultAction).toBeDefined();
    expect(resultAction?.type).toBe('button');
    expect(resultAction?.disabled).toBe(false);
    expect(target.querySelectorAll('.bowling-result-row')).toHaveLength(2);
    act(() => resultAction?.click());
    expect(target.querySelector('.bowling-results')).toBeNull();
    expect(target.textContent).toContain('FRAME 1 / 10');
    expect(target.textContent).toContain('현재 차례: PLAYER 1');
    expect(target.querySelectorAll('.frame-score-grid tbody tr')).toHaveLength(2);
    expect(target.querySelector('tbody tr:first-child th span')?.textContent).toBe('PLAYER 1');
    expect(target.querySelector('tbody tr:nth-child(2) th span')?.textContent).toBe('PLAYER 2');
    expect(target.querySelector<HTMLInputElement>('#local-pins')?.value).toBe('5');
    expect(document.activeElement).toBe(target.querySelector('.tv-fallback .controls button:not(.secondary)'));
  });
  it('keeps a session-local match history and compares the same players across rematches', () => {
    const target = mount();
    for (let frame = 0; frame < 9; frame += 1) {
      roll(target, 10);
      roll(target, 0);
      roll(target, 0);
    }
    roll(target, 10);
    roll(target, 10);
    roll(target, 10);
    roll(target, 0);
    roll(target, 0);
    expect(target.querySelectorAll('.bowling-history-match')).toHaveLength(1);
    expect(target.querySelector('.bowling-history-match')?.textContent).toContain('300점');
    const firstTrendState = target.querySelector('.bowling-history-trends');
    expect(firstTrendState?.querySelectorAll('.bowling-history-trend-empty-state li')).toHaveLength(2);
    expect(firstTrendState?.textContent).toContain('비교할 이전 경기 기록이 없습니다');
    expect(firstTrendState?.textContent).toContain('일치하는 기록이 1경기뿐입니다');
    const rematch = Array.from(target.querySelectorAll<HTMLButtonElement>('.bowling-rematch-actions button'))
      .find((button) => button.textContent?.trim() === '같은 선수로 다시 경기');
    expect(rematch).toBeDefined();
    act(() => rematch?.click());
    expect(target.querySelectorAll('.bowling-history-match')).toHaveLength(1);
    expect(target.querySelector('.bowling-history-comparison')).toBeNull();
    for (let index = 0; index < 40; index += 1) roll(target, 0);
    expect(target.querySelectorAll('.bowling-history-match')).toHaveLength(2);
    const comparison = target.querySelector('.bowling-history-comparison');
    expect(comparison?.textContent).toContain('최근 #2');
    expect(comparison?.textContent).toContain('이전 #1');
    const rows = comparison?.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(2);
    expect(rows?.[0].textContent).toContain('PLAYER 1');
    expect(rows?.[0].textContent).toContain('0점');
    expect(rows?.[0].textContent).toContain('-300점');
    expect(rows?.[1].textContent).toContain('PLAYER 2');
    expect(rows?.[1].textContent).toContain('±0점');
    expect(target.querySelector('.bowling-history')?.textContent).toContain('새로고침하면 초기화');
    const trends = target.querySelector('.bowling-history-trends');
    expect(trends?.querySelector('table caption')?.textContent).toContain('플레이어 슬롯과 이름');
    const trendRows = trends?.querySelectorAll('tbody tr');
    expect(trendRows).toHaveLength(4);
    expect(trends?.querySelector('.bowling-history-trend-empty-state')).toBeNull();
    const playerOneRows = Array.from(trendRows ?? []).filter((row) => row.querySelector('th')?.textContent === 'PLAYER 1');
    expect(playerOneRows).toHaveLength(2);
    expect(playerOneRows[0].textContent).toContain('#1');
    expect(playerOneRows[0].textContent).toContain('300점');
    expect(playerOneRows[1].textContent).toContain('#2');
    expect(playerOneRows[1].textContent).toContain('-300점 하락');
    expect(playerOneRows[1].textContent).toContain('유지');
    const playerTwoRows = Array.from(trendRows ?? []).filter((row) => row.querySelector('th')?.textContent === 'PLAYER 2');
    expect(playerTwoRows).toHaveLength(2);
    expect(playerTwoRows[1].textContent).toContain('변화 없음');
    expect(playerTwoRows[1].textContent).toContain('상승 1단계');
    expect(trends?.querySelector('[role="region"]')?.getAttribute('tabindex')).toBe('0');
  });

  it('keeps trend comparisons separate when either player slot or name changes', () => {
    const trends = projectPlayerMatchTrends([
      { id: 3, results: [{ playerId: 'slot-1', playerName: 'A', total: 150, rank: 1, tied: false }] },
      { id: 2, results: [{ playerId: 'slot-1', playerName: 'A', total: 100, rank: 2, tied: false }] },
      { id: 1, results: [{ playerId: 'slot-2', playerName: 'A', total: 80, rank: 3, tied: false }] },
      { id: 0, results: [{ playerId: 'slot-1', playerName: 'Renamed', total: 50, rank: 4, tied: false }] },
    ]);
    expect(trends).toHaveLength(3);
    const sameIdentity = trends.find((trend) => trend.playerId === 'slot-1' && trend.playerName === 'A');
    expect(sameIdentity?.matches.map((match) => match.matchId)).toEqual([2, 3]);
    expect(sameIdentity?.matches.map((match) => match.scoreDelta)).toEqual([null, 50]);
    expect(sameIdentity?.matches.map((match) => match.previousRank)).toEqual([null, 2]);
    expect(sameIdentity?.matches.map((match) => match.rank)).toEqual([2, 1]);
    expect(trends.filter((trend) => trend.matches.length === 1)).toHaveLength(2);
  });


});

describe('controller turn guidance', () => {
  it('explains when the TV game state has not arrived yet', () => {
    expect(describeControllerTurnStatus(null, null)).toContain('TV 게임 상태를 기다리는 중');
  });
  it('asks the TV host to assign a player slot before the controller can roll', () => {
    const message = describeControllerTurnStatus({ activePlayer: 0, complete: false }, null);
    expect(message).toContain('플레이어 슬롯에 배정되지 않았습니다');
    expect(message).toContain('TV 참가자 관리');
    expect(message).toContain('PLAYER 1 차례');
  });
  it('clearly identifies the assigned controller when it is their turn or another player turn', () => {
    expect(describeControllerTurnStatus({ activePlayer: 1, complete: false }, 1)).toContain('PLAYER 2 차례 · 내 차례입니다');
    const waiting = describeControllerTurnStatus({ activePlayer: 1, complete: false }, 0);
    expect(waiting).toContain('현재 PLAYER 2 차례');
    expect(waiting).toContain('내 배정은 PLAYER 1');
    expect(waiting).toContain('차례를 기다려 주세요');
  });
  it('explains every LAN roll-disabled reason and the next action', () => {
    expect(describeControllerRollAvailability(null, null, '연결 안 됨', false)).toContain('TV 연결이 필요합니다');
    expect(describeControllerRollAvailability(null, null, '연결됨', false)).toContain('TV 경기 상태를 기다리는 중');
    expect(describeControllerRollAvailability({ activePlayer: 0, complete: false }, 0, '연결됨', true)).toContain('이전 투구가 TV에 반영');
    expect(describeControllerRollAvailability({ activePlayer: 0, complete: true }, 0, '연결됨', false)).toContain('경기가 끝났습니다');
    expect(describeControllerRollAvailability({ activePlayer: 0, complete: false }, null, '연결됨', false)).toContain('PLAYER 슬롯을 배정');
    expect(describeControllerRollAvailability({ activePlayer: 1, complete: false }, 0, '연결됨', false)).toContain('PLAYER 2 차례');
    expect(describeControllerRollAvailability({ activePlayer: 0, complete: false }, 0, '연결됨', false)).toContain('핀 수를 확인하고 투구 버튼을 눌러');
  });
  it('explains why throwing is unavailable after the game is complete', () => {
    expect(describeControllerTurnStatus({ activePlayer: 0, complete: true }, 0)).toContain('경기 종료 · TV에서 재경기를 시작하면 다시 투구할 수 있습니다');
  });
});


describe('calibrated motion controller UI', () => {
  let controllerRoot: Root | undefined;
  let controllerHost: HTMLDivElement | undefined;

  afterEach(() => {
    if (controllerRoot) act(() => controllerRoot?.unmount());
    controllerHost?.remove();
    controllerRoot = undefined;
    controllerHost = undefined;
  });

  it('calibrates a ready pose, reacts to a dynamic swing, and returns to touch controls', async () => {
    window.history.replaceState({}, '', '/?screen=controller');
    class GrantedMotionEvent {
      static async requestPermission() { return 'granted'; }
    }
    vi.stubGlobal('DeviceMotionEvent', GrantedMotionEvent);
    controllerHost = document.createElement('div');
    document.body.append(controllerHost);
    controllerRoot = createRoot(controllerHost);
    const target: HTMLDivElement = controllerHost;
    await act(async () => { controllerRoot?.render(<App />); });

    const findButton = (label: string): HTMLButtonElement | undefined =>
      Array.from(target.querySelectorAll<HTMLButtonElement>('button'))
        .find((button) => button.textContent?.trim() === label);
    const enable = findButton('모션 권한 켜기');
    expect(enable).toBeDefined();
    await act(async () => { enable?.click(); await Promise.resolve(); });
    expect(target.textContent).toContain('준비 자세 보정 필요');

    await act(async () => { findButton('준비 자세 보정')?.click(); });
    const dispatchSample = (rotationRate: { alpha: number; beta: number; gamma: number }) => {
      const event = Object.assign(new Event('devicemotion'), {
        accelerationIncludingGravity: { x: 0, y: 0, z: 9.81 },
        acceleration: { x: 0, y: 0, z: 0 },
        rotationRate,
      });
      act(() => { window.dispatchEvent(event); });
    };
    for (let index = 0; index < 12; index += 1) {
      dispatchSample({ alpha: 0, beta: 0, gamma: 0 });
    }
    expect(target.textContent).toContain('스윙 인식 준비 완료');

    const motionClock = vi.spyOn(performance, 'now').mockReturnValue(1000);
    dispatchSample({ alpha: 0, beta: 0, gamma: 220 });
    expect(target.textContent).toContain('스윙 감지');
    expect(target.textContent).toContain('도구 반응');
    expect(target.textContent).toContain('속도 61%');
    expect(target.textContent).toContain('강도 61%');
    const firstToolPreview = target.querySelector<HTMLElement>('[data-testid="motion-tool-preview"]');
    expect(Number.parseFloat(firstToolPreview?.style.getPropertyValue('--motion-x') ?? 'NaN')).toBeCloseTo(11);
    expect(Number.parseFloat(firstToolPreview?.style.getPropertyValue('--motion-scale') ?? 'NaN')).toBeCloseTo(1.049, 2);
    expect(firstToolPreview?.style.animationDuration).toBe('463ms');

    motionClock.mockReturnValue(1800);
    dispatchSample({ alpha: 0, beta: 0, gamma: 220 });
    const repeatedToolPreview = target.querySelector<HTMLElement>('[data-testid="motion-tool-preview"]');
    expect(repeatedToolPreview).not.toBe(firstToolPreview);

    await act(async () => { findButton('터치 조작으로 전환')?.click(); });
    expect(target.textContent).toContain('터치 조작 모드');
    expect(target.querySelector<HTMLInputElement>('#pin-power')?.disabled).toBe(false);

  });
});


describe('LAN participant first-person controller integration', () => {
  let controllerRoot: Root | undefined;
  let controllerHost: HTMLDivElement | undefined;
  let secondControllerRoot: Root | undefined;
  let secondControllerHost: HTMLDivElement | undefined;

  afterEach(() => {
    vi.unstubAllGlobals();
    if (controllerRoot) act(() => controllerRoot?.unmount());
    if (secondControllerRoot) act(() => secondControllerRoot?.unmount());
    controllerHost?.remove();
    secondControllerHost?.remove();
    controllerRoot = undefined;
    controllerHost = undefined;
    secondControllerRoot = undefined;
    secondControllerHost = undefined;
    vi.useRealTimers();
    window.history.replaceState({}, '', '/');
  });

  it('clears stale turn state during reconnect and rejects older host revisions', async () => {
    class FakeWebSocket {
      static instances: FakeWebSocket[] = [];
      readyState = 0;
      onopen: (() => void) | null = null;
      onmessage: ((event: { data: string }) => void) | null = null;
      onclose: ((event?: { code?: number; reason?: string }) => void) | null = null;
      onerror: (() => void) | null = null;
      sent: string[] = [];
      constructor() { FakeWebSocket.instances.push(this); }
      send(value: string) { this.sent.push(value); }
      close() { this.readyState = 3; this.onclose?.({ code: 1000, reason: 'test-close' }); }
      open() { this.readyState = 1; this.onopen?.(); }
      message(data: Record<string, unknown>) { this.onmessage?.({ data: JSON.stringify(data) }); }
    }
    vi.useFakeTimers();
    vi.stubGlobal('WebSocket', FakeWebSocket);
    window.history.replaceState({}, '', '/?screen=controller');
    controllerHost = document.createElement('div');
    document.body.append(controllerHost);
    controllerRoot = createRoot(controllerHost);
    const target = controllerHost;
    await act(async () => { controllerRoot?.render(<App />); });

    const button = (label: string) => Array.from(target.querySelectorAll<HTMLButtonElement>('button')).find((item) => item.textContent?.trim() === label);
    await act(async () => { button('Wi-Fi LAN 연결')?.click(); });
    const room = target.querySelector<HTMLInputElement>('#room-code');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    await act(async () => {
      setter?.call(room, 'A7K2P9');
      room?.dispatchEvent(new Event('input', { bubbles: true }));
      target.querySelector('form.lan-connect')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    const first = FakeWebSocket.instances[0];
    await act(async () => { first.open(); });
    const playerOne = createGame(['A', 'B']);
    const playerTwo = { ...playerOne, activePlayer: 1 };
    await act(async () => {
      first.message({ type: 'joined', participantId: 'remote-a', playerSlot: 0, stateRevision: 5,
        roster: [{ id: 'remote-a', name: 'Phone A', playerSlot: 0, connected: true }], gameState: playerOne });
    });
    expect(target.querySelector('.controller-turn-status')?.textContent).toContain('내 차례입니다.');

    await act(async () => { first.message({ type: 'game_state', revision: 7, state: playerTwo }); });
    expect(target.querySelector('.controller-turn-status')?.textContent).toContain('현재 PLAYER 2 차례입니다.');
    await act(async () => { first.message({ type: 'game_state', revision: 6, state: playerOne }); });
    expect(target.querySelector('.controller-turn-status')?.textContent).toContain('현재 PLAYER 2 차례입니다.');

    await act(async () => { first.close(); });
    expect(target.textContent).toContain('재연결 대기');
    expect(target.querySelector('.controller-turn-status')?.textContent).toContain('마지막 확인 상태');
    expect(target.querySelector('.controller-turn-status')?.textContent).toContain('현재 PLAYER 2 차례입니다.');
    expect(target.textContent).toContain('PLAYER 1');
    expect(target.textContent).toContain('마지막 확인 명단');

    await act(async () => { await vi.advanceTimersByTimeAsync(750); });
    const second = FakeWebSocket.instances[1];
    expect(second).toBeDefined();
    await act(async () => { second.open(); });
    expect(JSON.parse(second.sent[0]).playerId).toBe(JSON.parse(first.sent[0]).playerId);
    await act(async () => {
      second.message({ type: 'roster', roster: [{ id: 'remote-a', name: 'Phone A', playerSlot: 1, connected: true }] });
    });
    expect(target.textContent).toContain('PLAYER 1');
    expect(target.textContent).toContain('Phone A');
    const acceptedWhileDisconnected = applyRoll(playerTwo, 4);
    await act(async () => {
      second.message({ type: 'joined', participantId: 'remote-a', playerSlot: 1, stateRevision: 8,
        roster: [{ id: 'remote-a', name: 'Phone A', playerSlot: 1, connected: true }], gameState: acceptedWhileDisconnected });
    });
    expect(target.textContent).toContain('PLAYER 2');
    expect(target.textContent).toContain('Phone A');
    expect(target.querySelector('.controller-roll-result')?.textContent).toContain('이번 투구 4핀');
    expect(target.querySelector('.controller-next-turn')?.textContent).toContain('2구');
    await act(async () => { second.message({ type: 'game_state', revision: 7, state: playerOne }); });
    expect(target.querySelector('.controller-turn-status')?.textContent).toContain('내 차례입니다.');
  });

  it('keeps two isolated browser-profile controllers converged through concurrent reconnects', async () => {
    class FakeWebSocket {
      static instances: FakeWebSocket[] = [];
      readyState = 0;
      onopen: (() => void) | null = null;
      onmessage: ((event: { data: string }) => void) | null = null;
      onclose: ((event?: { code?: number; reason?: string }) => void) | null = null;
      onerror: (() => void) | null = null;
      sent: string[] = [];
      constructor() { FakeWebSocket.instances.push(this); }
      send(value: string) { this.sent.push(value); }
      close() { this.readyState = 3; this.onclose?.({ code: 1000, reason: 'profile-reconnect-test' }); }
      open() { this.readyState = 1; this.onopen?.(); }
      message(data: Record<string, unknown>) { this.onmessage?.({ data: JSON.stringify(data) }); }
    }
    const createProfileStorage = (): Storage => {
      const values = new Map<string, string>();
      return {
        get length() { return values.size; },
        clear() { values.clear(); },
        getItem(key: string) { return values.get(key) ?? null; },
        key(index: number) { return Array.from(values.keys())[index] ?? null; },
        removeItem(key: string) { values.delete(key); },
        setItem(key: string, value: string) { values.set(key, String(value)); },
      } as Storage;
    };
    vi.useFakeTimers();
    vi.stubGlobal('WebSocket', FakeWebSocket);
    window.history.replaceState({}, '', '/?screen=controller');

    controllerHost = document.createElement('div');
    secondControllerHost = document.createElement('div');
    document.body.append(controllerHost, secondControllerHost);
    controllerRoot = createRoot(controllerHost);
    secondControllerRoot = createRoot(secondControllerHost);
    const profileAStorage = createProfileStorage();
    const profileBStorage = createProfileStorage();

    const connect = async (target: HTMLDivElement, storage: Storage) => {
      vi.stubGlobal('localStorage', storage);
      const button = Array.from(target.querySelectorAll<HTMLButtonElement>('button'))
        .find((item) => item.textContent?.trim() === 'Wi-Fi LAN 연결');
      await act(async () => { button?.click(); });
      const room = target.querySelector<HTMLInputElement>('#room-code');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      await act(async () => {
        setter?.call(room, 'BROW67');
        room?.dispatchEvent(new Event('input', { bubbles: true }));
        target.querySelector('form.lan-connect')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      });
    };
    await act(async () => { controllerRoot?.render(<App />); secondControllerRoot?.render(<App />); });
    await connect(controllerHost, profileAStorage);
    await connect(secondControllerHost, profileBStorage);

    const firstA = FakeWebSocket.instances[0];
    const firstB = FakeWebSocket.instances[1];
    await act(async () => { firstA.open(); firstB.open(); });
    const playerA = JSON.parse(firstA.sent[0]).playerId as string;
    const playerB = JSON.parse(firstB.sent[0]).playerId as string;
    expect(playerA).not.toBe(playerB);
    expect(profileAStorage.getItem('wii-party-home.controller-id')).toBe(playerA);
    expect(profileBStorage.getItem('wii-party-home.controller-id')).toBe(playerB);

    const initialState = createGame(['A', 'B', 'C']);
    const joinedA = [{ id: playerA, name: 'Profile A', playerSlot: 0, connected: true }];
    const joinedBoth = [
      ...joinedA,
      { id: playerB, name: 'Profile B', playerSlot: 1, connected: true },
    ];
    await act(async () => {
      firstA.message({ type: 'roster', roster: joinedA });
      firstA.message({ type: 'joined', participantId: playerA, playerSlot: 0, stateRevision: 1, roster: joinedA, gameState: initialState });
      firstB.message({ type: 'roster', roster: joinedBoth });
      firstB.message({ type: 'joined', participantId: playerB, playerSlot: 1, stateRevision: 1, roster: joinedBoth, gameState: initialState });
      firstA.message({ type: 'roster', roster: joinedBoth });
    });
    expect(controllerHost.textContent).toContain('PLAYER 1');
    expect(secondControllerHost.textContent).toContain('PLAYER 2');

    const reassignedRoster = [
      { ...joinedBoth[0], playerSlot: 2 },
      joinedBoth[1],
    ];
    const currentState = { ...initialState, activePlayer: 2 };
    await act(async () => {
      firstA.message({ type: 'roster', roster: reassignedRoster });
      firstB.message({ type: 'roster', roster: reassignedRoster });
      firstA.message({ type: 'game_state', revision: 3, state: currentState });
      firstB.message({ type: 'game_state', revision: 3, state: currentState });
    });
    expect(controllerHost.textContent).toContain('PLAYER 3');
    expect(controllerHost.querySelector('.controller-turn-status')?.textContent).toContain('내 차례입니다.');
    expect(secondControllerHost.querySelector('.controller-turn-status')?.textContent).toContain('현재 PLAYER 3 차례입니다.');

    await act(async () => {
      firstA.message({ type: 'game_state', revision: 2, state: initialState });
      firstB.message({ type: 'game_state', revision: 2, state: initialState });
      firstA.close();
      firstB.close();
    });
    expect(controllerHost.textContent).toContain('PLAYER 3');
    expect(secondControllerHost.textContent).toContain('PLAYER 2');
    expect(controllerHost.textContent).toContain('마지막 확인 명단');
    expect(secondControllerHost.textContent).toContain('마지막 확인 명단');

    await act(async () => { await vi.advanceTimersByTimeAsync(750); });
    const reconnectA = FakeWebSocket.instances[2];
    const reconnectB = FakeWebSocket.instances[3];
    expect(reconnectA).toBeDefined();
    expect(reconnectB).toBeDefined();
    await act(async () => { reconnectA.open(); reconnectB.open(); });
    expect(JSON.parse(reconnectA.sent[0]).playerId).toBe(playerA);
    expect(JSON.parse(reconnectB.sent[0]).playerId).toBe(playerB);

    const restoredState = { ...currentState, activePlayer: 0 };
    await act(async () => {
      reconnectA.message({ type: 'roster', roster: reassignedRoster });
      reconnectA.message({ type: 'joined', participantId: playerA, playerSlot: 2, stateRevision: 3, roster: reassignedRoster, gameState: currentState });
      reconnectB.message({ type: 'roster', roster: reassignedRoster });
      reconnectB.message({ type: 'joined', participantId: playerB, playerSlot: 1, stateRevision: 3, roster: reassignedRoster, gameState: currentState });
      // A later roster update is authoritative for slot reassignment even after joined.
      reconnectA.message({ type: 'roster', roster: [{ ...reassignedRoster[0], playerSlot: 0 }, reassignedRoster[1]] });
      reconnectA.message({ type: 'game_state', revision: 4, state: restoredState });
      // Late data from the superseded socket and an older revision must not replace current UI state.
      firstA.message({ type: 'game_state', revision: 5, state: { ...initialState, activePlayer: 1 } });
      reconnectA.message({ type: 'game_state', revision: 3, state: { ...initialState, activePlayer: 1 } });
    });
    expect(controllerHost.textContent).toContain('PLAYER 1');
    expect(secondControllerHost.textContent).toContain('PLAYER 2');
    expect(controllerHost.querySelector('.controller-turn-status')?.textContent).toContain('내 차례입니다.');
    expect(secondControllerHost.querySelector('.controller-turn-status')?.textContent).toContain('현재 PLAYER 3 차례입니다.');

    await act(async () => { controllerRoot?.unmount(); secondControllerRoot?.unmount(); });
  });

  it('renders the joined participant view from host state while preserving touch and keyboard controls', async () => {
    class FakeWebSocket {
      static instance: FakeWebSocket | undefined;
      readyState = 0;
      onopen: (() => void) | null = null;
      onmessage: ((event: { data: string }) => void) | null = null;
      onclose: ((event?: { code?: number; reason?: string }) => void) | null = null;
      onerror: (() => void) | null = null;
      sent: string[] = [];
      constructor() { FakeWebSocket.instance = this; }
      send(value: string) { this.sent.push(value); }
      close() { this.readyState = 3; this.onclose?.({ code: 1000, reason: 'test-close' }); }
      open() { this.readyState = 1; this.onopen?.(); }
      message(data: Record<string, unknown>) { this.onmessage?.({ data: JSON.stringify(data) }); }
    }
    vi.stubGlobal('WebSocket', FakeWebSocket);
    window.history.replaceState({}, '', '/?screen=controller');
    controllerHost = document.createElement('div');
    document.body.append(controllerHost);
    controllerRoot = createRoot(controllerHost);
    const target = controllerHost;
    await act(async () => { controllerRoot?.render(<App />); });

    const button = (label: string) => Array.from(target.querySelectorAll<HTMLButtonElement>('button')).find((item) => item.textContent?.trim() === label);
    await act(async () => { button('Wi-Fi LAN 연결')?.click(); });
    const room = target.querySelector<HTMLInputElement>('#room-code');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    await act(async () => {
      setter?.call(room, 'A7K2P9');
      room?.dispatchEvent(new Event('input', { bubbles: true }));
      target.querySelector('form.lan-connect')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    const socket = FakeWebSocket.instance;
    expect(socket).toBeDefined();
    await act(async () => { socket?.open(); });
    const gameState = applyRoll(applyRoll(createGame(['A', 'B']), 7), 2);
    await act(async () => {
      socket?.message({
        type: 'joined',
        participantId: 'remote-a',
        playerSlot: 0,
        roster: [{ id: 'remote-a', name: 'Phone A', playerSlot: 0, connected: true }],
        gameState,
      });
    });

    const scene = target.querySelector<HTMLElement>('[data-testid="participant-first-person-scene"]');
    expect(scene?.dataset.renderState).toBe('ready');
    expect(scene?.dataset.participantId).toBe('remote-a');
    expect(target.textContent).toContain('Phone A');
    expect(target.textContent).toContain('9점');
    expect(target.textContent).toContain('다른 플레이어 차례');
    const turnGuidance = target.querySelector<HTMLElement>('.controller-turn-status');
    expect(turnGuidance?.getAttribute('role')).toBeNull();
    expect(turnGuidance?.hasAttribute('aria-live')).toBe(false);
    expect(target.querySelector('.participant-scene-footer[role="status"][aria-live="polite"][aria-atomic="true"]')).not.toBeNull();
    expect(target.querySelector('#pin-power')?.getAttribute('type')).toBe('range');
    expect(target.querySelector('#pin-power')?.hasAttribute('disabled')).toBe(false);
    expect(target.querySelector('[data-testid="participant-first-person-viewport"]')?.getAttribute('tabindex')).toBe('0');
    expect(button('터치로 던지기')?.disabled).toBe(true);
    expect(target.querySelector('#controller-roll-guidance')?.textContent).toContain('대기 중 · PLAYER');
    expect(button('터치로 던지기')?.getAttribute('aria-describedby')).toBe('controller-roll-guidance');
    expect(button('같은 기기 미리보기')?.disabled).toBe(true);
    expect(target.querySelector('#controller-mode-guidance')?.textContent).toContain('먼저 ‘연결 해제’를 눌러');
    expect(socket?.sent.map((message) => JSON.parse(message as string).type)).toContain('join');

    await act(async () => { button('연결 해제')?.click(); });
    expect(socket?.readyState).toBe(3);
    expect(button('같은 기기 미리보기')?.disabled).toBe(false);
    await act(async () => { button('같은 기기 미리보기')?.click(); });
    expect(target.querySelector('form.lan-connect')).toBeNull();
    expect(target.textContent).toContain('미리보기는 같은 기기·같은 브라우저 프로필 안에서만 작동합니다.');
  });
});


describe('three independent browser profiles under deterministic reconnect interleavings', () => {
  class FakeWebSocket {
    static instances: FakeWebSocket[] = [];
    readyState = 0;
    onopen: (() => void) | null = null;
    onmessage: ((event: { data: string }) => void) | null = null;
    onclose: ((event?: { code?: number; reason?: string }) => void) | null = null;
    onerror: (() => void) | null = null;
    sent: string[] = [];
    constructor() { FakeWebSocket.instances.push(this); }
    send(value: string) { this.sent.push(value); }
    close() { this.readyState = 3; this.onclose?.({ code: 1000, reason: 'three-profile-reconnect-test' }); }
    open() { this.readyState = 1; this.onopen?.(); }
    message(data: Record<string, unknown>) { this.onmessage?.({ data: JSON.stringify(data) }); }
  }

  const createProfileStorage = (): Storage => {
    const values = new Map<string, string>();
    return {
      get length() { return values.size; },
      clear() { values.clear(); },
      getItem(key: string) { return values.get(key) ?? null; },
      key(index: number) { return Array.from(values.keys())[index] ?? null; },
      removeItem(key: string) { values.delete(key); },
      setItem(key: string, value: string) { values.set(key, String(value)); },
    } as Storage;
  };

  let roots: Root[] = [];
  let hosts: HTMLDivElement[] = [];

  afterEach(() => {
    roots.forEach((root) => act(() => root.unmount()));
    hosts.forEach((host) => host.remove());
    roots = [];
    hosts = [];
    vi.useRealTimers();
    vi.unstubAllGlobals();
    window.history.replaceState({}, '', '/');
  });

  it('preserves identity, converges roster, and keeps each controller view current through three ordered reconnect rounds', async () => {
    const profiles = ['A', 'B', 'C'].map((name) => ({ name, storage: createProfileStorage() }));
    const createHost = () => {
      const host = document.createElement('div');
      document.body.append(host);
      hosts.push(host);
      roots.push(createRoot(host));
    };
    createHost();
    createHost();
    createHost();

    vi.useFakeTimers();
    vi.stubGlobal('WebSocket', FakeWebSocket);
    window.history.replaceState({}, '', '/?screen=controller');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;

    await act(async () => { roots.forEach((root) => root.render(<App />)); });

    const connectProfile = async (index: number) => {
      vi.stubGlobal('localStorage', profiles[index].storage);
      const target = hosts[index];
      const connectButton = Array.from(target.querySelectorAll<HTMLButtonElement>('button'))
        .find((button) => button.textContent?.trim() === 'Wi-Fi LAN 연결');
      await act(async () => { connectButton?.click(); });
      const room = target.querySelector<HTMLInputElement>('#room-code');
      await act(async () => {
        setter?.call(room, 'THREE8');
        room?.dispatchEvent(new Event('input', { bubbles: true }));
        target.querySelector('form.lan-connect')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      });
    };

    for (let index = 0; index < profiles.length; index += 1) await connectProfile(index);
    const initialSockets = FakeWebSocket.instances.slice(0, 3);
    expect(initialSockets).toHaveLength(3);
    await act(async () => { initialSockets.forEach((socket) => socket.open()); });

    const participantIds = initialSockets.map((socket) => JSON.parse(socket.sent[0]).playerId as string);
    expect(new Set(participantIds).size).toBe(3);
    participantIds.forEach((id, index) => {
      expect(profiles[index].storage.getItem('wii-party-home.controller-id')).toBe(id);
    });

    const initialState = createGame(['A', 'B', 'C']);
    const initialRoster: Array<{ id: string; name: string; playerSlot: number; connected: boolean }> = [];
    const initialSnapshotSizes: number[] = [];
    for (let index = 0; index < 3; index += 1) {
      initialRoster.push({ id: participantIds[index], name: 'Profile ' + profiles[index].name, playerSlot: index, connected: true });
      initialSnapshotSizes.push(initialRoster.length);
      await act(async () => {
        initialSockets[index].message({ type: 'roster', roster: initialRoster.slice() });
        initialSockets[index].message({
          type: 'joined', participantId: participantIds[index], playerSlot: index,
          stateRevision: 1, roster: initialRoster.slice(), gameState: initialState,
        });
      });
    }
    expect(initialSnapshotSizes).toEqual([1, 2, 3]);
    for (const socket of initialSockets) {
      await act(async () => { socket.message({ type: 'roster', roster: initialRoster }); });
    }
    for (let index = 0; index < hosts.length; index += 1) {
        expect(hosts[index].textContent).toContain('참가자 3명');
        expect(hosts[index].textContent).toContain('참가자 3명 · Profile ' + profiles[index].name);
      }

    let activeSockets = initialSockets;
    const closeOrders = [[2, 0, 1], [1, 2, 0], [0, 1, 2]];
    const openOrders = [[1, 0, 2], [2, 1, 0], [0, 2, 1]];
    const joinedOrders = [[2, 1, 0], [0, 2, 1], [1, 0, 2]];
    const slotAssignments = [[1, 2, 0], [2, 0, 1], [0, 1, 2]];

    for (let round = 0; round < closeOrders.length; round += 1) {
      const supersededSockets = activeSockets.slice();
      await act(async () => {
        for (const profileIndex of closeOrders[round]) supersededSockets[profileIndex].close();
      });
      expect(hosts.every((host) => host.textContent?.includes('마지막 확인 상태'))).toBe(true);

      const previousSocketCount = FakeWebSocket.instances.length;
      await act(async () => { await vi.advanceTimersByTimeAsync(750); });
      const createdSockets = FakeWebSocket.instances.slice(previousSocketCount);
      expect(createdSockets).toHaveLength(3);
      const nextSockets: FakeWebSocket[] = [];
      closeOrders[round].forEach((profileIndex, orderIndex) => { nextSockets[profileIndex] = createdSockets[orderIndex]; });

      await act(async () => {
        for (const profileIndex of openOrders[round]) nextSockets[profileIndex].open();
      });
      nextSockets.forEach((socket, index) => {
        expect(JSON.parse(socket.sent[0]).playerId).toBe(participantIds[index]);
      });

      const slots = slotAssignments[round];
      const roster = profiles.map((profile, index) => ({
        id: participantIds[index], name: 'Profile ' + profile.name, playerSlot: slots[index], connected: true,
      }));
      const snapshotSizes: number[] = [];
      const joinedSoFar: typeof roster = [];
      for (const profileIndex of joinedOrders[round]) {
        joinedSoFar.push(roster[profileIndex]);
        snapshotSizes.push(joinedSoFar.length);
        await act(async () => {
          nextSockets[profileIndex].message({ type: 'roster', roster: joinedSoFar.slice() });
          nextSockets[profileIndex].message({
            type: 'joined', participantId: participantIds[profileIndex], playerSlot: slots[profileIndex],
            stateRevision: 1 + round * 2, roster: joinedSoFar.slice(), gameState: initialState,
          });
        });
      }
      expect(snapshotSizes).toEqual([1, 2, 3]);

      for (const profileIndex of openOrders[round]) {
        await act(async () => { nextSockets[profileIndex].message({ type: 'roster', roster }); });
      }
      for (let index = 0; index < hosts.length; index += 1) {
        expect(hosts[index].textContent).toContain('참가자 3명');
        expect(hosts[index].textContent).toContain('참가자 3명 · Profile ' + profiles[index].name);
      }

      const activePlayer = slots[(round + 1) % 3];
      const acceptedState = { ...initialState, activePlayer };
      const obsoleteState = { ...initialState, activePlayer: (activePlayer + 1) % 3 };
      const joinedRevision = 1 + round * 2;
      await act(async () => {
        for (const socket of supersededSockets) {
          socket.message({ type: 'game_state', revision: joinedRevision + 100, state: obsoleteState });
        }
        for (const socket of nextSockets) {
          socket.message({ type: 'game_state', revision: joinedRevision + 1, state: acceptedState });
          socket.message({ type: 'game_state', revision: joinedRevision, state: obsoleteState });
        }
      });

      for (let index = 0; index < 3; index += 1) {
        const status = hosts[index].querySelector('.controller-turn-status')?.textContent ?? '';
        if (slots[index] === activePlayer) expect(status).toContain('내 차례입니다.');
        else expect(status).toContain('현재 PLAYER ' + (activePlayer + 1) + ' 차례입니다.');
        expect(profiles[index].storage.getItem('wii-party-home.controller-id')).toBe(participantIds[index]);
      }
      activeSockets = nextSockets;
    }
  });
});


describe('active player LAN connectivity guidance', () => {
  it('distinguishes connected, disconnected, reconnecting, missing, and completed player states', () => {
    const game = createGame(['A', 'B']);
    const roster = [
      { id: 'a', name: 'Phone A', playerSlot: 0, connected: true },
      { id: 'b', name: 'Phone B', playerSlot: 1, connected: false },
    ];
    expect(describeLanTurnConnectivity(game, roster, '연결됨')).toContain('Phone A 스마트폰 연결됨');
    expect(describeLanTurnConnectivity({ ...game, activePlayer: 1 }, roster, '연결됨')).toContain('Phone B 스마트폰 연결 끊김');
    expect(describeLanTurnConnectivity({ ...game, activePlayer: 1 }, roster, '재연결 대기')).toContain('최신 연결 상태는 확인 전');
    expect(describeLanTurnConnectivity(game, [], '연결됨')).toContain('연결 상태를 확인하고 있습니다');
    expect(describeLanTurnConnectivity({ ...game, complete: true }, roster, '연결됨')).toContain('경기 종료');
  });

  it('shows the disconnected active controller beside the TV turn during a live LAN match', async () => {
    class FakeWebSocket {
      static instance: FakeWebSocket | undefined;
      readyState = 0;
      onopen: (() => void) | null = null;
      onmessage: ((event: { data: string }) => void) | null = null;
      onclose: (() => void) | null = null;
      onerror: (() => void) | null = null;
      sent: string[] = [];
      constructor() { FakeWebSocket.instance = this; }
      send(value: string) { this.sent.push(value); }
      close() { this.readyState = 3; this.onclose?.(); }
      open() { this.readyState = 1; this.onopen?.(); }
      message(data: Record<string, unknown>) { this.onmessage?.({ data: JSON.stringify(data) }); }
    }
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    localStorage.setItem('wii-party-home.tv-room-code', 'A7K2P9');
    vi.stubGlobal('WebSocket', FakeWebSocket);
    const prompt = vi.spyOn(window, 'prompt').mockReturnValue('test-tv-credential'.padEnd(40, 'x'));
    window.history.replaceState({}, '', '/?screen=tv');
    try {
      await act(async () => { root.render(<App />); });
      const socket = FakeWebSocket.instance;
      expect(socket).toBeDefined();
      await act(async () => { socket?.open(); });
      await act(async () => {
        socket?.message({ type: 'joined', stateRevision: 0, gameState: createGame(['A', 'B']),
          roster: [{ id: 'a', name: 'Phone A', playerSlot: 0, connected: false }, { id: 'b', name: 'Phone B', playerSlot: 1, connected: true }] });
      });
      expect(host.querySelector('.lan-active-player-status')?.textContent).toContain('Phone A 스마트폰 연결 끊김');
      expect(host.querySelector('.turn-status')?.textContent).toContain('현재 차례: A');
    } finally {
      act(() => root.unmount());
      host.remove();
      localStorage.removeItem('wii-party-home.tv-room-code');
      prompt.mockRestore();
      vi.unstubAllGlobals();
      window.history.replaceState({}, '', '/');
    }
  });
});

describe('LAN bowling lobby roster', () => {
  it('starts a three-player match from the actual contiguous TV-assigned controller slots', () => {
    const names = projectLanMatchPlayerNames([
      { id: 'controller-three', name: '세 번째 선수', playerSlot: 2, connected: true },
      { id: 'controller-one', name: '첫 번째 선수', playerSlot: 0, connected: true },
      { id: 'controller-two', name: '두 번째 선수', playerSlot: 1, connected: true },
    ]);
    expect(names).toEqual(['첫 번째 선수', '두 번째 선수', '세 번째 선수']);
    let game = createGame(names ?? []);
    expect(game.players.map((player) => player.name)).toEqual(['첫 번째 선수', '두 번째 선수', '세 번째 선수']);
    for (let player = 0; player < 3; player += 1) {
      game = applyRoll(game, 5);
      game = applyRoll(game, 5);
    }
    expect(game.players).toHaveLength(3);
    expect(game.frame).toBe(2);
    expect(game.activePlayer).toBe(0);
    expect(projectLanMatchPlayerNames([
      { id: 'controller-one', name: '첫 번째 선수', playerSlot: 0, connected: true },
      { id: 'controller-three', name: '세 번째 선수', playerSlot: 2, connected: true },
    ])).toBeNull();
  });
});


describe('authoritative roll outcome projection', () => {
  it('projects the accepted pin count and the next player from host-owned game states', () => {
    const initial = createGame(['A', 'B']);
    const first = applyRoll(initial, 4);
    const spare = applyRoll(first, 6);
    expect(findAcceptedRoll(initial, first)).toBe(4);
    expect(findAcceptedRoll(first, spare)).toBe(6);
    expect(findAcceptedRoll(initial, spare)).toBeNull();
    const feedback = describeRollFeedback(first, 6, spare);
    expect(feedback.kind).toBe('spare');
    expect(feedback.text).toContain('이번 투구 6핀');
    expect(feedback.nextTurn).toBe('다음 차례: B · 1프레임 1구');
  });
});

describe('LAN bowling roll confirmation feedback', () => {
  class FakeWebSocket {
    static instance: FakeWebSocket | undefined;
    readyState = 0;
    onopen: (() => void) | null = null;
    onmessage: ((event: { data: string }) => void) | null = null;
    onclose: (() => void) | null = null;
    onerror: (() => void) | null = null;
    sent: string[] = [];
    constructor() { FakeWebSocket.instance = this; }
    send(value: string) { this.sent.push(value); }
    close() { this.readyState = 3; this.onclose?.(); }
    open() { this.readyState = 1; this.onopen?.(); }
    message(data: Record<string, unknown>) { this.onmessage?.({ data: JSON.stringify(data) }); }
  }

  let root: Root | undefined;
  let host: HTMLDivElement | undefined;

  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    vi.unstubAllGlobals();
    window.history.replaceState({}, '', '/');
  });

  it('blocks repeat taps until the authoritative TV state reflects the accepted roll', async () => {
    vi.stubGlobal('WebSocket', FakeWebSocket);
    window.history.replaceState({}, '', '/?screen=controller');
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    await act(async () => { root?.render(<App />); });

    const button = (label: string) => Array.from(host!.querySelectorAll<HTMLButtonElement>('button'))
      .find((item) => item.textContent?.trim() === label);
    await act(async () => { button('Wi-Fi LAN 연결')?.click(); });
    const room = host.querySelector<HTMLInputElement>('#room-code');
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    await act(async () => {
      setter?.call(room, 'A7K2P9');
      room?.dispatchEvent(new Event('input', { bubbles: true }));
      host!.querySelector('form.lan-connect')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    const socket = FakeWebSocket.instance;
    expect(socket).toBeDefined();
    await act(async () => { socket?.open(); });
    const initial = createGame(['A', 'B']);
    await act(async () => {
      socket?.message({
        type: 'joined', participantId: 'remote-a', playerSlot: 0, stateRevision: 5,
        roster: [{ id: 'remote-a', name: 'Phone A', playerSlot: 0, connected: true }],
        gameState: initial, pendingRoll: null,
      });
    });

    const rollButton = button('터치로 던지기');
    expect(rollButton?.disabled).toBe(false);
    await act(async () => { rollButton?.click(); });
    expect(socket?.sent.map((entry) => JSON.parse(entry).type).filter((type) => type === 'roll')).toHaveLength(1);
    expect(button('TV 반영 대기 중…')?.disabled).toBe(true);
    expect(host.textContent).toContain('TV 화면 반영을 기다리는 중');

    const eventId = JSON.parse(socket!.sent.find((entry) => JSON.parse(entry).type === 'roll')!).eventId;
    await act(async () => { socket?.message({ type: 'ack', eventId, status: 'delivered' }); });
    expect(button('TV 반영 대기 중…')?.disabled).toBe(true);
    expect(host.textContent).toContain('점수판과 시점 갱신을 기다리는 중');

    const accepted = applyRoll(initial, 4);
    await act(async () => { socket?.message({ type: 'game_state', revision: 6, state: accepted }); });
    expect(button('터치로 던지기')?.disabled).toBe(false);
    expect(host.textContent).toContain('투구 결과가 TV 화면에 반영되었습니다.');
    expect(host.querySelector('.controller-roll-result .roll-feedback')?.textContent).toContain('이번 투구 4핀');
    expect(host.querySelector('.controller-next-turn')?.textContent).toBe('다음 투구: A · 1프레임 2구');
    await act(async () => { socket?.message({ type: 'game_state', revision: 7, state: initial }); });
    expect(host.querySelector('.controller-roll-result')).toBeNull();

    await act(async () => { button('터치로 던지기')?.click(); });
    expect(button('TV 반영 대기 중…')?.disabled).toBe(true);
    const rollEvents = socket!.sent.filter((entry) => JSON.parse(entry).type === 'roll');
    const secondEventId = JSON.parse(rollEvents[rollEvents.length - 1]).eventId;
    await act(async () => {
      socket?.message({ type: 'ack', eventId: secondEventId, status: 'rejected', reason: 'out_of_turn' });
    });
    expect(button('터치로 던지기')?.disabled).toBe(false);
    expect(host.textContent).toContain('투구가 승인되지 않았습니다.');

    await act(async () => { button('터치로 던지기')?.click(); });
    expect(button('TV 반영 대기 중…')?.disabled).toBe(true);
    await act(async () => {
      socket?.message({
        type: 'joined', participantId: 'remote-a', playerSlot: 0, stateRevision: 6,
        roster: [{ id: 'remote-a', name: 'Phone A', playerSlot: 0, connected: true }],
        gameState: accepted, pendingRoll: { playerId: 'remote-a', playerSlot: 0, eventId: 'restored-pending-event' },
      });
    });
    expect(button('TV 반영 대기 중…')?.disabled).toBe(true);
    expect(host.textContent).toContain('이전 투구가 호스트에 보존되어');
    await act(async () => { socket?.message({ type: 'game_state', revision: 7, state: accepted }); });
    expect(button('터치로 던지기')?.disabled).toBe(false);
  });
});
