---
title: Live example check
summary: Runs every live example in Chrome with each of its inputs.
---
@@ ^
Runs each example the way a reader's phone would, with each input button. Fails if one throws, shows nothing, runs out of time or draws an empty picture. `--shots` saves a picture of each.

@@ "const ROOT = path.resolve(__dirname, '..'),"
Finds Chrome, serves the compendium locally, opens each example's page and reads the result.
