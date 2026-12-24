---
title: Settings and the saved data
summary: The version, the PIN setting, storage keys, two tiny helpers, and loading state.
---
The first code that runs. See [[saved-data]].

@@ ^
The file's title.

@@ APP_VERSION
**`APP_VERSION`**: written as `@@VERSION@@` here; the build puts the number from [[sw.js]] in its place. [[app/0950-start-up.js]] shows it in the footer.

@@ REQUIRE_PIN
**`REQUIRE_PIN`**: `true` means the app asks for a PIN from the very first visit. The blank copy is built with it `false`, so nobody is asked until they choose to set one ([[tools/build.mjs]]).

@@ LS_KEY
The three storage keys: the history, the theme, and the PIN. Other settings add to `LS_KEY`: `LS_KEY + '-bible'`, `-fs`, `-step`.

@@ $
**`$(id)`**: the element with that id. Short for `document.getElementById`.

@@ esc
**`esc(s)`**: makes text safe to put into HTML, replacing `& < > "` with `&amp; &lt; &gt; &quot;`. Everything you type passes through it before it's shown.

@@ blankState
**`blankState()`**: an empty history: no days, reflections, resolutions or badges. `v: 1` is the format's version, for any future change of shape.

@@ state
**`state`**: the history, in memory. Every part of the app reads it and changes it, then calls [[save]].

@@ "try {"
Loading: read the saved text, and if it parses and has a `days` object, lay it over a fresh [[blankState]] (so a missing field from an older save is filled in). Anything else (nothing saved, broken text, storage blocked) leaves the empty history.
