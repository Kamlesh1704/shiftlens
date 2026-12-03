import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { contextOptionsFor, prepareContext } from './stabilise.ts';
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

describe('prepareContext', () => {
  function fakeContext(calls: Date[]): never {
    return {
      clock: {
        setFixedTime: (time: Date) => {
          calls.push(time);
          return Promise.resolve();
        },
      },
    } as never;
  }

  it('does not touch the clock when freeze-clock is off', async () => {
    const calls: Date[] = [];
    await prepareContext(fakeContext(calls), NO_FLAGS);
    assert.equal(calls.length, 0);
  });

  it('sets one fixed time when freeze-clock is on', async () => {
    const calls: Date[] = [];
    await prepareContext(fakeContext(calls), { ...NO_FLAGS, freezeClock: true });
    assert.equal(calls.length, 1);
    assert.equal(calls[0]?.toISOString(), '2026-01-15T12:00:00.000Z');
  });
});
