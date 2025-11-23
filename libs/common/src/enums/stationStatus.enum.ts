export enum StationStatus {
  AVAILABLE = 0,
  UNAVAILABLE = 1,
  MAINTENANCE = 2,
}

/**
 * Convert StationStatus enum to text
 * @param status - StationStatus enum value
 * @returns Text representation of the station status
 */
export function stationStatusToText(status: StationStatus): string {
  switch (status) {
    case StationStatus.AVAILABLE:
      return 'available';
    case StationStatus.UNAVAILABLE:
      return 'unavailable';
    case StationStatus.MAINTENANCE:
      return 'maintenance';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to StationStatus enum
 * @param text - Text representation (case-insensitive)
 * @returns StationStatus enum value or null if not found
 */
export function textToStationStatus(text: string): StationStatus | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'available':
      return StationStatus.AVAILABLE;
    case 'unavailable':
      return StationStatus.UNAVAILABLE;
    case 'maintenance':
      return StationStatus.MAINTENANCE;
    default:
      return null;
  }
}
