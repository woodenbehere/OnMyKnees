---
title: The page
summary: The head, all the markup, and the markers the build fills in.
---
The page every screen is drawn into. The build ([[tools/build.mjs]]) puts the stylesheet at `/*@@CSS@@*/`, the script at `/*@@JS@@*/`, and the version at `@@VERSION@@`.

@@ ^
**The head**: the viewport (with `viewport-fit=cover`, so the page can reach under a notch, and the safe-area padding keeps text clear of it), the manifest, the theme colour (morning blue) for the phone's status bar, the iPhone home-screen settings and title, the icons, the Google Fonts, and a tiny first stylesheet so nothing flashes unstyled or shows a hidden element while the main one loads.

The body starts with the class `locked`, so pop-ups stay hidden until the PIN screen has decided.

@@ "<div class="wrap">"
**The home screen**: the header (eyebrow, title, Install, 🔒, theme), the backup reminder (hidden until [[drawBackupNote]] has something to say), then two columns: the today card, "Today I will…", the gentle note and *Your Mornings*; the calendar, *Recent Resolutions* and *Achievements*. Most cards are empty here and filled by their draw functions ([[drawing-the-screen]]).

@@ "<div class="sync">"
The line under the cards (**Save a backup**, **Restore a backup**, **Change PIN**, **Clear history**, and the hidden file picker), and the footer with the credits, the version, **Donate** (Venmo) and the email link.

@@ "<div class="lock" id="lockScreen""
**The PIN screen**: a small sunrise picture, the title, the note for previews that can't run scripts (hidden by [[app/0950-start-up.js]] once the script runs), the message, four dots, the keypad with **Cancel** and **⌫**, and the footer for **Forgot PIN?**.

@@ "<div class="overlay" id="prayOverlay" hidden>"
**The prayer sheet**: the header with the title, **DR | WEB**, **a | A** and ×, and an empty body that [[drawPrayers]] fills.

@@ "<div class="overlay" id="markOverlay" hidden>"
**The smaller pop-ups**, each a dimmed overlay with a sheet: marking a morning prayed, the confirm box, a calendar day, the install steps, the reflections notepad, and the achievement card (centred rather than at the bottom, and above the others).

@@ "<script>"
Where the whole script goes.
