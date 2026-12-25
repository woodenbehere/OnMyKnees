---
title: The today card and the dawn
summary: Small shared drawings, the dawn scene, and the today card with its buttons.
shots: 390-light-1-home, 390-light-9-home-sample-history
---
The first card on the home screen. See [[the-today-card]], which has a live example of the dawn.

@@ ^
**`STAR_PTS`**: the ten points of a five-pointed star, written out once. The calendar marks days with a reflection with it, and the medals use it for small stars.

@@ starSvg
**`starSvg(cls)`**: that star as a small SVG, with a class for placing it.

@@ checkSvg
**`checkSvg()`**: a gold circle with a check mark. The today card's "Prayed this morning" and the recent-resolutions list use it.

@@ sunToRise
**`sunToRise`**: the day whose sunrise should be *seen*. [[addDay]] sets it when today is counted; [[riseSun]] clears it once the sun has risen on screen.

@@ dawnSvg
**`dawnSvg(risen)`**: the dawn scene, 320 × 170:

1. Fourteen rays fanned over the top half of a circle around the sun (angles from −180° to 0°), between radius 36 and 54.
2. Eight stars at fixed places, fully transparent once risen, with a 1.2 s fade.
3. The sky: a three-stop gradient from the `--sky1`, `--sky2`, `--sky3` variables, so it follows light and dark mode.
4. The sun: a radial glow, the rays (hidden until risen), the disc. Before you pray the whole group is moved down 38 units, half behind the hills.
5. Two hills and the cross, filled with `--hill2` and `--hill`.

The label read by screen readers says which it is: "The sun waits at the horizon behind the cross" or "The sun has risen behind the cross".

@@ drawToday
**`drawToday()`** fills the today card: the date, today's theme and Scripture reference, the dawn (risen if today is prayed, unless its sunrise is still waiting to be seen: then it's drawn with the sun at the horizon), a caption, the status line ("Prayed this morning at …", "Marked prayed today", or "Not yet prayed today"), and the buttons.

Then it wires them, because the card was just rebuilt:

- **Pray this morning's prayers** → [[openPrayers]] for today.
- **Mark today prayed** → [[openMark]]; **Unmark today** → a confirm, then [[unmarkDay]].
- **Write a reflection** / **View today's reflection** → [[openRefl]]; **See today** → [[openCalDay]].

Last, [[riseSun]], in case a sunrise is waiting.

@@ riseSun
**`riseSun()`** makes the sunrise visible. A new element can't animate from a position it never had, so a morning just counted is first drawn with the sun still waiting; two frames later (once the browser has drawn it), this sets the risen state on the same picture: the sun's offset to 0, the rays shown, the stars faded, the label changed. The CSS transitions then play: 1.4 s for the sun, 1.2 s for the rays and stars.

It only does this when the home screen is really in view. If the prayer sheet, a medal or any pop-up is open, or the PIN screen is up, it waits: [[hide]] and Escape call it again as each pop-up closes. So you finish the prayers, close the sheet (or the medal), and watch the sun come up.
