export enum TransactionMethod {
  PAYOS = 0, // Payment via payOS
  MOMO = 1, // Payment via MoMo
  ZALO = 2, // Payment via ZaloPay
  VNPAY = 3, // Payment via VNPay
  CASH = 4, // Payment via cash
}

/**
 * Convert TransactionMethod enum to text
 * @param method - TransactionMethod enum value
 * @returns Text representation of the transaction method
 */
export function transactionMethodToText(method: TransactionMethod): string {
  switch (method) {
    case TransactionMethod.PAYOS:
      return 'payos';
    case TransactionMethod.MOMO:
      return 'momo';
    case TransactionMethod.ZALO:
      return 'zalo';
    case TransactionMethod.VNPAY:
      return 'vnpay';
    case TransactionMethod.CASH:
      return 'cash';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to TransactionMethod enum
 * @param text - Text representation (case-insensitive)
 * @returns TransactionMethod enum value or null if not found
 */
export function textToTransactionMethod(text: string): TransactionMethod | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'payos':
      return TransactionMethod.PAYOS;
    case 'momo':
      return TransactionMethod.MOMO;
    case 'zalo':
      return TransactionMethod.ZALO;
    case 'vnpay':
      return TransactionMethod.VNPAY;
    case 'cash':
      return TransactionMethod.CASH;
    default:
      return null;
  }
}
