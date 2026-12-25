/* Backup and restore */
/* ---------- backup / restore ---------- */
$('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'on-my-knees-backup-' + todayK() + '.json';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  toast('Backup saved to your downloads');
  setBackupInfo({ at: Date.now(), snooze: 0 });
  drawBackupNote();
};
/* "40 mornings, 21 resolutions and 3 reflections": what a record holds, for the restore question */
function historySummary(s) {
  const n = Object.keys(s.days || {}).length,
    r = Object.values(s.resolutions || {}).filter(x => x && x.text).length,
    f = Object.values(s.reflections || {}).filter(x => x && x.text).length;
  const parts = [`${num(n)} ${n === 1 ? 'morning' : 'mornings'}`];
  if (r) parts.push(`${r} ${r === 1 ? 'resolution' : 'resolutions'}`);
  if (f) parts.push(`${f} ${f === 1 ? 'reflection' : 'reflections'}`);
  return parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
}
function hasHistory(s) {
  return !!(Object.keys(s.days).length || Object.keys(s.resolutions).length || Object.keys(s.reflections).length);
}
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || !d.days || typeof d.days !== 'object') throw 0;
      const restore = () => {
        state = Object.assign(blankState(), d);
        save();
        evalBadges(false);
        calMonth = null;
        render();
        toast('Backup restored');
      };
      // a restore replaces everything, so ask first, saying what each holds (no need when this phone has nothing yet)
      if (!hasHistory(state)) restore();
      else
        confirmBox(
          'Replace your history with this backup?',
          `The backup${d.updatedAt ? ` (saved ${fmtDate(new Date(d.updatedAt).toISOString())})` : ''} has ${historySummary(d)}. It will replace everything on this phone now: ${historySummary(state)}. This can’t be undone.`,
          'Replace',
          restore
        );
    } catch (err) {
      toast('That file isn’t an On My Knees backup');
    }
    e.target.value = '';
  };
  r.readAsText(f);
};
