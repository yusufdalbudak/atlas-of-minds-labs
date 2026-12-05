/**
 * Information Theory scientific calculation module
 * Based on: Shannon, C.E. (1948). "A Mathematical Theory of Communication."
 * Bell System Technical Journal. 27(3): 379–423.
 */

/**
 * Self-Information: I(x) = -log2(P(x))
 * Returns bits. Handles P=0 as Infinity (limiting case).
 * Reference values: P=1→0, P=0.5→1, P=0.25→2, P=0.125→3, P=0.01→≈6.6439
 */
export function selfInformation(probability: number): number {
  if (probability <= 0) return Infinity;
  if (probability >= 1) return 0;
  return -Math.log2(probability);
}

/**
 * Shannon Entropy: H(X) = -Σ pi * log2(pi)
 * Convention: 0 * log2(0) = 0 (by L'Hopital's rule / continuity)
 */
export function shannonEntropy(probabilities: number[]): number {
  return probabilities.reduce((sum, p) => {
    if (p <= 0) return sum;
    return sum - p * Math.log2(p);
  }, 0);
}

/**
 * Binary Entropy Function: H2(p) = -p*log2(p) - (1-p)*log2(1-p)
 */
export function binaryEntropy(p: number): number {
  if (p <= 0 || p >= 1) return 0;
  return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
}

/**
 * Channel Capacity (BSC): C = 1 - H2(p)
 */
export function channelCapacity(errorProbability: number): number {
  return 1 - binaryEntropy(errorProbability);
}

/**
 * Mutual Information: I(X;Y) = Σ p(x,y) * log2(p(x,y) / (p(x)*p(y)))
 */
export function mutualInformation(
  jointProbabilities: number[][],
  marginalX: number[],
  marginalY: number[]
): number {
  let mi = 0;
  for (let i = 0; i < marginalX.length; i++) {
    for (let j = 0; j < marginalY.length; j++) {
      const pxy = jointProbabilities[i][j];
      if (pxy > 0 && marginalX[i] > 0 && marginalY[j] > 0) {
        mi += pxy * Math.log2(pxy / (marginalX[i] * marginalY[j]));
      }
    }
  }
  return mi;
}

/**
 * Landauer's Principle: Emin = kB * T * ln(2)
 * kB = 1.380649e-23 J/K (exact, 2019 SI definition)
 * Reference: Landauer, R. (1961). "Irreversibility and Heat Generation in the
 * Computing Process." IBM Journal of Research and Development. 5(3): 183–191.
 */
export const BOLTZMANN_CONSTANT = 1.380649e-23;

export function landauerMinEnergy(temperatureKelvin: number, erasedBits: number = 1): number {
  return erasedBits * BOLTZMANN_CONSTANT * temperatureKelvin * Math.LN2;
}
