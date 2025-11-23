export enum OrderType {
  RESERVATION = 0,
  CHARGING = 1,
  PARKING = 2,
  OTHER = 3,
}

/**
 * Convert OrderType enum to text
 * @param type - OrderType enum value
 * @returns Text representation of the order type
 */
export function orderTypeToText(type: OrderType): string {
  switch (type) {
    case OrderType.RESERVATION:
      return 'reservation';
    case OrderType.CHARGING:
      return 'charging';
    case OrderType.PARKING:
      return 'parking';
    case OrderType.OTHER:
      return 'other';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to OrderType enum
 * @param text - Text representation (case-insensitive)
 * @returns OrderType enum value or null if not found
 */
export function textToOrderType(text: string): OrderType | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'reservation':
      return OrderType.RESERVATION;
    case 'charging':
      return OrderType.CHARGING;
    case 'parking':
      return OrderType.PARKING;
    case 'other':
      return OrderType.OTHER;
    default:
      return null;
  }
}
