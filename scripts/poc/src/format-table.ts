import type { CellResult } from './cell-result.ts';

const HEADERS = ['Page', 'Viewport', 'Differing runs', 'Max changed pixels'] as const;
const PERCENT_DIGITS = 4;

function percent(ratio: number): string {
  return `${(ratio * 100).toFixed(PERCENT_DIGITS)}%`;
}

/** Renders the results as a Markdown table plus a one-line summary. */
export function formatResultsTable(cells: readonly CellResult[]): string {
  const rows = cells.map((cell) => [
    cell.page,
    cell.viewport,
    `${String(cell.differingRuns)} / ${String(cell.comparedRuns)}${cell.sizeMismatches > 0 ? ` (${String(cell.sizeMismatches)} size)` : ''}`,
    percent(cell.maxRatio),
  ]);
  const widths = HEADERS.map((header, column) =>
    Math.max(header.length, ...rows.map((row) => row[column]?.length ?? 0)),
  );
  const line = (values: readonly string[]): string =>
    `| ${values.map((value, column) => value.padEnd(widths[column] ?? 0)).join(' | ')} |`;

  const flaky = cells.filter((cell) => cell.differingRuns > 0).length;
  return [
    line(HEADERS),
    `| ${widths.map((width) => '-'.repeat(width)).join(' | ')} |`,
    ...rows.map(line),
    '',
    `${String(flaky)} of ${String(cells.length)} page/viewport combinations differed from run 1 at least once.`,
  ].join('\n');
}
