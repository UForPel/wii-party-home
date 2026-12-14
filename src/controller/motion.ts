export type MotionVector = { x: number; y: number; z: number };
export type MotionSample = {
  tilt: number;
  shake: number;
  acceleration: MotionVector;
  rotationRate: MotionVector | null;
};

const finite = (value: number | null | undefined, fallback = 0) =>
  typeof value === 'number' && Number.isFinite(value) ? value : fallback;

export function readMotion(event: DeviceMotionEvent): MotionSample {
  const gravity = event.accelerationIncludingGravity;
  const x = finite(gravity?.x), y = finite(gravity?.y), z = finite(gravity?.z, 9.81);
  const linear = event.acceleration;
  const acceleration = {
    x: finite(linear?.x),
    y: finite(linear?.y),
    z: finite(linear?.z),
  };
  const rate = event.rotationRate;
  const rotationRate = rate && [rate.alpha, rate.beta, rate.gamma].some((value) => value !== null)
    ? { x: finite(rate.alpha), y: finite(rate.beta), z: finite(rate.gamma) }
    : null;
  const tilt = Math.atan2(x, Math.sqrt(y * y + z * z)) / (Math.PI / 2);
  return {
    tilt: Math.max(-1, Math.min(1, Number.isFinite(tilt) ? tilt : 0)),
    shake: Math.hypot(acceleration.x, acceleration.y, acceleration.z),
    acceleration,
    rotationRate,
  };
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
