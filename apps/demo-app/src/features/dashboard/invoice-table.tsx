import { Table, type TableColumn } from '../../components/ui/table/index.ts';
import type { Invoice } from './invoices.ts';

const COLUMNS: readonly TableColumn<Invoice>[] = [
  { key: 'id', header: 'Invoice', cell: (row) => row.id },
  { key: 'customer', header: 'Customer', cell: (row) => row.customer },
  { key: 'status', header: 'Status', cell: (row) => row.status },
  { key: 'amount', header: 'Amount', cell: (row) => row.amount, align: 'end' },
];

export interface InvoiceTableProps {
  readonly invoices: readonly Invoice[];
}

/** Status is written as text, so colour is never the only signal. */
export function InvoiceTable({ invoices }: InvoiceTableProps) {
  return (
    <Table
      caption="Recent invoices"
      columns={COLUMNS}
      rows={invoices}
      getRowKey={(row) => row.id}
      stickyHeader
      maxHeight="22rem"
    />
  );
}
