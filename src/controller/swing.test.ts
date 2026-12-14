import { describe, expect, it } from 'vitest';
import type { MotionSample, MotionVector } from './motion';
import { calibrateSwing, detectSwing } from './swing';

const vector = (x = 0, y = 0, z = 0): MotionVector => ({ x, y, z });
const sample = (
  acceleration = vector(),
  rotationRate: MotionVector | null = vector(),
): MotionSample => ({ tilt: 0, shake: Math.hypot(acceleration.x, acceleration.y, acceleration.z), acceleration, rotationRate });
const neutralWindow = (count = 12) => Array.from({ length: count }, () => sample(vector(0.2, -0.1, 0), vector(2, -1, 0)));

describe('calibrated motion swing classification', () => {
  it('requires a stable neutral sample window before calibration', () => {
    expect(calibrateSwing(neutralWindow(7))).toBeNull();
    expect(calibrateSwing(neutralWindow(8))).not.toBeNull();
  });

  it('learns acceleration and gyroscope bias from the ready pose', () => {
    const calibration = calibrateSwing(neutralWindow());
    expect(calibration?.accelerationBias.x).toBeCloseTo(0.2);
    expect(calibration?.accelerationBias.y).toBeCloseTo(-0.1);
    expect(calibration?.accelerationBias.z).toBe(0);
    expect(calibration?.rotationBias).toEqual(vector(2, -1, 0));
    expect(calibration?.hasGyroscope).toBe(true);
  });

  it('does not classify a quiet sample or static tilt as a swing', () => {
    const calibration = calibrateSwing(neutralWindow())!;
    expect(detectSwing({ ...sample(vector(0.3, -0.1, 0), vector(3, -1, 0)), tilt: 1 }, calibration)).toBeNull();
  });

  it('detects a directional gyro swing relative to the calibrated baseline', () => {
    const calibration = calibrateSwing(neutralWindow())!;
    const result = detectSwing(sample(vector(0.2, -0.1, 0), vector(3, 205, 0)), calibration);
    expect(result).toMatchObject({ detected: true, axis: 'y', direction: 1 });
    expect(result?.angularSpeed).toBeCloseTo(206);
  });

  it('detects a linear-acceleration swing when gyroscope data is unavailable', () => {
    const calibration = calibrateSwing(Array.from({ length: 12 }, () => sample(vector(0.1, 0, 0), null)))!;
    expect(calibration.hasGyroscope).toBe(false);
    expect(detectSwing(sample(vector(-8, 0, 0), null), calibration)).toMatchObject({
      detected: true, axis: 'x', direction: -1,
    });
  });

  it('uses the neutral baseline so sensor bias alone does not trigger a swing', () => {
    const calibration = calibrateSwing(neutralWindow())!;
    expect(detectSwing(sample(vector(0.2, -0.1, 0), vector(2, -1, 0)), calibration)).toBeNull();
  });
});
