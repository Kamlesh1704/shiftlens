---
description: Check the current changes against the project rules (structure, reusability, security, performance, tests)
---

Review the current uncommitted changes (`git diff` and `git diff --staged`) against every file in
`.claude/rules/`. Do not edit anything. Report as a checklist with file:line references:

1. **Structure**: files in the right feature folder, naming, size limits, no cycles, public API only.
2. **Reusability**: duplicated logic, components that should be compound/headless, hardcoded values.
3. **UI states** (UI changes only): every data-driven or async component handles loading, empty, error (with a way out), partial and success, modelled as a discriminated union, with a test per state.
4. **Security**: walk the checklist at the end of `.claude/rules/security.md`. Delegate to the `security-reviewer` agent if the change touches input, files, network, HTML output, auth, or dependencies.
5. **Performance**: accidental O(n^2), a browser launched per page, images decoded twice, sync I/O, unnecessary re-renders or bundle weight.
6. **Quality**: strict typing (no `any`/casts), error handling, tests present and meaningful.
7. **Process**: conventional-commit-ready scope, change is small and focused, no new unapproved dependency.

End with a short verdict (ready / needs changes) and the top fixes in priority order.
