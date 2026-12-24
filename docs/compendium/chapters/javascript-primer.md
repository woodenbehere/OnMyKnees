---
title: A short JavaScript primer
summary: The handful of JavaScript patterns this app uses again and again, each shown with a line from the app.
---
The app uses plain JavaScript in the browser, no framework. A few patterns cover nearly all of it.

## Arrow functions and template strings

```js
const pad = n => String(n).padStart(2, '0');
```

`n => …` is a short function: it takes `n` and returns what's after the arrow. Most of the app's small helpers ([[pad]], [[dk]], [[todayK]], [[esc]]) are written this way.

Template strings use backticks, and `${…}` drops a value in:

```js
`<span class="np-of">· ${c + 1} of ${PR_N}</span>`
```

The screen is mostly drawn this way: a function builds a string of HTML and puts it in a card with `innerHTML`. [[drawToday]], [[drawStats]] and [[drawSteps]] all work like that.

## Escaping what you typed

Anything you type (a resolution, a reflection) goes through [[esc]] before it's put into HTML. It turns `<`, `>`, `&` and `"` into their safe forms, so a resolution like "Be kind <3" shows as text and can't break the page.

## Finding an element

```js
const $ = id => document.getElementById(id);
```

`$('prayBtn')` is the button with `id="prayBtn"` in the template. The name `$` is just a short name; it isn't jQuery.

## Listening on a parent

Instead of wiring every icon and every chip, the app listens once on a parent and asks what was tapped:

```js
$('prayBody').addEventListener('click', e => {
  const ic = e.target.closest('.pr-ic');
  …
```

`closest` walks up from the tapped element to the nearest ancestor that matches. Because the prayer sheet's insides are redrawn after every step, a listener on the parent keeps working however often its contents are replaced. This is called *event delegation*; see [[prayers/0720-progress.js]] and the chips in [[home/0210-today-i-will.js]].

## Saving

```js
localStorage.setItem(LS_KEY, JSON.stringify(state));
```

`localStorage` keeps text per web address on this phone. `JSON.stringify` turns the `state` object into text, and `JSON.parse` turns it back. Each of these is wrapped in `try { … } catch (e) {}`: if storage is full or blocked (private browsing), the app carries on rather than stopping. See [[saved-data]].

## Short-circuit tricks

```js
const resolGet = k => (state.resolutions[k] && state.resolutions[k].text ? state.resolutions[k].text : '');
```

`a && b` is `b` only if `a` is truthy, so a missing day doesn't throw. `a || b` gives a default: `localStorage.getItem(THEME_KEY) || 'auto'`. And `x?.y` (in [[prayers/0730-swipe-and-keys.js]]) is `undefined` instead of an error when `x` is missing.

## Running something once, at once

```js
(() => {
  if (!navigator.getGamepads) return;
  …
})();
```

A function written in brackets and called straight away. Everything inside is private to it: the game controller's `prev`, `raf` and `acc` can't clash with names anywhere else. [[app/0920-install.js]] and [[prayers/0740-game-controller.js]] are built like this.
