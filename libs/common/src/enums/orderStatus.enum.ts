export enum OrderStatus {
  PENDING = 0,
  COMPLETED = 1,
  CANCELLED = 2,
}

/**
 * Convert OrderStatus enum to text
 * @param status - OrderStatus enum value
 * @returns Text representation of the order status
 */
export function orderStatusToText(status: OrderStatus): string {
  switch (status) {
    case OrderStatus.PENDING:
      return 'pending';
    case OrderStatus.COMPLETED:
      return 'completed';
    case OrderStatus.CANCELLED:
      return 'cancelled';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to OrderStatus enum
 * @param text - Text representation (case-insensitive)
 * @returns OrderStatus enum value or null if not found
 */
export function textToOrderStatus(text: string): OrderStatus | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'pending':
      return OrderStatus.PENDING;
    case 'completed':
      return OrderStatus.COMPLETED;
    case 'cancelled':
      return OrderStatus.CANCELLED;
    default:
      return null;
  }
}
