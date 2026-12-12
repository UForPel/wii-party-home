export type MotionSample = { tilt: number; shake: number };
export function readMotion(event: DeviceMotionEvent): MotionSample {
  const a = event.accelerationIncludingGravity;
  const x = a?.x ?? 0;
  const y = a?.y ?? 0;
  const z = a?.z ?? 0;
  return { tilt: Math.max(-1, Math.min(1, x / 9.81)), shake: Math.sqrt(x*x + y*y + z*z) };
}

export async function requestMotionPermission(): Promise<boolean> {
  const candidate = DeviceMotionEvent as typeof DeviceMotionEvent & { requestPermission?: () => Promise<string> };
  if (typeof candidate.requestPermission === 'function') {
    try { return (await candidate.requestPermission()) === 'granted'; } catch { return false; }
  }
  return 'DeviceMotionEvent' in window;
}