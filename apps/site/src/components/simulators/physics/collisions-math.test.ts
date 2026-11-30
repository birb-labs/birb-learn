import { describe, expect, it } from 'vitest';
import { collide1D, collisionKind } from './collisions-math';

describe('collide1D', () => {
  it('keeps the bodies separate and swaps their speeds for equal masses in a perfectly elastic collision', () => {
    const result = collide1D({ m1: 1, v1: 4, m2: 1, v2: 0, e: 1 });

    expect(result.v1).toBeCloseTo(0, 10);
    expect(result.v2).toBeCloseTo(4, 10);
  });

  it('gives 1 and 4 m/s for a 2 kg body at 3 m/s hitting a 1 kg body at rest with e = 1', () => {
    const result = collide1D({ m1: 2, v1: 3, m2: 1, v2: 0, e: 1 });

    expect(result.v1).toBeCloseTo(1, 10);
    expect(result.v2).toBeCloseTo(4, 10);
  });

  it('makes both bodies move together at 2 m/s when the collision is perfectly inelastic', () => {
    const result = collide1D({ m1: 2, v1: 3, m2: 1, v2: 0, e: 0 });

    expect(result.v1).toBeCloseTo(2, 10);
    expect(result.v2).toBeCloseTo(2, 10);
  });

  it('conserves the momentum for any coefficient of restitution', () => {
    for (const e of [0, 0.3, 0.7, 1]) {
      const result = collide1D({ m1: 3, v1: 5, m2: 2, v2: -4, e });

      expect(result.momentumAfter).toBeCloseTo(result.momentumBefore, 10);
    }
  });

  it('loses no kinetic energy for e = 1 and loses energy for e < 1', () => {
    expect(collide1D({ m1: 3, v1: 5, m2: 2, v2: -4, e: 1 }).energyLost).toBeCloseTo(0, 10);
    expect(collide1D({ m1: 3, v1: 5, m2: 2, v2: -4, e: 0.5 }).energyLost).toBeGreaterThan(0);
  });

  it('loses the most energy when the collision is perfectly inelastic', () => {
    const lost = (e: number) => collide1D({ m1: 2, v1: 3, m2: 1, v2: 0, e }).energyLost;

    expect(lost(0)).toBeCloseTo(3, 10);
    expect(lost(0)).toBeGreaterThan(lost(0.5));
  });
});

describe('collisionKind', () => {
  it('names the three kinds of collision by the coefficient of restitution', () => {
    expect(collisionKind(1)).toBe('elastic');
    expect(collisionKind(0.5)).toBe('inelastic');
    expect(collisionKind(0)).toBe('perfectlyInelastic');
  });
});
