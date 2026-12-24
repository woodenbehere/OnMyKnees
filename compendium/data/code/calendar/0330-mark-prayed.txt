/* Marking a morning prayed without the app */
/* ---------- mark a morning prayed (prayed without the app) ---------- */
let markK = null;
function openMark(k) {
  markK = k;
  const t = todayK();
  $('markTitle').textContent = k === t ? 'Mark today prayed' : 'Mark a morning prayed';
  $('markMeta').textContent =
    (k === t ? `For today, ${fmtLong(new Date())}.` : `For ${fmtLong(fromDk(k))}.`) +
    ' Use this when you prayed without the app.';
  show('markOverlay');
}
$('markCancel').onclick = () => hide('markOverlay');
$('markGo').onclick = () => {
  const k = markK,
    t = todayK();
  hide('markOverlay');
  addDay(k, { src: 'mark' });
  toast(k === t ? 'Today is marked prayed. God bless you both.' : `Marked prayed for ${fmtShort(fromDk(k))}`);
};
