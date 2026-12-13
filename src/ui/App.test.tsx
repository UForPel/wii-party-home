// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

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
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    window.history.replaceState({}, '', '/');
  });

  it('renders ten frame columns, total, and an accessible active-turn status', () => {
    const target = mount();
    const table = target.querySelector('table[aria-label="볼링 프레임별 점수"]');
    expect(table).not.toBeNull();
    expect(table?.querySelectorAll('thead th')).toHaveLength(12);
    expect(table?.querySelectorAll('tbody tr')).toHaveLength(2);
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

    const rows = target.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(2);
    expect(rows[0].querySelectorAll('td')[9]?.textContent).toContain('7');
    expect(rows[0].querySelectorAll('td')[9]?.textContent).toContain('/');
    expect(rows[0].querySelectorAll('td')[9]?.textContent).toContain('8');
    expect(rows[0].querySelector('td:last-child strong')?.textContent).toBe('18');
    expect(rows[1].querySelector('td:last-child strong')?.textContent).toBe('18');
    expect(target.textContent).toContain('FINAL SCORE · 게임 종료');
    expect(target.querySelector('.frame-tag')?.textContent).toBe('FINAL');
    expect(target.querySelector('thead')?.textContent).toContain('F10');
  });
});
