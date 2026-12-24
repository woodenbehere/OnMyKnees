---
title: Backup and restore
summary: Saving the history to a file, and reading it back.
---
See [[pin-backup-offline]].

@@ ^
The file's title.

@@ "$('exportBtn').onclick = () => {"
**Save a backup**: the whole of `state` as indented JSON, in a file named `on-my-knees-backup-2026-12-24.json`. The download is made by building a hidden link to the data and clicking it; the link and its data are cleaned up half a second later. Not included: the PIN, the theme, the Bible and text size, today's progress.

@@ "$('importBtn').onclick = () => $('importFile').click();"
**Restore a backup** opens the hidden file picker.

@@ "$('importFile').onchange = e => {"
When a file is chosen: read it as text, parse it, and check it has a `days` object. If so, it **replaces** the history (laid over a [[blankState]] so missing fields are filled), saves, works out the achievements again quietly, goes back to this month in the calendar, and redraws: "Backup restored". Anything else: "That file isn't an On My Knees backup", and nothing changes. The picker is reset so the same file can be chosen again.

It doesn't ask before replacing, and doesn't show what's in the file first. That's on the [review list](#/issues).
