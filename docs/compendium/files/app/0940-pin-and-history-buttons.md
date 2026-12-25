---
title: Lock, clear history, change and forgotten PIN
summary: The buttons under the cards and on the PIN screen.
---
See [[pin-backup-offline]].

@@ ^
**Cancel** on the PIN screen: unlock, changing nothing.

@@ "$('lockNowBtn').onclick = () => {"
**🔒** in the header: show the PIN screen. In the blank copy with no PIN yet, say "Set a PIN first to lock the page" and offer to create one.

@@ "$('clearHistBtn').onclick = () => {"
**Clear history**:

- Nothing to clear: "There's no history to clear".
- With a PIN: the PIN screen in `clear` mode, so the wipe needs the PIN.
- No PIN, but one is required: create one first (in practice the main app always has one, so this rarely happens).
- No PIN, blank copy: a confirm box saying what will be deleted, then [[clearAll]].

@@ "$('changePinBtn').onclick = () => lock(pinRec ? 'change' : 'create');"
**Change PIN** (or **Set a PIN**): the PIN screen in `change` or `create` mode.

@@ "$('forgotBtn').onclick = () => {"
**Forgot PIN?** replaces the PIN screen's footer with an explanation (a forgotten PIN can't be recovered; erase and restore a backup) and two choices. **Keep trying** puts the footer back. **Erase and start over** removes the PIN, the history and today's progress (`-step`) from storage, then [[clearAll]], puts the footer back and asks for a new PIN: "Create a 4-digit PIN".

@@ resetFoot
**`resetFoot()`**: put the footer's **Forgot PIN?** link back, and wire it again.

@@ forgotHandler
**`forgotHandler`**: the **Forgot PIN?** handler, kept when the file loads, because [[resetFoot]] builds a new link that needs it.

@@ bindForgot
**`bindForgot()`**: give the new link that handler, and show it only when entering a PIN.
