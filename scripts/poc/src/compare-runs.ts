import pixelmatch from 'pixelmatch';
import type { PNG } from 'pngjs';

export interface ImageDiff {
  readonly changedPixels: number;
  /** Changed pixels divided by total pixels. 1 when the sizes differ. */
  readonly ratio: number;
  readonly hasSizeMismatch: boolean;
}

/**
 * Counts differing pixels. The default threshold of 0 and `includeAA` make this the strictest
 * possible comparison, because the question here is "is it identical", not "does it look the same".
 */
export function diffImages(baseline: PNG, candidate: PNG, threshold: number): ImageDiff {
  const isSameSize = baseline.width === candidate.width && baseline.height === candidate.height;
  if (!isSameSize) {
    const larger = Math.max(baseline.width * baseline.height, candidate.width * candidate.height);
    return { changedPixels: larger, ratio: 1, hasSizeMismatch: true };
  }
  const total = baseline.width * baseline.height;
  const changedPixels = pixelmatch(
    baseline.data,
    candidate.data,
    undefined,
    baseline.width,
    baseline.height,
    {
      threshold,
      includeAA: true,
    },
  );
  return { changedPixels, ratio: changedPixels / total, hasSizeMismatch: false };
}
