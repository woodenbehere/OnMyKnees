---
title: Today’s progress, and taps
summary: How far you are in a day’s prayers, saved on every step; taps on icons and the Back and Amen buttons.
---
See [[swipe-and-resume]].

@@ ^
The file's title, and **`stepProgress`**: the progress, `{ day, d }`, where `day` is the date it belongs to (as `toDateString()`, "Thu Dec 24 2026") and `d` maps day keys to counts. (Until v13 it was called `secState`, from when the prayers were sections.)

@@ "try {"
Load the saved progress.

@@ stepMap
**`stepMap()`**: the map of counts, but only if it belongs to today; otherwise start a new, empty one. This is what makes each morning begin at the Sign of the Cross, and keeps a half-prayed day from coming back tomorrow.

@@ stepCount
**`stepCount(k)`**: how many steps of day `k` are said, 0 to 8. A counted day is always 8.

@@ saveSteps
**`saveSteps()`**: write the progress to storage. The one place that does, used by the next two and by clearing history ([[clearAll]]).

@@ stepState
**`stepState(k, n)`**: set day `k`'s count and save it at once, so the place survives closing the app.

@@ clearSteps
**`clearSteps(k)`**: forget day `k`'s progress (used when unmarking a day), and redraw the row if that day's sheet is open.

@@ "$('prayBody').addEventListener('click', e => {"
One listener for taps in the sheet's body:

- **An icon** (not on a counted day): said up to and including it, or, if it's the last one said, take it back. On a counted day: "Unmark the day to change its prayers".
- **‹ Back / Amen ›** (`data-step` of −1 or 1): move by that much. Back on a counted day gives the same message; Amen there would do nothing anyway (it's already 8).
