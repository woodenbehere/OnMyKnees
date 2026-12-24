---
title: Core
summary: Settings, saved data, dates, today’s passage, mornings prayed and streaks, and render().
---
The foundations everything else stands on. The chapters [[saved-data]], [[days-and-dates]] and [[drawing-the-screen]] explain the ideas.

- [[core/0100-settings-and-saved-data.js]] names the storage keys and loads `state`.
- [[core/0110-dates-and-saving.js]] turns dates into day keys and back, formats them, and holds [[save]].
- [[core/0120-todays-passage.js]] picks the day's Scripture and remembers the Bible chosen.
- [[core/0130-mornings-prayed.js]] adds and removes mornings, counts streaks, and sets the day's resolution.
- [[core/0650-render.js]] redraws the home screen. It's numbered after the home, calendar and achievements files because it calls their draw functions.
