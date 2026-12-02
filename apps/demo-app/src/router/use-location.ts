import { useMemo, useSyncExternalStore } from 'react';

function subscribe(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
  };
}

// A string snapshot stays referentially stable between reads, which useSyncExternalStore needs.
function getSnapshot(): string {
  return window.location.pathname + window.location.search;
}

export interface AppLocation {
  readonly pathname: string;
  readonly search: string;
}

/** The current pathname and query string, updated on navigation. */
export function useLocation(): AppLocation {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  return useMemo(() => {
    const queryStart = snapshot.indexOf('?');
    return queryStart === -1
      ? { pathname: snapshot, search: '' }
      : { pathname: snapshot.slice(0, queryStart), search: snapshot.slice(queryStart) };
  }, [snapshot]);
}
