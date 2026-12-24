---
title: Pop-ups and messages
summary: The confirm box, opening and closing pop-ups, the toast, and the celebration.
---
Small shared pieces used all over the app.

- [[ui/0400-confirm-box.js]] asks "Are you sure?" with a callback for each answer.
- [[ui/0800-overlays-toast-celebration.js]] shows and hides pop-ups, closes them on Escape or a tap outside, shows the toast, and sets off the sparks.

They're numbered apart (0400 and 0800) because the confirm box is wired up early, while the overlay helpers only need to exist before start-up.
