/* Views: routing, the worlds menu, orbits and their time dock, sizes and the opening. */

function go(hash) {
  const h = (hash || '').replace('#', ''), known = byId[h] ? 'world' : ['orbits', 'sizes'].includes(h) ? h : null;
  if (!known) { if (S.mode !== 'cover') location.hash = 'orbits'; return; }
  if ($('#menu').open) $('#menu').close();
  const was = S.mode; $('#cover').hidden = true; S.mode = known; document.body.dataset.mode = known; S.pulse = null; $('#pulse').hidden = true; if (known !== 'orbits') S.mGoal = 0;
  if (known === 'world') { S.id = h; S.hi = -1; S.feat = -1; S.st = 'poster'; refine(h); }
  if (known !== 'world') hangPhoto(null); for (const [id, m] of [['#orbits', 'orbits'], ['#story', 'world'], ['#chapters', 'world'], ['#sizes', 'sizes']]) $(id).hidden = m !== known;
  for (const a of $$('header nav a,#menu a')) a.hash === '#' + (known === 'world' ? h : known) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (known === 'world') tellStory(); labels();
  if (known === 'orbits') { user.th = was === 'world' ? C0.th : user.th; user.ph = .52; user.d = showAll(); notes(); drawRuler(true); }
  if (known === 'sizes') compare();
  if (known !== 'sizes') fly(was === 'cover' ? 4 : 2.6);
  document.title = (known === 'world' ? byId[h].name : { orbits: 'Orbits', sizes: 'Sizes' }[known]) + ' | Nyxora solar system explorer';
}

/* ---------- worlds menu ---------- */
$('#menu ol').innerHTML = WORLDS.map((w, i) => `<li style="--i:${i};--c:${w.tint}"><a href="#${w.id}"><i style="--s:${(6 + 26 * Math.pow(w.mr / 695700, .33)).toFixed(1)}px"></i><b>${w.name}</b><span lang="ja">${w.ja}</span></a></li>`).join('');
$('#worlds').onclick = () => $('#menu').showModal(); $('#shut').onclick = () => $('#menu').close();
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) $('#menu').close(); });

/* ---------- time dock ---------- */
const dateBox = $('#date'), ruler = $('#ruler'), LO = jdOf(new Date(1800, 0, 2)), HI = jdOf(new Date(2050, 11, 30)), MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const iso = jd => { const d = dateOf(jd), p = (n, l = 2) => String(n).padStart(l, '0'); return `${p(d.getFullYear(), 4)}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
S.speed = 7;
function playing(on) { S.play = on; $('#play').classList.toggle('on', on); $('#play').setAttribute('aria-label', on ? 'Pause time' : 'Play time'); }
const setDay = jd => { S.jd = clamp(jd, LO, HI); playing(false); };
$('#play').onclick = () => { if (!S.play && S.jd >= HI) S.jd = jdOf(new Date()); playing(!S.play); };
$('#today').onclick = () => { S.glide = jdOf(new Date()); playing(false); };
dateBox.onchange = () => { const [y, m, d] = dateBox.value.split('-').map(Number); if (y >= 1800 && y <= 2050) setDay(jdOf(new Date(y, m - 1, d, 12))); };
for (const r of $$('[name=speed]')) r.onchange = () => { S.speed = +r.value; playing(true); };
for (const r of $$('[name=scale]')) r.onchange = () => { S.mGoal = +r.value; notes(); };
$('#light').onclick = () => { S.pulse = { min: 0, next: 0, hits: null }; $('#pulse').hidden = false; $('#pw').textContent = 'Leaving the Sun'; };
function notes() { for (const r of $$('[name=scale]')) r.checked = +r.value === S.mGoal; $('#note').textContent = S.mGoal ? 'True distances. Planets are still drawn far too large: at this scale even the Sun would be too small to see.' : 'Real positions for this date. Distances are squeezed and planets enlarged so everything fits.'; }
let ruled = 0;
function drawRuler(force) {       // drag the ruler to move through time: one month is 34 px wide
  if (S.mode !== 'orbits') return; if (S.glide) { S.jd = mix(S.jd, S.glide, .12); if (Math.abs(S.jd - S.glide) < .3) { S.jd = S.glide; S.glide = 0; } }
  if (!force && Math.abs(S.jd - ruled) < .02) return; ruled = S.jd; const d = dateOf(S.jd), w = ruler.clientWidth, h = ruler.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (ruler.width !== Math.round(w * k)) { ruler.width = Math.round(w * k); ruler.height = Math.round(h * k); }
  const day = $('#day'), mon = $('#mon'); if (day.textContent !== String(d.getDate())) day.textContent = d.getDate(); const my = `${MON[d.getMonth()]} ${d.getFullYear()}`; if (mon.textContent !== my) { mon.textContent = my; ruler.setAttribute('aria-valuetext', my); ruler.setAttribute('aria-valuenow', d.getFullYear()); }
  if (document.activeElement !== dateBox) dateBox.value = iso(S.jd);
  const g = ruler.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); g.font = '400 14px Jost,sans-serif'; g.textAlign = 'center';
  const n = Math.ceil(w / 34 / 2) + 1, y0 = d.getFullYear(), m0 = d.getMonth(); for (let i = -n; i <= n; i++) { const t = new Date(y0, m0 + i, 1), x = w / 2 + (jdOf(t) - S.jd) / 30.44 * 34, year = t.getMonth() === 0, a = Math.pow(Math.max(0, 1 - Math.abs(x - w / 2) / (w / 2)), .7); g.fillStyle = `rgba(244,242,239,${a * (year ? 1 : .5)})`; g.fillRect(x, 0, 1, year ? 20 : 10); if (year) g.fillText(t.getFullYear(), x, 37); }
  g.fillStyle = '#ffb45e'; g.fillRect(w / 2 - 1, 0, 2, 26);
}
{ let at = null, v = 0; ruler.addEventListener('pointerdown', e => { at = e.clientX; v = 0; S.drag = true; S.glide = 0; playing(false); ruler.setPointerCapture(e.pointerId); });
  ruler.addEventListener('pointermove', e => { if (at === null) return; v = -(e.clientX - at) / 34 * 30.44; at = e.clientX; S.jd = clamp(S.jd + v, LO, HI); });
  for (const k of ['pointerup', 'pointercancel']) ruler.addEventListener(k, () => { if (at === null) return; at = null; S.drag = false; if (!calm.matches && Math.abs(v) > 3) S.glide = clamp(S.jd + v * 7, LO, HI); });
  ruler.addEventListener('keydown', e => { const n = { ArrowLeft: -7, ArrowRight: 7, PageDown: -365.25, PageUp: 365.25 }[e.key]; if (n) { e.preventDefault(); setDay(S.jd + n); } }); }
function stepPulse(dt) {
  const p = S.pulse; if (!p) return; if (!p.hits) p.hits = WORLDS.filter(w => w.el).map(w => [w.name, bodies[w.id].au * 8.3168]).sort((a, b) => a[1] - b[1]); const end = p.hits[p.hits.length - 1][1];
  p.min += dt * (p.min < 14 ? 2.4 : p.min < 50 ? 9 : 26); const f = m => m < 60 ? `${Math.floor(m)} min ${String(Math.floor(m % 1 * 60)).padStart(2, '0')} s` : `${Math.floor(m / 60)} h ${String(Math.floor(m % 60)).padStart(2, '0')} min`;
  while (p.hits[p.next] && p.hits[p.next][1] <= p.min) { $('#pw').textContent = `Reached ${p.hits[p.next][0]} after ${f(p.hits[p.next][1])}`; p.next++; }
  $('#pt').textContent = f(Math.min(p.min, end)); pulseRing.material.opacity = .55 * clamp((end * 1.2 - p.min) / (end * .2), 0, 1); if (p.min > end * 1.2) S.pulse = null;
}

/* ---------- turning the orbits by hand ---------- */
{
  const pts = new Map(); let gap = 0, moved = 0; const live = () => R3 && S.mode === 'orbits', zoom = f => { flight = null; user.d = clamp(user.d * f, 14, 620); }, turn = (a, b) => { if (flight) { user.th = C0.th; user.ph = C0.ph; user.d = C0.d; flight = null; } user.th += a; user.ph = clamp(user.ph + b, -1.45, 1.45); };
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; gap = 0; });
  canvas.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p || !live()) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); if (moved < 5) return;
    if (pts.size === 2) { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(gap / g); gap = g; return; } turn(dx * .006, dy * .005);
  });
  const up = e => {
    if (pts.delete(e.pointerId) && e.type === 'pointerup' && moved < 5 && S.mode === 'orbits') {
      let hit = null, near = 1; for (const b of Object.values(bodies)) { if (b.w.id === 'moon') continue; const q = b.g.position.clone().project(cam), d = Math.hypot((q.x * .5 + .5) * W - e.clientX, (.5 - q.y * .5) * H - e.clientY) / Math.max(pxR(b) + 4, 20); if (q.z < 1 && d < near) { near = d; hit = b; } }
      if (hit) location.hash = hit.w.id;
    }
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { e.preventDefault(); if (live()) zoom(Math.exp(clamp(e.deltaY, -120, 120) * .0016)); }, { passive: false });
  canvas.addEventListener('keydown', e => { if (!live()) return; const t = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[e.key]; if (t) { e.preventDefault(); turn(...t); } if (e.key === '+' || e.key === '=') zoom(.85); if (e.key === '-') zoom(1.18); });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX / W * 2 - 1; mouse.y = e.clientY / H * 2 - 1; } }, { passive: true });
}

/* ---------- sizes ---------- */
for (const [i, s] of ['#wa', '#wb'].entries()) { $(s).innerHTML = WORLDS.map(w => `<option value="${w.id}">${w.name}</option>`).join(''); $(s).onchange = e => { S.cmp[i] = e.target.value; compare(); }; }
const span = d => d < 2 ? num(d * 24) + ' hours' : d < 1000 ? num(d) + ' days' : num(d / 365.25) + ' years', shown = [];
function compare() {
  const [a, b] = S.cmp.map(i => byId[i]); refine(a.id, b.id); $('#wa').value = a.id; $('#wb').value = b.id;
  const Cap = s => s[0].toUpperCase() + s.slice(1), [L, s] = a.mr >= b.mr ? [a, b] : [b, a], v = Math.pow(L.mr / s.mr, 3), kg = 10 * b.g / a.g;
  const times = v < 1.95 ? num(v, 2) : v < 10 ? num(v) : v < 1e6 ? 'about ' + (+v.toPrecision(v < 1000 ? 2 : 3)).toLocaleString('en') : 'about ' + num(v / 1e6) + ' million';
  $('#fit').textContent = a === b ? 'The same world, folded along the line. Pick another to compare.' : `${Cap(the(L))} has room for ${the(s)} ${times} times over.`;
  $('#pull').textContent = a === b ? '' : `What weighs 10 kg on ${the(a)} would weigh ${kg < .1 ? num(1000 * kg) + ' g' : num(kg) + ' kg'} on ${the(b)}.`;
  const mass = w => (w.mass < 1 ? +w.mass.toPrecision(2) : num(w.mass)) + (w.mass === 1 ? ' Earth' : ' Earths'), rows = [['Diameter', w => w.km.toLocaleString('en') + ' km'], ['Mass', mass], ['Gravity', w => w.g + ' m/s²'], ['Year', w => w.year ? span(w.year) : 'none']];
  $('#stats').innerHTML = rows.map(([n, f]) => `<div><p><span>${n}, ${a.name}</span><b>${f(a)}</b></p><p><b>${f(b)}</b><span>${b.name}</span></p></div>`).join('');
  if (R3) for (const id of S.cmp) if (!cmpBodies[id]) { const c = cmpBodies[id] = [0, 1].map(() => makeBody(byId[id], true)); c.forEach(x => cmpScene.add(x.g)); }
}
function drawSizes(dt) {
  const tall = narrow(), fold = tall ? H * .33 : H / 2, [a, b] = S.cmp.map(i => byId[i]), big = Math.max(a.mr, b.mr), low = Math.min(a.mr, b.mr), ringed = S.cmp.includes('saturn'), room = tall ? H * (ringed ? .07 : .10) : H * (ringed ? .15 : .205), Rb = clamp(4 * big / low, room, tall ? W * .5 : Math.min(H * .43, W * .22)), cx = tall ? W * .68 : W * .30;
  for (const c of Object.values(cmpBodies)) c.forEach(x => x.g.visible = false);
  ortho.left = 0; ortho.right = W; ortho.top = 0; ortho.bottom = -H; ortho.updateProjectionMatrix();
  S.cmp.forEach((id, i) => {
    const c = cmpBodies[id][i], src = bodies[id], to = Math.max(Rb * byId[id].mr / big, 1.2), r = shown[i] = calm.matches || !shown[i] ? to : mix(shown[i], to, 1 - Math.exp(-dt * 7)), u = c.u; c.g.visible = true;   // sizes glide to their new value
    u.map.value = u.map0.value = src.u.map.value; u.extra.value = src.u.extra.value; u.texel.value.copy(src.u.texel.value); u.spin.value = c.mesh.rotation.y = 1.4 + clock.value * .03;
    c.g.scale.setScalar(r); c.ax.rotation.order = 'XYZ'; c.ax.rotation.y = 0; c.ax.rotation.x = c.w.ringed === 1 ? .42 : 0; c.g.position.set(cx, -fold + (i ? -1 : 1) * (r * (c.w.obl || 1) + 2), 0);
    u.sun.value.set(.62, .50, .62).normalize(); u.radius.value = r; u.center.value.copy(c.g.position); c.g.updateMatrixWorld(true); u.axis.value.set(0, 1, 0).applyQuaternion(c.ax.getWorldQuaternion(new THREE.Quaternion()));
  });
  const tiny = $('#tiny'), rs = Rb * low / big, k = a.mr < b.mr ? 0 : 1; tiny.hidden = rs > 5; if (rs <= 5) { tiny.textContent = the(k ? b : a) + ', at the same scale'; tiny.style.transform = `translate(${cx}px,${fold + (k ? 1 : -1) * (Math.max(rs, 1.2) + 2)}px)`; }
  shoot(cmpScene, ortho, dt);
}

/* ---------- opening: scrolling lifts the Sun over the edge of Earth ---------- */
$('#title').innerHTML = letters('NYXORA'); let next = '#orbits';
function stepCover(dt) {
  const c = $('#cover'), to = clamp(c.scrollTop / Math.max(1, c.scrollHeight - H), 0, 1); S.rise = calm.matches ? 1 : Math.min(1, S.rise + dt / 5.5);
  if (S.auto) S.prog = Math.min(1, S.prog + dt / 2.8); else S.prog += (to - S.prog) * (1 - Math.exp(-dt * 6)); if (calm.matches && (S.auto || to > .5)) S.prog = 1;
  c.style.setProperty('--g', S.prog.toFixed(4)); c.style.setProperty('--r', S.rise.toFixed(3)); if (S.prog > .975) enterApp();
}
for (const [id, to] of [['#enter', '#sun'], ['#skip', '#orbits']]) $(id).onclick = () => { next = to; S.auto = true; if (!R3) enterApp(); };
function enterApp() { if (S.mode !== 'cover') return; history.replaceState(null, '', next); go(next); (next === '#orbits' ? canvas : story).focus({ preventScroll: true }); }

addEventListener('resize', resize); addEventListener('hashchange', () => go(location.hash));
(async () => {
  playing(S.play); notes(); if (R3) { buildLens(); } resize(); const loop = t => { requestAnimationFrame(loop); tick(t); }; requestAnimationFrame(loop);
  if (R3) { await frame(); await paintAll(); advance(0); dress(0); }
  $('#enter').disabled = $('#skip').disabled = false; S.ready = S.cut = true; document.body.classList.add('ready'); $('#load').textContent = geoFailed ? 'The coastline file did not load, so Earth has no land today.' : ''; refine('earth');
  if (location.hash.length > 1) go(location.hash);
})();
