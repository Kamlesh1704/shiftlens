import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { contextOptionsFor } from './stabilise.ts';
import { NO_FLAGS } from './stabilise-flags.ts';

describe('contextOptionsFor', () => {
  it('adds nothing when no fix is on', () => {
    assert.deepEqual(contextOptionsFor(NO_FLAGS), {});
  });

  it('asks the browser for reduced motion when no-animations is on', () => {
    assert.deepEqual(contextOptionsFor({ ...NO_FLAGS, noAnimations: true }), {
      reducedMotion: 'reduce',
    });
  });
});
