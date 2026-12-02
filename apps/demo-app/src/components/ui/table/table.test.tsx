import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../../test/expect-no-a11y-violations.ts';
import { Table } from './table.tsx';

interface Row {
  readonly id: string;
  readonly name: string;
}

const COLUMNS = [{ key: 'name', header: 'Name', cell: (row: Row) => row.name }];

describe('Table', () => {
  it('renders a captioned table with a row per item', async () => {
    const { container } = render(
      <Table
        caption="People"
        columns={COLUMNS}
        rows={[
          { id: '1', name: 'Ada' },
          { id: '2', name: 'Grace' },
        ]}
        getRowKey={(row) => row.id}
      />,
    );
    expect(screen.getByRole('table', { name: 'People' })).toBeTruthy();
    expect(screen.getAllByRole('row')).toHaveLength(3);
    await expectNoA11yViolations(container);
  });

  it('renders hostile cell text as text', () => {
    render(
      <Table
        caption="People"
        columns={COLUMNS}
        rows={[{ id: '1', name: '<img src=x onerror=alert(1)>' }]}
        getRowKey={(row) => row.id}
      />,
    );
    expect(screen.getByRole('cell').textContent).toBe('<img src=x onerror=alert(1)>');
  });
});
