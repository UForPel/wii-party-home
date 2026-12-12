export type MotionSample = { tilt: number; shake: number };
export function readMotion(event: DeviceMotionEvent): MotionSample {
  const gravity = event.accelerationIncludingGravity;
  const x = gravity?.x ?? 0, y = gravity?.y ?? 0, z = gravity?.z ?? 9.81;
  const linear = event.acceleration;
  const sx = linear?.x ?? 0, sy = linear?.y ?? 0, sz = linear?.z ?? 0;
  const tilt = Math.atan2(x, Math.sqrt(y * y + z * z)) / (Math.PI / 2);
  return { tilt: Math.max(-1, Math.min(1, tilt)), shake: Math.sqrt(sx * sx + sy * sy + sz * sz) };
}
export async function requestMotionPermission(): Promise<boolean> {
  if (typeof window === 'undefined' || typeof DeviceMotionEvent === 'undefined') return false;
  const candidate = DeviceMotionEvent as typeof DeviceMotionEvent & { requestPermission?: () => Promise<string> };
  if (typeof candidate.requestPermission === 'function') {
    try { return (await candidate.requestPermission()) === 'granted'; } catch { return false; }
  }
  return true;
}
export function pinsFromTilt(tilt: number): number {
  return Math.max(0, Math.min(10, Math.round(5 + Math.max(-1, Math.min(1, tilt)) * 5)));
}
