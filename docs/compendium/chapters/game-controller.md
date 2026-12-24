---
title: Praying with a game controller
summary: The browser's Gamepad API, which button does what, why a press is only counted once, and how the right stick scrolls.
---
A PlayStation controller (DualSense or DualShock, paired over Bluetooth) or any standard game controller can turn the pages: ✕ says Amen and goes on, ○ goes back, and the right stick scrolls a long prayer. Everything is in [[prayers/0740-game-controller.js]]; this was added in v6 to v9.

## The buttons

Browsers report a controller's buttons by number, in a **standard layout** that's the same for every make:

| Button (PlayStation) | Number | Does |
|---|---|---|
| ✕ (Cross) | 0 | Amen: the next prayer. Once all eight are said, presses **Amen. Prayers finished**. On an achievement card, closes it. |
| ○ (Circle) | 1 | Back one prayer |
| D-pad → | 15 | Same as ✕ |
| D-pad ← | 14 | Same as ○ |
| D-pad ↑ / ↓ | 12 / 13 | Scroll up / down, like the right stick held at 85% |
| Right stick, up and down | axis 3 | Scroll whatever is too long for the screen |

Everything else is ignored. On an Xbox-style controller the same positions are A (0) and B (1).

## Asking, not being told

Unlike a tap or a key, a controller doesn't send an event for each press. The page has to **ask**: `navigator.getGamepads()` returns each connected pad with the state of every button *right now*. So the code runs a small loop, `poll`, once per screen frame with `requestAnimationFrame` (about 60 times a second):

1. Read every pad's buttons.
2. Compare with the last frame's (`prev`). A button **pressed now but not before** is a new press; holding it does nothing more.
3. Fire forward or back for a new press, and feed the stick to the scroller.
4. Ask for the next frame.

The loop only runs while a controller is connected: it starts on the `gamepadconnected` event (with the toast "Controller ready. Press ✕ for the next prayer") and stops itself when no pad is left. Browsers only reveal a controller after its first button press, for privacy, so the first press wakes it up rather than turning a page.

## Only when the prayers are in front of you

A press does something only if, at the middle of the screen, the topmost thing is the prayer sheet (`#prayOverlay`) and nobody is typing in a box. On the home screen or the PIN screen, ✕ does nothing. On an achievement card, ✕ closes it, so finishing with the controller and getting a medal doesn't leave you reaching for the screen. Forward and back then go through [[padStep]], which behaves exactly like a swipe, with one addition: at the end, forward presses the finish button.

## Counting a press once

Some phones *also* turn controller buttons into ordinary keys or taps: ✕ can arrive as Enter, the D-pad as arrow keys, and Enter on a focused button as a click. Without care one press would move two steps. So:

- When the loop fires, it notes the time (`padAt`). A key (Enter, space, ←, →) or a keyboard-made click within **250 ms** after that is swallowed before the rest of the app sees it.
- The other way round: if such a key arrives first (`keyAt`), the loop ignores its own press for 250 ms.
- After firing, any focused button is blurred, so the next Enter can't click it.

## The right stick

Tilting the stick scrolls whatever is under the middle of the screen and too long to fit: the prayer text, else the sheet, else the page; never the PIN screen. The speed is shaped:

- A **dead zone** of 22% ignores a stick that doesn't quite centre (most drift a little).
- Past it, speed grows with the **square** of the tilt, up to **1500 px a second** at full tilt, so a small nudge creeps and a full push flies.
- Fractions of a pixel are carried over from frame to frame (`acc`), so a slow scroll still moves smoothly instead of stalling at less than a pixel per frame.

```try
id: stick-speed
title: How fast the right stick scrolls
kind: logic
ideas: Make the dead zone bigger for a worn stick: change `DEAD = 0.22` to `DEAD = 0.3` | Make speed grow evenly with tilt: change `Math.pow(…, 2)` to `Math.pow(…, 1)` | Slow the top speed: change `MAXV = 1500` to `MAXV = 900`
---
// The same constants and curve as stick() in the controller file.
const DEAD = 0.22, MAXV = 1500;
const speed = m => (m < DEAD ? 0 : Math.pow((m - DEAD) / (1 - DEAD), 2) * MAXV);
const tilts = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.85, 1];
table(tilts.map(m => [Math.round(m * 100) + '%', Math.round(speed(m)) + ' px/s', (speed(m) / 60).toFixed(1) + ' px']), ['Stick tilt', 'Scroll speed', 'Per frame (60 fps)']);
chart({ type: 'line', labels: tilts.map(m => Math.round(m * 100) + '%'), series: [{ name: 'px per second', values: tilts.map(m => Math.round(speed(m))) }] });
```

The D-pad's ↑ and ↓ count as the stick at 85%: a steady, readable scroll of about 980 px a second.

## Testing it without a controller

The smoke test ([[tools/smoke.mjs]]) gives the page a pretend controller before it loads: it replaces `navigator.getGamepads` with a function returning one pad whose buttons the test can press and release, then sends `gamepadconnected`. It presses ✕ and checks the count went up, then ○ and checks it went back.
