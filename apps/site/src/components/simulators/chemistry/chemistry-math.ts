const SYMBOLS = [
  'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca',
  'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr',
  'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd',
  'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
  'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U',
];

/** Chemical symbol of the element with atomic number `z` (1 to 92), or `?` when it is not listed. */
export function elementSymbol(z: number): string {
  return SYMBOLS[z - 1] ?? '?';
}

/** Mass left after `time`, for a substance with the given half-life (same time unit). */
export function decayRemaining(initialMass: number, halfLife: number, time: number): number {
  return initialMass * Math.pow(0.5, time / halfLife);
}

export function halfLivesElapsed(time: number, halfLife: number): number {
  return time / halfLife;
}

export interface Nucleus {
  /** Mass number. */
  A: number;
  /** Atomic number. */
  Z: number;
}

export type Emission = 'alpha' | 'beta' | 'gamma';

/** The nucleus left after one emission: alpha takes 4 from A and 2 from Z, beta adds 1 to Z, gamma changes nothing. */
export function applyEmission(nucleus: Nucleus, emission: Emission): Nucleus {
  if (emission === 'alpha') return { A: nucleus.A - 4, Z: nucleus.Z - 2 };
  if (emission === 'beta') return { A: nucleus.A, Z: nucleus.Z + 1 };
  return nucleus;
}
