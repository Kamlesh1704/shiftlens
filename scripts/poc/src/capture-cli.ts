import path from 'node:path';
import { parseArgs } from 'node:util';
import { parseBaseUrl } from './base-url.ts';
import { captureRun } from './capture.ts';
import { defaultRunId, parsePositiveInt, parseRunId } from './cli-args.ts';
import { parseStabiliseFlags, STABILISE_CLI_OPTIONS } from './stabilise-flags.ts';
import { DEFAULT_BASE_URL, DEFAULT_CONCURRENCY, MAX_CONCURRENCY } from './config.ts';

const { values } = parseArgs({
  options: {
    'base-url': { type: 'string', default: DEFAULT_BASE_URL },
    'run-id': { type: 'string' },
    out: { type: 'string' },
    concurrency: { type: 'string', default: String(DEFAULT_CONCURRENCY) },
    ...STABILISE_CLI_OPTIONS,
  },
  strict: true,
});

const runId = parseRunId(values['run-id'] ?? defaultRunId(new Date()));
const outDir = path.resolve(values.out ?? path.join('runs', runId));
const files = await captureRun({
  baseUrl: parseBaseUrl(values['base-url']),
  outDir,
  concurrency: parsePositiveInt('concurrency', values.concurrency, MAX_CONCURRENCY),
  flags: parseStabiliseFlags(values),
});
process.stdout.write(`Captured ${String(files.length)} screenshots into ${outDir}\n`);
