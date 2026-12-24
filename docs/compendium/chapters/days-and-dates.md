---
title: Days and dates
summary: Why a day is written as text like 2026-12-24, how today's Scripture is chosen, and how streaks are counted.
---
A morning belongs to a **day**, and the app writes days as text: `2026-12-24`. These **day keys** are made by [[dk]] from the phone's own clock, so a day runs midnight to midnight wherever the phone is.

## Why text, not dates

- **They sort.** `'2026-12-09' < '2026-12-24'` is true as text, so the keys of `state.days`, sorted, are the mornings in order ([[prayedKeys]]).
- **They compare exactly.** Two `Date` objects for the same day are never `===`; two keys are.
- **They're local.** [[dk]] reads `getFullYear`, `getMonth` and `getDate`, which are in the phone's time zone. Slicing `toISOString()` instead would use UTC, and a 7 PM evening in Louisiana would land on the next day.

| Helper | Does |
|---|---|
| [[dk]] | date → key |
| [[fromDk]] | key → date, at local midnight |
| [[addDays]] | key ± n days, across month and year ends |
| [[todayK]] | today's key |
| [[daysBetween]] | days from one key to another, rounded because a daylight-saving day is 23 or 25 hours |

## Today's Scripture

There are 27 passages ([[SCRIPTURE]]). [[passageIdx]] counts the days since 1 January 2026 and takes the remainder after dividing by 27, so the passages come round in the same order, one a day, every 27 days. Every phone shows the same passage on the same day, and the calendar can tell you which passage a past day had.

The `((x % n) + n) % n` form keeps the answer between 0 and 26 even for days *before* 2026, where the count is negative (JavaScript's `%` keeps the sign: `-1 % 27` is `-1`).

```try
id: daily-passage
title: Which passage falls on which day
kind: rules
show: passageIdx
pull: SCRIPTURE
inputs: From today = 0 | From 1 Jan 2026 = 1 | Before 2026 = 2
ideas: Start the cycle on a different day: change `'2026-01-01'` to `'2026-12-01'` | Take out the `+ n) % n` part and choose "Before 2026" to see why it's there
---
const start = input === 1 ? '2026-01-01' : input === 2 ? '2025-12-27' : todayK();
const rows = [];
for (let i = 0; i < 10; i++) {
  const k = addDays(start, i), n = passageIdx(k);
  rows.push([k, n + 1, SCRIPTURE[n].theme, SCRIPTURE[n].dr.ref]);
}
table(rows, ['Day', 'Passage', 'Theme', 'Douay-Rheims']);
print(`The cycle is ${SCRIPTURE.length} days long, so the same passage comes back on ${addDays(start, SCRIPTURE.length)}.`);
```

The Douay-Rheims and the World English Bible number the Psalms differently (the Douay-Rheims follows the Greek numbering), so the same verse can have two references: *Psalm 140:3* in one is *Psalm 141:3* in the other. Each passage stores both.

## Streaks

[[streaks]] gives two numbers:

- **Longest**: walk the prayed days in order; each day that's exactly one after the last adds to the run, anything else starts a new run.
- **Current**: start from **today if it's prayed, otherwise yesterday**, and count back while each day is prayed. Starting from yesterday means the streak doesn't drop to 0 at midnight: before you've prayed this morning, yesterday's streak still stands, and the gentle note on the home screen says so.

```try
id: streaks
title: Counting the streak
kind: logic
show: streaks
cut: state
inputs: Prayed today = 0 | Not yet today = 1 | Missed yesterday = 2
ideas: Make the current streak count only from today: change the line that starts `let k =` so it begins `let k = state.days[t] ? t : null` and choose "Not yet today" | Add a gap further back and watch only the longest streak change
---
const t = todayK();
state = { days: {} };
const prayed = [-9, -8, -7, -5, -4, -3, -2, -1, 0].filter(d => (input === 1 ? d !== 0 : input === 2 ? d !== -1 : true));
for (const d of prayed) state.days[addDays(t, d)] = { at: '' };
print('Prayed: ' + prayed.map(d => (d === 0 ? 'today' : d + ' days')).join(', '));
const s = streaks();
table([[s.cur, s.longest]], ['Days in a row', 'Longest streak']);
```
