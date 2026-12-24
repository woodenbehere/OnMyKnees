# On My Knees — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Fetch the latest `main` first: other chats push to this repo. Keep their features (for example the game controller support).
2. Edit `src/` (prayer texts, suggestions and Bible passages are in `src/js/data/`). New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
3. `node tools/version.mjs` bumps `VERSION` in `sw.js` and rebuilds; the footer and `APP_VERSION` follow it automatically.
4. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
5. Add a section to `CHANGELOG.md`.
6. Commit and push to `main`. CI runs the build check, lint and the smoke test.
7. `node tools/build.mjs --copies` writes the standalone and blank copies to `dist/` for JD.
