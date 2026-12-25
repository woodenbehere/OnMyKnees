---
title: The smoke test
summary: Opens the app in headless Chrome at three widths, light and dark, and prays through a morning.
---
See [[build-and-tools]]; the screenshots in this book come from it.

@@ ^
Finds playwright and Chrome, and makes the screenshots folder.

@@ "const TYPES ="
A tiny web server for the repo, so the app loads over `http://localhost` as it would from GitHub Pages (the service worker and manifest work there).

@@ "const browser = await pw.chromium.launch"
For each width (344, 390, 884) and each theme: a fresh browser with Google Fonts blocked (they may not be reachable, and don't matter), any page error or console error recorded as a problem.

@@ "await pg.addInitScript"
Before the page loads, a **pretend controller**: `navigator.getGamepads` replaced by a function returning one pad whose 17 buttons the test presses.

@@ "const hasPin ="
Create the PIN (1234, twice, waiting for the app's 140 ms check), check the footer shows `sw.js`'s version, and photograph the PIN screen and the home screen.

@@ "/* ---- On My Knees walk-through"
**The walk-through**, each step a check that fails the test if it doesn't hold: open the prayers (8 icons); three Amens (count 3, the chips in the box); connect the pretend controller, ✕ (count 4) and ○ (count 3); a swipe left made of touch events (count 4); close and reopen (the icon row within 2 px of 4 px under the header); four Amens and Finish (the day counted, the achievement card shown). With the card open, the sun must still be waiting; Escape closes the card and the prayers, and the sun must be partway up 0.35 s later and fully risen after the 1.4 s transition.

@@ "await step('a day from the calendar'"
The calendar day and the notepad, opened by calling the app's own functions.

@@ "await step('home with sample history'"
**Sample history**: about six weeks, skipping some days, with times before and after 7, alternating Bibles, the app's own suggestions as resolutions on every other day, and one plain reflection. Saved, the page reloaded and unlocked, any pop-ups closed, and the home screen photographed whole. Nothing in it is real.

Then, with that history:

- **The backup reminder** must show, and **Later** must hide it.
- **Restoring** a one-morning backup must ask first and say "1 morning"; Escape (Keep it) must leave the six weeks in place.
- **Clear history** with the PIN must finish: the PIN screen gone, no mornings in memory or in storage, and *Mornings prayed* at 0.

@@ "if (problems.length) {"
Any problem at all fails the test and lists them.
