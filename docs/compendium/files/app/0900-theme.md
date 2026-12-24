---
title: Light and dark
summary: Auto, Light and Dark, remembered.
---
See [[styles-and-themes]].

@@ ^
The file's title, and **`THEMES`**: the three choices in order.

@@ theme
**`theme`**: the current choice, Auto unless saved otherwise.

@@ "try {"
Read the saved choice.

@@ applyTheme
**`applyTheme()`**: Auto removes `data-theme` from the page, so the phone's setting decides; Light and Dark set it, which the stylesheet reads. The header button shows the choice.

@@ "$('themeBtn').onclick = () => {"
The button steps Auto → Light → Dark → Auto, saving each.

@@ "applyTheme();"
Apply the saved theme as the page starts.
