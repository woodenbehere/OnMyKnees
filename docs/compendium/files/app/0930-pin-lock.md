---
title: The PIN lock
summary: The PIN screen’s modes, hashing the PIN, the keypad, and clearing history.
shots: 390-light-0-pin
---
See [[pin-backup-offline]], which explains what the PIN protects and has a live example of how fast a 4-digit PIN can be found.

@@ ^
The file's title, and **`pinRec`**: the saved PIN, `{ salt, hash }`, or `null`.

@@ "try {"
Read it.

@@ h53
**`h53(str)`**: a fast 53-bit hash (known as *cyrb53*): two 32-bit running values mixed with each character by multiplying with large odd constants, then mixed with each other, giving up to 53 bits written in base 36. Good at spreading similar inputs far apart; not slow on purpose, as password hashes are.

@@ hashPin
**`hashPin(pin, salt)`**: the hash of the salt, the PIN and the word "knees" together. The salt is random per phone, so the same PIN gives a different hash on another phone.

@@ lockMode
The PIN screen's state: **`lockMode`** (`enter`, `create`, `confirm`, `change`, `clear`), **`entry`** (the digits typed so far), **`firstPin`** (the PIN typed before confirming), **`fails`** (wrong tries).

@@ wrapEl
**`wrapEl`**: the whole page behind the PIN screen, made `inert` while locked.

@@ setLockText
**`setLockText(title, msg, err)`**: the PIN screen's title and message, red if it's an error or a warning.

@@ drawDots
**`drawDots()`**: fill one dot per digit typed.

@@ lock
**`lock(mode)`** shows the PIN screen: `enter` if there's a PIN, else `create`, unless a mode is given. It clears the digits, closes every pop-up, makes the page behind inert, and shows **Cancel** only where backing out makes sense (changing the PIN, clearing history, or creating one in the blank copy) and **Forgot PIN?** only when entering. The titles: "Enter your PIN", "Enter your current PIN", "Clear all history?" with what will be deleted, or "Create a 4-digit PIN".

@@ unlock
**`unlock()`**: hide the PIN screen, let the page work again, reset the digits and wrong tries, and label the button under the cards **Change PIN** or **Set a PIN**.

@@ bad
**`bad(msg)`**: a wrong entry. Shake the dots (taking the class off and reading `offsetWidth` restarts the animation even if it just played), clear them, and show the message in red.

@@ clearAll
**`clearAll()`**: empties everything. A fresh history, closing the "Today I will…" editor, back to this month, and today's progress reset and saved ([[saveSteps]]); then save and redraw.

Until v13 this called `saveSec()`, a function removed in v2, so it stopped with an error at that line: the PIN screen stayed up after **Clear history**, and **Forgot PIN? → Erase** was left on "Enter your PIN" with no PIN. Now both finish, and the smoke test clears the history and checks every number is back to 0.

@@ submitPin
**`submitPin()`** runs once four digits are in:

- **clear**: right PIN → [[clearAll]], unlock, "History cleared". Wrong → "Incorrect PIN. Nothing was deleted."
- **enter** or **change**: right PIN → unlock, or for change go on to "Choose a new PIN". Wrong → shake; after three, "Incorrect PIN. Take your time."
- **create**: keep the PIN and ask to confirm it.

@@ submitPin / } else if (lockMode === 'confirm') {
- **confirm**: the same PIN → make a random 8-character salt, save `{ salt, hash }`, unlock, "PIN saved". Different → back to create: "Those didn't match. Choose a PIN again."

@@ press
**`press(k)`**: one key. `del` removes the last digit; a digit is added if there are fewer than four. The fourth digit submits after 140 ms, so you see the fourth dot fill first.

@@ "$('keypad').addEventListener('click', e => {"
The keypad: one listener for all twelve keys.

@@ "document.addEventListener("
A keyboard works too: digits and Backspace, while the PIN screen is up. It listens in the capturing phase and stops the key there, so no other part of the app reacts to it.
