import { describe, expect, it } from 'vitest';
import { resolveControllerPins } from './input';

describe('controller input fallback', () => {
  it('uses touch pins when motion is disabled or unavailable', () => {
    expect(resolveControllerPins(false, 0.9, 7)).toBe(7);
  });
  it('clamps touch input to valid bowling pins', () => {
    expect(resolveControllerPins(false, 0, 99)).toBe(10);
    expect(resolveControllerPins(false, 0, -4)).toBe(0);
    expect(resolveControllerPins(false, 0, Number.NaN)).toBe(0);
  });
  it('uses tilt only when motion has been explicitly enabled', () => {
    expect(resolveControllerPins(true, 1, 2)).toBe(10);
    expect(resolveControllerPins(true, -1, 9)).toBe(0);
  });
});
