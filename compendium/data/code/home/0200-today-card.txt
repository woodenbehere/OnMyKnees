/* The dawn scene and the today card */
const STAR_PTS =
  '0.00,-7.50 1.88,-2.59 7.13,-2.32 3.04,0.99 4.41,6.07 0.00,3.20 -4.41,6.07 -3.04,0.99 -7.13,-2.32 -1.88,-2.59';
const starSvg = cls =>
  `<svg class="${cls}" viewBox="-8 -8 16 16" aria-hidden="true"><polygon class="refl-star" points="${STAR_PTS}"/></svg>`;
const checkSvg = () =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--gold)"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--gold-ink)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* =====================================================================
   The dawn: a cross on a hill with the sun behind it. Before you pray
   the sun waits at the horizon; once you have prayed, it has risen.
   ===================================================================== */
// the day whose sun should be seen rising: set when today is counted, cleared once it has risen
let sunToRise = null;
function dawnSvg(risen) {
  const rays = Array.from({ length: 14 }, (_, i) => {
    const a = ((-180 + (i * 180) / 13) * Math.PI) / 180,
      r1 = 36,
      r2 = 54;
    return `<line x1="${(160 + r1 * Math.cos(a)).toFixed(1)}" y1="${(92 + r1 * Math.sin(a)).toFixed(1)}" x2="${(160 + r2 * Math.cos(a)).toFixed(1)}" y2="${(92 + r2 * Math.sin(a)).toFixed(1)}"/>`;
  }).join('');
  const stars = [
    [28, 22],
    [70, 38],
    [112, 16],
    [214, 28],
    [262, 14],
    [296, 40],
    [46, 60],
    [244, 56],
  ]
    .map(
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1 : 1.4}" fill="#fff" opacity="${risen ? 0 : 0.75}" style="transition:opacity 1.2s"/>`
    )
    .join('');
  return `<svg class="dawn${risen ? ' risen' : ''}" viewBox="0 0 320 170" role="img" aria-label="${risen ? 'The sun has risen behind the cross' : 'The sun waits at the horizon behind the cross'}">
  <defs><linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset=".62" style="stop-color:var(--sky2)"/><stop offset="1" style="stop-color:var(--sky3)"/></linearGradient>
  <radialGradient id="dglow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset=".5" stop-color="#ffc35a" stop-opacity=".25"/><stop offset="1" stop-color="#ffc35a" stop-opacity="0"/></radialGradient></defs>
  <rect width="320" height="170" fill="url(#dsky)"/>${stars}
  <g class="sun" style="transform:translateY(${risen ? 0 : 38}px)"><circle cx="160" cy="92" r="78" fill="url(#dglow)"/><g class="rays" stroke="#ffd98a" stroke-width="2.4" stroke-linecap="round" opacity="${risen ? 0.85 : 0}">${rays}</g><circle cx="160" cy="92" r="27" fill="#f3c15a"/></g>
  <path d="M0,118 Q70,98 150,112 T320,104 V170 H0Z" style="fill:var(--hill2)"/>
  <path d="M0,150 Q160,96 320,150 V170 H0Z" style="fill:var(--hill)"/>
  <rect x="156.5" y="50" width="7" height="76" rx="1" style="fill:var(--hill)"/><rect x="142" y="66" width="36" height="7" rx="1" style="fill:var(--hill)"/>
</svg>`;
}

function drawToday() {
  const t = todayK(),
    now = new Date(),
    day = state.days[t],
    c = $('todayCard'),
    sc = scripture(t);
  const status = day
    ? `<div class="today-status done">${checkSvg()}<span>${day.src === 'app' ? 'Prayed this morning' : 'Marked prayed today'} at ${fmtTime(day.at)}</span></div>`
    : `<div class="today-status"><span style="color:var(--muted)">Not yet prayed today</span></div>`;
  const hasRefl = !!(state.reflections[t] && state.reflections[t].text);
  c.innerHTML = `<span class="label">Today · ${esc(fmtLong(now))}</span>
    <p class="today-set">${esc(sc.theme)}</p><p class="today-why">Today’s Scripture: ${esc(sc.ref)}</p>
    <div class="dawn-box">${dawnSvg(!!day && sunToRise !== t)}</div><p class="dawn-cap">${day ? 'Go in peace, and love her well today.' : 'Kneel, make the Sign of the Cross, and begin.'}</p>
    ${status}<div class="actions"><button class="btn primary" id="prayBtn">Pray this morning’s prayers</button>${day ? `<button class="btn" id="unmarkBtn">Unmark today</button>` : `<button class="btn gold" id="markBtn">Mark today prayed</button>`}</div>
    <div class="link-row"><button class="link-btn" id="todayReflBtn">${hasRefl ? 'View today’s reflection' : 'Write a reflection'}</button><button class="link-btn" id="todayDayBtn">See today</button></div>`;
  $('prayBtn').onclick = () => openPrayers(t);
  if ($('markBtn')) $('markBtn').onclick = () => openMark(t);
  if ($('unmarkBtn'))
    $('unmarkBtn').onclick = () =>
      confirmBox(
        'Unmark today?',
        'Today will show as not prayed, and this morning’s prayers go back to the start: no gold.',
        'Unmark',
        () => {
          unmarkDay(t);
          toast('Today unmarked');
        }
      );
  $('todayReflBtn').onclick = () => openRefl({ k: t });
  $('todayDayBtn').onclick = () => openCalDay(t);
  riseSun();
}
/* The sunrise you can see: a morning just counted is drawn with the sun still waiting, then raised one frame later,
   so the 1.4 s transition plays. If the prayers or a medal still cover the home screen, it waits for them to close. */
function riseSun() {
  const t = todayK();
  if (sunToRise !== t || !state.days[t]) return;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const svg = document.querySelector('#todayCard .dawn');
      if (sunToRise !== t || !svg) return;
      if ([...document.querySelectorAll('.overlay')].some(o => !o.hidden) || !$('lockScreen').hidden) return; // not in view yet
      sunToRise = null;
      svg.classList.add('risen');
      svg.querySelector('.sun').style.transform = 'translateY(0px)';
      svg.querySelector('.rays').setAttribute('opacity', '0.85');
      svg.querySelectorAll('circle[fill="#fff"]').forEach(s => s.setAttribute('opacity', '0'));
      svg.setAttribute('aria-label', 'The sun has risen behind the cross');
    })
  );
}
