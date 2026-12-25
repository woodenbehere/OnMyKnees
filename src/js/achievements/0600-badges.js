/* The achievements and when each is earned */
/* =====================================================================
   Achievements
   ===================================================================== */
const B = (id, name, hint, icon, label) => ({ id, name, hint, icon, label });
const BADGES = [
  B('first', 'First Morning', 'Pray your first morning prayer for your marriage', 'sunrise'),
  B('streak3', '3 Mornings in a Row', 'Pray 3 mornings in a row', 'flame', '3'),
  B('streak7', '7 Mornings in a Row', 'Pray 7 mornings in a row', 'flame', '7'),
  B('streak14', '14 Mornings in a Row', 'Pray 14 mornings in a row', 'flame', '14'),
  B('streak30', '30 Mornings in a Row', 'Pray 30 mornings in a row', 'flame', '30'),
  B('streak40', 'Forty Mornings', 'Pray 40 mornings in a row', 'flame', '40'),
  B('streak100', '100 in a Row', 'Pray 100 mornings in a row', 'flame', '100'),
  B('streak365', 'A Year Unbroken', 'Pray 365 mornings in a row', 'flame', '365'),
  B('total10', '10 Mornings', 'Pray on 10 mornings in all', 'rings', '10'),
  B('total50', '50 Mornings', 'Pray on 50 mornings in all', 'rings', '50'),
  B('total100', '100 Mornings', 'Pray on 100 mornings in all', 'rings', '100'),
  B('total365', '365 Mornings', 'Pray on 365 mornings in all', 'rings', '365'),
  B('week', 'A Full Week', 'Pray every morning of one week, Sunday to Saturday', 'week'),
  B('month', 'A Full Month', 'Pray every morning of one calendar month', 'month'),
  B('early', 'Before 7 AM', 'Finish your prayers before 7 in the morning', 'clock'),
  B('sundays', 'Four Sundays', 'Pray on four Sundays in a row', 'cross', '4'),
  B('resol1', 'First Resolution', 'Choose your first “Today I will…” resolution', 'check'),
  B('resol30', '30 Resolutions', 'Choose a resolution on 30 different days', 'check', '30'),
  B('refl1', 'First Reflection', 'Write your first reflection', 'quill'),
  B('refl10', '10 Reflections', 'Write 10 reflections', 'stars', '10'),
  B(
    'bible',
    'Both Bibles',
    'Finish your prayers once with the Douay-Rheims and once with the World English Bible',
    'book'
  ),
  B('holyFamily', 'The Holy Family', 'Pray on the Feast of the Holy Family, the Sunday after Christmas', 'family'),
  B('joseph', 'Husband of Mary', 'Pray on the Solemnity of St. Joseph, March 19 (or the day it moves to)', 'lily'),
];
// Feast of the Holy Family: the Sunday between December 26 and 31, or December 30 when Christmas is a Sunday
function holyFamilyK(y) {
  for (let d = 26; d <= 31; d++) if (new Date(y, 11, d).getDay() === 0) return `${y}-12-${d}`;
  return `${y}-12-30`;
}
/* Easter Sunday in year y (the Gregorian computus), as a day key */
function easterK(y) {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    month = Math.floor((h + l - 7 * m + 114) / 31),
    day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${y}-${pad(month)}-${pad(day)}`;
}
/* The days that earn "Husband of Mary" in year y: March 19 itself, and the day the solemnity moves to that year:
   in Holy Week, the Saturday before Palm Sunday; on a Sunday of Lent, Monday the 20th. */
function josephKs(y) {
  const j = `${y}-03-19`,
    palm = addDays(easterK(y), -7);
  if (j >= palm) return [j, addDays(palm, -1)]; // Holy Week (March 19 can never reach Easter itself)
  if (fromDk(j).getDay() === 0) return [j, `${y}-03-20`];
  return [j];
}
function earnedDates() {
  const D = state.days,
    keys = prayedKeys(),
    e = {},
    at = k => D[k].at;
  const firstAt = list => (list.every(k => D[k]) ? list.map(at).sort().pop() : null);
  const earliest = (id, v) => {
    if (v && (!e[id] || v < e[id])) e[id] = v;
  };
  if (keys.length) e.first = at(keys[0]);
  let run = 0,
    prev = null;
  for (const k of keys) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    prev = k;
    for (const n of [3, 7, 14, 30, 40, 100, 365]) if (run === n && !e['streak' + n]) e['streak' + n] = at(k);
  }
  for (const n of [10, 50, 100, 365]) if (keys.length >= n) e['total' + n] = at(keys[n - 1]);
  const months = {};
  for (const k of keys) {
    const d = fromDk(k);
    if (d.getDay() === 0) earliest('week', firstAt([0, 1, 2, 3, 4, 5, 6].map(i => addDays(k, i))));
    (months[k.slice(0, 7)] = months[k.slice(0, 7)] || []).push(k);
    if (isEarly(k, D[k])) earliest('early', at(k));
    if (k === holyFamilyK(d.getFullYear())) earliest('holyFamily', at(k));
    if (josephKs(d.getFullYear()).includes(k)) earliest('joseph', at(k));
  }
  for (const m in months) {
    const [y, mo] = m.split('-').map(Number);
    if (months[m].length === new Date(y, mo, 0).getDate()) earliest('month', months[m].map(at).sort().pop());
  }
  const suns = keys.filter(k => fromDk(k).getDay() === 0);
  let sr = 0,
    sp = null;
  for (const k of suns) {
    sr = sp && addDays(sp, 7) === k ? sr + 1 : 1;
    sp = k;
    if (sr === 4 && !e.sundays) e.sundays = at(k);
  }
  const dr = keys
      .filter(k => D[k].src === 'app' && D[k].bible === 'dr')
      .map(at)
      .sort()[0],
    web = keys
      .filter(k => D[k].src === 'app' && D[k].bible === 'web')
      .map(at)
      .sort()[0];
  if (dr && web) e.bible = dr > web ? dr : web;
  const rs = Object.values(state.resolutions)
    .filter(r => r && r.text)
    .map(r => r.at)
    .sort();
  if (rs.length) e.resol1 = rs[0];
  if (rs.length >= 30) e.resol30 = rs[29];
  const refl = Object.values(state.reflections)
    .filter(r => r && r.text)
    .map(r => r.updatedAt)
    .sort();
  if (refl.length) e.refl1 = refl[0];
  if (refl.length >= 10) e.refl10 = refl[9];
  return e;
}
function evalBadges(announce) {
  const e = earnedDates(),
    fresh = [];
  let changed = false;
  for (const b of BADGES) {
    if (e[b.id] && !state.badges[b.id]) {
      state.badges[b.id] = e[b.id];
      fresh.push(b);
      changed = true;
    } else if (e[b.id] && state.badges[b.id] !== e[b.id]) {
      state.badges[b.id] = e[b.id];
      changed = true;
    } else if (!e[b.id] && state.badges[b.id]) {
      delete state.badges[b.id];
      changed = true;
    }
  }
  if (changed) save(); // only when a medal was added, moved or taken back
  drawBadges();
  if (announce && fresh.length) showBadges(fresh, true);
}
