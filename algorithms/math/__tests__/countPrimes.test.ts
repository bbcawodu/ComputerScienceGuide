import {
  PRIME_COUNTER_IMPLEMENTATION_MAPPING,
  PRIME_COUNTER_METHOD_NAMES,
  type PrimeCounterMethodName,
} from '../countPrimes';
import { describe, expect, it } from '@jest/globals';

const DEFAULT_TEST_INPUT_OUTPUTS: readonly (readonly [number, number])[] = [
  [0, 0],
  [1, 0],
  [2, 0],
  [3, 1],
  [994794, 78120],
  [956150, 75354],
  [867896, 68937],
  [893586, 70817],
  [999983, 78497],
];

const executeCountPrimeTests = (
  countPrimeMethodName: PrimeCounterMethodName,
  seedTestInputOutputs: readonly (readonly [number, number])[] = DEFAULT_TEST_INPUT_OUTPUTS,
): void => {
  for (const [input, output] of seedTestInputOutputs) {
    expect(PRIME_COUNTER_IMPLEMENTATION_MAPPING[countPrimeMethodName](input)).toBe(output);
  }
};

describe('countPrimes', () => {
  for (const methodName of PRIME_COUNTER_METHOD_NAMES) {
    describe(`${methodName} implementation`, () => {
      it('should pass tests', () => {
        executeCountPrimeTests(methodName);
      });
    });
  }
});
