---
title: How the code is laid out
summary: One page built from 33 numbered script files and 29 stylesheets; the scripts all share one scope.
---
The app the phone runs is a single page, `index.html`, with all its styles and script inside it. That page is **built**: the code lives in small files under `src/`, one per feature, and [[tools/build.mjs]] joins them into `index.html` on every release.

## The folders

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: the head, and all the markup (cards, sheets, pop-ups, the PIN screen) |
| `src/css/` | 29 stylesheets, joined in number order |
| [[data]] | The words: prayers, "Today I will…" suggestions, 27 Scripture passages, the eight steps and their icons |
| [[core]] | Settings, saved data, dates, today's passage, mornings prayed and streaks, [[render]] |
| [[home]] | The today card with the dawn, "Today I will…", gentle notes and numbers |
| [[calendar]] | The month calendar, one day's pop-up, recent resolutions, marking a morning prayed |
| [[ui]] | The confirm box, opening and closing pop-ups, the toast, the celebration |
| [[reflections]] | The reflections notepad |
| [[achievements]] | The 23 achievements and their medals |
| [[prayers]] | The prayer sheet: icon row, next-prayer box, swipe, keys, game controller, finishing, resuming |
| [[app]] | Theme, backup, install, PIN lock, start-up |
| `tools/` | Build, version bump, code map, smoke test, and this compendium's tools |

## One shared scope, in number order

Every script file starts with a number: `data/0010-prayers.js`, `core/0100-settings-and-saved-data.js`, … `app/0950-start-up.js`. The build joins them **in number order, across all folders**, into one script. So:

- **No imports.** Every top-level `function`, `const` and `let` is visible to every file, exactly as when the app was one script. [[drawToday]] in `home/` calls [[openPrayers]] in `prayers/` with no ceremony.
- **Order matters for code that runs at once.** Functions are *hoisted* (usable before the line that defines them), so a function in an early file may call one in a later file. But a statement that *runs* while the script loads, like `$('calCard').addEventListener(…)` or `let fsIdx = …`, needs everything it touches to exist already. That's why [[app/0950-start-up.js]], which draws the screen and shows the PIN screen, is last.
- **Numbers go up in tens**, so a new file can slot in between two others without renaming anything.

The numbers also explain a few placements: [[core/0650-render.js]] sits after the home, calendar and achievements files because it lists their draw functions, even though it's in `core/`.

## Finding your way

- **CODEMAP.md** in the repo lists every file and every top-level name with a link to its line.
- In VS Code, **Ctrl+P** and part of a file name opens it; **Ctrl+Shift+O** jumps to a function in the open file; **F12** on a name goes to its definition in whichever file it lives.
- `index.html` and `CODEMAP.md` open read-only in VS Code, as a reminder that they're generated.

## The restructure

Until v11 the app was one hand-edited `index.html`. In v11 it was split into these files by cutting between top-level statements, without changing a character of code. The proof: the minified script and stylesheet built from `src/` are identical to v9's, character for character. In v12 two stylesheets were split again where they held more than their name said, with the same proof. One line had a known bug when it was split (see [[app/0930-pin-lock.js]] and the [review list](#/issues)); it was kept exactly as it was, with a comment so the linter allows it.
