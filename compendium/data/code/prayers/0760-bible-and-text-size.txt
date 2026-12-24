/* The DR | WEB switch and the a / A text size */
const FS_STEPS = [0.85, 1, 1.15, 1.3, 1.5, 1.75];
let fsIdx = 1;
try {
  const v = parseInt(localStorage.getItem(LS_KEY + '-fs'), 10);
  if (v >= 0 && v < FS_STEPS.length) fsIdx = v;
} catch (e) {}
function applyFs() {
  $('prayBody').style.setProperty('--ps', FS_STEPS[fsIdx]);
  $('fsDown').disabled = fsIdx === 0;
  $('fsUp').disabled = fsIdx === FS_STEPS.length - 1;
}
function stepFs(d) {
  fsIdx = Math.max(0, Math.min(FS_STEPS.length - 1, fsIdx + d));
  try {
    localStorage.setItem(LS_KEY + '-fs', fsIdx);
  } catch (e) {}
  applyFs();
}
$('bibleBtn').addEventListener('click', e => {
  const b = e.target.closest('[data-b]');
  if (!b || b.dataset.b === bible) return;
  bible = b.dataset.b;
  try {
    localStorage.setItem(LS_KEY + '-bible', bible);
  } catch (err) {}
  applyBible();
  redrawKeepingPlace();
  toast(bible === 'web' ? 'Verses from the World English Bible' : 'Verses from the Douay-Rheims');
});
applyBible();
$('fsDown').onclick = () => stepFs(-1);
$('fsUp').onclick = () => stepFs(1);
applyFs();
