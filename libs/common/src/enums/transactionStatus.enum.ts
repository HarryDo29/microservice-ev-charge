export enum TransactionStatus {
  PENDING = 0, // Pending payment
  SUCCESS = 1, // Successful payment
  FAILED = 2, // Failed payment
}

/**
 * Convert TransactionStatus enum to text
 * @param status - TransactionStatus enum value
 * @returns Text representation of the transaction status
 */
export function transactionStatusToText(status: TransactionStatus): string {
  switch (status) {
    case TransactionStatus.PENDING:
      return 'pending';
    case TransactionStatus.SUCCESS:
      return 'success';
    case TransactionStatus.FAILED:
      return 'failed';
    default:
      return 'unknown';
  }
}

/**
 * Convert text to TransactionStatus enum
 * @param text - Text representation (case-insensitive)
 * @returns TransactionStatus enum value or null if not found
 */
export function textToTransactionStatus(text: string): TransactionStatus | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'pending':
      return TransactionStatus.PENDING;
    case 'success':
      return TransactionStatus.SUCCESS;
    case 'failed':
      return TransactionStatus.FAILED;
    default:
      return null;
  }
}
