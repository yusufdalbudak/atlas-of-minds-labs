import { selfInformation, shannonEntropy, landauerMinEnergy, binaryEntropy, channelCapacity, mutualInformation, BOLTZMANN_CONSTANT } from '../information-theory';

describe('selfInformation', () => {
  test('P=1 returns 0 bits', () => expect(selfInformation(1)).toBe(0));
  test('P=0.5 returns 1 bit', () => expect(selfInformation(0.5)).toBeCloseTo(1));
  test('P=0.25 returns 2 bits', () => expect(selfInformation(0.25)).toBeCloseTo(2));
  test('P=0.125 returns 3 bits', () => expect(selfInformation(0.125)).toBeCloseTo(3));
  test('P=0.01 returns ~6.6439 bits', () => expect(selfInformation(0.01)).toBeCloseTo(6.643856, 4));
  test('P=0 returns Infinity', () => expect(selfInformation(0)).toBe(Infinity));
  test('P negative returns Infinity', () => expect(selfInformation(-0.1)).toBe(Infinity));
  test('P>1 returns 0', () => expect(selfInformation(1.5)).toBe(0));
});

describe('shannonEntropy', () => {
  test('uniform binary returns 1 bit', () => expect(shannonEntropy([0.5, 0.5])).toBeCloseTo(1));
  test('certain outcome returns 0 bits', () => expect(shannonEntropy([1, 0])).toBeCloseTo(0));
  test('uniform 4-outcome returns 2 bits', () => expect(shannonEntropy([0.25, 0.25, 0.25, 0.25])).toBeCloseTo(2));
  test('handles 0 probability terms', () => expect(shannonEntropy([0.5, 0.5, 0])).toBeCloseTo(1));
  test('single outcome returns 0', () => expect(shannonEntropy([1])).toBeCloseTo(0));
  test('uniform 8-outcome returns 3 bits', () => expect(shannonEntropy(Array(8).fill(0.125))).toBeCloseTo(3));
});

describe('binaryEntropy', () => {
  test('p=0.5 returns 1 bit (maximum)', () => expect(binaryEntropy(0.5)).toBeCloseTo(1));
  test('p=0 returns 0', () => expect(binaryEntropy(0)).toBe(0));
  test('p=1 returns 0', () => expect(binaryEntropy(1)).toBe(0));
  test('symmetric: H2(0.3) = H2(0.7)', () => expect(binaryEntropy(0.3)).toBeCloseTo(binaryEntropy(0.7)));
});

describe('channelCapacity', () => {
  test('p=0 returns capacity 1', () => expect(channelCapacity(0)).toBeCloseTo(1));
  test('p=0.5 returns capacity 0 (useless channel)', () => expect(channelCapacity(0.5)).toBeCloseTo(0));
  test('p=0.1 returns capacity close to 1', () => expect(channelCapacity(0.1)).toBeGreaterThan(0.5));
});

describe('mutualInformation', () => {
  test('independent variables: I(X;Y) = 0', () => {
    const joint = [[0.25, 0.25], [0.25, 0.25]];
    const mx = [0.5, 0.5];
    const my = [0.5, 0.5];
    expect(mutualInformation(joint, mx, my)).toBeCloseTo(0);
  });
  test('perfectly correlated: I(X;Y) = H(X)', () => {
    const joint = [[0.5, 0], [0, 0.5]];
    const mx = [0.5, 0.5];
    const my = [0.5, 0.5];
    expect(mutualInformation(joint, mx, my)).toBeCloseTo(1);
  });
});

describe('landauerMinEnergy', () => {
  test('at room temp 293.15K, 1 bit ≈ 2.805e-21 J', () => {
    const e = landauerMinEnergy(293.15, 1);
    expect(e).toBeCloseTo(2.8054e-21, 23);
  });
  test('at 0K returns 0', () => expect(landauerMinEnergy(0)).toBe(0));
  test('proportional to temperature', () => {
    expect(landauerMinEnergy(600) / landauerMinEnergy(300)).toBeCloseTo(2);
  });
  test('proportional to bits', () => {
    expect(landauerMinEnergy(300, 2) / landauerMinEnergy(300, 1)).toBeCloseTo(2);
  });
  test('uses correct Boltzmann constant', () => {
    expect(BOLTZMANN_CONSTANT).toBe(1.380649e-23);
  });
});
