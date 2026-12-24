/* Dates as day keys, formatting, and saving */
/* ---------- dates: a day runs midnight to midnight on this phone's clock ---------- */
const pad = n => String(n).padStart(2, '0');
const dk = d => {
  const x = new Date(d);
  return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate());
};
const fromDk = k => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (k, n) => {
  const d = fromDk(k);
  d.setDate(d.getDate() + n);
  return dk(d);
};
const todayK = () => dk(new Date());
const daysBetween = (a, b) => Math.round((fromDk(b) - fromDk(a)) / 86400000);
const fmtDate = iso =>
  new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const fmtLong = d => new Date(d).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
const fmtShort = iso => new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const fmtTime = iso => new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
const num = n => n.toLocaleString();

function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {}
}
