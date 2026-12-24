/* The prayer sheet: icon row and next-prayer box */
/* =====================================================================
   Prayers sheet
   ===================================================================== */
let prayCtx = { k: todayK() };
function applyBible() {
  $('bibleBtn')
    .querySelectorAll('button')
    .forEach(x => x.setAttribute('aria-pressed', x.dataset.b === bible));
}
const lines = arr =>
  arr.map(([who, t]) => (who === 'rub' ? `<p class="rub">${esc(t)}</p>` : `<p class="ln">${esc(t)}</p>`)).join('');
function stepBody(i) {
  const P = PRAYERS,
    k = prayCtx.k,
    st = PR_STEPS[i];
  if (st.id === 'sign') return { sub: 'On your knees', body: lines(P.signOfCross) };
  if (st.id === 'scrip') {
    const sc = scripture(k);
    return {
      sub: `${sc.theme} · ${sc.ref}`,
      body: `<p class="ref-line">${esc(sc.ref)} · ${sc.bible}</p><p class="ln verse">${esc(sc.text)}</p><p class="rub">Read it slowly, and let one phrase stay with you today.</p>`,
    };
  }
  if (st.id === 'marriage') return { sub: 'Help me to say and do the right things', body: lines(P.marriage) };
  if (st.id === 'resol') {
    const rs = resolGet(k);
    return {
      sub: rs ? '' : 'One small thing for her',
      body: `<p class="rub">${esc(P.resolveRubric)}</p>${rs ? `<p class="ln resol-text" style="font-size:inherit">${esc(rs)}</p><button class="link-btn" id="sheetResolChange">Choose another</button>` : chipsHtml(k) + `<p class="rub" style="margin-top:10px">Or write your own on the main page.</p>`}`,
    };
  }
  if (st.id === 'father') return { sub: '', body: lines(P.ourFather) };
  if (st.id === 'hail') return { sub: '', body: lines(P.hailMary) };
  if (st.id === 'glory') return { sub: '', body: lines(P.gloryBe) };
  return { sub: 'Holy Family · Sign of the Cross', body: lines(P.closing) };
}
function drawPrayers() {
  const k = prayCtx.k,
    t = todayK();
  $('prayTitle').textContent = 'Morning Prayers';
  applyBible();
  let h = `<div class="day-info"><b>${k === t ? 'This morning' : esc(fmtLong(fromDk(k)))}</b>${k === t ? esc(fmtLong(fromDk(k))) : 'Praying for a past morning'}</div>`;
  h += `<div class="pr-row" id="prRow" role="group" aria-label="Morning prayers"></div><div class="next-prayer" id="nextPrayer" aria-live="polite"></div>`;
  h += `<div id="doneSlot" style="margin-top:6px">${doneBox()}</div><div id="praySpacer" aria-hidden="true"></div>`;
  $('prayBody').innerHTML = h;
  drawSteps();
  bindDone();
}
// c = how many prayers are said (0..8); the box shows the one you're on
function drawSteps(pop) {
  const k = prayCtx.k,
    c = stepCount(k),
    all = c >= PR_N;
  $('prRow').innerHTML = PR_STEPS.map(
    (st, i) =>
      `<button type="button" class="pr-ic${all ? ' on gold' : i < c ? ' on' : i === c ? ' cur' : ''}${pop === i ? ' pop' : ''}" data-i="${i}" aria-label="${esc(st.title)}${i < c ? ', said' : ''}" title="${esc(st.title)}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${PR_ICONS[st.icon]}</svg></button>`
  ).join('');
  const box = $('nextPrayer');
  box.classList.toggle('all-done', all);
  if (all) {
    box.innerHTML = `<span class="np-label">All prayers said <span class="np-hint">Swipe → to go back</span></span><div class="prayer"><p class="ln">Every part of this morning’s prayers is prayed. ${state.days[k] ? 'Thanks be to God.' : 'Tap “Amen” below to count this morning.'}</p></div><div class="np-nav"><button type="button" data-step="-1">‹ Back</button></div>`;
    return;
  }
  const st = PR_STEPS[c],
    b = stepBody(c);
  box.innerHTML = `<span class="np-label">${esc(st.title)} <span class="np-of">· ${c + 1} of ${PR_N}</span><span class="np-hint">${c === 0 ? 'Swipe ←' : 'Swipe ← →'}</span></span>${b.sub ? `<p class="np-sub">${esc(b.sub)}</p>` : ''}<div class="prayer">${b.body}</div><div class="np-nav"><button type="button" data-step="-1"${c === 0 ? ' disabled' : ''}>‹ Back</button><button type="button" class="np-amen" data-step="1">${c === PR_N - 1 ? 'Amen ✓' : 'Amen ›'}</button></div>`;
  if ($('sheetResolChange'))
    $('sheetResolChange').onclick = () => {
      delete state.resolutions[k];
      save();
      render();
      evalBadges(false);
      redrawKeepingPlace();
    };
}
function setStep(n, viaSwipe) {
  const k = prayCtx.k,
    old = stepCount(k);
  n = Math.max(0, Math.min(PR_N, n));
  if (n === old) return;
  stepState(k, n);
  drawSteps(n > old ? n - 1 : undefined);
  const sh = $('prayOverlay').querySelector('.sheet'),
    row = $('prRow'),
    r = row.getBoundingClientRect(),
    sr = sh.getBoundingClientRect(),
    head = sh.querySelector('.sheet-head').offsetHeight;
  if (r.top < sr.top + head || r.top > sr.top + sr.height * 0.5)
    sh.scrollTo({ top: Math.max(0, sh.scrollTop + r.top - sr.top - head - 4), behavior: 'smooth' }); // keep the icons and the prayer at the top
  if (n === PR_N && !state.days[k]) {
    const f = $('finishBtn');
    if (f) setTimeout(() => f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 300);
  }
}
