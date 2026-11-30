import { describe, expect, it } from 'vitest';
import { netTorque, resultantOf, torque } from './statics-math';

describe('torque', () => {
  it('is force times arm times the sine of the angle', () => {
    expect(torque(20, 0.5, 90)).toBeCloseTo(10, 10);
    expect(torque(20, 0.5, 30)).toBeCloseTo(5, 10);
    expect(torque(20, 0.5, 0)).toBeCloseTo(0, 10);
  });
});

describe('netTorque', () => {
  const applied = { force: 20, arm: 0.5, angle: 90 };

  it('reports balance when the applied and the load torque are equal', () => {
    const result = netTorque(applied, { force: 10, arm: 1 });

    expect(result.applied).toBeCloseTo(10, 10);
    expect(result.load).toBeCloseTo(10, 10);
    expect(result.net).toBeCloseTo(0, 10);
    expect(result.state).toBe('balanced');
  });

  it('turns counterclockwise when the applied torque wins and clockwise when the load wins', () => {
    expect(netTorque(applied, { force: 5, arm: 1 }).state).toBe('counterclockwise');
    expect(netTorque(applied, { force: 20, arm: 1 }).state).toBe('clockwise');
  });
});

describe('resultantOf', () => {
  it('reports exactly zero components for a balanced set instead of rounding noise', () => {
    const result = resultantOf([
      { magnitude: 10, angle: 0 },
      { magnitude: 10, angle: 120 },
      { magnitude: 10, angle: 240 },
    ]);

    expect(result.x).toBe(0);
    expect(result.y).toBe(0);
  });

  it('adds the components of the forces', () => {
    const result = resultantOf([
      { magnitude: 3, angle: 0 },
      { magnitude: 4, angle: 90 },
    ]);

    expect(result.x).toBeCloseTo(3, 10);
    expect(result.y).toBeCloseTo(4, 10);
    expect(result.magnitude).toBeCloseTo(5, 10);
    expect(result.balanced).toBe(false);
  });

  it('is in equilibrium for opposite forces and for three equal forces 120 degrees apart', () => {
    expect(
      resultantOf([
        { magnitude: 10, angle: 0 },
        { magnitude: 10, angle: 180 },
      ]).balanced,
    ).toBe(true);
    expect(
      resultantOf([
        { magnitude: 10, angle: 0 },
        { magnitude: 10, angle: 120 },
        { magnitude: 10, angle: 240 },
      ]).balanced,
    ).toBe(true);
  });
});
