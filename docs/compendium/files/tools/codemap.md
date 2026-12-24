---
title: The code map
summary: Writes CODEMAP.md and the list of names the linter treats as defined.
---
@@ ^
For each script file, in run order: parse it with acorn and note its title (the first line of its opening comment), its length, and every top-level name (functions, `const`, `let`, and names unpacked from objects).

@@ "const byFolder = new Map();"
Group the files by folder, with the one-line descriptions from `tools/folders.json`.

@@ "let md = "
Write CODEMAP.md: how the code is laid out, a table per folder, the stylesheets, and every name A to Z with a link to its line.

@@ "fs.writeFileSync(path.join(ROOT, 'CODEMAP.md'), md);"
Save CODEMAP.md and `tools/globals.json`, the names [[eslint.config.mjs]] treats as defined in every file.
