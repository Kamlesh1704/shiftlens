import path from 'node:path';
import { parseArgs } from 'node:util';
import { parseUnitInterval } from './cli-args.ts';
import { compareDirs } from './compare-dirs.ts';
import { formatResultsTable } from './format-table.ts';

const { values } = parseArgs({
  options: {
    baseline: { type: 'string' },
    candidate: { type: 'string' },
    threshold: { type: 'string', default: '0' },
  },
  strict: true,
});

if (values.baseline === undefined || values.candidate === undefined) {
  throw new Error('Both --baseline <folder> and --candidate <folder> are required.');
}
const cells = await compareDirs(
  path.resolve(values.baseline),
  path.resolve(values.candidate),
  parseUnitInterval('threshold', values.threshold),
);
process.stdout.write(`${formatResultsTable(cells)}\n`);
