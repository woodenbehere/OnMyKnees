/* A gentle reminder to save a backup: everything lives only on this phone */
// when the last backup was saved, and until when "Later" put the reminder off; kept apart from the history,
// so restoring an old backup doesn't bring back an old date
const BACKUP_KEY = LS_KEY + '-backup';
function backupInfo() {
  try {
    return JSON.parse(localStorage.getItem(BACKUP_KEY) || 'null') || {};
  } catch (e) {
    return {};
  }
}
function setBackupInfo(o) {
  try {
    localStorage.setItem(BACKUP_KEY, JSON.stringify(Object.assign(backupInfo(), o)));
  } catch (e) {}
}
// null: no reminder. -1: never backed up. Otherwise: days since the last backup.
function backupDue() {
  if (Object.keys(state.days).length < 7) return null; // nothing much to lose yet
  const b = backupInfo(),
    now = Date.now();
  if (b.snooze && now < b.snooze) return null;
  if (b.at && now - b.at < 30 * 864e5) return null;
  return b.at ? Math.floor((now - b.at) / 864e5) : -1;
}
function drawBackupNote() {
  const el = $('backupNote'),
    d = backupDue();
  el.hidden = d === null;
  if (d === null) return;
  el.innerHTML = `<span>${d < 0 ? 'Your mornings are kept only on this phone. Save a backup so they’re safe if anything happens to it.' : `It’s been ${d} days since your last backup.`}</span><span class="backup-acts"><button class="link-btn" id="backupNow">Save a backup</button><button class="link-btn" id="backupLater">Later</button></span>`;
  $('backupNow').onclick = () => $('exportBtn').click();
  $('backupLater').onclick = () => {
    setBackupInfo({ snooze: Date.now() + 7 * 864e5 });
    drawBackupNote();
  };
}
