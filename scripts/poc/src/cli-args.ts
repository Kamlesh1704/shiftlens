const RUN_ID_PATTERN = /^[A-Za-z0-9._-]{1,64}$/;

/** Parses a whole number in 1..max, or says what was wrong. */
export function parsePositiveInt(name: string, value: string, max: number): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > max) {
    throw new Error(`--${name} must be a whole number from 1 to ${String(max)}.`);
  }
  return parsed;
}

/** Parses a number in 0..1 (a pixel-match threshold). */
export function parseUnitInterval(name: string, value: string): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1) {
    throw new Error(`--${name} must be a number from 0 to 1.`);
  }
  return parsed;
}

/** A run id becomes a folder name, so it may not contain a path separator or "..". */
export function parseRunId(value: string): string {
  if (!RUN_ID_PATTERN.test(value) || value === '.' || value === '..') {
    throw new Error('--run-id may only use letters, digits, dot, dash and underscore (max 64).');
  }
  return value;
}

/** A readable, folder-safe id from a date, e.g. 2026-12-03T10-15-00-000Z. */
export function defaultRunId(now: Date): string {
  return now.toISOString().replace(/[:.]/g, '-');
}
