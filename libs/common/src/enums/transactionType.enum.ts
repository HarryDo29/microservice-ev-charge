export enum TransactionType {
  PAY_PARKING_FEE = 0,
  PAY_CHARGING_FEE = 1,
  PAY_OTHER_FEE = 2,
}

/**
 * Convert TransactionType enum to text
 * @param type - TransactionType enum value
 * @returns Text representation of the transaction type
 */
export function transactionTypeToText(type: TransactionType): string {
  switch (type) {
    case TransactionType.PAY_PARKING_FEE:
      return 'pay_parking_fee';
    case TransactionType.PAY_CHARGING_FEE:
      return 'pay_charging_fee';
    case TransactionType.PAY_OTHER_FEE:
      return 'pay_other_fee';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to TransactionType enum
 * @param text - Text representation (case-insensitive)
 * @returns TransactionType enum value or null if not found
 */
export function textToTransactionType(text: string): TransactionType | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'pay_parking_fee':
      return TransactionType.PAY_PARKING_FEE;
    case 'pay_charging_fee':
      return TransactionType.PAY_CHARGING_FEE;
    case 'pay_other_fee':
      return TransactionType.PAY_OTHER_FEE;
    default:
      return null;
  }
}
