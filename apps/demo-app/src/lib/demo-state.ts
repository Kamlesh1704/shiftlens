import type { AsyncState } from './async-state.ts';

const PREVIEW_PARAM = 'state';

/**
 * Turns static demo data into an AsyncState. The `?state=loading|empty|error` query forces a state,
 * so every state can be shown (and screenshotted) on purpose. No timers, no randomness.
 */
export function resolveDemoState<T>(
  data: readonly T[],
  search: string,
  retry: () => void,
): AsyncState<readonly T[]> {
  const forced = new URLSearchParams(search).get(PREVIEW_PARAM);
  switch (forced) {
    case 'loading':
      return { status: 'loading' };
    case 'empty':
      return { status: 'empty' };
    case 'error':
      return { status: 'error', error: { message: 'We could not load this section.' }, retry };
    default:
      return data.length === 0 ? { status: 'empty' } : { status: 'success', data };
  }
}
