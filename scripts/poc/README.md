# Phase 1 proof of concept (throwaway)

Measures whether screenshots of an unchanged page can be made identical every time (plan steps 1.6–1.14).
Not shipped, not part of `core`. Results go to `docs/poc-results.md`.

## Pinned versions (ADR-006)

| What                 | Pin                                          |
| -------------------- | -------------------------------------------- |
| `playwright` library | `1.65.2` (not `@playwright/test`)            |
| Docker image         | `mcr.microsoft.com/playwright:v1.65.2-noble` |

The image tag must match the library version exactly: the image carries the browser build that version drives.
When one changes, change the other in the same commit. Linux (the image, and CI) is the reference; screenshots
made on a Mac differ from it and must never be compared with it.

## Browsers

The library does not download a browser. For local (non-Docker) runs: `pnpm exec playwright install chromium`
from this folder. Docker runs need nothing.

## Check

`pnpm --filter @shiftlens/poc check-browser` launches Chromium and prints its version.

## Capture and repeat (steps 1.8 and 1.10)

Start the demo app first: `pnpm --filter demo-app build && pnpm --filter demo-app preview` (port 4173).

```bash
# one capture: 5 pages x 3 viewports = 15 PNGs in runs/<run-id>/<viewport>/<page>.png
pnpm --filter @shiftlens/poc capture [--run-id first] [--base-url http://localhost:4173] [--concurrency 3]

# N captures of the unchanged app, every run compared with run 1 (default 20 runs, strict threshold 0)
pnpm --filter @shiftlens/poc repeat [--runs 20] [--run-id name] [--threshold 0]
```

`runs/` is git-ignored. `repeat` prints a table and writes `runs/<run-id>/results.json`.
Both scripts block any request that leaves the base URL's origin.

No stabilisation is applied yet. The only wait is the page heading being visible (`READY_SELECTOR`):
without it the capture is the loading skeleton, and every page looks "perfectly stable" because it is blank.
Step 1.9 adds the real fixes as flags.
