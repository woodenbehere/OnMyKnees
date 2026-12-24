/* Drawing the medals and showing new ones */
/* medal icons */
const txt = (t, y, fs, x) => `<text class="m-txt" x="${x || 0}" y="${y}" font-size="${fs}">${esc(t)}</text>`;
const starP = (x, y, s, cls) =>
  `<polygon class="${cls || 'm-star'}" transform="translate(${x},${y}) scale(${s})" points="${STAR_PTS}"/>`;
const mFlame = (x, y, s) =>
  `<path class="m-flame" transform="translate(${x},${y}) scale(${s || 1})" d="M0,-9 C3,-5 3,-2 0,-.5 C-3,-2 -3,-5 0,-9Z"/>`;
const mCross = (x, y, s, cls) =>
  `<g transform="translate(${x},${y}) scale(${s})"><rect class="${cls || 'm-ink'}" x="-2.2" y="-13" width="4.4" height="26" rx=".8"/><rect class="${cls || 'm-ink'}" x="-9" y="-7" width="18" height="4.2" rx=".8"/></g>`;
const mRays = (cx, cy, r1, r2, n) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((-180 + (i * 180) / (n - 1)) * Math.PI) / 180;
    return `M${(cx + r1 * Math.cos(a)).toFixed(1)},${(cy + r1 * Math.sin(a)).toFixed(1)} L${(cx + r2 * Math.cos(a)).toFixed(1)},${(cy + r2 * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
const MEDAL_ICON = {
  sunrise: b =>
    `<path class="m-sun" d="M-12,8 A12,12 0 0 1 12,8Z"/><path class="m-inks" d="${mRays(0, 8, 15, 20, 7)}"/><path class="m-inks" d="M-20,8 H20"/>` +
    mCross(0, 4, 0.62, 'm-deep'),
  flame: b => mFlame(0, -3, 1.9) + txt(b.label, 17, b.label.length > 2 ? 10 : b.label.length > 1 ? 12 : 14),
  rings: b =>
    `<circle class="m-inks" style="stroke-width:2.6" cx="-5" cy="-5" r="8.5"/><circle class="m-inks" style="stroke-width:2.6" cx="5" cy="-5" r="8.5"/>` +
    txt(b.label, 18, b.label.length > 2 ? 10 : 13),
  week: b =>
    [0, 1, 2, 3, 4, 5, 6]
      .map(i => `<circle class="${i === 0 ? 'm-deep' : 'm-ink'}" cx="${-15 + 5 * i}" cy="12" r="2.2"/>`)
      .join('') + txt('7', 5, 19),
  month: b =>
    `<rect class="m-inks" x="-14" y="-12" width="28" height="26" rx="3"/><path class="m-inks" d="M-14,-5 H14 M-8,-16 v6 M8,-16 v6"/>` +
    txt('31', 10, 13),
  clock: b =>
    `<circle class="m-inks" r="15"/><path class="m-inks" style="stroke-width:2.6" d="M0,0 L-4,6.9 M0,0 L0,-10.5"/><circle class="m-ink" r="1.8"/>` +
    starP(13, -13, 0.6),
  cross: b => mCross(0, -4, 1, 'm-ink') + txt(b.label, 20, 11),
  check: b =>
    `<path class="m-inks" style="stroke-width:3.4" d="M-11,${b.label ? -4 : 0} L-3,${b.label ? 4 : 8} L12,${b.label ? -13 : -9}"/>` +
    (b.label ? txt(b.label, 19, 12) : ''),
  quill: b =>
    `<path class="m-deep" d="M-9,14 C-6,0 2,-12 13,-17 C10,-6 3,4 -7,15Z"/><path class="m-ink" d="M-11,17 l2,-4 2.5,2z"/>` +
    starP(11, 9, 0.6),
  stars: b => starP(0, -7, 1.2) + txt(b.label, 16, 13),
  book: b =>
    `<path class="m-white" d="M0,-6 C-6,-10 -13,-10 -17,-7 V12 C-13,9 -6,9 0,13Z"/><path class="m-white" d="M0,-6 C6,-10 13,-10 17,-7 V12 C13,9 6,9 0,13Z"/>` +
    mCross(-8.5, 2, 0.34, 'm-dawn') +
    mCross(8.5, 2, 0.34, 'm-deep'),
  family: b =>
    [
      [-11, 3, 0.8],
      [0, 0, 1],
      [11, 3, 0.8],
    ]
      .map(
        ([x, y, s]) =>
          `<g transform="translate(${x},${y}) scale(${s})"><circle class="m-ink" cy="-8" r="4"/><path class="m-ink" d="M-6,9 C-6,0 -4,-3 0,-3 C4,-3 6,0 6,9Z"/></g>`
      )
      .join('') + starP(0, -16, 0.6),
  lily: b =>
    `<path class="m-inks" d="M0,18 V-3"/><path class="m-leaf" d="M0,12 C-7,10 -10,5 -10,2 C-5,3 -2,7 0,12Z"/><path class="m-leaf" d="M0,8 C7,6 10,1 10,-2 C5,-1 2,3 0,8Z"/>` +
    [-42, 0, 42]
      .map(
        r =>
          `<path class="m-white" transform="rotate(${r} 0 -3)" d="M0,-3 C-3.5,-9 -2.5,-14 0,-18 C2.5,-14 3.5,-9 0,-3Z"/>`
      )
      .join(''),
};
function medalSvg(b, on) {
  return `<svg class="medal${on ? '' : ' locked'}" viewBox="-36 -36 72 72" aria-hidden="true"><circle class="m-bg" r="32"/><circle class="m-ring" r="26.5"/>${MEDAL_ICON[b.icon](b)}${on ? '' : `<g transform="translate(22,22)"><circle r="9" style="fill:var(--paper)"/><rect class="m-lock" x="-4.5" y="-1" width="9" height="7" rx="1.2"/><path class="m-lock-s" style="stroke-width:1.6" d="M-2.6,-1 v-2.2 a2.6,2.6 0 0 1 5.2,0 v2.2"/></g>`}</svg>`;
}
function drawBadges() {
  const got = BADGES.filter(b => state.badges[b.id]).length;
  $('badgeCount').textContent = `${got} of ${BADGES.length} earned`;
  $('badges').innerHTML = BADGES.map(b => {
    const d = state.badges[b.id];
    return `<button class="badge${d ? '' : ' locked'}" data-b="${b.id}" aria-label="${esc(b.name)}: ${d ? `earned ${fmtDate(d)}` : `locked. ${esc(b.hint)}`}">${medalSvg(b, !!d)}<span class="b-name">${esc(b.name)}</span><span class="b-sub">${d ? `Earned ${fmtShort(d)}${new Date(d).getFullYear() !== new Date().getFullYear() ? ', ' + new Date(d).getFullYear() : ''}` : esc(b.hint)}</span></button>`;
  }).join('');
}
$('badges').addEventListener('click', e => {
  const el = e.target.closest('[data-b]');
  if (!el) return;
  const b = BADGES.find(x => x.id === el.dataset.b);
  showBadges([b], false);
});
let badgeQueue = [];
function showBadges(list, fresh) {
  badgeQueue = list.map(b => ({ b, fresh }));
  nextBadge();
}
function nextBadge() {
  const it = badgeQueue.shift();
  if (!it) {
    hide('badgeOverlay');
    return;
  }
  const { b, fresh } = it,
    d = state.badges[b.id];
  $('badgeEyebrow').textContent = fresh ? 'Achievement unlocked' : d ? 'Achievement' : 'Not yet earned';
  $('badgeBig').innerHTML = medalSvg(b, !!d);
  $('badgeTitle').textContent = b.name;
  $('badgeText').textContent = d ? `${b.hint}. Earned ${fmtDate(d)}.` : `${b.hint}.`;
  $('badgeOk').textContent = fresh ? 'Thanks be to God' : 'Close';
  show('badgeOverlay');
  if (fresh) celebrate();
}
$('badgeOk').onclick = () => nextBadge();
