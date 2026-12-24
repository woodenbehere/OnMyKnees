---
title: Opening the prayers, and picking up where you left off
summary: Opening the sheet, redrawing in place, and jumping back to your place.
shots: 390-light-4-prayers-resumed
---
See [[swipe-and-resume]], which has a live example of the spacer arithmetic.

@@ ^
The file's title.

@@ redrawKeepingPlace
**`redrawKeepingPlace()`**: if the sheet is open, rebuild it and put the scroll back where it was. Used when something changes underneath (a resolution chosen, the Bible switched, a day unmarked).

@@ openPrayers
**`openPrayers(k)`**: open the sheet for day `k`: remember the day, show it, draw it, scroll to the top, then [[resumePlace]].

@@ resumePlace
**`resumePlace()`**: if the day isn't counted and something's been said, jump back:

- **1 to 7 said**: to the icon row; **all 8**: to the finish box.
- Wait one frame, so the sheet is laid out before measuring.
- Work out the scroll that puts the target 4 px under the sticky header.

@@ resumePlace / const padB =
- Grow the empty spacer at the bottom until the sheet can scroll that far. The content's real end is measured at the spacer's top (plus the sheet's bottom padding), because `scrollHeight` never drops below the sheet's own height and would say nothing on a short page. It's worked out three times, in case the first change moves anything.
- Jump there at once, with no smooth scroll.

@@ "$('prayClose').onclick = () => hide('prayOverlay');"
× closes the sheet. Nothing needs saving: progress was saved on every step.
