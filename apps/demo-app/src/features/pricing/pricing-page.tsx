import { AsyncView } from '../../components/ui/async-view/index.ts';
import { EmptyState } from '../../components/ui/empty-state/index.ts';
import { Skeleton } from '../../components/ui/skeleton/index.ts';
import { usePageTitle } from '../../hooks/use-page-title.ts';
import { resolveDemoState } from '../../lib/demo-state.ts';
import { navigate, useLocation } from '../../router/index.ts';
import { PlanGrid } from './plan-grid.tsx';
import { PLANS } from './plans.ts';
import styles from './pricing-page.module.css';

/** Container: owns the async state. The cards reflow at tablet and mobile widths on purpose. */
export function PricingPage() {
  usePageTitle('Pricing');
  const { pathname, search } = useLocation();
  const state = resolveDemoState(PLANS, search, () => {
    navigate(pathname);
  });

  return (
    <div className="page">
      <h1>Simple pricing</h1>
      <p>Pick a plan. Change or cancel whenever you like.</p>
      <AsyncView
        state={state}
        errorTitle="Plans are unavailable"
        loading={
          <div className={styles['grid']} aria-busy="true" aria-label="Loading plans">
            <Skeleton height="18rem" />
            <Skeleton height="18rem" />
            <Skeleton height="18rem" />
          </div>
        }
        empty={
          <EmptyState
            title="No plans yet"
            description="Plans will appear here once they are published."
          />
        }
      >
        {(plans) => <PlanGrid plans={plans} />}
      </AsyncView>
    </div>
  );
}
