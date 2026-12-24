---
title: Drawing the home screen
summary: render() redraws every card from state, after every change. Why that's simpler than updating pieces.
shots: 390-light-9-home-sample-history
---
The home screen is seven cards, and each has a function that draws it from `state`:

| Card | Drawn by | File |
|---|---|---|
| Today, with the dawn | [[drawToday]] | [[home/0200-today-card.js]] |
| Today I will… | [[drawResol]] | [[home/0210-today-i-will.js]] |
| The gentle note | [[drawDailyNote]] | [[home/0220-notes-and-stats.js]] |
| Your Mornings | [[drawStats]] | [[home/0220-notes-and-stats.js]] |
| The calendar | [[drawCal]] | [[calendar/0300-calendar.js]] |
| Recent Resolutions | [[drawPast]] | [[calendar/0320-recent-resolutions.js]] |
| Achievements | [[drawBadges]] | [[achievements/0610-medals.js]] |

[[render]] calls all seven. After anything changes, whether it's a morning counted, a resolution chosen, a reflection saved or a backup restored, the code changes `state`, calls [[save]], then [[render]]. Every card is rebuilt from scratch.

!shot 390-light-9-home-sample-history | Home with six weeks of sample history: a streak, the calendar, recent resolutions

## Why redraw everything

One change touches several cards: finishing the prayers changes the today card (the sun rises), the numbers, the calendar, the resolution list (a check mark appears), and maybe the achievements. Working out which pieces to update would be easy to get wrong; redrawing seven small cards takes a few milliseconds. The screen can never show something `state` doesn't say.

The cost is that anything wired to a card's buttons has to be wired again after each draw, which is why [[drawToday]] ends by setting `onclick` on its buttons. Lists of many buttons (calendar days, chips, medals) use one listener on the card instead (see the [[javascript-primer]]).

## The other things that draw

- **The prayer sheet** has its own drawing: [[drawPrayers]] once when it opens, [[drawSteps]] after each step. When `state` changes while it's open (a resolution chosen in step 4), [[redrawKeepingPlace]] redraws it without moving the scroll.
- **Pop-ups** (a calendar day, the reflections notepad, an achievement) are filled in when they open.
- **A new day**: [[app/0950-start-up.js]] checks every minute, and whenever the app comes back to the front, whether the date has changed, and calls [[render]] if it has, so a phone left open overnight shows the new morning.
