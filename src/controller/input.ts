import { pinsFromTilt } from './motion';

/** Motion is optional; touch remains the deterministic fallback. */
export function resolveControllerPins(motionEnabled: boolean, tilt: number, touchPins: number): number {
  if (motionEnabled) return pinsFromTilt(tilt);
  return Math.max(0, Math.min(10, Math.round(Number.isFinite(touchPins) ? touchPins : 0)));
}

/** Keeps the controller's visible/requested pins within the host-reported remaining pins. */
export function resolveControllerPinsForLimit(
  motionEnabled: boolean,
  tilt: number,
  touchPins: number,
  availablePins: number,
): number {
  const safeLimit = Math.max(0, Math.min(10, Math.floor(Number.isFinite(availablePins) ? availablePins : 10)));
  return Math.min(resolveControllerPins(motionEnabled, tilt, touchPins), safeLimit);
}
