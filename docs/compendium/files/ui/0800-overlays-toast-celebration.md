---
title: Pop-ups, the toast and the celebration
summary: Showing and hiding pop-ups, closing them, the toast message, and the sparks.
---
@@ ^
The file's title.

@@ show
**`show(id)`** and **`hide(id)`**: un-hide or hide an element by id. Every pop-up (`.overlay`) is a full-screen dimmed layer holding a sheet; showing one is just removing `hidden`. Hiding one also calls [[riseSun]]: if a sunrise was waiting behind it, the home screen may now be in view.

@@ "document.querySelectorAll('.overlay').forEach(o =>"
A tap on the dimmed area outside a pop-up's sheet closes it (the tap's target is the overlay itself, not something inside). On the confirm box, it counts as **Keep it** (so a calendar day you were unmarking comes back). For the achievement pop-up it also empties the queue of medals still to show.

@@ "document.addEventListener('keydown', e => {"
**Escape** closes every pop-up at once, including the prayer sheet, empties the medal queue, and lets a waiting sunrise play. On the confirm box it's **Keep it** instead, and closes nothing else. The PIN screen isn't an `.overlay`, so Escape never gets past it.

@@ toastT
**`toastT`**: the timer that will hide the toast.

@@ toast
**`toast(msg)`**: the short message at the bottom of the screen ("Resolution saved", "Day unmarked"). The element is made the first time and reused; it has `role="status"` so screen readers announce it. A new message replaces the old one and restarts the 3.2-second timer.

@@ celebrate
**`celebrate()`**: 40 sparks of light for a new achievement. Each is a small round `div` at a random place across the top, mostly gold, every fifth morning blue (`v`), every seventh other one copper (`r`), 5 to 11 px, falling for 3 to 6 seconds after a delay of up to 1.5 seconds, drifting up to 60 px sideways ([[src/css/0170-celebration.css]]). Each removes itself after 8 seconds. Nothing at all happens if the phone asks for reduced motion.
