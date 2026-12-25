---
title: Backup and restore
summary: Saving the history to a file, and reading it back after asking.
---
See [[pin-backup-offline]].

@@ ^
The file's title.

@@ "$('exportBtn').onclick = () => {"
**Save a backup**: the whole of `state` as indented JSON, in a file named `on-my-knees-backup-2026-12-24.json`. The download is made by building a hidden link to the data and clicking it; the link and its data are cleaned up half a second later. Not included: the PIN, the theme, the Bible and text size, today's progress. It notes when the backup was saved, so the reminder goes quiet for 30 days ([[app/0915-backup-reminder.js]]).

@@ historySummary
**`historySummary(s)`**: what a history holds, in words: "40 mornings, 21 resolutions and 3 reflections". Resolutions and reflections are left out when there are none.

@@ hasHistory
**`hasHistory(s)`**: does it hold anything at all?

@@ "$('importBtn').onclick = () => $('importFile').click();"
**Restore a backup** opens the hidden file picker.

@@ "$('importFile').onchange = e => {"
When a file is chosen: read it as text, parse it, and check it has a `days` object; anything else gets "That file isn't an On My Knees backup", and nothing changes.

A good file isn't restored straight away. If the phone already has history, a confirm box says what's in both: "The backup (saved Thu, Dec 4, 2026) has 40 mornings and 21 resolutions. It will replace everything on this phone now: 52 mornings, 30 resolutions and 4 reflections. This can't be undone." Only **Replace** restores: the history is replaced (laid over a [[blankState]] so missing fields are filled), saved, the achievements worked out again quietly, the calendar back to this month, and the screen redrawn: "Backup restored". On a phone with no history yet, there's nothing to lose, so it restores without asking. The picker is reset so the same file can be chosen again.
