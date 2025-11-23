export enum SessionStatus {
  IN_PROGRESS = 0,
  COMPLETED = 1,
  CANCELLED = 2,
}

/**
 * Convert SessionStatus enum to text
 * @param status - SessionStatus enum value
 * @returns Text representation of the session status
 */
export function sessionStatusToText(status: SessionStatus): string {
  switch (status) {
    case SessionStatus.IN_PROGRESS:
      return 'in_progress';
    case SessionStatus.COMPLETED:
      return 'completed';
    case SessionStatus.CANCELLED:
      return 'cancelled';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to SessionStatus enum
 * @param text - Text representation (case-insensitive)
 * @returns SessionStatus enum value or null if not found
 */
export function textToSessionStatus(text: string): SessionStatus | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'in_progress':
      return SessionStatus.IN_PROGRESS;
    case 'completed':
      return SessionStatus.COMPLETED;
    case 'cancelled':
      return SessionStatus.CANCELLED;
    default:
      return null;
  }
}
