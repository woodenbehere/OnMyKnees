---
title: Swiping and the arrow keys
summary: Telling a swipe from a scroll, moving the box with your finger, and ← / → on a keyboard.
---
See [[swipe-and-resume]], which has a live example of the swipe rule.

@@ ^
The file's title, and **`swipe`**: the drag in progress, or `null`.

@@ "$('prayBody').addEventListener("
**touchstart**: if one finger lands on the next-prayer box, remember where. `passive: true` tells the browser this listener never stops scrolling, so scrolling stays smooth.

@@ "'touchmove',"
**touchmove**: once the finger has moved more than 8 px, decide once whether it's sideways (more across than down). Only then does the box follow: half the finger's distance, fading to at most half transparent, with no transition so it tracks the finger exactly.

@@ endSwipe
**`endSwipe()`**: let go. The box springs back over 0.2 s. A sideways drag of 50 px or more is a step: left forward, right back. On a counted day, a right swipe explains "Unmark the day to change its prayers" and a left one does nothing.

@@ "$('prayBody').addEventListener('touchend', endSwipe);"
Lifting the finger ends the swipe.

@@ "$('prayBody').addEventListener('touchcancel', () => {"
If the system takes the touch away (a call, a gesture), put the box back without stepping.

@@ "document.addEventListener('keydown', e => {"
**← and →** step back and forward while the prayer sheet is open, unless the confirm box is open, you're typing in a box, or the day is counted. `preventDefault` stops the page from scrolling sideways too.
