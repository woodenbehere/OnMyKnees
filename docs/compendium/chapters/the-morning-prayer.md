---
title: The prayer sheet
summary: How the sheet is built, what the icon row's colours mean, how a step moves on, and how a morning is finished or unmarked.
shots: 390-light-2-prayers-start, 390-light-3-prayers-today-i-will, 390-light-5-prayers-all-said
---
**Pray this morning's prayers** opens the prayer sheet: a panel that rises from the bottom edge over the home screen (it appears at once, without an animation), with a header (title, the **DR | WEB** switch, **a | A** text size, ×) and, under it, three things:

1. **The icon row**: the eight steps, one icon each ([[drawSteps]]).
2. **The next-prayer box**: the step you're on, its words, and **‹ Back** and **Amen ›** buttons.
3. **The finish box**: "Finish this morning's prayers" with the **Amen. Prayers finished** button, or, once counted, "This morning's prayers are complete" with **Unmark this day** ([[doneBox]]).

!shot 390-light-2-prayers-start | The sheet when it opens: the Sign of the Cross is the current step

## One number: how many are said

The whole sheet hangs on one number per day: **how many steps are said**, from 0 to 8. [[stepCount]] reads it; [[stepState]] writes it (and saves it at once, see [[swipe-and-resume]]). The box always shows step number *count + 1*, the next one to pray.

| Count | Icon row | Next-prayer box |
|---|---|---|
| 0 | Sign of the Cross circled (current), the rest outlined | Sign of the Cross, 1 of 8 |
| 3 | Three copper, Today I Will… circled | Today I Will…, 4 of 8 |
| 8 | All eight gold | "All prayers said", with ‹ Back |
| (day counted) | All eight gold | "All prayers said… Thanks be to God." |

A counted day always reads as 8, whatever was saved, so a morning finished yesterday or marked prayed from the calendar shows gold.

```try
id: icon-row-states
title: The icon row at each count
kind: art
show: PR_STEPS
pull: PR_ICONS
inputs: Not started = 0 | Three said = 3 | Seven said = 7 | All said = 8
ideas: Show the current step a different way: change `'pr-off'` for the current icon to `''` | Make the row shorter for a phone: change `56` to `50`
---
const c = input, all = c >= PR_N;
const row = PR_STEPS.map((st, i) => {
  const cls = all ? 'pr-gold' : i < c ? '' : 'pr-off';
  const ring = !all && i === c ? `<circle r="27" fill="none" stroke="var(--marian)" stroke-width="2" stroke-dasharray="3 3"/>` : '';
  return `<g class="${cls}" transform="translate(${i * 56},0)">${ring}${PR_ICONS[st.icon]}</g>`;
}).join('');
svg(`<svg viewBox="-30 -30 452 60" width="452">${row}</svg>`, { caption: all ? 'All eight said: gold' : `${c} said; the dashed ring marks “${PR_STEPS[c].title}”, the step in the box` });
```

The real app marks the current step with a soft blue disc behind it rather than a ring; the colours come from [[src/css/0110-icon-row-and-swipe-box.css]].

## Moving on

Every way of moving goes through [[setStep]]:

| You… | Count becomes |
|---|---|
| tap **Amen ›**, swipe left, press → or ✕ on a controller | count + 1 |
| tap **‹ Back**, swipe right, press ← or ○ | count − 1 |
| tap an icon you haven't reached, or one already said | that icon's number + 1 (said up to and including it) |
| tap the **last** said icon | that icon's number (it's taken back) |

[[setStep]] keeps the count between 0 and 8, saves it, and redraws the row and box. A step forward makes the newly said icon **pop** (a quick grow, `@keyframes prpop`). If the row has scrolled out of view, or sits low on the screen, it scrolls smoothly so the icons are just under the header again. When the eighth step is said, it scrolls the **Amen. Prayers finished** button into view.

!shot 390-light-3-prayers-today-i-will | Step 4: the eight suggestions are in the box, and tapping one chooses it

## Finishing a morning

**Amen. Prayers finished** ([[bindDone]]) calls [[addDay]] with `src: 'app'` and the Bible showing, sets the count to 8, redraws, and says "Prayers finished. Thanks be to God." [[addDay]] saves, redraws the home screen (the sun rises), and checks achievements, so the *First Morning* medal pops up then.

The finish button is always there, so a morning can be counted without tapping through every step, the same as **Mark today prayed** on the home screen. Only the record differs: finished here it says "Prayed this morning at 6:42 AM"; marked, "Marked prayed today".

!shot 390-light-5-prayers-all-said | All eight said: the row is gold and the finish button is next

## Unmarking

Once a day is counted, the sheet won't let the steps change (a tap or a swipe back says "Unmark the day to change its prayers"). **Unmark this day** asks first, then [[unmarkDay]] deletes the day, clears its progress ([[clearSecGold]]) so it starts again from the Sign of the Cross with no gold, and redraws everything.

## A past morning

From the calendar, **Open this day's prayers** opens the same sheet for that day: the header says the date and "Praying for a past morning", step 2 shows that day's passage, and finishing counts *that* day, stamped at noon. Its progress is kept only until midnight, like today's.
