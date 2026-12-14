import { describe, expect, it } from 'vitest';
import { resolveControllerPins, resolveControllerPinsForLimit } from './input';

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


describe('controller pins respect the remaining rack', () => {
  it('clamps the displayed/requested touch value to the host-reported remaining pins', () => {
    expect(resolveControllerPinsForLimit(false, 0, 5, 3)).toBe(3);
    expect(resolveControllerPinsForLimit(false, 0, 2, 3)).toBe(2);
  });
  it('applies the same remaining-pin limit to motion input', () => {
    expect(resolveControllerPinsForLimit(true, 1, 5, 3)).toBe(3);
  });
  it('normalizes invalid limits and never exceeds the bowling rack', () => {
    expect(resolveControllerPinsForLimit(false, 0, 8, -2)).toBe(0);
    expect(resolveControllerPinsForLimit(false, 0, 8, 99)).toBe(8);
    expect(resolveControllerPinsForLimit(false, 0, 8, Number.NaN)).toBe(8);
  });
});
