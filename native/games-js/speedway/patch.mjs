// What this version adds to the shared rules. The files of the web version stay as they are; every line is swapped while bundling.
import fs from 'node:fs'; import path from 'node:path'; const here = path.dirname(new URL(import.meta.url).pathname);
const SIM = [
  ["c.yaw = wrapA(c.yaw - c.steer * rate * dt + c.spin * dt);", "const SL9 = c.loose && slide9(c, top, thr, brk, hand, stun, dt, grip); if (!SL9) c.yaw = wrapA(c.yaw - c.steer * rate * dt + c.spin * dt);"], ["if (brk && f > .6) f -= 34 * dt;", "if (!SL9) { if (brk && f > .6) f -= 34 * dt;"], ["c.vx = fx * f - fz * l; c.vz = fz * f + fx * l;", "c.vx = fx * f - fz * l; c.vz = fz * f + fx * l; }"],
  ["this.jv = 5.1 + (100 - V.W) * .043;", "this.jv = (5.1 + (100 - V.W) * .043) * 1.0488;"], // a tenth higher
  ["new World(o.track, this.race, o.seed)", "new World(o.track, this.race, o.seed, o.x9)"],
  ["c.vz *= .95; if (c.why === 'fell') {", "c.vz *= .95; c.ride = null; if (c.why === 'fell' && !c.land9) {"],
  ["if (c.dead <= 0) this.back(c); return; }", "if (c.dead <= 0) this.back(c); return; } if (ride9(this, c, g, dt)) return;"],
  ["if (c.fx.mini > 0) sp *= .75;", "if (c.flat > 0) sp *= .35; if (c.fx.mini > 0) sp *= .75;"],
  ["    c.gy = h; if (h > VOID + 1) c.lastG = h;", "    if (gate9(this, c, P)) return; c.gy = h; if (h > VOID + 1) c.lastG = h;"],
  ["    if (c.y < (c.lastG || 0) - 14) return this.fell(c);", "    if (land9(this, c, P)) return; if (c.y < (c.lastG || 0) - 14) return this.fell(c); if (c.out9) return;"],
  ["if (Q.lat === undefined) return; const lim = w.B - (w.thin ? c.r * .7 : 1);", "if (Q.lat === undefined) return; const lim = w.B - (w.thin ? c.r * .7 : 1); if (over9(this, c, Q.lat, lim)) return; const LN = lane9(w, Q.s); if (LN && Math.abs(Q.lat) < w.B + 2) { const wd = c.r * .6, lt = clamp(Q.lat, Math.min(LN.lo + wd, LN.hi - wd), Math.max(LN.hi - wd, LN.lo + wd)), ov = Q.lat - lt; if (Math.abs(ov) > .001) { const p = w.at(Q.s), sg = Math.sign(ov), rx = -p.tz * sg, rz = p.tx * sg, mv = Math.min(Math.abs(ov), .5); c.x -= rx * mv; c.z -= rz * mv; const v = c.vx * rx + c.vz * rz; if (v > 0) { c.vx -= rx * v * 1.1; c.vz -= rz * v * 1.1; if (v > 5) this.fxq('scrape', c.i, v); } } }"],
  ["for (const h of w.holes) if (s > h[0] - 40 && s < h[1] + 4) s = h[0] - 42;", "for (const h of w.holes) if (s > h[0] - 40 && s < h[1] + 4) s = h[0] - 42; s = safe9(w, s);"],
  ["vx: 0, vy: 0, vz: 0, spin: 0, air: true, lastG: c.y,", "vx: 0, vy: 0, vz: 0, spin: 0, ride: null, out9: false, land9: false, flat: 0, s9: undefined, air: true, lastG: c.y,"],
  ["const n = c.net; if (!n || c.out) return;", "const n = c.net; if (!n || c.out) return; if (ghost9(this, c, dt)) return;"],
  ["if (o === c || o.dead > 0 || o.out) continue; const a = L[c.i]", "if (o === c || o.dead > 0 || o.out || c.flat > 0 || o.flat > 0 || c.ride || o.ride) continue; const a = L[c.i]"],
  ["if (v > 0) { const j = v * 1.45 * sh;", "if (v > 0 && !squash9(this, c, o, mc, mo, b[2] * nx + b[3] * nz, v)) { const j = v * 1.45 * sh;"],
  ["const g = c.ginp || c.inp; if (c.dead > 0 || c.out) {", "const g = c.ginp || c.inp; if (c.dead > 0 || c.out || c.ride) {"],
  ["b.cd = 5.5 + this.rnd() * 4;", "b.cd = (5.5 + this.rnd() * 4) * (w.pace9 || 1);"],
  ["c.slow = Math.max(0, c.slow - dt);\n", "c.slow = Math.max(0, c.slow - dt); if (c.flat > 0) c.flat -= dt;\n"],
  ["      case 'ram': this.fxq(", "      case 'squash': flat9(this, e); break; case 'cheer': this.cheer = e; this.fxq('cheer', e.v, e.k, e.n); break;\n      case 'ram': this.fxq("],
  ["r(Math.max(0, c.dead)), r(c.skid || 0)]);", "r(Math.max(0, c.dead)), r(c.skid || 0), send9(c)]);"],
  ["c.skid = a[17]; }", "c.skid = a[17]; get9(this, c, a[18]); }"],
  ["if (w.isOpen(c.s + look) || w.isOpen(c.s)) lat = clamp(lat, -4, 4);", "if (w.isOpen(c.s + look) || w.isOpen(c.s)) lat = clamp(lat, -4, 4); { const q = lane9(w, c.s + look) || lane9(w, c.s + 5); if (q) lat = clamp(lat, q.lo + 1.7, q.hi - 1.7); if (c.ride) c.stuck = 0; }"]
];
const WORLD = [["constructor(id, race = true, seed = 7) {", "constructor(id, race = true, seed = 7, x9 = null) {"], ["race ? this.road() : this.arena(); this.index();", "race ? this.road() : this.arena(); world9(this, x9); this.index();"]];
const TRACKS = [["neon: { ...A, R: 72,", "neon: { ...A, R: 72,"]];
/* for the podium the same people are built standing up, with arms and legs that move */
const PEOPLE = [["const arms = (k, c, hand, w = .105, m = 'matte', out = .36) => {", "let ST9 = null; const arms = (k, c, hand, w = .105, m = 'matte', out = .36) => { if (ST9) { ST9.a = [c, hand, w, m, out]; return; }"], ["const legs = (k, c, boot, m = 'matte') => {", "const legs = (k, c, boot, m = 'matte') => { if (ST9) { ST9.l = [c, boot, m]; return; }"], ["export function person(L) {", `export function person(L) { if (!L.stand) return person9(L); ST9 = {}; let r; const S = ST9; try { r = person9(L); } finally { ST9 = null; } const grp = (n, p, q, k) => { const g = new THREE.Group(); g.name = n; g.position.set(...q); const b = k.build(); g.add(b); p.add(g); return g; };
  const [c, hand, w, m, out] = S.a || ['#888', '#888', .1, 'matte', .36], [lc, boot, lm] = S.l || [c, hand, m]; for (const s of [-1, 1]) { const i = s > 0 ? 1 : 0, a = grp('arm' + i, r, [s * out, .64, .02], new Kit().add(G.cap(w, .2), c, [0, -.12, 0], null, 1, m)); grp('fore' + i, a, [0, -.27, 0], new Kit().add(G.cap(w * .92, .18), c, [0, -.12, 0], null, 1, m).add(G.sph(w * 1.35, 12, 10), hand, [0, -.29, 0], null, 1, m)); grp('leg' + i, r, [s * .17, .1, 0], new Kit().add(G.cap(.125, .32), lc, [0, -.2, 0], null, 1, lm).add(G.box(.21, .15, .34, .07), boot, [0, -.48, .06], null, 1, lm)); } return r; }
function person9(L) {`]];
const swap = (t, L, n) => { for (const [x, y] of L) { if (t.split(x).length !== 2) throw Error(n + ' changed: ' + x); t = t.replace(x, () => y); } return t; }, S = n => `'${path.join(here, n)}'`;
export const plugin = { name: 'speedway9', setup(b) { b.onLoad({ filter: /(sukhu-speedway|bake).src.(sim|world|tracks|people)\.js$/ }, a => { let t = fs.readFileSync(a.path, 'utf8'); const n = path.basename(a.path);
  if (n === 'sim.js') t = `import { slide9 } from ${S('slide.js')}; import { ride9, gate9, land9, over9, lane9, safe9, ghost9, squash9, flat9, send9, get9 } from ${S('stunts.js')};\n` + swap(t, SIM, n);
  if (n === 'people.js') t = swap(t, PEOPLE, n); if (n === 'world.js') t = `import { world9 } from ${S('stunts.js')};\n` + swap(t, WORLD, n); if (n === 'tracks.js') t = `import { reef9 } from ${S('reef.js')};\n` + swap(t, TRACKS, n) + '\nreef9(TRACKS, ARENAS, A, { fbm, smooth, noise, MUD });\n'; return { contents: t, loader: 'js' }; }); } };
