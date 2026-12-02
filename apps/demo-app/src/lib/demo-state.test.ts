import { describe, expect, it, vi } from 'vitest';
import { resolveDemoState } from './demo-state.ts';

const retry = vi.fn();

describe('resolveDemoState', () => {
  it('returns success with the data when nothing is forced', () => {
    expect(resolveDemoState([1, 2], '', retry)).toEqual({ status: 'success', data: [1, 2] });
  });

  it('returns empty when there is no data', () => {
    expect(resolveDemoState([], '', retry)).toEqual({ status: 'empty' });
  });

  it('forces loading, empty and error from the query string', () => {
    expect(resolveDemoState([1], '?state=loading', retry).status).toBe('loading');
    expect(resolveDemoState([1], '?state=empty', retry).status).toBe('empty');
    expect(resolveDemoState([1], '?state=error', retry).status).toBe('error');
  });

  it('gives the error state a working retry', () => {
    const state = resolveDemoState([1], '?state=error', retry);
    if (state.status !== 'error') throw new Error('expected an error state');
    state.retry();
    expect(retry).toHaveBeenCalledOnce();
  });

  it('ignores an unknown or hostile state value', () => {
    expect(resolveDemoState([1], '?state=<script>', retry).status).toBe('success');
    expect(resolveDemoState([1], '?state=__proto__', retry).status).toBe('success');
  });
});
