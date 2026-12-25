/* The 3D world: orbits, bodies and painted textures. app.js holds the camera, scrolling and controls. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const byId = Object.fromEntries(WORLDS.map(w => [w.id, w]));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const TAU = Math.PI * 2, RAD = Math.PI / 180, FOV = 35, TAN = Math.tan(FOV / 2 * RAD);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

/* ---------- state ---------- */
const jdOf = d => d.getTime() / 86400000 + 2440587.5, dateOf = jd => new Date((jd - 2440587.5) * 86400000);
const S = { mode: 'cover', id: 'sun', jd: jdOf(new Date()), play: !calm.matches, m: 0, mGoal: 0, open: 0, hi: -1, feat: -1, prog: 0, auto: false, pulse: null, cmp: ['earth', 'mars'], rise: 0, sunK: .15 };
const old = window.claude?.hot?.data; if (old?.cmp) { S.cmp = old.cmp; S.jd = old.jd; }
window.claude?.hot?.snapshot?.(() => ({ cmp: S.cmp, jd: S.jd }));

/* ---------- renderer ---------- */
const canvas = $('#gl'); let R3 = null;
try { R3 = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch { R3 = null; }
const small = Math.min(innerWidth, innerHeight) < 600;
let W = innerWidth, H = innerHeight, DPR = 1;

/* ---------- time and orbits ---------- */
const CY = () => (S.jd - 2451545) / 36525;
const kepler = (M, e) => { let E = M + e * Math.sin(M); for (let i = 0; i < 7; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; };
function place(el, M, T) {           // heliocentric position in AU, y up
  const [a, e, I, , , P, dP, N, dN] = el, E = kepler(M, e), w = (P + dP * T - N - dN * T) * RAD, O = (N + dN * T) * RAD, i = I * RAD;
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), cw = Math.cos(w), sw = Math.sin(w), co = Math.cos(O), so = Math.sin(O), ci = Math.cos(i), si = Math.sin(i);
  return new THREE.Vector3((cw * co - sw * so * ci) * x + (-sw * co - cw * so * ci) * y, sw * si * x + cw * si * y, -((cw * so + sw * co * ci) * x + (-sw * so + cw * co * ci) * y));
}
const meanAt = (el, T) => ((el[3] + el[4] * T - el[5] - el[6] * T) * RAD % TAU + TAU) % TAU;
const dist = au => mix(9 + 13 * Math.pow(au, .55), au * 2.7, S.m);
const spread = v => { const r = v.length(); return v.clone().multiplyScalar(dist(r) / r); };

if (!R3) {
  $('#load').textContent = 'This browser has 3D graphics turned off, so the worlds cannot be drawn. The notes and size comparisons still work.';
}

/* ---------- scene ---------- */
const scene = R3 && new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, .05, 3000);
const cmpScene = R3 && new THREE.Scene(), ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, -9000, 9000); ortho.position.z = 10;
const flat = new THREE.Camera(), quad = new THREE.PlaneGeometry(2, 2);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), col = h => { const c = new THREE.Color(h); return V3(c.r, c.g, c.b); };
const VS0 = 'precision highp float;attribute vec3 position;attribute vec2 uv;uniform vec3 cameraPosition;uniform mat4 modelMatrix,viewMatrix,modelViewMatrix,projectionMatrix;\n', FS0 = 'precision highp float;uniform vec3 cameraPosition;\n';
const recipes = new Map();      // every shader used, so they can be compiled side by side before the first frame needs them
const mat = (vs, fs, u, o = {}) => { const v = VS0 + vs, f = FS0 + fs, d = Object.entries(o.defines || {}).map(([k, x]) => `#define ${k} ${x}`).join('\n'); recipes.set(d + f, [d ? d + '\n' + v : v, d ? d + '\n' + f : f]); return new THREE.RawShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: u, ...o }); };
async function warm(say) {
  const g = R3.getContext(), par = g.getExtension('KHR_parallel_shader_compile'), all = [...recipes.values()]; recipes.clear(); if (!par) return;
  const sh = (t, src) => { const x = g.createShader(t); g.shaderSource(x, src); g.compileShader(x); return x; };
  let left = all.map(([v, f]) => { const p = g.createProgram(), a = sh(g.VERTEX_SHADER, v), b = sh(g.FRAGMENT_SHADER, f); g.attachShader(p, a); g.attachShader(p, b); g.linkProgram(p); return p; });
  while (left.length) { left = left.filter(p => !g.getProgramParameter(p, par.COMPLETION_STATUS_KHR)); say(all.length - left.length, all.length); await new Promise(r => setTimeout(r, 40)); }
}
const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
const size = w => w.id === 'sun' ? 5 : w.id === 'moon' ? .9 * .2727 : .9 * Math.pow(w.km / 12756, .45);
const tex = {}, bodies = {}, cmpBodies = {}, moons = [], orbits = [], clock = { value: 0 }, px = { value: 1 }, m01 = { value: 0 }, days = { value: 0 };
const ball = new THREE.SphereGeometry(1, 128, 96), pebble = new THREE.SphereGeometry(1, 32, 24);

function makeBody(w, flatView) {
  const g = new THREE.Group(), ax = new THREE.Group(); g.add(ax); ax.rotation.z = -w.tilt * RAD;
  if (w.id === 'saturn') ax.rotation.order = 'YXZ', ax.rotation.y = .5;
  const u = { map: { value: null }, map0: { value: null }, mf: { value: 1 }, sparks: { value: 0 }, extra: { value: null }, sun: { value: V3(1, 0, 0) }, atm: { value: col(w.atm || '#000') }, center: { value: V3() }, axis: { value: V3(0, 1, 0) }, texel: { value: new THREE.Vector2(1 / 2048, 1 / 1024) },
    bump: { value: { mars: 2.4, earth: 3.2, venus: .8, jupiter: 1, saturn: .5 }[w.id] || 1.6 }, soft: { value: w.soft || 0 }, atmS: { value: w.atmS || 0 }, earth: { value: w.id === 'earth' ? 1 : 0 }, open: { value: 0 }, az0: { value: 0 }, ring: { value: w.ringed ? 1 : 0 },
    radius: { value: 1 }, time: clock, ortho: { value: flatView ? 1 : 0 }, spin: { value: 0 }, obl: { value: w.obl || 1 }, k: { value: w.id === 'earth' ? 34 : 24 }, fade: { value: 1 } };
  const def = w.ringed === 2 ? { URANUS: 1 } : {};
  const mesh = new THREE.Mesh(ball, mat(PLANET_VS, w.id === 'sun' ? SUN_FS : PLANET_FS, u, { defines: { ...def } })); mesh.scale.y = w.obl || 1; ax.add(mesh);
  const b = { w, g, ax, mesh, u, spin: 0, pos: V3(), base: size(w), k: 1 };
  if (w.atm && !flatView) { b.halo = new THREE.Mesh(pebble, mat(HALO_VS, HALO_FS, u, { ...glow, side: THREE.BackSide })); b.halo.scale.setScalar(1.3); g.add(b.halo); }
  if (w.ringed) { b.ring = new THREE.Mesh(new THREE.RingGeometry(w.ringed === 2 ? 1.6 : 1.2, 2.3, 160, 1), mat(RING_VS, RING_FS, u, { transparent: true, side: THREE.DoubleSide, depthWrite: false, defines: { ...def } })); b.ring.rotation.x = -Math.PI / 2; ax.add(b.ring); }
  if (w.id === 'sun' && !flatView) { b.corona = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), mat(QUAD_VS.replace('vec4(position.xy,0.,1.)', 'projectionMatrix*modelViewMatrix*vec4(position,1.)'), CORONA_FS, { time: clock }, glow)); scene.add(b.corona); }
  if (!flatView) {
    const arr = [...w.layers], cu = { lr: { value: Array.from({ length: 6 }, (_, i) => arr[i]?.[1] || 0) }, lc: { value: Array.from({ length: 6 }, (_, i) => col(arr[i]?.[2] || '#000')) }, n: { value: arr.length }, hi: { value: -1 }, time: clock, seed: { value: w.km % 17 } };
    b.cut = [1, .74].map(s => { const c = new THREE.Mesh(new THREE.CircleGeometry(1, 72, -Math.PI / 2, Math.PI), mat(CUT_VS, CUT_FS, { ...cu, shade: { value: s } }, { side: THREE.DoubleSide })); c.scale.y = w.obl || 1; c.visible = false; ax.add(c); return c; }); b.cu = cu;
  }
  return b;
}

let paintSky = null;
if (R3) {
  R3.setClearColor(0x08090b, 1); R3.autoClear = false;
  const sky = new THREE.Mesh(pebble, mat('varying vec3 vO;void main(){vO=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', SKY_FS, {}, { side: THREE.BackSide, depthWrite: false }));
  /* the sky is static, so it is painted into a cube once instead of every frame */
  const cube = new THREE.WebGLCubeRenderTarget(small ? 512 : 1024), sc = new THREE.Scene(); sky.scale.setScalar(50); sc.add(sky);
  paintSky = () => { new THREE.CubeCamera(.1, 100, cube).update(R3, sc); scene.background = cube.texture; };

  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, N = 2600, P = [], Z = [], C = [];
  for (let i = 0; i < N; i++) { const z = rnd() * 2 - 1, a = rnd() * TAU, r = Math.sqrt(1 - z * z); P.push(1400 * r * Math.cos(a), 1400 * z, 1400 * r * Math.sin(a)); const b = Math.pow(rnd(), 5); Z.push(1.3 + 3 * b); const t = rnd(), l = .35 + .65 * b; C.push(l * (t < .3 ? .78 : 1), l * (t < .3 ? .85 : t > .8 ? .82 : .95), l * (t > .8 ? .68 : 1)); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); sg.setAttribute('sz', new THREE.Float32BufferAttribute(Z, 1)); sg.setAttribute('tint', new THREE.Float32BufferAttribute(C, 3));
  scene.add(new THREE.Points(sg, mat(POINT_VS, POINT_FS, { px, a: { value: 1 } }, glow)));

  const O = [], add = (n, a, b, h) => { for (let i = 0; i < n; i++) O.push(a + (b - a) * (rnd() + rnd()) / 2, rnd() * TAU, (rnd() + rnd() - 1) * h, rnd()); };
  add(2600, 2.1, 3.35, .10); add(2200, 36, 49, .13);
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(O.length / 4 * 3), 3)); bg.setAttribute('o', new THREE.Float32BufferAttribute(O, 4));
  const belt = new THREE.Points(bg, mat(BELT_VS, POINT_FS, { px, m: m01, days, a: { value: .8 } }, { transparent: true, depthWrite: false })); belt.frustumCulled = false; scene.add(belt);

  for (const w of WORLDS) {
    const b = bodies[w.id] = makeBody(w); scene.add(b.g);
    if (w.el) {
      const n = 361, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('t', new THREE.Float32BufferAttribute(Array.from({ length: n }, (_, i) => i / (n - 1)), 1));
      const line = new THREE.Line(g, mat('attribute float t;varying float vT;void main(){vT=t;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', 'precision highp float;varying float vT;uniform float at,a;uniform vec3 c;void main(){float d=fract(at-vT);gl_FragColor=vec4(c,a*(.13+.75*pow(1.-d,5.)));}', { at: { value: 0 }, a: { value: 1 }, c: { value: V3(.80, .84, .90) } }, { transparent: true, depthWrite: false }));
      line.frustumCulled = false; scene.add(line); orbits.push({ w, line, m: -1 });
    }
    for (const [name, r, d, c, per] of w.moons || []) {
      const u = { ...makeBody({ id: name, tilt: 0, km: 1, layers: [] }, true).u, ortho: { value: 0 }, bump: { value: 1.6 }, texel: { value: new THREE.Vector2(1 / 512, 1 / 256) } };
      const me = new THREE.Mesh(pebble, mat(PLANET_VS, PLANET_FS.replace('vec3 c=t.rgb;', 'vec3 c=t.rgb*tint;').replace('uniform float bump', 'uniform vec3 tint;uniform float bump'), { ...u, tint: { value: col(c).multiplyScalar(1.25) } }));
      me.scale.setScalar(Math.max(Math.min(1737.4 * r / w.mr * 1.5, .4), .022)); b.g.add(me); moons.push({ b, me, name, d, per, u });
    }
  }
}
const pulseRing = R3 && new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 200 }, (_, i) => V3(Math.cos(i / 200 * TAU), 0, Math.sin(i / 200 * TAU)))), new THREE.LineBasicMaterial({ color: 0xffd9a8, transparent: true, opacity: .55 }));
if (R3) { pulseRing.visible = false; pulseRing.frustumCulled = false; scene.add(pulseRing); }

/* ---------- painting the textures ---------- */
const TW = small ? 1024 : 2048;
const land = document.createElement('canvas'), lights = document.createElement('canvas'); land.width = lights.width = 2048; land.height = lights.height = 1024;
const maskT = new THREE.CanvasTexture(land), cityT = new THREE.CanvasTexture(lights);
{
  const g = lights.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 2048, 1024); let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (const [la, lo] of CITIES) for (let i = 0; i < 46; i++) { const r = Math.pow(rnd(), 2.2) * 30, a = rnd() * TAU, z = i ? 1 + rnd() * 1.6 : 4; g.fillStyle = `rgba(255,255,255,${i ? .55 - r * .012 : 1})`; g.beginPath(); g.arc((lo + 180) / 360 * 2048 + Math.cos(a) * r * (i ? 1 : 0) / Math.cos(la * RAD), (90 - la) / 180 * 1024 + Math.sin(a) * r * (i ? 1 : 0), z, 0, TAU); g.fill(); }
  const q = land.getContext('2d'); q.fillStyle = '#000'; q.fillRect(0, 0, 2048, 1024);
}
const brushes = {};
function brush(kind) {
  if (brushes[kind]) return brushes[kind];
  const m = mat(QUAD_VS, BAKE(kind), { mask: { value: maskT }, city: { value: cityT } }, { depthTest: false, depthWrite: false }), sc = new THREE.Scene(), me = new THREE.Mesh(quad, m); me.frustumCulled = false; sc.add(me); return brushes[kind] = sc;
}
/* paint one texture; with rows > 1 it is spread over several frames so the view keeps moving */
async function bake(kind, w, rows = 1) {
  const byte = !R3.capabilities.isWebGL2 || !R3.extensions.has('EXT_color_buffer_float') && !R3.extensions.has('EXT_color_buffer_half_float');
  const t = new THREE.WebGLRenderTarget(w, w / 2, { type: byte ? THREE.UnsignedByteType : THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: rows === 1, depthBuffer: false, anisotropy: R3.capabilities.getMaxAnisotropy() });
  t.scissorTest = true;
  for (let i = 0; i < rows; i++) {
    if (i) await frame(); t.scissor.set(0, w / 2 * i / rows, w, w / 2 / rows); if (i === rows - 1) t.texture.generateMipmaps = true;
    R3.setRenderTarget(t); R3.render(brush(kind), flat); R3.setRenderTarget(null);
  }
  const was = tex[kind]; tex[kind] = t; if (was) setTimeout(() => was.dispose(), 4000); return t.texture;
}
const kindsOf = id => id === 'sun' ? [] : id === 'earth' ? ['earth', 'earthExtra'] : id === 'venus' ? ['venus', 'venusRadar'] : [id];
const dressUp = id => { if (id === 'earth') { wear('earth', 'earthExtra', 'extra'); wear('earth', 'earth'); } else if (id !== 'sun') wear(id, id); };
const fine = {}; let queue = Promise.resolve();
function refine(...ids) {      // repaint a world in full detail the first time someone looks at it
  if (!R3) return; for (const id of ids) if (!fine[id]) { fine[id] = 1; queue = queue.then(async () => { for (const k of kindsOf(id)) { await bake(k, TW, 32); dressUp(id); } fine[id] = 2; }); }
}
/* a new surface is blended in over a second, so nothing pops */
function wear(id, kind, slot = 'map') { const u = bodies[id].u, next = tex[kind].texture; if (slot === 'map' && u.map.value !== next) { u.map0.value = u.map.value || next; u.mf.value = 0; } u[slot].value = next; u.texel.value.set(1 / tex[kind].width, 1 / tex[kind].height); }
let geoFailed = false;
const geography = new Promise(done => {   // Natural Earth coastlines at 1:110m, shipped inside the plotly.js package
  const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/plotly.js@2.35.2/dist/plotly-geo-assets.js'; s.async = true;
  s.onload = () => {
    try {
      const t = window.PlotlyGeoAssets.topojson.world_110m, { scale, translate } = t.transform;
      const arcs = t.arcs.map(a => { let x = 0, y = 0; return a.map(p => [(x += p[0]) * scale[0] + translate[0], (y += p[1]) * scale[1] + translate[1]]); });
      const g = land.getContext('2d'); g.fillStyle = '#fff';
      const points = r => { const out = []; let turn = 0, was = null; for (const i of r) { const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i]; for (const [lo, la] of a) { if (was !== null && Math.abs(lo - was) > 180 && Math.abs(la) < 89) turn += lo < was ? 360 : -360; was = lo; out.push([lo + turn, la]); } } return out; };
      const poly = p => { const rings = p.map(points); for (const off of [-360, 0, 360]) { g.beginPath(); for (const r of rings) { r.forEach(([lo, la], i) => g[i ? 'lineTo' : 'moveTo']((lo + off + 180) / 360 * 2048, (90 - la) / 180 * 1024)); g.closePath(); } g.fill('evenodd'); } };
      const walk = o => o.type === 'GeometryCollection' ? o.geometries.forEach(walk) : o.type === 'Polygon' ? poly(o.arcs) : o.type === 'MultiPolygon' && o.arcs.forEach(poly);
      walk(t.objects.land); maskT.needsUpdate = true; delete window.PlotlyGeoAssets; done(true);
    } catch { done(false); }
  };
  s.onerror = () => done(false); if (R3) document.head.append(s); else done(false);
});
const frame = () => new Promise(r => { let ok = false; const go = () => { if (!ok) { ok = true; r(); } }; requestAnimationFrame(go); setTimeout(go, 120); });
async function paintAll() {
  const ids = WORLDS.slice(1).map(w => w.id), all = ['rock', ...ids.flatMap(kindsOf)], load = t => $('#load').textContent = t;
  load('Mixing colours'); R3.debug.checkShaderErrors = false; await frame();
  all.forEach(brush); await warm((a, b) => load(`Mixing colours, ${a} of ${b}`)); paintSky(); await frame(); R3.compile(scene, cam); await frame();
  await bake('rock', 512); for (const m of moons) m.u.map.value = m.u.map0.value = tex.rock.texture;
  for (const [i, id] of ids.entries()) { load(`Painting ${id === 'moon' ? 'the Moon' : byId[id].name}, ${i + 1} of ${ids.length}`); await frame(); for (const k of kindsOf(id)) await bake(k, 512); dressUp(id); }
  const coast = async ok => { if (!ok) { geoFailed = true; return; } for (const k of kindsOf('earth')) await bake(k, fine.earth ? TW : 512, fine.earth ? 32 : 1); dressUp('earth'); };
  const ok = await Promise.race([geography, new Promise(r => setTimeout(() => r(null), 4000))]);
  if (ok === null) geography.then(late => { queue = queue.then(() => coast(late)).then(() => { if (S.mode === 'world' && S.id === 'earth') tellStory(); }); }); else await coast(ok);
}

