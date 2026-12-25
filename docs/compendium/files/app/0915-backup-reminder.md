---
title: The backup reminder
summary: A gentle note suggesting a backup, once there's a week of history, and every 30 days after.
---
The history lives only on this phone (see [[saved-data]]), so the app suggests a backup now and then. Ported from Rose Garden of Mary.

@@ ^
The file's title, and **`BACKUP_KEY`** (`onmyknees-data-backup`): when the last backup was saved and until when **Later** put the reminder off. It's kept apart from the history so that restoring an old backup can't bring back an old date.

@@ backupInfo
**`backupInfo()`** reads it (`{ at, snooze }`, both as times in milliseconds); **`setBackupInfo(o)`** changes part of it.

@@ backupDue
**`backupDue()`**: whether to remind, and how:

| Situation | Result |
|---|---|
| Fewer than 7 mornings prayed | No reminder: nothing much to lose yet |
| **Later** tapped in the last 7 days | No reminder |
| A backup in the last 30 days | No reminder |
| Never backed up | `-1` |
| Otherwise | Days since the last backup |

@@ drawBackupNote
**`drawBackupNote()`**: the note under the header. "Your mornings are kept only on this phone. Save a backup so they're safe if anything happens to it." or "It's been 34 days since your last backup.", with **Save a backup** (the same as the button under the cards) and **Later** (quiet for a week). [[render]] calls it with the rest of the home screen.
