# Performance rules

Correct first, then fast, but never knowingly write the slow version. Measure before heavy optimization.

## Algorithms and data (core, compare)

- Know the complexity of what you write. No accidental O(n^2) (`includes`/`find` inside a loop). Index once into a `Map`/`Set`, then look up.
- Full-page screenshots are large (millions of pixels each, many pages x viewports). Design for that size.
- Build indexes once and reuse them across pipeline stages. Do not recompute.
- Avoid repeated JSON/YAML parse or deep clone. Share immutable data instead of copying it.
- Prefer streaming and iterators for large inputs when the result does not need everything in memory.
- Bound work: cap recursion depth and visited sets (also a security rule). Memoize pure, repeated computations with explicit cache scope (no hidden global caches).

## Playwright and images

- Launch one browser per run and reuse it. Never launch a browser per page.
- One browser context per viewport; close pages and contexts when done.
- Capture pages with a small concurrency limit (about 3). Not sequential, not unbounded.
- Decode each PNG once and compare in memory. Write a diff image only for changed pages.
- Wait on real signals (fonts ready, network idle, images decoded), never fixed `sleep`s.

## CLI

- Fast startup: lazy-load heavy modules (`await import('playwright')`) inside the command that needs them.
- Do independent I/O in parallel (`Promise.all`) with a concurrency limit for many files. Do not read files sequentially without reason.
- Use async fs APIs in anything but trivial startup code. Never block with `*Sync` on a hot path.
- Show progress only when output is a TTY. Keep output buffered and written once per chunk, not per line.

## Frontend (review-ui, demo-app)

- Ship less JavaScript: code-split by route/feature (`React.lazy` + `Suspense`), lazy-load heavy components and libs, tree-shake (named imports, `sideEffects: false`).
- Set and enforce a bundle budget (propose one when the package is created; fail CI when exceeded).
- **Render cost**: keep state as local as possible; derive instead of syncing state; stable keys; avoid creating new object/array/function props in hot lists. Use `memo`, `useMemo`, `useCallback` only where profiling or a clear referential-equality need justifies them. Prefer fixing structure first.
- Virtualize long lists and big tables (hundreds of rows or more). Paginate or collapse large trees by default.
- Use `useDeferredValue`/`startTransition` for expensive filtering and search; debounce input-driven work.
- Avoid layout thrash (read then write DOM in batches). Animate `transform`/`opacity` only.
- Images and assets: correct dimensions, modern formats, lazy loading, no render-blocking assets.
- Core Web Vitals targets: LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Serialize big datasets once (embedded JSON); do not re-parse on every render.

## Build and tooling

- Keep `pnpm build`, `pnpm test`, and `pnpm lint` fast: incremental TS builds, no needless cross-package rebuilds.
- Tests must be deterministic and quick. No real network, no sleeping; use fakes and fixtures.

## Process

- Claims about performance need a measurement (benchmark, profile, bundle analysis). Add a small benchmark for any hot path you optimize.
- Do not trade readability for micro-optimizations. Optimize the bottleneck, not the guess.
