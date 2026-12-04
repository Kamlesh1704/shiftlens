# ShiftLens build plan

This is the single source of truth for **what we build, in what order, and how far we are**. It is derived from the Notion "ShiftLens" space: Proposal (1), Discovery Notes (2), PRD (3), TDD (4), ADRs (5), Risk Register (6), Engineering Setup (7) and Roadmap (8). If this file and Notion disagree, tell Kamlesh and fix whichever is stale.

## How to use this file

- Claude reads this file at the start of every prompt (see `CLAUDE.md`), checks it against the repo (`git log`, `git status`, the code), and begins the reply with one line: current phase, last finished step, next step.
- A step is **done** only when its **Done when** check passes. Tick it in the same commit that finishes it and update "Where we are".
- **Markers**
  - 🔒 **Core logic**: the stabiliser, the comparer, the baseline store and the approver. Claude explains the approach first and does not write these until Kamlesh asks.
  - 📦 **New dependency**: Claude asks first, names the exact version and why, and pins it (no `^` or `~`).
  - 🧑 **Kamlesh's task**: done outside the code (Notion, people, GitHub settings, decisions).
  - 🚦 **Gate**: stop here and decide before moving on.
  - 📚 **Learnings page**: write or read this Notion Learnings page before starting the phase.
- **Branching:** `main` is always stable. Each step (or a few tiny related steps) gets its own branch off `main`, named `type/short-name` (`feat/core-config-loader`, `chore/repo-ci`, `docs/poc-results`). Merge with a PR once CI is green, then delete the branch. Never commit feature work straight to `main`.
- **Commits:** `type(scope): description`, scopes `core`, `cli`, `action`, `demo`, `repo`. One logical change per commit; a test goes in the same commit as the code it tests.
- **Every step** follows the Definition of done at the bottom of this file. "IDs" in brackets point at the PRD: user stories (US-xx), functional requirements (FR-xx), goals (G-x), and the TDD sections (TDD x.x).

## Where we are

**Current phase:** Phase 1A done; Phase 1B next. The Phase K tasks (Kamlesh) run alongside
**Last finished step:** 1.12 (and with it 1.11, the whole measurement matrix: rows 4, 6 and 7 all 0 false diffs); 1.13 benchmark measured
**Next step:** 1.14 the results doc (it carries the 1.13 numbers), then 1.15 decisions 🧑 (ADRs 002, 005, 006 and D9). K.1–K.6 🧑 continue alongside
**Last updated:** 2026-12-04

## Timeline at a glance

About 1 hour a day, 5 days a week, with longer weekend blocks for the hard parts. Estimates are from Roadmap page 8; solo work usually takes about 1.5× the estimate, so replace them with real numbers after Phase 2.

| Phase | Goal                                      | Estimate | Target week | Release |
| ----- | ----------------------------------------- | -------- | ----------- | ------- |
| K     | Kickoff tasks: discovery, competitor gate | 3–4 h    | Week 1      | -       |
| 0     | Foundations: tooling, CI, protection      | 4–6 h    | Weeks 1–2   | -       |
| 1     | Prove screenshots can be stable 🚦        | 8–12 h   | Weeks 2–4   | -       |
| 2     | Shared types, errors, exit codes          | 2–3 h    | Week 5      | -       |
| 3     | Core pipeline + minimal CLI               | 15–20 h  | Weeks 5–8   | v0.1    |
| 4     | Full CLI, reports, approve                | 10–15 h  | Weeks 8–10  | v0.2    |
| 5     | GitHub Action + PR comment + CI gate      | 6–10 h   | Weeks 11–12 | v0.3    |
| 6     | Demo, trial, docs, talk                   | 6–8 h    | Weeks 13–14 | v0.4    |
| 7     | MVP+: React review page (optional)        | 20–30 h  | After talk  | MVP+    |

**Checkpoints** (Roadmap page 8). If one slips by more than 2 weeks, cut scope at that point using the scope-cut ladder below, not later.

- **Week 2:** repo set up, CI green, branch protection on, competitor check done
- **Week 4:** Phase 1 result written in `docs/poc-results.md`. If false diffs can't be fixed, change the design now
- **Week 7:** working local demo: capture, compare, diff images
- **Week 10:** HTML report and approve working
- **Week 12:** the Action posts and updates PR comments
- **Week 14:** talk-ready, backup video recorded

---

## Phase K. Kickoff (Kamlesh, before or alongside Phase 0)

Goal: learn what already exists, and clear the non-code blockers. Nothing here blocks Phase 1 (D19): ShiftLens is built to learn, to give a brown bag talk and for the resume, so existing tools don't stop it. K.2 is research for the talk, not a go or switch gate.

- [ ] K.1 🧑 Name check: GitHub user and org names, a web search for "ShiftLens" + visual testing, a trademark search (risk R11). npm name `shiftlens` was free on 2026-11-30; check again. **Done when:** result noted on the Notion overview page
- [ ] K.2 🧑 **Competitor research** (risk R2, Discovery Part B, decision D19). About one hour, using the scratch app in `~/development/shiftlens-k2-scratch` (outside this repo; its README has the steps): Playwright `toHaveScreenshot()` on the 3 pages and 3 viewports, then Argos, then skim Lost Pixel, BackstopJS and reg-suit docs. Write down what each gives and misses. **Done when:** the competitor table in Discovery Notes is filled and you have (1) an honest answer to "why not Playwright or Argos?" for the talk and (2) a short list of things they miss, to guide which extensions are worth building later. Not a go or switch gate: finding that they already do a lot is fine and goes into the talk
- [ ] K.3 🧑 Send the discovery questions to 3 frontend devs, 2 QA and 1 lead (Discovery Part A). **Done when:** sent; answers are collected over the next weeks into the Responses table
- [ ] K.4 🧑 Read the employment contract's IP / inventions clause and update the Proposal's ownership note (risk R1). **Done when:** the note is final
- [ ] K.5 🧑 Fill the Proposal's [brackets] (lead's name, a real incident if any, target date) and send it to the lead. Ask for the brown bag date (risk R14) and answers to PRD open questions Q3–Q5
- [ ] K.6 🧑 Park Breakmap cleanly: commit or discard the uncommitted ts-morph change and the stray `.npmrc` comment on `feat/phase-1-poc`

---

## Phase 0. Foundations

Goal: a clean repo where every change is checked automatically, set up the same way as Breakmap (ADR-004, ADR-009, page 7). 📚 Learnings 1 "Monorepo, pnpm workspaces & project setup" (reuse Breakmap's page).

### Already done

- [x] 0.1 Local repo on `main` with personal git identity (`Kamlesh Chandel`, personal email) set for this repo only
- [x] 0.2 `.claude/` copied from Breakmap and adapted (ADR-009): rules, agents, commands, hooks, settings, skill `open-pr`. `jira-ticket` left out because it names the company's Jira site and this repo is public; `security-audit` and `test-steps` removed after the needs review (D16)
- [x] 0.3 `CLAUDE.md` adapted: purpose, pipeline, planned folders, branching, commit scopes, 🔒 list
- [x] 0.4 `README.md` (status: setup only), `.gitignore`; pushed to `Kamlesh1704/shiftlens` over the `github-personal` SSH alias
- [x] 0.4a Frontend rule "Every state, every time" added to `.claude/rules/frontend-components.md` (idle, loading, empty, error, partial, disabled, pending, success)

### To do

- [x] 0.5 🧑 Sign the GitHub CLI in to the personal account: `gh auth login` as Kamlesh1704 (keeps the work account; switch with `gh auth switch`). Needed for PRs, branch protection and checking CI. **Done when:** `gh auth status` lists Kamlesh1704 as active while working in this repo
- [x] 0.6 Decide the licence (D11). Recommendation: MIT, the usual choice for a small public dev tool. **Done when:** Kamlesh has chosen and `LICENSE` is committed (or the decision "no licence yet" is recorded)
- [x] 0.7 Root tooling, taken from Breakmap only where ShiftLens needs it (D16), same exact versions (branch `chore/repo-tooling`):
  - `package.json` (private root, `packageManager: pnpm@12.23.0`, `engines.node: >=24`, scripts `build`, `test`, `lint`, `typecheck`, `format`, `format:check`)
  - `pnpm-workspace.yaml` with `packages/*` and `apps/*`, `saveExact: true` and `minimumReleaseAge: 1440` (supply-chain guard); `.nvmrc` (`24`). No `.npmrc`: `saveExact` in the workspace file already does that job
  - `tsconfig.base.json` (strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`), `DOM` lib only in packages that run browser code. The `@shiftlens/source` custom condition is added in 0.9, when a package first imports another
  - `eslint.config.js`, `.prettierrc.json`, `.prettierignore`; ignore `.shiftlens/`, `report/`. No `.editorconfig`: Prettier owns formatting
  - TypeScript 6.0.3 (pinned, D2), typescript-eslint 8.74.0, ESLint 10.16.0, Prettier 3.10.1. Vitest 5.1.2 comes with the packages in 0.9
  - **Done when:** `pnpm install` works with a committed `pnpm-lock.yaml`, and `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass on the empty repo
- [x] 0.8 Commit-message hook only, no dependencies (branch `chore/repo-hooks`, D17): the rule is a pure function in `.githooks/commit-message.mjs` (types `feat fix docs test refactor chore build ci perf revert style`, scopes `core`, `cli`, `action`, `demo`, `repo`, `deps` or none, lowercase subject, no trailing full stop, first line ≤ 72 chars, blank line before the body; merge, revert, fixup and squash messages allowed). `.githooks/commit-msg` is a shell wrapper that runs it. Enabled by a root `prepare` script (`git config core.hooksPath .githooks`), which pnpm runs on a real install such as a fresh clone. Tested with Node's built-in runner (`pnpm test:hooks`, part of `pnpm test`). No pre-commit or pre-push hooks: CI is the gate. **Done when:** `update stuff` is rejected with a message showing the expected format, and `chore(repo): add hooks` passes
- [x] 0.9 Package skeletons for `core` and `cli` only (branch `chore/repo-packages`, D18). Each has `package.json` (private, MIT, `exports`), `tsconfig.json` (typecheck) and `tsconfig.build.json` (build, `customConditions: []` so it uses core's built types):
  - `packages/core` → `@shiftlens/core`, exporting a placeholder `PACKAGE_NAME` until step 2.1
  - `packages/cli` → `shiftlens` (depends on core via `workspace:*`, `bin: shiftlens`); prints "no commands yet" and exits 2 until step 3.17
  - `@shiftlens/source` custom condition in `tsconfig.base.json` and core's `exports`, so the CLI typechecks against core's source without building it first
  - Not here (D18): `packages/action` waits for its shape decision (5.1); Vitest arrives with the first real tests (2.5)
  - **Done when:** `pnpm typecheck` and `pnpm build` pass; the CLI typechecks with core unbuilt; a deep import (`@shiftlens/core/src/...`) fails
- [x] 0.10 CI workflow `.github/workflows/ci.yml` (branch `chore/repo-ci`), job `check`: on `pull_request` and push to `main`; install with frozen lockfile, then lint, format check, typecheck, test, build; Node from `.nvmrc`, pnpm from `packageManager`; actions pinned to full commit SHAs (checkout v7.0.1, pnpm/action-setup v6.1.1, setup-node v7.2.0); `permissions: contents: read`; checkout with `persist-credentials: false`; older runs of the same branch cancelled. Breakmap's `HUSKY: 0` dropped (no Husky). **Done when:** the first PR shows a green `check` run (PR #5: passed in 17 s on Node 24.22.3)
- [x] 0.11 🧑 Branch protection on `main` (set through the GitHub API as Kamlesh1704): PR required (0 approvals, solo project), `check` required and tied to GitHub Actions, branch must be up to date before merging, rules apply to admins too, no force push, no deletion. **Done when:** a direct `git push origin main` is rejected (it was: GH006, "Changes must be made through a pull request")
- [x] 0.12 Record D3 (Node 24 everywhere) in the Notion PRD compatibility row, fix the two Notion mismatches (D14), and note the trimmed Breakmap copy (D16, D17, D18) on page 7. **Done when:** Notion and `package.json` agree (done 2026-12-02: PRD, Risk Register R14, the overview page and a note on page 7)
- [x] **Phase 0 done when:** CI is green on `main`, protection is on, and `pnpm install && pnpm build && pnpm test` works from a fresh clone

---

## Phase 1. Prove screenshots can be stable 🚦

Goal: answer the biggest risk (R3, TDD 4.3) **before** building anything real: can an unchanged page produce the identical screenshot every time, locally and in CI? Everything in this phase is throwaway except the demo app and the results document. 📚 Learnings 2 "Headless browsers & Playwright" and 3 "Why screenshots are flaky".

**Can start now (D19).** K.2 runs alongside; its findings go into the Phase 6 README and the talk, not into whether this phase happens.

### 1A. Demo app skeleton

- [x] 1.1 📦 (vite 8.4.0 and plugin-react 6.3.0: the newest releases were under the 1-day `minimumReleaseAge`; D8: hand-written router, no dependency) `apps/demo-app` with React + Vite + `@vitejs/plugin-react` (exact versions). Decide routing (D8): a tiny hand-written path switch is enough for 5 pages and avoids a dependency; React Router only if it earns its place. Branch `feat/demo-app-skeleton`
- [x] 1.2 Five pages that exercise the flaky areas on purpose, each with **deterministic data** (no `Date.now()`, no `Math.random()`, no network):
  - `/` home: hero, web font, an image, a CSS transition on hover
  - `/pricing`: cards grid that reflows at tablet and mobile widths
  - `/checkout`: form with inputs (caret), a modal trigger, a "live" clock (ignore-region candidate)
  - `/profile`: avatar image, long text, a lazy-loaded image below the fold
  - `/dashboard`: a CSS animation (spinner or progress bar), a table, a sticky header
- [x] 1.3 Shared components (header, button, card, modal) built per the frontend rules, so a later one-line change ripples across pages, which is what the demo needs. Every data-driven component has its states (loading, empty, error, success) even though data is static: the talk will show them
- [x] 1.4 Light and dark theme via CSS variables and `prefers-color-scheme`, so theme regressions can be planted later
- [x] 1.5 Scripts: `pnpm --filter demo-app dev`, `build`, `preview` (fixed port, e.g. 4173). **Done when:** `pnpm --filter demo-app build && pnpm --filter demo-app preview` serves all five pages, and the app passes lint, typecheck and its component tests

### 1B. Measure the flakiness

- [x] 1.6 📦 Add `playwright` (the library, not `@playwright/test`) at an exact version, to a throwaway `scripts/poc/` folder (not to `core`). Pin the matching Docker image `mcr.microsoft.com/playwright:v<same-version>-<distro>` (ADR-006). Branch `chore/poc-stability`. Done: `@shiftlens/poc` workspace package, `playwright` 1.65.2, image `mcr.microsoft.com/playwright:v1.65.2-noble` (tag confirmed on the registry; pins documented in `scripts/poc/README.md`). Install waited for `playwright-core` to pass the 1-day release-age guard
- [x] 1.7 📦 Add the diff library for the measurement: `pixelmatch` + `pngjs` (ADR-002, proposed). Pinned exact versions. Done: pixelmatch 8.0.0 (ISC, own types), pngjs 7.0.0 (MIT, no dependencies), `@types/pngjs` 6.0.5 (dev) in `scripts/poc`; no known advisories; `pnpm --filter @shiftlens/poc check-diff` proves a 1-pixel difference is counted as 1
- [x] 1.8 Throwaway capture script `scripts/poc/capture.ts`: one browser, one context per viewport (desktop 1440×900, tablet 768×1024, mobile 375×812), full-page screenshots of the 5 pages into a run folder. Each fix below is a **flag** so its effect can be measured on its own
- [x] 1.9 Stabilisation fixes as switchable flags (TDD 4.3 table). Done: all eight flags built (Claude wrote them at Kamlesh's request). Measured with 5 runs: `--no-animations` fixes dashboard (1-4/4 -> 0/4), `--freeze-clock` or `--mask` each fix checkout (4/4 -> 0/4), all on = 0 of 15 combinations differ. `--hide-caret`, `--wait-fonts`, `--wait-images`, `--fixed-env`, `--hide-scrollbars` change nothing on this app on one machine; they matter for the cross-machine rows in 1.11:
  - `--no-animations`: inject CSS that zeroes animation and transition durations and delays; emulate `reducedMotion: 'reduce'`
  - `--hide-caret`: `caret-color: transparent`
  - `--wait-fonts`: await `document.fonts.ready`
  - `--wait-images`: network idle plus every `img` finished decoding; scroll to the bottom and back to trigger lazy loading
  - `--fixed-env`: fixed time zone (`UTC`), locale (`en-US`), colour scheme, device scale factor 1
  - `--freeze-clock`: Playwright's clock API set to a fixed time
  - `--hide-scrollbars`: CSS to hide scrollbars
  - `--mask`: mask the `/checkout` clock with a solid colour
- [x] 1.10 Repeat script `scripts/poc/repeat.ts`: capture N times (default 20) against an unchanged app and diff every run against run 1. Output a table: page × viewport × number of runs that differ, max changed-pixel ratio
- [x] 1.11 **Measurement matrix.** Done (20 runs per row, combinations that differ out of 15): row 1 Mac none = 6; row 2 Mac all = 0; row 3 Docker none = 6; row 4 Docker all = 0; row 5 all minus one: only removing `--no-animations` breaks (3, dashboard), any other single removal still 0 (freeze-clock and mask cover each other on checkout; the caret, fonts, images, env and scrollbar fixes are untested by this app); **row 6 GitHub Actions (x86_64, same image) all = 0**; **row 7 Mac Docker (arm64) run 1 vs CI run 1 = 0, pixel-identical** (each side is 20 identical runs, so this covers all pairs). Controls: Docker with no fixes vs CI = 6 differ (checkout, dashboard), so the comparison is not blind; **native Mac with all fixes vs CI = 15 of 15 differ (2-13% of pixels, three pages even change size), so baselines must come from the pinned container, never a native Mac**. Original plan text: Run 20 captures for each row and record the false-diff count:

  | #   | Where                                   | Fixes on                          |
  | --- | --------------------------------------- | --------------------------------- |
  | 1   | macOS, native Chromium                  | none                              |
  | 2   | macOS, native Chromium                  | all                               |
  | 3   | Docker (pinned Playwright image) on Mac | none                              |
  | 4   | Docker on Mac                           | all                               |
  | 5   | Docker on Mac                           | all minus one, for each fix       |
  | 6   | GitHub Actions, same Docker image       | all                               |
  | 7   | Mac Docker baseline vs CI capture       | all (cross-machine: the real use) |

  Row 7 is the one that matters most: baselines made on the Mac in Docker must match CI captures.

- [x] 1.12 A CI workflow `.github/workflows/poc-stability.yml`, `workflow_dispatch` only, running row 6 inside the pinned container and uploading the run table as an artifact. Done: workflow merged and run on GitHub (run 47186152207, success). Its first run failed on git's \"dubious ownership\" inside the container (my local dry run had masked it); fixed with a `safe.directory` step. It also uploads run 1's screenshots for row 7
- [ ] 1.13 Benchmark measured (`pnpm --filter @shiftlens/poc bench-diff --image <png>`): pixelmatch diff of the largest real screenshot (desktop `/profile`, 1440x1547, 2.2 MP, not the mobile one) takes about 5-6 ms; a synthetic 1440x8000 page (11.5 MP) about 11 ms identical and 32 ms with 1% changed, on Mac and in the pinned Docker image (both arm64). The slow part is decoding with pngjs: 44-51 ms per real page, 220-330 ms for the 11.5 MP page (one 1.35 s outlier in Docker). Nowhere near the 1 s line, so `odiff` is not needed and ADR-002 (pixelmatch + pngjs) can be Accepted. Not measured: x86 CI. Closes when the numbers are in the results doc (1.14) and ADR-002 is updated in Notion (1.15). Original text: Small diff benchmark for ADR-002: time pixelmatch on the largest full-page screenshot (expect the tall `/profile` mobile capture). If one compare takes over ~1 s, try `odiff` 📦 as the alternative and compare. **Done when:** the numbers are in the results doc and ADR-002 is Accepted or changed
- [ ] 1.14 Write `docs/poc-results.md` (branch `docs/poc-results`): the matrix with real numbers, which fixes mattered and which didn't, anything still flaky and why, run times, the benchmark, and the recommendation. Report the real numbers even if they are bad
- [ ] 1.15 🧑 Decide ADR-005 (where baselines live) and the baseline-comparison question D9 using what Phase 1 showed. Update ADRs 002, 005 and 006 in Notion
- [ ] **🚦 Gate: Phase 1 done when** rows 4, 6 and 7 each show **0 false diffs in 20 runs** (or a documented, explainable residue handled by a threshold or mask), and `docs/poc-results.md` is merged.
  - **If it fails:** stop. Options, in order: add the missing fix; raise the threshold with a measured justification; restrict to Docker-only capture; narrow the page set. Record the change as a new ADR before continuing. Don't build Phase 3 on flaky captures

---

## Phase 2. Shared types, errors and exit codes

Goal: agree the data shapes once, so every later piece fits together (TDD 5, TDD 7). Branch `feat/core-shared-types`.

- [ ] 2.1 Types in `packages/core/src/shared/` from TDD section 5: `ViewportName`, `Viewport`, `PageTarget`, `ShiftLensConfig`, `CompareStatus` (discriminated union: `unchanged`, `changed`, `new`, `missing`, plus `failed` for a page that errored, see D12), `PageResult`, `RunResult` (with `version: 1`). All `readonly`
- [ ] 2.2 Error classes: base `ShiftLensError` (stable `code`, safe `message`, optional `cause`), then `ConfigError`, `CaptureError`, `CompareError`, `BaselineError`. A type guard `isShiftLensError()`
- [ ] 2.3 Exit codes as constants: `0` no unapproved changes, `1` unapproved changes with `failOnChange`, `2` tool error (FR-16). One function maps a `RunResult` + config to an exit code; a tool error can **never** map to 0 (PRD reliability NFR)
- [ ] 2.4 A JSON Schema (or a documented type) for `RunResult` v1 in `docs/run-result.schema.json`, used later by the JSON reporter tests (FR-12)
- [ ] 2.5 📦 Add Vitest 5.1.2 to `core` (with `vitest.config.ts`; the first package with real tests, D18). Tests: exit-code mapping for every status combination; error classes keep `code` and `cause`; no message includes an absolute path
- [ ] **Phase 2 done when:** types and errors are exported from `@shiftlens/core`'s public entry, tests pass, and the shapes are reviewed by Kamlesh

---

## Phase 3. Core pipeline + minimal CLI (milestone v0.1: US-01 to US-05)

Goal: `shiftlens capture --baseline` and `shiftlens compare` work end to end on the demo app with stable results. 📚 Learnings 4 "Images and pixel diffing".

Note: page 7 puts all CLI work in Phase 4, but the PRD defines v0.1 as "capture + compare in the CLI". So the two basic commands land here (D7); approve, report and the rest stay in Phase 4.

### 3A. Config (US-01, FR-1 to FR-3, ADR-007)

- [ ] 3.1 📦 Decide the validation approach (ADR-007): `zod` (clear errors, one dependency) vs a small hand-written validator. Ask Kamlesh; record in ADR-007. Branch `feat/core-config-loader`
- [ ] 3.2 `config/load-config.ts`: read `shiftlens.config.json` with a size cap (e.g. 256 KB), parse as JSON, validate, return a frozen `ShiftLensConfig`. Rules:
  - Allow-listed keys only; unknown key → `ConfigError` naming the key
  - Reject `__proto__`, `constructor`, `prototype` at any depth
  - `baseUrl` must be `http:` or `https:`; default origin `localhost`; no credentials in the URL
  - Page `name`: `[a-z0-9-]`, 1–64 chars, unique (it becomes a folder name)
  - Page `path`: starts with `/`, no `//`, resolves to the **same origin** as `baseUrl` (FR-3)
  - Viewports: names unique and safe, width 200–3840, height 200–4320
  - `threshold` 0–1 (global and per page); `failOnChange` boolean, default `false`
  - `ignore`: array of CSS selector strings, length and count capped
- [ ] 3.3 Tests: valid config; each invalid case above gives a clear message and `ConfigError` with a stable code; prototype-pollution keys; oversized file; duplicate page names; off-origin path; a hostile page name (`../../etc`, `<script>`). **Done when:** US-01 acceptance criteria pass at the core level

### 3B. Paths and the baseline store (TDD 4.5)

- [ ] 3.4 `shared/safe-path.ts`: build `.shiftlens/<area>/<page>/<viewport>.png` only from validated names; resolve and check containment inside `.shiftlens/` (and `report/` for the report); reject symlink escapes. Tests for traversal, absolute paths and symlinks
- [ ] 3.5 🔒 `baselines/`: read, write and list baselines, current and diff images through an injected file system interface (so tests use an in-memory fake). Async fs only. Writes are atomic (write to a temp file, then rename). **Explain the approach first; written only when Kamlesh asks**

### 3C. Capture and the stabiliser (US-02, US-04, US-05, FR-4 to FR-7)

- [ ] 3.6 📦 Move `playwright` into `@shiftlens/core` as a dependency, same pinned version as Phase 1. Lazy-imported only inside capture (TDD 8)
- [ ] 3.7 🔒 `capture/stabilise.ts`: promote the fixes that Phase 1 proved necessary (and only those) into one tested module: injected CSS, reduced motion, caret, fonts, images and lazy loading, clock, scrollbars. Each fix is a small named function so the talk can show them one by one. **Explain the approach first; written only when Kamlesh asks**
- [ ] 3.8 `capture/capture-pages.ts`: one browser per run; one context per viewport with fixed locale, time zone, colour scheme, DPR 1; concurrency limit 3 (plain promise pool, no dependency); full-page screenshot with `ignore` selectors passed as masks (FR-6). Every navigation and redirect is checked against the `baseUrl` origin (route interception blocks everything else, FR-3). Page timeouts and HTTP errors produce a `failed` result with a reason, never `unchanged` (TDD 7)
- [ ] 3.9 App-not-reachable check before capturing: one request to `baseUrl`; on failure, `CaptureError` with "start the app first" guidance (exit 2)
- [ ] 3.10 Integration tests (Vitest + Playwright, against the built demo app started by the test): two captures of an unchanged page are byte-identical after decoding; a masked region doesn't affect the result; an off-origin redirect is refused. These run in CI inside the pinned Playwright container (update `ci.yml`)

### 3D. The comparer (US-03, US-10, FR-8 to FR-10, TDD 4.4)

- [ ] 3.11 `fixtures/`: small PNG pairs with known results: identical; 1-pixel anti-aliasing noise; padding change; colour change; height change; width change; fully transparent; a too-large image header; a corrupt file. Each with an `expected.json` (status, ratio range)
- [ ] 3.12 🔒 `compare/compare-images.ts`: a pure function over two image buffers → `{ status, ratio, diff? }`. Size caps checked from the PNG header **before** full decode; decode once; anti-aliasing detection on; per-pixel colour threshold; changed-pixel ratio vs the page threshold (US-10). Different sizes → `changed` with `sizeChanged: true`, diff the overlap and mark the rest (FR-10), never a crash. **Explain the approach first; written only when Kamlesh asks**
- [ ] 3.13 Status rules (FR-9): `new` when no baseline; `missing` when a baseline has no current capture; `failed` when capture failed; otherwise `unchanged` / `changed` by threshold. Exhaustive `switch` with a `never` check
- [ ] 3.14 Fixture tests for every case in 3.11; property test: an image compared with itself is always `unchanged` with ratio 0

### 3E. Orchestration and minimal CLI

- [ ] 3.15 `run-compare.ts` in core: config → capture into `current/` → compare each page × viewport with its baseline → write diffs for changed pages only → return `RunResult`. `run-capture.ts` for `--baseline` writes straight into `baselines/`. Dependencies (fs, browser launcher, clock, logger) injected
- [ ] 3.16 📦 `commander` for the CLI (as planned for Breakmap), exact version. Branch `feat/cli-capture-compare`
- [ ] 3.17 `shiftlens capture [--baseline]` and `shiftlens compare` commands: argv parsing and wiring only, no logic. `--config <path>`, `--verbose`. Exit codes from 2.3. Unexpected errors print a short message and a `--verbose` hint, exit 2
- [ ] 3.18 A minimal terminal summary: one line per changed, new, missing or failed page (full reporter comes in Phase 4)
- [ ] 3.19 Stability re-check with the real code: run `scripts/poc/repeat.ts` logic through `shiftlens compare` 20 times in Docker and in CI. **Done when:** 0 false diffs, same as the Phase 1 gate
- [ ] **Milestone v0.1 done when:** US-01 to US-05 acceptance criteria in the PRD pass on the demo app (including exit code 2 for an invalid config, `new` for a missing baseline, `changed` not a crash for a height change), core line coverage ≥ 80%, and a `v0.1.0` git tag is pushed

---

## Phase 4. Full CLI, reports and approve (milestone v0.2: US-06, US-07, US-10, US-11)

Goal: a developer can see the changes in a proper report and approve them. 📚 Learnings 5 "Building a CLI" and 6 "Safe static HTML reports".

### 4A. Approve (US-07, TDD 4.7)

- [ ] 4.1 🔒 `baselines/approve.ts`: copy `current/` over `baselines/` for all pages, or only `--page <name>` and/or `--viewport <name>`. Refuse when there is no current run, or when the current run had failures. Prints what was approved. **Explain the approach first; written only when Kamlesh asks**
- [ ] 4.2 `shiftlens approve [--page] [--viewport]` command. Docs say it must run in the same Docker image as CI (ADR-006); provide a `pnpm shiftlens:docker` helper script that runs any ShiftLens command in the pinned image with the repo mounted
- [ ] 4.3 Tests: approve all; approve one page; unknown page name → clear error; approve with no current run → error; paths stay inside `.shiftlens/`

### 4B. Reporters

- [ ] 4.4 Terminal reporter (FR-11): grouped by status, colour by status, respects `NO_COLOR` and `--no-color`, plain output when not a TTY, control characters stripped from every name. Snapshot tests
- [ ] 4.5 JSON reporter (FR-12, US-11): `--json` prints a `RunResult` v1 to stdout (logs go to stderr); `--out <dir>` also writes `run.json`. Test against the schema from 2.4
- [ ] 4.6 Markdown reporter (FR-14): starts with the hidden marker `<!-- shiftlens -->`, a one-line summary, a table of changed pages (page, viewport, % changed, status), a "no visual changes" one-liner when clean. All names escaped, no raw HTML, no `@` mentions. Snapshot tests, including a hostile page name. (Used by the Action in Phase 5, but it's pure core code, so it lands here)

### 4C. Static HTML report (US-06, FR-13, TDD 4.6)

- [ ] 4.7 Decide the report technology (D10). Recommendation: plain TypeScript templates + a small vanilla script, bundled at build time; no React, no runtime dependency. React is for the MVP+ review page
- [ ] 4.8 `reporters/html/`: writes `report/index.html` plus copies of the images next to it. Opens offline from the file system, no server
  - Summary header: counts per status, run time, generated at
  - One section per changed page × viewport: before, after, diff, and a **slider** comparing before and after (keyboard operable: arrow keys move it)
  - Filters: by status and by viewport
  - **Every state designed** (frontend rule): no changes at all; only `new` pages (first run); failed pages with the reason; a missing image; a very large number of changes (collapsed by default)
  - Light and dark mode via `prefers-color-scheme`; WCAG AA contrast; visible focus
- [ ] 4.9 Report security: data embedded as safely serialised JSON (escape `<`, `>`, `&`, U+2028, U+2029); strict CSP meta tag (`default-src 'none'; img-src 'self'; script-src 'sha256-…'; style-src 'sha256-…'`) with hashes computed at build; no inline event handlers; image paths only from validated names
- [ ] 4.10 Report tests: a page named `<img src=x onerror=alert(1)>` renders as text; CSP present and hashes match; JSON breakout attempt `</script>` stays inert; each state from 4.8 renders
- [ ] 4.11 `shiftlens report` rebuilds the report from the last `run.json`; `compare` builds it automatically

### 4D. CLI polish

- [ ] 4.12 Flags everywhere: `--config`, `--json`, `--out`, `--verbose`, `--no-color` (TDD 6). `--help` for every command with an example
- [ ] 4.13 Fast startup: Playwright and the image libraries lazy-loaded, so `shiftlens --help` stays under ~200 ms (measure)
- [ ] 4.14 End-to-end tests: run the **built** CLI against the demo app: exit 0 clean, exit 1 with `failOnChange` and a change, exit 2 for bad config and for an unreachable app; JSON output parses against the schema
- [ ] **Milestone v0.2 done when:** US-06, US-07, US-10 and US-11 acceptance criteria pass, Flow A in the PRD (capture → change → compare → open report → approve) works start to finish on the demo app, and `v0.2.0` is tagged

### Working local demo check (week 7–10)

- [ ] 4.15 🧑 Do Flow A yourself from a fresh clone, following only the README. Note every place you got stuck and fix the README. **Done when:** first report within 10 minutes of setup (PRD usability NFR)

---

## Phase 5. GitHub Action, PR comment and CI gate (milestone v0.3: US-08, US-09)

Goal: the result appears on every pull request as one comment that updates, and CI can block unapproved changes. 📚 Learnings 7 "GitHub Actions: artifacts, PR comments, permissions, fork safety".

- [ ] 5.1 Decide the Action shape (D13). Options: (a) a **composite action** that runs the CLI in the pinned container, uploads with `actions/upload-artifact` (pinned SHA) and calls a small Node script for the comment; (b) a JavaScript action using `@actions/core`, `@actions/github`, `@actions/artifact`. Recommendation: (a), fewer dependencies and easier to explain. Record as a new ADR
- [ ] 5.2 📦 Whatever 5.1 needs (e.g. `@octokit/rest` or `@actions/github` for the comment), exact versions
- [ ] 5.3 Create `packages/action` in the shape 5.1 chose (deferred from 0.9, D18), with `action.yml` with inputs: `config` (path), `fail-on-change`, `app-start-command`, `app-url`, `working-directory`. Inputs treated as untrusted
- [ ] 5.4 Comment upsert: list the PR's comments, find the one starting with `<!-- shiftlens -->` written by the bot, update it, else create one. Never duplicate on a second push (US-08)
- [ ] 5.5 Workflow `.github/workflows/visual.yml` for this repo's demo app: trigger `pull_request` (same-repo PRs; **no** `pull_request_target`); job runs in the pinned Playwright container; checkout → install with frozen lockfile → build and start the demo app → wait for the URL (small retry loop, no dependency) → `shiftlens compare --json` → upload `report/` as an artifact → upsert the comment with a link to the artifact
- [ ] 5.6 Security (TDD 4.8, risk R12): `permissions: contents: read, pull-requests: write` only; every third-party action pinned to a full SHA; PR titles, branch names and other event data passed through `env:` and quoted, never `${{ }}` inside `run:`; fork PRs skip the comment step with a clear log line instead of failing
- [ ] 5.7 CI gate (US-09): with `fail-on-change: true`, unapproved changes fail the job (exit 1); a tool error fails with a "tool error" message (exit 2); the report artifact is still uploaded when the step fails (`if: always()`)
- [ ] 5.8 Decide and implement how baselines are compared in CI (D9): against the PR branch's committed baselines (the developer's approval commit is part of the PR and shows in the PR diff) or against the base branch's baselines. Document the chosen flow in the README
- [ ] 5.9 Optional (risk R13): approve from CI without local Docker: `shiftlens approve --from <downloaded-artifact-dir>` copies the CI `current/` images into baselines, after checking names and sizes
- [ ] 5.10 Test on real PRs in this repo: (1) a PR with no visual change → one-line "no visual changes" comment; (2) a PR with a padding change → comment lists the page with %; (3) a second push → **the same comment updates**; (4) approve and push baselines → comment goes back to clean; (5) `fail-on-change: true` → red check. **Done when:** all five screenshots are saved for the talk
- [ ] 5.11 Measure CI run time for the demo app. **Target:** under 60 s for the ShiftLens step (PRD performance NFR); record the real number
- [ ] **Milestone v0.3 done when:** US-08 and US-09 acceptance criteria pass, Flow B in the PRD works on a real PR, and `v0.3.0` is tagged

---

## Phase 6. Demo, trial, docs and talk (milestone v0.4)

Goal: something people can try, and a talk that shows it working with real numbers.

- [ ] 6.1 Planted regressions in the demo app, each switchable without editing code (D15, e.g. a `VITE_REGRESSIONS=button-padding,mobile-overflow` build variable):
  - shared button padding change (ripples across 4 pages)
  - mobile overflow on `/pricing`
  - misaligned modal on `/checkout`
  - wrong dark-theme colour token
  - a font-weight change in the header
  - an element hidden at tablet width only
  - **Done when:** every planted regression is caught, on the right pages and viewports, and nothing else is reported (PRD success metric)
- [ ] 6.2 A `demo/` branch or PR per regression, ready to open live in the talk
- [ ] 6.3 Collect the numbers: false-diff rate over 20 runs (local and CI), planted regressions caught, CI run time, report size. Add them to the README and the talk
- [ ] 6.4 README for users: what it is, the honest "why not Playwright / Argos" answer from K.2, install, config reference with every key, commands and flags, exit codes, Docker requirement and why, how to approve, the Action setup, known limitations (TDD 12), and a privacy note that screenshots stay in the repo and CI artifacts
- [ ] 6.5 `CONTRIBUTING`-style section or doc: branching, commits, running tests
- [ ] 6.6 🧑 Trial on one real team project, if the lead allows (PRD Q4). Results and screenshots stay **internal**, never in this repo (risk R7). Track every real regression caught; don't invent any
- [ ] 6.7 🧑 3 or more teammates try it on the demo app or their project; collect feedback into Discovery Notes
- [ ] 6.8 Backup video of the full demo (risk R8): the `walkthrough-video` skill can record a narrated walkthrough
- [ ] 6.9 Optional: publish `shiftlens` to npm with provenance and 2FA, only once the MVP works (TDD 11). 📦 Changesets if used. Before publishing, consider a full security audit (copy the `security-audit` skill back from Breakmap for it)
- [ ] 6.10 🧑 Brown bag: rehearse twice, demo locally with the video as fallback. Structure: the problem (a real incident if discovery found one), the live CSS break, why screenshots are flaky and how they were stabilised (with the numbers), the PR flow, what it can't do, 2–3 examples of AI output that was checked, rejected or fixed
- [ ] 6.11 🧑 Retrospective in Notion: what worked, what to change, real hours vs estimates
- [ ] **Milestone v0.4 done when:** the talk is ready, the video is recorded, the README is complete, and `v0.4.0` is tagged

---

## Phase 7. MVP+: React review page (optional, US-12)

Only after v0.4, and only if time allows (ADR-008, risk R6). Adds the full stack piece to the resume story.

- [ ] 7.1 📦 `packages/review-ui`: React + Vite, built with the frontend rules (compound components, every state, a11y, tests per state)
- [ ] 7.2 `shiftlens review`: a tiny local HTTP server bound to `127.0.0.1` only, random port, a one-time token in the URL, serving the review UI and a small JSON API (list results, approve one, reject one). CSRF-safe (token + `Origin` check), request size limits
- [ ] 7.3 Review screens: a queue of changed pages with filters; a page view with before / after / diff / slider / side-by-side; approve and reject per page and viewport; keyboard shortcuts (`j`/`k` to move, `a` approve, `r` reject)
- [ ] 7.4 Every state: loading the run, empty (nothing to review), error (run file missing or corrupt, with what to do), partial (some images missing), pending approve, approve failed with retry, all approved
- [ ] 7.5 Tests: component tests for every state, API tests (token required, origin checked, path containment), one end-to-end review session
- [ ] **MVP+ done when:** a reviewer can approve or reject every changed page from the browser, and baselines update correctly

After that, the extensions on Roadmap page 8 are listed but **not planned**. Pick at most one or two; the first is affected-page selection.

---

## Scope-cut ladder

If a checkpoint slips by more than 2 weeks, cut from the top of this list first:

1. Phase 7 (review page): skip entirely
2. 5.9 approve from CI artifact
3. 6.9 npm publish
4. 4.8 report filters (keep the list)
5. 4.8 the slider (keep before / after / diff)
6. 5.7 CI gate (report only)
7. 6.6 trial on a team project (keep the demo app)

**If the brown bag comes before the MVP** (risk R14): present the Phase 1 stability results plus whatever of Phases 3–5 is done. The smallest talk-worthy cut is v0.1 (capture + compare in the CLI with diff images) plus the Markdown reporter shown as a PR comment.

---

## Definition of done (every step)

1. `pnpm typecheck`, `pnpm lint`, `pnpm test` pass. Show real output if anything fails; never claim success otherwise
2. New logic has tests, including edge and security cases; UI has a test per state
3. Security checklist at the end of `.claude/rules/security.md` reviewed; the `security-reviewer` agent run for anything touching input, files, network, HTML output or the Action
4. No `any`, no `console.log` in core, no commented-out code, no stray TODOs
5. Public API changes exported deliberately and documented (TSDoc; README when user-facing)
6. Small, focused branch and PR; CI green before merge
7. This file updated: step ticked, "Where we are" updated, in the same commit

---

## Decisions and open questions

| #       | Decision or question                                                                                                                                                                                                                                                                                 | Status                                                 |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| D1      | Name ShiftLens: packages `@shiftlens/core`, `shiftlens` (CLI), `@shiftlens/action`                                                                                                                                                                                                                   | Decided (2026-11-30). Re-check in K.1                  |
| D2      | TypeScript pinned to 6.0.3 because typescript-eslint 8.74 supports only below 6.1 (from Breakmap)                                                                                                                                                                                                    | Decided. Revisit when typescript-eslint supports newer |
| D3      | Node 24 (LTS) everywhere: `.nvmrc`, `engines`, CI. The local machine runs 26, so use `nvm use`                                                                                                                                                                                                       | Decided (page 7). Record in PRD (0.12)                 |
| D4      | Personal repo `Kamlesh1704/shiftlens` over SSH alias `github-personal`; work repos keep `kamlesh-sp18`                                                                                                                                                                                               | Decided                                                |
| D5      | Branching: `main` stable and protected; short-lived `type/short-name` branches merged by PR                                                                                                                                                                                                          | Decided (2026-12-02)                                   |
| D6      | `jira-ticket` skill not copied: it names the company's Jira site and the repo is public                                                                                                                                                                                                              | Decided (2026-12-02)                                   |
| D7      | v0.1 includes minimal `capture` and `compare` CLI commands, to match the PRD's v0.1 (page 7 put all CLI work in Phase 4)                                                                                                                                                                             | Decided (2026-12-02)                                   |
| D8      | Demo app routing: hand-written path switch (chosen, 1.1) vs React Router                                                                                                                                                                                                                             | Decided: hand-written switch                           |
| D9      | In CI, compare against the PR branch's committed baselines or the base branch's? PRD Flow B implies the PR's own (approve, push, comment updates)                                                                                                                                                    | Open, decide in 1.15, implement in 5.8                 |
| D10     | HTML report: plain TS templates + small vanilla script, no React (React is for MVP+)                                                                                                                                                                                                                 | Proposed, confirm at 4.7                               |
| D11     | Licence                                                                                                                                                                                                                                                                                              | Decided: MIT (2026-12-02)                              |
| D12     | Add a `failed` status to `CompareStatus` for pages that errored, so a tool error can never look like `unchanged` (TDD 7 needs it; TDD 5 lacks it)                                                                                                                                                    | Proposed, confirm at 2.1                               |
| D13     | Action shape: composite + CLI in container (recommended) vs JavaScript action                                                                                                                                                                                                                        | Open, step 5.1                                         |
| D14     | Notion mismatches to fix: risk R14 and the overview say "cut scope to Phase 3 (capture, diff, PR comment)" but the PR comment is Phase 5 here; PRD says Node "per the Breakmap decision" but page 7 chose Node 24                                                                                    | Open, fix in 0.12                                      |
| D15     | How planted regressions are switched on (build-time env variable proposed)                                                                                                                                                                                                                           | Open, step 6.1                                         |
| D16     | Copy from Breakmap only what ShiftLens needs. Dropped: `.npmrc` (duplicate of `saveExact`), `.editorconfig` (Prettier owns formatting), the `@shiftlens/source` condition until 0.9 needs it, the `security-audit` and `test-steps` skills                                                           | Decided (2026-12-02)                                   |
| D17     | Git hooks: one dependency-free commit-msg check; no Husky, lint-staged, commitlint, pre-commit or pre-push (CI is the gate)                                                                                                                                                                          | Decided (2026-12-02)                                   |
| D18     | Step 0.9 creates only `core` and `cli` (their link is worth proving early). `packages/action` waits for its shape (5.1, D13); Vitest waits for the first real tests (2.5)                                                                                                                            | Decided (2026-12-02)                                   |
| D19     | Build ShiftLens for learning, the brown bag talk and the resume, even if Playwright or Argos already cover the MVP. K.2 is research for the talk and for choosing extensions, not a go or switch gate. The "switch to the fallback idea" rule on Notion page 0 and Discovery Notes no longer applies | Decided (2026-12-02)                                   |
| ADR-002 | pixelmatch + pngjs for the diff                                                                                                                                                                                                                                                                      | Proposed, benchmark in 1.13                            |
| ADR-005 | Baselines committed to git under `.shiftlens/baselines`                                                                                                                                                                                                                                              | Proposed, decide in 1.15                               |
| ADR-007 | JSON config; validation library (zod vs hand-written)                                                                                                                                                                                                                                                | Proposed, decide in 3.1                                |
| Q1      | Does Argos or Playwright alone already cover the MVP? (Answered by K.2 research; it no longer decides whether we build, D19)                                                                                                                                                                         | Open, K.2                                              |
| Q3      | Should CI fail on changes or only report, for the trial?                                                                                                                                                                                                                                             | Open, ask the lead (K.5)                               |
| Q4      | Which team project, if any, can be used for a trial?                                                                                                                                                                                                                                                 | Open, ask the lead (K.5)                               |
| Q5      | When is the brown bag?                                                                                                                                                                                                                                                                               | Open, ask the lead (K.5)                               |

---

## Risks to watch (from the Notion Risk Register)

- **R2 competitors already cover it:** accepted (D19). It will happen, and the first question at the talk will be "why not Playwright or Argos?". K.2 gives the honest answer: built to learn, here is what I learned, here is where it differs. Never present ShiftLens as a new idea.
- **R3 flaky screenshots:** Phase 1 exists for this. Measure, publish the real number, never hide a flaky result behind a big threshold.
- **R4 losing momentum at 1 h/day:** write the session note below at the end of every session; hard debugging on weekends.
- **R5 shallow understanding:** explain before 🔒 code; Kamlesh writes or deeply reviews the stabiliser, comparer, baseline store and approver; one Learnings page per concept.
- **R6 scope creep:** Phase 7 and the page 8 extensions wait until v0.4 is tagged.
- **R7 company data in the public repo:** only the demo app is tested in this repo; trial results stay internal.
- **R12 insecure Action:** step 5.6 checklist; run the `security-reviewer` agent on the workflow and the Action.
- **R13 Docker makes local approval awkward:** the `pnpm shiftlens:docker` helper (4.2) and approve-from-artifact (5.9).
- **R14 talk date before the MVP:** see the scope-cut ladder.

---

## Session log

One line per session, newest first: what was done, where it stopped, what's next. This is the cure for "the first 15 minutes go to remembering where I was".

| Date       | Done                                                                                                                                                                                                                                                                                                                            | Next                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 2026-12-03 | 1.8 capture and 1.10 repeat scripts built and tested (21 `node:test` tests). First 5-run measurement with no fixes: checkout differs in 4/4 runs (clock), dashboard in 1-3/4 (spinner, progress bar). Finding: `load` fires before the lazy page renders, so a ready-selector wait is needed or every page looks falsely stable | Kamlesh tests 1.8/1.10; then 1.9     |
| 2026-12-03 | 1.9 all eight stabilisation flags built (Claude wrote them at Kamlesh's request, rule waived for this step). 5-run measurement: no-animations fixes dashboard, freeze-clock/mask fix checkout, all on = 0 of 15 differ; the other five flags are no-ops here on one machine                                                     | Kamlesh tests; then 1.11             |
| 2026-12-03 | 1.11 rows 1-5 measured (20 runs each, Mac native and Docker on Mac with the pinned image): none = 6 of 15 differ, all = 0, all minus one = 0 except minus no-animations (dashboard breaks). Rows 6 and 7 need the CI workflow (1.12)                                                                                            | 1.12                                 |
| 2026-12-04 | 1.12 workflow run on GitHub (after fixing a git safe.directory failure) and 1.11 rows 6 and 7 measured: CI all = 0 of 15 differ in 20 runs; Mac Docker vs CI = pixel-identical. Controls: native Mac vs CI = 15 of 15 differ. Added `compare-dirs` to compare two capture folders                                               | 1.13                                 |
| 2026-12-04 | 1.13 pixelmatch benchmark measured: 5-6 ms per diff on the largest real page, 32 ms on a synthetic 11.5 MP page; PNG decode is the slower part (44-330 ms). No `odiff` needed. Added `bench-diff`                                                                                                                               | 1.14                                 |
| 2026-12-03 | PRs #10 and #11 merged (Actions outage over); 1.7 done: pixelmatch, pngjs pinned                                                                                                                                                                                                                                                | 1.8 capture script                   |
| 2026-12-02 | 1.6 done: `scripts/poc` package, Playwright 1.65.2, Docker image pinned. GitHub Actions outage delayed PR #9                                                                                                                                                                                                                    | Merge PR #9, then 1.7                |
| 2026-12-02 | Test packages approved and added (Vitest 5.1.2, Testing Library, user-event 14.6.13, jsdom, axe-core, react-hooks lint); 39 tests; 1.5 done                                                                                                                                                                                     | 1.6 Playwright (ask first)           |
| 2026-12-02 | Demo app built (1.1–1.4): 5 pages, shared UI, themes, `?state=` previews; smoke-tested in Chromium. No web font                                                                                                                                                                                                                 | Tests added next                     |
| 2026-12-02 | K.2 scratch app built (`~/development/shiftlens-k2-scratch`); decided to build regardless of competitors, K.2 becomes research (D19)                                                                                                                                                                                            | Phase 1, step 1.1; K.1–K.6 alongside |
| 2026-12-02 | PR #6 merged; 0.12 Notion pages updated; Phase 0 done                                                                                                                                                                                                                                                                           | K.1–K.6 (Kamlesh), then Phase 1      |
| 2026-12-02 | PR #5 merged; 0.11 branch protection on, direct push to `main` rejected                                                                                                                                                                                                                                                         | 0.12 Notion updates                  |
| 2026-12-02 | PR #4 merged; 0.10 CI workflow, first `check` run green in 17 s                                                                                                                                                                                                                                                                 | 0.11 branch protection               |
| 2026-12-02 | PR #3 merged; 0.9 core and cli skeletons (action and Vitest deferred, D18)                                                                                                                                                                                                                                                      | 0.10 CI workflow                     |
| 2026-12-02 | PR #2 merged; 0.8 commit-msg hook (16 tests, checked with real commits)                                                                                                                                                                                                                                                         | 0.9 package skeletons                |
| 2026-12-02 | 0.5 `gh` personal login; PR #1 merged; 0.6 MIT licence; 0.7 root tooling, trimmed to what ShiftLens needs (D16, D17)                                                                                                                                                                                                            | 0.8 git hooks                        |
| 2026-12-02 | Repo created and pushed; `.claude` adapted; UI-states rule added; this build plan written                                                                                                                                                                                                                                       | 0.5 `gh` login, K.1–K.6              |
