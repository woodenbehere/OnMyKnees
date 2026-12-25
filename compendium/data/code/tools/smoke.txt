#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    await pg.addInitScript(() => {
      // a pretend controller, so the game controller code can be tested without one
      window.__pad = {
        index: 0,
        id: 'smoke test pad',
        connected: true,
        axes: [0, 0, 0, 0],
        buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })),
      };
      navigator.getGamepads = () => [window.__pad];
    });
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(
      () => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden
    );
    if (hasPin) await shot('0-pin');
    if (hasPin)
      await step('create a PIN', async () => {
        for (let k = 0; k < 2; k++) {
          for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
          await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
        }
        await pg.waitForTimeout(300);
        if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
      });
    await step('footer version', async () => {
      const v = await pg.evaluate(
        () => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent
      );
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);

    /* ---- On My Knees walk-through: pray the morning through (taps, a swipe, a game controller), close and reopen
       to check it resumes, finish, then the calendar day and the reflections notepad, and last a home screen
       filled with generic sample history (built-in suggestions only, never real entries). ---- */
    const count = () => pg.evaluate(() => stepCount(prayCtx.k));
    const amen = async times => {
      for (let i = 0; i < times; i++) {
        await tap('.np-amen');
        await pg.waitForTimeout(60);
      }
    };
    const pad = async button => {
      // press and release one button on the fake controller, letting the app's polling loop see each
      await pg.evaluate(b => (window.__pad.buttons[b].pressed = true), button);
      await pg.waitForTimeout(120);
      await pg.evaluate(b => (window.__pad.buttons[b].pressed = false), button);
      await pg.waitForTimeout(120);
    };
    await step('open the prayers', async () => {
      await tap('#prayBtn');
      await pg.waitForTimeout(300);
      if (await pg.evaluate(() => $('prayOverlay').hidden)) throw new Error('prayer sheet did not open');
      if ((await pg.locator('.pr-ic').count()) !== 8) throw new Error('expected 8 prayer icons');
    });
    await shot('2-prayers-start');
    await step('Amen through three prayers', async () => {
      await amen(3);
      if ((await count()) !== 3) throw new Error('count is not 3 after three Amens');
      if (!(await pg.evaluate(() => !!document.querySelector('#nextPrayer .pick-chips'))))
        throw new Error('“Today I will…” choices not in the box');
    });
    await shot('3-prayers-today-i-will');
    await step('game controller: ✕ forward, ○ back', async () => {
      await pg.evaluate(() => {
        const ev = new Event('gamepadconnected');
        Object.defineProperty(ev, 'gamepad', { value: window.__pad });
        dispatchEvent(ev);
      });
      await pg.waitForTimeout(150);
      await pad(0);
      if ((await count()) !== 4) throw new Error('✕ did not move on to the next prayer');
      await pad(1);
      if ((await count()) !== 3) throw new Error('○ did not go back');
    });
    await step('swipe left', async () => {
      await pg.evaluate(() => {
        const b = document.querySelector('.next-prayer'),
          r = b.getBoundingClientRect(),
          x = r.left + r.width / 2,
          y = r.top + 30,
          T = (x, y) => new Touch({ identifier: 1, target: b, clientX: x, clientY: y });
        b.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [T(x, y)] }));
        b.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, touches: [T(x - 60, y)] }));
        b.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, touches: [T(x - 120, y)] }));
        b.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [] }));
      });
      await pg.waitForTimeout(250);
      if ((await count()) !== 4) throw new Error('swipe left did not move on');
    });
    await step('close and reopen: picks up where it left off', async () => {
      await tap('#prayClose');
      await pg.waitForTimeout(150);
      await tap('#prayBtn');
      await pg.waitForTimeout(300);
      const gap = await pg.evaluate(() => {
        const sh = document.querySelector('#prayOverlay .sheet');
        return $('prRow').getBoundingClientRect().top - sh.querySelector('.sheet-head').getBoundingClientRect().bottom;
      });
      if (Math.abs(gap - 4) > 2) throw new Error(`icon row is ${Math.round(gap)} px under the header, not 4`);
    });
    await shot('4-prayers-resumed');
    await step('finish the morning', async () => {
      await amen(4);
      if ((await count()) !== 8) throw new Error('not all eight said');
      await shot('5-prayers-all-said');
      await tap('#finishBtn');
      await pg.waitForTimeout(500);
      if (!(await pg.evaluate(() => !!state.days[todayK()]))) throw new Error('the morning was not counted');
    });
    await step('first achievement', async () => {
      if (await pg.evaluate(() => $('badgeOverlay').hidden)) throw new Error('no achievement card');
      await shot('6-achievement');
      const sunY = () =>
        pg.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('#todayCard .sun')).transform).f);
      if ((await sunY()) < 30) throw new Error('the sun rose behind the achievement card instead of waiting');
      await pg.keyboard.press('Escape'); // closes the card and the prayers: now the sunrise can be seen
      await pg.waitForTimeout(350);
      const mid = await sunY();
      if (!(mid > 0.5 && mid < 37.5)) throw new Error(`the sun is not rising (offset ${mid} px after 0.35 s)`);
      await pg.waitForTimeout(1500);
      if ((await sunY()) > 0.5) throw new Error('the sun did not finish rising');
      await pg.keyboard.press('Escape');
      await pg.evaluate(() => document.querySelectorAll('.spark').forEach(e => e.remove())); // the sparks fall for up to 7.5 s
      await pg.waitForTimeout(2600); // let the toast fade before the next shots
    });
    await step('a day from the calendar', async () => {
      await pg.evaluate(() => openCalDay(todayK()));
      await pg.waitForTimeout(250);
      if (await pg.evaluate(() => $('calDayOverlay').hidden)) throw new Error('calendar day did not open');
      await shot('7-calendar-day');
      await pg.keyboard.press('Escape');
      await pg.waitForTimeout(150);
    });
    await step('the reflections notepad', async () => {
      await pg.evaluate(() => openRefl({ k: todayK() }));
      await pg.waitForTimeout(250);
      if (await pg.evaluate(() => $('reflOverlay').hidden)) throw new Error('reflections did not open');
      await shot('8-reflection');
      await tap('#reflCancel');
      await pg.waitForTimeout(150);
    });
    await step('home with sample history', async () => {
      await pg.evaluate(() => {
        // generic sample: most of the last six weeks prayed, built-in resolutions, one plain reflection
        const s = blankState(),
          t = todayK();
        for (let i = 1; i <= 42; i++) {
          if (i % 9 === 4 || i % 13 === 7) continue;
          const k = addDays(t, -i),
            d = fromDk(k);
          d.setHours(i % 3 ? 6 : 7, 10 + (i % 40), 0, 0);
          s.days[k] = { at: d.toISOString(), src: 'app', bible: i % 2 ? 'dr' : 'web', noon: false };
          if (i % 2) s.resolutions[k] = { text: RESOLUTIONS[i % RESOLUTIONS.length], at: d.toISOString() };
        }
        s.reflections[addDays(t, -2)] = {
          text: 'Sample reflection: a quiet morning, and the resolution was kept.',
          updatedAt: new Date().toISOString(),
        };
        s.updatedAt = Date.now();
        localStorage.setItem(LS_KEY, JSON.stringify(s));
        localStorage.removeItem(LS_KEY + '-step');
      });
      await pg.reload();
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) {
        for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
        await pg.waitForTimeout(400);
      }
      await pg.evaluate(() => {
        badgeQueue = [];
        document.querySelectorAll('.overlay').forEach(o => (o.hidden = true));
      });
      if ((await pg.evaluate(() => streaks().longest)) < 3) throw new Error('sample history did not load');
    });
    await shot('9-home-sample-history', true);
    await step('the backup reminder', async () => {
      if (await pg.evaluate(() => $('backupNote').hidden))
        throw new Error('no backup reminder with six weeks of history');
      await tap('#backupLater');
      await pg.waitForTimeout(100);
      if (!(await pg.evaluate(() => $('backupNote').hidden))) throw new Error('“Later” did not put the reminder off');
    });
    await step('restoring a backup asks first', async () => {
      await pg.evaluate(() => {
        const dt = new DataTransfer();
        dt.items.add(
          new File(
            [
              JSON.stringify({
                v: 1,
                days: { [todayK()]: { at: new Date().toISOString(), src: 'mark', bible: '', noon: false } },
              }),
            ],
            'b.json'
          )
        );
        $('importFile').files = dt.files;
        $('importFile').dispatchEvent(new Event('change'));
      });
      await pg.waitForTimeout(300);
      if (await pg.evaluate(() => $('confirmOverlay').hidden)) throw new Error('restore did not ask first');
      if (!(await pg.evaluate(() => /1 morning/.test($('confirmText').textContent))))
        throw new Error('restore question does not say what the backup holds');
      await pg.keyboard.press('Escape'); // Escape on the confirm box is “Keep it”
      await pg.waitForTimeout(150);
      if ((await pg.evaluate(() => Object.keys(state.days).length)) < 20)
        throw new Error('the history was replaced although the restore was cancelled');
    });
    await step('clear history with the PIN', async () => {
      await tap('#clearHistBtn');
      await pg.waitForTimeout(150);
      for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
      await pg.waitForTimeout(400);
      const r = await pg.evaluate(() => ({
        locked: !$('lockScreen').hidden,
        mem: Object.keys(state.days).length,
        saved: Object.keys(JSON.parse(localStorage.getItem(LS_KEY)).days).length,
        stat: $('stats').querySelector('b').textContent,
      }));
      if (r.locked || r.mem || r.saved || r.stat !== '0')
        throw new Error('clearing history did not finish: ' + JSON.stringify(r));
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
