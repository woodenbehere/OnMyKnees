---
title: render()
summary: Redraws the whole home screen from state.
---
See [[drawing-the-screen]].

@@ ^
**`render()`** calls the eight drawing functions in the order they appear: the backup reminder ([[drawBackupNote]]), the today card, "Today I will…", the gentle note, the numbers, the calendar, recent resolutions, achievements.

It's in `core/` but numbered 0650, after the files whose functions it calls. That isn't strictly needed (functions are hoisted), but nothing calls `render()` until start-up, and keeping it after them makes the order easy to follow.
