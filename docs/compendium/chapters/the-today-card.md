---
title: The today card and “Today I will…”
summary: The dawn scene drawn in SVG, the card's words and buttons, choosing a resolution, and the gentle note.
shots: 390-light-1-home, 390-light-7-calendar-day
---
The first card on the home screen is about this morning: the day's theme in large letters, the Scripture reference, a picture of dawn, whether you've prayed, and the buttons to pray or mark it ([[drawToday]]).

## The dawn

The picture is drawn fresh by [[dawnSvg]] as an SVG, 320 × 170 units, so it's sharp on any screen and needs no image file:

| Layer | What it is |
|---|---|
| Sky | A top-to-bottom gradient in three colours, `--sky1` to `--sky3`, from deep blue to a warm horizon |
| Stars | Eight small white dots, visible before you've prayed, gone once you have |
| Sun | A soft glow, 14 rays fanning over the top half, and the gold disc |
| Hills | Two curves, the far one lighter (`--hill2`), the near one darker (`--hill`) |
| Cross | Two rounded rectangles on the near hill, in the hill's colour, so it stands as a silhouette |

**Before you pray**, the sun sits 38 units lower, half behind the hills, with no rays, and the stars are out: "Kneel, make the Sign of the Cross, and begin." **Once the morning is counted**, the sun is up, the rays show and gently pulse (their opacity breathes between 85% and 55% over 6 seconds), and the stars have faded: "Go in peace, and love her well today."

The sky and hill colours are CSS variables, so the dawn is lighter in light mode and a deeper night in dark mode, without the drawing knowing which.

```try
id: dawn
title: The dawn, before and after you pray
kind: art
show: dawnSvg
ideas: Raise the waiting sun higher: change `${risen ? 0 : 38}` to `${risen ? 0 : 20}` | Give the sun more rays: change `length: 14` to `length: 22` and `/ 13` to `/ 21` | Make the cross taller: change `height="76"` to `height="90"` and `y="50"` to `y="36"`
---
svg(dawnSvg(false), { width: 320, caption: 'Before you pray: the sun waits at the horizon' });
svg(dawnSvg(true), { width: 320, caption: 'Once you have prayed: it has risen' });
```

When you finish, you see the sun come up: [[addDay]] marks today's sunrise as waiting, the card is drawn with the sun still at the horizon, and [[riseSun]] raises it a moment later, so the 1.4-second transition in [[src/css/0120-on-my-knees.css]] plays. If the prayers or a new medal are covering the card, it waits until you close them. (Until v13 the card was redrawn with the sun already up, and the transition never played.)

## The card's words and buttons

- **Today · Thursday, December 24**, then the passage's theme ("Honor her") and "Today's Scripture: 1 Peter 3:7".
- Status: "Not yet prayed today", or a gold check with "Prayed this morning at 6:42 AM" (finished in the app) or "Marked prayed today".
- **Pray this morning's prayers** opens the prayer sheet. Next to it, **Mark today prayed** (if not yet) or **Unmark today** (if so, after a confirm).
- **Write a reflection** (or **View today's reflection**) and **See today**, which opens today in the calendar's day pop-up.

## "Today I will…"

The second card holds one small resolution for the day ([[drawResol]]):

- **Not chosen yet**: "Choose one small thing to do for her today", the eight suggestion chips from [[RESOLUTIONS]], and **Write my own**.
- **Chosen**: the resolution in italics, with **Choose another** (clears it, and the chips come back) and **Edit**.
- **Write my own / Edit** turns the card into a text box with **Cancel** and **Save**. Saving an empty box clears the resolution.

The same chips appear inside the prayer sheet at step 4. Both sets work through one listener on the whole page ([[home/0210-today-i-will.js]]): each chip carries the day it's for (`data-rk`), so a chip in the sheet for a past day sets *that* day's resolution. [[setResol]] saves, redraws the home screen and, if the sheet is open, redraws it in place.

The resolution is shown at step 4 of the prayers, in the list of **Recent Resolutions** (with a gold check on mornings that were also prayed), in the calendar's day pop-up, and at the top of the reflections notepad. Two achievements count them.

## The gentle note

Between the cards, a note appears on mornings you haven't prayed yet ([[drawDailyNote]]):

| Situation | The note |
|---|---|
| Prayed yesterday, 2 or more in a row | "You've prayed 4 mornings in a row. Whenever you're ready, kneel and begin." |
| Last prayed 2 or more days ago | "Your last morning prayer was Sunday, December 20. Missed days happen to everyone, and God is glad whenever you return. Kneel and begin again today." |
| Prayed today, never prayed, or only yesterday after a gap | No note |

It's written to encourage, never to scold.
