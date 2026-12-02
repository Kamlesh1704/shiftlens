import type { ReactNode } from 'react';
import { cx } from '../../../lib/class-names.ts';
import styles from './table.module.css';

export interface TableColumn<Row> {
  readonly key: string;
  readonly header: ReactNode;
  readonly cell: (row: Row) => ReactNode;
  readonly align?: 'start' | 'end';
}

export interface TableProps<Row> {
  /** Names the table for assistive tech. */
  readonly caption: string;
  readonly columns: readonly TableColumn<Row>[];
  readonly rows: readonly Row[];
  readonly getRowKey: (row: Row) => string;
  /** Keep the header visible while the body scrolls inside `maxHeight`. */
  readonly stickyHeader?: boolean;
  readonly maxHeight?: string;
}

/** A data table. Knows nothing about what the rows mean. */
export function Table<Row>({
  caption,
  columns,
  rows,
  getRowKey,
  stickyHeader = false,
  maxHeight,
}: TableProps<Row>) {
  return (
    <div className={styles['scroll']} style={maxHeight ? { maxHeight } : undefined} tabIndex={0}>
      <table className={cx(styles['table'], stickyHeader && styles['sticky'])}>
        <caption className={styles['caption']}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={column.align === 'end' ? styles['end'] : undefined}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={getRowKey(row)}>
              {columns.map((column) => (
                <td key={column.key} className={column.align === 'end' ? styles['end'] : undefined}>
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
