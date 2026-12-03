import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PNG } from 'pngjs';
import { diffImages } from './compare-runs.ts';

function solid(width: number, height: number, red: number): PNG {
  const png = new PNG({ width, height });
  for (let offset = 0; offset < png.data.length; offset += 4)
    png.data.set([red, 0, 0, 255], offset);
  return png;
}

describe('diffImages', () => {
  it('reports identical images as zero changes', () => {
    assert.deepEqual(diffImages(solid(2, 2, 0), solid(2, 2, 0), 0), {
      changedPixels: 0,
      ratio: 0,
      hasSizeMismatch: false,
    });
  });

  it('counts a single changed pixel exactly, at threshold 0', () => {
    const changed = solid(2, 2, 0);
    changed.data.set([1, 0, 0, 255], 0);
    const diff = diffImages(solid(2, 2, 0), changed, 0);
    assert.equal(diff.changedPixels, 1);
    assert.equal(diff.ratio, 0.25);
  });

  it('treats different sizes as a full difference instead of throwing', () => {
    const diff = diffImages(solid(2, 2, 0), solid(2, 3, 0), 0);
    assert.equal(diff.hasSizeMismatch, true);
    assert.equal(diff.ratio, 1);
  });
});
