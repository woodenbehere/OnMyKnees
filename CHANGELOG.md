# Changes

Newest first. Each version matches the footer and the cache name in sw.js.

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
