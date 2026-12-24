/* Opening the prayers and picking up where you left off */
function redrawKeepingPlace() {
  if ($('prayOverlay').hidden) return;
  const sh = $('prayOverlay').querySelector('.sheet'),
    y = sh.scrollTop;
  drawPrayers();
  sh.scrollTop = y;
}
function openPrayers(k) {
  prayCtx = { k };
  show('prayOverlay');
  drawPrayers();
  $('prayOverlay').querySelector('.sheet').scrollTop = 0;
  resumePlace();
}
/* Pick up where you left off: progress is saved on every tap and swipe (today only).
   In progress → jump to the icon row and next-prayer box, just under the header.
   All said but not finished → jump to the Finish button. Not started or finished → stay at the top. */
function resumePlace() {
  const k = prayCtx.k,
    c = stepCount(k);
  if (state.days[k] || c <= 0) return;
  const target = c >= PR_N ? $('doneBox') : $('prRow');
  if (!target) return;
  requestAnimationFrame(() => {
    const sh = $('prayOverlay').querySelector('.sheet'),
      head = sh.querySelector('.sheet-head').offsetHeight,
      sp = $('praySpacer');
    const top = Math.max(
      0,
      sh.scrollTop + target.getBoundingClientRect().top - sh.getBoundingClientRect().top - head - 4
    );
    const padB = parseFloat(getComputedStyle(sh).paddingBottom) || 0;
    for (let i = 0; i < 3; i++) {
      // room at the end so the target can reach the top (measured from where the spacer starts, since scrollHeight never drops below the sheet's height)
      const end = sh.scrollTop + sp.getBoundingClientRect().top - sh.getBoundingClientRect().top + padB;
      sp.style.height = Math.max(0, Math.ceil(top + sh.clientHeight - end)) + 'px';
    }
    sh.scrollTop = top;
  });
}
$('prayClose').onclick = () => hide('prayOverlay');
