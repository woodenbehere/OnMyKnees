---
title: Today I will…
summary: The resolution card, and the suggestion chips wherever they appear.
---
See [[the-today-card]].

@@ ^
The file's title.

@@ editing
**`editing`**: whether the card is showing the text box (after **Write my own** or **Edit**).

@@ chipsHtml
**`chipsHtml(k)`**: the eight suggestion chips for day `k`, each a button carrying its text in `data-r`; the wrapper carries the day in `data-rk`. The chip matching the current resolution gets `sel`.

@@ drawResol
**`drawResol()`** draws the card in one of two ways.

**Editing**: a label, a text box holding today's resolution, "Shown in this morning's prayers", **Cancel** and **Save**. Save trims the text and calls [[setResol]]; an empty box clears the resolution ("Resolution cleared").

**Not editing**: the resolution in italics, or "Choose one small thing to do for her today." with the chips. Then **Choose another** (only with a resolution: deletes it so the chips come back) and **Write my own** / **Edit**.

**Choose another** deletes the resolution and redraws directly rather than through [[setResol]], so it doesn't redraw the prayer sheet; that's fine, because the sheet can't be open behind the home screen's card at that moment.

@@ "document.addEventListener('click', e => {"
One listener for **every** chip on the page: on this card and inside the prayer sheet at step 4. It finds the tapped chip, reads the day from its wrapper (so a chip in a past day's prayers sets that day's resolution), and calls [[setResol]]: "Resolution set. God give you grace for it."
