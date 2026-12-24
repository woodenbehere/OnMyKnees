---
title: Lint settings
summary: Every top-level name counts as defined, and the rules that catch real mistakes.
---
@@ ^
The script files share one scope, so a name defined at the top of any file is defined in all of them. The linter is told so: browser names from `tools/browser-globals.json` (read-only), and the app's own names from `tools/globals.json` (written by [[tools/codemap.mjs]]).

@@ "export default ["
The rules: undefined names, duplicate keys and cases, assigning a thing to itself, comparisons that can never be true. No style rules: Prettier handles formatting. Unused-disable warnings are off, so the comment on the known bug in [[clearAll]] passes.
