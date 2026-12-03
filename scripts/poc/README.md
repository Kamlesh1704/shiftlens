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
