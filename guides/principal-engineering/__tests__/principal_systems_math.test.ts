import { describe, expect, it } from '@jest/globals';

const fullJitterDelayMs = (baseMs: number, capMs: number, attempt: number, rand = Math.random): number => {
  const ceiling = Math.min(capMs, baseMs * 2 ** attempt);
  return rand() * ceiling;
};

const majorityQuorum = (nodeCount: number): number => Math.floor(nodeCount / 2) + 1;

interface VersionedRecord {
  readonly id: string;
  readonly version: number;
  readonly value: string;
}

const applyOptimisticWrite = (
  current: VersionedRecord,
  expectedVersion: number,
  nextValue: string,
): { readonly status: 200; readonly record: VersionedRecord } | { readonly status: 409 } => {
  if (expectedVersion !== current.version) {
    return { status: 409 };
  }
  return {
    status: 200,
    record: { id: current.id, version: current.version + 1, value: nextValue },
  };
};

const burnRateBudgetFraction = (burnRate: number, windowHours: number, sloPeriodDays = 30): number => {
  const totalPeriodHours = sloPeriodDays * 24;
  return (burnRate * windowHours) / totalPeriodHours;
};

const annualFrictionCostUsd = (engineers: number, wastedHoursPerWeek: number, loadedHourlyUsd = 150): number =>
  engineers * wastedHoursPerWeek * 50 * loadedHourlyUsd;

const protectedArrUsd = (affectedUsers: number, churnReductionRate: number, annualArpuUsd: number): number =>
  affectedUsers * churnReductionRate * annualArpuUsd;

const CircuitState = Object.freeze({
  Closed: 'CLOSED',
  Open: 'OPEN',
  HalfOpen: 'HALF_OPEN',
} as const);

type CircuitStateKey = (typeof CircuitState)[keyof typeof CircuitState];

const CIRCUIT_STATES: ReadonlySet<string> = new Set(Object.values(CircuitState));

const isCircuitState = (value: string): value is CircuitStateKey =>
  CIRCUIT_STATES.has(value);

const CIRCUIT_ALLOWS_TRAFFIC: Readonly<Record<CircuitStateKey, boolean>> = Object.freeze({
  [CircuitState.Closed]: true,
  [CircuitState.Open]: false,
  [CircuitState.HalfOpen]: true,
});

describe('Principal Systems & RFC Math Invariants', () => {
  it('bounds full-jitter exponential backoff within [0, min(cap, base * 2^attempt)]', () => {
    const base = 100;
    const cap = 2000;
    for (let attempt = 0; attempt <= 6; attempt += 1) {
      const expectedCeiling = Math.min(cap, base * 2 ** attempt);
      expect(fullJitterDelayMs(base, cap, attempt, () => 0)).toBe(0);
      expect(fullJitterDelayMs(base, cap, attempt, () => 0.9999)).toBeLessThanOrEqual(expectedCeiling);
      expect(fullJitterDelayMs(base, cap, attempt, () => 0.5)).toBe(expectedCeiling * 0.5);
    }
  });

  it('computes Raft/Paxos majority quorum and guarantees intersecting quorums', () => {
    expect(majorityQuorum(3)).toBe(2);
    expect(majorityQuorum(4)).toBe(3); // 4-node cluster still only tolerates 1 failure
    expect(majorityQuorum(5)).toBe(3);
    for (let n = 1; n <= 11; n += 1) {
      const q = majorityQuorum(n);
      expect(2 * q).toBeGreaterThan(n); // Any two majorities must intersect in >= 1 node
    }
  });

  it('enforces ETag/OCC optimistic concurrency (200 on match, 409 on stale version)', () => {
    const initial: VersionedRecord = { id: 'wl-1', version: 12, value: 'episode-1' };
    const ok = applyOptimisticWrite(initial, 12, 'episode-2');
    expect(ok.status).toBe(200);
    if (ok.status === 200) {
      expect(ok.record.version).toBe(13);
      const stale = applyOptimisticWrite(ok.record, 12, 'episode-3');
      expect(stale.status).toBe(409);
    }
  });

  it('verifies 14.4x multi-window burn-rate depletes 2% of a 30-day budget in 1 hour', () => {
    const fraction = burnRateBudgetFraction(14.4, 1, 30);
    expect(fraction).toBeCloseTo(0.02, 6);
    const errorRateAt995Slo = (1 - 0.995) * 14.4;
    expect(errorRateAt995Slo).toBeCloseTo(0.072, 6);
  });

  it('calculates developer friction cost and protected ARR ROI equations', () => {
    // 20 people * 3 hrs/wk * 50 wks * $150/hr = $450,000/yr
    expect(annualFrictionCostUsd(20, 3, 150)).toBe(450000);
    // 1.6M affected users * 0.5% churn reduction * $120/yr ARPU = $960,000/yr
    expect(protectedArrUsd(1_600_000, 0.005, 120)).toBe(960000);
  });

  it('validates frozen L0 finite-domain enum-objects, 1-line guard, and exhaustive Record dispatch', () => {
    expect(Object.isFrozen(CircuitState)).toBe(true);
    expect(Object.isFrozen(CIRCUIT_ALLOWS_TRAFFIC)).toBe(true);
    expect(isCircuitState('CLOSED')).toBe(true);
    expect(isCircuitState('HALF_OPEN')).toBe(true);
    expect(isCircuitState('HALF-OPEN')).toBe(false);
    expect(CIRCUIT_ALLOWS_TRAFFIC[CircuitState.Open]).toBe(false);
    expect(CIRCUIT_ALLOWS_TRAFFIC[CircuitState.Closed]).toBe(true);
  });
});
