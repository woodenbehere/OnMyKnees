---
title: The look
summary: Morning blue, dawn copper and gold; three type families; light and dark; one column or two; and how the stylesheets are ordered.
shots: 390-light-9-home-sample-history, 390-dark-9-home-sample-history, 884-light-9-home-sample-history
---
## The colours

Everything is coloured through CSS variables set at the top of [[src/css/0010-base-and-layout.css]]:

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | warm parchment `#f5f1ea` | night `#0e1320` | The page |
| `--paper` | `#fffdf9` | `#172031` | Cards and sheets |
| `--deep` | morning blue `#1f3a64` | `#9fbbe6` | Titles, primary buttons, prayed days |
| `--dawn` | dawn copper `#b5582f` | `#ee9a72` | Accents, today's ring, said icons, destructive links |
| `--gold` | `#c9a24a` | `#d7b462` | Finished things: the gold row, checks, medals |
| `--sky1–3`, `--hill`, `--hill2` | | | The dawn scene |

The copper is deep enough to be read as text on parchment; the dark-mode values are lightened so the same roles stay readable on night blue.

!shot 390-dark-9-home-sample-history | The same screen in dark mode

## Light, dark and Auto

The light colours are the default. Dark is applied in two ways, with the same values:

- `@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) { … } }`: the phone is in dark mode, and you haven't chosen Light.
- `:root[data-theme='dark'] { … }`: you've chosen Dark.

**Auto** removes `data-theme`, so the phone's setting decides. A few rules (the finish box's text, the calendar's prayed days) need both forms too.

## The type

| Family | Variable | Used for |
|---|---|---|
| Cormorant Garamond | `--f-display` | The title, card headings, the theme on the today card |
| EB Garamond | `--f-body` | Body text and the prayers |
| Jost | `--f-ui` | Buttons, labels, numbers |

They load from Google Fonts; the service worker keeps a copy for offline. Each list falls back to Garamond, Georgia or the system font if the fonts can't load.

## One column or two

On a phone the cards stack in one column, at most 560 px wide. From **640 px** (an unfolded foldable, a tablet, a computer) the page widens to 1040 px and the cards go into **two columns**: today, "Today I will…", the note and the numbers on the left; the calendar, recent resolutions and achievements on the right.

!shot 884-light-9-home-sample-history | Unfolded: two columns

Narrower phones get small adjustments: under 430 px the install button loses its word; under 380 px the title shrinks and the header wraps; under 360 px the buttons and numbers tighten. The prayer sheet's header wraps under 560 px, putting the DR | WEB and a | A controls on their own line with × staying top right.

## Prayer text size

**a | A** in the prayer sheet steps through six sizes, 85% to 175% ([[prayers/0760-bible-and-text-size.js]]). It sets one variable, `--ps`, on the sheet's body, and the prayer styles multiply their sizes by it (`font-size: calc(18.5px * var(--ps))`), so every kind of text in the box scales together. The choice is remembered.

## The stylesheets

The 29 files in `src/css/` are joined in number order, and **order matters**: when two rules style the same thing equally specifically, the later one wins. That's why [[src/css/0130-calendar-marks.css]], which paints prayed days morning blue, comes after [[src/css/0040-calendar.css]], which paints them pale copper (left from the app these styles were adapted from).

Several files hold styles nothing uses any more: collapsible sections, an intentions journal, Rosary roses on medals. They do no harm, but they make the stylesheets harder to read; they're listed on the [review list](#/issues).

## Motion

| Motion | Where |
|---|---|
| A said icon pops (grows from 70% to full size, 0.45 s) | [[src/css/0110-icon-row-and-swipe-box.css]] |
| The sun's rays breathe (6 s) once risen | [[src/css/0120-on-my-knees.css]] |
| A new medal spins in as it grows and fades in (from 30% and a quarter turn, 0.8 s) | [[src/css/0050-achievements.css]] |
| The PIN dots shake on a wrong PIN | [[src/css/0080-pin-lock.css]] |
| Sparks fall when a medal is earned | [[src/css/0170-celebration.css]] |

With *reduce motion* set on the phone, every animation and transition is turned off and no sparks are made.
