import { AsyncView } from '../../components/ui/async-view/index.ts';
import { Card } from '../../components/ui/card/index.ts';
import { EmptyState } from '../../components/ui/empty-state/index.ts';
import { Skeleton } from '../../components/ui/skeleton/index.ts';
import { Spinner } from '../../components/ui/spinner/index.ts';
import { usePageTitle } from '../../hooks/use-page-title.ts';
import { resolveDemoState } from '../../lib/demo-state.ts';
import { navigate, useLocation } from '../../router/index.ts';
import { InvoiceTable } from './invoice-table.tsx';
import { INVOICES } from './invoices.ts';
import { SyncProgress } from './sync-progress.tsx';
import styles from './dashboard-page.module.css';

export function DashboardPage() {
  usePageTitle('Dashboard');
  const { pathname, search } = useLocation();
  const state = resolveDemoState(INVOICES, search, () => {
    navigate(pathname);
  });

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <div className={styles['stats']}>
        <Card>
          <Card.Title>Open invoices</Card.Title>
          <Card.Body>
            <p className={styles['stat']}>9</p>
          </Card.Body>
        </Card>
        <Card>
          <Card.Title>Sync status</Card.Title>
          <Card.Body>
            <p className={styles['syncRow']}>
              <Spinner label="Syncing" /> Syncing with the bank
            </p>
            <SyncProgress />
          </Card.Body>
        </Card>
      </div>
      <h2>Invoices</h2>
      <AsyncView
        state={state}
        errorTitle="Invoices are unavailable"
        loading={<Skeleton height="22rem" aria-busy="true" />}
        empty={
          <EmptyState
            title="No invoices yet"
            description="Invoices appear here after your first order."
          />
        }
      >
        {(invoices) => <InvoiceTable invoices={invoices} />}
      </AsyncView>
    </div>
  );
}
