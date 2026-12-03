import path from 'node:path';
import { parseArgs } from 'node:util';
import { parseBaseUrl } from './base-url.ts';
import { defaultRunId, parsePositiveInt, parseRunId, parseUnitInterval } from './cli-args.ts';
import {
  DEFAULT_BASE_URL,
  DEFAULT_CONCURRENCY,
  DEFAULT_RUNS,
  MAX_CONCURRENCY,
  MAX_RUNS,
} from './config.ts';
import { formatResultsTable } from './format-table.ts';
import { repeatRuns } from './repeat.ts';
import { activeFlagNames, parseStabiliseFlags, STABILISE_CLI_OPTIONS } from './stabilise-flags.ts';

const { values } = parseArgs({
  options: {
    'base-url': { type: 'string', default: DEFAULT_BASE_URL },
    'run-id': { type: 'string' },
    runs: { type: 'string', default: String(DEFAULT_RUNS) },
    concurrency: { type: 'string', default: String(DEFAULT_CONCURRENCY) },
    threshold: { type: 'string', default: '0' },
    ...STABILISE_CLI_OPTIONS,
  },
  strict: true,
});

const runId = parseRunId(values['run-id'] ?? `repeat-${defaultRunId(new Date())}`);
const rootDir = path.resolve('runs', runId);
const runs = parsePositiveInt('runs', values.runs, MAX_RUNS);
if (runs < 2)
  throw new Error('--runs must be at least 2: there is nothing to compare with one run.');

const flags = parseStabiliseFlags(values);
const cells = await repeatRuns({
  baseUrl: parseBaseUrl(values['base-url']),
  rootDir,
  runs,
  concurrency: parsePositiveInt('concurrency', values.concurrency, MAX_CONCURRENCY),
  threshold: parseUnitInterval('threshold', values.threshold),
  flags,
  onRunDone: (completed, total) => {
    process.stderr.write(`run ${String(completed)}/${String(total)} captured\n`);
  },
});
process.stdout.write(
  `Fixes on: ${activeFlagNames(flags).join(', ') || 'none'}\n\n${formatResultsTable(cells)}\n\nFull data: ${path.join(rootDir, 'results.json')}\n`,
);
