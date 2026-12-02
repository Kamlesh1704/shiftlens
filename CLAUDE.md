# CLAUDE.md

## Project purpose

ShiftLens is a TypeScript CLI and GitHub Action that screenshots an app's pages at several screen sizes, compares them with approved baselines, and reports what changed visually on the pull request, so a reviewer can approve or reject it. It is an MVP for a demo, a brown bag talk and a resume, not a production product. The design source of truth is the Notion "ShiftLens" space (Proposal, PRD, TDD, ADRs, Risk Register, Roadmap).

Pipeline: config loader -> capturer + stabiliser -> comparer -> baseline store -> reporters (terminal, JSON, static HTML, Markdown) -> approver.

The hard problem is not the diff. It is making screenshots of an unchanged page identical every time (false diffs). Phase 1 proves that before anything else is built.

## Folder structure (planned)

```
packages/
  core/     @shiftlens/core    library: config, capture, compare, baselines, reporters
  cli/      shiftlens          thin CLI on top of core (workspace:*)
  action/   @shiftlens/action  GitHub Action: run CLI, upload report, upsert PR comment
apps/
  demo-app/                    React + Vite app with switchable planted regressions
fixtures/                      small PNG pairs with known differences
docs/
  BUILD-PLAN.md                the build plan and progress tracker
  poc-results.md               Phase 1 false-diff measurements
```

Runtime folders (git-ignored except baselines): `.shiftlens/baselines/` (committed), `.shiftlens/current/`, `.shiftlens/diff/`, `report/`.

So far: root tooling, `.githooks/`, `docs/BUILD-PLAN.md`, and skeleton `packages/core` and `packages/cli`. The rest is created by the build plan.

## Branching

- `main` is the stable branch. Never commit feature work straight to it.
- Every step gets its own short-lived branch off `main`: `feat/...`, `fix/...`, `docs/...`, `chore/...`, `test/...`.
- Merge back to `main` through a PR once CI is green, then delete the branch.

## Conventional commits

Format: `type(scope): description`. Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore` (also `build`, `ci`, `perf`, `revert`, `style`). Scopes: `core`, `cli`, `action`, `demo`, `repo`, and `deps` for dependency changes. Example: `feat(core): mask ignore regions before capture`.

The commit-msg hook in `.githooks/` enforces this (enabled by `pnpm install`). If it rejects a message, fix the message; never bypass it with `--no-verify`.

## Build plan (read this first, every prompt)

The step-by-step plan and our progress live in `docs/BUILD-PLAN.md`.

- At the start of every prompt, read `docs/BUILD-PLAN.md` and check it against the repo (`git log`, `git status`, the code).
- Begin your reply with one short line: the current phase, the last finished step, and the next step. Skip it only for trivial questions that have nothing to do with the build.
- If the user's request is not the next step, do what they asked, then say how it fits the plan (or that it is off-plan).
- When a step is finished and its "Done when" check passes, tick it in the plan and update "Where we are" in the same commit.
- If the plan and reality disagree (a ticked step that is broken, or work done that is not in the plan), tell the user and fix the plan.
- Steps marked 🔒 are core logic and 📦 need a new dependency.

## Rules for Claude

- Explain your approach before writing any core logic.
- 🔒 Never write the stabiliser, the comparer, the baseline store or the approver unless I ask.
- 📦 Ask before adding any new dependency, and pin exact versions.
- Commit finished, verified work directly; keep changes small and focused, no drive-by refactors.
- Keep company code, company names and screenshots of company apps out of this repo. It is public.

## Engineering rules (always apply)

Detailed rules live in `.claude/rules/`. Read and follow them on every task:

@.claude/rules/architecture.md
@.claude/rules/coding-standards.md
@.claude/rules/security.md
@.claude/rules/performance.md
@.claude/rules/testing-and-quality.md

`.claude/rules/frontend-components.md` loads automatically for UI files (reusable compound components, accessibility).

Non-negotiables: security first (all external input is untrusted), reusable by default, performance-aware, feature-first folders, tests with every change. If a request conflicts with these rules, say so before proceeding.
