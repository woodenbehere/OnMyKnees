---
title: The gentle note and the numbers
summary: An encouraging note on mornings not yet prayed, and the six numbers.
---
See [[the-today-card]] and [[streaks-and-calendar]].

@@ ^
The file's title.

@@ drawDailyNote
**`drawDailyNote()`**: the note between the cards. Hidden if today is prayed or nothing has ever been prayed. Otherwise, looking at the last day prayed before today:

- **yesterday, with a streak of 2 or more**: "You've prayed 4 mornings in a row. Whenever you're ready, kneel and begin."
- **2 or more days ago**: when it was, that missed days happen to everyone, and "Kneel and begin again today."

Yesterday with a streak of just 1 gets no note.

@@ drawStats
**`drawStats()`**: the six numbers of *Your Mornings*, each a small box: mornings prayed (highlighted), days in a row, longest streak, this month (keys starting with this month's `YYYY-MM`), before 7 AM ([[isEarly]]), and reflections. Labels go singular for 1 ("Day in a row").
