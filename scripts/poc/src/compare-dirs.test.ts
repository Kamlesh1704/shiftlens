import assert from 'node:assert/strict';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { PNG } from 'pngjs';
import { compareDirs } from './compare-dirs.ts';
import { PAGES, VIEWPORTS } from './config.ts';

function onePixelPng(red: number): Buffer {
  const png = new PNG({ width: 1, height: 1 });
  png.data.set([red, 0, 0, 255]);
  return PNG.sync.write(png);
}

async function writeCapture(red: number, changedCell?: string): Promise<string> {
  const dir = await mkdtemp(path.join(tmpdir(), 'compare-dirs-'));
  for (const viewport of VIEWPORTS) {
    await mkdir(path.join(dir, viewport.name));
    for (const page of PAGES) {
      const isChanged = `${viewport.name}/${page.name}` === changedCell;
      await writeFile(
        path.join(dir, viewport.name, `${page.name}.png`),
        onePixelPng(isChanged ? red + 1 : red),
      );
    }
  }
  return dir;
}

describe('compareDirs', () => {
  it('reports no difference for identical captures', async () => {
    const cells = await compareDirs(await writeCapture(10), await writeCapture(10), 0);
    assert.equal(cells.length, VIEWPORTS.length * PAGES.length);
    assert.ok(cells.every((cell) => cell.differingRuns === 0));
  });

  it('flags only the page that differs', async () => {
    const cells = await compareDirs(
      await writeCapture(10),
      await writeCapture(10, 'mobile/pricing'),
      0,
    );
    const differing = cells.filter((cell) => cell.differingRuns > 0);
    assert.deepEqual(
      differing.map((cell) => `${cell.viewport}/${cell.page}`),
      ['mobile/pricing'],
    );
  });

  it('fails clearly when a capture is missing', async () => {
    const empty = await mkdtemp(path.join(tmpdir(), 'compare-dirs-empty-'));
    await assert.rejects(compareDirs(empty, empty, 0), /ENOENT/);
  });
});
