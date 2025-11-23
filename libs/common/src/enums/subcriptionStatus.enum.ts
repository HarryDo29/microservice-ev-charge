export enum SubscriptionStatus {
  ACTIVE = 0,
  INACTIVE = 1,
  EXPIRED = 2,
}

/**
 * Convert SubscriptionStatus enum to text
 * @param status - SubscriptionStatus enum value
 * @returns Text representation of the subscription status
 */
export function subscriptionStatusToText(status: SubscriptionStatus): string {
  switch (status) {
    case SubscriptionStatus.ACTIVE:
      return 'active';
    case SubscriptionStatus.INACTIVE:
      return 'inactive';
    case SubscriptionStatus.EXPIRED:
      return 'expired';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to SubscriptionStatus enum
 * @param text - Text representation (case-insensitive)
 * @returns SubscriptionStatus enum value or null if not found
 */
export function textToSubscriptionStatus(text: string): SubscriptionStatus | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'active':
      return SubscriptionStatus.ACTIVE;
    case 'inactive':
      return SubscriptionStatus.INACTIVE;
    case 'expired':
      return SubscriptionStatus.EXPIRED;
    default:
      return null;
  }
}
