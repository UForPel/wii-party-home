// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import { applyRoll, createGame } from '../game/bowling';
import ParticipantFirstPersonScene from './ParticipantFirstPersonScene';
import TvFirstPersonViews from './TvFirstPersonViews';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('participant first-person scene renderer', () => {
  let root: Root | undefined;
  let host: HTMLDivElement | undefined;

  function mount(node: React.ReactNode) {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(node));
    return host;
  }

  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
  });

  const participant = { id: 'remote-a', name: 'Phone A', playerSlot: 0 };

  it('does not show stale host state while the LAN connection is reconnecting', () => {
    const game = createGame(['A', 'B']);
    const target = mount(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="재연결 대기" />);
    expect(target.querySelector('[data-render-state="waiting"]')).not.toBeNull();
    expect(target.querySelector('[data-testid="participant-first-person-viewport"]')).toBeNull();
    expect(target.textContent).toContain('재연결을 기다리는 중');
  });

  it('restores keyboard focus to the participant viewport after reconnect without stealing moved focus', () => {
    const game = createGame(['A', 'B']);
    const target = mount(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />);
    const firstViewport = target.querySelector<HTMLElement>('[data-testid="participant-first-person-viewport"]');
    expect(firstViewport).not.toBeNull();
    act(() => firstViewport?.focus());
    expect(document.activeElement).toBe(firstViewport);

    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="재연결 대기" />));
    expect(target.querySelector('[data-testid="participant-first-person-viewport"]')).toBeNull();

    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결 중" />));
    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />));
    const restoredViewport = target.querySelector<HTMLElement>('[data-testid="participant-first-person-viewport"]');
    expect(document.activeElement).toBe(restoredViewport);

    const externalButton = document.createElement('button');
    externalButton.textContent = '다른 조작';
    document.body.append(externalButton);
    act(() => externalButton.focus());
    expect(document.activeElement).toBe(externalButton);
    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="재연결 대기" />));
    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />));
    expect(document.activeElement).toBe(externalButton);
    externalButton.remove();
  });

  it('does not reclaim focus after the user moves to another control while reconnecting', () => {
    const game = createGame(['A', 'B']);
    const target = mount(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />);
    const viewport = target.querySelector<HTMLElement>('[data-testid="participant-first-person-viewport"]');
    const externalButton = document.createElement('button');
    externalButton.textContent = '다른 조작';
    document.body.append(externalButton);

    act(() => viewport?.focus());
    expect(document.activeElement).toBe(viewport);
    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="재연결 대기" />));
    expect(target.querySelector('[data-testid="participant-first-person-viewport"]')).toBeNull();

    act(() => externalButton.focus());
    expect(document.activeElement).toBe(externalButton);
    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결 중" />));
    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />));

    expect(document.activeElement).toBe(externalButton);
    externalButton.remove();
  });

  it('shows a waiting state until host game state arrives after connection', () => {
    const target = mount(<ParticipantFirstPersonScene game={null} participant={participant} connectionStatus="연결됨" />);
    expect(target.querySelector('[data-render-state="waiting"]')).not.toBeNull();
    expect(target.textContent).toContain('동기화된 경기 상태');
  });

  it('explains unassigned and invalid slots without inventing a camera scene', () => {
    const game = createGame(['A', 'B']);
    const unassigned = mount(<ParticipantFirstPersonScene game={game} participant={{ ...participant, playerSlot: null }} connectionStatus="연결됨" />);
    expect(unassigned.querySelector('[data-render-state="unassigned"]')).not.toBeNull();
    expect(unassigned.querySelector('.participant-first-person-viewport')).toBeNull();
    act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    const invalid = mount(<ParticipantFirstPersonScene game={game} participant={{ ...participant, playerSlot: 7 }} connectionStatus="연결됨" />);
    expect(invalid.querySelector('[data-render-state="invalid-slot"]')).not.toBeNull();
  });

  it('renders only the assigned participant score, turn, lane and pin count', () => {
    const game = applyRoll(applyRoll(createGame(['A', 'B']), 7), 2);
    const target = mount(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />);
    const scene = target.querySelector<HTMLElement>('[data-testid="participant-first-person-scene"]');
    const viewport = target.querySelector<HTMLElement>('[data-testid="participant-first-person-viewport"]');
    expect(scene?.dataset.renderState).toBe('ready');
    expect(scene?.dataset.participantId).toBe('remote-a');
    expect(scene?.dataset.playerSlot).toBe('0');
    expect(viewport?.getAttribute('tabindex')).toBe('0');
    expect(viewport?.dataset.motion).toBe('host-accepted-roll-and-reduced-motion-safe');
    expect(target.textContent).toContain('9점');
    expect(target.textContent).toContain('다른 플레이어 차례');
    expect(target.querySelectorAll('.participant-scene-pin-rack i')).toHaveLength(game.pins);
    expect(target.querySelector('.participant-scene-lane')).not.toBeNull();
    expect(target.querySelector('.participant-scene-ball')).not.toBeNull();
    expect(viewport?.getAttribute('aria-label')).toContain('Phone A');
    expect(viewport?.dataset.fieldOfView).toBe('72');
  });

  it('animates only a newly host-accepted roll for this participant', () => {
    const initial = createGame(['A', 'B']);
    const target = mount(<ParticipantFirstPersonScene game={initial} participant={participant} connectionStatus="연결됨" />);
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(false);

    const ownRoll = applyRoll(initial, 4);
    act(() => root?.render(<ParticipantFirstPersonScene game={ownRoll} participant={participant} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(true);
    expect(target.textContent).toContain('내 투구가 TV에 반영되었습니다.');
    const announcement = target.querySelector('[data-testid="participant-first-person-scene"] .participant-scene-footer[role="status"]');
    expect(announcement?.getAttribute('aria-live')).toBe('polite');
    expect(announcement?.getAttribute('aria-atomic')).toBe('true');
    expect(target.querySelectorAll('[data-testid="participant-first-person-scene"] [role="status"]')).toHaveLength(1);
    expect(announcement?.textContent).toContain('내 투구가 TV에 반영되었습니다.');

    const ownSecondBall = applyRoll(ownRoll, 3);
    act(() => root?.render(<ParticipantFirstPersonScene game={ownSecondBall} participant={participant} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(true);

    const otherPlayerRoll = applyRoll(ownSecondBall, 8);
    act(() => root?.render(<ParticipantFirstPersonScene game={otherPlayerRoll} participant={participant} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(false);
    expect(target.textContent).not.toContain('내 투구가 TV에 반영되었습니다.');
  });

  it('does not carry accepted-roll feedback across participant identity or slot changes', () => {
    const initial = createGame(['A', 'B']);
    const firstRoll = applyRoll(initial, 4);
    const target = mount(<ParticipantFirstPersonScene game={initial} participant={participant} connectionStatus="연결됨" />);
    act(() => root?.render(<ParticipantFirstPersonScene game={firstRoll} participant={participant} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(true);

    const replacementIdentity = { ...participant, id: 'remote-b', name: 'Phone B' };
    act(() => root?.render(<ParticipantFirstPersonScene game={firstRoll} participant={replacementIdentity} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(false);
    expect(target.textContent).not.toContain('내 투구가 TV에 반영되었습니다.');

    const ownSecondBall = applyRoll(firstRoll, 3);
    act(() => root?.render(<ParticipantFirstPersonScene game={ownSecondBall} participant={replacementIdentity} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(true);

    const otherFirstBall = applyRoll(ownSecondBall, 4);
    const otherSecondBall = applyRoll(otherFirstBall, 3);
    expect(otherSecondBall.players[1].rolls).toHaveLength(2);
    act(() => root?.render(<ParticipantFirstPersonScene game={otherSecondBall} participant={{ ...replacementIdentity, playerSlot: 1 }} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(false);
    expect(target.textContent).not.toContain('내 투구가 TV에 반영되었습니다.');
  });

  it('keeps the final accepted roll feedback when that roll completes the game', () => {
    const beforeFinalRoll = {
      ...createGame(['A']),
      frame: 10,
      ball: 3,
      pins: 10,
      players: [{ id: '1', name: 'A', rolls: Array.from({ length: 11 }, () => 10), score: 290 }],
    };
    const target = mount(<ParticipantFirstPersonScene game={beforeFinalRoll} participant={{ id: 'remote-a', name: 'Phone A', playerSlot: 0 }} connectionStatus="연결됨" />);
    const finalRoll = applyRoll(beforeFinalRoll, 10);
    expect(finalRoll.complete).toBe(true);
    act(() => root?.render(<ParticipantFirstPersonScene game={finalRoll} participant={{ id: 'remote-a', name: 'Phone A', playerSlot: 0 }} connectionStatus="연결됨" />));
    expect(target.textContent).toContain('경기가 완료되었습니다.');
    expect(target.textContent).toContain('내 투구가 TV에 반영되었습니다.');
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(true);
  });

  it('retains accessible roll confirmation for the Reduced Motion presentation', () => {
    const initial = createGame(['A', 'B']);
    const target = mount(<ParticipantFirstPersonScene game={initial} participant={participant} connectionStatus="연결됨" />);
    act(() => root?.render(<ParticipantFirstPersonScene game={applyRoll(initial, 4)} participant={participant} connectionStatus="연결됨" />));
    expect(target.textContent).toContain('내 투구가 TV에 반영되었습니다.');
    const viewport = target.querySelector<HTMLElement>('[data-testid="participant-first-person-viewport"]');
    expect(viewport?.dataset.motion).toBe('host-accepted-roll-and-reduced-motion-safe');
  });

  it('does not replay a historical roll on first connection or reconnect', () => {
    const game = applyRoll(createGame(['A', 'B']), 6);
    const target = mount(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />);
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(false);

    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="재연결 대기" />));
    act(() => root?.render(<ParticipantFirstPersonScene game={game} participant={participant} connectionStatus="연결됨" />));
    expect(target.querySelector('.participant-scene-ball')?.classList.contains('is-rolling')).toBe(false);
    expect(target.textContent).not.toContain('내 투구가 TV에 반영되었습니다.');
  });

  it('keeps two participant renders isolated and shows the completed state', () => {
    const game = applyRoll(applyRoll(createGame(['A', 'B']), 7), 2);
    const target = mount(
      <div>
        <ParticipantFirstPersonScene game={game} participant={{ id: 'remote-a', name: 'Phone A', playerSlot: 0 }} connectionStatus="연결됨" />
        <ParticipantFirstPersonScene game={game} participant={{ id: 'remote-b', name: 'Phone B', playerSlot: 1 }} connectionStatus="연결됨" />
      </div>,
    );
    const scenes = Array.from(target.querySelectorAll<HTMLElement>('[data-testid="participant-first-person-scene"]'));
    expect(scenes).toHaveLength(2);
    expect(scenes.map((scene) => scene.dataset.participantId)).toEqual(['remote-a', 'remote-b']);
    expect(scenes[0].textContent).toContain('9점');
    expect(scenes[0].textContent).toContain('다른 플레이어 차례');
    expect(scenes[1].textContent).toContain('0점');
    expect(scenes[1].textContent).toContain('내 차례');

    act(() => root?.render(
      <ParticipantFirstPersonScene
        game={{ ...game, complete: true }}
        participant={{ id: 'remote-b', name: 'Phone B', playerSlot: 1 }}
        connectionStatus="연결됨"
      />,
    ));
    expect(target.textContent).toContain('경기 종료');
    expect(target.querySelector('[data-testid="participant-first-person-viewport"]')).not.toBeNull();
  });
  it('renders three independent TV first-person views and emphasizes only the authoritative active player', () => {
    const initial = createGame(['Player One', 'Player Two', 'Player Three']);
    const afterFirstPlayer = applyRoll(applyRoll(initial, 5), 5);
    expect(afterFirstPlayer.activePlayer).toBe(1);
    const target = mount(<TvFirstPersonViews game={afterFirstPlayer} />);
    const scenes = Array.from(target.querySelectorAll<HTMLElement>('[data-testid="participant-first-person-scene"]'));
    expect(scenes).toHaveLength(3);
    expect(scenes.map((scene) => scene.dataset.playerSlot)).toEqual(['1', '0', '2']);
    expect(scenes.map((scene) => scene.dataset.activeTurn)).toEqual(['true', 'false', 'false']);
    expect(scenes[0].classList.contains('is-spotlight')).toBe(true);
    expect(scenes.slice(1).every((scene) => !scene.classList.contains('is-spotlight'))).toBe(true);
    expect(scenes.map((scene) => scene.getAttribute('aria-current'))).toEqual(['true', null, null]);
    expect(new Set(scenes.map((scene) => scene.getAttribute('aria-labelledby'))).size).toBe(3);
    expect(target.textContent).toContain('PLAYER 1 1인칭 시점');
    expect(target.textContent).toContain('PLAYER 2 1인칭 시점');
    expect(target.textContent).toContain('PLAYER 3 1인칭 시점');
    expect(scenes[0].textContent).toContain('Player Two');
    expect(scenes[1].textContent).toContain('Player One');
    expect(scenes[2].textContent).toContain('Player Three');
    expect(scenes[0].querySelector('.participant-first-person-viewport')?.getAttribute('tabindex')).toBe('0');
    expect(scenes.every((scene) => scene.querySelector('.participant-first-person-viewport') !== null)).toBe(true);
    const viewpoints = scenes.map((scene) => scene.querySelector<HTMLElement>('.participant-first-person-viewport')?.style.getPropertyValue('--participant-vanishing-x'));
    expect(viewpoints).toEqual(['50%', '47%', '53%']);
  });

  it('links the completed TV spotlight area to the existing final score and rank section', () => {
    const completed = { ...createGame(['Player One', 'Player Two', 'Player Three']), complete: true };
    const target = mount(<TvFirstPersonViews game={completed} />);
    const link = target.querySelector<HTMLAnchorElement>('.tv-final-score-link');
    expect(link?.getAttribute('href')).toBe('#bowling-results-title');
    expect(link?.textContent).toContain('최종 점수판과 순위 보기');
    const scenes = Array.from(target.querySelectorAll<HTMLElement>('[data-testid="participant-first-person-scene"]'));
    expect(scenes).toHaveLength(3);
    expect(scenes.every((scene) => !scene.classList.contains('is-spotlight'))).toBe(true);
  });

});
