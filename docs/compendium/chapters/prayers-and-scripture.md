---
title: The prayers and the Scripture
summary: Where the words live, how a prayer is written as lines, the 27 passages in two Bibles, and the eight suggestions for “Today I will…”.
---
All the words the app prays are in [[data]], apart from the code, so they can be changed without touching anything else. The README points there under *Where to change things*.

## A prayer is a list of lines

Each prayer in [[PRAYERS]] is a list of `[who, text]` pairs:

| `who` | Shown as |
|---|---|
| `all` | A line you pray, in the prayer's text size |
| `rub` | A *rubric*: a small grey instruction, such as "Kneel, and make the Sign of the Cross." |

[[lines]] turns a list into paragraphs (`<p class="ln">` or `<p class="rub">`), escaping the text on the way.

| Prayer | Where it comes from |
|---|---|
| Sign of the Cross, Our Father, Hail Mary, Glory Be | The traditional English texts |
| Prayer for My Marriage | Written for this app (the file says so, and that any line may be changed) |
| Closing | "Holy Family of Nazareth, pray for us", then the Sign of the Cross |
| `resolveRubric` | The one-line instruction for step 4 |

## The 27 passages

[[SCRIPTURE]] holds 27 passages on marriage, speech, patience and forgiveness, each with a **theme** ("Guard my words", "A gentle answer", "Before the sun goes down") and the text in two Bibles:

- **Douay-Rheims** (`dr`): the 1899 American edition of the classic Catholic English translation.
- **World English Bible** (`web`): a modern English translation in the public domain.

Both are in the public domain, which is why they were chosen. The switch in the prayer sheet's header (**DR | WEB**) picks one; the choice is remembered, and each counted morning notes which was showing (for the *Both Bibles* achievement). Where a passage skips verses, the text marks the gap with an ellipsis (Ephesians 5:25, 28).

The theme is used beyond the prayer: it's the big line on the today card, and it labels each day in the calendar and in the reflections notepad. Which passage falls on which day is explained in [[days-and-dates]].

## The eight steps

[[PR_STEPS]] is the order of the morning: an `id` for the code, an `icon` (a key into [[PR_ICONS]]) and a `title`. [[stepBody]] turns a step into what the next-prayer box shows: a small line under the title (`sub`) and the prayer's paragraphs (`body`). Step 2 fills in today's passage; step 4 shows your resolution, or the eight suggestions if you haven't chosen one.

```try
id: eight-steps
title: The eight steps, as the next-prayer box shows them
kind: logic
show: stepBody
cut: state, prayCtx
inputs: Douay-Rheims = 0 | World English Bible = 1 | With a resolution chosen = 2
ideas: Change the small line under the Prayer for My Marriage: edit `'Help me to say and do the right things'` | Put the Glory Be's sub-line back: change its `sub: ''` to `sub: 'The Trinity'`
---
state = blankState();
prayCtx = { k: todayK() };
bible = input === 1 ? 'web' : 'dr';
if (input === 2) state.resolutions[prayCtx.k] = { text: RESOLUTIONS[2], at: '' };
const plain = h => h.replace(/<button[^>]*>/g, '• ').replace(/<\/button>/g, '\n').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+\n/g, '\n').replace(/ {2,}/g, ' ').trim();
PR_STEPS.forEach((st, i) => {
  const b = stepBody(i);
  print(`${i + 1}. ${st.title.toUpperCase()}${b.sub ? ' · ' + b.sub : ''}\n${plain(b.body)}\n`);
});
```

## "Today I will…"

[[RESOLUTIONS]] holds the eight suggestions offered as chips: small, concrete things to do for her that day ("Listen to her fully before I answer.", "Put my phone away when she talks to me."). You can always write your own instead. See [[the-today-card]].

## Changing the words

- Edit the text in `src/js/data/`, keeping each line's quotes and comma. A `’` (curly apostrophe) is fine; a straight `'` inside a line has to be written `\'`, or use the curly one.
- A new prayer step needs an entry in [[PR_STEPS]], an icon in [[PR_ICONS]], and a case in [[stepBody]]; [[PR_N]] (the number of steps) follows by itself.
- Bible text should be copied from a public-domain source file for that translation, never written from memory.
