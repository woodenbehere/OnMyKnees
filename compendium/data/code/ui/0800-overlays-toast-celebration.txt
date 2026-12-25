/* Pop-ups, the toast and the celebration */
/* ---------- overlays, toast, celebration ---------- */
function show(id) {
  $(id).hidden = false;
}
function hide(id) {
  $(id).hidden = true;
  riseSun(); // a sunrise waiting behind this pop-up can now be seen
}
document.querySelectorAll('.overlay').forEach(o =>
  o.addEventListener('click', e => {
    if (e.target === o) {
      if (o.id === 'confirmOverlay') return $('confirmNo').click(); // a tap outside means “Keep it”
      if (o.id === 'badgeOverlay') {
        badgeQueue = [];
      }
      hide(o.id);
    }
  })
);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!$('confirmOverlay').hidden) return $('confirmNo').click(); // Escape on the confirm box means “Keep it”, and nothing else closes
    badgeQueue = [];
    document.querySelectorAll('.overlay').forEach(o => (o.hidden = true));
    riseSun();
  }
});
let toastT;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (t.hidden = true), 3200);
}
function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'spark' + (i % 5 === 0 ? ' v' : i % 7 === 0 ? ' r' : '');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--dx', Math.random() * 120 - 60 + 'px');
    p.style.setProperty('--rot', '0deg');
    const sz = 5 + Math.random() * 6;
    p.style.width = p.style.height = sz + 'px';
    p.style.animationDuration = 3 + Math.random() * 3 + 's';
    p.style.animationDelay = Math.random() * 1.5 + 's';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 8000);
  }
}
