export enum ConnectorType {
  TYPE1 = 0, // SAE J1772 (AC, America, Japan)
  TYPE2 = 1, // Mennekes (AC, Europe, popular)
  CHADEMO = 2, // Japan, fast DC charge
  CCS1 = 3, // America, combined Type1 + DC
  CCS2 = 4, // Europe, Vietnam, most popular for DC fast charge
  GBT = 5, // China standard (AC/DC)
  TESLA = 6, // Tesla's standard (used in Europe for CCS2)
}

/**
 * Convert ConnectorType enum to text
 * @param connector - ConnectorType enum value
 * @returns Text representation of the connector type
 */
export function connectorTypeToText(connector: ConnectorType): string {
  switch (connector) {
    case ConnectorType.TYPE1:
      return 'TYPE1';
    case ConnectorType.TYPE2:
      return 'TYPE2';
    case ConnectorType.CHADEMO:
      return 'CHADEMO';
    case ConnectorType.CCS1:
      return 'CCS1';
    case ConnectorType.CCS2:
      return 'CCS2';
    case ConnectorType.GBT:
      return 'GBT';
    case ConnectorType.TESLA:
      return 'TESLA';
    default:
      return 'UNKNOWN';
  }
}

/**
 * Convert text to ConnectorType enum
 * @param text - Text representation (case-insensitive)
 * @returns ConnectorType enum value or null if not found
 */
export function textToConnectorType(text: string): ConnectorType | null {
  const normalized = text.toUpperCase().replace(/[-_\s]/g, '');

  switch (normalized) {
    case 'TYPE1':
      return ConnectorType.TYPE1;
    case 'TYPE2':
      return ConnectorType.TYPE2;
    case 'CHADEMO':
      return ConnectorType.CHADEMO;
    case 'CCS1':
      return ConnectorType.CCS1;
    case 'CCS2':
      return ConnectorType.CCS2;
    case 'GBT':
      return ConnectorType.GBT;
    case 'TESLA':
      return ConnectorType.TESLA;
    default:
      return null;
  }
}
