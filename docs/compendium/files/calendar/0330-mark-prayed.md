---
title: Marking a morning prayed
summary: For mornings prayed without the app.
---
See [[streaks-and-calendar]].

@@ ^
The file's title, and **`markK`**: the day being marked.

@@ openMark
**`openMark(k)`**: fills the small pop-up ("Mark today prayed" or "Mark a morning prayed", the date, and "Use this when you prayed without the app.") and shows it.

@@ "$('markCancel').onclick = () => hide('markOverlay');"
**Cancel** closes it.

@@ "$('markGo').onclick = () => {"
**Mark prayed**: [[addDay]] with `src: 'mark'` (a past day is stamped at noon), and a toast: "Today is marked prayed. God bless you both." or "Marked prayed for Dec 21".
