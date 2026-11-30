export function hydrostaticPressure({
  surface,
  density,
  g,
  depth,
}: {
  surface: number;
  density: number;
  g: number;
  depth: number;
}): number {
  return surface + density * g * depth;
}

/** Force on the large piston of a hydraulic press, for any pair of areas in the same unit. */
export function pascalForce(smallForce: number, smallArea: number, largeArea: number): number {
  return (smallForce * largeArea) / smallArea;
}

/** Travel of the large piston when the small one moves `smallTravel`: the displaced volume is the same. */
export function pistonTravel(smallTravel: number, smallArea: number, largeArea: number): number {
  return (smallTravel * smallArea) / largeArea;
}

export interface BuoyancyResult {
  weight: number;
  thrust: number;
  apparentWeight: number;
  /** A body that is not denser than the liquid does not sink. */
  floats: boolean;
  submergedFraction: number;
}

export function buoyancy({
  bodyDensity,
  fluidDensity,
  volume,
  g,
}: {
  bodyDensity: number;
  fluidDensity: number;
  volume: number;
  g: number;
}): BuoyancyResult {
  const weight = bodyDensity * volume * g;
  const floats = bodyDensity <= fluidDensity;
  const submergedFraction = floats ? bodyDensity / fluidDensity : 1;
  const thrust = fluidDensity * volume * submergedFraction * g;
  return { weight, thrust, apparentWeight: floats ? 0 : weight - thrust, floats, submergedFraction };
}
