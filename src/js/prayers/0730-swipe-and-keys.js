/* Swiping and the arrow keys */
/* Swipe the prayer box: left = Amen, on to the next prayer; right = back one. */
let swipe = null;
$('prayBody').addEventListener(
  'touchstart',
  e => {
    const box = e.target.closest('.next-prayer');
    if (!box || e.touches.length !== 1) return;
    swipe = { box, x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, horiz: null };
  },
  { passive: true }
);
$('prayBody').addEventListener(
  'touchmove',
  e => {
    if (!swipe) return;
    const t = e.touches[0],
      dx = t.clientX - swipe.x,
      dy = t.clientY - swipe.y;
    if (swipe.horiz === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) swipe.horiz = Math.abs(dx) > Math.abs(dy);
    if (swipe.horiz) {
      swipe.dx = dx;
      swipe.box.style.transition = 'none';
      swipe.box.style.transform = `translateX(${dx * 0.5}px)`;
      swipe.box.style.opacity = String(1 - Math.min(0.5, Math.abs(dx) / 400));
    }
  },
  { passive: true }
);
function endSwipe() {
  if (!swipe) return;
  const { box, dx, horiz } = swipe;
  swipe = null;
  box.style.transition = 'transform .2s,opacity .2s';
  box.style.transform = '';
  box.style.opacity = '';
  if (horiz && Math.abs(dx) >= 50) {
    const k = prayCtx.k;
    if (state.days[k]) {
      if (dx > 0) toast('Unmark the day to change its prayers');
      return;
    }
    setStep(stepCount(k) + (dx < 0 ? 1 : -1), true);
  }
}
$('prayBody').addEventListener('touchend', endSwipe);
$('prayBody').addEventListener('touchcancel', () => {
  if (swipe) {
    swipe.box.style.transform = '';
    swipe.box.style.opacity = '';
    swipe = null;
  }
});
document.addEventListener('keydown', e => {
  if ($('prayOverlay').hidden || !$('confirmOverlay').hidden) return;
  if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    if (state.days[prayCtx.k]) return;
    e.preventDefault();
    setStep(stepCount(prayCtx.k) + (e.key === 'ArrowRight' ? 1 : -1));
  }
});
