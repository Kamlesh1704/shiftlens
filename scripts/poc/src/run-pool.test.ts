import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { runPool } from './run-pool.ts';

describe('runPool', () => {
  it('never runs more than the limit at once, and runs every item', async () => {
    let active = 0;
    let peak = 0;
    const seen: number[] = [];
    await runPool([1, 2, 3, 4, 5, 6, 7], 3, async (item) => {
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setImmediate(resolve));
      seen.push(item);
      active -= 1;
    });
    assert.equal(peak, 3);
    assert.deepEqual(seen.sort(), [1, 2, 3, 4, 5, 6, 7]);
  });

  it('does nothing for an empty list', async () => {
    await runPool([], 3, () => Promise.reject(new Error('should not run')));
  });

  it('rejects when a worker fails', async () => {
    await assert.rejects(
      runPool([1, 2], 2, () => Promise.reject(new Error('boom'))),
      /boom/,
    );
  });
});
