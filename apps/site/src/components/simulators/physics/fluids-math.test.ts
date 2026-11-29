import { describe, expect, it } from 'vitest';
import { buoyancy, hydrostaticPressure, pascalForce, pistonTravel } from './fluids-math';

describe('hydrostaticPressure', () => {
  it('adds the pressure of the liquid column to the surface pressure', () => {
    expect(hydrostaticPressure({ surface: 1e5, density: 1000, g: 10, depth: 10 })).toBe(2e5);
    expect(hydrostaticPressure({ surface: 1e5, density: 1000, g: 10, depth: 0 })).toBe(1e5);
  });
});

describe('pascal press', () => {
  it('multiplies the force by the ratio of the areas', () => {
    expect(pascalForce(50, 100, 5000)).toBe(2500);
  });

  it('moves the large piston by the inverse of the ratio of the areas', () => {
    expect(pistonTravel(1, 100, 5000)).toBeCloseTo(0.02, 10);
  });
});

describe('buoyancy', () => {
  it('floats a body less dense than the liquid with a submerged fraction equal to the density ratio', () => {
    const result = buoyancy({ bodyDensity: 800, fluidDensity: 1000, volume: 0.01, g: 10 });

    expect(result.floats).toBe(true);
    expect(result.submergedFraction).toBeCloseTo(0.8, 10);
    expect(result.weight).toBeCloseTo(80, 10);
    expect(result.thrust).toBeCloseTo(80, 10);
    expect(result.apparentWeight).toBe(0);
  });

  it('sinks a denser body, which then feels a smaller apparent weight', () => {
    const result = buoyancy({ bodyDensity: 2700, fluidDensity: 1000, volume: 0.001, g: 10 });

    expect(result.floats).toBe(false);
    expect(result.submergedFraction).toBe(1);
    expect(result.weight).toBeCloseTo(27, 10);
    expect(result.thrust).toBeCloseTo(10, 10);
    expect(result.apparentWeight).toBeCloseTo(17, 10);
  });

  it('keeps a body of the same density suspended', () => {
    const result = buoyancy({ bodyDensity: 1000, fluidDensity: 1000, volume: 0.01, g: 10 });

    expect(result.floats).toBe(true);
    expect(result.submergedFraction).toBe(1);
  });
});
