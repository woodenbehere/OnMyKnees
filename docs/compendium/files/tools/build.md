---
title: The build
summary: Builds index.html from src/, checks it, and writes the standalone and blank copies.
---
See [[build-and-tools]].

@@ ^
How to use it, and the folders it reads. `ROOT` is the repo; `--dev`, `--check`, `--copies` and `--out=` are the options.

@@ "export function numbered("
**`numbered(dir, ext)`**: every `NNNN-name` file under a folder (and its sub-folders), sorted by number. Two files with the same number stop the build: their order would be a guess. **`jsFiles`** and **`cssFiles`** use it; the code map, the smoke test and this book's builder import them.

@@ "export function version()"
**`version()`**: the number in `VERSION = "onmyknees-vN"` in `sw.js`.

**`sources()`**: the template with the version filled in, all the CSS joined, all the script joined with the version filled in.

@@ "async function esbuild()"
**`esbuild()`**: find esbuild wherever it's installed; if it isn't, the build writes unminified rather than failing.

**`minify(js, css)`**: whitespace and syntax minification, names kept. The script is wrapped in a function while esbuild works on it, so it treats the names as one scope and can tidy them, then the wrapper is taken off again, leaving the names global as the app needs. The CSS is minified too, and a space after a custom property's colon removed (Prettier adds it; it means nothing).

@@ "export const page ="
**`page`**: the template with the CSS and script put in. (The replacements are functions, so a `$` in the code is never read as a special replacement pattern.)

@@ "function standalone(html, blank) {"
**`standalone(html, blank)`**: a copy that works opened from the phone's files: the manifest link removed, each icon put inside the page as base64 data. For the blank copy, `REQUIRE_PIN` turned to `false`, in either its written or minified form; if neither is found, the build stops rather than write a copy that would demand a PIN.

@@ "async function main() {"
**`main()`**: with `--check`, compare `index.html` with a fresh build (minified or unminified) and fail if neither matches; CI uses this to catch a hand edit. Otherwise write `index.html`, report its size and the file counts, and with `--copies` write the two copies to `dist/`.
