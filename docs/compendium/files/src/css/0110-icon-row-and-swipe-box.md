---
title: The icon row and the next-prayer box
summary: The eight icons in their states, the pop, the box, and the sheet’s fixed height.
shots: 390-light-3-prayers-today-i-will, 390-light-5-prayers-all-said
---
See [[the-morning-prayer]].

@@ ^
**`.pr-row`**: eight icons spread across the full width. Each **`.pr-ic`** is a round button, up to 44 px, drawing its SVG on a 52-unit grid.

@@ ".pr-ic .hp-i {"
**Not yet said**: transparent, outlined in the bud colour. **Current** (`cur`): a soft blue disc behind, outlined in morning blue.

@@ ".pr-ic.on .hp-o {"
**Said** (`on`): filled dawn copper, inner shapes lighter copper, with a soft gold glow. **All said** (`gold`): gold, with light copper outlines.

@@ ".pr-ic.pop svg {"
**The pop**: a newly said icon grows from 70% to full size in 0.45 s, overshooting a little.

@@ ".next-prayer {"
**The next-prayer box**: soft blue (soft gold when all are said), rounded. `touch-action: pan-y` lets the browser scroll it up and down but leaves sideways drags to the app. Its label is small spaced capitals with "· 3 of 8" and the swipe hint on the right; then the sub-line and the words.

@@ ".np-nav {"
**‹ Back** and **Amen ›**: pills at either end, Amen filled morning blue; Back faded when disabled.

@@ "#prayOverlay > .sheet {"
The prayer sheet is a fixed **92%** of the screen tall (not just at most), so the jump back to your place measures against a height that can't change. See [[resumePlace]].
