---
title: The achievements
summary: The 23 medals, the rule behind each, why they're worked out again from the history every time, and how the medals are drawn.
shots: 390-light-6-achievement, 390-light-9-home-sample-history
---
There are 23 achievements ([[BADGES]]), each a gold medal with a small drawing. Earned ones show the date; locked ones are dimmed, with a padlock and a hint of what earns them. Tap any medal to see it large.

!shot 390-light-6-achievement | The first achievement, as it pops up after the first morning is finished

## The list

| Medal | Earned by |
|---|---|
| First Morning | The first morning prayed |
| 3, 7, 14, 30 Mornings in a Row; Forty Mornings; 100 in a Row; A Year Unbroken | A streak of 3, 7, 14, 30, 40, 100 or 365 |
| 10, 50, 100, 365 Mornings | That many mornings in all |
| A Full Week | Every morning from a Sunday to the Saturday after |
| A Full Month | Every morning of one calendar month |
| Before Sunrise | A morning finished in the app before 7 AM, on the day itself |
| Four Sundays | Four Sundays in a row |
| First Resolution; 30 Resolutions | A "Today I will…" on 1, or 30, different days |
| First Reflection; 10 Reflections | Reflections on 1, or 10, days |
| Both Bibles | A morning finished in the app with the Douay-Rheims, and one with the World English Bible |
| The Holy Family | Praying on the Feast of the Holy Family |
| Husband of Mary | Praying on the Solemnity of St. Joseph |

*Before Sunrise* is a fixed 7 AM, whatever the real sunrise is where you are.

## Worked out, not collected

Most apps award a medal at the moment something happens and keep it forever. This one doesn't: [[earnedDates]] reads the **whole history** and works out, for every achievement, *when* it was first earned. [[evalBadges]] then makes `state.badges` match that exactly:

- a newly earned medal is added (and announced, with sparks, if `announce` is true);
- a date that moved is corrected;
- a medal no longer earned is **removed**.

So unmarking a day that completed a streak takes the streak medal back; restoring a backup brings exactly that backup's medals; and marking a forgotten morning from last month can earn *30 in a Row* with the date it was really reached. The medals can never disagree with the calendar.

| Kind of rule | How [[earnedDates]] finds the date |
|---|---|
| Streaks | Walk the days in order counting the run; the day the run reaches *n* |
| Totals | The *n*th day prayed |
| A full week | For each Sunday prayed, the following six days; the latest time among the seven |
| A full month | A month with as many days prayed as it has days; the latest time |
| Four Sundays | Sundays prayed, counting runs of exactly seven days apart |
| Both Bibles | The earliest finish with each Bible; the later of the two |
| Resolutions, reflections | The 1st, 30th (or 10th) date when sorted |
| Feasts | Any day prayed that is the feast's date that year |

## The two feasts

**The Holy Family** is kept on the Sunday after Christmas (between December 26 and 31); when Christmas itself is a Sunday there is no such Sunday, and it falls on Friday, December 30. [[holyFamilyK]] checks the 26th to the 31st for a Sunday, and returns the 30th if there isn't one.

**St. Joseph** is March 19. When that's a Sunday of Lent, the solemnity moves to Monday the 20th, and the app accepts either day. In years when March 19 falls in Holy Week the solemnity moves to the Saturday before Palm Sunday instead; the app doesn't follow that, so on those rare years only March 19 or 20 earns the medal (see the [review list](#/issues)).

```try
id: feasts
title: The two feast days, year by year
kind: rules
show: holyFamilyK
ideas: Change the years shown: edit `2026` and `16` | See a year when Christmas is a Sunday (2022, 2033): the Holy Family falls on Friday the 30th
---
const day = k => fromDk(k).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const rows = [];
for (let y = 2026; y < 2026 + 16; y++) {
  const j = `${y}-03-19`, sunday = fromDk(j).getDay() === 0;
  rows.push([y, day(holyFamilyK(y)), day(j) + (sunday ? ' or Monday the 20th' : '')]);
}
table(rows, ['Year', 'The Holy Family', 'St. Joseph earns on']);
```

## Drawing the medals

Every medal is an SVG built by [[medalSvg]]: a gold disc, a thin ring, and the icon for its kind from [[MEDAL_ICON]] (a rising sun, a flame with the number, two rings, seven dots, a calendar page, a clock, a cross, a check, a quill, a star, an open book with two crosses, three figures, a lily). Locked medals get the class `locked`, which repaints everything in the soft "bud" colours, and a small padlock in the lower right.

```try
id: medals
title: The medals
kind: art
show: medalSvg, MEDAL_ICON
pull: BADGES
inputs: Earned = 1 | Locked = 0
ideas: Make the inner ring wider: change `r="26.5"` to `r="22"` | Give the flame medal a bigger flame: in `flame`, change `1.9` to `2.4` | Move the padlock to the top: change `translate(22,22)` to `translate(22,-22)`
---
for (const b of BADGES) svg(medalSvg(b, !!input), { width: 84, caption: b.name });
```

## How a new medal is shown

[[showBadges]] queues the medals to show; [[nextBadge]] shows them one at a time. A fresh one says "Achievement unlocked", has a **Thanks be to God** button, and sets off [[celebrate]]: 40 small sparks in gold, morning blue and copper falling from the top of the screen. Escape, or a tap outside the card, clears the rest of the queue. Phones set to reduce motion get no sparks.
