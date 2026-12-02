import type { ReactNode } from 'react';
import type { AsyncState } from '../../../lib/async-state.ts';
import { EmptyState } from '../empty-state/index.ts';
import { ErrorState } from '../error-state/index.ts';
import { Skeleton } from '../skeleton/index.ts';

export interface AsyncViewProps<T> {
  readonly state: AsyncState<T>;
  /** Renders the happy path. */
  readonly children: (data: T) => ReactNode;
  readonly idle?: ReactNode;
  readonly loading?: ReactNode;
  readonly empty?: ReactNode;
  readonly errorTitle?: string;
}

/** Renders every AsyncState. The exhaustive switch makes a new state a compile error here. */
export function AsyncView<T>({
  state,
  children,
  idle,
  loading,
  empty,
  errorTitle,
}: AsyncViewProps<T>): ReactNode {
  switch (state.status) {
    case 'idle':
      return (
        idle ?? (
          <EmptyState title="Nothing here yet" description="Start an action to see results." />
        )
      );
    case 'loading':
      return (
        loading ?? (
          <div aria-busy="true" aria-label="Loading">
            <Skeleton height="8rem" />
          </div>
        )
      );
    case 'empty':
      return (
        empty ?? <EmptyState title="No results" description="There is nothing to show right now." />
      );
    case 'error':
      return (
        <ErrorState title={errorTitle} description={state.error.message} onRetry={state.retry} />
      );
    case 'success':
      return children(state.data);
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}
