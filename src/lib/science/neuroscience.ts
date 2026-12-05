/**
 * Neuroscience scientific calculation module
 * References:
 * - Hebb, D.O. (1949). The Organization of Behavior. New York: Wiley.
 * - McCulloch, W.S. & Pitts, W. (1943). "A Logical Calculus of Ideas Immanent
 *   in Nervous Activity." Bulletin of Mathematical Biophysics. 5(4): 115–133.
 * - Hodgkin, A.L. & Huxley, A.F. (1952). "A Quantitative Description of
 *   Membrane Current and its Application to Conduction and Excitation in Nerve."
 *   The Journal of Physiology. 117(4): 500–544.
 */

/**
 * Hebbian Learning Rule: Δw = η * x * y
 * "Neurons that fire together, wire together"
 * Note: Classic Hebbian rule is unbounded — weights can grow without limit.
 */
export function hebbianWeightUpdate(
  weight: number,
  presynapticActivity: number,
  postsynapticActivity: number,
  learningRate: number
): number {
  return weight + learningRate * presynapticActivity * postsynapticActivity;
}

/**
 * Oja's Rule (normalized Hebbian): Δw = η * y * (x - y * w)
 * Adds a forgetting term to prevent unbounded weight growth.
 * Reference: Oja, E. (1982). "A simplified neuron model as a principal
 * component analyzer." Journal of Mathematical Biology. 15(3): 267–273.
 */
export function ojaWeightUpdate(
  weight: number,
  presynapticActivity: number,
  postsynapticActivity: number,
  learningRate: number
): number {
  return weight + learningRate * postsynapticActivity * (presynapticActivity - postsynapticActivity * weight);
}

/**
 * McCulloch-Pitts neuron: output = 1 if Σ(wi * xi) >= threshold, else 0
 * Binary threshold unit from McCulloch & Pitts (1943).
 * Note: Original paper uses {0,1} notation; inhibitory inputs fully suppress output.
 */
export function mcCullochPittsNeuron(
  inputs: number[],
  weights: number[],
  threshold: number
): 0 | 1 {
  const weightedSum = inputs.reduce((sum, x, i) => sum + x * weights[i], 0);
  return weightedSum >= threshold ? 1 : 0;
}

/**
 * Action potential phases (illustrative, not Hodgkin-Huxley numerical simulation)
 * Returns membrane potential in mV for a given time step in the AP cycle.
 * ILLUSTRATIVE MODEL — Not a numerical Hodgkin–Huxley simulation.
 */
export type ActionPotentialPhase =
  | 'resting'
  | 'depolarization'
  | 'peak'
  | 'repolarization'
  | 'hyperpolarization'
  | 'recovery';

export interface ActionPotentialPoint {
  time: number;    // ms
  voltage: number; // mV
  phase: ActionPotentialPhase;
  naChannelOpen: boolean;
  kChannelOpen: boolean;
}

/**
 * Generate illustrative action potential trace.
 * Values approximate typical mammalian neuron behavior.
 * NOT a numerical simulation of the Hodgkin-Huxley equations.
 */
export function generateActionPotentialTrace(
  stimulusTime: number = 5,
  stimulusAmplitude: number = 1.0
): ActionPotentialPoint[] {
  const points: ActionPotentialPoint[] = [];
  const restingPotential = -70;
  const threshold = -55;
  const peakPotential = 40;
  const afterHyperpolarization = -80;
  const totalDuration = 50;
  const dt = 0.5;

  if (stimulusAmplitude < 0.5) {
    // Sub-threshold: no action potential
    for (let t = 0; t <= totalDuration; t += dt) {
      const diff = t - stimulusTime;
      const v = restingPotential + (stimulusAmplitude * 10 * Math.exp(-(diff * diff) / 2) * (t >= stimulusTime ? 1 : 0));
      points.push({
        time: t,
        voltage: Math.min(v, threshold - 1),
        phase: 'resting',
        naChannelOpen: false,
        kChannelOpen: false,
      });
    }
    return points;
  }

  for (let t = 0; t <= totalDuration; t += dt) {
    let v: number;
    let phase: ActionPotentialPhase;
    let naOpen = false;
    let kOpen = false;

    const relT = t - stimulusTime;

    if (t < stimulusTime) {
      v = restingPotential;
      phase = 'resting';
    } else if (relT < 0.5) {
      // Initial depolarization to threshold
      const prog = relT / 0.5;
      v = restingPotential + (threshold - restingPotential) * prog;
      phase = 'depolarization';
      naOpen = prog > 0.5;
    } else if (relT < 1.5) {
      // Rapid depolarization
      const prog = (relT - 0.5) / 1.0;
      v = threshold + (peakPotential - threshold) * prog;
      phase = 'depolarization';
      naOpen = true;
    } else if (relT < 2.0) {
      // Brief peak
      v = peakPotential;
      phase = 'peak';
      naOpen = false;
      kOpen = true;
    } else if (relT < 4.0) {
      // Repolarization
      const prog = (relT - 2.0) / 2.0;
      v = peakPotential + (afterHyperpolarization - peakPotential) * prog;
      phase = 'repolarization';
      kOpen = true;
    } else if (relT < 7.0) {
      // Hyperpolarization recovery
      const prog = (relT - 4.0) / 3.0;
      v = afterHyperpolarization + (restingPotential - afterHyperpolarization) * prog;
      phase = 'hyperpolarization';
      kOpen = relT < 5.5;
    } else {
      v = restingPotential;
      phase = 'recovery';
    }

    points.push({ time: t, voltage: v, phase, naChannelOpen: naOpen, kChannelOpen: kOpen });
  }

  return points;
}
