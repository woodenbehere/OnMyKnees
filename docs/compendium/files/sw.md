---
title: The service worker
summary: Offline after the first visit, network first for the page, and the one place the version lives.
---
See [[pin-backup-offline]]. Registered by [[app/0950-start-up.js]].

@@ ^
**`VERSION`**: the cache's name and the app's version. The build reads the number from here for the footer; [[tools/version.mjs]] raises it. **`CORE`**: what to save on the first visit: the page, the manifest and the icons.

@@ "self.addEventListener("install""
**install**: save `CORE` in the new cache, then take over at once instead of waiting for every open tab to close (`skipWaiting`).

**Activate**: delete this app's own older caches (names starting `onmyknees-v`, checked by **`OWN_CACHE`**), and take charge of open pages straight away (`clients.claim`). All the Parden Web Apps share one address, `woodenbehere.github.io`, and so one set of caches; clearing only its own means an update to this app no longer deletes the other apps' offline copies, or the Code Compendium's.

@@ "self.addEventListener("fetch""
**fetch**, for every request the page makes (only `GET`s):

- **This book** (`compendium/`) is left to its own service worker.
- **The page**: network first, so a new version shows as soon as there's a signal; each fresh copy is saved; offline, the saved copy.
- **The app's own files and Google Fonts**: the saved copy at once if there is one, while a fresh one is fetched and saved for next time (*stale-while-revalidate*). Opaque responses (fonts from another site, which the browser won't let the page look into) are saved too.
- Anything else goes to the network as normal.
