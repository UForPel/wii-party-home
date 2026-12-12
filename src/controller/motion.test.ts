import { afterEach, describe, expect, it, vi } from 'vitest';
import { requestMotionPermission } from './motion';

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
