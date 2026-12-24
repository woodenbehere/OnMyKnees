---
title: The Bible switch and text size
summary: DR | WEB and a | A in the prayer sheet’s header.
---
@@ ^
The file's title, and **`FS_STEPS`**: the six text sizes, 85% to 175%, with 100% second.

@@ fsIdx
**`fsIdx`**: which size, 100% unless one was chosen.

@@ "try {"
Read the saved size, if it's a valid one.

@@ applyFs
**`applyFs()`**: set `--ps` on the sheet's body (the prayer styles multiply their sizes by it), and disable **a** at the smallest and **A** at the largest.

@@ stepFs
**`stepFs(d)`**: one size smaller or larger, saved.

@@ "$('bibleBtn').addEventListener('click', e => {"
**DR | WEB**: if the other Bible is tapped, switch, save the choice, mark the button, redraw the sheet in place (step 2's verse changes), and say which: "Verses from the World English Bible". The choice also changes the today card's reference the next time it's drawn.

@@ "applyBible();"
Mark the saved Bible's button as the page starts.

@@ "$('fsDown').onclick = () => stepFs(-1);"
Wire **a** and **A**, and apply the saved size.
