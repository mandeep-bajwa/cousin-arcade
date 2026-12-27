// ---------- Godot in the place of the browser's 3D engine. The game's own code goes on building its world; what it builds is handed over once, and what moves is handed over in every picture ----------
const NZ9 = '', FU9 = [], FOG9 = '', CLD9 = ''; let E9 = null; const AR9 = { on: true, tried: true, mean: ART9.mean, rocks: ART9.rocks, u1: [1, 1, 1, .4], u2: [1, 1, 1, .4] }, GRD9 = [['sand', 'cliff'], ['redearth', 'cliff'], ['laterite', 'cliff2'], ['sand', 'cliff2'], ['mud', 'cliff'], ['redearth', 'cliff'], ['snow', 'cliff'], ['redsand', 'cliff2'], ['laterite', 'cliff'], ['mud', 'mossrock']];
async function art9() { }
function tex9(sc, map) { const [g, r] = GRD9[map] || GRD9[0]; AR9.u1 = [...AR9.mean[g], .36]; AR9.u2 = [...AR9.mean[r], .3]; tell9('land', g, r, AR9.u1, AR9.u2); }
/*ROCK9*/
/* the few things of the old engine that the game's code still speaks of */
const BB = window.BB = (() => {
  let id = 0; const keep = globalThis.G9_ = []; class V { constructor(x = 0, y = 0, z = 0, w = 0) { this.set(x, y, z, w); } set(x, y, z, w) { this.x = x; this.y = y; this.z = z; this.w = w; return this; } setAll(v) { return this.set(v, v, v, v); } normalize() { const l = Math.hypot(this.x, this.y, this.z) || 1; this.x /= l; this.y /= l; this.z /= l; return this; } static Zero() { return new V(); } }
  class Col { constructor(r = 0, g = 0, b = 0, a = 1) { this.r = r; this.g = g; this.b = b; this.a = a; } }
  const plain = v => v instanceof V ? [v.x, v.y, v.z, v.w || 0] : v instanceof Col ? [v.r, v.g, v.b, v.a] : v && v.T9 ? 'T:' + v.T9 : v;
  class Mat { constructor(name) { this.id = ++id; this.name = name; this.P = {}; this.sent = 0; this.dirty = {}; this.o = {}; } put(k, v) { v = plain(v); this.P[k] = v; if (this.sent) this.dirty[k] = v; } setTexture(k, v) { this.put(k, v); } setFloat(k, v) { if (this.P[k] !== v) this.put(k, v); } setVector3(k, v) { const o = this.P[k]; if (o && o[0] === v.x && o[1] === v.y && o[2] === v.z) return; this.put(k, v); } setVector4(k, v) { this.setVector3(k, v); this.P[k][3] = v.w; } setArray3(k, v) { this.put(k, v); } setArray4(k, v) { this.put(k, v); } clone() { const m = new Mat(this.name); m.P = { ...this.P }; m.o = this.o; return m; }
    send() { if (!this.sent) { this.sent = 1; this.dirty = {}; tell9('mat', this.id, this.name, this.P, this.o.blend || 0); } else for (const k in this.dirty) { tell9('mp', this.id, this.dirty); this.dirty = {}; break; } } dispose() { if (this.sent) tell9('matx', this.id); this.sent = 0; } }
  const NM = { positions: 'position' }; class Mesh {
    constructor(name, sc) { this.id = ++id; this.name = name; this.sc = sc; this.vd = {}; this.position = new V(); this.rotation = new V(); this.scaling = new V(1, 1, 1); this.isVisible = true; this.on = true; this.alphaIndex = 0; this.sent = 0; this.cap = 0; this.was = ''; this.vis = -1; if (sc) sc.meshes.add(this); }
    setVerticesData(k, a, u, w) { this.vd[k] = a; } setIndices(i) { this.ix = i; } setEnabled(v) { this.on = v; } dispose() { if (this.sent) tell9('meshx', this.id); this.sent = 0; if (this.sc) this.sc.meshes.delete(this); if (this.ib) ibnew(this.ib, 0); }
    send() {
      if (!this.sent) { this.sent = 1; if (this.material) this.material.send(); const K = []; for (const k in this.vd) { let a = this.vd[k]; if (!(a instanceof Float32Array)) a = new Float32Array(a); const n = 'g9_' + this.id + '_' + k; globalThis[n] = a; keep.push(n); K.push(k); } const n = 'g9_' + this.id + '_ix', N = this.vd.position.length / 3; globalThis[n] = flip9(this.ix || null, N); keep.push(n); tell9('mesh', this.id, this.sc.id, this.material ? this.material.id : 0, K, N, this.cast ? 1 : 0, this.cap, this.alphaIndex, this.name, this.ib || 0); if (this.one) this.vd = {}; }
      else if (this.material) this.material.send(); const v = this.isVisible && this.on ? 1 : 0; if (v !== this.vis && !this.cap) { this.vis = v; tell9('vis', this.id, v); } if (this.cap) return; const p = this.position, r = this.rotation, s = this.scaling; if (p.x !== this.a0 || p.y !== this.a1 || p.z !== this.a2 || r.x !== this.a3 || r.y !== this.a4 || r.z !== this.a5 || s.x !== this.a6) { this.a0 = p.x; this.a1 = p.y; this.a2 = p.z; this.a3 = r.x; this.a4 = r.y; this.a5 = r.z; this.a6 = s.x; if (p.x || p.y || p.z || r.x || r.y || r.z || s.x !== 1 || this.moved) { this.moved = 1; tell9('at', this.id, p.x, p.y, p.z, r.x, r.y, r.z, s.x); } }
    }
  }
  class Scene { constructor() { this.id = ++id; this.meshes = new Set(); } send() { for (const m of this.meshes) if (!m.cap || m.n9 || !m.sent && m.one) m.send(); } }
  const sun = () => ({ diffuse: new Col(1, 1, 1), specular: new Col(), direction: new V(), position: new V(), intensity: 1, shadowFrustumSize: 30 });
  return { V, Vector2: V, Vector3: V, Vector4: V, Color3: Col, Color4: Col, Mat, Mesh, Scene, sun, keep, Matrix: { Identity: () => ({}), FromArrayToRef() { } } };
})();
/* a list of triangles, turned round for Godot */
const flip9 = (ix, n) => new Uint32Array(turn9(ix, n));
const pics9 = {}; function bake9(sc, name) { return { T9: name, isReady: () => true, render() { }, dispose() { } }; }
function paint9() { const o = {}; for (const k of ['gnd', 'rock', 'pan', 'skin', 'wav', 'puff']) o[k] = { T9: k, isReady: () => true, render() { } }; return o; }
/*MARK9*/
/* a canvas used as a picture on something solid */
function can9(sc, c) { const t = { T9: '#' + c.cid(), c, dispose() { }, update() { tell9('can', c.cid(), c.ver || 0, c.width, c.height); } }; t.update(); return t; }
const lite9 = () => false, lt9 = (a, b) => a;
const nums9 = s => [...String(s).matchAll(/vec3\(([-\d.]+),([-\d.]+),([-\d.]+)\)/g)].map(m => [+m[1], +m[2], +m[3]]);
function plug9(m, name, o) { if (name[0] === 'R') { m.name = 'rock'; m.put('zz', +name.slice(2) || 1); } else if (name[0] === 'C') { m.name = 'gem'; m.put('ca', nums9(o.fa)[0]); m.put('cb', nums9(o.fe)[0]); } else if (name[0] === 'F') { m.name = 'flora_' + name.replace(/^F9\d+/, ''); const v = nums9(o.fa); m.put('ca', v[0]); m.put('cb', v[1]); } return m; }
const pbr9 = (sc, name) => { const m = new BB.Mat(name); Object.defineProperty(m, 'albedoTexture', { set(t) { m.put('tx', t); }, configurable: true }); return m; };
const unitM9 = () => new BB.Mat('unit'), groundM9 = () => new BB.Mat('ground'), rockM9 = (sc, T, z = 1) => { const m = new BB.Mat('rock'); m.put('zz', z); return m; };
const shade9 = (sc, name, vs, fs, at, un, sm, o = {}) => { const m = new BB.Mat(name); m.o = o; return m; };
function cam9(sc, name) { return { name, position: new BB.V(), sync(c) { this.src = c; }, freezeProjectionMatrix() { }, p9: null }; }
function mesh9(sc, g, mat, name) { const m = new BB.Mesh(name || 'm', sc), A = g.attributes; for (const [k, q] of [['position', 'position'], ['normal', 'normal'], ['color', 'c9'], ['uv', 'uv9'], ['mr', 'mr'], ['g9', 'g9']]) if (A[k]) m.setVerticesData(q, A[k].array); m.setIndices(g.index && g.index.array); m.material = mat; m.one = 1; return m; }
/* many copies of one shape */
let nib9 = 0; const moved9 = new Set();
function inst9(sc, g, mat, name, cap, slots, cast) { const m = mesh9(sc, g, mat, name), b = { m, cap, n: 0, slots, mx: new Float32Array(cap * 16), x: {}, thin: 1 }; for (const k in slots) b.x[k] = new Float32Array(cap * slots[k]); m.cap = cap; m.ib = b.id = ++nib9; ibnew(b.id, cap); m.thinInstancePartialBufferUpdate = () => { b.dirty = 1; }; m.thinInstanceSetBuffer = () => { }; m.b9 = b; if (cast) cast.push(m); return b; }
function up9(b) { } function grow9(b) { const c = b.cap * 2, f = (a, w) => { const n = new Float32Array(c * w); n.set(a); return n; }; b.mx = f(b.mx, 16); for (const k in b.slots) b.x[k] = f(b.x[k], b.slots[k]); b.cap = c; ibnew(b.id, c); }
function flush9(b) { const n = b.n; if (!n && !b.was) return; b.was = n; b.m.n9 = 1; if (n) ibfill(b.id, b.mx, b.x.ic9, b.x.iu || b.x.ik9, n); moved9.add(b); }
/* the usual case, places given as numbers, is packed without a detour */
let XF9 = {}, x0 = 0, x1 = 0, x2 = 0, x3 = 0, x4 = 0, x5 = 0, x6 = 0, x7 = 0; const NOCAST = ['ring', 'hand', 'bolt', 'beam'];
function put4(sk, k, part, m, clip = 99, burn = 0, al = 1, hit = 0) {
  const T = V4.B9 || (V4.B9 = new Map()); let S = T.get(k); if (!S) T.set(k, S = {}); const q = part + sk; let b = S[q]; if (b === undefined) { const g0 = geo4(sk, k, part); if (!g0) { S[q] = null; return; } b = S[q] = inst9(V4.sc, g0, V4.mat, sk + '|' + k + '|' + part, part === 'leg' ? 48 : 12, { iu: 4 }); b.fast = 1; b.mx = null; b.x = {}; if (!NOCAST.includes(part)) b.m.cast = 1; V4.B.set(sk + '|' + k + '|' + part, b); } if (!b) return;
  if (b.fr !== fr9) { b.fr = fr9; ibbegin(b.id); b.n = 0; V4.on9.push(b); } b.n++; b.cap = m === XF9 ? ibput(b.id, x0, x1, x2, x3, x4, x5, x6, x7, clip, burn, al, hit) : ibmat(b.id, m.elements, 0, [clip, burn, al, hit]);
}
let fr9 = 1; const flash4 = (x, h, y, v) => { const l = V4.fl[V4.fi = (V4.fi + 1) % Math.max(1, V4.fl.length)]; if (l) { l.position.set(x, h + .5, y); l.v = Math.max(l.v * .4, v); } };
/* the sky's colour in every direction, for soft light and mirrors */
function envM9(sc, f) { const w = 64, h = 32, a = globalThis.env9 = new Float32Array(w * h * 4); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const la = (.5 - (j + .5) / h) * Math.PI, lo = ((i + .5) / w - .5) * Math.PI * 2, x = Math.sin(lo) * Math.cos(la), y = Math.sin(la), z = -Math.cos(lo) * Math.cos(la), c = f(x, y, z), o = (j * w + i) * 4; a[o] = c[0]; a[o + 1] = c[1]; a[o + 2] = c[2]; a[o + 3] = 1; } tell9('env', sc.id, w, h); return { dispose() { } }; }
function init4() {
  const sc = new BB.Scene(); E9 = { en: { setHardwareScalingLevel() { }, setSize() { }, beginFrame() { }, endFrame() { }, dispose() { } }, ok: 1, air: { c: [0, 0, 0], d: 0, s: [0, 1, 0], cl: 0, g: [.4, .45, .6], rim: .12, t: 0, wx: 0, wy: 0, fy: 0, du: [.5, .4, .3, .5] } };
  V4 = { sc, two: true, step: 0, alt: 1.03, B: new Map(), on9: [], geos: new Map(), last: new Map(), seen: new Map(), wrecks: [], P: [], cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 220), deb: [], stamps: [], later: [], shades: [], key: '', own: [], pr: 1 };
  V4.tx = paint9(sc); V4.scM = mark9(sc, 'sc'); V4.trM = mark9(sc, 'tr'); V4.mat = unitM9(); V4.M = new THREE.Matrix4(); V4.Q = new THREE.Quaternion(); V4.E = new THREE.Euler(); V4.p = new THREE.Vector3(); V4.s = new THREE.Vector3(); V4.cA = cam9(sc, 'over'); V4.cB = cam9(sc, 'drive'); V4.sun = BB.sun(); V4.hem = BB.sun(); const cast = []; V4.sg = { getShadowMap: () => ({ renderList: { push: m => { m.cast = 1; }, indexOf: () => -1, splice() { } } }) }; V4.fl = [0, 1, 2, 3].map(() => { const l = BB.sun(); l.position.y = -50; l.v = 0; return l; }); V4.fi = 0; V4.pl = { imageProcessing: {} }; V4.cc = {}; V4.hz = [0, 0, 0, 0]; V4.shs = []; size4(); }
const col9 = (h, k = 1) => { const c = lin4(h); return new BB.Color3(c.r * k, c.g * k, c.b * k); };
function size4() { if (V4) V4.key = ''; } function shadow4() { } function ao9() { } const cast9 = m => { m.cast = 1; return m; }, own9 = o => { V4.own.push(o); return o; };
/*WORLD9*/
function stamp4(b, x, y, sx4, sy4, a) { if (!b) return; V4.M.compose(V4.p.set(x, hAt4(x, y) + .02, y), V4.Q.setFromEuler(V4.E.set(0, -a, 0)), V4.s.set(sx4, 1, sy4)); b.i = (b.i + 1) % b.cap; b.mx.set(V4.M.elements, b.i * 16); b.dirty = 1; }
/*GLOW9*/
function parts9() { cclear(); V4.PM = 2400; V4.pm = null; } const wide9 = () => true;
/*CRYST9*/
/* what this picture needs: the eye, the light, the air */
let out9 = null; const L9 = globalThis.lights9 = new Float32Array(4 * 5), camA = (C, o) => { const p = C.position, e = C.matrixWorld.elements; o.push(p.x, p.y, p.z, -e[8], -e[9], -e[10]); return o; };
const rect9 = () => { const r = $('view').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; };
function hand9(sc) { sc.send(); const L = [sc.id]; for (const b of moved9) L.push(b.m.id, b.id, b.n, b.cap); moved9.clear(); return L; }
function draw9(DV, C) {
  for (const b of V4.off9 || []) if (b.fr !== fr9) { b.n = 0; moved9.add(b); } for (const b of V4.on9) { b.m.n9 = 1; moved9.add(b); } V4.off9 = V4.on9; V4.on9 = []; fr9++; if (V4.gl) flush9(V4.gl); for (const b of [V4.sc9, V4.tr]) if (b && b.dirty) { b.dirty = 0; b.n = b.cap; flush9(b); }
  const A = E9.air, st4 = storm4(), wc = sky4.wx === 2 ? [.62, .68, .78] : sky4.wx === 3 ? [.3, .13, .07] : [.62, .4, .24], wk = [1, .8, .4][sky4.tod], s = V4.sun, h = V4.hem; A.t = calm ? 0 : clock; A.wx = A.t * .0042; A.wy = A.t * .0023; A.d = DV ? .0098 * (1 + st4 * 1.2) : 0; V4.fl.forEach((l, i) => { L9[i * 4] = l.position.x; L9[i * 4 + 1] = l.position.y; L9[i * 4 + 2] = l.position.z; L9[i * 4 + 3] = l.v; });
  const V = camA(C, []); if (DV) V.push(C.fov, C.near, C.far); else V.push(C.top - C.bottom, 0, 0); const am = [.42, .32, .16][sky4.tod];
  out9 = [DV ? 2 : 1, V, [s.direction.x, s.direction.y, s.direction.z, s.diffuse.r, s.diffuse.g, s.diffuse.b, s.intensity, h.diffuse.r, h.diffuse.g, h.diffuse.b, h.groundColor.r, h.groundColor.g, h.groundColor.b, h.intensity, V4.sc.environmentIntensity], [...A.c, A.d, ...A.s, A.cl, ...A.g, A.rim, A.t, A.wx, A.wy, 0, ...A.du], [wc[0] * wk, wc[1] * wk, wc[2] * wk, st4 * (sky4.wx === 1 ? .46 : .3), sky4.wx], [1.04, 1.24, 1.42][sky4.tod] * (DV ? .95 : stage ? 1.22 : 1) * (G.map === 4 || G.map === 2 ? 1.15 : 1), hand9(V4.sc), [sky4.tod, G.map, am, V4.world], V4.fl.length, rect9()];
}
/* pictures of units and buildings on the buttons: drawn by Godot once each, then shown like any other picture */
const icons9 = () => ({}), shots9 = new Map(); async function warm9() { }
