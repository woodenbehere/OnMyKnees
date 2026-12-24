---
title: Game controller support
summary: ✕ and ○ turn the pages, the right stick scrolls, and one press counts once.
---
See [[game-controller]], which explains the Gamepad API and has a live example of the stick's speed.

@@ ^
The file's title.

@@ padStep
**`padStep(dir)`**: what a controller press does in the prayer sheet: the same as a swipe, plus one thing. On a counted day, back explains "Unmark the day to change its prayers". When all eight are said, forward presses **Amen. Prayers finished**. Otherwise [[setStep]] one forward or back.

@@ "/* Game controller (PlayStation DualSense"
The comment describing the controls, then everything else, inside a function that runs once at once, so its names (`prev`, `raf`, `acc`, …) stay private. If the browser has no Gamepad API, it stops here.

@@ "const NEXT = [0, 15],"
The settings:

- `NEXT`: buttons 0 (✕) and 15 (D-pad →). `BACK`: 1 (○) and 14 (D-pad ←).
- `WIN`: 250 ms, the window in which a key or click after a press (or a press after a key) is treated as the same press.
- `DEAD`: 0.22, the stick's dead zone. `MAXV`: 1500 px a second at full tilt.
- `padAt`, `keyAt`: when the last press and the last key came. `raf`: the waiting animation frame (0 when the loop isn't running). `last`: the last frame's time. `acc`: scrolling carried over between frames. `prev`: each pad's buttons last frame.

@@ "// Some phones also turn controller buttons"
Two listeners that run **before** the rest of the app (`true`, the capturing phase). A key that a controller might also produce (Enter, space, ←, →), or a click made by the keyboard rather than a finger (`detail` 0), is swallowed if it comes within 250 ms after a press, so one ✕ can't move two steps. Otherwise its time is noted, so the loop ignores its own press if the key came first.

@@ "const typing = () => {"
**`typing()`**: is a text box (or anything editable) focused? Then the controller does nothing.

@@ "function act(dir) {"
**`act(dir)`**: find what's on top at the middle of the screen. Nothing happens unless it's a pop-up or the PIN screen. On the prayer sheet, [[padStep]]. On any other pop-up, forward clicks its **Thanks be to God** / done button if it has one (the achievement card), and back does nothing.

@@ "function fire(dir) {"
**`fire(dir)`**: note the time, act (an error here can't stop the loop), and blur any focused button so a following Enter can't click it.

@@ "const canScroll = n => {"
**`canScroll(n)`**: is this element taller than its box and set to scroll?

**`scroller()`**: what the stick should scroll: the first scrollable element from the middle of the screen up to its pop-up, else the pop-up's sheet, else the page. Never the PIN screen.

@@ "function stick(y, dt) {"
**`stick(y, dt)`**: scroll by the stick. Inside the dead zone, nothing (and drop any carried fraction). Beyond it, speed grows with the square of the tilt, up to `MAXV`, times the frame's length. Whole pixels are scrolled; the fraction is carried to the next frame so slow scrolling is smooth.

@@ "function poll() {"
**`poll()`**: once a frame. Stop if no controller is left. For each pad: read its buttons, remember them for next frame, and take the right stick's up-down (axis 3), or ±0.85 while D-pad ↓ / ↑ is held. Skip the first frame for a pad (nothing to compare with) and any frame just after a key. A button pressed now and not last frame fires forward or back. The strongest stick of all the pads scrolls. Then ask for the next frame.

@@ "addEventListener('gamepadconnected', e => {"
A controller appears (after its first button press): remember its buttons as they are, so that first press doesn't also turn a page, say "Controller ready. Press ✕ for the next prayer", and start the loop if it isn't running.

@@ "addEventListener('gamepaddisconnected', e => {"
A controller goes: forget its buttons.

@@ "if ([...navigator.getGamepads()].some(Boolean)) raf = requestAnimationFrame(poll);"
If a controller is already known when the page loads (it was used a moment ago), start the loop straight away.
