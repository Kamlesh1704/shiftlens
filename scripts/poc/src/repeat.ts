import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { captureRun } from './capture.ts';
import type { CellResult } from './cell-result.ts';
import { diffImages } from './compare-runs.ts';
import { PAGES, VIEWPORTS } from './config.ts';
import { decodePng } from './png-limits.ts';
import type { StabiliseFlags } from './stabilise-flags.ts';

export interface RepeatOptions {
  readonly baseUrl: URL;
  readonly rootDir: string;
  readonly runs: number;
  readonly concurrency: number;
  readonly threshold: number;
  readonly flags: StabiliseFlags;
  /** Called after each capture so a long measurement shows progress. */
  readonly onRunDone?: (completed: number, total: number) => void;
}

function runDir(rootDir: string, index: number): string {
  return path.join(rootDir, `run-${String(index).padStart(2, '0')}`);
}

/**
 * Captures the unchanged app `runs` times, then compares every run with run 1.
 * Any difference is a false diff, because nothing about the app changed between runs.
 */
export async function repeatRuns(options: RepeatOptions): Promise<readonly CellResult[]> {
  for (let index = 1; index <= options.runs; index += 1) {
    await captureRun({
      baseUrl: options.baseUrl,
      outDir: runDir(options.rootDir, index),
      concurrency: options.concurrency,
      flags: options.flags,
    });
    options.onRunDone?.(index, options.runs);
  }

  const cells: CellResult[] = [];
  for (const viewport of VIEWPORTS) {
    for (const page of PAGES) {
      cells.push(await compareCell(options, viewport.name, page.name));
    }
  }
  await mkdir(options.rootDir, { recursive: true });
  await writeFile(
    path.join(options.rootDir, 'results.json'),
    `${JSON.stringify(cells, null, 2)}\n`,
  );
  return cells;
}

async function compareCell(
  options: RepeatOptions,
  viewport: string,
  page: string,
): Promise<CellResult> {
  const fileFor = (index: number): string =>
    path.join(runDir(options.rootDir, index), viewport, `${page}.png`);
  const baseline = decodePng(await readFile(fileFor(1)));

  let differingRuns = 0;
  let sizeMismatches = 0;
  let maxRatio = 0;
  for (let index = 2; index <= options.runs; index += 1) {
    const diff = diffImages(baseline, decodePng(await readFile(fileFor(index))), options.threshold);
    if (diff.changedPixels > 0) differingRuns += 1;
    if (diff.hasSizeMismatch) sizeMismatches += 1;
    maxRatio = Math.max(maxRatio, diff.ratio);
  }
  return {
    page,
    viewport,
    comparedRuns: options.runs - 1,
    differingRuns,
    sizeMismatches,
    maxRatio,
  };
}
