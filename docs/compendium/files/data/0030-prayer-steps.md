---
title: The eight steps and their icons
summary: The order of the morning prayer, and the SVG icon drawn for each step.
---
The structure of the prayer sheet: which steps, in which order, with which icon. See [[the-morning-prayer]]; the welcome chapter has a live example that draws them.

@@ ^
**`PR_ICONS`**: the drawings, as SVG on a 52 × 52 grid centred on 0,0 (the icon row's `<svg>` uses `viewBox="-26 -26 52 52"`). They carry three classes the stylesheet colours: `hp-o` (outer shape), `hp-i` (inner shape), `hp-c` (a line). Outlined when not yet said, copper when said, gold when all are said ([[src/css/0110-icon-row-and-swipe-box.css]]).

Six are the same drawings as Rose Garden of Mary's, so the same prayer looks the same in both apps:

| Key | Drawing | Step |
|---|---|---|
| `cross` | A cross in a circle | Sign of the Cross |
| `book` | An open book with lines of text | Today's Scripture |
| `rings` | Two interlocked wedding rings with a diamond (drawn for this app) | Prayer for My Marriage |
| `heart` | A heart with a smaller one inside (drawn for this app) | Today I Will… |
| `hands` | Praying hands in a circle | Our Father |
| `rose` | Five outer and five inner petals and a curl | Hail Mary |
| `trinity` | A cross (the Glory Be's icon in Rose Garden; the key's name is older than the drawing) | Glory Be |
| `family` | Three hearts: Jesus, Mary and Joseph | Closing |

The rings use `fill-rule="evenodd"`, which makes each ring's inner circle a hole. The rose and the three hearts are built by small functions run once, when the file loads, rather than written out.

@@ PR_STEPS
**`PR_STEPS`**: the eight steps in order. Each has an `id` (which [[stepBody]] uses to fill in the words), an `icon` key into `PR_ICONS`, and the `title` shown in the next-prayer box and read out by screen readers.

@@ PR_N
**`PR_N`**: how many steps there are (8). Everything that counts steps uses it, so a ninth step needs no other change here.
