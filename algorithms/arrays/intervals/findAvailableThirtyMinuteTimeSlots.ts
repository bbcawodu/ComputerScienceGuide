/** Half-hour appointment interval `[start, end)` in UTC epoch milliseconds. */
export interface AppointmentTimeslot {
  readonly start: number;
  readonly end: number;
}

/** Dental office operatory room schedule window (UTC hours). */
export interface Operatory {
  readonly OperatoryNum: number;
  readonly OpenStartHour: number;
  readonly OpenStopHour: number;
}

/** Previously booked appointment blocking an operatory starting at `AptDateTime` for `Duration` ms. */
export interface OperatoryAppointment {
  readonly AptNum: number;
  readonly Op: number;
  readonly Duration: number;
  readonly AptDateTime: number;
}

const DEFAULT_OPERATORY_APPOINTMENTS: readonly OperatoryAppointment[] = [
  { AptNum: 1, Op: 1, Duration: 3600000, AptDateTime: 1514829600000 },
  { AptNum: 2, Op: 2, Duration: 3600000, AptDateTime: 1514829600000 },
  { AptNum: 3, Op: 1, Duration: 3600000, AptDateTime: 1514833200000 },
  { AptNum: 4, Op: 2, Duration: 3600000, AptDateTime: 1514815200000 },
  { AptNum: 5, Op: 2, Duration: 1800000, AptDateTime: 1514836800000 },
];

const DEFAULT_OPERATORIES: readonly Operatory[] = [
  { OperatoryNum: 1, OpenStartHour: 12, OpenStopHour: 16 },
  { OperatoryNum: 2, OpenStartHour: 12, OpenStopHour: 16 },
];

const THIRTY_MINUTES_MS = 30 * 60 * 1000;

/**
 * Returns all 30-minute UTC slots in `[startTime, endTime]` where at least one operatory
 * is open and free of overlapping appointments.
 */
export default function findAvailableThirtyMinuteTimeSlots(
  startTime: number,
  endTime: number,
  appointments: readonly OperatoryAppointment[] = DEFAULT_OPERATORY_APPOINTMENTS,
  operatories: readonly Operatory[] = DEFAULT_OPERATORIES,
): AppointmentTimeslot[] {
  const candidateSlots = buildAvailableTimeslots(startTime, endTime);
  return candidateSlots.filter((slot) =>
    hasOpenOperatory(slot, appointments, operatories),
  );
}

function buildAvailableTimeslots(startTime: number, endTime: number): AppointmentTimeslot[] {
  const slots: AppointmentTimeslot[] = [];
  const cursor = new Date(startTime);
  cursor.setUTCSeconds(0, 0);

  const minutes = cursor.getUTCMinutes();
  if (minutes !== 0 && minutes !== 30) {
    if (minutes < 30) {
      cursor.setUTCMinutes(30);
    } else {
      cursor.setUTCHours(cursor.getUTCHours() + 1, 0, 0, 0);
    }
  }

  let slotStart = cursor.getTime();
  while (slotStart + THIRTY_MINUTES_MS <= endTime) {
    const slotEnd = slotStart + THIRTY_MINUTES_MS;
    slots.push({ start: slotStart, end: slotEnd });
    slotStart = slotEnd;
  }

  return slots;
}

function hasOpenOperatory(
  timeslot: AppointmentTimeslot,
  appointments: readonly OperatoryAppointment[],
  operatories: readonly Operatory[],
): boolean {
  return operatories.some(
    (operatory) =>
      isOperatoryOpen(operatory, timeslot) &&
      !hasConflictingAppointment(operatory, timeslot, appointments),
  );
}

function isOperatoryOpen(operatory: Operatory, timeslot: AppointmentTimeslot): boolean {
  const openStart = new Date(timeslot.start);
  openStart.setUTCHours(operatory.OpenStartHour, 0, 0, 0);

  const openStop = new Date(timeslot.start);
  openStop.setUTCHours(operatory.OpenStopHour, 0, 0, 0);

  return timeslot.start >= openStart.getTime() && timeslot.end <= openStop.getTime();
}

function hasConflictingAppointment(
  operatory: Operatory,
  timeslot: AppointmentTimeslot,
  appointments: readonly OperatoryAppointment[],
): boolean {
  return appointments.some((appointment) => {
    if (appointment.Op !== operatory.OperatoryNum) {
      return false;
    }
    const appointmentEnd = appointment.AptDateTime + appointment.Duration;
    return timeslot.start < appointmentEnd && timeslot.end > appointment.AptDateTime;
  });
}
