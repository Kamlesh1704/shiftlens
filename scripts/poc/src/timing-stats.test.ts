import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { summariseTimings } from './timing-stats.ts';

describe('summariseTimings', () => {
  it('returns the middle value for an odd count', () => {
    assert.deepEqual(summariseTimings([30, 10, 20]), { medianMs: 20, minMs: 10, maxMs: 30 });
  });

  it('averages the two middle values for an even count', () => {
    assert.equal(summariseTimings([10, 40, 20, 30]).medianMs, 25);
  });

  it('handles a single timing', () => {
    assert.deepEqual(summariseTimings([7]), { medianMs: 7, minMs: 7, maxMs: 7 });
  });

  it('does not change the input order', () => {
    const input = [3, 1, 2];
    summariseTimings(input);
    assert.deepEqual(input, [3, 1, 2]);
  });

  it('refuses an empty list', () => {
    assert.throws(() => summariseTimings([]), /at least one/);
  });
});
