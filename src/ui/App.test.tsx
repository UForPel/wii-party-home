// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('TV bowling scorecard UI', () => {
  let root: Root | undefined;
  let host: HTMLDivElement | undefined;

  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    window.history.replaceState({}, '', '/');
  });

  it('renders ten frame columns, total, and an accessible active-turn status', () => {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(<App />));

    const table = host.querySelector('table[aria-label="볼링 프레임별 점수"]');
    expect(table).not.toBeNull();
    expect(table?.querySelectorAll('thead th')).toHaveLength(12);
    expect(table?.querySelectorAll('tbody tr')).toHaveLength(2);
    expect(host.textContent).toContain('현재 차례: PLAYER 1');
    expect(host.textContent).toContain('FRAME 1 / 10');
  });

  it('updates the first-frame roll mark and total after a local roll', () => {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(<App />));

    const rollButton = Array.from(host.querySelectorAll('button')).find((button) => button.textContent?.trim() === '던지기');
    expect(rollButton).toBeDefined();
    act(() => rollButton?.click());

    const firstFrame = host.querySelector('tbody tr td');
    expect(firstFrame?.textContent).toContain('5');
    expect(host.querySelector('tbody tr td:last-child')?.textContent).toContain('5');
  });
});
