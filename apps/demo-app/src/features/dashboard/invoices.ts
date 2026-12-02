export type InvoiceStatus = 'Paid' | 'Pending' | 'Overdue';

export interface Invoice {
  readonly id: string;
  readonly customer: string;
  readonly status: InvoiceStatus;
  readonly amount: string;
}

const CUSTOMERS = [
  'Acme Co',
  'Birch Labs',
  'Cedar & Sons',
  'Delta Foods',
  'Echo Studio',
  'Fern Works',
] as const;
const STATUSES: readonly InvoiceStatus[] = ['Paid', 'Pending', 'Overdue'];

// Derived from the index, never random, so every run produces the same rows.
export const INVOICES: readonly Invoice[] = Array.from({ length: 14 }, (_, index) => ({
  id: `INV-${String(1001 + index)}`,
  customer: CUSTOMERS[index % CUSTOMERS.length] ?? 'Unknown',
  status: STATUSES[index % STATUSES.length] ?? 'Pending',
  amount: `$${String(120 + index * 37)}.00`,
}));
