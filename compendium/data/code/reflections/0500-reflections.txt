/* The reflections notepad */
/* ---------- reflections notepad ---------- */
let reflCtx = null,
  reflDelArmed = false;
const reflGet = c => (state.reflections[c.k] && state.reflections[c.k].text ? state.reflections[c.k] : null);
function openRefl(c) {
  reflCtx = c;
  const r = reflGet(c),
    rs = resolGet(c.k);
  $('reflTitle').textContent = c.k === todayK() ? 'Today’s reflection' : `Reflection for ${fmtShort(fromDk(c.k))}`;
  $('reflMeta').textContent = [
    SCRIPTURE[passageIdx(c.k)].theme,
    rs ? `Today I will: ${rs}` : '',
    r ? `Last saved ${fmtShort(r.updatedAt)}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
  $('reflText').value = r ? r.text : '';
  reflDelArmed = false;
  $('reflDelete').textContent = 'Delete reflection';
  $('reflDelete').hidden = !r;
  show('reflOverlay');
  setTimeout(() => $('reflText').focus(), 50);
}
function reflBack() {
  const b = reflCtx && reflCtx.back;
  if (b === 'calDayOverlay') {
    drawCalDay();
    show(b);
  }
}
$('reflCancel').onclick = () => {
  hide('reflOverlay');
  reflBack();
};
$('reflSave').onclick = () => {
  const t = $('reflText').value.trim();
  if (t) state.reflections[reflCtx.k] = { text: t, updatedAt: new Date().toISOString() };
  else delete state.reflections[reflCtx.k];
  save();
  render();
  hide('reflOverlay');
  toast(t ? 'Reflection saved' : 'Reflection removed');
  evalBadges(true);
  reflBack();
};
$('reflDelete').onclick = () => {
  if (!reflDelArmed) {
    reflDelArmed = true;
    $('reflDelete').textContent = 'Tap again to delete this reflection';
    return;
  }
  delete state.reflections[reflCtx.k];
  save();
  render();
  hide('reflOverlay');
  toast('Reflection deleted');
  evalBadges(false);
  reflBack();
};
