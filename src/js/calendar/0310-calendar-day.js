/* One day from the calendar */
let calDayK = null;
function openCalDay(k) {
  calDayK = k;
  drawCalDay();
  show('calDayOverlay');
}
function drawCalDay() {
  const k = calDayK,
    p = state.days[k],
    t = todayK();
  $('calDayTitle').textContent = k === t ? `Today, ${fmtShort(fromDk(k))}` : fmtLong(fromDk(k));
  $('calDayMeta').textContent =
    (p
      ? `${p.src === 'app' ? 'Prayed here' : 'Marked prayed'}${p.noon ? '' : ` at ${fmtTime(p.at)}`}`
      : k === t
        ? 'Not yet prayed today.'
        : 'Not marked as prayed.') + ` · ${SCRIPTURE[passageIdx(k)].theme}`;
  const rs = resolGet(k);
  $('calDayResol').hidden = !rs;
  if (rs) $('calDayResolText').textContent = rs;
  const r = state.reflections[k];
  $('calDayRefl').hidden = !(r && r.text);
  if (r && r.text) $('calDayReflText').textContent = r.text;
  $('calDayReflBtn').textContent = r && r.text ? 'View or edit reflection' : 'Add reflection';
  const add = $('calDayAdd');
  add.textContent = p
    ? k === t
      ? 'Unmark today'
      : 'Unmark this day'
    : k === t
      ? 'Mark today prayed'
      : 'I prayed this day';
  add.classList.toggle('rose', !!p);
}
$('calDayClose').onclick = () => hide('calDayOverlay');
$('calDayReflBtn').onclick = () => {
  hide('calDayOverlay');
  openRefl({ k: calDayK, back: 'calDayOverlay' });
};
$('calDayPray').onclick = () => {
  hide('calDayOverlay');
  openPrayers(calDayK);
};
$('calDayAdd').onclick = () => {
  const k = calDayK;
  hide('calDayOverlay');
  if (state.days[k])
    confirmBox(
      k === todayK() ? 'Unmark today?' : 'Unmark this day?',
      `${fmtLong(fromDk(k))} will show as not prayed, and that morning’s prayers go back to the start: no gold.`,
      'Unmark',
      () => {
        unmarkDay(k);
        toast('Day unmarked');
        drawCalDay();
        show('calDayOverlay');
      },
      () => show('calDayOverlay')
    );
  else openMark(k);
};
