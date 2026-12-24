---
title: The PIN screen
summary: The full-screen lock, its card, dots and keypad.
shots: 390-light-0-pin
---
See [[pin-backup-offline]].

@@ ^
While locked, pop-ups are hidden too. **`.lock`** covers the whole screen with a see-through layer of the page colour that **blurs** what's behind it (`backdrop-filter: blur(6px)`), so the page is hidden but you can tell the app is there; **`.lock-card`**, a paper card with a deep shadow, at most 340 px wide, holds the small sunrise picture, the title, the note for previews that can't run the app, and the message (red for errors).

@@ ".dots {"
**The four dots**, filled (`on`) as you type, and the **shake** for a wrong PIN: 9 px left, right, left, right in 0.4 s.

@@ ".keypad {"
**The keypad**: three columns of round 72 px keys, darker while pressed; **Cancel** and **⌫** are plain text keys.

@@ "@media (max-height: 600px) {"
**Short screens** (a phone on its side): 60 px keys with less space between, and less padding, so it all fits.
