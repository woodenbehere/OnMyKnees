---
title: Installing to the home screen
summary: The Install button: Chrome’s own prompt on Android, three steps on an iPhone.
---
See [[pin-backup-offline]].

@@ ^
Everything runs inside a function called once, so its names stay private.

- **`standalone()`**: is the app already running installed? **`onWeb`**: is it on a real web address (not opened from a file)? Neither installed nor a file: carry on; otherwise there's nothing to install, and the button stays hidden.
- **`isIOS`**: an iPhone or iPad. iPads ask to be treated as Macs, so a "Mac" with a touch screen counts too.
- Two small pictures for the steps: the Share icon and the add-to-home-screen icon.

@@ "window.addEventListener('beforeinstallprompt', e => {"
On Android, Chrome offers to install by sending `beforeinstallprompt`. The app keeps it for later (instead of letting Chrome show its own bar) and shows the button.

@@ "window.addEventListener('appinstalled', () => {"
Once installed: hide the button, and "Installed. Look for the sunrise and cross on your home screen."

@@ "if (isIOS) btn.hidden = false;"
On an iPhone there's no such event, but **Add to Home Screen** always works in Safari, so the button shows at once. Anywhere else, it only shows once the browser has offered its own prompt: a browser that can't install the app doesn't get a button with steps that don't exist. (Until v13 it showed after 2.5 seconds everywhere.)

@@ "function guide() {"
**`guide()`**: the pop-up with three numbered steps: Share, **Add to Home Screen**, **Add** on an iPhone; the browser's menu, **Install app**, confirm elsewhere (only reached now if a browser's prompt was offered and then lost).

@@ "btn.onclick = async () => {"
The button: if Chrome's prompt was kept, show it and hide the button if accepted; otherwise show the steps. **Got it** closes them.
