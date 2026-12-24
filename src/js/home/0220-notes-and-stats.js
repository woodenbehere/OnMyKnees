/* Gentle notes and the numbers */
/* ---------- gentle notes ---------- */
function drawDailyNote() {
  const el = $('dailyNote'),
    t = todayK();
  el.hidden = true;
  if (state.days[t]) return;
  const before = prayedKeys().filter(k => k < t),
    st = streaks();
  if (!before.length) return;
  const last = before[before.length - 1],
    gap = daysBetween(last, t);
  if (gap === 1 && st.cur >= 2) {
    el.textContent = `You’ve prayed ${st.cur} mornings in a row. Whenever you’re ready, kneel and begin.`;
    el.hidden = false;
  } else if (gap >= 2) {
    el.textContent = `Your last morning prayer was ${fmtLong(fromDk(last))}. Missed days happen to everyone, and God is glad whenever you return. Kneel and begin again today.`;
    el.hidden = false;
  }
}

/* ---------- stats ---------- */
function drawStats() {
  const keys = prayedKeys(),
    st = streaks(),
    t = todayK(),
    mo = t.slice(0, 7);
  const box = (n, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${n}</b><span>${l}</span></div>`;
  const early = keys.filter(k => isEarly(k, state.days[k])).length;
  $('stats').innerHTML =
    box(num(keys.length), keys.length === 1 ? 'Morning prayed' : 'Mornings prayed', true) +
    box(num(st.cur), st.cur === 1 ? 'Day in a row' : 'Days in a row') +
    box(num(st.longest), 'Longest streak') +
    box(num(keys.filter(k => k.startsWith(mo)).length), 'This month') +
    box(num(early), 'Before 7 AM') +
    box(num(Object.values(state.reflections).filter(r => r && r.text).length), 'Reflections');
}
