/* The scroll story of one world. Each section has a camera pose, and scrolling blends from one to the next. */

const the = w => (w.id === 'sun' || w.id === 'moon' ? 'the ' : '') + w.name;
const words = t => t.split(' ').map((x, i) => `<span class="w" style="--i:${i}">${x}</span>`).join(' ');
const letters = t => [...t].map((c, i) => `<span aria-hidden="true" style="--i:${i}">${c}</span>`).join('');
const story = $('#story'), chapters = $('#chapters');
let stops = [], stopNow = null;

/* pose: x and y of the world's centre as a share of the screen, radius (share of height, or of width when w is 1),
   degrees around from the Sun line, height of the camera, roll of the horizon */
const WIDE = { poster: [.08, 1.02, .88, 1.20, .10, -.36], numbers: [.77, .55, .37, .62, .18, .06], place: [.36, .53, .40, .74, .16, 0], inside: [.33, .53, .39, .62, .30, 0], trips: [.85, .23, .13, .52, .2, .1], next: [.5, .25, .10, 1.0, .24, 0] };
const TALL = { poster: [.34, .30, .25, 1.05, .10, -.30], numbers: [.86, .20, .42, .62, .18, .06, 1], place: [.5, .31, .37, .74, .16, 0, 1], inside: [.5, .31, .37, .62, .30, 0, 1], trips: [.80, .17, .17, .52, .2, .1, 1], next: [.5, .30, .20, 1.0, .24, 0, 1] };

const turnTo = (b, dir) => axialAz(b, dir);
const axisOf = b => { b.ax.updateWorldMatrix(true, false); return b.ax.getWorldQuaternion(new THREE.Quaternion()); };
function litPh(b, th, open) {      // camera height that shows the sunlit face of the rings
  const n = V3(0, 1, 0).applyQuaternion(axisOf(b)), lit = Math.sign(-n.dot(b.pos)); let best = 9, ph = .3;
  for (let q = -.8; q <= .8; q += .02) { const e = Math.abs(n.dot(dirOf(th, q)) * lit - open); if (e < best) { best = e; ph = q; } }
  return ph;
}
function poseOf(stop) {
  const b = bodies[S.id], w = b.w, n = narrow(), k = stop.type, ring = w.ringed === 1; let [x, y, r, dth, ph, roll, byW] = (n ? TALL : WIDE)[k]; const pic = k === 'poster' && PHOTOS[w.id];
  if (pic) { const [X, Y, r0] = (n ? pic.tall : pic.wide)(W, H); [dth, roll] = pic.light; x = X / W; y = Y / H; r = r0 / H; }
  let th = sunward(b) + dth;
  if (ring && pic) ph = litPh(b, th, .30);
  else if (ring) { r *= { poster: n ? .33 : .46, trips: .8, next: .8 }[k] || .62; if (k === 'poster') { x = n ? .40 : .36; y = n ? .33 : .52; roll = -.30; } ph = litPh(b, th, k === 'poster' ? .30 : .36); }
  if (k === 'place') {
    const [, la, lo, , flag] = w.feats[stop.n], L = la * RAD;
    if (flag !== 'ring') { const az = turnTo(b, dirOf(th, .1)), v = V3(Math.cos(L) * Math.cos(az), Math.sin(L), -Math.cos(L) * Math.sin(az)).applyQuaternion(axisOf(b)), g = dirOf(th, .1).lerp(v, .72).normalize(); stop.spin = az - lo * RAD; th = Math.atan2(g.z, g.x); ph = clamp(Math.asin(g.y), -1.4, 1.4); if (ring) r *= 1.35; }
    roll = stop.n % 2 ? .10 : -.10;
  }
  return { x, y, d: fit(b.base, r * (byW ? W : H)), th, ph, roll, open: k === 'inside' ? 1.9 : 0 };
}
const nearAngle = (a, to) => a + TAU * Math.round((to - a) / TAU);
function storyPose() {
  if (!stops.length) return null; const y = story.scrollTop; let i = 0; while (i < stops.length - 1 && stops[i + 1].top <= y + 1) i++;
  const a = stops[i], b = stops[i + 1], hold = Math.max(0, a.h - H), past = y - a.top - hold, raw = b ? clamp((past / Math.max(1, b.top - a.top - hold) - .08) / .84, 0, 1) : 0, t = calm.matches ? Math.round(raw) : raw * raw * (3 - 2 * raw);
  const now = t > .5 ? b : a; if (now !== stopNow) arrive(now);
  const A = poseOf(a), B = b && t > 0 ? poseOf(b) : A; B.th = nearAngle(B.th, A.th);
  const P = { t: bodies[S.id].g.position }; for (const k of ['x', 'y', 'th', 'ph', 'roll', 'open']) P[k] = mix(A[k], B[k], t); P.d = Math.exp(mix(Math.log(A.d), Math.log(B.d), t)); return P;
}
function arrive(stop) {
  stopNow = stop; const b = bodies[S.id]; S.st = stop.type; S.feat = stop.type === 'place' ? stop.n : -1; b.spinGoal = null;
  if (stop.type === 'place') { poseOf(stop); if (stop.spin !== undefined) b.spinGoal = nearAngle(stop.spin, b.spin); }
  for (const c of chapters.querySelectorAll('button')) { const on = c.dataset.to === stop.type; on ? c.setAttribute('aria-current', 'step') : c.removeAttribute('aria-current'); if (on && narrow()) chapters.scrollTo({ left: c.offsetLeft - W / 2 + c.offsetWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' }); }
  labels();
}

/* ---------- the opening picture, locked to the 3D world behind it ---------- */
const photo = $('#photo'), seen = { id: null, show: 0, op: 0 };
photo.onload = () => { seen.id = photo.dataset.id; story.classList.add('pictured'); };
function hangPhoto(id) {
  const pic = PHOTOS[id]; story.classList.remove('pictured'); seen.id = null; seen.show = seen.op = 0; photo.hidden = !pic; photo.style.opacity = 0; if (!pic) return photo.removeAttribute('src');
  photo.dataset.id = id; photo.width = pic.size[0]; photo.height = pic.size[1]; photo.alt = byId[id].name; photo.src = pic.src;
}
function stepPhoto(dt) {
  const pic = PHOTOS[S.id]; if (S.mode !== 'world' || !pic || seen.id !== S.id) { seen.op = 0; return; }
  if (!flight || flight.k > .86) seen.show = calm.matches ? 1 : Math.min(1, seen.show + dt / 1.1);
  seen.op = seen.show * clamp(1.18 - story.scrollTop / H * 2.9, 0, 1); photo.style.opacity = seen.op.toFixed(3); photo.style.visibility = seen.op > 0 ? 'visible' : 'hidden'; if (!seen.op) return;
  const b = bodies[S.id].base, r = H / 2 / TAN / Math.sqrt(Math.max(1e-6, C0.d * C0.d / b / b - 1)), s = r / pic.ball[2]; photo.style.transform = `translate3d(${(C0.x * W - pic.ball[0] * s).toFixed(1)}px,${(C0.y * H - pic.ball[1] * s).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
}

/* ---------- the page ---------- */
const CHAPTERS = [['numbers', 'Numbers'], ['place', 'Places'], ['inside', 'Inside'], ['trips', 'Missions']];
function tellStory() {
  const w = byId[S.id], next = WORLDS[(WORLDS.indexOf(w) + 1) % WORLDS.length], pic = PHOTOS[w.id];
  const frames = [0, 1].map(i => `<canvas width="270" height="450" role="img" aria-label="${w.name}, close view ${i + 1}"></canvas>`).join('');
  document.documentElement.style.setProperty('--tint', w.tint);
  story.innerHTML = `
<section class="poster" data-stop="poster">
  <div class="copy">
    <h2 aria-label="${w.name}">${letters(w.name)}</h2><span lang="ja">${w.ja}</span>
    <p class="tell">${w.text}</p>
    <button id="down">Scroll to look closer<svg viewBox="0 0 20 12" aria-hidden="true"><path d="M1 1 10 10 19 1"/></svg></button>
  </div>
  <figure class="shots"><figcaption>Close views</figcaption><div>${frames}</div></figure>${pic?.note ? `<p class="note">${pic.note}</p>` : ''}
</section>
<section class="numbers" data-stop="numbers"><h3>${words(w.head)}</h3><dl>${w.facts.map(([a, b], i) => `<div style="--i:${i}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${w.feats.map(([n, , , t], i) => `<section class="place" data-stop="place" data-n="${i}"><div><h3>${words(n)}</h3><p>${t}</p>${w.id === 'earth' && geoFailed && !i ? '<p>The coastline file did not load, so this Earth has no land. Reload the page to try again.</p>' : ''}</div></section>`).join('')}
<section class="inside" data-stop="inside" style="--n:${w.layers.length}"><div class="pin"><div><h3>${words('Inside ' + the(w))}</h3><ol>${w.layers.map(([n, , c, t], i) => `<li><button data-layer="${i}"><i style="background:${c}"></i>${n}</button><p>${t}</p></li>`).join('')}</ol><small>Layer edges are approximate, and thin crusts are drawn thicker so you can see them.</small></div></div></section>
<section class="trips" data-stop="trips" style="--n:${w.trips.length}"><div class="pin"><h3>${words(w.id === 'earth' ? 'Seeing it from space' : 'Who has been there')}</h3><div class="track">${w.trips.map(([y, n, t]) => `<article><time>${y}</time><h4>${n}</h4><p>${t}</p></article>`).join('')}</div></div></section>
<section class="next" data-stop="next"><a href="#${next.id}"><span>${next.id === 'sun' ? 'Back to the start' : 'Next world'}</span><b>${next.name}</b></a><p><a href="#orbits">See all orbits</a></p></section>`;
  chapters.innerHTML = CHAPTERS.map(([k, t]) => `<button data-to="${k}">${t}</button>`).join('') + '<i></i>';
  story.scrollTop = 0; stopNow = null; hangPhoto(w.id); measure();
  if (R3) { const b = bodies[S.id], p = poseOf(stops.find(s => s.type === 'inside')); b.u.az0.value = turnTo(b, dirOf(p.th, p.ph)) - .12; shotsDue = S.id; }
}
function measure() { stops = [...story.children].filter(e => e.dataset.stop).map(e => ({ e, type: e.dataset.stop, n: +e.dataset.n || 0, top: e.offsetTop, h: e.offsetHeight, p: 9, track: e.querySelector('.track') })); }
const toStop = (k, extra = 0) => { const s = stops.find(x => x.type === k); if (s) story.scrollTo({ top: s.top + extra, behavior: calm.matches ? 'auto' : 'smooth' }); };

/* --p runs from -1 (one screen below) through 0 (in place) to 1 (one screen above); the stylesheet does the rest */
function stepStory() {
  const y = story.scrollTop;
  for (const s of stops) {
    const hold = Math.max(0, s.h - H), p = clamp((y - clamp(y, s.top, s.top + hold)) / H, -1, 1), u = hold ? clamp((y - s.top) / hold, 0, 1) : 0;
    if (Math.abs(p - s.p) > .0005) { s.p = p; s.e.style.setProperty('--p', p.toFixed(4)); }
    if (Math.abs(p) >= 1) continue;
    if (s.type === 'inside') { const n = byId[S.id].layers.length, hi = p < -.35 ? -1 : Math.min(n - 1, Math.floor(u * n)); if (hi !== S.hi) { S.hi = hi; s.e.querySelectorAll('li').forEach((x, i) => { x.classList.toggle('on', i === hi); x.firstChild.setAttribute('aria-expanded', i === hi); }); labels(); } }
    if (s.track && !calm.matches && getComputedStyle(s.track).display === 'flex') s.track.style.transform = `translate3d(${(-u * Math.max(0, s.track.scrollWidth - s.track.clientWidth)).toFixed(1)}px,0,0)`;
  }
  chapters.style.setProperty('--done', (y / Math.max(1, story.scrollHeight - H)).toFixed(4));
}

/* ---------- the two framed close views ---------- */
let shotsDue = null;
function takeShots() {
  const id = shotsDue, spots = story.querySelectorAll('.shots canvas'); shotsDue = null; if (!spots.length || S.id !== id) return;
  const b = bodies[id], ring = b.w.ringed === 1, base = sunward(b), eye = new THREE.PerspectiveCamera(30, .6, b.base * .02, 3000), rt = new THREE.WebGLRenderTarget(540, 900, { minFilter: THREE.LinearFilter }), px4 = new Uint8Array(540 * 900 * 4);
  const views = ring ? [[.5, null, 6.2, .5, .9], [1.25, null, 4.8, -.55, -.25]] : [[.35, .42, 3.0, .35, .62], [1.30, -.22, 4.4, -.55, -.35]];
  if (b.corona) b.corona.visible = false; b.g.visible = true;
  spots.forEach((c, i) => {
    const [dth, ph, far, roll, aside] = views[i], th = base + dth, dir = dirOf(th, ph ?? litPh(b, th, .3)); eye.position.copy(b.g.position).addScaledVector(dir, far * b.base * b.k); eye.lookAt(b.g.position);
    eye.translateX(aside * b.base * b.k); eye.rotateZ(roll); eye.updateMatrixWorld(true); eye.updateProjectionMatrix();
    R3.setRenderTarget(rt); R3.clear(); R3.render(scene, eye); R3.readRenderTargetPixels(rt, 0, 0, 540, 900, px4); R3.setRenderTarget(null);
    const g = c.getContext('2d'), im = g.createImageData(540, 900); for (let y = 0; y < 900; y++) im.data.set(px4.subarray((899 - y) * 2160, (900 - y) * 2160), y * 2160); for (let k = 3; k < im.data.length; k += 4) im.data[k] = 255;
    const t = document.createElement('canvas'); t.width = 540; t.height = 900; t.getContext('2d').putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(t, 0, 0, 270, 450);
  });
  rt.dispose(); spots[0].closest('.shots').classList.add('ready');
}

const num = (x, d = 1) => x >= 100 ? Math.round(x).toLocaleString('en') : x >= 10 ? String(+x.toFixed(0)) : String(+x.toFixed(d));

/* ---------- controls inside the story ---------- */
story.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'down') toStop('numbers');
  if (b.dataset.layer) { const s = stops.find(x => x.type === 'inside'), n = byId[S.id].layers.length; toStop('inside', (s.h - H) * (+b.dataset.layer + .5) / n); }
});
chapters.addEventListener('click', e => { const k = e.target.dataset?.to; if (k) toStop(k); });
story.addEventListener('scroll', () => { S.idle = 0; }, { passive: true });
{ // drag sideways anywhere outside the text to spin the world
  let at = null; story.addEventListener('pointerdown', e => { if (e.target.closest('button,a,input,p,h2,h3,li,dl') || !R3) return; at = e.clientX; story.setPointerCapture(e.pointerId); });
  story.addEventListener('pointermove', e => { if (at === null) return; const b = bodies[S.id], dx = e.clientX - at; at = e.clientX; b.spinGoal = null; b.spin += dx * .005; b.fling = dx * .005; });
  for (const k of ['pointerup', 'pointercancel']) story.addEventListener(k, () => at = null);
}
