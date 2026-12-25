---
title: The PIN, backups, installing and offline
summary: What the PIN protects and what it doesn't, how backups work, installing to the home screen, the service worker, and theme.
shots: 390-light-0-pin
---
## The PIN lock

!shot 390-light-0-pin | The first visit: create a 4-digit PIN

The app opens on a PIN screen ([[app/0930-pin-lock.js]]). On the very first visit it asks you to **create** a 4-digit PIN and type it again to **confirm**; after that it asks you to **enter** it.

| Mode | When | Cancel shown? |
|---|---|---|
| `create`, then `confirm` | No PIN yet, or after **Change PIN** | Only when changing, or in the blank copy |
| `enter` | Opening the app; **Lock** (🔒 in the header); 2 minutes in the background | No, but **Forgot PIN?** is |
| `change` | **Change PIN**: enter the current one first | Yes |
| `clear` | **Clear history**: the PIN confirms the wipe | Yes |

While the lock is up, the page behind it is made `inert` (no taps or keyboard reach it) and every pop-up is closed. Typing on a keyboard works as well as the keypad. A wrong PIN shakes the dots; after three, the message softens to "Incorrect PIN. Take your time."

### What it protects

The PIN is saved as a **salt and a hash**, never the digits: [[hashPin]] mixes the PIN with a random salt and runs it through [[h53]], a fast 53-bit hash. Someone reading the phone's storage sees only `{ salt: "k3j9xq2a", hash: "1x2y3z…" }`.

But there are only 10,000 four-digit PINs, and a fast hash tries them all in a blink:

```try
id: pin-hash
title: Why a 4-digit PIN is a privacy screen, not a safe
kind: logic
show: h53, hashPin
ideas: Try a 6-digit PIN: change `10000` to `1000000` and `padStart(4` to `padStart(6` | Hash the same PIN with two different salts and compare
---
const salt = 'k3j9xq2a', saved = hashPin('2718', salt);
print('Stored: salt ' + salt + ', hash ' + saved + ' (the digits themselves are never saved)');
const t0 = Date.now();
let found = null;
for (let i = 0; i < 10000 && !found; i++) {
  const pin = String(i).padStart(4, '0');
  if (hashPin(pin, salt) === saved) found = pin;
}
print(`Every possible PIN tried in ${Date.now() - t0} ms: it was ${found}.`);
```

And the history itself isn't locked at all: it sits in storage as plain text. So the PIN keeps someone who picks up your phone from opening the page and reading your resolutions and reflections. It does not protect against someone who can read the phone's storage directly. That's the right trade-off for an app like this, but worth knowing.

### Forgetting it

A forgotten PIN can't be recovered. **Forgot PIN?** offers **Erase and start over**: it deletes the PIN, the history and today's progress, and asks for a new PIN, so a backup is the way back.

## Clearing history

**Clear history** (in red, under the cards) deletes every prayed morning, resolution, reflection and achievement. With a PIN set, the PIN screen asks for it, saying exactly what will be deleted, so a stray tap can't wipe anything. In the blank copy without a PIN, a confirm box asks instead.

Until v13 this stopped partway: [[clearAll]] called a function removed in v2. It's fixed, and the smoke test now clears the history and checks everything is back to 0.

## Backups

- **Save a backup** downloads `on-my-knees-backup-2026-12-24.json`: the whole of `state`, as readable JSON. Not the PIN, the theme or today's progress.
- **Restore a backup** reads such a file. It checks the file has a `days` object (otherwise: "That file isn't an On My Knees backup"). If the phone already has history, it asks first, saying what each holds: "The backup (saved Thu, Dec 4, 2026) has 40 mornings and 21 resolutions. It will replace everything on this phone now: 52 mornings, 30 resolutions and 4 reflections." Only **Replace** restores; it replaces rather than merges, then works out the achievements again and redraws ([[app/0910-backup.js]]).
- **The reminder.** Once there's a week of mornings, a gentle note under the header suggests a backup: at once if you've never saved one, then 30 days after each. **Later** quiets it for a week ([[app/0915-backup-reminder.js]]).

## Installing

Installed to the home screen, the app opens full-screen like any other, with the sunrise-and-cross icon. [[app/0920-install.js]] shows an **Install** button in the header (only on a real web address, and not once installed):

- On Android, Chrome offers its own install prompt (`beforeinstallprompt`); the button opens it.
- On an iPhone there's no such prompt, so the button shows three steps: Share, **Add to Home Screen**, **Add**.
- Elsewhere, a browser that never offers to install gets no button.

## Offline: the service worker

[[sw.js]] is a small script the browser keeps running beside the page. On the first visit it saves the page, the manifest and the icons in a cache named after the version (`onmyknees-v11`). Then:

| Request | Strategy |
|---|---|
| The page itself | **Network first**: fetch it (so updates show), keep a copy; offline, use the copy |
| The app's own files, and the Google Fonts | **Cache first**: answer from the cache at once, and refresh the cache in the background |
| `compendium/` | Left alone: this book has its own service worker |

A new version has a new cache name, so on activation the old cache is deleted, and `skipWaiting` / `clients.claim` make the new worker take over straight away.

## Light and dark

The theme button cycles **Auto → Light → Dark** ([[app/0900-theme.js]]). Auto follows the phone's setting; Light and Dark set `data-theme` on the page, which the stylesheets read. See [[styles-and-themes]].
