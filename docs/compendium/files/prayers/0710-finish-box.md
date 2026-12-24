---
title: The finish box
summary: Counting the morning, or unmarking it.
shots: 390-light-5-prayers-all-said
---
See [[the-morning-prayer]].

@@ ^
**`doneBox()`**: the box under the prayers, in one of three forms:

- **Counted**: "This morning's prayers are complete" (or "are counted" for a past day), "6 mornings in a row." if today and the streak is over 1, "Thanks be to God.", and an **Unmark this day** link.
- **A future day**: "Not yet: This day hasn't come yet." (the calendar doesn't let you open one, so this is a safeguard).
- **Not counted**: "Finish this morning's prayers" (or "this day's"), and **Amen. Prayers finished**.

@@ bindDone
**`bindDone()`** wires whichever is there.

**Amen. Prayers finished**: [[addDay]] with `src: 'app'` and the Bible showing, then the count to 8 (all gold), redraw the row and the box, and "Prayers finished. Thanks be to God." The home screen behind is redrawn by [[addDay]], and a new medal pops up over the sheet.

**Unmark this day**: a confirm, then [[unmarkDay]] (which redraws the sheet in place) and "Day unmarked".
