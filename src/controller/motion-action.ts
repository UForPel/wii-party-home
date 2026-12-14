import type { SwingResult } from './swing';

export type MotionDirection = { x: number; y: number; z: number };
export type MotionGameId = 'bowling' | 'tennis';
export type MotionToolId = 'ball' | 'racket';

export type MotionActionContract = {
  gameId: MotionGameId;
  toolId: MotionToolId;
  direction: MotionDirection;
  speed: number;
  intensity: number;
};

export type BowlingToolMotion = {
  translateX: number;
  translateY: number;
  scale: number;
  durationMs: number;
  intensity: number;
  speed: number;
  direction: MotionDirection;
};

export type TennisRacketMotion = {
  rotationDeg: number;
  translateX: number;
  translateY: number;
  durationMs: number;
  speed: number;
  intensity: number;
};

const clamp01 = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
const round3 = (value: number) => Math.round(value * 1000) / 1000;

/** Converts a calibrated swing into a deterministic, game-neutral action value. */
export function createMotionAction(swing: SwingResult): Omit<MotionActionContract, 'gameId' | 'toolId'> {
  const direction = { x: 0, y: 0, z: 0 };
  direction[swing.axis] = swing.direction;
  return {
    direction,
    speed: clamp01(Math.max(swing.angularSpeed / 360, swing.linearAcceleration / 15)),
    intensity: clamp01(swing.intensity),
  };
}

export const bowlingMotionAdapter = {
  gameId: 'bowling' as const,
  toolId: 'ball' as const,
  project(action: MotionActionContract): BowlingToolMotion | null {
    if (action.gameId !== 'bowling' || action.toolId !== 'ball') return null;
    const intensity = clamp01(action.intensity);
    const speed = clamp01(action.speed);
    return {
      // The classifier's dominant Z axis is shown as lateral screen motion;
      // Y is vertical and X contributes directly to the horizontal projection.
      translateX: round3((action.direction.x + action.direction.z * 0.5) * intensity * 36),
      translateY: round3(-action.direction.y * intensity * 28),
      scale: round3(1 + action.direction.z * intensity * 0.08),
      durationMs: Math.round(720 - speed * 420),
      intensity,
      speed,
      direction: { ...action.direction },
    };
  },
};

export const tennisMotionAdapter = {
  gameId: 'tennis' as const,
  toolId: 'racket' as const,
  project(action: MotionActionContract): TennisRacketMotion | null {
    if (action.gameId !== 'tennis' || action.toolId !== 'racket') return null;
    const intensity = clamp01(action.intensity);
    const speed = clamp01(action.speed);
    return {
      rotationDeg: round3((action.direction.x - action.direction.y + action.direction.z) * 55 * intensity),
      translateX: round3((action.direction.x + action.direction.z * 0.5) * 30 * intensity),
      translateY: round3(-action.direction.y * 24 * intensity),
      durationMs: Math.round(700 - speed * 400),
      speed,
      intensity,
    };
  },
};

export type TennisBallState = { position: MotionDirection; velocity: MotionDirection };
export type TennisRacketPose = { position: MotionDirection; direction: MotionDirection; speed: number; intensity: number };
export type TennisCollisionResult = { collided: true; velocity: MotionDirection };

/** Pure collision projection for a future tennis scene; it does not mutate game or LAN state. */
export function resolveTennisBallCollision(
  ball: TennisBallState,
  racket: TennisRacketPose,
  contactRadius = 0.35,
): TennisCollisionResult | null {
  if (!Number.isFinite(contactRadius) || contactRadius <= 0) return null;
  const inputs = [
    ball.position.x, ball.position.y, ball.position.z,
    ball.velocity.x, ball.velocity.y, ball.velocity.z,
    racket.position.x, racket.position.y, racket.position.z,
    racket.direction.x, racket.direction.y, racket.direction.z,
  ];
  if (!inputs.every(Number.isFinite)) return null;
  const offset = {
    x: ball.position.x - racket.position.x,
    y: ball.position.y - racket.position.y,
    z: ball.position.z - racket.position.z,
  };
  const distance = Math.hypot(offset.x, offset.y, offset.z);
  if (!Number.isFinite(distance) || distance > contactRadius) return null;

  const fallbackLength = Math.hypot(racket.direction.x, racket.direction.y, racket.direction.z);
  const normal = distance > 1e-9
    ? { x: offset.x / distance, y: offset.y / distance, z: offset.z / distance }
    : fallbackLength > 1e-9
      ? { x: racket.direction.x / fallbackLength, y: racket.direction.y / fallbackLength, z: racket.direction.z / fallbackLength }
      : { x: 0, y: 1, z: 0 };
  const dot = ball.velocity.x * normal.x + ball.velocity.y * normal.y + ball.velocity.z * normal.z;
  if (dot >= 0) return null;
  const reflected = {
    x: ball.velocity.x - 2 * dot * normal.x,
    y: ball.velocity.y - 2 * dot * normal.y,
    z: ball.velocity.z - 2 * dot * normal.z,
  };
  const impulse = clamp01(racket.speed) * clamp01(racket.intensity) * 4;
  const impulseDirection = fallbackLength > 1e-9
    ? { x: racket.direction.x / fallbackLength, y: racket.direction.y / fallbackLength, z: racket.direction.z / fallbackLength }
    : normal;
  return {
    collided: true,
    velocity: {
      x: reflected.x + impulseDirection.x * impulse,
      y: reflected.y + impulseDirection.y * impulse,
      z: reflected.z + impulseDirection.z * impulse,
    },
  };
}
