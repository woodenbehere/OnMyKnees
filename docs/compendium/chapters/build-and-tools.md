---
title: The build and the tools
summary: How index.html is made from src/, where the version lives, and the checks that run before every release.
---
Nothing in the app needs a build to *work*: the phone runs one ordinary web page. The build exists so the code can be kept in small readable files and still be shipped as that one page.

## From src/ to index.html

[[tools/build.mjs]] does four things:

1. **Collects the files.** Every `NNNN-name.js` under `src/js/` and every `NNNN-name.css` under `src/css/`, sorted by number (two files may not share a number; the build stops if they do).
2. **Joins them.** The scripts become one script and the stylesheets one stylesheet, in that order.
3. **Minifies them** with esbuild: whitespace and comments go, but **names are kept** (`minifyIdentifiers: false`). That keeps the page small while leaving `state`, `streaks()` and the rest reachable from the browser console when something needs looking into.
4. **Fills in the template.** `src/index.template.html` has three markers: `/*@@CSS@@*/`, `/*@@JS@@*/` and `@@VERSION@@`.

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Writes `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Writes it unminified, the same as the sources, for debugging |
| `node tools/build.mjs --check` | Fails if `index.html` doesn't match `src/` (CI runs this, so a hand edit to `index.html` is caught) |
| `node tools/build.mjs --copies` | Also writes the standalone and blank copies to `dist/` |

## One version number

The version lives in exactly one place: `VERSION = "onmyknees-v11"` in [[sw.js]]. The build reads it and writes the number into the footer and into `APP_VERSION`. [[tools/version.mjs]] raises it by one and rebuilds. Because the service worker's cache name *is* the version, every release also gives phones a new cache, which is what makes an installed app pick up the update.

Before v11 the footer and the cache were written by hand and had drifted apart (the footer said v9 while the cache was v10). With one source they can't.

## The standalone and blank copies

`--copies` makes two single files that work when opened straight from a phone's files, without a web address:

- **Standalone**: the icons are put inside the page as data, and the manifest link is removed (a file opened from storage can't load one).
- **Blank**: the same, but with `REQUIRE_PIN` turned to `false`, so nobody is asked for a PIN until they choose to set one. The build looks for both the written form (`REQUIRE_PIN = true`) and the minified one (`REQUIRE_PIN=!0`), and stops rather than write a wrong copy if it finds neither.

Neither copy carries any history: history lives in the phone's storage, never in the page.

## The checks

| Tool | What it checks |
|---|---|
| [[tools/codemap.mjs]] | Writes CODEMAP.md and `tools/globals.json`, the list of every top-level name |
| `npx eslint src/js` | Undefined names, duplicate keys, unreachable code. Because the files share one scope, the linter is told every name in `globals.json` is defined everywhere ([[eslint.config.mjs]]) |
| [[tools/smoke.mjs]] | Opens the app in headless Chrome at 344, 390 and 884 px, in light and dark, and prays through a morning (see below) |
| [[tools/compendium.mjs]] `--check` | This book is up to date, and no explanation is older than its code |
| [[tools/try-check.js]] | Every live example in this book runs |

The GitHub check ([[.github/workflows/check.yml]]) runs all of them on every push.

### The smoke test's walk-through

At each of the six width-and-theme combinations, the smoke test:

1. creates a PIN (1234), checks the footer shows the version from `sw.js`;
2. opens the prayers and checks there are 8 icons;
3. taps Amen three times and checks the "Today I will…" choices are in the box;
4. connects a **pretend game controller** and presses ✕ (forward) and ○ (back), checking the count each time;
5. swipes left on the prayer box;
6. closes and reopens the prayers, and checks the icon row is 4 px under the header (picking up where you left off);
7. finishes the morning, checks it's counted and that the first achievement appears, and watches the sunrise (below);
8. opens a calendar day and the reflections notepad;
9. loads six weeks of made-up sample history and photographs the home screen;
10. checks the backup reminder shows and **Later** hides it; that restoring a backup asks first and Escape keeps the history; and that **Clear history** with the PIN empties everything.

Step 7 also watches the sun: it must wait behind the achievement card, then be partway up 0.35 s after the card is closed, and fully risen after the 1.4 s transition.

Any script error, at any step, fails the test. The screenshots from it are the ones in this book.
