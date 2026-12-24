/* Finishing and unmarking a morning */
function doneBox() {
  const k = prayCtx.k,
    t = todayK(),
    d = state.days[k];
  if (d) {
    const st = streaks();
    return `<div class="done-box" id="doneBox"><p>${k === t ? 'This morning’s prayers are complete' : 'This morning’s prayers are counted'}</p><span class="meta">${k === t && st.cur > 1 ? `${st.cur} mornings in a row. ` : ''}Thanks be to God.</span><button class="link-btn" id="unmarkDoneBtn" style="color:var(--dawn);padding:0;min-height:36px">Unmark this day</button></div>`;
  }
  if (k > t)
    return `<div class="done-box" id="doneBox"><p>Not yet</p><span class="meta">This day hasn’t come yet.</span></div>`;
  return `<div class="done-box" id="doneBox"><p>${k === t ? 'Finish this morning’s prayers' : 'Finish this day’s prayers'}</p><span class="meta">When you have prayed every part, tap below to count this morning.</span><button class="btn primary" id="finishBtn">Amen. Prayers finished</button></div>`;
}
function bindDone() {
  const f = $('finishBtn');
  if (f)
    f.onclick = () => {
      const k = prayCtx.k;
      addDay(k, { src: 'app', bible });
      stepState(k, PR_N);
      drawSteps();
      $('doneSlot').innerHTML = doneBox();
      bindDone();
      toast('Prayers finished. Thanks be to God.');
    };
  const u = $('unmarkDoneBtn');
  if (u)
    u.onclick = () => {
      const k = prayCtx.k;
      confirmBox(
        k === todayK() ? 'Unmark today?' : 'Unmark this day?',
        'This day will show as not prayed, and its prayers go back to the start: no gold.',
        'Unmark',
        () => {
          unmarkDay(k);
          toast('Day unmarked');
        }
      );
    };
}
