---
title: This book’s builder
summary: Builds the compendium’s data from the code and docs/compendium, and checks it.
---
Shared with the other Parden Web Apps' compendiums (it says "game" in places because it was first written for one).

@@ ^
What it reads and writes, and its options: `--check` (CI), `--status` (what's unexplained or stale), `--accept=` (mark explanations as re-read).

@@ "/* ---------- 1. the game's files ---------- */"
**1.** The app's script files, and the other project files named in `compendium.json`.

@@ "/* ---------- 2. what each file defines, hooks and uses ---------- */"
**2.** Parses every script file: what each defines, what uses what, so names in the code become links and the index can say who calls a function.

@@ "/* ---------- 3. the hand-written explanations ---------- */"
**3.** Reads each file's explanation, finds each `@@` anchor in the code, and fingerprints the lines each block covers. A fingerprint that no longer matches its code marks the block **needs review**. Builds the live examples.

@@ "/* ---------- 4. chapters, folders, issues, screenshots ---------- */"
**4.** The chapters, folder introductions, the review list, and automatic findings (very long functions, timers that always run, functions nothing calls).

@@ "/* ---------- 5. write the data ---------- */"
**5.** Writes everything to `compendium/data/`, the manifest and the service worker's file list, prints the status, and fails with `--check` if anything is unexplained, stale or broken.
