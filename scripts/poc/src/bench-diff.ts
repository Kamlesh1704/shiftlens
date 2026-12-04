import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { parseArgs } from 'node:util';
import { PNG } from 'pngjs';
import { diffImages } from './compare-runs.ts';
import { decodePng } from './png-limits.ts';
import { summariseTimings } from './timing-stats.ts';

const WARMUP_RUNS = 3;
const MEASURED_RUNS = 15;
/** One pixel in this many is changed in the "changed" cases (1%). */
const CHANGE_EVERY_N_PIXELS = 100;
const SYNTHETIC_HEIGHT = 8000;
const BYTES_PER_PIXEL = 4;

const { values } = parseArgs({
  options: { image: { type: 'string' } },
  strict: true,
});
if (values.image === undefined)
  throw new Error('--image <path to a real full-page PNG> is required.');

function time(action: () => unknown): number {
  const start = performance.now();
  action();
  return performance.now() - start;
}

function measure(action: () => unknown): string {
  for (let run = 0; run < WARMUP_RUNS; run += 1) action();
  const summary = summariseTimings(Array.from({ length: MEASURED_RUNS }, () => time(action)));
  const fmt = (ms: number): string => ms.toFixed(1).padStart(7);
  return `${fmt(summary.medianMs)} ${fmt(summary.minMs)} ${fmt(summary.maxMs)}`;
}

/** A copy of the image with 1% of its pixels changed. */
function withChanges(source: PNG): PNG {
  const copy = new PNG({ width: source.width, height: source.height });
  source.data.copy(copy.data);
  for (let pixel = 0; pixel < source.width * source.height; pixel += CHANGE_EVERY_N_PIXELS) {
    const offset = pixel * BYTES_PER_PIXEL;
    copy.data[offset] = 255 - (copy.data[offset] ?? 0);
  }
  return copy;
}

/** The real image repeated down to a very tall page, to see how the cost grows. */
function tall(source: PNG): PNG {
  const result = new PNG({ width: source.width, height: SYNTHETIC_HEIGHT });
  const rowBytes = source.width * BYTES_PER_PIXEL;
  for (let row = 0; row < SYNTHETIC_HEIGHT; row += 1) {
    const from = (row % source.height) * rowBytes;
    source.data.copy(result.data, row * rowBytes, from, from + rowBytes);
  }
  return result;
}

const bytes = await readFile(path.resolve(values.image));
const real = decodePng(bytes);
const cases: readonly (readonly [string, PNG])[] = [
  ['real page', real],
  [`synthetic ${String(real.width)}x${String(SYNTHETIC_HEIGHT)}`, tall(real)],
];

process.stdout.write(`Node ${process.version}, ${process.platform} ${process.arch}\n`);
process.stdout.write(
  `${String(MEASURED_RUNS)} measured runs after ${String(WARMUP_RUNS)} warm-up, milliseconds\n\n`,
);
process.stdout.write(
  '| Case | Pixels | Step | median | min | max |\n| --- | --- | --- | --- | --- | --- |\n',
);
for (const [name, image] of cases) {
  const pixels = `${((image.width * image.height) / 1e6).toFixed(1)} MP`;
  const changed = withChanges(image);
  const encoded = PNG.sync.write(image);
  const rows: readonly (readonly [string, () => unknown])[] = [
    ['decode one PNG', () => decodePng(encoded)],
    ['diff, identical', () => diffImages(image, image, 0)],
    ['diff, 1% changed', () => diffImages(image, changed, 0)],
  ];
  for (const [step, action] of rows) {
    process.stdout.write(
      `| ${name} | ${pixels} | ${step} | ${measure(action).split(/\s+/).filter(Boolean).join(' | ')} |\n`,
    );
  }
}
