export interface TimingSummary {
  readonly medianMs: number;
  readonly minMs: number;
  readonly maxMs: number;
}

/** Median, fastest and slowest of a non-empty list of timings. */
export function summariseTimings(timingsMs: readonly number[]): TimingSummary {
  const sorted = [...timingsMs].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const mid = sorted[middle];
  const below = sorted[middle - 1];
  if (first === undefined || last === undefined || mid === undefined) {
    throw new Error('summariseTimings needs at least one timing.');
  }
  const isEven = sorted.length % 2 === 0;
  const medianMs = isEven && below !== undefined ? (below + mid) / 2 : mid;
  return { medianMs, minMs: first, maxMs: last };
}
