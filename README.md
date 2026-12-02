# ShiftLens

![Node](https://img.shields.io/badge/node-%3E%3D24-339933?logo=nodedotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Conventional Commits](https://img.shields.io/badge/commits-conventional-FE5196?logo=conventionalcommits&logoColor=white)

**See what your change did to every page, before you merge.**

ShiftLens takes screenshots of your app's pages at desktop, tablet and mobile sizes, compares them with approved baselines, and shows exactly what changed on the pull request. A reviewer then approves the change or sends it back.

> **Status:** repository setup only. No feature code yet. This is an MVP being built in the open.

## Why

A developer changes a shared button, a CSS class or a layout component. The page they were working on looks right, but another page now has broken spacing, a mobile layout overflows, or a modal is misaligned. Nobody opens every page at every screen size on every PR, so these bugs are found late, by QA or a user.

## How it will work

```
shiftlens.config.json -> capture (stable Chromium) -> compare with baselines -> report -> approve
```

1. List your pages and screen sizes in `shiftlens.config.json`.
2. `shiftlens capture --baseline` saves approved screenshots under `.shiftlens/baselines/`.
3. `shiftlens compare` captures the current app and diffs it against the baselines.
4. A static HTML report shows before, after, a highlighted diff and a slider.
5. `shiftlens approve` makes intended changes the new baseline.
6. A GitHub Action runs this on every PR and keeps one comment up to date:

> 🔍 2 pages changed visually: `/checkout` (mobile, 3.1% of pixels) and `/profile` (desktop, 0.4%). Open the report to approve or reject.

The hard part is not the diff. It is making an unchanged page produce the identical screenshot every time: animations off, fonts and network settled, a pinned browser inside Docker. Zero false differences is the first goal.

## MVP scope

- One web app, pages listed in a config file
- Chromium only, three viewport sizes, captured in a pinned Playwright Docker image
- Ignore regions for dynamic content (clocks, avatars)
- Baselines stored as files in the repo
- CLI, static HTML report, JSON output, GitHub Action with a PR comment

Not in the MVP: a hosted dashboard, accounts, a database, other browsers, choosing pages automatically from the code change, AI.

## Requirements (planned)

- Node.js 24
- pnpm 12
- Docker (for identical rendering locally and in CI)

## Getting started (contributors)

```bash
nvm use            # Node 24, from .nvmrc
pnpm install       # also turns on the commit-message hook in .githooks/
pnpm lint          # ESLint
pnpm format:check  # Prettier
pnpm typecheck     # tsc in every package
pnpm build
pnpm test
```

## Repository layout (planned)

| Path                 | What it is                                          |
| -------------------- | --------------------------------------------------- |
| `packages/core`      | `@shiftlens/core`: config, capture, compare, report |
| `packages/cli`       | `shiftlens`: the command line tool                  |
| `packages/action`    | `@shiftlens/action`: the GitHub Action              |
| `apps/demo-app`      | React demo app with regressions to switch on        |
| `docs/BUILD-PLAN.md` | Step-by-step build plan and progress                |

## Contributing workflow

`main` is always stable. Work happens on short-lived `feat/*` branches merged by pull request. Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (`type(scope): description`, scopes `core`, `cli`, `action`, `demo`, `repo`, `deps`), checked by the commit-msg hook in `.githooks/`.

## Licence

[MIT](LICENSE)
