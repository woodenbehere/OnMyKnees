---
title: Calendar colours for this app
summary: Prayed days in morning blue, today ringed in copper.
---
@@ ^
These override [[src/css/0040-calendar.css]], because they come later: prayed days filled **morning blue** with paper-coloured numbers, and today ringed in **dawn copper** with a paper gap (two box-shadows). `.cal-d.early` (gold) is never given to a day by [[drawCal]]; it's unused.

@@ ":root[data-theme='dark'] .cal-d.p1 {"
Dark-mode text for prayed days, in both forms of dark. The `.chip` rules are left from another app.
