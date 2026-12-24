---
title: The dawn and the today card
summary: The dawn scene, the today card’s theme and status, and narrow-phone header.
shots: 390-light-1-home
---
See [[the-today-card]].

@@ ^
**The dawn**: a rounded box that hides anything outside it, the picture full width but at most 40% of the screen tall.

@@ ".dawn .sun {"
The sun's position has a 1.4 s transition, meant to let it rise. It never plays: [[drawToday]] replaces the picture with a new one, drawn already risen, so there's no old position to move from (see the [review list](#/issues)). The rays fade in, then **breathe** between 85% and 55% opacity every 6 seconds once risen.

@@ ".dawn-cap {"
The caption under the dawn, and the theme line (30 px Cormorant Garamond, morning blue).

@@ ".today-status {"
The status line: gold with a check once prayed.

@@ ".medal text,"
Numbers on medals, the calendar and the stats use lining figures (all the same height), since Garamond's default figures dip below the line.

@@ "@media (max-width: 380px) {"
Under 380 px the header wraps and the title shrinks to 30 px on one line.
