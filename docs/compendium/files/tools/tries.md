---
title: Live examples
summary: Finds the app code each live example needs, and builds it.
---
@@ ^
How a ```try block is written (id, title, kind, show, pull, cut, inputs, ideas, then the code).

@@ "function freeNames(node) {"
**`freeNames`** finds the names a piece of code uses but doesn't define; **`targetsOf`** the names a statement changes.

@@ "export function indexGame(GAME, acorn) {"
**`indexGame`**: every top-level statement of the app, by the names it defines.

@@ "export function buildTry(idx, src, acorn) {"
**`buildTry`**: the code for one example: the `show` functions in the editor, and quietly, everything they and the example need, in the app's own order, leaving out the `cut` names and anything that touches the page.
