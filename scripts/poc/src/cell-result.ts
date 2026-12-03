/** The outcome for one page at one viewport across all repeated runs. */
export interface CellResult {
  readonly page: string;
  readonly viewport: string;
  readonly comparedRuns: number;
  /** Runs that were not pixel-identical to run 1. */
  readonly differingRuns: number;
  readonly sizeMismatches: number;
  /** The largest changed-pixel ratio seen, 0..1. */
  readonly maxRatio: number;
}
