import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { activeFlagNames, NO_FLAGS, parseStabiliseFlags } from './stabilise-flags.ts';

describe('parseStabiliseFlags', () => {
  it('turns every fix off when nothing is passed', () => {
    assert.deepEqual(parseStabiliseFlags({} as never), NO_FLAGS);
  });

  it('turns on only the fixes that were passed', () => {
    const flags = parseStabiliseFlags({ 'no-animations': true, mask: true } as never);
    assert.deepEqual(activeFlagNames(flags), ['noAnimations', 'mask']);
  });
});
