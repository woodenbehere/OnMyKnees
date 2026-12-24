---
title: Dates and saving
summary: Day keys like 2026-12-24, moving between days, formatting dates for people, and save().
---
How the app writes and compares days. The chapter [[days-and-dates]] explains why days are text.

@@ ^
The file's title, and a reminder that a day runs midnight to midnight on the phone's own clock.

@@ pad
**`pad(n)`**: at least two digits: `7` becomes `07`.

@@ dk
**`dk(d)`**: a **day key**, `YYYY-MM-DD`, from any date or time. It uses `getFullYear`, `getMonth` and `getDate`, which are local; `toISOString()` would be UTC and could put an evening on the next day.

@@ fromDk
**`fromDk(k)`**: a key back to a date, at local midnight.

@@ addDays
**`addDays(k, n)`**: a key moved by `n` days (negative to go back), through `setDate`, which handles month and year ends: `addDays('2026-12-31', 1)` is `2027-01-01`.

@@ todayK
**`todayK()`**: today's key.

@@ daysBetween
**`daysBetween(a, b)`**: whole days from one key to another. It rounds, because a day with a daylight-saving change is 23 or 25 hours long.

@@ fmtDate
Dates for people, in the phone's own language and style: **`fmtDate`** "Thu, Dec 24, 2026", **`fmtLong`** "Thursday, December 24", **`fmtShort`** "Dec 24", **`fmtTime`** "6:42 AM", and **`num`** for numbers with separators ("1,000").

@@ save
**`save()`**: stamps `updatedAt` and writes the whole of `state` to storage. If storage refuses (full, or private browsing), the app carries on; the change just isn't kept.
