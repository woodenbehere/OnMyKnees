---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-9-home-sample-history
---
This compendium is a companion to **On My Knees**. It holds every line of the app's code and explains what it does, from the first Sign of the Cross in the prayer sheet to the medal for a year of mornings in a row.

It's built from the app's own source files each time the app is released, so the code you read here is always the code running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows a morning with the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | The saved data, how a "day" is counted, and how the home screen is drawn. |
| 📜 **The words** | The prayers, the 27 Scripture passages in two Bibles, the "Today I will…" suggestions, and the eight steps with their icons. |
| 🙏 **Praying** | The prayer sheet: the icon row, the next-prayer box, swiping, picking up where you left off, the game controller, and finishing a morning. |
| 🌅 **Tracking** | The dawn on the today card, "Today I will…", streaks and the calendar, reflections, and the 23 achievements. |
| 🔒 **Around the app** | Pop-ups, the PIN lock, backups, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, one column or two, and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `setStep` anywhere to see where it's defined and who uses it. The list of a file's functions (the ☰ button above the code) jumps straight to one.

Screenshots taken by the smoke test sit beside the code that draws them. The history in them is made-up sample data: the "Today I will…" lines are the app's own built-in suggestions, and nothing in them is anyone's real prayer life.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number, a colour or a step, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release (the names link to it). **Below `Try it`** is a little code that uses it and shows the result: a drawing, a table, a chart, or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists every example and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved prayers, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.

Here is one to start with: the eight icons of the morning prayer, the row at the top of the prayer sheet. Each is a small SVG drawing on a 52 × 52 grid centred on 0,0. The colours come from the classes: `hp-o` is the outer shape, `hp-i` the inner one, `hp-c` a line.

```try
id: first-edit
title: Your first edit: the eight prayer icons
kind: art
show: PR_ICONS, PR_STEPS
ideas: Make the Sign of the Cross's circle smaller: change `r="23"` to `r="18"` | Give the rose six petals: change both `k < 5` to `k < 6`, and `72` to `60` | Move the diamond on the wedding rings to the left ring: change `M8,-12` to `M-8,-18`
---
const one = s => `<svg viewBox="-26 -26 52 52" width="52">${s}</svg>`;
for (const st of PR_STEPS) svg(one(PR_ICONS[st.icon]), { width: 70, caption: st.title });
// the row as it looks partway through: three said, the rest still to pray
const row = PR_STEPS.map((st, i) => `<g class="${i < 3 ? '' : 'pr-off'}" transform="translate(${i * 56},0)">${PR_ICONS[st.icon]}</g>`).join('');
svg(`<svg viewBox="-28 -28 448 56" width="448">${row}</svg>`, { caption: 'Three prayers said' });
const gold = PR_STEPS.map((st, i) => `<g class="pr-gold" transform="translate(${i * 56},0)">${PR_ICONS[st.icon]}</g>`).join('');
svg(`<svg viewBox="-28 -28 448 56" width="448">${gold}</svg>`, { caption: 'All eight said: the row turns gold' });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **Optimizations & corrections** lists problems and ideas found while writing this book. They are listed, not fixed: each says where it is and how it could be fixed.
