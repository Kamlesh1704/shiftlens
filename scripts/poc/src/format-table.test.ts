import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { formatResultsTable } from './format-table.ts';

describe('formatResultsTable', () => {
  it('renders a header, one row per cell and a summary', () => {
    const table = formatResultsTable([
      {
        page: 'home',
        viewport: 'desktop',
        comparedRuns: 19,
        differingRuns: 0,
        sizeMismatches: 0,
        maxRatio: 0,
      },
      {
        page: 'checkout',
        viewport: 'mobile',
        comparedRuns: 19,
        differingRuns: 7,
        sizeMismatches: 2,
        maxRatio: 0.01234,
      },
    ]);
    assert.match(table, /\| Page\s+\| Viewport \| Differing runs/);
    assert.match(table, /\| home\s+\| desktop\s+\| 0 \/ 19\s+\| 0\.0000%/);
    assert.match(table, /\| checkout\s+\| mobile\s+\| 7 \/ 19 \(2 size\)\s+\| 1\.2340%/);
    assert.match(table, /1 of 2 page\/viewport combinations differed/);
  });

  it('says so when nothing differed', () => {
    const table = formatResultsTable([
      {
        page: 'home',
        viewport: 'desktop',
        comparedRuns: 19,
        differingRuns: 0,
        sizeMismatches: 0,
        maxRatio: 0,
      },
    ]);
    assert.match(table, /0 of 1 page\/viewport combinations/);
  });
});
