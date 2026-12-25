/* Mornings prayed, streaks, and the day’s resolution */
/* ---------- mornings prayed ---------- */
const prayedKeys = () => Object.keys(state.days).sort();
function streaks() {
  const days = prayedKeys(),
    t = todayK();
  let longest = 0,
    run = 0,
    prev = null;
  for (const k of days) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  let k = state.days[t] ? t : state.days[addDays(t, -1)] ? addDays(t, -1) : null,
    cur = 0;
  while (k && state.days[k]) {
    cur++;
    k = addDays(k, -1);
  }
  return { cur, longest };
}
const isEarly = (k, d) => d && dk(d.at) === k && new Date(d.at).getHours() < 7 && !d.noon;
function addDay(k, o) {
  const t = todayK();
  let at,
    noon = false;
  if (k === t) at = new Date().toISOString();
  else {
    const d = fromDk(k);
    d.setHours(12, 0, 0, 0);
    at = d.toISOString();
    noon = true;
  }
  state.days[k] = { at, src: o.src || 'mark', bible: o.bible || '', noon };
  if (k === t) sunToRise = t; // let the sun be seen rising on the today card
  save();
  render();
  evalBadges(true);
}
// unmarking a day (button, calendar or finish box) resets that day's prayers: no gold
function unmarkDay(k) {
  delete state.days[k];
  clearSteps(k);
  save();
  render();
  evalBadges(false);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
const resolGet = k => (state.resolutions[k] && state.resolutions[k].text ? state.resolutions[k].text : '');
function setResol(k, text) {
  text = (text || '').trim();
  if (text)
    state.resolutions[k] = { text, at: (state.resolutions[k] && state.resolutions[k].at) || new Date().toISOString() };
  else delete state.resolutions[k];
  save();
  render();
  evalBadges(true);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
