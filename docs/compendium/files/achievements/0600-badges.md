---
title: The achievements
summary: The 23 achievements, when each was earned, and keeping state.badges in step.
---
See [[achievements]], which has the full list and two live examples.

@@ ^
The file's title.

@@ B
**`B(id, name, hint, icon, label)`**: a short way to write one achievement: its id, its name, the hint shown while locked, which drawing in [[MEDAL_ICON]] it uses, and an optional number drawn on the medal.

@@ BADGES
**`BADGES`**: the 23, in the order the card shows them: the first morning, seven streaks (3 to 365), four totals (10 to 365), a full week, a full month, before 7 AM, four Sundays, two for resolutions, two for reflections, both Bibles, and the two feasts.

@@ holyFamilyK
**`holyFamilyK(y)`**: the Feast of the Holy Family in year `y`: the Sunday between December 26 and 31, or December 30 when there isn't one (Christmas on a Sunday).

@@ earnedDates
**`earnedDates()`** reads the whole history and returns, for each achievement earned, *when* it was first earned. A few helpers first: `at(k)` is day `k`'s time; `firstAt(list)` is the latest time among a list of days if they're all prayed, else nothing (a full week is earned when its *last* day is prayed); `earliest(id, v)` keeps the earliest date found for an achievement.

- **First Morning**: the first day's time.
- **Streaks**: walk the days counting the run; the day the run first reaches 3, 7, 14, 30, 40, 100 or 365.
- **Totals**: the 10th, 50th, 100th, 365th day.

@@ earnedDates / const months = {};
One pass over the days for the calendar-shaped achievements:

- **A Full Week**: every Sunday prayed, check it and the next six days.
- Group days by month, for **A Full Month**.
- **Before Sunrise**: any day [[isEarly]].
- **The Holy Family**: the day is that year's [[holyFamilyK]].
- **Husband of Mary**: March 19, or March 20 when the 19th is a Sunday.

@@ earnedDates / for (const m in months) {
**A Full Month**: a month with as many days prayed as it has days (`new Date(y, mo, 0)` is that month's last day); earned when its latest morning was prayed.

**Four Sundays**: the Sundays prayed, counting runs where each is exactly seven days after the last.

@@ earnedDates / const dr = keys
**Both Bibles**: the earliest morning finished *in the app* with each Bible; earned at the later of the two.

**Resolutions** and **reflections**: their times, sorted; the 1st and the 30th (or 10th).

@@ evalBadges
**`evalBadges(announce)`** makes `state.badges` match [[earnedDates]]: adds new ones (remembering them as fresh), corrects moved dates, removes any no longer earned. Then it saves, redraws the Achievements card, and, if `announce` is true and something is new, shows the new medals with the celebration. It's called with `true` after something you just did (finishing, marking, a resolution, a reflection) and `false` at start-up and after undoing, restoring or deleting, so medals don't pop up for things you didn't just do.

It saves every time, even when nothing changed. Harmless, but it means start-up always writes to storage.
