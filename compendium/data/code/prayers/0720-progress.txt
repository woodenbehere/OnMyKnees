/* Today’s progress through the prayers, and taps */
/* How far you are in each day's prayers (kept for today only). A counted day shows all gold. */
let secState = { day: '', d: {} };
try {
  secState = JSON.parse(localStorage.getItem(LS_KEY + '-step') || 'null') || secState;
} catch (e) {}
function stepMap() {
  const t = new Date().toDateString();
  if (secState.day !== t) secState = { day: t, d: {} };
  return secState.d;
}
function stepCount(k) {
  const m = stepMap();
  if (state.days[k]) return PR_N;
  return Math.min(PR_N, m[k] || 0);
}
function stepState(k, n) {
  stepMap()[k] = n;
  try {
    localStorage.setItem(LS_KEY + '-step', JSON.stringify(secState));
  } catch (err) {}
}
function clearSecGold(k) {
  const m = stepMap();
  delete m[k];
  try {
    localStorage.setItem(LS_KEY + '-step', JSON.stringify(secState));
  } catch (err) {}
  if (!$('prayOverlay').hidden && prayCtx.k === k) drawSteps();
}
$('prayBody').addEventListener('click', e => {
  const ic = e.target.closest('.pr-ic');
  if (ic) {
    const i = +ic.dataset.i,
      c = stepCount(prayCtx.k);
    if (state.days[prayCtx.k]) {
      toast('Unmark the day to change its prayers');
      return;
    }
    setStep(i + 1 === c ? i : i + 1);
    return;
  } // tap an icon: said through it; tap the last said one to take it back
  const nb = e.target.closest('[data-step]');
  if (nb) {
    if (state.days[prayCtx.k] && +nb.dataset.step < 0) {
      toast('Unmark the day to change its prayers');
      return;
    }
    setStep(stepCount(prayCtx.k) + +nb.dataset.step);
  }
});
