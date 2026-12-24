---
title: Colours, layout and the basics
summary: The colour variables for light and dark, the page’s columns, the header, cards and shared pieces.
---
The foundation of the look. See [[styles-and-themes]].

@@ ^
**The light colours**, as variables on `:root`: the page, paper, ink and muted text, lines, morning blue (`--deep`), dawn copper (`--dawn` and its deep, light and soft shades), the glow behind said icons, the "bud" colours for things not yet done, gold (and gold for text, ink on gold, soft gold), the card shadow, the gentle note's colours, the dawn's sky and hills, and the three type families.

@@ "@media (prefers-color-scheme: dark) {"
**The dark colours**, twice with the same values: once for a phone in dark mode (unless you chose Light), once for `data-theme='dark'` (you chose Dark). Lighter blue and copper so they read on night blue; a deeper sky and darker hills for the dawn.

@@ "body {"
**The page**: body type at 17 px; one column at most 560 px wide, with side margins that respect a phone's rounded corners or notch (`env(safe-area-inset-left)`); cards spaced 20 px apart.

@@ "@media (min-width: 640px) {"
**From 640 px wide** (unfolded, a tablet): up to 1040 px, wider margins, and the cards in two equal columns, top-aligned.

@@ "button {"
Buttons use the page's type; a keyboard focus ring in morning blue for anyone navigating without touch.

@@ "header {"
**The header**: the eyebrow ("A Morning Prayer for My Marriage" in small spaced capitals, copper), the title in Cormorant Garamond (30 to 42 px, growing with the screen), and the round buttons on the right: Install (filled blue), 🔒 and the theme.

@@ ".card {"
**Cards**: paper on parchment, rounded, with a soft shadow; their headings; small uppercase labels ("TODAY · THURSDAY, DECEMBER 24").

@@ ".intent-text {"
Shared pieces: `.intent-text` (nothing uses it; left from another app), the row that puts a label and links on one line, small grey `meta` text, text boxes, and link-style buttons.
