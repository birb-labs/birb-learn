import { DecaySeriesBalancer } from './chemistry/decay-series-balancer';
import { EquationBalancer } from './chemistry/equation-balancer';
import { PhScale } from './chemistry/ph-scale';
import { RadioactiveDecay } from './chemistry/radioactive-decay';
import { FunctionApproachGrapher, type FunctionApproachGrapherParams } from './function-approach-grapher';
import { Buoyancy } from './physics/buoyancy';
import { Collision1D } from './physics/collision-1d';
import { EnergyTrack } from './physics/energy-track';
import { EquilibriumPoint } from './physics/equilibrium-point';
import { HydraulicPress } from './physics/hydraulic-press';
import { HydrostaticPressure } from './physics/hydrostatic-pressure';
import { KeplerOrbit } from './physics/kepler-orbit';
import { KineticEnergyExplorer } from './physics/kinetic-energy-explorer';
import { SpringEnergy } from './physics/spring-energy';
import { SurfaceGravity } from './physics/surface-gravity';
import { TorqueLever } from './physics/torque-lever';
import { UniversalGravitation } from './physics/universal-gravitation';
import { WorkEnergyBlock } from './physics/work-energy-block';

// Keyed lookup, same pattern as packages/theme/icon.tsx's `ICONS` map --
// adding a new simulator later means writing one component and adding one
// entry here, nothing else.
export const SIMULATORS = {
  'function-approach-grapher': FunctionApproachGrapher,
  'kinetic-energy-explorer': KineticEnergyExplorer,
  'work-energy-block': WorkEnergyBlock,
  'energy-track': EnergyTrack,
  'spring-energy': SpringEnergy,
  'kepler-orbit': KeplerOrbit,
  'universal-gravitation': UniversalGravitation,
  'surface-gravity': SurfaceGravity,
  'torque-lever': TorqueLever,
  'equilibrium-point': EquilibriumPoint,
  'hydraulic-press': HydraulicPress,
  buoyancy: Buoyancy,
  'hydrostatic-pressure': HydrostaticPressure,
  'collision-1d': Collision1D,
  'radioactive-decay': RadioactiveDecay,
  'decay-series-balancer': DecaySeriesBalancer,
  'equation-balancer': EquationBalancer,
  'ph-scale': PhScale,
} as const;

export type SimulatorKey = keyof typeof SIMULATORS;

export function isValidSimulatorKey(value: string): value is SimulatorKey {
  return value in SIMULATORS;
}

export type { FunctionApproachGrapherParams };
