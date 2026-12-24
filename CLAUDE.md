# On My Knees — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Fetch the latest `main` first: other chats push to this repo. Keep their features (for example the game controller support).
2. Edit `src/` (prayer texts, suggestions and Bible passages are in `src/js/data/`). New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
3. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer and `APP_VERSION` follow it automatically.
4. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
5. **Update the Code Compendium** (`compendium/`, explanations in `docs/compendium/`). It must match every change:
   - `node tools/compendium.mjs --status` lists files with no explanation and explanations whose code changed.
   - Re-read each stale block's code, rewrite the explanation where it's no longer true, then `node tools/compendium.mjs --accept=<path>`. Never accept without re-reading.
   - New files get a new explanation file (and a place in `docs/compendium/book.json` if they're in a new folder); a removed function's block is removed.
   - Chapters and live examples (```try blocks) that describe changed behaviour are updated too; `node tools/try-check.js` runs them all.
   - Fixed items come off `docs/compendium/issues.md`; new findings go on.
   - Screenshots: `node tools/smoke.mjs --out=/tmp/smk`, then `python3 tools/compendium-shots.py /tmp/smk`.
   - `node tools/compendium.mjs` to rebuild; `--check` must pass (CI runs it).
6. Add a section to `CHANGELOG.md`.
7. Commit and push to `main`. CI runs the build check, the compendium check, lint, the smoke test and the live examples.
8. `node tools/build.mjs --copies` writes the standalone and blank copies to `dist/` for JD.
