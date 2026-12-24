---
title: The confirm box
summary: “Are you sure?”, with what to do for each answer.
---
Used before anything that can't be undone with one tap: unmarking a day, clearing history (in the blank copy).

@@ ^
The file's title, and the two callbacks waiting for an answer: **`confirmCb`** for yes, **`confirmCancelCb`** for no.

@@ confirmBox
**`confirmBox(title, text, yes, cb, cancelCb)`**: sets the title, the explanation and the yes button's words ("Unmark", "Clear history"), keeps the callbacks, and shows the box. The no button always says **Keep it**.

@@ "$('confirmNo').onclick = () => {"
**Keep it**: close, forget both callbacks, then run the cancel callback if there was one (the calendar day uses it to come back).

@@ "$('confirmYes').onclick = () => {"
The yes button: close, forget both callbacks, then run the yes callback. Forgetting them *before* running means a callback that opens another confirm box can't be confused with the old one.

Closing the box another way (Escape, or a tap outside it, see [[ui/0800-overlays-toast-celebration.js]]) runs neither callback, so the calendar day doesn't come back then.
