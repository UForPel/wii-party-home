// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import SplitScreenCameras, { projectPlayerCamera } from './SplitScreenCameras';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('independent TV player camera views', () => {
  let root: Root | undefined;
  let host: HTMLDivElement | undefined;

  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
  });

  it('projects each player from a deterministic but distinct camera angle', () => {
    const left = projectPlayerCamera(0);
    const right = projectPlayerCamera(1);
    expect(left).toEqual({
      yawDeg: -11, panPercent: -4, pitchDeg: 48,
      perspectivePx: 720, horizonPercent: 34,
    });
    expect(right).toEqual({
      yawDeg: 11, panPercent: 4, pitchDeg: 48,
      perspectivePx: 720, horizonPercent: 34,
    });
    expect(left.yawDeg).not.toBe(right.yawDeg);
    expect(left.panPercent).not.toBe(right.panPercent);
  });

  it('renders two clipped player viewports with separate camera transforms and shared authoritative score labels', () => {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(
      <SplitScreenCameras
        players={[
          { id: 'p1', name: 'PLAYER 1', score: 42 },
          { id: 'p2', name: 'PLAYER 2', score: 37 },
        ]}
        activePlayer={1}
        frame={4}
        ball={2}
        rollSequence={3}
      />,
    ));

    const cameras = Array.from(host.querySelectorAll<HTMLElement>('[data-testid="player-camera"]'));
    expect(cameras).toHaveLength(2);
    expect(cameras.map((camera) => camera.dataset.cameraId)).toEqual(['p1', 'p2']);
    expect(cameras.map((camera) => camera.dataset.cameraYaw)).toEqual(['-11', '11']);
    expect(cameras[0].querySelector('[data-testid="camera-viewport"]')?.getAttribute('style')).toContain('--camera-yaw: -11deg');
    expect(cameras[1].querySelector('[data-testid="camera-viewport"]')?.getAttribute('style')).toContain('--camera-yaw: 11deg');
    expect(cameras[0].querySelector('[data-testid="camera-world"]')).not.toBe(cameras[1].querySelector('[data-testid="camera-world"]'));
    expect(cameras[0].classList.contains('active')).toBe(false);
    expect(cameras[1].classList.contains('active')).toBe(true);
    expect(cameras[0].textContent).toContain('42점');
    expect(cameras[1].textContent).toContain('37점');
    expect(cameras.every((camera) => camera.querySelector('[data-testid="camera-ball"]')?.classList.contains('is-rolling'))).toBe(true);
  });

  it('does not invent a second viewport when the game has fewer than two players', () => {
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    act(() => root?.render(
      <SplitScreenCameras
        players={[{ id: 'p1', name: 'PLAYER 1', score: 0 }]}
        activePlayer={0}
        frame={1}
        ball={1}
        rollSequence={0}
      />,
    ));
    expect(host.querySelectorAll('[data-testid="player-camera"]')).toHaveLength(1);
  });
});
