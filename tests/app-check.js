const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const root = path.join(__dirname, '..');
const page = process.env.NYXORA_URL || pathToFileURL(path.join(root, 'index.html')).href;
const PARTS = ['orbits', 'worlds', 'layout'];
const chosen = process.argv.slice(2).filter((a) => PARTS.includes(a));
const wanted = chosen.length ? chosen : PARTS;
const shots = process.argv.includes('--shots');
const port = 9333 + PARTS.indexOf(wanted[0]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const exe = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find(fs.existsSync);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nyxora-'));
const flags = [
  '--headless=new',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  '--enable-gpu',
  '--no-first-run',
];
const browser = spawn(exe, [...flags, 'about:blank'], { stdio: 'ignore' });

const results = [];
const errors = [];
const waiting = new Map();
let id = 0;
let socket;

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    waiting.set(++id, [resolve, reject]);
    socket.send(JSON.stringify({ id, method, params }));
  });

const run = async (code) => {
  const helpers =
    'const $q = (s) => document.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, ms));';
  const reply = await send('Runtime.evaluate', {
    expression: `(async () => { ${helpers} ${code} })()`,
    awaitPromise: true,
    returnByValue: true,
  });
  if (reply.exceptionDetails)
    throw new Error(reply.exceptionDetails.exception?.description || reply.exceptionDetails.text);
  return reply.result.value;
};

const must = (ok, why) => {
  if (!ok) throw new Error(why);
};

const check = async (name, work) => {
  try {
    const note = await work();
    results.push(true);
    console.log(`PASS  ${name}${note ? `: ${note}` : ''}`);
  } catch (e) {
    results.push(false);
    console.log(`FAIL  ${name}: ${e.message}`);
  }
};

const screen = (width, height, mobile = false) =>
  send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile });

const shot = async (name) => {
  if (!shots) return;
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(root, 'docs/screenshots', `${name}.png`), Buffer.from(data, 'base64'));
};

const open = async (hash = '') => {
  await send('Page.navigate', { url: 'about:blank' });
  await send('Page.navigate', { url: page + hash });
  const start = Date.now();
  while (!(await run(`return document.body?.classList.contains('ready')`).catch(() => false))) {
    must(Date.now() - start < 60000, 'the app did not finish loading in 60 seconds');
    await wait(100);
  }
  return (Date.now() - start) / 1000;
};

const smooth = async () => {
  const fps = await run(`let n = 0; const t = performance.now();
    await new Promise((r) => { const f = () => { n++; performance.now() - t < 3000 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
    return Math.round(n / 3);`);
  must(fps >= 24, `${fps} frames a second`);
  return `${fps} frames a second`;
};

const visit = async (world, section, extra, name) => {
  await run(`location.hash = '${world}'`);
  await wait(5200);
  if (section) {
    await run(`$q('#story').scrollTop = $q('${section}').offsetTop + ${extra} * innerHeight`);
    await wait(2600);
  }
  if (name) await shot(name);
};

const compiled = () =>
  check('Every graphics program compiles', async () => {
    const [good, all] = await run(`const gl = R3.getContext(), list = R3.info.programs;
      return [list.filter((p) => gl.getProgramParameter(p.program, gl.LINK_STATUS)).length, list.length];`);
    must(good === all, `${all - good} of ${all} failed`);
    return `${all} programs`;
  });

const parts = {
  async orbits() {
    await check(
      'Opens without a server or installation',
      async () => `ready in ${(await open()).toFixed(1)} s`,
    );
    await check('Coastlines load, so Earth has land', async () =>
      must(!(await run('return geoFailed')), 'no coastline file'),
    );
    if (shots) await wait(7500);
    await shot('01-opening');
    await check('Scrolling the opening leads to the orbits', async () => {
      await run(`$q('#cover').scrollTop = 1e6`);
      await wait(3500);
      must((await run('return S.mode')) === 'orbits', 'still on the opening');
    });
    await wait(4500);
    await shot('02-orbits');
    await check('Orbits view runs smoothly', smooth);
    await check('Any date can be chosen', async () => {
      const day =
        await run(`const e = $q('#date'); e.value = '1969-07-20'; e.dispatchEvent(new Event('change')); await wait(400);
        return $q('#day').textContent + ' ' + $q('#mon').textContent;`);
      must(day === '20 July 1969', day);
      return day;
    });
    await check('Pause stops time and play restarts it', async () => {
      const [a, b, c] = await run(`if (!S.play) $q('#play').click(); await wait(300); $q('#play').click();
        const a = S.jd; await wait(600); const b = S.jd; $q('#play').click(); await wait(600); return [a, b, S.jd];`);
      must(a === b && c > b, `${a} ${b} ${c}`);
    });
    await check('Sunlight takes about 8 minutes to reach Earth', async () => {
      const text = await run(`$q('#today').click(); await wait(1500); $q('#light').click();
        for (let i = 0; i < 120; i++) { await wait(100); const t = $q('#pw').textContent; if (t.includes('Earth')) return t; } return 'never arrived';`);
      must(/^Reached Earth after 8 min/.test(text), text);
      return text;
    });
    await check('True distances can be switched on', async () => {
      const amount = await run(`$q('[name=scale][value="1"]').click(); await wait(3500); return S.m;`);
      must(amount > 0.98, String(amount));
    });
    await shot('03-true-distances');
    await visit('mars', '', 0);
    await check('Planet pages run smoothly', smooth);
  },

  async worlds() {
    await open('#jupiter');
    await wait(3000);
    await compiled();
    await check('All 11 worlds open with every chapter and no broken text', async () => {
      const bad =
        await run(`const bad = []; for (const w of WORLDS) { location.hash = w.id; await wait(250); const s = $q('#story');
        if ($q('.copy h2')?.getAttribute('aria-label') !== w.name) bad.push(w.id + ' title');
        if (document.querySelectorAll('#chapters button').length !== 4) bad.push(w.id + ' chapters');
        if (document.querySelectorAll('.place').length !== w.feats.length) bad.push(w.id + ' places');
        if (/undefined|NaN/.test(s.textContent)) bad.push(w.id + ' text');
        if (s.scrollWidth > innerWidth) bad.push(w.id + ' too wide'); } return bad;`);
      must(!bad.length, bad.join(', '));
    });
    await check('Scrolling opens the inside of a world and lights up its layers', async () => {
      await visit('earth', '.inside', 1.4, '08-inside');
      const [cut, layer] = await run('return [S.open, S.hi]');
      must(cut > 1.5 && layer >= 2, `${cut} ${layer}`);
      return `layer ${layer + 1} of 5 lit`;
    });
    await check('A place turns to face the viewer', async () => {
      await visit('mars', '.place', 0, '07-places');
      const off = await run('return Math.abs(bodies.mars.spinGoal - bodies.mars.spin)');
      must(off < 0.02, String(off));
    });
    if (shots) {
      await visit('saturn', '', 0, '05-saturn');
      await visit('mercury', '', 0, '04-mercury');
      await visit('jupiter', '.numbers', 0, '06-numbers');
      await visit('moon', '.trips', 0.5, '09-missions');
    }
  },

  async layout() {
    await open('#sizes');
    await check('All 121 size comparisons give a sensible answer', async () => {
      const bad =
        await run(`const pick = (s, w) => { const e = $q(s); e.value = w; e.dispatchEvent(new Event('change')); }, bad = [];
        for (const a of WORLDS) for (const b of WORLDS) { pick('#wa', a.id); pick('#wb', b.id);
          const t = $q('#fit').textContent + $q('#pull').textContent + $q('#stats').textContent;
          if (/undefined|NaN|Infinity/.test(t) || t.length < 60) bad.push(a.id + '/' + b.id); }
        pick('#wa', 'jupiter'); pick('#wb', 'earth'); return bad;`);
      must(!bad.length, bad.join(', '));
    });
    await wait(3000);
    await shot('10-sizes');
    await check('The worlds menu opens, and Escape closes it', async () => {
      const opened = await run(`$q('#worlds').click(); await wait(1400); return $q('#menu').open;`);
      await shot('11-menu');
      await send('Input.dispatchKeyEvent', {
        type: 'keyDown',
        key: 'Escape',
        code: 'Escape',
        windowsVirtualKeyCode: 27,
      });
      await wait(300);
      must(opened && !(await run(`return $q('#menu').open`)), 'menu state wrong');
    });
    await check('An unknown address falls back to the orbits', async () => {
      await run(`location.hash = 'nowhere'`);
      await wait(500);
      must((await run('return location.hash')) === '#orbits', 'no fallback');
    });
    await screen(360, 780, true);
    await check('Nothing is cut off on a 360 px phone', async () => {
      await open('#mars');
      const bad =
        await run(`const bad = []; for (const h of ['orbits', 'sizes', ...WORLDS.map((w) => w.id)]) { location.hash = h; await wait(200);
        if (document.documentElement.scrollWidth > innerWidth || $q('#story').scrollWidth > innerWidth) bad.push(h);
        for (const e of document.querySelectorAll('header>*,.copy h2,#dock>*')) { const r = e.getBoundingClientRect();
          if (r.width && r.right > innerWidth + 1) bad.push(h + ' ' + (e.id || e.className || e.tagName)); } } return bad;`);
      must(!bad.length, bad.join(', '));
    });
    if (shots) {
      await screen(390, 844, true);
      await open();
      await wait(7500);
      await shot('12-phone-opening');
      await visit('mercury', '', 0, '13-phone-mercury');
      await visit('orbits', '', 0, '14-phone-orbits');
    }
    await check('Works with the reduced motion setting', async () => {
      await screen(1440, 900);
      await send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
      });
      await open('#earth');
      await wait(1500);
      const [playing, close] = await run('return [S.play, isFinite(C0.d) && C0.d < 50]');
      must(!playing && close, `${playing} ${close}`);
    });
  },
};

const connect = async () => {
  let tab;
  for (let i = 0; i < 60 && !tab; i++) {
    await wait(250);
    const list = await fetch(`http://127.0.0.1:${port}/json`)
      .then((r) => r.json())
      .catch(() => []);
    tab = list.find((t) => t.type === 'page');
  }
  socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => (socket.onopen = r));
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const [resolve, reject] = waiting.get(message.id);
      waiting.delete(message.id);
      message.error ? reject(new Error(message.error.message)) : resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown')
      errors.push(message.params.exceptionDetails.exception?.description);
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error')
      errors.push(message.params.entry.text);
  };
  for (const area of ['Runtime', 'Page', 'Log']) await send(`${area}.enable`);
  await screen(1440, 900);
};

const main = async () => {
  await connect();
  for (const part of wanted) await parts[part]();
  await check(`No errors in the browser console (${wanted.join(', ')})`, async () =>
    must(!errors.length, errors.slice(0, 3).join(' | ')),
  );
  const passed = results.filter(Boolean).length;
  console.log(`${passed} of ${results.length} checks passed, ${new Date().toDateString()}`);
  await send('Browser.close').catch(() => {});
  await wait(600);
  try {
    fs.rmSync(profile, { recursive: true, force: true });
  } catch {
    console.log(`Temporary folder left at ${profile}`);
  }
  process.exit(passed === results.length ? 0 : 1);
};

main().catch((e) => {
  console.error(e);
  browser.kill();
  process.exit(1);
});
