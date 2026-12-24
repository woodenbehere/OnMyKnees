---
title: Starting the app
summary: A new day, locking after two minutes away, then drawing the screen and showing the PIN screen.
---
The last file, because everything it calls must already exist.

@@ ^
The file's title, and the two things watched: **`hiddenAt`**, when the app went into the background, and **`shownDay`**, the day the screen was drawn for.

@@ "document.addEventListener('visibilitychange', () => {"
When the app goes into the background, note the time. When it comes back: if the date has changed, go back to this month and redraw (a new morning); if it was away more than **2 minutes** and there's a PIN, lock.

@@ "setInterval(() => {"
Once a minute, the same new-day check, for a phone left open on the screen past midnight.

@@ "$('appVersion').textContent = 'v' + APP_VERSION;"
The version in the footer.

@@ "evalBadges(false);"
Work out the achievements quietly (nothing pops up at start-up).

@@ "render();"
Draw the home screen.

@@ "if (pinRec || REQUIRE_PIN) lock();"
Show the PIN screen if there's a PIN or one is required; otherwise make sure it's hidden and the page usable.

@@ "$('noJsNote').hidden = true;"
The PIN screen carries a note for previews that can't run the app (opening the file from Messages or Mail on an iPhone). If this line runs, the script works, so hide it.

@@ "if ('serviceWorker' in navigator && (location.protocol === '"
Register the service worker ([[sw.js]]) once the page has loaded, on a real web address only; failures are ignored (the app works without it, just not offline).

@@ "try {"
Ask the browser to keep this site's storage even when space is short. Installed apps are usually granted it; it's the best the app can do short of a backup.
