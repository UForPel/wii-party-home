import { describe, expect, it } from 'vitest';
import {
  bowlingMotionAdapter,
  createMotionAction,
  resolveTennisBallCollision,
  tennisMotionAdapter,
  type MotionActionContract,
} from './motion-action';
import type { SwingResult } from './swing';

const swing = (overrides: Partial<SwingResult> = {}): SwingResult => ({
  detected: true, axis: 'z', direction: 1, intensity: 0.6,
  angularSpeed: 220, linearAcceleration: 3, ...overrides,
});

describe('game-specific motion action contract', () => {
  it('normalizes direction, speed, and intensity deterministically', () => {
    expect(createMotionAction(swing())).toEqual({
      direction: { x: 0, y: 0, z: 1 },
      speed: 220 / 360,
      intensity: 0.6,
    });
  });

  it('projects bowling tool movement from all action dimensions', () => {
    const action = { gameId: 'bowling', toolId: 'ball', ...createMotionAction(swing()) } as MotionActionContract;
    expect(bowlingMotionAdapter.project(action)).toEqual({
      translateX: 10.8, translateY: -0, scale: 1.048,
      durationMs: 463, intensity: 0.6,
      speed: 220 / 360, direction: { x: 0, y: 0, z: 1 },
    });
  });

  it('rejects a mismatched game/tool pair instead of applying another game adapter', () => {
    const tennis = { gameId: 'tennis', toolId: 'racket', ...createMotionAction(swing()) } as MotionActionContract;
    expect(bowlingMotionAdapter.project(tennis)).toBeNull();
    expect(tennisMotionAdapter.project({ ...tennis, gameId: 'bowling' })).toBeNull();
  });

  it('projects an independent tennis racket motion', () => {
    const action = { gameId: 'tennis', toolId: 'racket', ...createMotionAction(swing({ axis: 'x', direction: -1 })) } as MotionActionContract;
    expect(tennisMotionAdapter.project(action)).toMatchObject({
      rotationDeg: -33, translateX: -18, translateY: -0,
      durationMs: 463, speed: 220 / 360, intensity: 0.6,
    });
  });

  it('reports no tennis collision outside the contact radius', () => {
    expect(resolveTennisBallCollision(
      { position: { x: 2, y: 0, z: 0 }, velocity: { x: -1, y: 0, z: 0 } },
      { position: { x: 0, y: 0, z: 0 }, direction: { x: 1, y: 0, z: 0 }, speed: 1, intensity: 1 },
    )).toBeNull();
  });

  it('resolves a deterministic tennis ball collision inside the contact radius', () => {
    expect(resolveTennisBallCollision(
      { position: { x: 0.2, y: 0, z: 0 }, velocity: { x: -1, y: 0, z: 0 } },
      { position: { x: 0, y: 0, z: 0 }, direction: { x: 1, y: 0, z: 0 }, speed: 0.5, intensity: 0.5 },
    )).toEqual({ collided: true, velocity: { x: 2, y: 0, z: 0 } });
  });

  it('rejects non-finite collision vectors', () => {
    expect(resolveTennisBallCollision(
      { position: { x: Number.NaN, y: 0, z: 0 }, velocity: { x: -1, y: 0, z: 0 } },
      { position: { x: 0, y: 0, z: 0 }, direction: { x: 1, y: 0, z: 0 }, speed: 1, intensity: 1 },
    )).toBeNull();
  });

  it('does not reflect a ball that is already moving away from contact', () => {
    expect(resolveTennisBallCollision(
      { position: { x: 0.2, y: 0, z: 0 }, velocity: { x: 1, y: 0, z: 0 } },
      { position: { x: 0, y: 0, z: 0 }, direction: { x: 1, y: 0, z: 0 }, speed: 1, intensity: 1 },
    )).toBeNull();
  });

  it('rejects invalid collision radius', () => {
    expect(resolveTennisBallCollision(
      { position: { x: 0, y: 0, z: 0 }, velocity: { x: 0, y: 0, z: 0 } },
      { position: { x: 0, y: 0, z: 0 }, direction: { x: 1, y: 0, z: 0 }, speed: 1, intensity: 1 },
      0,
    )).toBeNull();
  });
});
