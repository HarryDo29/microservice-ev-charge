export enum ReportStatus {
  REPORT_PENDING = 0,
  REPORT_RESOLVED = 1,
  REPORT_IN_PROGRESS = 2,
}

/**
 * Convert ReportStatus enum to text
 * @param status - ReportStatus enum value
 * @returns Text representation of the report status
 */
export function reportStatusToText(status: ReportStatus): string {
  switch (status) {
    case ReportStatus.REPORT_PENDING:
      return 'report_pending';
    case ReportStatus.REPORT_RESOLVED:
      return 'report_resolved';
    case ReportStatus.REPORT_IN_PROGRESS:
      return 'report_in_progress';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to ReportStatus enum
 * @param text - Text representation (case-insensitive)
 * @returns ReportStatus enum value or null if not found
 */
export function textToReportStatus(text: string): ReportStatus | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'report_pending':
      return ReportStatus.REPORT_PENDING;
    case 'report_resolved':
      return ReportStatus.REPORT_RESOLVED;
    case 'report_in_progress':
      return ReportStatus.REPORT_IN_PROGRESS;
    default:
      return null;
  }
}
