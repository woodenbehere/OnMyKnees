---
title: The month calendar
summary: Drawing one month, and stepping between months.
---
See [[streaks-and-calendar]].

@@ ^
The file's title.

@@ calMonth
**`calMonth`**: the month showing, `{ y, m }` (`m` from 0). `null` means "this month", worked out when drawing; restoring a backup, clearing history and a new day set it back to `null`.

@@ drawCal
**`drawCal()`** builds the month:

- How many days it has (`new Date(y, m + 1, 0)` is the last day of month `m`) and which weekday the 1st falls on, for the blank cells before it.
- The limits: back to the earlier of the month of your first prayer and twelve months ago, forward to this month. Months are counted as `year × 12 + month` so one number compares.

@@ drawCal / for (let d = 1; d <= days; d++) {
Each day is a button carrying its key: `p1` if prayed, `today`, `future` (disabled), and the small star if it has a reflection. Its label for screen readers says the full date, whether prayed, and whether it has a reflection. Prayed days are counted for the line under the grid.

@@ drawCal / $('calCard').innerHTML =
The header (‹ month ›, each arrow disabled at its limit), the grid, and the legend with the month's count. The arrows step `calMonth` one month and redraw, using the `year × 12 + month` number to cross year ends.

@@ "$('calCard').addEventListener('click', e => {"
One listener on the card: a tapped day (not a future one) opens its pop-up, [[openCalDay]].
