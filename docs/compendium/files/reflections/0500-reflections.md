---
title: The reflections notepad
summary: Writing, saving and deleting a day’s reflection.
shots: 390-light-8-reflection
---
See [[streaks-and-calendar]].

@@ ^
The file's title. **`reflCtx`** is the open notepad's context, `{ k, back }`: the day, and which pop-up to return to. **`reflDelArmed`** is whether **Delete** has been tapped once.

@@ reflGet
**`reflGet(c)`**: the day's reflection object if it has text, else `null`.

@@ openRefl
**`openRefl(c)`** fills the notepad: "Today's reflection" or "Reflection for Dec 21"; a line with the day's theme, its resolution ("Today I will: …") and when it was last saved; the text; and the **Delete reflection** link only if there's something to delete. Then it shows it and puts the cursor in the text box (a moment later, so the pop-up is visible first; phones won't raise the keyboard for a hidden box).

@@ reflBack
**`reflBack()`**: if the notepad was opened from a calendar day, redraw that day's pop-up (it may now show the reflection) and show it again.

@@ "$('reflCancel').onclick = () => {"
**Cancel**: close without saving, and go back.

@@ "$('reflSave').onclick = () => {"
**Save reflection**: trimmed text is saved with the time; an empty box removes the reflection. Save, redraw (the calendar's star, the numbers), close, toast, check achievements (*First Reflection*, *10 Reflections*), go back.

@@ "$('reflDelete').onclick = () => {"
**Delete reflection** needs two taps. The first only changes the link to "Tap again to delete this reflection"; the second deletes, saves, redraws, and checks achievements again (a medal may go). Opening the notepad resets it, so a half-armed delete never carries over.
