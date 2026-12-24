---
title: The calendar
summary: The month grid, its days and legend.
---
See [[streaks-and-calendar]].

@@ ^
**The header**: the month's name between round ‹ › buttons, faded when disabled.

@@ ".cal-grid {"
**The grid**: seven columns; the weekday letters; and the days, square buttons with rounded corners.

@@ ".cal-d.p1 {"
The day states from the app these styles came from: pale copper for prayed (`p1`), solid copper for `p2` (unused here), a blue ring for today. [[src/css/0130-calendar-marks.css]], later in the order, overrides prayed and today with this app's colours. Future days are faded; the reflection star sits in the top right corner.

@@ ".cal-legend {"
**The legend** under the grid, and dark-mode text colours for prayed days.
