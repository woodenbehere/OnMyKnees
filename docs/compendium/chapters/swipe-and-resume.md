---
title: Swiping, and picking up where you left off
summary: How a swipe is told from a scroll, why progress is saved on every step, and how reopening lands the icons exactly 4 px under the header.
shots: 390-light-4-prayers-resumed
---
## Swiping the prayer box

The next-prayer box follows your finger: drag it left to say Amen, right to go back. The work is in [[prayers/0730-swipe-and-keys.js]], three touch listeners on the sheet's body:

1. **touchstart**, on the box with one finger: remember where it started.
2. **touchmove**: once the finger has moved more than **8 px** either way, decide once whether it's a sideways drag (more across than down) or a scroll. Only a sideways drag moves the box, at half the finger's speed, fading towards half opacity.
3. **touchend**: the box springs back (a 0.2 s transition). If the drag was sideways and at least **50 px**, it's a step: left is forward, right is back.

Deciding once, at 8 px, is what lets you scroll a long prayer by dragging up and down on it without it ever counting as a swipe. The box's CSS has `touch-action: pan-y`, which tells the browser vertical drags are its own to scroll, and sideways ones are the app's.

```try
id: swipe-rule
title: Swipe or scroll? The 8 px and 50 px rules
kind: rules
ideas: Make a swipe need a longer drag: change `50` to `80` | Decide sooner: change both `8` to `4` and see which short drags now count
---
// The same rule as the touchmove and endSwipe listeners, written out to try on finger movements.
function verdict(moves) {
  let horiz = null, dx = 0;
  for (const [x, y] of moves) {
    if (horiz === null && (Math.abs(x) > 8 || Math.abs(y) > 8)) horiz = Math.abs(x) > Math.abs(y);
    if (horiz) dx = x;
  }
  if (!horiz) return horiz === null ? 'a tap (never moved 8 px)' : 'a scroll';
  if (Math.abs(dx) < 50) return 'springs back (under 50 px)';
  return dx < 0 ? 'Amen: next prayer' : 'Back one prayer';
}
const cases = [
  ['Short tap', [[2, 1]]],
  ['Long drag left', [[-10, 2], [-40, 4], [-90, 6]]],
  ['Drag right', [[12, 0], [70, 3]]],
  ['Drag left, too short', [[-12, 1], [-35, 2]]],
  ['Scroll down the prayer', [[2, 12], [5, 60], [-80, 140]]],
  ['Starts down, then sideways', [[3, 10], [-120, 14]]],
];
table(cases.map(([name, m]) => [name, m.map(p => p.join(',')).join(' → '), verdict(m)]), ['Movement', 'Finger at (px)', 'Result']);
```

The last case shows why the decision is made once: a drag that starts downwards stays a scroll even if it wanders sideways later.

On a computer, **← and →** do the same as swiping, unless a box is being typed in or the confirm box is open.

## Saving progress on every step

Every step is saved the moment it happens, by [[stepState]], under its own key (`onmyknees-data-step`):

```js
{ day: "Thu Dec 24 2026", d: { "2026-12-24": 4 } }
```

`day` is the date the progress belongs to. [[stepMap]] throws the whole thing away when the date changes, so yesterday's half-said prayers never come back: each morning starts at the Sign of the Cross. Because it's saved on every tap and swipe, the place survives closing the sheet with ×, switching to another app, or the phone closing the app completely.

## Picking up where you left off

[[openPrayers]] draws the sheet, scrolls to the top, then calls [[resumePlace]]:

| Where you were | Reopening… |
|---|---|
| Not started today | opens at the top |
| Partway (1 to 7 said) | jumps straight to the icon row, 4 px under the header, so the next prayer is right there |
| All 8 said, not finished | jumps to the finish box |
| Morning counted | opens at the top |

!shot 390-light-4-prayers-resumed | Reopened after four steps: the icons sit just under the header, and the box shows the Our Father

The jump is instant, not a smooth scroll, so you don't watch the prayers fly past. It waits one frame (`requestAnimationFrame`) so the sheet has been laid out before anything is measured.

### Room to scroll

A sheet can only scroll as far as its content reaches. On a tall screen, or near the end, the icon row may not be able to reach the top: there isn't enough below it. So [[resumePlace]] grows an empty **spacer** at the bottom of the sheet (`#praySpacer`) until there is.

The measure has to be taken from where the content really ends, which is the top of the spacer: the sheet's `scrollHeight` is never less than its own height, so on a short page it says nothing about how much is really there. (Rose Garden of Mary used `scrollHeight`; it works there because its prayers are always longer than the screen.) The sheet also has a fixed height of 92% of the screen, so the measure can't change under it.

```try
id: resume-spacer
title: How much spacer is needed
kind: logic
inputs: iPhone, early step = 0 | iPhone, all said = 1 | Unfolded, early step = 2
ideas: Land the row flush with the header: change `- 4` to `- 0` | Take out the spacer (set `spacer` to 0) and see where the row can actually reach
---
// The arithmetic of resumePlace, with sizes measured in the app (px; with the fallback fonts, so a little different on a phone).
const S = [
  { name: 'iPhone 390 × 844, row after step 2', sheet: 776, head: 92, targetTop: 193, contentEnd: 1292 },
  { name: 'iPhone, all said: the finish box', sheet: 776, head: 92, targetTop: 445, contentEnd: 642 },
  { name: 'Unfolded 884 × 1104, row after step 5', sheet: 1016, head: 60, targetTop: 161, contentEnd: 607 },
][input];
const top = Math.max(0, S.targetTop - S.head - 4);           // where the sheet must scroll to
const spacer = Math.max(0, Math.ceil(top + S.sheet - S.contentEnd));
const reach = Math.max(0, S.contentEnd + spacer - S.sheet);   // the furthest the sheet can then scroll
table([[S.name, top, spacer, reach, reach >= top ? 'yes' : 'no']], ['Screen', 'Scroll to', 'Spacer', 'Can scroll to', 'Reaches?']);
```

[[redrawKeepingPlace]], used when something changes while the sheet is open (choosing a resolution in step 4, switching Bibles), redraws without any of this: it keeps the scroll exactly where it was.
