---
title: Drawing and showing the medals
summary: Small drawing helpers, the 13 medal pictures, the Achievements card, and the pop-up.
shots: 390-light-6-achievement
---
See [[achievements]], which draws every medal in a live example.

@@ ^
The file's title.

@@ txt
**`txt(t, y, fs, x)`**: a number or word on a medal, centred, in the medal's text style.

@@ starP
**`starP(x, y, s, cls)`**: the five-pointed star ([[STAR_PTS]]) at a place and size.

@@ mFlame
**`mFlame`**: a flame, for the streak medals.

@@ mCross
**`mCross`**: a cross made of two rounded rectangles.

@@ mRays
**`mRays(cx, cy, r1, r2, n)`**: `n` rays fanned over the top half of a circle, as one SVG path: the sunrise on *First Morning*.

@@ MEDAL_ICON
**`MEDAL_ICON`**: one drawing per kind, each a function of the achievement (so it can draw `b.label`, the number):

| Kind | Drawing |
|---|---|
| `sunrise` | A half sun, rays, the horizon, and a small cross |
| `flame` | A flame and the streak's number (smaller type for 3-digit numbers) |
| `rings` | Two linked rings and the total |
| `week` | Seven dots, Sunday's in blue, and a 7 |
| `month` | A calendar page with 31 |
| `clock` | A clock at about 7 with a star |
| `cross` | A cross and 4, for four Sundays |
| `check` | A check mark, with 30 for the second |
| `quill` | A quill and a star |
| `stars` | A star and 10 |
| `book` | An open book with a copper and a blue cross: two Bibles |
| `family` | Three figures and a star |
| `lily` | A lily: St. Joseph's flower |

@@ medalSvg
**`medalSvg(b, on)`**: the whole medal: the gold disc, a ring, the drawing, and, if locked, the class `locked` (which repaints everything in soft grey) and a small padlock in the lower right.

@@ drawBadges
**`drawBadges()`**: the Achievements card: "5 of 23 earned", then a button per medal with its name and either "Earned Dec 24" (with the year if it wasn't this year) or the hint. Each button's label for screen readers says it all in one line.

@@ "$('badges').addEventListener('click', e => {"
Tapping a medal shows it large, not as fresh: no celebration.

@@ badgeQueue
**`badgeQueue`**: the medals waiting to be shown.

@@ showBadges
**`showBadges(list, fresh)`**: queue them and show the first.

@@ nextBadge
**`nextBadge()`** shows the next medal in the pop-up, or closes it when the queue is empty: "Achievement unlocked" (fresh), "Achievement" (earned) or "Not yet earned"; the medal large; its name; the hint and when it was earned; and **Thanks be to God** (fresh) or **Close**. A fresh one sets off [[celebrate]].

@@ "$('badgeOk').onclick = () => nextBadge();"
The button moves on to the next medal, so earning two at once shows them one after the other.
