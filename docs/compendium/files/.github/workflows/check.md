---
title: The GitHub check
summary: What runs on every push.
---
@@ ^
On every push to `main` (or by hand): install Node 22 and the tools, then, in order, fail on the first problem:

1. `index.html` matches `src/` (no hand edits).
2. The compendium is up to date, and no explanation is older than its code.
3. Lint.
4. The smoke test at three widths, light and dark.
5. Every live example runs.

The smoke test's screenshots are kept for 14 days, even when a step fails, to see what went wrong.
