---
title: One day from the calendar
summary: A day’s pop-up: its record, resolution and reflection, and three actions.
shots: 390-light-7-calendar-day
---
See [[streaks-and-calendar]].

@@ ^
The file's title, and **`calDayK`**: the day showing.

@@ openCalDay
**`openCalDay(k)`**: remember the day, fill the pop-up, show it.

@@ drawCalDay
**`drawCalDay()`** fills the pop-up for `calDayK`:

- **Title**: "Today, Dec 24" or "Monday, December 21".
- **Line under it**: "Prayed here" or "Marked prayed", with the time unless it was stamped at noon after the fact, or "Not yet prayed today." / "Not marked as prayed.", then the day's passage theme.
- **Resolution** and **reflection**, each shown only if the day has one.
- **Buttons**: **Add reflection** or **View or edit reflection**; the last button reads **Mark today prayed**, **I prayed this day**, **Unmark today** or **Unmark this day**, and is coloured as a warning (`rose`) when it unmarks.

@@ "$('calDayClose').onclick = () => hide('calDayOverlay');"
× closes it.

@@ "$('calDayReflBtn').onclick = () => {"
The reflection button closes this pop-up and opens the notepad with `back: 'calDayOverlay'`, so closing the notepad brings you back here ([[reflBack]]).

@@ "$('calDayPray').onclick = () => {"
**Open this day's prayers**: the prayer sheet for this day ([[openPrayers]]).

@@ "$('calDayAdd').onclick = () => {"
The last button. If the day is prayed: a confirm ("… will show as not prayed, and that morning's prayers go back to the start: no gold"), then [[unmarkDay]], a toast, and the pop-up again, redrawn. **Keep it** also brings the pop-up back (the confirm's cancel callback). If not prayed: [[openMark]].
