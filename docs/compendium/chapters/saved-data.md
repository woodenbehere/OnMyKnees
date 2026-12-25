---
title: The saved data
summary: Everything the app remembers, where it keeps it, and which parts go into a backup.
---
The app remembers everything in the phone browser's **localStorage**: text stored per web address, on this phone only. Nothing leaves the phone.

## What's stored

| Key | What it holds | In a backup? |
|---|---|---|
| `onmyknees-data` | `state`: the history (below) | Yes, all of it |
| `onmyknees-pin` | The PIN's salt and hash, never the digits ([[app/0930-pin-lock.js]]) | No |
| `onmyknees-theme` | Auto, light or dark ([[app/0900-theme.js]]) | No |
| `onmyknees-data-bible` | `dr` or `web`, the Bible for the daily Scripture | No |
| `onmyknees-data-fs` | The prayer text size, 0 to 5 | No |
| `onmyknees-data-step` | How far you are in today's prayers ([[prayers/0720-progress.js]]) | No |
| `onmyknees-data-backup` | When the last backup was saved, and until when the reminder is put off ([[app/0915-backup-reminder.js]]) | No |

The last four are named by adding to `LS_KEY` (`LS_KEY + '-bible'`), which is why they read `onmyknees-data-…`.

## The history: `state`

```js
{ v: 1,
  days:        { "2026-12-24": { at: "2026-12-24T12:51:03.000Z", src: "app", bible: "dr", noon: false } },
  resolutions: { "2026-12-24": { text: "Thank her for something specific.", at: "…" } },
  reflections: { "2026-12-22": { text: "…", updatedAt: "…" } },
  badges:      { first: "2026-12-24T12:51:03.000Z" },
  updatedAt: 1766580663000 }
```

Everything is keyed by **day key** (`YYYY-MM-DD`, see [[days-and-dates]]), so "was this morning prayed?" is just `state.days[k]`.

| Field | Meaning |
|---|---|
| `days[k].at` | When it was counted. For a past day marked later, noon of that day, with `noon: true` so no time is shown and it can't count as "before 7 AM". |
| `days[k].src` | `app` if you finished the prayers here, `mark` if you marked it prayed without the app |
| `days[k].bible` | Which Bible was showing when you finished (for the *Both Bibles* achievement) |
| `resolutions[k]` | That day's "Today I will…", with when it was first chosen |
| `reflections[k]` | The reflection text and when it was last saved |
| `badges[id]` | When each achievement was earned. Worked out again from the history every time ([[evalBadges]]), so it can't go out of step |

## Loading and saving

[[core/0100-settings-and-saved-data.js]] loads `state` once, while the script starts. It accepts what it finds only if it has a `days` object, and lays it over a fresh [[blankState]], so a backup from an older version that lacks a field still gets it.

[[save]] writes the whole of `state` back as text after every change. It's small (a year of mornings is a few tens of kilobytes), so writing all of it is simpler and safer than writing pieces. If storage refuses, the app carries on and the change simply isn't kept.

## What's not saved with the history

- **Today's progress through the prayers** is kept apart, under its own key, and only for today: a new day starts from the Sign of the Cross. A morning that's been counted always shows all eight icons gold, whatever the progress key says.
- **The PIN** is apart so that restoring a backup can't change or remove it.

## Where the history can be lost

- Clearing the browser's site data, or uninstalling the app on some phones, removes localStorage. [[app/0950-start-up.js]] asks the browser to keep the storage (`navigator.storage.persist()`), which most browsers grant to an installed app, but a **backup** is the only real safeguard, which is why the app reminds you to save one.
- Restoring a backup replaces the history, after asking and saying what's in the file and on the phone.
