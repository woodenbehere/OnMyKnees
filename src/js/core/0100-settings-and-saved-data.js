/* App settings, the saved data and loading it */
const APP_VERSION = '@@VERSION@@';
const REQUIRE_PIN = true; // the blank copy sets this to false: no PIN until you choose one
const LS_KEY = 'onmyknees-data',
  THEME_KEY = 'onmyknees-theme',
  PIN_KEY = 'onmyknees-pin';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function blankState() {
  return { v: 1, days: {}, reflections: {}, resolutions: {}, badges: {}, updatedAt: 0 };
}
let state = blankState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    const s = JSON.parse(raw);
    if (s && s.days && typeof s.days === 'object') state = Object.assign(blankState(), s);
  }
} catch (e) {}
