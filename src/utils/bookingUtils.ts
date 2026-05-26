interface Schedule {
  hora_inicio: string;
  hora_fin: string;
  hora_descanso_inicio?: string;
  hora_descanso_fin?: string;
}

interface Booking {
  hora_inicio: string;
  hora_fin: string;
  estado: string;
}

// Convert "HH:MM" to minutes from midnight
const timeToMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

// Convert minutes from midnight to "HH:MM"
const minutesToTime = (mins: number): string => {
  const hours = Math.floor(mins / 60);
  const minutes = mins % 60;
  const hStr = hours.toString().padStart(2, '0');
  const mStr = minutes.toString().padStart(2, '0');
  return `${hStr}:${mStr}`;
};

/**
 * Calculates availability slots for a given day, employee, and service duration.
 */
export function calculateAvailabilitySlots(
  serviceDuration: number,
  merchantSchedule: Schedule | null,
  employeeSchedule: Schedule | null,
  existingBookings: Booking[]
): string[] {
  if (!merchantSchedule || !employeeSchedule) return [];

  const slots: string[] = [];
  
  // Find the overlap of merchant and employee schedules
  const startLimit = Math.max(
    timeToMinutes(merchantSchedule.hora_inicio),
    timeToMinutes(employeeSchedule.hora_inicio)
  );
  const endLimit = Math.min(
    timeToMinutes(merchantSchedule.hora_fin),
    timeToMinutes(employeeSchedule.hora_fin)
  );

  const breakStart = employeeSchedule.hora_descanso_inicio
    ? timeToMinutes(employeeSchedule.hora_descanso_inicio)
    : null;
  const breakEnd = employeeSchedule.hora_descanso_fin
    ? timeToMinutes(employeeSchedule.hora_descanso_fin)
    : null;

  // Convert existing bookings to start/end minutes
  const activeBookings = existingBookings
    .filter(b => b.estado !== 'cancelada')
    .map(b => ({
      start: timeToMinutes(b.hora_inicio),
      end: timeToMinutes(b.hora_fin)
    }));

  // Generate slots of `serviceDuration`
  let current = startLimit;
  while (current + serviceDuration <= endLimit) {
    const slotStart = current;
    const slotEnd = current + serviceDuration;

    // Check if slot falls in employee's break time
    const isDuringBreak =
      breakStart !== null &&
      breakEnd !== null &&
      !(slotEnd <= breakStart || slotStart >= breakEnd);

    if (!isDuringBreak) {
      // Check if slot overlaps with any active booking
      const isBooked = activeBookings.some(
        booking => !(slotEnd <= booking.start || slotStart >= booking.end)
      );

      if (!isBooked) {
        slots.push(minutesToTime(slotStart));
      }
    }

    // Step by 15 minutes or by service duration?
    // Booksy style typically uses fixed steps (e.g. every 15 or 30 mins) to offer more flexible start times
    current += 30; // 30 minutes interval for starting slots
  }

  return slots;
}
