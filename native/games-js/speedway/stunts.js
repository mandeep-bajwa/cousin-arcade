/* Rules that only this version of the game has: loops, corkscrews, flying off the road, more or fewer hazards, and big ones rolling over small ones.
   A match says in o.x9 which of them it uses. Without it everything is as it always was, so rooms with web players still agree. */
import { clamp, lerp, smooth, TAU } from '../../../cousin-arcade/games/sukhu-speedway/src/util.js';
const VOID = -399;
/* [kind, place on the lap, way it turns]. Chosen on straight bits, away from ramps, holes and creatures (tools: node games-js/speedway/sites.mjs) */
export const SITES = {
  beach: [['loop', .721, 1], ['cork', .588, 1]], jungle: [['loop', .084, 1], ['loop', .438, -1], ['cork', .784, -1]], snow: [['loop', .274, 1], ['loop', .747, -1], ['cork', .495, 1]], space: [['loop', .093, -1], ['loop', .543, 1], ['cork', .899, 1]],
  planet: [['loop', .224, 1], ['loop', .594, -1], ['cork', .913, -1]], world: [['loop', .217, -1], ['loop', .49, 1], ['cork', .92, 1]], neon: [['loop', .693, 1], ['loop', .851, -1], ['cork', .431, 1]], reef: [['loop', .246, 1], ['loop', .502, -1], ['cork', .678, 1]]
};
const LOOP = { R: 7.4, w: 3.1, l0: -4.1, l1: 4.1 }, CORK = { R: 5.6, w: 3.3, len: 54 };
export const wrapS = (w, d) => { d %= w.len; return d > w.len / 2 ? d - w.len : d < -w.len / 2 ? d + w.len : d; };
export function world9(w, x) {
  w.st = []; if (!x) return;
  if (w.race && x.loops) for (const [k, u, dir] of SITES[w.id] || []) w.st.push(k === 'loop' ? { k, s: u * w.len, dir, ...LOOP, l0: LOOP.l0 * dir, l1: LOOP.l1 * dir, len: 0, T: TAU * LOOP.R } : { k, s: u * w.len, dir, ...CORK, l0: 0, l1: 0, T: Math.hypot(CORK.len, TAU * CORK.R * .8) });
  /* nothing to pick up inside a loop */
  for (const it of w.items) { const p = w.probe(it.x, it.z, {}); for (const q of w.st) { const d = wrapS(w, p.s - q.s); if (d > -22 && d < q.len + 16) { const n = w.at(q.s + (d < q.len / 2 ? -30 : q.len + 24), p.lat); it.x = n.x; it.y = n.y; it.z = n.z; } } }
  const near = s => w.st.some(q => { const d = wrapS(w, s - q.s); return d > -30 && d < q.len + 24; });
  if (x.haz === 0) { w.move = w.move.filter((m, i) => i % 2 === 0); w.beasts = w.beasts.filter((b, i) => i % 2 === 0); }
  if (x.haz === 2) { const L = []; w.move.forEach((m, i) => { const c = { ...m, ph: m.ph + m.per * .47 + 1 }; if (!w.race) { const t = q => q && { x: q.z, z: -q.x, y: q.y }; if (m.ty === 'geyser') { c.a = t(m.a); c.a.y = w.probe(c.a.x, c.a.z, {}).h; } else { c.a = t(m.a); c.b = t(m.b); } L.push(c); return; }
    if (m.ty === 'roll') { L.push(c); return; } const a = w.probe((m.a.x + (m.b || m.a).x) / 2, (m.a.z + (m.b || m.a).z) / 2, {}); for (const u of [.035, -.035, .055, -.055, .08]) { const s = ((a.s + u * w.len) % w.len + w.len) % w.len; if (near(s) || s < 30 || s > w.len - 50 || w.inHole(s) || w.ramps.some(r => { const d = wrapS(w, s - r.s); return d > -14 && d < 46; }) || w.holes.some(h => s > h[0] - 24 && s < h[1] + 14)) continue; const at = q => { const p = w.probe(q.x, q.z, {}); return w.at(s, m.ty === 'geyser' ? -p.lat : p.lat); }; c.a = at(m.a); if (m.b) c.b = at(m.b); if (m.ty === 'gate') c.yaw = c.a.yaw; L.push(c); break; } }); w.move.push(...L) }
  w.pace9 = [1.9, 1, .5][x.haz ?? 1];
}
/* where the walls are around a loop: everybody is led to the way in, and kept off the way out from behind */
export function lane9(w, s, o = {}) {
  for (const q of w.st || []) { const d = wrapS(w, s - q.s);  if (d > -34 && d <= 0) { const f = smooth(-34, -9, d); return Object.assign(o, { lo: lerp(-w.B, q.l0 - q.w, f), hi: lerp(w.B, q.l0 + q.w, f) }); } if (q.k === 'loop' && d > 0 && d < 24) { const f = 1 - smooth(9, 24, d); return Object.assign(o, { lo: lerp(-w.B, q.l1 - q.w, f), hi: lerp(w.B, q.l1 + q.w, f) }); } } return null;
}
/* the way through a loop or corkscrew: a goes from 0 to 1. Gives the place, how far the nose is up and how far it has rolled */
export function path9(w, q, a, off, o = {}) {
  if (q.k === 'loop') { const t = a * TAU, y0 = w.at(q.s, 0).y, p = w.at(q.s + Math.sin(t) * q.R * .001, lerp(q.l0, q.l1, smooth(.08, .92, a)) + off), r = Math.sin(t) * q.R; o.x = p.x + p.tx * r; o.z = p.z + p.tz * r; o.y = y0 + (1 - Math.cos(t)) * q.R + .03; o.yaw = p.yaw; o.pitch = t; o.roll = 0; o.slope = Math.sin(t); o.fw = Math.cos(t); return o; }
  const e = smooth(0, 1, a) * .35 + a * .65, t = e * TAU, lift = 1.05 * smooth(0, .14, a) * smooth(1, .86, a), s = q.s + a * q.len, c = Math.cos(t), n = Math.sin(t) * q.dir, p = w.at(s, n * q.R * .62 + off * c); o.x = p.x; o.z = p.z; o.y = p.y + (1 - c) * q.R + off * n + lift + .03; o.yaw = p.yaw + Math.cos(t) * q.dir * -.3 * Math.sin(Math.PI * a); o.pitch = 0; o.roll = t * q.dir; o.slope = Math.sin(t) * .5; o.fw = 1; return o;
}
/* pictures for the engine: rows of [middle, right, up] along every ribbon, and the walls that lead to it */
export const show9 = w => (w.st || []).map(q => { const n = q.k === 'loop' ? 56 : 64, L = [], A = {}, B = {}; for (let i = 0; i <= n; i++) { path9(w, q, i / n, 0, A); const r = path9(w, q, i / n, 1, B), rx = r.x - A.x, ry = r.y - A.y, rz = r.z - A.z; const y = A.yaw, t = A.pitch, c = Math.cos(A.roll), s = Math.sin(A.roll), up = q.k === 'loop' ? [-Math.sin(y) * Math.sin(t), Math.cos(t), -Math.cos(y) * Math.sin(t)] : [Math.cos(y) * s, c, -Math.sin(y) * s]; L.push(A.x, A.y, A.z, rx, ry, rz, up[0], up[1], up[2]); }
  const W = []; for (const e of [0, 1]) { const g = []; for (let d = -34; d <= 0; d += 2) { const m = lane9(w, q.s + d) || { lo: -w.B, hi: w.B }, p = w.at(q.s + d, e ? m.hi + .35 : m.lo - .35); g.push(p.x, p.y, p.z); } W.push(g); if (q.k === 'loop') { const h = []; for (let d = 1; d <= 23; d += 2) { const m = lane9(w, q.s + d) || { lo: -w.B, hi: w.B }, p = w.at(q.s + d, e ? m.hi + .35 : m.lo - .35); h.push(p.x, p.y, p.z); } W.push(h); } } return { k: q.k, w: q.w, side: Math.sign(q.l0) || 1, pts: L, walls: W }; });
const O = {};
/* one step of a car. True while it is on a loop, where the ordinary driving rules do not count */
export function ride9(m, c, g, dt) {
  const w = m.w; if (!w.st || !w.st.length) return false; const r = c.ride; if (!r) return false; const q = w.st[r.k];
  path9(w, q, r.a, r.off, O); r.v += ((g.thr ? 9 : -2) - (g.brk ? 10 : 0) - O.slope * w.g * .55) * dt; r.v = clamp(r.v, 17, 48); for (const o of m.cars) { const e = o !== c && o.ride; if (!e || e.k !== r.k || o.dead > 0) continue; const gap = (e.a - r.a) * q.T, side = r.off - e.off; if (Math.abs(gap) < 3.6 && Math.abs(side) < 2.6) { r.off += (side || (c.i > o.i ? .1 : -.1)) > 0 ? 2.6 * dt : -2.6 * dt; if (gap > 0 || (gap === 0 && c.i > o.i)) r.v = Math.max(13, Math.min(r.v, e.v - 1.5)); } } r.a = Math.min(1, r.a + r.v * dt / q.T); r.off = clamp(r.off + (g.steer || 0) * 3.4 * dt, -1.5, 1.5); c.steer = lerp(c.steer, g.steer || 0, 1 - Math.exp(-12 * dt)); c.jl = g.jump; c.thr = g.thr;
  if (r.a >= 1) { const p = w.at(q.s + q.len + .4, q.l1 + r.off); Object.assign(c, { x: p.x, y: p.y + .02, z: p.z, yaw: p.yaw, vx: p.tx * r.v, vz: p.tz * r.v, vy: 0, air: false, ride: null, ls: p.s ?? c.ls, spin: 0, stun: 0, bst: Math.max(c.bst, .55), lastG: p.y }); c.ls = ((q.s + q.len + .4) % w.len + w.len) % w.len; c.prog = r.p0 + q.len + .4; c.s = c.ls; c.s9 = c.ls; m.fxq('boost', c.i); return true; }
  put9(m, c); return true;
}
/* put a car where its ride says it is */
export function put9(m, c) { const w = m.w, r = c.ride, q = w.st[r.k]; path9(w, q, r.a, r.off, O); r.h = (r.h || 0) * .9; c.x = O.x; c.y = O.y + r.h; c.z = O.z; c.yaw = O.yaw; c.vx = Math.sin(O.yaw) * r.v * O.fw; c.vz = Math.cos(O.yaw) * r.v * O.fw; c.vy = 0; c.yr = 0; c.air = false; c.spin = 0; c.skid = 0; c.pit = c.rol = 0; r.pp = r.pitch ?? O.pitch; r.pr = r.roll ?? O.roll; r.pitch = O.pitch; r.roll = O.roll; const s = q.s + r.a * q.len; c.gy = c.lastG = w.at(s).y; c.s = c.ls = (s % w.len + w.len) % w.len; c.lat = 0; c.prog = r.p0 + r.a * (q.len + .4); c.wrong = false; c.surf = 0; }
/* did it drive into one? Called when the car has moved; P is where it is on the road */
export function gate9(m, c, P) {
  const w = m.w; if (!w.st || !w.st.length || P.lat === undefined || Math.abs(P.lat) > w.B + 3) { c.s9 = P.s; return false; }
  const was = c.s9 ?? P.s; c.s9 = P.s; for (let k = 0; k < w.st.length; k++) { const q = w.st[k], a = wrapS(w, was - q.s), b = wrapS(w, P.s - q.s); if (a < 0 && a > -12 && b >= 0 && b < 12 && c.y - P.h < 9) { const f = Math.max(17, c.vx * Math.sin(w.at(q.s).yaw) + c.vz * Math.cos(w.at(q.s).yaw)); c.ride = { k, a: Math.min(.05, b / q.T), v: f, off: clamp(P.lat - q.l0, -1.5, 1.5), p0: c.prog - wrapS(w, c.ls - q.s), h: Math.max(0, c.y - P.h) }; m.fxq('loop', c.i, k); put9(m, c); return true; }
    if (b > -6 && b < q.len + .2 && a >= q.len + .2 && a < q.len + 12) { const p = w.at(q.s + q.len + .3, P.lat); c.x = p.x; c.z = p.z; const v = c.vx * p.tx + c.vz * p.tz; if (v < 0) { c.vx -= p.tx * v * 1.4; c.vz -= p.tz * v * 1.4; } c.s9 = (q.s + q.len + .3) % w.len; } }
  return false;
}
/* over the edge: in the air, above the fence, and the match allows it */
export function over9(m, c, lat, lim) { if (!m.o.x9?.fly || !m.w.race) return false; if (c.out9) return true; if (!c.air || lat === undefined) return false; const y = m.w.at(c.s, 0).y; if (c.y > y + .75 && Math.abs(lat) > lim) { c.out9 = true; c.lastR9 = y; { const p = m.w.probe(c.x, c.z, {}); if (Math.abs(p.lat) < m.w.B + 6 && !m.w.inHole(p.s)) c.safe = p.s; } return true; } return false; }
export function land9(m, c, P) { if (!c.out9) return false; const w = m.w; if (Math.abs(P.lat) < w.hw + 1 && P.h > VOID) { c.out9 = false; return false; } if (c.air && c.y > -60 && c.y > (c.lastR9 ?? c.y) - 16) { return false; } c.out9 = false; c.land9 = !c.air; if (!c.air) { m.fxq('puff', c.i); m.fxq('land', c.i, 12); } m.fell(c); return true; }
/* a heavy one driving over a light one */
export function squash9(m, c, o, mc, mo, into, v) { if (!m.o.x9 || c.flat > 0 || m.t < (c.flatT || 0) || c.fx.inv > 0 || into < 6 || v < 6 || mo / mc < 1.62) return false; m.emit({ e: 'squash', v: c.i, by: o.i }); m.hurt(c, 9, 0, 0, 0, o.i, 'squash'); return true; }
export function flat9(m, e) { const c = m.cars[e.v], o = m.cars[e.by]; c.flat = 1.7; c.flatT = m.t + 4; if (m.owns(c)) { c.vx *= .3; c.vz *= .3; c.spin = 0; } if (o && m.owns(o) && !o.air) { o.vy = 3.4; o.air = true; o.y += .04; } m.fxq('squash', e.v, e.by); }
export const send9 = c => c.ride && !(c.dead > 0) ? [c.ride.k, Math.round(c.ride.a * 1e4) / 1e4, Math.round(c.ride.v * 10) / 10, Math.round(c.ride.off * 100) / 100, Math.round(c.ride.p0 * 100) / 100] : 0;
export function get9(m, c, r) { if (!Array.isArray(r) || !m.w.st?.[r[0]] || !r.every(isFinite)) { c.ride = null; return; } if (!c.ride || c.ride.k !== r[0]) c.ride = { k: r[0], a: r[1], h: 0 }; const q = c.ride; q.v = r[2]; q.off = r[3]; q.p0 = r[4]; q.a = Math.abs(q.a - r[1]) > .2 ? r[1] : lerp(q.a, r[1], .25); }
export function ghost9(m, c, dt) { const r = c.ride; if (!r) return false; const q = m.w.st[r.k]; r.a = Math.min(1, r.a + r.v * dt / q.T); put9(m, c); return true; }
export const safe9 = (w, s) => { for (const q of w.st || []) { const d = wrapS(w, s - q.s); if (d > -8 && d < q.len + 1) return q.s - 36; } return s; };
