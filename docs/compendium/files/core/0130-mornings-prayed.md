---
title: Mornings prayed, streaks and resolutions
summary: Adding and removing a morning, the streaks, and the day’s resolution.
---
The verbs of the history: count a morning, take it back, set a resolution.

@@ ^
The file's title.

@@ prayedKeys
**`prayedKeys()`**: every day prayed, as keys, in order (text keys sort as dates).

@@ streaks
**`streaks()`** returns `{ cur, longest }`.

- **Longest**: walk the days in order; a day exactly one after the last adds to the run, anything else starts a new one.
- **Current**: start from today if it's prayed, else yesterday, and count back while each day is prayed. Starting from yesterday keeps the streak alive until you've had the chance to pray today.

[[days-and-dates]] has a live example.

@@ isEarly
**`isEarly(k, d)`**: was day `k` counted *on that day* before 7 AM? A past day marked later is stamped at noon with `noon: true`, so it never counts. Used for the *Before 7 AM* number and the *Before Sunrise* achievement.

@@ addDay
**`addDay(k, o)`**: counts day `k`. Today is stamped with the time now; a past day with noon of that day and `noon: true`. `o.src` is `'app'` (finished in the prayer sheet) or `'mark'`, and `o.bible` the Bible showing. Counting today also sets [[sunToRise]], so the today card shows the sun rising rather than already up. Then save, redraw the home screen, and check achievements, announcing any new ones.

@@ unmarkDay
**`unmarkDay(k)`**: takes a day back: delete it, reset its progress through the prayers so no gold is left ([[clearSteps]]), save, redraw, and check achievements (a medal it earned may go). If the prayer sheet is open, redraw it in place.

@@ resolGet
**`resolGet(k)`**: day `k`'s resolution text, or `''`.

@@ setResol
**`setResol(k, text)`**: sets day `k`'s resolution, or removes it if the text is empty. A changed resolution keeps the time it was first chosen (`at`), so editing one doesn't move it in the *30 Resolutions* count. Then save, redraw, check achievements, and redraw the prayer sheet in place if it's open (step 4 shows the resolution).
