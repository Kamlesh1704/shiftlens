import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { CellResult } from './cell-result.ts';
import { diffImages } from './compare-runs.ts';
import { PAGES, VIEWPORTS } from './config.ts';
import { decodePng } from './png-limits.ts';

/**
 * Compares two capture folders (`<viewport>/<page>.png` in each) page by page. Used for the
 * cross-machine row of the matrix: a baseline from one machine against a capture from another.
 * Each cell is one comparison, so `comparedRuns` is always 1.
 */
export async function compareDirs(
  baselineDir: string,
  candidateDir: string,
  threshold: number,
): Promise<readonly CellResult[]> {
  const cells: CellResult[] = [];
  for (const viewport of VIEWPORTS) {
    for (const page of PAGES) {
      const file = path.join(viewport.name, `${page.name}.png`);
      const baseline = decodePng(await readFile(path.join(baselineDir, file)));
      const candidate = decodePng(await readFile(path.join(candidateDir, file)));
      const diff = diffImages(baseline, candidate, threshold);
      cells.push({
        page: page.name,
        viewport: viewport.name,
        comparedRuns: 1,
        differingRuns: diff.changedPixels > 0 ? 1 : 0,
        sizeMismatches: diff.hasSizeMismatch ? 1 : 0,
        maxRatio: diff.ratio,
      });
    }
  }
  return cells;
}
