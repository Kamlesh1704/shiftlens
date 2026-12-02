import { lazy, Suspense, type ReactElement } from 'react';
import { ErrorBoundary } from '../components/ui/error-boundary/index.ts';
import { Skeleton } from '../components/ui/skeleton/index.ts';
import { NotFoundPage } from '../features/not-found/not-found-page.tsx';
import { useLocation } from './use-location.ts';

const HomePage = lazy(() =>
  import('../features/home/home-page.tsx').then((m) => ({ default: m.HomePage })),
);
const PricingPage = lazy(() =>
  import('../features/pricing/pricing-page.tsx').then((m) => ({ default: m.PricingPage })),
);
const CheckoutPage = lazy(() =>
  import('../features/checkout/checkout-page.tsx').then((m) => ({ default: m.CheckoutPage })),
);
const ProfilePage = lazy(() =>
  import('../features/profile/profile-page.tsx').then((m) => ({ default: m.ProfilePage })),
);
const DashboardPage = lazy(() =>
  import('../features/dashboard/dashboard-page.tsx').then((m) => ({ default: m.DashboardPage })),
);

// A Map, not an object: a path like "/__proto__" must never resolve to anything.
const ROUTES: ReadonlyMap<string, ReactElement> = new Map<string, ReactElement>([
  ['/', <HomePage />],
  ['/pricing', <PricingPage />],
  ['/checkout', <CheckoutPage />],
  ['/profile', <ProfilePage />],
  ['/dashboard', <DashboardPage />],
]);

function normalise(pathname: string): string {
  return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

/** Picks the page for the current path. Each page loads on demand inside its own error boundary. */
export function Router() {
  const { pathname } = useLocation();
  const page = ROUTES.get(normalise(pathname)) ?? <NotFoundPage />;
  return (
    <ErrorBoundary key={pathname}>
      <Suspense
        fallback={
          <div className="page" aria-busy="true" aria-label="Loading page">
            <Skeleton height="2.5rem" width="50%" />
          </div>
        }
      >
        {page}
      </Suspense>
    </ErrorBoundary>
  );
}
