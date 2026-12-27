# Changes

Newest first. Each version matches the footer and the cache name in sw.js.

## v14 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v13 — 2026-12-25

Every item on the compendium's review list, fixed:

- **Clear history and "Forgot PIN? → Erase" finish again.** Both stopped partway since v2 (a removed function was still called); clearing now empties everything, and erasing ends on "Create a 4-digit PIN".
- **Restoring a backup asks first**, saying how many mornings, resolutions and reflections are in the file and on the phone. No question when the phone has no history yet.
- **A gentle backup reminder** under the header once there's a week of mornings, and 30 days after each backup; **Later** quiets it for a week.
- **The sun rises** on the today card when you finish, once the prayers and any new medal are closed (the 1.4 s transition never played before).
- **St. Joseph in Holy Week**: when March 19 falls in Holy Week, the Saturday before Palm Sunday also earns *Husband of Mary* (Easter is worked out by the Gregorian computus).
- **"Before Sunrise" is now "Before 7 AM"**, which is what it always meant; earned medals keep their dates.
- **Escape or a tap outside the confirm box** means "Keep it", so a calendar day you were unmarking comes back.
- **The Install button** only shows on an iPhone or where the browser offers to install.
- **Achievements are saved only when they change**, not on every start-up.
- **Tidier code**: about 55 unused style rules and four stylesheets removed (screenshots identical before and after), the calendar's colours in one file, and the progress helpers renamed from the old sections era.
- The smoke test now also checks the sunrise, the backup reminder, the restore question and clearing history.

## v12 — 2026-12-24

- The **Code Compendium** (`compendium/`): every line of the app explained, in 7 parts and 18 chapters (including one on the game controller), with 12 live examples you can edit and run, screenshots with made-up sample history beside the code, search, and a review list of 11 problems found while writing it (listed, not yet fixed). It installs as its own app, with a CC seal on the sunrise and cross.
- The app's service worker leaves the compendium to its own service worker.
- Two stylesheets split where they held more than their name said (overlays, PIN lock); the built app is unchanged apart from the version.

## v11 — 2026-12-24

- The code is now laid out for VS Code: `src/` holds one file per feature, the prayer texts, suggestions and Bible passages sit in `src/js/data/`, and `index.html` is built from them (minified). Nothing changes in the app itself: the built script and styles are identical to v9's.
- The footer and the cache name now share one version number (the footer said v9 while the cache was already v10), so this release is v11 for both.
- Tools: build (with standalone and blank copies), code map, version bump, lint, a smoke test that prays through the morning (taps, a swipe, a pretend game controller, resuming), and a CI check on every push.

## v9 — 2026-12-14

- Sturdier controller scrolling; D-pad up and down also scroll.

## v8 — 2026-12-14

- The right stick on a game controller scrolls long prayers.

## v7 — 2026-12-14

- Circle on a game controller goes back one prayer.

## v6 — 2026-12-14

- PlayStation controller support (✕ = next prayer, D-pad left = back).

## v5 — 2026-12-13

- Pick up where I left off: reopening the prayers jumps back to your place.

## v4 — 2026-12-13

- The same prayer icons as Rose Garden of Mary.

## v3 — 2026-12-13

- The prayer box and icon row fill the full width of the sheet.

## v2 — 2026-12-13

- An icon for every prayer, and swipeable prayers, like Rose Garden of Mary.

## v1 — 2026-12-08

- On My Knees: a morning prayer for my marriage. Centered page with phone margins.
