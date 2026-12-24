---
title: The version bump
summary: Raises the version in sw.js and rebuilds.
---
@@ ^
Reads the current number from `sw.js`, takes the next one (or the number given, which must be higher), writes it back into `onmyknees-vN`, and runs the build so the footer and `APP_VERSION` follow. A new number is also a new cache name, which is what makes installed apps update.
