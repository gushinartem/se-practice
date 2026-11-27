export type AvailabilityReason =
  | "invalid_time"
  | "past_time"
  | "too_long"
  | "room_blocked"
  | "overlap"
  | "available";

export interface BookingRequest {
  start: number; // minutes since midnight
  end: number; // minutes since midnight, 1440 = end of day
  now: number; // minutes since midnight
  blocked: boolean;
  bookings: { start: number; end: number }[];
}

const MAX_BOOKING_MINUTES = 120;
const MINUTES_PER_DAY = 1440;

/**
 * Returns exactly one reason code. Checks run in this order:
 * invalid_time, past_time, too_long, room_blocked, overlap, available.
 * Touching endpoints do not count as overlap.
 */
export function availabilityReason({
  start,
  end,
  now,
  blocked,
  bookings,
}: BookingRequest): AvailabilityReason {
  if (
    Number.isNaN(start) ||
    Number.isNaN(end) ||
    start < 0 ||
    end > MINUTES_PER_DAY ||
    start >= end
  ) {
    return "invalid_time";
  }

  if (start <= now) {
    return "past_time";
  }

  if (end - start > MAX_BOOKING_MINUTES) {
    return "too_long";
  }

  if (blocked) {
    return "room_blocked";
  }

  if (bookings.some((b) => start < b.end && b.start < end)) {
    return "overlap";
  }

  return "available";
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === "available";
}