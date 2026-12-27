import { describe, expect, it } from '@jest/globals';
import findAvailableThirtyMinuteTimeSlots, {
  type Operatory,
  type OperatoryAppointment,
} from '../findAvailableThirtyMinuteTimeSlots';

describe('findAvailableThirtyMinuteTimeSlots', () => {
  it('returns 30-minute intervals when at least one operatory is open and unbooked', () => {
    const start = Date.UTC(2024, 0, 1, 9, 0, 0);
    const end = Date.UTC(2024, 0, 1, 10, 30, 0);
    const operatories: Operatory[] = [{ OperatoryNum: 1, OpenStartHour: 9, OpenStopHour: 11 }];
    const appointments: OperatoryAppointment[] = [
      { AptNum: 1, Op: 1, AptDateTime: Date.UTC(2024, 0, 1, 9, 30, 0), Duration: 30 * 60 * 1000 },
    ];

    expect(findAvailableThirtyMinuteTimeSlots(start, end, appointments, operatories)).toEqual([
      { start: Date.UTC(2024, 0, 1, 9, 0, 0), end: Date.UTC(2024, 0, 1, 9, 30, 0) },
      { start: Date.UTC(2024, 0, 1, 10, 0, 0), end: Date.UTC(2024, 0, 1, 10, 30, 0) },
    ]);
  });

  it('rounds non-half-hour start times up and allows an alternate free operatory', () => {
    const start = Date.UTC(2024, 0, 1, 12, 10, 0);
    const end = Date.UTC(2024, 0, 1, 13, 0, 0);
    const operatories: Operatory[] = [
      { OperatoryNum: 1, OpenStartHour: 12, OpenStopHour: 14 },
      { OperatoryNum: 2, OpenStartHour: 12, OpenStopHour: 14 },
    ];
    const appointments: OperatoryAppointment[] = [
      { AptNum: 1, Op: 1, AptDateTime: Date.UTC(2024, 0, 1, 12, 0, 0), Duration: 60 * 60 * 1000 },
    ];

    expect(findAvailableThirtyMinuteTimeSlots(start, end, appointments, operatories)).toEqual([
      { start: Date.UTC(2024, 0, 1, 12, 30, 0), end: Date.UTC(2024, 0, 1, 13, 0, 0) },
    ]);
  });
});
