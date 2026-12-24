/* The month calendar */
/* ---------- calendar, a month at a time ---------- */
let calMonth = null;
function drawCal() {
  const now = new Date();
  if (!calMonth) calMonth = { y: now.getFullYear(), m: now.getMonth() };
  const { y, m } = calMonth,
    days = new Date(y, m + 1, 0).getDate(),
    lead = new Date(y, m, 1).getDay(),
    t = todayK(),
    keys = prayedKeys();
  const first = keys[0] ? fromDk(keys[0]) : now,
    minM = Math.min(first.getFullYear() * 12 + first.getMonth(), now.getFullYear() * 12 + now.getMonth() - 12);
  const idx = y * 12 + m,
    maxM = now.getFullYear() * 12 + now.getMonth();
  const title = new Date(y, m, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
    .map(w => `<div class="cal-wd" aria-hidden="true">${w}</div>`)
    .join('');
  for (let i = 0; i < lead; i++) cells += `<div></div>`;
  let prayed = 0;
  for (let d = 1; d <= days; d++) {
    const k = `${y}-${pad(m + 1)}-${pad(d)}`,
      p = state.days[k],
      fut = k > t,
      refl = state.reflections[k] && state.reflections[k].text;
    if (p) prayed++;
    const cls = ['cal-d', p ? 'p1' : '', k === t ? 'today' : '', fut ? 'future' : ''].join(' ');
    const lbl =
      fromDk(k).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) +
      (p ? ', prayed' : ', not prayed') +
      (refl ? ', has a reflection' : '');
    cells += `<button class="${cls}" data-k="${k}" ${fut ? 'disabled' : ''} aria-label="${esc(lbl)}">${d}${refl ? starSvg('st') : ''}</button>`;
  }
  $('calCard').innerHTML =
    `<div class="cal-head"><button class="cal-nav" id="calPrev" aria-label="Previous month" ${idx <= minM ? 'disabled' : ''}>‹</button><h2>${esc(title)}</h2><button class="cal-nav" id="calNext" aria-label="Next month" ${idx >= maxM ? 'disabled' : ''}>›</button></div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span><i style="background:var(--deep)"></i>Prayed</span><span><i style="box-shadow:0 0 0 2px var(--dawn)"></i>Today</span><span><svg width="12" height="12" viewBox="-8 -8 16 16" aria-hidden="true" style="vertical-align:-1px;margin-right:4px"><polygon class="refl-star" points="${STAR_PTS}"/></svg>Reflection</span><span style="margin-left:auto">${prayed} ${prayed === 1 ? 'morning' : 'mornings'} prayed</span></div>`;
  $('calPrev').onclick = () => {
    const i = idx - 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal();
  };
  $('calNext').onclick = () => {
    const i = idx + 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal();
  };
}
$('calCard').addEventListener('click', e => {
  const b = e.target.closest('.cal-d');
  if (b && !b.disabled) openCalDay(b.dataset.k);
});
