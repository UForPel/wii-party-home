import type { MotionSample, MotionVector } from './motion';

export type SwingCalibration = {
  accelerationBias: MotionVector;
  rotationBias: MotionVector;
  hasGyroscope: boolean;
};

export type SwingResult = {
  detected: true;
  axis: 'x' | 'y' | 'z';
  direction: -1 | 1;
  intensity: number;
  angularSpeed: number;
  linearAcceleration: number;
};

const CALIBRATION_MIN_SAMPLES = 8;
const GYRO_SAMPLE_RATIO = 0.75;
const LINEAR_SWING_THRESHOLD = 7.5;
const ANGULAR_SWING_THRESHOLD = 180;

const meanVector = (vectors: MotionVector[]): MotionVector => {
  if (vectors.length === 0) return { x: 0, y: 0, z: 0 };
  return {
    x: vectors.reduce((sum, value) => sum + value.x, 0) / vectors.length,
    y: vectors.reduce((sum, value) => sum + value.y, 0) / vectors.length,
    z: vectors.reduce((sum, value) => sum + value.z, 0) / vectors.length,
  };
};

const magnitude = (vector: MotionVector) => Math.hypot(vector.x, vector.y, vector.z);
const subtract = (left: MotionVector, right: MotionVector): MotionVector => ({
  x: left.x - right.x,
  y: left.y - right.y,
  z: left.z - right.z,
});

function dominantAxis(vector: MotionVector): { axis: 'x' | 'y' | 'z'; direction: -1 | 1 } {
  const entries = [
    ['x', vector.x],
    ['y', vector.y],
    ['z', vector.z],
  ] as const;
  const [axis, value] = entries.reduce((best, entry) =>
    Math.abs(entry[1]) > Math.abs(best[1]) ? entry : best
  );
  return { axis, direction: value < 0 ? -1 : 1 };
}

/** Builds a neutral-pose baseline from a still sample window. */
export function calibrateSwing(samples: MotionSample[]): SwingCalibration | null {
  if (samples.length < CALIBRATION_MIN_SAMPLES) return null;
  const acceleration = samples.map((sample) => sample.acceleration);
  const gyro = samples.flatMap((sample) => sample.rotationRate ? [sample.rotationRate] : []);
  const hasGyroscope = gyro.length >= Math.ceil(samples.length * GYRO_SAMPLE_RATIO);
  return {
    accelerationBias: meanVector(acceleration),
    rotationBias: hasGyroscope ? meanVector(gyro) : { x: 0, y: 0, z: 0 },
    hasGyroscope,
  };
}

/**
 * Detects a dynamic movement relative to the calibrated neutral pose.
 * Static orientation is deliberately excluded: this uses linear acceleration
 * and (when available) angular velocity, never the gravity/tilt value.
 */
export function detectSwing(sample: MotionSample, calibration: SwingCalibration): SwingResult | null {
  const linearDelta = subtract(sample.acceleration, calibration.accelerationBias);
  const linearAcceleration = magnitude(linearDelta);
  const angularDelta = calibration.hasGyroscope && sample.rotationRate
    ? subtract(sample.rotationRate, calibration.rotationBias)
    : null;
  const angularSpeed = angularDelta ? magnitude(angularDelta) : 0;
  const linearRatio = linearAcceleration / LINEAR_SWING_THRESHOLD;
  const angularRatio = angularSpeed / ANGULAR_SWING_THRESHOLD;

  if (linearRatio < 1 && angularRatio < 1) return null;

  const useGyroscope = angularRatio >= linearRatio && angularDelta !== null;
  const movement = useGyroscope ? angularDelta : linearDelta;
  const { axis, direction } = dominantAxis(movement);
  return {
    detected: true,
    axis,
    direction,
    intensity: Math.max(0, Math.min(1, Math.max(linearRatio, angularRatio) / 2)),
    angularSpeed,
    linearAcceleration,
  };
}
