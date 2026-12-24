---
title: Today’s passage
summary: Which of the 27 passages falls on a day, and the Bible chosen.
---
See [[days-and-dates]], which has a live example of the cycle.

@@ ^
The file's title.

@@ passageIdx
**`passageIdx(k)`**: the passage for day `k`: days since 1 January 2026, modulo 27. The `((x % n) + n) % n` form keeps it between 0 and 26 for days before 2026 too, where the count is negative.

@@ bible
**`bible`**: `'dr'` or `'web'`, the Bible for step 2. Douay-Rheims unless you've chosen the World English Bible.

@@ "try {"
Read the saved choice. Anything but `'web'` means Douay-Rheims.

@@ scripture
**`scripture(k)`**: day `k`'s passage in the chosen Bible, as `{ theme, ref, text, bible }` with the Bible's full name. [[drawToday]] and [[stepBody]] use it.
