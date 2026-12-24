---
title: The prayer sheet
summary: Building the sheet, the words for each step, the icon row and next-prayer box, and setStep().
shots: 390-light-2-prayers-start, 390-light-3-prayers-today-i-will
---
See [[the-morning-prayer]], which has a live example of the icon row at each count.

@@ ^
The file's title.

@@ prayCtx
**`prayCtx`**: the open sheet's day, `{ k }`. Today unless the sheet was opened from the calendar.

@@ applyBible
**`applyBible()`**: marks the chosen Bible's button in the header as pressed (`aria-pressed`), which the stylesheet shows as filled.

@@ lines
**`lines(arr)`**: a prayer's `[who, text]` lines as paragraphs: `rub` lines as small grey rubrics, the rest as prayer lines. Escaped on the way.

@@ stepBody
**`stepBody(i)`** returns `{ sub, body }` for step `i`: the small line under the title, and the paragraphs.

- **Sign of the Cross**: "On your knees".
- **Scripture**: the theme and reference as the sub-line; then the reference with the Bible's name, the verse, and "Read it slowly, and let one phrase stay with you today."
- **Prayer for My Marriage**: "Help me to say and do the right things".
- **Today I Will…**: the rubric; then your resolution with **Choose another**, or the eight chips and "Or write your own on the main page."
- **Our Father, Hail Mary, Glory Be**: just the prayer.
- **Closing** (anything else): "Holy Family · Sign of the Cross".

[[prayers-and-scripture]] runs it for all eight in a live example.

@@ drawPrayers
**`drawPrayers()`** builds the sheet's body from nothing: a line saying which morning ("This morning" and the date, or the date and "Praying for a past morning"), an empty icon row and next-prayer box, the finish box, and the empty spacer that [[resumePlace]] can grow. Then it fills the row and box ([[drawSteps]]) and wires the finish box ([[bindDone]]).

@@ drawSteps
**`drawSteps(pop)`**, after every step. `c` is how many are said.

- **The row**: eight buttons with their icons. Each is `on gold` when all are said, `on` when said, `cur` for the next one, and `pop` for the one just said (it grows in). The label says "Our Father, said" once said.
- **All said**: the box turns gold: "All prayers said", "Swipe → to go back", and either "Thanks be to God." (counted) or "Tap “Amen” below to count this morning."

@@ drawSteps / const st = PR_STEPS[c],
- **Otherwise**: the step's title, "· 5 of 8", the swipe hint ("Swipe ←" on the first step, "Swipe ← →" after), the sub-line, the words, and **‹ Back** (disabled on step 1) and **Amen ›** (**Amen ✓** on the last). On step 4 with a resolution, **Choose another** clears it and redraws in place.

@@ setStep
**`setStep(n, viaSwipe)`**: every move goes through here. Keep `n` between 0 and 8; do nothing if it's unchanged; save it ([[stepState]]); redraw, popping the newly said icon if moving forward.

Then keep the icons in view: if the row is above the top of the sheet (hidden under the header) or below its middle, scroll smoothly so it sits 4 px under the header. When the eighth is said and the morning isn't counted, scroll the finish button into view a moment later.

`viaSwipe` is passed by swipes and the controller but isn't used.
