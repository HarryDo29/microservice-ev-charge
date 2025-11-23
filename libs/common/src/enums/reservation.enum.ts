export enum ReservationStatus {
  PENDING = 0,
  RESERVED = 1,
  COMPLETED = 2,
  CANCELLED = 3,
}

/**
 * Convert ReservationStatus enum to text
 * @param status - ReservationStatus enum value
 * @returns Text representation of the reservation status
 */
export function reservationStatusToText(status: ReservationStatus): string {
  switch (status) {
    case ReservationStatus.PENDING:
      return 'pending';
    case ReservationStatus.RESERVED:
      return 'reserved';
    case ReservationStatus.COMPLETED:
      return 'completed';
    case ReservationStatus.CANCELLED:
      return 'cancelled';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to ReservationStatus enum
 * @param text - Text representation (case-insensitive)
 * @returns ReservationStatus enum value or null if not found
 */
export function textToReservationStatus(text: string): ReservationStatus | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'pending':
      return ReservationStatus.PENDING;
    case 'reserved':
      return ReservationStatus.RESERVED;
    case 'completed':
      return ReservationStatus.COMPLETED;
    case 'cancelled':
      return ReservationStatus.CANCELLED;
    default:
      return null;
  }
}
