export interface CollisionInput {
  m1: number;
  v1: number;
  m2: number;
  v2: number;
  /** Coefficient of restitution, from 0 (perfectly inelastic) to 1 (elastic). */
  e: number;
}

export interface CollisionResult {
  v1: number;
  v2: number;
  momentumBefore: number;
  momentumAfter: number;
  energyBefore: number;
  energyAfter: number;
  energyLost: number;
}

/** Head-on collision along a line; velocities carry their sign. */
export function collide1D({ m1, v1, m2, v2, e }: CollisionInput): CollisionResult {
  const total = m1 + m2;
  const momentum = m1 * v1 + m2 * v2;
  const relative = v1 - v2;
  const after1 = (momentum - m2 * e * relative) / total;
  const after2 = (momentum + m1 * e * relative) / total;
  const energyBefore = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const energyAfter = 0.5 * m1 * after1 * after1 + 0.5 * m2 * after2 * after2;
  return {
    v1: after1,
    v2: after2,
    momentumBefore: momentum,
    momentumAfter: m1 * after1 + m2 * after2,
    energyBefore,
    energyAfter,
    energyLost: energyBefore - energyAfter,
  };
}

export type CollisionKind = 'elastic' | 'inelastic' | 'perfectlyInelastic';

export function collisionKind(e: number): CollisionKind {
  if (e >= 1) return 'elastic';
  if (e <= 0) return 'perfectlyInelastic';
  return 'inelastic';
}
