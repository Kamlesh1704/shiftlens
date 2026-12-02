import { EmptyState } from '../../components/ui/empty-state/index.ts';
import { Button } from '../../components/ui/button/index.ts';
import { usePageTitle } from '../../hooks/use-page-title.ts';
import { Link } from '../../router/index.ts';

/** Shown for any path the app does not know. The path is never echoed back (it is untrusted). */
export function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <div className="page">
      <EmptyState
        title="Page not found"
        description="That address does not match any page in the shop."
        action={
          <Button asChild>
            <Link to="/">Back to home</Link>
          </Button>
        }
      />
    </div>
  );
}
