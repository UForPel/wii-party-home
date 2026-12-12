import { pinsFromTilt } from './motion';

/** Motion is optional; touch remains the deterministic fallback. */
export function resolveControllerPins(motionEnabled: boolean, tilt: number, touchPins: number): number {
  if (motionEnabled) return pinsFromTilt(tilt);
  return Math.max(0, Math.min(10, Math.round(Number.isFinite(touchPins) ? touchPins : 0)));
}
