/**
 * Counts the number of prime numbers strictly less than `n` using the Sieve of Eratosthenes.
 *
 * Time: O(n log log n); Space: O(n).
 */
export const countPrimes = (n: number): number => {
  return countPrimesConstructively(n);
};

/**
 * Counts primes strictly less than `upperLimit` constructively by testing divisibility against smaller primes.
 */
export const countPrimesConstructively = (upperLimit: number): number => {
  let count = 0;
  const checkIsPrime = createConstructivePrimeChecker(upperLimit);

  for (const natural of buildNaturals(upperLimit, 2)) {
    if (checkIsPrime(natural)) {
      count++;
    }
  }

  return count;
};

function* buildNaturals(upperLimit: number, start = 0): Generator<number> {
  while (start < upperLimit) yield start++;
}

const createConstructivePrimeChecker = (upperLimit: number): ((natural: number) => boolean) => {
  const smallerPrimes: number[] = [];

  const checkIfASmallerPrimeFactorsNatural = (
    natural: number,
    primes: readonly number[],
  ): boolean => {
    for (let i = 1; i < primes.length; i++) {
      const prime = primes[i];
      if (prime === undefined) {
        continue;
      }

      if (prime * prime > natural) break;
      if (natural % prime === 0) return true;
    }

    return false;
  };

  const assertIsPrime = (natural: number): boolean => {
    if (natural < 2) {
      return false;
    }
    if (natural === 2) {
      return true;
    }
    if (natural % 2 === 0) {
      return false;
    }

    return !checkIfASmallerPrimeFactorsNatural(natural, smallerPrimes);
  };

  return (natural: number): boolean => {
    if (!assertIsPrime(natural)) {
      return false;
    }
    if (natural * natural < upperLimit) {
      smallerPrimes.push(natural);
    }
    return true;
  };
};

/**
 * Counts primes strictly less than `n` via top-down composite elimination (Sieve of Eratosthenes).
 */
export const countPrimesByElimination = (n: number): number => {
  if (n <= 2) return 0;

  // 0 = prime, 1 = composite (product of two smaller naturals)
  const isComposite = new Uint8Array(n);

  // Assume 2 and all odd numbers < n are prime initially
  let primeCount = n >> 1;

  for (let i = 3; i * i < n; i += 2) {
    if (isComposite[i]) continue;

    for (let j = i * i; j < n; j += i << 1) {
      if (!isComposite[j]) {
        isComposite[j] = 1;
        primeCount--;
      }
    }
  }

  return primeCount;
};

/** Supported prime-counting strategy names. */
export type PrimeCounterMethodName = 'countPrimesByElimination' | 'countPrimesConstructively';

/** Registry mapping prime-counting strategy identifiers to their implementations. */
export const PRIME_COUNTER_IMPLEMENTATION_MAPPING: Readonly<
  Record<PrimeCounterMethodName, (n: number) => number>
> = {
  countPrimesByElimination,
  countPrimesConstructively,
};

/** Ordered list of prime-counting strategy names for parameterized tests. */
export const PRIME_COUNTER_METHOD_NAMES: readonly PrimeCounterMethodName[] = [
  'countPrimesByElimination',
  'countPrimesConstructively',
];
