/* The shape of a level, without any drawing: where the ground is, what it is made of, what you can hit, and how hazards move over time. */
import { clamp, lerp, smooth, sat, hyp, rng, noise, fbm, wrapA, TAU } from './util.js';
import { TRACKS, ARENAS, ROAD, OFF, ICE, MUD, WATER, BOOST, DRIFT } from './tracks.js';
export const VOID = -400;
const HGT = { crab: .8, ball: 2.4, log: 1.1, boar: 1.3, snowball: 3.6, asteroid: 3.2, devil: 5, camel: 2.8, taxi: 2.2, pigeons: .9, drone: 2.2, beam: 1 };
export const SPECIAL = ['laser', 'heat', 'blue', 'bomb', 'spread', 'mini', 'big', 'anchor'], POWER = ['speed', 'armor', 'inv'];

export class World {
  constructor(id, race = true, seed = 7) {
    const T = this.T = TRACKS.find(t => t.id === id) || TRACKS[0]; this.id = T.id; this.race = race; this.g = T.g; this.A = ARENAS[T.id]; this.thin = !!T.thin; this.hw = T.hw; this.B = T.hw + T.edge; this.seed = seed;
    this.solid = []; this.patch = []; this.move = []; this.beasts = []; this.items = []; this.ramps = []; this.low = [];
    race ? this.road() : this.arena(); this.index();
  }
  /* ----- a road ----- */
  road() {
    const T = this.T, P = T.pts, n = P.length, raw = []; for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n]; for (let k = 0; k < 40; k++) { const t = k / 40, q = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); raw.push([q(0), q(1), q(2)]); } }
    // even steps of about two metres, bends rounded off, then even steps again
    const even = q => { let L = 0; const D = [0]; for (let i = 1; i <= q.length; i++) { const a = q[i - 1], b = q[i % q.length]; L += hyp(a[0] - b[0], a[1] - b[1]); D.push(L); } const N = Math.round(L / 2), r = []; for (let i = 0, j = 0; i < N; i++) { const s = i * L / N; while (D[j + 1] < s) j++; const f = (s - D[j]) / (D[j + 1] - D[j]), a = q[j], b = q[(j + 1) % q.length]; r.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)]); } return [r, L]; };
    let [q] = even(raw); for (let k = 0; k < 90; k++) { const m = q.length; q = q.map((p, i) => { const a = q[(i + m - 1) % m], b = q[(i + 1) % m]; return [0, 1, 2].map(c => (a[c] + p[c] * 2 + b[c]) / 4); }); }
    const [pts, L] = even(q), N = this.N = pts.length, F = () => new Float32Array(N); this.len = L; this.ds = L / N; const X = this.X = F(), Z = this.Z = F(), H = this.H = F(), TX = this.TX = F(), TZ = this.TZ = F(), K = this.K = F(); pts.forEach((p, i) => { X[i] = p[0]; Z[i] = p[1]; H[i] = p[2]; });
    for (let k = 0; k < 6; k++) { const o = H.slice(); for (let i = 0; i < N; i++) H[i] = (o[(i + N - 1) % N] + o[i] * 2 + o[(i + 1) % N]) / 4; }
    for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N, dx = X[b] - X[a], dz = Z[b] - Z[a], l = hyp(dx, dz); TX[i] = dx / l; TZ[i] = dz / l; }
    for (let i = 0; i < N; i++) { const a = (i + N - 2) % N, b = (i + 2) % N; K[i] = wrapA(Math.atan2(TX[b], TZ[b]) - Math.atan2(TX[a], TZ[a])) / (4 * this.ds); }
    const E = this.E = 300, G = this.G = E * 2; this.near = new Int16Array(G * G).fill(-1); const best = new Float32Array(G * G).fill(1e9), R = 46; this.nd = best;
    for (let i = 0; i < N; i++) { const cx = Math.round(X[i] + E), cz = Math.round(Z[i] + E); for (let z = Math.max(0, cz - R); z <= Math.min(G - 1, cz + R); z++) for (let x = Math.max(0, cx - R); x <= Math.min(G - 1, cx + R); x++) { const d = (x - E - X[i]) ** 2 + (z - E - Z[i]) ** 2, k = z * G + x; if (d < best[k] && d < R * R) { best[k] = d; this.near[k] = i; } } }
    const U = u => u * L; this.open = (T.open || []).map(o => o.map(U)); this.holes = (T.holes || []).map(o => [U(o[0]), U(o[0]) + o[1]]); this.waves = (T.waves || []).map(o => o.map(U)); this.bridge = T.bridge ? T.bridge.map(U) : null;
    for (const [u, len, h, lat, w] of T.ramps) this.ramps.push({ s: U(u) , len, h, lat, w });
    for (const h of this.holes) { const r = this.ramps.find(r => Math.abs(r.s + r.len - h[0]) < 30); if (r) r.s = h[0] - r.len; }
    const at = (s, lat) => this.at(s, lat); for (const [u, lat] of T.boosts) { const p = at(U(u), lat); this.patch.push({ x: p.x, z: p.z, r: 3.6, k: BOOST, yaw: p.yaw }); } for (const [u, lat, r, k] of T.patches) { const p = at(U(u), lat); this.patch.push({ x: p.x, z: p.z, r, k, yaw: p.yaw }); }
    for (const [u, lat, r] of T.rocks) { const p = at(U(u), lat); this.solid.push({ x: p.x, z: p.z, r, h: r * 1.5, k: 'rock' }); } for (const [u, lat, r] of T.drifts || []) { const p = at(U(u), lat); this.patch.push({ x: p.x, z: p.z, r, k: DRIFT, yaw: p.yaw }); }
    for (const [u, lat, len] of T.logs || []) { const p = at(U(u), lat); this.low.push({ x: p.x, z: p.z, yaw: p.yaw, w: len / 2, h: .75, k: 'log' }); }
    T.move.forEach((m, i) => { const [ty, k] = m; if (ty === 'cross') { const [, , u, half, per, r] = m, a = at(U(u), -half), b = at(U(u), half); this.move.push({ ty, k, a, b, per, r, ph: i * 1.7 }); } if (ty === 'roll') { const [, , u0, u1, per] = m; this.move.push({ ty, k, s0: U(u0), s1: U(u1), per, r: k === 'log' ? .8 : 1.7, ph: i * 2.3, lat: i % 2 ? -3 : 3 }); } if (ty === 'gate') { const [, , u, , per] = m, a = at(U(u), -this.hw), b = at(U(u), this.hw); this.move.push({ ty, k, a, b, per, ph: i * 1.1, r: .4, yaw: a.yaw }); } if (ty === 'geyser') { const [, , u, lat, per] = m, p = at(U(u), lat); this.move.push({ ty, k, a: p, per, ph: i * 1.3, r: 3 }); } });
    for (const [k, u, lat, w] of T.beasts) { const p = at(U(u), lat); this.beasts.push({ k, w, x: p.x, z: p.z, y: this.thin || k === 'ufo' ? p.y + 4 : this.probe(p.x, p.z, {}).h, yaw: p.yaw + (lat > 0 ? Math.PI / 2 : -Math.PI / 2), range: 34, cd: 0 }); }
    // rows of pick ups: mostly special weapons, with a power up here and there
    const R2 = rng(this.seed); let row = 0; for (let u = .045; u < .985; u += .068) { let s = U(u); if (this.ramps.some(r => s > r.s - 6 && s < r.s + 45) || this.holes.some(h => s > h[0] - 8 && s < h[1] + 14)) s += 50; const pw = row % 3 === 2; const lats = pw ? [-4.5, 0, 4.5] : [-5.4, -1.8, 1.8, 5.4]; lats.forEach((lat, i) => { const p = at(s, lat); this.items.push({ x: p.x, y: p.y, z: p.z, pw: pw || (row % 3 === 0 && i === R2.i(4)), sd: R2.i(1e6), n: 0, off: 0 }); }); row++; }
  }
  /* ----- an arena ----- */
  arena() {
    const A = this.A; this.R = A.R; this.B = A.R; this.N = 0; this.thin = !!A.thin; this.open = this.holes = this.waves = [];
    for (const [x, z, dir, len, w, h] of A.ramps) this.ramps.push({ x, z, dir, len, w, h, c: Math.cos(dir), sn: Math.sin(dir) });
    const y = (x, z) => this.probe(x, z, {}).h; for (const [x, z, yaw] of A.boosts) this.patch.push({ x, z, r: 3.6, k: BOOST, yaw }); for (const [x, z, r, k] of A.patches) this.patch.push({ x, z, r, k, yaw: 0 }); for (const [x, z, r] of A.drifts || []) this.patch.push({ x, z, r, k: DRIFT, yaw: 0 });
    for (const [x, z, r] of A.rocks) this.solid.push({ x, z, r, h: Math.max(3, r * 1.5), k: 'rock' }); for (const [x, z, yaw, len] of A.logs || []) this.low.push({ x, z, yaw, w: len / 2, h: .75, k: 'log' });
    A.move.forEach((m, i) => { const [ty, k] = m; if (ty === 'cross') { const [, , x, z, x2, z2, per, r] = m; this.move.push({ ty, k, a: { x, z, y: y(x, z) }, b: { x: x2, z: z2, y: y(x2, z2) }, per, r, ph: i * 1.9 }); } else this.move.push({ ty, k, a: { x: m[2], z: m[3], y: y(m[2], m[3]) }, per: m[4], ph: i * 1.3, r: 3 }); });
    for (const [k, x, z, w] of A.beasts) this.beasts.push({ k, w, x, z, y: this.thin ? 5 : Math.max(0, this.height(x, z)), yaw: Math.atan2(-x, -z), range: 60, cd: 0 });
    const R2 = rng(this.seed); let i = 0; const put = (x, z, pw) => { if (this.solid.some(s => hyp(s.x - x, s.z - z) < s.r + 2)) return; this.items.push({ x, y: y(x, z), z, pw, sd: R2.i(1e6), n: 0, off: 0 }); }; for (const [r, n, o] of [[18, 4, .4], [36, 8, .39], [60, 12, .13]]) for (let k = 0; k < n; k++) { const a = o + k / n * TAU; put(Math.sin(a) * r, Math.cos(a) * r, i++ % 4 === 3); }
  }
  index() { this.bin = new Map(); const add = (o, r, t) => { for (let x = Math.floor((o.x - r) / 16); x <= Math.floor((o.x + r) / 16); x++) for (let z = Math.floor((o.z - r) / 16); z <= Math.floor((o.z + r) / 16); z++) { const k = x * 4096 + z; let b = this.bin.get(k); if (!b) this.bin.set(k, b = { solid: [], patch: [], low: [], items: [] }); b[t].push(o); } }; for (const o of this.solid) add(o, o.r + 3, 'solid'); for (const o of this.patch) add(o, o.r, 'patch'); for (const o of this.low) add(o, o.w + 3, 'low'); this.items.forEach((o, i) => { o.i = i; add(o, 3, 'items'); }); this.none = { solid: [], patch: [], low: [], items: [] }; }
  around(x, z) { return this.bin.get(Math.floor(x / 16) * 4096 + Math.floor(z / 16)) || this.none; }
  /* a point on the road: s metres along, lat metres to the right */
  at(s, lat = 0) { const N = this.N, L = this.len; s = ((s % L) + L) % L; const f = s / this.ds, i = Math.floor(f) % N, j = (i + 1) % N, t = f - Math.floor(f), tx = lerp(this.TX[i], this.TX[j], t), tz = lerp(this.TZ[i], this.TZ[j], t), l = hyp(tx, tz); return { x: lerp(this.X[i], this.X[j], t) - tz / l * lat, z: lerp(this.Z[i], this.Z[j], t) + tx / l * lat, y: lerp(this.H[i], this.H[j], t), yaw: Math.atan2(tx, tz), tx: tx / l, tz: tz / l }; }
  /* bare land, before the road is laid */
  height(x, z) {
    if (this.race) return this.T.nat(x, z); if (this.thin) return VOID; const r = hyp(x, z), T = this.T, e = smooth(this.R + 2, this.R + 40, r);
    if (T.id === 'beach') return lerp(.6, 1 + fbm(x * .02, z * .02, 3, 4) * 6 - smooth(60, 160, z) * 9 + 3, e); return lerp(.6, 9 + fbm(x * .013, z * .013, 4, 6) * 26, e);
  }
  rampAt(s, lat) { let h = 0; for (const r of this.ramps) { let d = s - r.s; if (d < -this.len / 2) d += this.len; if (d >= 0 && d <= r.len) { const e = sat((r.w / 2 - Math.abs(lat - r.lat)) / 1.2); if (e > 0) h = Math.max(h, r.h * (d / r.len) ** 1.25 * e); } } return h; }
  inHole(s) { for (const h of this.holes) if (s > h[0] && s < h[1]) return true; return false; }
  isOpen(s) { for (const h of this.open) if (s > h[0] && s < h[1]) return true; return this.inHole(s); }
  probe(x, z, o) {
    o.surf = ROAD;
    if (!this.race) {
      const r = hyp(x, z); o.s = 0; o.lat = r; o.i = 0; if (this.thin && (r > this.R + .8 || (this.A.pit && r < this.A.pit))) { o.h = VOID; o.surf = OFF; return o; }
      let h = r > this.R + 2 && !this.thin ? this.height(x, z) : .6 + (this.A.mound || 0) * smooth(17, 3, r); for (const q of this.ramps) { const dx = x - q.x, dz = z - q.z, f = dx * q.sn + dz * q.c + q.len / 2, w = Math.abs(dx * -q.c + dz * q.sn); if (f >= 0 && f <= q.len && w < q.w / 2) h = Math.max(h, .6 + q.h * (f / q.len) ** 1.25 * sat((q.w / 2 - w) / 1.2)); } o.h = h; return o;
    }
    const E = this.E, gx = Math.round(x + E), gz = Math.round(z + E), k = gx < 0 || gz < 0 || gx >= this.G || gz >= this.G ? -1 : this.near[gz * this.G + gx]; if (k < 0) { o.h = this.thin ? VOID : this.height(x, z); o.lat = 60; o.i = o.i || 0; o.s = o.i * this.ds; o.surf = OFF; return o; }
    const N = this.N, dx = x - this.X[k], dz = z - this.Z[k], tx = this.TX[k], tz = this.TZ[k], al = dx * tx + dz * tz; let i = k, f = al / this.ds; if (f < 0) { i = (k + N - 1) % N; f += 1; } f = clamp(f, 0, 1); const j = (i + 1) % N, lat = -dx * tz + dz * tx, s = (i + f) * this.ds, a = Math.abs(lat); o.i = i; o.s = s; o.lat = lat; const rh = lerp(this.H[i], this.H[j], f);
    if (this.thin) { if (a > this.B || this.inHole(s)) { o.h = VOID; o.surf = OFF; } else o.h = rh + (a < this.hw ? this.rampAt(s, lat) : 0); return o; }
    if (a <= this.hw + 1.5) { o.h = rh + this.rampAt(s, lat); if (a > this.hw) o.surf = OFF; return o; }
    o.surf = OFF; const n = this.height(x, z), w = smooth(this.hw + 1.5, 40, a); o.h = this.bridge && s > this.bridge[0] && s < this.bridge[1] ? (a < this.B ? rh : Math.min(n, -5)) : lerp(rh - .12, n, w); return o;
  }
  surface(x, z, y, t, o) { let k = o.surf; for (const p of this.around(x, z).patch) { const d = hyp(p.x - x, p.z - z); if (d < p.r) { if (p.k === BOOST) { o.by = p.yaw; return BOOST; } k = p.k; } } for (const w of this.waves) if (o.s > w[0] && o.s < w[1] && o.lat > this.tide(t)) k = WATER; return k; }
  /* the sea reaches in from the right of the shore road */
  tide(t) { return 12 - 17 * smooth(.35, 1, Math.sin(t * .62)); }
  mover(m, t, o) {
    const p = (t + m.ph) / m.per; o.on = true; o.h = HGT[m.k] || 2; o.roll = 0;
    if (m.ty === 'cross') { const f = m.k === 'taxi' || m.k === 'asteroid' || m.k === 'snowball' ? p % 1 : null; const u = f === null ? .5 - .5 * Math.cos(p * Math.PI) : f; o.x = lerp(m.a.x, m.b.x, u); o.z = lerp(m.a.z, m.b.z, u); o.y = lerp(m.a.y, m.b.y, u); const s = f === null ? Math.sign(Math.sin(p * Math.PI)) || 1 : 1; o.yaw = Math.atan2((m.b.x - m.a.x) * s, (m.b.z - m.a.z) * s); o.u = u; o.v = hyp(m.b.x - m.a.x, m.b.z - m.a.z) / m.per; if (m.k === 'asteroid') { o.y += 1.2 + (Math.abs(u - .5) * 2) ** 3 * 14; o.on = u > .06 && u < .94; } else if (m.k === 'drone' || m.k === 'pigeons') o.y += .5; else if (f === null || m.k === 'taxi') o.on = true; }
    else if (m.ty === 'roll') { const u = p % 1, s = m.s0 + (m.s1 - m.s0) * u, q = this.at(s, m.lat * Math.sin(u * 5 + m.ph)); o.x = q.x; o.z = q.z; o.y = q.y + this.rampAt(((s % this.len) + this.len) % this.len, 0); o.yaw = q.yaw + Math.PI; o.u = u; o.v = Math.abs(m.s1 - m.s0) / m.per; o.on = u > .02 && u < .97; }
    else if (m.ty === 'gate') { o.on = (p % 1) < .5; o.warn = (p % 1) > .87; o.x = (m.a.x + m.b.x) / 2; o.z = (m.a.z + m.b.z) / 2; o.y = m.a.y; o.yaw = m.yaw; }
    else { const u = p % 1; o.x = m.a.x; o.z = m.a.z; o.y = m.a.y; o.on = u > .7; o.warn = u > .5; o.yaw = 0; o.u = u; } return o;
  }
  kind(it) { const r = rng(it.sd + it.n * 7919); if (it.pw) return POWER[r.i(3)]; const w = [3, 3, 1.4, 3, 3, 2, 2, 2]; if (!this.race) w[2] = 0; let q = r() * w.reduce((a, b) => a + b); for (let i = 0; i < 8; i++) if ((q -= w[i]) < 0) return SPECIAL[i]; return 'bomb'; }
  /* where the wall of an open arena is missing */
  gap(x, z) { return Math.abs(Math.sin(Math.atan2(x, z) * 2)) > .8; }
  spawn(i, n) { if (this.race) { const row = i >> 1, p = this.at(-9 - row * 7, i % 2 ? 3.4 : -3.4); return { ...p, s: this.len - 9 - row * 7 }; } const a = i / n * TAU + .3, r = 58, x = Math.sin(a) * r, z = Math.cos(a) * r; return { x, z, y: .6, yaw: Math.atan2(-x, -z), s: 0 }; }
}
