# On My Knees

A morning prayer for my marriage: kneel, make the Sign of the Cross, read the day's Scripture (Douay-Rheims or World English Bible), pray for my marriage, choose one small thing to do for her today, and close with the Our Father, Hail Mary, Glory Be and a prayer to the Holy Family. Each prayer has an icon; swipe (or tap Amen, or press ✕ on a game controller) to go on. The app keeps a calendar, streaks, reflections and achievements. Everything stays on the phone. It works offline, installs to the home screen, and is locked with a PIN.

Use it: https://woodenbehere.github.io/OnMyKnees/

Jacoby / Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/OnMyKnees/compendium/ explains every line of the code, with live examples you can edit and run, and a list of problems found while writing it. It installs as its own app (the sunrise and cross with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the words: prayers, "Today I will…" suggestions, daily Bible passages, the eight prayer steps and icons
  js/core/                 setup, saved data, dates, today's passage, mornings prayed and streaks, render()
  js/home/                 the home screen: dawn scene, today card, "Today I will…", notes and numbers
  js/calendar/             the month calendar, one day, recent resolutions, marking a morning prayed
  js/ui/                   the confirm box, overlays, toast and celebration
  js/reflections/          the reflections notepad
  js/achievements/         achievements and medals
  js/prayers/              the prayer sheet: icon row, next-prayer box, swipe, keys, game controller, resume
  js/app/                  theme, backup, install, PIN lock, start-up
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `home/` can call one in `prayers/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, standalone copies, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/OnMyKnees-standalone.html` and `dist/OnMyKnees-blank.html` (open from the phone's files) |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark and pray through it (taps, a swipe, a pretend game controller) |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`, and look at the screenshots in `smoke-out/`.
4. Update the compendium: `node tools/compendium.mjs --status` lists explanations to review; see CLAUDE.md.
5. Add a section to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **Prayer wording** and the **"Today I will…" suggestions:** `src/js/data/0010-prayers.js`.
- **The daily Bible passages:** `src/js/data/0020-scripture.js`.
- **The eight prayer steps and their icons:** `src/js/data/0030-prayer-steps.js`.
- **Achievements:** `src/js/achievements/0600-badges.js`.
- **Game controller buttons:** `src/js/prayers/0740-game-controller.js`.
- **Colours** (light and dark): `src/css/0010-base-and-layout.css` and `src/css/0120-on-my-knees.css`.
