---
title: The prayers
summary: The prayers as lists of lines, and the eight suggestions for “Today I will…”.
---
The words of the morning prayer. Change them here; nothing else needs to change. See [[prayers-and-scripture]].

@@ ^
The file's title, and a banner for whoever opens it to edit the prayers: which texts are traditional, that the Scripture is verbatim from two public-domain Bibles, that the Prayer for My Marriage was written for this app and any line may be changed, and how a line is written.

@@ PRAYERS
**`PRAYERS`** holds each prayer as a list of `[who, text]` pairs: `'all'` for a line you pray, `'rub'` for a small grey instruction. [[lines]] turns a list into paragraphs.

- `signOfCross`: a rubric to kneel, then the words.
- `marriage`: the seven lines of the Prayer for My Marriage, from "Heavenly Father, I kneel before You" to "I ask this through Christ our Lord. Amen."
- `resolveRubric`: a single string, not a list: the instruction shown at step 4.
- `ourFather`, `hailMary`, `gloryBe`: the traditional texts, two lines each.
- `closing`: "Holy Family of Nazareth, pray for us.", a rubric, and the Sign of the Cross.

Long lines are wrapped over several lines by Prettier; the brackets show where each `[who, text]` pair begins and ends.

@@ RESOLUTIONS
**`RESOLUTIONS`**: the eight suggestions shown as chips on the "Today I will…" card and at step 4. They're small and concrete on purpose: something you can actually do today. Changing, adding or removing one changes the chips everywhere.
