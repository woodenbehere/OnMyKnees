Found by hand while writing this book. Each says where to look and what could be done. None of them has been fixed yet: they're listed so they can be fixed deliberately, one at a time.

## [high] [Data safety] Clearing history, and "Forgot PIN?", stop partway
[[clearAll]] in [[app/0930-pin-lock.js]] still calls `saveSec()`, a function removed in v2 when the prayer sections became the icon row (its job moved to [[stepState]]). The call throws, so everything after it in `clearAll` never runs, and nor does anything after `clearAll` in the code that called it. Checked in a browser:

- **Clear history → PIN**: the PIN screen stays up, still saying "Clear all history?". Storage isn't touched, and reopening the app shows everything. But the history *in memory* is already empty: tap **Cancel**, then mark a day or choose a resolution, and that save writes the empty history over the real one.
- **Forgot PIN? → Erase and start over**: storage is erased first, then the screen is left on "Enter your PIN" with no PIN set and the erase choices still showing. Reloading gets you to "Create a 4-digit PIN".
- **Clear history** in the blank copy without a PIN: the confirm box closes and nothing appears to happen (and the same Cancel-then-save risk applies).

**Fix:** replace `saveSec();` with saving the progress the way [[stepState]] does: `try { localStorage.setItem(LS_KEY + '-step', JSON.stringify(secState)); } catch (e) {}`. In the **Forgot PIN?** handler ([[app/0940-pin-and-history-buttons.js]]), remove `LS_KEY + '-step'` instead of the old `-sec` key. Then remove the `eslint-disable` comment, and add a smoke-test step that clears history and checks the numbers go to 0.

## [medium] [Data safety] Restoring a backup replaces everything without asking
**Restore a backup** ([[app/0910-backup.js]]) replaces the whole history the moment a valid file is chosen. Choosing an old backup by mistake loses every morning since it was made, with no way back. Rose Garden of Mary asks first (v40), saying how many mornings, resolutions and reflections are in the file and on the phone.

**Fix:** port Rose Garden's confirmation: count both, show them in [[confirmBox]], and restore only on **Restore**. Skip the question when the phone has no history yet.

## [medium] [Data safety] No reminder to save a backup
The history lives only in this phone's browser storage, and [[pin-backup-offline]] explains how it can be lost. The app never suggests a backup. Rose Garden of Mary shows a gentle reminder once there's a week of history and every 30 days after a backup.

**Fix:** port Rose Garden's backup reminder, remembering when the last backup was saved.

## [low] [Look] The sunrise never animates
The sun has a 1.4 s transition ([[src/css/0120-on-my-knees.css]]) so it can rise when you finish, but [[drawToday]] replaces the whole picture with a new one already drawn risen, so there's no change for the transition to animate. Checked in a browser: the sun is at its risen position from the first moment.

**Fix:** when today has just been counted, draw the dawn not risen, then add the risen state on the next frame (`requestAnimationFrame`), for example by toggling a `risen` class and moving the sun's offset from the inline style into CSS.

## [low] [Calendar] St. Joseph in Holy Week
The *Husband of Mary* medal ([[earnedDates]]) accepts March 19, or March 20 when the 19th is a Sunday. In years when March 19 falls in Holy Week, the solemnity moves to the Saturday before Palm Sunday instead (as in 2008, to March 15), and the app won't recognise that day.

**Fix:** work out Easter for the year; if March 19 is between Palm Sunday and Easter, accept the Saturday before Palm Sunday. Rare, so low priority.

## [low] [Wording] "Before Sunrise" means before 7 AM
The medal is called *Before Sunrise*, but the rule ([[isEarly]]) is a fixed 7 AM, which is before sunrise in winter and well after it in summer. The hint says "before 7 in the morning", so it isn't misleading, just loosely named.

**Fix:** rename it *Before 7 AM* (matching the number on the home screen), or leave it as a poetic name.

## [low] [Pop-ups] Closing the confirm box by Escape or a tap outside skips "Keep it"
The confirm box's cancel callback only runs from **Keep it** ([[ui/0400-confirm-box.js]]). Closed by Escape or a tap on the dimmed area ([[ui/0800-overlays-toast-celebration.js]]), it doesn't run, so unmarking from a calendar day and then tapping outside leaves you on the home screen instead of back on the day.

**Fix:** when the confirm overlay is closed any other way, run the same code as **Keep it**.

## [low] [Install] The Install button shows where installing may not be possible
On browsers other than Safari on iPhone that never offer an install prompt (Firefox on a computer, for example), [[app/0920-install.js]] still shows **Install** after 2.5 seconds, with steps that may not exist in that browser.

**Fix:** show the button only when `beforeinstallprompt` arrives or on iOS; or keep it, but say "if your browser offers it" in the steps.

## [low] [Tidiness] Styles nothing uses
About forty style rules are left from the apps these stylesheets were adapted from: collapsible sections ([[src/css/0061-old-prayer-sections.css]], [[src/css/0100-old-section-gold.css]]), an intentions journal ([[src/css/0083-unused-journal.css]]), history lists, bars and chips, Rosary roses on medals, an English | Latin switch, prayers in centred lines, and single classes like `.intent-text`, `.count-text`, `.cal-d.p2`, `.cal-d.early`, `.kneel-note`, `.cross-mark`. They do nothing, but they make the stylesheets longer and harder to read.

**Fix:** delete them, then compare the smoke test's screenshots before and after (they should be identical).

## [low] [Tidiness] Names from the sections era
The progress through the prayers is still called `secState` and cleared by `clearSecGold` ([[prayers/0720-progress.js]]), names from when the prayers were sections that turned gold. [[setStep]] takes a `viaSwipe` argument that nothing reads.

**Fix:** rename to `stepProgress` and `clearSteps`, and drop `viaSwipe`.

## [low] [Efficiency] Achievements are saved even when nothing changed
[[evalBadges]] calls [[save]] every time, including at every start-up, rewriting the whole history and changing `updatedAt` when no medal changed.

**Fix:** remember whether anything was added, changed or removed, and save only then.
