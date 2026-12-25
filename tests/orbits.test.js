const fs = require('fs'),
  path = require('path'),
  test = require('node:test'),
  assert = require('node:assert');
const script = fs.readFileSync(path.join(__dirname, '../script.js'), 'utf8').replace(/\r/g, '');
const part = (from, to) => script.slice(script.indexOf(from), script.indexOf(to));
const { kepler, place, meanAt, WORLDS } = new Function(`
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  const THREE = { Vector3: class { constructor(x, y, z) { this.x = x; this.y = y; this.z = z; } } };
  ${part('const WORLDS', 'const CITIES')}
  ${part('const kepler', 'const dist =')}
  return { kepler, place, meanAt, WORLDS };`)();

const planet = (id) => WORLDS.find((w) => w.id === id);
const centuries = (iso) => (Date.parse(iso) / 86400000 + 2440587.5 - 2451545) / 36525;
const at = (id, iso) => {
  const T = centuries(iso),
    el = planet(id).el;
  return place(el, meanAt(el, T), T);
};
const minus = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }),
  size = (v) => Math.hypot(v.x, v.y, v.z);
const angle = (a, b) => (Math.acos((a.x * b.x + a.y * b.y + a.z * b.z) / size(a) / size(b)) * 180) / Math.PI;
const fromEarth = (id, iso) => minus(id === 'sun' ? { x: 0, y: 0, z: 0 } : at(id, iso), at('earth', iso));
const apart = (a, b, iso) => angle(fromEarth(a, iso), fromEarth(b, iso));
const log = (t, text) => t.diagnostic(text);

test("Kepler's equation is solved for every orbit shape used", (t) => {
  let worst = 0;
  for (const e of [0, 0.0167, 0.0934, 0.2056, 0.2488])
    for (let M = 0; M < 6.28; M += 0.05) {
      const E = kepler(M, e);
      worst = Math.max(worst, Math.abs(E - e * Math.sin(E) - M));
    }
  log(t, `largest error ${worst.toExponential(1)} radians`);
  assert.ok(worst < 1e-10);
});
test('Earth is closest to the Sun in early January 2027', (t) => {
  let best = [9, 0];
  for (let d = 0; d < 365; d++) {
    const iso = new Date(Date.UTC(2026, 9, 1) + d * 86400000).toISOString(),
      r = size(at('earth', iso));
    if (r < best[0]) best = [r, iso.slice(0, 10)];
  }
  log(t, `closest on ${best[1]} at ${best[0].toFixed(4)} AU`);
  assert.match(best[1], /^2027-01-0[1-6]$/);
  assert.ok(Math.abs(best[0] - 0.9833) < 0.0005);
});
test('Great conjunction: Jupiter and Saturn almost touch on 21 December 2020', (t) => {
  const a = apart('jupiter', 'saturn', '2020-12-21T18:00Z');
  log(t, `${a.toFixed(2)} degrees apart`);
  assert.ok(a < 0.3);
});
test('Transit of Venus: Venus crosses the Sun on 6 June 2012', (t) => {
  const a = apart('venus', 'sun', '2012-06-06T01:30Z');
  log(t, `${a.toFixed(2)} degrees from the centre of the Sun`);
  assert.ok(a < 0.27);
});
test('Transit of Mercury: Mercury crosses the Sun on 11 November 2019', (t) => {
  const a = apart('mercury', 'sun', '2019-11-11T15:20Z');
  log(t, `${a.toFixed(2)} degrees from the centre of the Sun`);
  assert.ok(a < 0.27);
});
test('Mars makes its record close approach on 27 August 2003', (t) => {
  const d = size(fromEarth('mars', '2003-08-27T10:00Z'));
  log(t, `${d.toFixed(4)} AU from Earth, published value 0.3727`);
  assert.ok(Math.abs(d - 0.3727) < 0.002);
});
test('Mars is opposite the Sun on 16 January 2025', (t) => {
  const a = apart('mars', 'sun', '2025-01-16T02:30Z');
  log(t, `${a.toFixed(1)} degrees from the Sun`);
  assert.ok(a > 175);
});
test('Year lengths shown in the app match the orbit data', (t) => {
  let worst = [0, ''];
  for (const w of WORLDS.filter((x) => x.el)) {
    const days = (36525 * 360) / w.el[4],
      off = Math.abs(days / w.year - 1) * 100;
    if (off > worst[0]) worst = [off, w.name];
  }
  log(t, `largest difference ${worst[0].toFixed(2)} percent, for ${worst[1]}`);
  assert.ok(worst[0] < 1);
});
