import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { defaultRunId, parsePositiveInt, parseRunId, parseUnitInterval } from './cli-args.ts';

describe('cli argument parsing', () => {
  it('accepts whole numbers in range and refuses everything else', () => {
    assert.equal(parsePositiveInt('runs', '20', 200), 20);
    for (const bad of ['0', '-1', '1.5', 'abc', '201', '']) {
      assert.throws(() => parsePositiveInt('runs', bad, 200), /--runs/, bad);
    }
  });

  it('accepts a threshold from 0 to 1 only', () => {
    assert.equal(parseUnitInterval('threshold', '0.1'), 0.1);
    for (const bad of ['-0.1', '1.1', 'NaN', 'x']) {
      assert.throws(() => parseUnitInterval('threshold', bad), /--threshold/, bad);
    }
  });

  it('refuses run ids that could escape the runs folder', () => {
    assert.equal(parseRunId('baseline-1'), 'baseline-1');
    for (const bad of ['../x', 'a/b', '..', '.', '', 'a b', 'x'.repeat(65)]) {
      assert.throws(() => parseRunId(bad), /--run-id/, bad);
    }
  });

  it('makes a folder-safe default run id from a date', () => {
    assert.equal(defaultRunId(new Date('2026-12-03T10:15:00.000Z')), '2026-12-03T10-15-00-000Z');
  });
});
