import { afterEach, describe, expect, it, vi } from 'vitest';
import { readMotion, requestMotionPermission } from './motion';

afterEach(() => vi.unstubAllGlobals());

describe('motion permission fallback', () => {
  it('returns false when the browser has no DeviceMotionEvent API', async () => {
    vi.stubGlobal('DeviceMotionEvent', undefined);
    await expect(requestMotionPermission()).resolves.toBe(false);
  });

  it('returns false when the browser denies motion permission', async () => {
    class DeniedMotionEvent {
      static async requestPermission() { return 'denied'; }
    }
    vi.stubGlobal('DeviceMotionEvent', DeniedMotionEvent);
    await expect(requestMotionPermission()).resolves.toBe(false);
  });

  it('returns true only after an explicit permission grant when required', async () => {
    class GrantedMotionEvent {
      static async requestPermission() { return 'granted'; }
    }
    vi.stubGlobal('DeviceMotionEvent', GrantedMotionEvent);
    await expect(requestMotionPermission()).resolves.toBe(true);
  });
});

describe('motion sensor sample normalization', () => {
  it('reads linear acceleration and gyroscope axes without mixing them with gravity tilt', () => {
    const sample = readMotion({
      accelerationIncludingGravity: { x: 0, y: 0, z: 9.81 },
      acceleration: { x: 1, y: -2, z: 3 },
      rotationRate: { alpha: 10, beta: -20, gamma: 30 },
    } as DeviceMotionEvent);
    expect(sample.tilt).toBe(0);
    expect(sample.acceleration).toEqual({ x: 1, y: -2, z: 3 });
    expect(sample.rotationRate).toEqual({ x: 10, y: -20, z: 30 });
  });

  it('normalizes missing or non-finite sensor axes to safe zero values', () => {
    const sample = readMotion({
      accelerationIncludingGravity: { x: Number.NaN, y: null, z: null },
      acceleration: null,
      rotationRate: null,
    } as unknown as DeviceMotionEvent);
    expect(sample.acceleration).toEqual({ x: 0, y: 0, z: 0 });
    expect(sample.rotationRate).toBeNull();
    expect(Number.isFinite(sample.tilt)).toBe(true);
  });
});
