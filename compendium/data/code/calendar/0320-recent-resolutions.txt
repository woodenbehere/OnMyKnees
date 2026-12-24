/* Recent resolutions */
/* ---------- recent resolutions ---------- */
function drawPast() {
  const ks = Object.keys(state.resolutions)
    .filter(k => resolGet(k))
    .sort()
    .reverse()
    .slice(0, 7);
  $('pastList').innerHTML = ks.length
    ? ks
        .map(
          k =>
            `<li><span class="rd">${k === todayK() ? 'Today' : esc(fmtShort(fromDk(k)))}</span><span class="rt">${esc(resolGet(k))}</span>${state.days[k] ? `<span class="rk" title="Prayed that morning">${checkSvg()}</span>` : ''}</li>`
        )
        .join('')
    : `<li style="border:none"><span class="empty-hist">The small things you resolve to do for her will be listed here.</span></li>`;
}
