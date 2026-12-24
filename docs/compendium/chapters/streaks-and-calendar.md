---
title: The calendar, the numbers and reflections
summary: The month calendar, a day's pop-up, marking a morning prayed without the app, the six numbers, recent resolutions, and the reflections notepad.
shots: 390-light-9-home-sample-history, 390-light-7-calendar-day, 390-light-8-reflection
---
## Your Mornings

Six numbers in a grid ([[drawStats]]):

| Number | Counts |
|---|---|
| Mornings prayed | Every day in `state.days` (finished or marked) |
| Days in a row | The current streak (see [[days-and-dates]]) |
| Longest streak | The longest run ever |
| This month | Days this calendar month |
| Before 7 AM | Mornings counted *in the app, on the day itself*, before 7 o'clock ([[isEarly]]) |
| Reflections | Days with a reflection written |

"Before 7 AM" leaves out a past day marked later: it's stamped at noon (`noon: true`), and its time says nothing about when you prayed.

## The calendar

[[drawCal]] draws one month at a time: a row of weekday letters, blank cells to line the 1st up under its weekday, then a button for each day.

| A day looks | When |
|---|---|
| Filled morning blue | Prayed |
| Ringed in dawn copper | Today |
| A small gold star in the corner | Has a reflection |
| Faded and not tappable | Still to come |

Under the grid: a legend, and how many mornings were prayed that month. **‹** and **›** step through months: forward only up to this month, back to whichever is earlier of the month of your first prayer and twelve months ago.

!shot 390-light-9-home-sample-history | Six weeks of sample history: blue days prayed, today ringed

## One day

Tapping a day opens its pop-up ([[drawCalDay]]): the date ("Today, Dec 24" or "Monday, December 21"), whether it was prayed here or marked, at what time, and its passage's theme; then its resolution and reflection if it has them; and three buttons:

- **Add reflection** / **View or edit reflection**
- **Open this day's prayers**: the prayer sheet for that day ([[the-morning-prayer]])
- **Mark today prayed** / **I prayed this day**, or **Unmark today** / **Unmark this day** (after a confirm, and the pop-up comes back so you see the change)

!shot 390-light-7-calendar-day | Today's pop-up, after praying

## Marking a morning prayed

For mornings prayed without the app (from memory, from a printed card), **Mark today prayed** or **I prayed this day** asks once ([[openMark]]) and then counts the day with `src: 'mark'`. A past day is stamped at noon of that day. Marked mornings count for streaks, totals and nearly every achievement; *Before Sunrise* and *Both Bibles* need a morning finished in the app.

## Recent Resolutions

The last seven days that had a resolution, newest first, each with its date and a gold check if that morning was also prayed ([[drawPast]]). With none yet: "The small things you resolve to do for her will be listed here."

## Reflections

A lined notepad for what stayed with you ([[openRefl]]). The top shows the day, its theme, its resolution and when it was last saved.

!shot 390-light-8-reflection | The notepad, from today's card

- **Save reflection** keeps it, or removes it if you've emptied the box.
- **Delete reflection** needs two taps: the first changes it to "Tap again to delete this reflection". A cheap guard against a slip, without another pop-up.
- **Cancel** closes without saving. Opened from a calendar day, any of these returns you to that day's pop-up, redrawn ([[reflBack]]).

The lines on the notepad are a background gradient repeated every 32 px, matched to a 32 px line height, so the text sits on the lines as you type ([[src/css/0086-reflections.css]]).
