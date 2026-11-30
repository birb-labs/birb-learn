const BALANCE_TOLERANCE = 0.05;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Torque of a force `force` applied at distance `arm` from the pivot, at `angle` degrees to the lever. */
export function torque(force: number, arm: number, angle: number): number {
  return force * arm * Math.sin(toRadians(angle));
}

export interface LeverState {
  applied: number;
  load: number;
  net: number;
  state: 'balanced' | 'counterclockwise' | 'clockwise';
}

/** The applied force turns the lever counterclockwise, the load turns it clockwise. */
export function netTorque(
  applied: { force: number; arm: number; angle: number },
  load: { force: number; arm: number },
): LeverState {
  const appliedTorque = torque(applied.force, applied.arm, applied.angle);
  const loadTorque = load.force * load.arm;
  const net = appliedTorque - loadTorque;
  const state = Math.abs(net) < BALANCE_TOLERANCE ? 'balanced' : net > 0 ? 'counterclockwise' : 'clockwise';
  return { applied: appliedTorque, load: loadTorque, net, state };
}

export interface PolarForce {
  magnitude: number;
  /** Degrees, counterclockwise from the positive x axis. */
  angle: number;
}

export function resultantOf(forces: PolarForce[]): { x: number; y: number; magnitude: number; balanced: boolean } {
  const clean = (value: number) => (Math.abs(value) < 1e-9 ? 0 : value);
  const x = clean(forces.reduce((sum, force) => sum + force.magnitude * Math.cos(toRadians(force.angle)), 0));
  const y = clean(forces.reduce((sum, force) => sum + force.magnitude * Math.sin(toRadians(force.angle)), 0));
  const magnitude = Math.hypot(x, y);
  return { x, y, magnitude, balanced: magnitude < BALANCE_TOLERANCE };
}
