export enum BillingCycle {
  MONTHLY = 0,
  YEARLY = 1,
  HALF_YEARLY = 2,
}

/**
 * Convert BillingCycle enum to readable text
 * @param cycle - BillingCycle enum value
 * @returns Human-readable text representation
 */
export function billingCycleToText(cycle: BillingCycle): string {
  switch (cycle) {
    case BillingCycle.MONTHLY:
      return 'Monthly';
    case BillingCycle.YEARLY:
      return 'Yearly';
    case BillingCycle.HALF_YEARLY:
      return 'Half-Yearly';
    default:
      return 'Unknown';
  }
}

/**
 * Convert text to BillingCycle enum
 * @param text - Text representation (case-insensitive)
 * @returns BillingCycle enum value or null if not found
 */
export function textToBillingCycle(text: string): BillingCycle | null {
  const normalized = text.toLowerCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'monthly':
      return BillingCycle.MONTHLY;
    case 'yearly':
      return BillingCycle.YEARLY;
    case 'half-yearly':
      return BillingCycle.HALF_YEARLY;
    default:
      return null;
  }
}
