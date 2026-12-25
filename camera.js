/* Camera, labels in the scene, the lens pass and the frame loop. */

const C0 = { t: V3(), x: .5, y: .5, th: .9, ph: .3, d: 60, roll: 0 }, user = { th: .9, ph: .52, d: 232 }, mouse = { x: 0, y: 0, sx: 0, sy: 0 };
let flight = null;
const dirOf = (th, ph) => V3(Math.cos(ph) * Math.cos(th), Math.sin(ph), Math.cos(ph) * Math.sin(th));
const narrow = () => W <= 860;
const fit = (R, r) => R * Math.sqrt(1 + Math.pow(H / 2 / TAN / r, 2));      // camera distance that makes a sphere r pixels in radius
const sunward = b => b.w.id === 'sun' ? 1 : Math.atan2(-b.pos.z, -b.pos.x);
function axialAz(b, dir) { const v = dir.clone().applyQuaternion(b.ax.getWorldQuaternion(new THREE.Quaternion()).invert()); return Math.atan2(-v.z, v.x); }
const showAll = () => clamp(232 * Math.max(1, 1.45 * H / W), 232, 560);
const origin = V3();

/* The opening looks at Earth's night side with the Sun just behind its edge. lift is how far the Sun has climbed past that edge, in radians. */
let lift = -.03; const dawnPose = { x: .5, y: 2, r: 1 };
function dawn() {
  const b = bodies.earth, f = H / 2 / TAN, r = 1.5 * Math.max(H, W * .60), edge = narrow() ? .60 : .655, d = fit(b.base, r), D = b.pos.length(), wide = Math.atan(r / f), up = S.rise * S.rise * (3 - 2 * S.rise);
  lift = mix(-.032, .004, up) + .17 * S.prog; let turn = wide + lift; for (let i = 0; i < 6; i++) turn = wide + lift + Math.atan2(d * Math.sin(turn), D + d * Math.cos(turn));
  const th = sunward(b) + Math.PI - turn, at = th - .52, la = 25 * RAD, lo = (92 - clock.value * .3) * RAD;      // eastern Asia at dawn: up is east, so the Sun rises where it should
  const v = V3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo)), e = V3(-Math.sin(lo), 0, -Math.cos(lo)), p = dirOf(at, 0), q = V3(Math.sin(at), 0, -Math.cos(at));
  b.home ||= b.ax.quaternion.clone(); b.spin = 0; b.ax.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(p, q, p.clone().cross(q)).multiply(new THREE.Matrix4().makeBasis(v, e, v.clone().cross(e)).transpose()));
  Object.assign(dawnPose, { y: edge + r / H, r });
  return { t: b.g.position, x: .5, y: edge + r / H, th, ph: 0, d, roll: -Math.PI / 2, open: 0 };
}
function target() {
  if (S.mode === 'cover') return dawn();
  if (S.mode === 'world') return storyPose();
  return { t: origin, x: .5, y: narrow() ? .43 : .45, th: user.th, ph: user.ph, d: user.d, roll: 0, open: 0 };
}
function fly(time = 2.4) { flight = calm.matches ? null : { k: 0, time, from: { ...C0, t: C0.t.clone() } }; if (!flight) S.cut = true; }
function moveCamera(dt) {
  const g = target(); if (!g) return; g.th = nearAngle(g.th, C0.th);
  if (flight) {
    flight.k = Math.min(1, flight.k + dt / flight.time); const f = flight.from, e = ease(flight.k); g.th = nearAngle(g.th, f.th);
    C0.t.lerpVectors(f.t, g.t, e); for (const k of ['x', 'y', 'th', 'ph', 'roll']) C0[k] = mix(f[k], g[k], e);
    C0.d = Math.exp(mix(Math.log(f.d), Math.log(g.d), e)) + Math.sin(Math.PI * e) * .30 * f.t.distanceTo(g.t); if (flight.k >= 1) flight = null;
  } else {
    const s = calm.matches || S.cut ? 1 : 1 - Math.exp(-dt * 6.5); S.cut = false; C0.t.copy(g.t); for (const k of ['x', 'y', 'th', 'ph', 'roll']) C0[k] += (g[k] - C0[k]) * s; C0.d = Math.exp(mix(Math.log(C0.d), Math.log(g.d), s));
  }
  S.openGoal = g.open; const s = 1 - Math.exp(-dt * 3); mouse.sx += (mouse.x - mouse.sx) * s; mouse.sy += (mouse.y - mouse.sy) * s; const m = calm.matches || S.mode === 'cover' ? 0 : 1;
  cam.aspect = W / H; cam.near = clamp(C0.d * .03, .01, 2); cam.far = 3200; cam.position.copy(dirOf(C0.th + mouse.sx * .05 * m, clamp(C0.ph + mouse.sy * .035 * m, -1.5, 1.5))).multiplyScalar(C0.d).add(C0.t); { const keep = bodies.sun.base * S.sunK * 1.75, n = cam.position.length(); if (S.mode !== 'cover' && n < keep) cam.position.multiplyScalar(keep / Math.max(n, .001)); } cam.up.set(0, 1, 0); cam.lookAt(C0.t); cam.rotateZ(C0.roll);
  cam.setViewOffset(W, H, W * (.5 - C0.x), H * (.5 - C0.y), W, H); cam.updateMatrixWorld();
}

function advance(dt) {
  if (S.mode === 'orbits' && S.play && !S.pulse && !S.drag) { S.jd += dt * S.speed; if (S.jd > HI) { S.jd = HI; playing(false); } }
  S.m = calm.matches ? S.mGoal : Math.abs(S.mGoal - S.m) < .001 ? S.mGoal : S.m + (S.mGoal - S.m) * (1 - Math.exp(-dt * 3)); m01.value = S.m; days.value = S.jd - 2451545;
  const T = CY();
  for (const b of Object.values(bodies)) if (b.w.el) { const p = place(b.w.el, meanAt(b.w.el, T), T); b.au = p.length(); b.pos.copy(spread(p)); }
  if (bodies.moon) { const l = (218.316 + 13.176396 * (S.jd - 2451545)) * RAD; bodies.moon.pos.copy(bodies.earth.pos).add(V3(Math.cos(l), .09 * Math.sin(l), -Math.sin(l)).multiplyScalar(3.6 * bodies.earth.base)); }
  for (const o of orbits) {
    o.line.material.uniforms.at.value = meanAt(o.w.el, T) / TAU;
    if (o.m !== S.m) { o.m = S.m; const a = o.line.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const v = spread(place(o.w.el, i / (a.count - 1) * TAU, 0)); a.setXYZ(i, v.x, v.y, v.z); } a.needsUpdate = true; }
    const near = S.mode === 'orbits' ? 1 : 0, u = o.line.material.uniforms.a; u.value += (near - u.value) * Math.min(1, dt * 3); o.line.visible = u.value > .01;
  }
}
const swapMap = (u, next) => { if (u.map.value === next) return; u.map0.value = u.map.value; u.map.value = next; u.mf.value = 0; };
function dress(dt) {
  const q = new THREE.Quaternion(), focus = S.mode === 'world' ? S.id : S.mode === 'cover' ? 'earth' : null, soft = r => calm.matches ? 1 : 1 - Math.exp(-dt * r);
  S.open += ((S.openGoal || 0) - S.open) * soft(5); S.sunK = S.mode === 'cover' ? .15 : flight && S.sunK < 1 ? Math.max(S.sunK, mix(.15, 1, ease(flight.k))) : 1;
  for (const b of Object.values(bodies)) {
    const w = b.w, u = b.u, sunId = w.id === 'sun', here = focus === w.id, pair = here || focus === 'moon' && w.id === 'earth' || focus === 'earth' && w.id === 'moon';
    b.g.visible = !(here && S.mode === 'world' && seen.op > .985) && !(S.mode === 'cover' && w.id !== 'earth'); if (b.home && S.mode !== 'cover') { if (here) b.ax.quaternion.copy(b.home); else b.ax.quaternion.slerp(b.home, soft(1.5)); } if (w.id === 'earth') { u.k.value = S.mode === 'cover' ? 120 : 34; u.sparks.value = S.mode === 'cover' ? 1 : 0; } b.g.position.copy(b.pos); const shrunk = sunId ? mix(1, .05, S.m) : mix(1, .03, S.m), d = b.pos.distanceTo(cam.position), want = (sunId ? 13 : w.id === 'moon' ? 0 : 3.6 + 1.9 * b.base) * mix(1, .72, S.m), far = clamp((C0.d - 25) / 60, 0, 1);
    b.k = Math.max(shrunk, far * want * d * TAN / (H / 2) / b.base) * (pair || !focus ? 1 : mix(sunId ? .6 : .22, 1, far)) * (sunId ? S.sunK : 1); b.g.scale.setScalar(b.base * b.k);
    b.fling = (b.fling || 0) * Math.exp(-dt * 2.5);
    if (S.mode === 'cover' && here) { /* dawn() turns Earth */ } else if (b.spinGoal != null) b.spin += (b.spinGoal - b.spin) * soft(3.4); else if (!calm.matches && !(here && S.open > .3)) b.spin += b.fling + dt * (focus ? .045 : .12);
    u.mf.value = calm.matches ? 1 : Math.min(1, u.mf.value + dt * 1.1);
    u.spin.value = b.mesh.rotation.y = b.spin; u.radius.value = b.base * b.k; u.center.value.copy(b.pos); if (!sunId) u.sun.value.copy(b.pos).multiplyScalar(-1).normalize();
    b.ax.getWorldQuaternion(q); u.axis.value.set(0, 1, 0).applyQuaternion(q); const op = here ? S.open : 0; u.open.value = op; u.fade.value = 1 - .8 * clamp(op, 0, 1); b.cu.hi.value = here && S.open > .5 ? S.hi : -1;
    b.cut.forEach((c, i) => { c.visible = op > .02; c.rotation.y = u.az0.value + (i ? -1 : 1) * op / 2; });
    if (w.id === 'venus' && tex.venusRadar) { const r = here && S.mode === 'world' && w.feats[S.feat]?.[4] === 'radar'; swapMap(u, tex[r ? 'venusRadar' : 'venus'].texture); u.bump.value += ((r ? 2.2 : .8) - u.bump.value) * soft(2); }
    if (b.corona) { b.corona.position.copy(b.pos); b.corona.quaternion.copy(cam.quaternion); b.corona.scale.setScalar(b.base * b.k); b.corona.visible = op < .4 && S.mode !== 'cover'; }
  }
  for (const m of moons) { const on = m.b.w.id === S.id && S.mode === 'world' && S.open < .3 && C0.d < 90; m.me.visible = on; if (!on) continue; const a = clock.value * .3 / Math.sqrt(Math.abs(m.per)) * Math.sign(m.per) + m.d * 2.4 + 1; m.me.position.copy(V3(Math.cos(a) * m.d, 0, -Math.sin(a) * m.d).applyQuaternion(m.b.ax.quaternion)); m.u.sun.value.copy(m.b.u.sun.value); }
  pulseRing.visible = !!S.pulse; if (S.pulse) pulseRing.scale.setScalar(dist(S.pulse.min / 8.3168));
}

/* ---------- labels that follow things in the scene ---------- */
let tags = [];
function onRing(b, r) {      // a point on the near left of the rings, wherever the camera is
  const n = b.u.axis.value, c = cam.position.clone().sub(b.g.position).normalize(), side = c.clone().cross(n).normalize(), front = c.addScaledVector(n, -c.dot(n)).normalize();
  return b.g.position.clone().addScaledVector(side.multiplyScalar(.8).addScaledVector(front, .6), r * b.base * b.k);
}
function labels() {
  const box = $('#labels'), keep = tags; tags = []; if (!R3) return;
  for (const t of keep) { t.e.style.opacity = 0; setTimeout(() => t.e.remove(), 400); }
  const tag = (cls, text, at, href) => { const e = document.createElement(href ? 'a' : 'span'); e.className = cls; e.textContent = text; e.style.opacity = 0; if (href) { e.href = href; e.tabIndex = -1; } box.append(e); tags.push({ e, at, cls, on: false, wait: 0, quick: ['Mercury', 'Venus', 'Earth', 'Mars'].includes(text) }); };
  if (S.mode === 'orbits') for (const id of ['sun', 'jupiter', 'saturn', 'uranus', 'neptune', 'earth', 'pluto', 'mars', 'venus', 'mercury']) tag('orb', byId[id].name, () => bodies[id].g.position, '#' + id);
  if (S.mode !== 'world') return; const b = bodies[S.id];
  if (S.st === 'numbers') for (const m of moons) if (m.b === b) tag('sat', m.name, () => m.me.getWorldPosition(V3()));
  if (S.st === 'place' && S.feat >= 0) { const [n, la, lo, , f] = b.w.feats[S.feat], L = la * RAD, l = lo * RAD; tag('pin', '', () => f === 'ring' ? onRing(b, 1.99) : b.mesh.localToWorld(V3(Math.cos(L) * Math.cos(l), Math.sin(L), -Math.cos(L) * Math.sin(l)))); }
  if (S.st === 'inside') b.w.layers.forEach(([n, r], i, A) => { if (i !== S.hi) return; const mid = i === A.length - 1 ? r * .3 : (r + A[i + 1][1]) / 2, an = mix(1.1, -.6, i / Math.max(1, A.length - 1)); tag('lay', n, () => { const az = b.u.az0.value + b.u.open.value / 2, x = Math.cos(an) * mid, y = Math.sin(an) * mid * (b.w.obl || 1); return b.ax.localToWorld(V3(Math.cos(az) * x, y, -Math.sin(az) * x)); }); });
}
/* A label fades out quickly when it has no room, and only returns after its spot has stayed free, so names never blink. */
function moveLabels(dt) {
  const seen = [];
  for (const t of tags) {
    const p = t.at().clone(), deep = p.distanceTo(cam.position), q = p.project(cam); let x = (q.x * .5 + .5) * W, y = (.5 - q.y * .5) * H, ok = q.z < 1 && x > -60 && x < W + 20 && y > 0 && y < H; t.w ||= t.e.offsetWidth;
    if (t.cls === 'orb') { if (S.play && S.speed > 20 && t.quick) ok = false; x += 14; if (x + t.w > W) x -= t.w + 28; if (y > H - (narrow() ? 250 : 150) || y < 64) ok = false; }
    if (t.cls === 'lay') { ok = ok && S.open > 1.2; x = Math.min(x, W - t.w - 12); }
    if (t.cls === 'pin') ok = ok && !flight;
    if (t.cls === 'sat') { const c = bodies[S.id].g.position.clone(), far = c.distanceTo(cam.position), n = c.project(cam); if (deep > far && Math.hypot((n.x - q.x) * W / 2, (n.y - q.y) * H / 2) < pxR(bodies[S.id])) ok = false; x += 12; if (x < W * .5) ok = false; }
    if (ok && t.cls !== 'pin') { if (seen.some(b => x < b[0] + b[2] + 6 && x + t.w + 6 > b[0] && Math.abs(y - b[1]) < 24)) ok = false; else if (t.on) seen.push([x, y, t.w]); }
    t.wait = ok ? t.wait + dt : 0; const on = ok && (t.on || t.wait > (t.cls === 'orb' ? 1.4 : .15)); if (on !== t.on) { t.on = on; t.e.style.opacity = on ? 1 : 0; t.e.style.pointerEvents = on && t.cls === 'orb' ? 'auto' : 'none'; }
    t.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translateY(-50%)`;
  }
}
const pxR = b => { const R = b.base * b.k, d = b.g.position.distanceTo(cam.position); return R * (H / 2) / TAN / Math.sqrt(Math.max(d * d - R * R, 1e-6)); };

/* ---------- lens: bloom, falloff, grain ---------- */
const lens = {}; let lastY = 0;
function pass(fs, u) { const sc = new THREE.Scene(), m = new THREE.Mesh(quad, mat(QUAD_VS, fs, u, { depthTest: false, depthWrite: false })); m.frustumCulled = false; sc.add(m); return { sc, u }; }
function buildLens() {
  lens.bright = pass(BRIGHT_FS, { t: { value: null }, px: { value: new THREE.Vector2() } }); lens.blur = pass(BLUR_FS, { t: { value: null }, px: { value: new THREE.Vector2() } });
  lens.out = pass(LENS_FS, { t: { value: null }, b1: { value: null }, b2: { value: null }, seed: { value: 0 }, flare: { value: new THREE.Vector4(.5, .5, 0, 1) }, limb: { value: new THREE.Vector4(.5, -1, 1, 0) }, speed: { value: 0 }, dim: { value: 1 } });
}
function sizeLens() {
  const w = Math.max(2, Math.round(W * DPR)), h = Math.max(2, Math.round(H * DPR)), o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }; for (const k of ['main', 'a', 'a2', 'b', 'b2']) lens[k]?.dispose();
  lens.main = R3.capabilities.isWebGL2 ? new THREE.WebGLMultisampleRenderTarget(w, h, { minFilter: THREE.LinearFilter }) : new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter }); lens.main.samples = 4;
  for (const [k, n] of [['a', 4], ['a2', 4], ['b', 14], ['b2', 14]]) lens[k] = new THREE.WebGLRenderTarget(Math.max(2, Math.round(w / n)), Math.max(2, Math.round(h / n)), o);
}
function shoot(sc, eye, dt) {
  const run = (p, to) => { R3.setRenderTarget(to); R3.render(p.sc, flat); }, soften = (a, b) => { for (const [from, to, x, y] of [[a, b, 1 / a.width, 0], [b, a, 0, 1 / a.height]]) { lens.blur.u.t.value = from.texture; lens.blur.u.px.value.set(x, y); run(lens.blur, to); } };
  R3.setRenderTarget(lens.main); R3.clear(); R3.render(sc, eye);
  lens.bright.u.t.value = lens.main.texture; lens.bright.u.px.value.set(1 / lens.main.width, 1 / lens.main.height); run(lens.bright, lens.a); soften(lens.a, lens.a2);
  lens.bright.u.t.value = lens.a.texture; lens.bright.u.px.value.set(1 / lens.a.width, 1 / lens.a.height); lens.blur.u.t.value = lens.a.texture; lens.blur.u.px.value.set(1 / lens.a.width, 1 / lens.a.height); run(lens.blur, lens.b); soften(lens.b, lens.b2); soften(lens.b, lens.b2);
  const y = S.mode === 'world' ? story.scrollTop : 0, v = calm.matches ? 0 : clamp(Math.abs(y - lastY) / H / Math.max(dt, .008), 0, 2.4) * .0022; lastY = y; const u = lens.out.u; u.speed.value += (v - u.speed.value) * .2;
  { const s = bodies.sun.g.position.clone().project(cam), on = S.mode === 'cover' ? clamp((lift + .016) / .03, 0, 1) : 0; u.flare.value.set(s.x * .5 + .5, s.y * .5 + .5, mix(u.flare.value.z, on, .12), W / H); if (S.mode === 'cover') { const g = dawnPose; u.limb.value.set(g.x, 1 - g.y, g.r / H, 1); } else u.limb.value.w = 0; }
  u.t.value = lens.main.texture; u.b1.value = lens.a.texture; u.b2.value = lens.b.texture; u.seed.value = calm.matches ? 0 : Math.floor(clock.value * 12) % 40; run(lens.out, null);
}

/* ---------- frame ---------- */
let lean = 1, slow = 0, last = 0;      // lean drops the resolution a step when the graphics chip cannot keep up
function sizeOnly() { DPR = Math.min(devicePixelRatio || 1, small ? 2 : 1.75) * lean; R3.setPixelRatio(DPR); R3.setSize(W, H, false); px.value = DPR; if (lens.out) sizeLens(); }
function resize() {
  const at = stopNow, w0 = W; W = innerWidth; H = innerHeight; if (R3) sizeOnly(); drawRuler(true); user.d = Math.max(user.d, showAll());
  if (S.mode === 'world') { measure(); if (at && w0 !== W) { const s = stops.find(x => x.type === at.type && x.n === at.n); if (s) story.scrollTop = s.top; } S.cut = true; }
}
function tick(now) {
  const raw = (now - last) / 1000 || 0, dt = clamp(raw, 0, .05); last = now; if (S.mode === 'world') stepStory(); if (!R3 || !lens.out) return;
  if (!calm.matches) clock.value += dt;
  if (S.mode !== 'cover' && !document.hidden) { slow = clamp(slow + (raw > .25 ? 0 : raw > .034 ? 1 : -1.5), 0, 60); if (slow >= 60 && lean > .6) { lean -= .2; slow = 0; sizeOnly(); } }
  if (S.mode === 'sizes') { drawSizes(dt); return; }
  if (S.mode === 'cover') { if (!S.ready) return; stepCover(dt); }
  R3.setRenderTarget(null); R3.clear();
  advance(dt); moveCamera(dt); stepPhoto(dt); dress(dt); stepPulse(dt); shoot(scene, cam, dt); moveLabels(dt); if (S.mode === 'orbits') drawRuler(); if (shotsDue && fine[shotsDue] === 2 && !flight) takeShots();
}
