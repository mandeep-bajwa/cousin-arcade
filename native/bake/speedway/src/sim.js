/* The match: driving, weapons, damage, hazards, laps and lives. No drawing in here. Every car is run by one computer (its owner);
   what happens to it is told to the others as short events, so everybody sees the same fight. */
import { clamp, lerp, sat, hyp, wrapA, rng, TAU } from './util.js';
import { ROAD, OFF, ICE, MUD, WATER, BOOST, DRIFT } from './tracks.js';
import { World, VOID } from './world.js';

/* speed, weight, handling and armor from 1 to 100. Light ones are quick, nimble and jump high; heavy ones take a beating. */
export const VEH = [
  { id: 'wasp', name: 'Wasp', type: 'Motorcycle', S: 96, W: 12, H: 95, A: 14, r: 1.05 },
  { id: 'trident', name: 'Trident', type: 'Tri-bike', S: 88, W: 28, H: 86, A: 30, r: 1.2 },
  { id: 'dart', name: 'Dart', type: 'Racing kart', S: 84, W: 36, H: 80, A: 38, r: 1.25 },
  { id: 'rascal', name: 'Rascal', type: 'Classic kart', S: 76, W: 48, H: 72, A: 50, r: 1.3 },
  { id: 'hopper', name: 'Hopper', type: 'Dune kart', S: 70, W: 58, H: 62, A: 62, r: 1.4 },
  { id: 'bruiser', name: 'Bruiser', type: 'Muscle kart', S: 62, W: 74, H: 52, A: 78, r: 1.5 },
  { id: 'mammoth', name: 'Mammoth', type: 'Tank', S: 46, W: 98, H: 36, A: 98, r: 1.75 }
];
export const ARMS = {
  laser: { name: 'Laser', n: 3, about: 'Straight and instant' }, heat: { name: 'Heat seeker', n: 1, about: 'Locks onto the nearest rival' }, blue: { name: 'Blue missile', n: 1, about: 'Goes after the leader' }, bomb: { name: 'Bomb', n: 2, about: 'Lobbed, with a wide blast' },
  spread: { name: 'Spread shot', n: 3, about: 'A fan of bullets' }, mini: { name: 'Miniature', n: 1, about: 'Shrinks a rival for 15 seconds' }, big: { name: 'Enlarge', n: 1, about: 'Swells and slows a rival for 15 seconds' }, anchor: { name: 'Anchor', n: 1, about: 'Drags a rival down for 5 seconds' }
};
const SHOT = { mis: { v: 58, life: 2.6, dmg: 26, kick: 15, r: 1.5, area: 4 }, heat: { v: 47, life: 6, dmg: 24, kick: 14, r: 1.6, area: 4, turn: 3.4 }, blue: { v: 72, life: 26, dmg: 34, kick: 18, r: 2, area: 6, turn: 5 }, bomb: { v: 20, life: 4, dmg: 32, kick: 17, r: 1.4, area: 8 }, pel: { v: 72, life: .6, dmg: 4, kick: 2.2, r: 1.15, area: 0 }, mini: { v: 54, life: 1.8, r: 1.8, area: 0, dmg: 0 }, big: { v: 54, life: 1.8, r: 1.8, area: 0, dmg: 0 }, anchor: { v: 50, life: 1.8, r: 1.8, area: 0, dmg: 0 } };
export const FXN = ['mini', 'big', 'anchor', 'speed', 'inv'], IDLE = { thr: 0, brk: 0, steer: 0, hand: 0, jump: 0, mg: 0, ms: 0, sp: 0, aim: 0 };
const STEP = 1 / 60, P = {}, Q = {}, M = {};

export class Car {
  constructor(i, d) { const V = this.V = VEH.find(v => v.id === d.veh) || VEH[3]; Object.assign(this, { i, d, own: d.own, gun: d.gun, bot: !!d.bot, gbot: !!d.gbot, team: d.team, side: !!d.side, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, spin: 0, steer: 0, air: false, armorMax: V.A, armor: V.A, hp: 100, aim: 0, mis: 2, bag: [], fx: { mini: 0, big: 0, anchor: 0, speed: 0, inv: 0 }, stun: 0, bst: 0, dr: 0, slow: 0, dead: 0, why: '', out: false, lives: 0, prog: 0, s: 0, lat: 0, ls: 0, lap: 0, fin: 0, best: 0, lapT: 0, kills: 0, wrecks: 0, by: -1, byT: -9, mgOn: 0, mgCd: 0, cd: 0, inp: { ...IDLE }, surf: 0, gy: 0, stuck: 0, rev: 0, safe: 0, px: 0, py: 0, pz: 0, pyaw: 0, nx: 0, ny: 1, nz: 0, place: i + 1, ai: null, net: null, misT: 0, hold: 0 }); this.mass = .55 + V.W * .024 + (d.side ? .25 : 0); this.vmax = 29 + V.S * .15; this.acc = 13 + V.S * .11; this.turn = 1.45 + V.H * .0115; this.grip = 4 + V.H * .055; this.jv = 5.1 + (100 - V.W) * .043; }
  get size() { return this.fx.mini > 0 ? .25 : this.fx.big > 0 ? 1.75 : 1; }
  get r() { return this.V.r * (this.fx.mini > 0 ? .45 : this.fx.big > 0 ? 1.6 : 1) * (this.side ? 1.2 : 1); }
  get spd() { return hyp(this.vx, this.vz); }
  get hurtF() { return 1 - this.hp / 100; }
}

export class Match {
  /* o: { track, mode: 'race' | 'versus', laps, lives, teams, seed, skill, cars: [...] }   me: which player this computer is; link: how to tell the others */
  constructor(o, me = 0, link = null) {
    this.o = o; this.me = me; this.link = link; this.host = me === (o.host || 0); this.race = o.mode === 'race'; this.w = new World(o.track, this.race, o.seed); this.t = -4.2; this.acc = 0; this.shots = []; this.drops = []; this.q = []; this.sid = 0; this.gone = new Set(); this.over = null; this.endAt = 0; this.rnd = rng(o.seed + me * 77 + 5); this.fins = 0; this.zone = this.w.R || 0;
    this.cars = o.cars.map((d, i) => { const c = new Car(i, d); c.lives = o.lives || 3; this.place(c, i); return c; }); for (const c of this.cars) if (this.race) { c.ls = c.s; c.prog = c.s - this.w.len; c.safe = 0; }
  }
  owns(c) { return c.own === this.me; } arms(c) { return c.gun === this.me; }
  place(c, i) { const p = this.w.spawn(i, this.cars ? this.cars.length : this.o.cars.length); Object.assign(c, { x: p.x, y: p.y, z: p.z, px: p.x, py: p.y, pz: p.z, yaw: p.yaw, pyaw: p.yaw, s: p.s, ls: p.s, vx: 0, vy: 0, vz: 0, spin: 0, air: false }); }
  fxq(...a) { this.q.push(a); if (this.q.length > 400) this.q.splice(0, 200); }
  emit(e) { this.apply(e); if (this.link) this.link(e); }

  update(dt) { this.acc = Math.min(this.acc + dt, .2); while (this.acc >= STEP) { this.acc -= STEP; this.step(STEP); } return this.acc / STEP; }
  step(dt) {
    this.t += dt; const go = this.t >= 0; for (const c of this.cars) { c.px = c.x; c.py = c.y; c.pz = c.z; c.pyaw = c.yaw; }
    for (const s of this.shots) { s.px = s.x; s.py = s.y; s.pz = s.z; }
    for (const c of this.cars) {
      if (this.owns(c)) { if (c.bot || c.fin) this.think(c, dt); const g = c.inp; if (go || c.air) this.drive(c, go ? g : IDLE, dt); } else this.ghost(c, dt);
      if (this.arms(c) && go) { if (c.gbot || c.fin) this.shoot(c, dt); this.fire(c, dt); } else if (!this.arms(c)) c.mgCd -= dt;
      for (const k of FXN) if (c.fx[k] > 0) c.fx[k] = Math.max(0, c.fx[k] - dt); c.stun = Math.max(0, c.stun - dt); c.slow = Math.max(0, c.slow - dt);
    }
    if (go && !this.over) { this.bumps(dt); this.hazards(dt); this.picks(); } this.fly(dt); if (this.race) this.ranks(); if (this.host && !this.over && go) this.referee();
    if (!this.race && this.t > 150 && this.w.R) this.zone = Math.max(26, this.w.R - (this.t - 150) * .35);
  }

  /* ----- driving ----- */
  drive(c, g, dt) {
    const w = this.w; if (c.out) return; if (c.dead > 0) { c.dead -= dt; c.vx *= .95; c.vz *= .95; if (c.why === 'fell') { c.vy -= w.g * dt; c.y += c.vy * dt; c.x += c.vx * dt; c.z += c.vz * dt; } if (c.dead <= 0) this.back(c); return; }
    w.probe(c.x, c.z, P); const G = P.h, s0 = P.s; const high = c.y - G; c.surf = c.air ? ROAD : w.surface(c.x, c.z, c.y, this.t, P); const by = P.by;
    let sp = 1, grip = c.grip, dragK = 1; const hf = c.hurtF; sp *= 1 - .32 * hf; const turnMul = 1 - .35 * hf; grip *= 1 - .3 * hf;
    if (!c.air) { if (c.surf === OFF) { sp *= .74; grip *= .8; } if (c.surf === ICE) grip *= .2; if (c.surf === MUD) sp *= .6; if (c.surf === WATER) { sp *= .7; grip *= .6; } if (c.surf === DRIFT) { sp *= .38; if (!c.slow) this.fxq('puff', c.i); c.slow = .2; } if (c.surf === BOOST && c.bst < .8) { c.bst = 1.05; const f = c.spd; c.vx += Math.sin(by) * 6; c.vz += Math.cos(by) * 6; this.fxq('boost', c.i); if (this.link) this.link({ e: 'snd', k: 'boost', v: c.i }); } }
    if (c.fx.mini > 0) sp *= .75; if (c.fx.big > 0) sp *= .5; if (c.fx.anchor > 0) sp *= .25; if (c.fx.speed > 0) sp *= 1.25; if (c.wrapT > 0) { c.wrapT -= dt; sp *= .5; } if (c.bst > 0) { c.bst -= dt; sp *= 1.32; } if (c.pace) sp *= c.pace;
    const top = c.vmax * sp, stun = c.stun > 0; const thr = stun ? 0 : g.thr, brk = stun ? 0 : g.brk, hand = g.hand && !stun; c.steer = lerp(c.steer, stun ? 0 : g.steer, 1 - Math.exp(-12 * dt)); c.hb = hand; c.thr = thr;
    let fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), f = c.vx * fx + c.vz * fz, l = -c.vx * fz + c.vz * fx;
    const rate = c.turn * turnMul * sat(Math.abs(f) / 7) * (1 - .3 * sat(Math.abs(f) / 48)) * (f < -.5 ? -1 : 1) * (hand ? 1.42 : 1) * (c.air ? .45 : 1);
    c.yaw = wrapA(c.yaw - c.steer * rate * dt + c.spin * dt); c.spin *= Math.exp(-(c.air ? 1.5 : 3.2) * dt);
    if (!c.air) {
      fx = Math.sin(c.yaw); fz = Math.cos(c.yaw); f = c.vx * fx + c.vz * fz; l = -c.vx * fz + c.vz * fx;
      if (brk && f > .6) f -= 34 * dt; else if (brk && !thr) f = Math.max(f - 16 * dt, -11 * sp); else if (thr) { if (f < top) f = Math.min(top, f + (c.acc * (1.25 - .85 * sat(f / top)) + (c.bst > 0 ? 26 : 0)) * thr * Math.min(1, sp + .2) * dt); else f = Math.max(top, f - (7 + (f - top) * 1.6) * dt); } else f -= Math.sign(f) * Math.min(Math.abs(f), (4 + Math.abs(f) * .25) * dt);
      if (hand) f -= Math.sign(f) * Math.min(Math.abs(f), 6.5 * dt); const over = Math.abs(l); l *= Math.exp(-grip * (hand ? .24 : stun ? .35 : 1) * dt);
      if (hand && Math.abs(c.steer) > .4 && f > 13) c.dr += dt; else { if (c.dr > .85 && !hand && f > 10) { c.bst = Math.max(c.bst, Math.min(.9, c.dr * .42)); this.fxq('boost', c.i); } c.dr = 0; } c.skid = (over > 4.5 || hand && f > 8) && !c.air ? Math.min(1, over / 9 + .3) : 0;
      c.vx = fx * f - fz * l; c.vz = fz * f + fx * l;
      if (c.surf === WATER && this.w.race && w.waves.length && P.lat > w.tide(this.t)) { const p = w.at(P.s); c.vx += p.tz * 7 * dt; c.vz -= p.tx * 7 * dt; }
      if (g.jump && !c.jl && !stun) { c.vy = Math.max(c.vy, 0) * .4 + c.jv; c.air = true; c.y += .02; this.fxq('jump', c.i); } } else { c.skid = 0; const k = 9 * thr * dt; if (f < top * .9) { c.vx += fx * k; c.vz += fz * k; } }
    c.jl = g.jump;
    /* move, then settle on the ground or take off */
    c.x += c.vx * dt; c.z += c.vz * dt; this.walls(c); w.probe(c.x, c.z, P); const h = P.h; if (c.air) { c.vy -= w.g * dt; c.y += c.vy * dt; if (c.y <= h && h > VOID + 1) { if (c.y < h - 2.2 && c.vy < -2 && w.thin) { } else { const v = -c.vy; c.y = h; c.air = false; c.vy = 0; if (v > 7) this.fxq('land', c.i, v); } } } else { const yb = c.y + (c.vy - w.g * dt) * dt; if (h >= yb - .11 && h > VOID + 1) { const nv = (h - c.y) / dt; c.vy = clamp(lerp(c.vy, nv, .5), -14, 12); if (h - c.y > 1.3) { c.x = c.px; c.z = c.pz; c.vx *= -.3; c.vz *= -.3; } else c.y = h; } else { c.air = true; c.vy = Math.max(c.vy, 0); c.y = yb; } }
    c.gy = h; if (h > VOID + 1) c.lastG = h;
    if (h > VOID + 1) { const e = 1.1, sx = Math.sin(c.yaw), sz = Math.cos(c.yaw), a = w.probe(c.x + sx * e, c.z + sz * e, Q).h, b = w.probe(c.x - sx * e, c.z - sz * e, Q).h, r = w.probe(c.x - sz * e, c.z + sx * e, Q).h, k = w.probe(c.x + sz * e, c.z - sx * e, Q).h; c.pit = Math.min(a, b) < VOID + 1 ? 0 : Math.atan2(a - b, 2 * e); c.rol = Math.min(r, k) < VOID + 1 ? 0 : Math.atan2(r - k, 2 * e); }
    if (c.y < (c.lastG || 0) - 14) return this.fell(c);
    if (this.w.race) { if (P.h > VOID + 1 && !c.air) c.safe = P.s; let d = P.s - c.ls; if (d > w.len / 2) d -= w.len; if (d < -w.len / 2) d += w.len; if (Math.abs(d) < 60) { c.prog += d; c.ls = P.s; } c.s = P.s; c.lat = P.lat; const yawR = w.at(P.s).yaw; c.wrong = Math.cos(c.yaw - yawR) < -.3 && c.spd > 5; const L = Math.floor(c.prog / w.len); if (L > c.lap && !c.fin) { c.lap = L; const lt = this.t - c.lapT; c.lapT = this.t; if (!c.best || lt < c.best) c.best = lt; c.mis = Math.max(c.mis, 2); this.emit(L >= this.o.laps ? { e: 'fin', v: c.i, t: this.t, lt } : { e: 'lap', v: c.i, n: L, lt }); } }
    else { c.s = 0; if (hyp(c.x, c.z) > this.zone + 1 && this.zone < w.R - 1) { c.zn = (c.zn || 0) + dt; if (c.zn > .5) { c.zn = 0; this.hurt(c, 5, 0, 0, 0, -1, 'zone'); } } }
    if (g.reset && c.spd < 14) { g.reset = 0; this.back(c, true); }
  }
  walls(c) {
    const w = this.w; if (w.race) { w.probe(c.x, c.z, Q); if (Q.lat === undefined) return; const lim = w.B - (w.thin ? c.r * .7 : 1); if (Math.abs(Q.lat) > lim && !(w.thin && (w.isOpen(Q.s) || c.y < (c.lastG || 0) - 1))) { const p = w.at(Q.s), sg = Math.sign(Q.lat), rx = -p.tz * sg, rz = p.tx * sg, ov = Math.abs(Q.lat) - lim; if (ov > 14) { this.back(c, true); return; } c.x -= rx * ov; c.z -= rz * ov; const v = c.vx * rx + c.vz * rz; if (v > 0) { c.vx -= rx * v * 1.35; c.vz -= rz * v * 1.35; if (v > 5) { this.fxq('scrape', c.i, v); c.vx *= .94; c.vz *= .94; } } } }
    else { const r = hyp(c.x, c.z), lim = w.R - 1; if (r > lim && !(w.A.open && w.gap(c.x, c.z)) && !(w.thin && c.y < -1)) { const nx = c.x / r, nz = c.z / r; c.x = nx * lim; c.z = nz * lim; const v = c.vx * nx + c.vz * nz; if (v > 0) { c.vx -= nx * v * 1.4; c.vz -= nz * v * 1.4; if (v > 5) this.fxq('scrape', c.i, v); } } }
    for (const o of w.around(c.x, c.z).solid) { const dx = c.x - o.x, dz = c.z - o.z, d = hyp(dx, dz), m = o.r + c.r * .85; if (d < m && c.y < (c.gy > VOID + 1 ? c.gy : 0) + o.h) { const nx = dx / (d || 1), nz = dz / (d || 1); c.x = o.x + nx * m; c.z = o.z + nz * m; const v = -(c.vx * nx + c.vz * nz); if (v > 0) { c.vx += nx * v * 1.5; c.vz += nz * v * 1.5; if (v > 7) { this.fxq('crash', c.i, v); this.hurt(c, (v - 6) * .35, 0, 0, 0, -1, 'rock'); } } } }
  }
  fell(c) { if (c.dead > 0) return; c.dead = 1.3; c.why = 'fell'; this.emit({ e: 'wreck', v: c.i, by: this.t - c.byT < 6 ? c.by : -1, k: 'fell' }); }
  back(c, soft) {
    const w = this.w; if (c.out) return; if (w.race) { let s = c.safe || c.s; for (const h of w.holes) if (s > h[0] - 40 && s < h[1] + 4) s = h[0] - 42; const p = w.at(s, 0); Object.assign(c, { x: p.x, y: p.y + .6, z: p.z, yaw: p.yaw }); } else { let best = null, bd = -1; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .26, r = Math.min(58, this.zone - 8), x = Math.sin(a) * r, z = Math.cos(a) * r, d = Math.min(...this.cars.filter(o => o !== c && !o.out).map(o => hyp(o.x - x, o.z - z)), 99); if (d > bd && !w.solid.some(s => hyp(s.x - x, s.z - z) < s.r + 3)) { bd = d; best = [x, z]; } } const h = w.probe(best[0], best[1], Q).h; Object.assign(c, { x: best[0], y: h + .6, z: best[1], yaw: Math.atan2(-best[0], -best[1]) }); }
    Object.assign(c, { px: c.x, py: c.y, pz: c.z, pyaw: c.yaw, vx: 0, vy: 0, vz: 0, spin: 0, air: true, lastG: c.y, jumped: 1, stun: 0, bst: 0, dead: 0 }); if (soft) { c.dead = 0; c.why = ''; return; }
    if (c.why !== 'fell' || !w.race) { c.hp = w.race ? 75 : 100; c.armor = w.race ? c.armorMax * .5 : c.armorMax; c.mis = Math.max(c.mis, 2); } c.why = ''; c.fx.inv = Math.max(c.fx.inv, 2.5); for (const k of ['mini', 'big', 'anchor']) c.fx[k] = 0; this.fxq('back', c.i);
  }
  /* somebody else's car: keep it going the way it was heading and ease it to where its owner says it is */
  ghost(c, dt) { const n = c.net; if (!n || c.out) return; c.x += c.vx * dt; c.z += c.vz * dt; c.y += c.vy * dt; c.yaw += c.yr * dt; if (!c.air) { const h = this.w.probe(c.x, c.z, Q).h; if (h > VOID + 1) c.y = lerp(c.y, h, .4); } const a = Math.min(.25, Math.max(0, this.t - n.t)), tx = n.x + n.vx * a, tz = n.z + n.vz * a, ty = n.y + (n.air ? n.vy * a - this.w.g * a * a / 2 : 0), k = 1 - Math.exp(-9 * dt), dx = tx - c.x, dz = tz - c.z; if (dx * dx + dz * dz > 170) { c.x = c.px = tx; c.z = c.pz = tz; c.y = c.py = ty; } else { c.x += dx * k; c.z += dz * k; c.y += (ty - c.y) * k; } c.yaw = wrapA(c.yaw + wrapA(n.yaw + n.yr * a - c.yaw) * k); if (n.air) c.vy -= this.w.g * dt; const h = this.w.probe(c.x, c.z, Q); c.gy = h.h; if (this.w.race) { c.s = h.s; c.lat = h.lat; } if (c.y < c.gy && c.gy > VOID + 1) c.y = c.gy; const e = 1.1, sx = Math.sin(c.yaw), sz = Math.cos(c.yaw), q = (x, z) => this.w.probe(x, z, Q).h, A = q(c.x + sx * e, c.z + sz * e), B = q(c.x - sx * e, c.z - sz * e), R = q(c.x - sz * e, c.z + sx * e), L = q(c.x + sz * e, c.z - sx * e); c.pit = Math.min(A, B) < VOID + 1 ? 0 : Math.atan2(A - B, 2.2); c.rol = Math.min(R, L) < VOID + 1 ? 0 : Math.atan2(R - L, 2.2); }

  /* ----- cars against cars ----- */
  bumps() {
    const L = this.cars.map(c => [c.x, c.z, c.vx, c.vz]); for (const c of this.cars) { if (!this.owns(c) || c.dead > 0 || c.out) continue; for (const o of this.cars) { if (o === c || o.dead > 0 || o.out) continue; const a = L[c.i], b = L[o.i], dx = a[0] - b[0], dz = a[1] - b[1], d = hyp(dx, dz) || .01, m = c.r + o.r; if (d > m || Math.abs(c.y - o.y) > 1.5) continue; const nx = dx / d, nz = dz / d, mo = o.mass * (o.fx.mini > 0 ? .3 : o.fx.big > 0 ? 1.6 : 1), mc = c.mass * (c.fx.mini > 0 ? .3 : c.fx.big > 0 ? 1.6 : 1), sh = mo / (mo + mc), pen = (m - d) * sh; c.x += nx * pen; c.z += nz * pen; const v = (b[2] - a[2]) * nx + (b[3] - a[3]) * nz; if (v > 0) { const j = v * 1.45 * sh; c.vx += nx * j; c.vz += nz * j; const into = b[2] * nx + b[3] * nz; if (into > 8 && v > 8 && this.t - (c.ramT || -9) > .5) { c.ramT = this.t; c.spin += (this.rnd() < .5 ? -1 : 1) * Math.min(3, v * .1 * sh); this.hurt(c, (v - 6) * .9 * sh * (o.fx.inv > 0 ? 1.6 : 1), 0, 0, 0, o.i, 'ram'); this.emit({ e: 'ram', v: c.i, by: o.i, p: v }); } else if (v > 4 && this.t - (c.ramT || -9) > .3) { c.ramT = this.t; this.fxq('scrape', c.i, v); } } } }
  }
  hurt(c, dmg, kx, kz, spin, by, k) {
    if (c.dead > 0 || c.out || this.over) return; if (by >= 0) { c.by = by; c.byT = this.t; } const inv = c.fx.inv > 0; if (kx || kz || spin) { const m = 1 / c.mass * (c.fx.mini > 0 ? 1.7 : c.fx.big > 0 ? .7 : 1) * (inv ? .15 : 1); c.vx += kx * m; c.vz += kz * m; c.spin += clamp(spin * m, -9, 9); if (Math.abs(spin * m) > 2) c.stun = Math.max(c.stun, Math.min(1, .35 + .22 * m)); }
    if (inv || c.fin) return; const a = Math.min(c.armor, dmg); c.armor -= a; c.hp = Math.max(0, c.hp - (dmg - a)); c.hitT = this.t; if (c.hp <= 0) { c.dead = 3; c.why = 'wreck'; this.emit({ e: 'wreck', v: c.i, by: this.t - c.byT < 8 ? c.by : -1, k }); }
  }

  /* ----- weapons ----- */
  leader(not) { let b = null; for (const c of this.cars) if (c !== not && !c.fin && (!b || c.prog > b.prog)) b = c; return b; }
  nearest(c, far = 1e9) { let b = null, bd = far; for (const o of this.cars) { if (o === c || o.dead > 0 || o.out || o.fin || (c.team !== undefined && o.team === c.team)) continue; const d = hyp(o.x - c.x, o.z - c.z); if (d < bd) { bd = d; b = o; } } return b; }
  fire(c, dt) {
    const g = c.ginp || c.inp; if (c.dead > 0 || c.out) { c.mgOn = 0; return; } c.aim = clamp(c.aim + (g.aim || 0) * (c.side ? 3 : 2.4) * dt, c.side ? -99 : -2.7, c.side ? 99 : 2.7); if (c.side) c.aim = wrapA(c.aim); c.cd -= dt; c.mgCd -= dt; if (!this.race && c.mis < 2 && (c.misT += dt) > 14) { c.misT = 0; c.mis++; }
    c.mgOn = g.mg ? 1 : 0; if (g.mg && c.mgCd <= 0) { c.mgCd = .1; this.bullet(c); }
    if (g.ms && !c.mL && c.mis > 0 && c.cd <= 0) { c.cd = .35; this.launch(c, 'mis'); } c.mL = g.ms;
    if (g.sp && !c.sL && c.bag.length && c.cd <= 0) { c.cd = .4; const k = c.bag[0].k; if (k === 'laser') this.beam(c); else this.launch(c, k); } c.sL = g.sp;
  }
  muzzle(c) { const a = c.yaw + c.aim, z = Math.max(.6, c.size); return { dx: Math.sin(a), dz: Math.cos(a), x: c.x + Math.sin(a) * 1.7 * z, z: c.z + Math.cos(a) * 1.7 * z, y: c.y + .95 * z }; }
  /* first car along a line; returns [car, distance] */
  along(c, m, far, wid) { let b = null, bd = far; const w = this.w; for (const o of w.solid) { const ex = o.x - m.x, ez = o.z - m.z, t = ex * m.dx + ez * m.dz; if (t > 0 && t < bd && Math.abs(ex * m.dz - ez * m.dx) < o.r * .9) bd = t; } for (const o of this.cars) { if (o === c || o.dead > 0 || o.out) continue; const ex = o.x - m.x, ez = o.z - m.z, t = ex * m.dx + ez * m.dz; if (t < 0 || t > bd) continue; if (Math.abs(ex * m.dz - ez * m.dx) < o.r + wid && Math.abs(o.y - c.y) < 1.4 + t * .12) { bd = t; b = o; } } return [b, bd]; }
  bullet(c) { const m = this.muzzle(c), j = (this.rnd() - .5) * .035, a = c.yaw + c.aim + j; m.dx = Math.sin(a); m.dz = Math.cos(a); const [o, d] = this.along(c, m, 46, .25); this.fxq('mg', c.i, m.x, m.y, m.z, m.dx, m.dz, d, !!o); if (o) this.emit({ e: 'hit', v: o.i, by: c.i, k: 'mg', kx: m.dx * 1.1, kz: m.dz * 1.1, d: 1.1, s: (this.rnd() - .5) * 1.2 }); }
  beam(c) { const m = this.muzzle(c), [o, d] = this.along(c, m, 95, .5); this.emit({ e: 'beam', v: c.i, x: m.x, y: m.y, z: m.z, dx: m.dx, dz: m.dz, d }); if (o) this.emit({ e: 'hit', v: o.i, by: c.i, k: 'laser', kx: m.dx * 7, kz: m.dz * 7, d: 19, s: (this.rnd() < .5 ? -1 : 1) * 4 }); }
  launch(c, k) { const m = this.muzzle(c); let tg = -1; if (k === 'heat') { const o = this.nearest(c); tg = o ? o.i : -1; } if (k === 'blue') { const o = this.leader(c); tg = o ? o.i : -1; } this.emit({ e: 'fire', v: c.i, k, id: this.me + '.' + ++this.sid, x: m.x, y: m.y, z: m.z, dx: m.dx, dz: m.dz, vx: c.vx, vz: c.vz, tg, t: this.t }); }
  add(e, i, dx, dz) { const S = SHOT[e.k === 'spread' ? 'pel' : e.k], c = this.cars[e.v], carry = Math.max(0, e.vx * dx + e.vz * dz), s = { id: e.id + (i === undefined ? '' : ':' + i), k: e.k === 'spread' ? 'pel' : e.k, S, by: e.v, x: e.x, y: e.y, z: e.z, px: e.x, py: e.y, pz: e.z, dx, dz, v: S.v + carry * (e.k === 'bomb' ? 1 : .6), vy: e.k === 'bomb' ? 8.5 : 0, life: S.life, tg: e.tg, off: e.y - this.w.probe(e.x, e.z, Q).h, trail: 0 }; if (e.k === 'bomb') { s.vx = dx * S.v + e.vx * .9; s.vz = dz * S.v + e.vz * .9; } if (s.off > 3 || s.off < 0) s.off = clamp(s.off, .7, 3); this.shots.push(s); const late = clamp(this.t - e.t, 0, .25); for (let a = 0; a < late; a += STEP) this.flyOne(s, STEP); return s; }
  fly(dt) { for (const s of this.shots) if (!s.done) this.flyOne(s, dt); this.shots = this.shots.filter(s => !s.done); this.drops = this.drops.filter(d => this.t < d.until); if (this.gone.size > 200) this.gone.clear(); }
  flyOne(s, dt) {
    const w = this.w; s.life -= dt; if (s.k === 'bomb') { s.vy -= 20 * dt; s.x += s.vx * dt; s.z += s.vz * dt; s.y += s.vy * dt; } else {
      if (s.S.turn && s.tg >= 0) { const o = this.cars[s.tg]; if (!o || o.out || o.dead > 0) { if (s.k === 'heat') s.tg = -1; } else { let ax = o.x - s.x, az = o.z - s.z; const d = hyp(ax, az); s.near = d; if (w.race && d > 24) { w.probe(s.x, s.z, Q); let gap = o.s - Q.s; if (gap > w.len / 2) gap -= w.len; if (gap < -w.len / 2) gap += w.len; const p = w.at(Q.s + (gap < 0 && s.k === 'heat' ? -1 : 1) * (s.k === 'blue' ? 20 : 14)); ax = p.x - s.x; az = p.z - s.z; } const a = Math.atan2(s.dx, s.dz), da = wrapA(Math.atan2(ax, az) - a), na = a + clamp(da, -s.S.turn * dt, s.S.turn * dt); s.dx = Math.sin(na); s.dz = Math.cos(na); if (s.k === 'heat' && w.race && d > 24) s.off = lerp(s.off, .95, .05); if (s.k === 'blue') s.off = lerp(s.off, d > 26 ? 3.4 : .9, .08); } }
      s.x += s.dx * s.v * dt; s.z += s.dz * s.v * dt; }
    w.probe(s.x, s.z, Q); const h = Q.h, out = w.race ? Math.abs(Q.lat) > w.B + (w.thin ? 3 : 1.5) : Q.lat > w.R + 2; if (s.k !== 'bomb') { if (h > VOID + 1) s.y = lerp(s.y, h + s.off, 1 - Math.exp(-14 * dt)); if (out && s.k !== 'blue' && !w.thin) return this.end(s); if (s.k !== 'blue') for (const o of w.around(s.x, s.z).solid) if (hyp(o.x - s.x, o.z - s.z) < o.r) return this.end(s); } else if (h > VOID + 1 && s.y <= h + .3 && s.vy < 0) { s.y = h + .3; return this.end(s); } else if (s.y < -60) return this.end(s, 1);
    if (s.life <= 0) return this.end(s, s.k !== 'bomb' && s.k !== 'mis' && s.k !== 'heat' && s.k !== 'blue');
    if (s.S.life - s.life > .05) for (const c of this.cars) { if (!this.owns(c) || c.i === s.by || c.dead > 0 || c.out || (s.k === 'blue' && c.i !== s.tg)) continue; const R = s.S.r + c.r; if (hyp(c.x - s.x, c.z - s.z) < R && s.y - c.y < 1.9 * Math.max(.7, c.size) && s.y - c.y > -.35 - (c.air ? 0 : 1)) { this.emit({ e: 'boom', id: s.id, k: s.k, v: c.i, by: s.by, x: s.x, y: s.y, z: s.z, dx: s.dx || 0, dz: s.dz || 0 }); return; } }
  }
  end(s, quiet) { s.done = 1; if (quiet || !s.S.area) { this.fxq('fizz', s.k, s.x, s.y, s.z); return; } this.blast({ k: s.k, by: s.by, x: s.x, y: s.y, z: s.z, v: -1 }); }
  blast(e) { const S = SHOT[e.k]; this.fxq('boom', e.k, e.x, e.y, e.z); for (const c of this.cars) { if (!this.owns(c) || c.dead > 0 || c.out) continue; const dx = c.x - e.x, dz = c.z - e.z, d = hyp(dx, dz), hit = c.i === e.v; if (!hit && (d > S.area + c.r || Math.abs(c.y - e.y) > 3 + (e.k === 'bomb' ? 1.5 : 0) - (c.air ? 1.6 : 0) || (c.i === e.by && e.k !== 'bomb'))) continue; const f = hit ? 1 : .75 * (1 - d / (S.area + c.r)) + .15, nx = hit && e.dx ? e.dx : dx / (d || 1), nz = hit && e.dx ? e.dz : dz / (d || 1); if (!c.air) { c.vy = 3.2 * f / c.mass; if (c.vy > 1) { c.air = true; c.y += .03; } } this.hurt(c, S.dmg * f, nx * S.kick * f, nz * S.kick * f, (this.rnd() < .5 ? -1 : 1) * 7 * f, e.by, e.k); } }

  /* ----- hazards, creatures, pick ups ----- */
  hazards(dt) {
    const w = this.w, t = this.t; for (const c of this.cars) {
      if (!this.owns(c) || c.dead > 0 || c.out) continue; const low = c.y - (c.gy > VOID + 1 ? c.gy : c.y);
      for (const o of w.around(c.x, c.z).low) { const dx = c.x - o.x, dz = c.z - o.z, f = dx * Math.sin(o.yaw) + dz * Math.cos(o.yaw), l = Math.abs(-dx * Math.cos(o.yaw) + dz * Math.sin(o.yaw)); if (l < o.w + .3 && Math.abs(f) < .8 + c.r * .5 && low < o.h && t - (c.lowT || -9) > 1.2) { c.lowT = t; c.vx *= .35; c.vz *= .35; c.vy = 4.5; c.air = true; c.y += .05; this.hurt(c, 5, 0, 0, (this.rnd() - .5) * 5, -1, 'log'); this.fxq('crash', c.i, 12); } }
      if (c.fx.inv <= 0) for (const m of w.move) { w.mover(m, t, M); if (!M.on) continue; const dx = c.x - M.x, dz = c.z - M.z; if (dx * dx + dz * dz > 400) continue; const up = c.y - M.y; if (m.ty === 'gate') { const f = dx * Math.sin(m.yaw) + dz * Math.cos(m.yaw); if (Math.abs(f) < 1 && low < M.h && t - (c.gateT || -9) > 1.5) { c.gateT = t; c.vx *= .45; c.vz *= .45; this.hurt(c, 8, 0, 0, 5, -1, 'beam'); this.fxq('zap', c.i); } continue; } if (m.ty === 'geyser') { if (hyp(dx, dz) < m.r + .5 && low < 1.5) { c.air = true; c.y += .05; c.vy = 9; if (t - (c.gyT || -9) > 1.5) { c.gyT = t; this.hurt(c, 4, 0, 0, (this.rnd() - .5) * 6, -1, 'geyser'); this.fxq('steam', c.i); } } continue; }
        const d = hyp(dx, dz); if (d < m.r + c.r * .8 && up < M.h && up > -M.h && t - (c.mvT || -9) > 1) { c.mvT = t; const nx = dx / (d || 1), nz = dz / (d || 1), P2 = { crab: 4, pigeons: 2, ball: 6, boar: 9, log: 12, snowball: 13, asteroid: 13, devil: 8, camel: 8, taxi: 13, drone: 9 }[m.k] || 8; if (m.k === 'pigeons') { c.vx *= .75; c.vz *= .75; this.fxq('feathers', c.i); continue; } c.vx = c.vx * .5; c.vz = c.vz * .5; if (m.k === 'devil') { c.vy = 6; c.air = true; c.y += .05; } this.hurt(c, m.k === 'crab' ? 2 : m.k === 'ball' ? 0 : 7, nx * P2, nz * P2, (this.rnd() < .5 ? -1 : 1) * (m.k === 'devil' ? 9 : 5), -1, m.k); this.fxq('bonk', c.i, m.k); } }
      for (const d of this.drops) { if (t < d.at || d.hit?.has(c.i)) continue; const r = hyp(c.x - d.x, c.z - d.z), stay = d.w === 'banana' || d.w === 'fish' || d.w === 'slime'; if (r > (stay ? 1.3 : 3.4) + c.r * .7 || low > (stay ? .8 : 1.6)) continue; (d.hit ||= new Set()).add(c.i); if (c.fx.inv > 0) continue; this.emit({ e: 'splat', v: c.i, w: d.w, id: d.id }); if (stay && d.w !== 'slime') d.until = 0; if (d.w === 'banana' || d.w === 'fish') { c.vx *= .6; c.vz *= .6; this.hurt(c, 1, 0, 0, 8, -1, d.w); } if (d.w === 'slime' || d.w === 'wrap') c.wrapT = 2; if (d.w === 'snow') { const n = r || 1; c.vx *= .6; c.vz *= .6; this.hurt(c, 4, (c.x - d.x) / n * 7, (c.z - d.z) / n * 7, 5, -1, 'snow'); } if (d.w === 'fire') { this.hurt(c, 7, (c.x - d.x) / (r || 1) * 6, (c.z - d.z) / (r || 1) * 6, 4, -1, 'fire'); } if (d.w === 'zap') { c.vx *= .5; c.vz *= .5; this.hurt(c, 5, 0, 0, 7, -1, 'zap'); } if (d.w === 'worm') { c.vy = 7.5; c.air = true; c.y += .05; this.hurt(c, 8, (c.x - d.x) / (r || 1) * 5, (c.z - d.z) / (r || 1) * 5, 6, -1, 'worm'); } }
    }
    if (this.host) this.w.beasts.forEach((b, i) => { b.cd -= dt; if (b.cd > 0) return; const L = this.cars.filter(c => c.dead <= 0 && !c.out && !c.fin && c.spd > 6 && hyp(c.x - b.x, c.z - b.z) < b.range); if (!L.length) return; const c = L[this.rnd.i(L.length)], fl = b.w === 'worm' ? 1.15 : .95; b.cd = 5.5 + this.rnd() * 4; let x = c.x + c.vx * fl + (this.rnd() - .5) * 8, z = c.z + c.vz * fl + (this.rnd() - .5) * 8; const h = w.probe(x, z, Q).h; if (h < VOID + 1 || (w.race && Math.abs(Q.lat) > w.hw + 1)) return; this.emit({ e: 'beast', i, id: ++this.sid, x, y: h, z, t: this.t, fl }); });
  }
  picks() { const w = this.w; for (const c of this.cars) { if (!this.owns(c) || c.dead > 0 || c.out || c.fin) continue; for (const it of w.around(c.x, c.z).items) { if (it.off > this.t || hyp(it.x - c.x, it.z - c.z) > 1.5 + c.r || Math.abs(c.y - it.y) > 3 || (!it.pw && c.bag.length >= 2)) continue; if (this.host) this.emit({ e: 'took', i: it.i, v: c.i }); else if (!(it.ask > this.t)) { it.ask = this.t + .6; this.link({ e: 'take', i: it.i, v: c.i }); } } } }

  /* ----- rules ----- */
  ranks() { const L = [...this.cars].sort((a, b) => (a.fin && b.fin ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.prog - a.prog)); L.forEach((c, i) => c.place = i + 1); this.order = L; }
  referee() {
    if (this.race) { const left = this.cars.filter(c => !c.fin), hum = left.filter(c => !c.bot); if (!this.endAt && this.cars.some(c => c.fin)) this.endAt = this.t + 45; if (!left.length || (this.endAt && this.t > this.endAt) || (!hum.length && this.cars.some(c => !c.bot && c.fin) && this.t > Math.max(...this.cars.map(c => c.bot ? 0 : c.fin)) + 3.5)) this.emit({ e: 'over', l: this.table() }); }
    else { const up = this.cars.filter(c => !c.out); if (up.length <= 1 && this.cars.length > 1) { this.dn = (this.dn || 0) + STEP; if (this.dn > 1.5) this.emit({ e: 'over', l: this.table() }); } }
  }
  table() { if (this.race) { this.ranks(); return this.order.map(c => ({ v: c.i, t: c.fin || 0, best: c.best, kills: c.kills, wrecks: c.wrecks })); } return [...this.cars].sort((a, b) => (a.out ? a.outT : 1e9) < (b.out ? b.outT : 1e9) ? 1 : (a.out ? a.outT : 1e9) > (b.out ? b.outT : 1e9) ? -1 : b.kills - a.kills).map(c => ({ v: c.i, kills: c.kills, lives: c.lives, wrecks: c.wrecks })); }
  apply(e) {
    const c = this.cars[e.v]; switch (e.e) {
      case 'fire': { if (this.over || !c) return; if (e.k === 'mis') c.mis = Math.max(0, c.mis - 1); else this.spend(c); if (e.k === 'spread') for (let i = -3; i <= 3; i++) { const a = Math.atan2(e.dx, e.dz) + i * .1; this.add(e, i, Math.sin(a), Math.cos(a)); } else this.add(e, undefined, e.dx, e.dz); this.fxq('fire', e.v, e.k, e.x, e.y, e.z, e.tg); break; }
      case 'beam': this.spend(c); this.fxq('beam', e.v, e.x, e.y, e.z, e.dx, e.dz, e.d); break;
      case 'hit': if (this.owns(c)) this.hurt(c, e.d, e.kx, e.kz, e.s, e.by, e.k); this.fxq('hit', e.v, e.k, e.by); break;
      case 'boom': { const s = this.shots.find(s => s.id === e.id); if (s) s.done = 1; if (this.gone.has(e.id)) return; this.gone.add(e.id); if (e.k === 'pel') { if (this.owns(c)) this.hurt(c, SHOT.pel.dmg, e.dx * SHOT.pel.kick, e.dz * SHOT.pel.kick, (this.rnd() - .5) * 2, e.by, 'spread'); this.fxq('hit', e.v, 'spread', e.by); } else if (e.k === 'mini' || e.k === 'big' || e.k === 'anchor') { if (this.owns(c) && c.fx.inv <= 0 && c.dead <= 0) { c.by = e.by; c.byT = this.t; c.fx[e.k] = e.k === 'anchor' ? 5 : 15; if (e.k === 'mini') c.fx.big = 0; if (e.k === 'big') c.fx.mini = 0; } this.fxq('curse', e.v, e.k, e.by); } else { this.blast(e); this.fxq('hit', e.v, e.k, e.by); } break; }
      case 'take': if (this.host && this.w.items[e.i] && this.w.items[e.i].off <= this.t && c && c.dead <= 0) this.emit({ e: 'took', i: e.i, v: e.v }); break;
      case 'took': { const it = this.w.items[e.i], k = this.w.kind(it); it.n++; it.off = this.t + (this.race ? 5 : 9); if (it.pw) { if (k === 'speed') c.fx.speed = 15; if (k === 'inv') c.fx.inv = 15; if (k === 'armor') { c.armorMax += c.V.A * .05; c.armor = Math.min(c.armorMax, c.armor + c.V.A * .05); } } else if (c.bag.length < 2) c.bag.push({ k, n: ARMS[k].n }); this.fxq('took', e.v, k, it.pw, it.x, it.y, it.z); break; }
      case 'wreck': { c.wrecks++; c.bag = []; if (!this.owns(c)) { c.dead = e.k === 'fell' ? 1.3 : 3; } const k = this.cars[e.by]; if (k && k !== c) k.kills++; if (!this.race) { c.lives--; if (c.lives <= 0) { c.out = true; c.outT = this.t; } } this.fxq('wreck', e.v, e.by, e.k); break; }
      case 'lap': this.fxq('lap', e.v, e.n, e.lt); if (!this.owns(c)) { c.lap = e.n; if (!c.best || e.lt < c.best) c.best = e.lt; c.mis = Math.max(2, c.mis); } break;
      case 'fin': c.fin = e.t; c.lap = this.o.laps; if (!c.best || e.lt < c.best) c.best = e.lt; this.fins++; c.finP = this.fins; this.fxq('fin', e.v, this.fins); break;
      case 'beast': { const b = this.w.beasts[e.i], stay = b.w === 'banana' || b.w === 'fish' || b.w === 'slime'; b.at = e.t; b.tx = e.x; b.tz = e.z; this.drops.push({ id: e.id, w: b.w, b, x: e.x, y: e.y, z: e.z, t0: e.t, at: e.t + e.fl, until: e.t + e.fl + (stay ? 8 : .5) }); this.fxq('beast', e.i, b.k); break; }
      case 'splat': { const d = this.drops.find(d => d.id === e.id); if (d && (d.w === 'banana' || d.w === 'fish')) d.until = 0; this.fxq('splat', e.v, e.w); break; }
      case 'ram': this.fxq('ram', e.v, e.by, e.p); break; case 'snd': if (e.k === 'boost') this.fxq('boost', e.v); break;
      case 'own': c.own = e.o; c.gun = e.g; c.bot = e.b; c.gbot = e.gb; c.net = null; if (e.n) this.fxq('note', e.n); break;
      case 'over': if (!this.over) { this.over = e.l; this.fxq('over'); } break;
    }
  }
  spend(c) { const b = c.bag[0]; if (b && --b.n <= 0) c.bag.shift(); }

  /* ----- what travels between computers, many times a second ----- */
  pack() { const r = v => Math.round(v * 100) / 100, L = [], A = []; for (const c of this.cars) { if (this.owns(c)) L.push([c.i, r(c.x), r(c.y), r(c.z), r(c.vx), r(c.vy), r(c.vz), r(c.yaw * 10) / 10, r(-c.steer * c.turn + c.spin), (c.air ? 1 : 0) | (c.hb ? 2 : 0) | (c.thr ? 4 : 0), r(c.steer), r(c.armor), r(c.armorMax), r(c.hp), FXN.map(k => r(c.fx[k])), r(c.prog), r(Math.max(0, c.dead)), r(c.skid || 0)]); if (this.arms(c)) A.push([c.i, r(c.aim), c.mgOn]); } return { t: r(this.t), L, A }; }
  unpack(m, from) { if (Math.abs(m.t) > 1e6 || !Array.isArray(m.L)) return; for (const a of m.L) { const c = this.cars[a[0]]; if (!c || this.owns(c) || (from !== undefined && c.own !== from)) continue; const n = { t: m.t, x: a[1], y: a[2], z: a[3], vx: a[4], vy: a[5], vz: a[6], yaw: a[7], yr: a[8], air: a[9] & 1 }; if (c.net && m.t < c.net.t) continue; c.net = n; c.vx = n.vx; c.vy = n.vy; c.vz = n.vz; c.yr = n.yr; c.air = !!n.air; c.hb = a[9] & 2; c.thr = a[9] & 4 ? 1 : 0; c.steer = a[10]; c.armor = a[11]; c.armorMax = a[12]; c.hp = a[13]; FXN.forEach((k, i) => c.fx[k] = a[14][i]); if (!c.fin) c.prog = a[15]; c.dead = a[16]; c.skid = a[17]; } for (const a of m.A || []) { const c = this.cars[a[0]]; if (c && !this.arms(c) && (from === undefined || c.gun === from)) { c.aimN = a[1]; c.aim = wrapA(c.aim + wrapA(a[1] - c.aim) * .6); c.mgOn = a[2]; } } }
  /* everything a late or reconnecting computer cannot work out for itself is in the events, so nobody joins in the middle of a match */
  /* the host left and this computer takes over: the referee, the monsters, and every car the host was running */
  promote(old, name) { this.host = true; this.sid += 1e5; const f = this.cars.filter(c => c.fin).map(c => c.fin); if (this.race && f.length && !this.endAt) this.endAt = Math.max(this.t + 5, Math.min(...f) + 45); this.drop(old, name); }
  /* somebody whose connection broke is back: hand over the car again */
  give(slot, name) { if (!this.host) return; for (const c of this.cars) { const o = c.d.own === slot && !c.d.bot, g = c.d.gun === slot && !c.d.gbot; if ((o && c.own !== slot) || (g && c.gun !== slot)) this.emit({ e: 'own', v: c.i, o: o ? slot : c.own, g: g ? slot : c.gun, b: o ? false : c.bot, gb: g ? false : c.gbot, n: name }); } }
  /* the score so far, to put two computers back in agreement after a break in the connection */
  sync() { return { c: this.cars.map(c => [c.own, c.gun, c.bot ? 1 : 0, c.gbot ? 1 : 0, c.lives, c.kills, c.wrecks, c.fin, c.lap, c.best, c.out ? c.outT : 0]), i: this.w.items.map(i => [i.n, Math.max(0, Math.round((i.off || 0) * 100) / 100)]), over: this.over }; }
  merge(y, boss) {
    if (!y || !Array.isArray(y.c) || y.c.length !== this.cars.length || !y.c.every(a => Array.isArray(a) && a.length === 11 && a.every(isFinite))) return;
    y.c.forEach((a, i) => { const c = this.cars[i]; if (boss && (c.own !== a[0] || c.gun !== a[1])) { c.own = a[0]; c.gun = a[1]; c.net = null; } if (boss) { c.bot = !!a[2]; c.gbot = !!a[3]; } c.lives = Math.min(c.lives, a[4]); c.kills = Math.max(c.kills, a[5]); c.wrecks = Math.max(c.wrecks, a[6]); if (a[7] && !c.fin) { c.fin = a[7]; c.finP = ++this.fins; } c.lap = Math.max(c.lap, a[8]); if (a[9] && (!c.best || a[9] < c.best)) c.best = a[9]; if (a[10] && !c.out) { c.out = true; c.outT = a[10]; } });
    if (Array.isArray(y.i)) y.i.forEach((a, i) => { const t = this.w.items[i]; if (t && a[0] >= t.n) { t.n = a[0]; t.off = a[1]; } }); if (boss && y.over && !this.over) this.apply({ e: 'over', l: y.over });
  }
  drop(slot, name) { if (!this.host) return; for (const c of this.cars) if (c.own === slot || c.gun === slot) this.emit({ e: 'own', v: c.i, o: c.own === slot ? this.me : c.own, g: c.gun === slot ? this.me : c.gun, b: c.own === slot ? true : c.bot, gb: c.gun === slot ? true : c.gbot, n: name }); }

  /* ----- computer players ----- */
  think(c, dt) {
    const A = c.ai ||= { lat: (this.rnd() - .5) * 7, next: 0, want: 0, jt: 0 }, w = this.w, g = c.inp, sk = c.fin ? 1 : this.o.skill ?? 1; Object.assign(g, { thr: 1, brk: 0, hand: 0, jump: 0, steer: 0 }); c.pace = [.84, .92, .985][sk]; let tx, tz; const t = this.t;
    if (w.race) {
      const hum = this.cars.filter(o => !o.bot && !o.fin); if (hum.length) { const gap = c.prog - Math.max(...hum.map(o => o.prog)); c.pace *= clamp(1 - gap * .0011, .9, 1.07); } if (t > A.next) { A.next = t + 1.5 + this.rnd() * 2; A.want = (this.rnd() - .5) * 9; } const N = w.N, look = 8 + c.spd * .42; let lat = A.want, k = w.K[Math.floor((c.s + look) / w.ds) % N]; lat = clamp(lat - k * 90, -w.hw + 2, w.hw - 2);
      for (const it of w.items) { if (it.off > t) continue; const dx = it.x - c.x, dz = it.z - c.z, d = hyp(dx, dz); if (d < 34 && d > 4 && dx * Math.sin(c.yaw) + dz * Math.cos(c.yaw) > d * .85 && (it.pw || c.bag.length < 2)) { const q = w.probe(it.x, it.z, Q); if (Math.abs(q.lat - c.lat) < 5) { lat = q.lat; break; } } }
      const dodge = (x, z, r, hop) => { const q = w.probe(x, z, Q); let d = q.s - c.s; if (d < -w.len / 2) d += w.len; if (d > 1 && d < 26) { const e = q.lat - lat, m = r + c.r + .8; if (Math.abs(e) < m) lat = clamp(q.lat - (e >= 0 ? 1 : -1) * m, -w.hw + 1.2, w.hw - 1.2); if (hop && d < c.spd * .3 && Math.abs(q.lat - c.lat) < r + c.r && this.rnd() < .1 + sk * .12) g.jump = 1; } };
      for (const o of w.solid) if (Math.abs(o.x - c.x) < 28 && Math.abs(o.z - c.z) < 28) dodge(o.x, o.z, o.r); for (const o of w.low) if (Math.abs(o.x - c.x) < 28 && Math.abs(o.z - c.z) < 28) dodge(o.x, o.z, o.w, 1); for (const o of this.drops) if (Math.abs(o.x - c.x) < 28 && Math.abs(o.z - c.z) < 28) dodge(o.x, o.z, 1.6, o.w === 'banana'); for (const o of w.patch) if ((o.k === MUD || o.k === DRIFT) && Math.abs(o.x - c.x) < 28 && Math.abs(o.z - c.z) < 28) dodge(o.x, o.z, o.r * .7); for (const m of w.move) { w.mover(m, t + .4, M); if (M.on && Math.abs(M.x - c.x) < 28 && Math.abs(M.z - c.z) < 28) m.ty === 'gate' ? dodge(M.x, M.z, 0, 1) : dodge(M.x, M.z, m.r || 2, M.h < 1.4); if (m.ty === 'gate' && M.on && hyp(M.x - c.x, M.z - c.z) < c.spd * .3 && this.rnd() < .1 + sk * .12) g.jump = 1; }
      if (w.isOpen(c.s + look) || w.isOpen(c.s)) lat = clamp(lat, -4, 4); const p = w.at(c.s + look, lat); tx = p.x; tz = p.z;
    } else {
      const e = this.nearest(c); let best = null, bs = 1e9; if (c.bag.length < 1 || c.hp + c.armor < 60) for (const it of w.items) { if (it.off > t) continue; const d = hyp(it.x - c.x, it.z - c.z); if (d < bs && hyp(it.x, it.z) < this.zone - 3) { bs = d; best = it; } } const aim = best && (!e || bs < 45) ? best : e || { x: 0, z: 0 }; tx = aim.x; tz = aim.z; if (aim === e) { const d = hyp(e.x - c.x, e.z - c.z); if (d < 14 && c.mass < e.mass * 1.1) { const s = c.i % 2 ? 1 : -1; tx += (e.z - c.z) / d * 14 * s; tz -= (e.x - c.x) / d * 14 * s; } }
      const R = this.zone - 5, r = hyp(tx, tz); if (r > R) { tx *= R / r; tz *= R / r; } if (hyp(c.x, c.z) > this.zone - 6) { tx = 0; tz = 0; } const dx = tx - c.x, dz = tz - c.z, d = hyp(dx, dz) || 1, ux = dx / d, uz = dz / d; const obs = w.A.pit ? [...w.solid, { x: 0, z: 0, r: w.A.pit + 2 }] : w.solid; let side = 0, bd = 1e9; for (const o of obs) { const ex = o.x - c.x, ez = o.z - c.z, f = ex * ux + ez * uz; if (f < 0 || f > Math.min(24, d) || f > bd) continue; const s = ex * uz - ez * ux; if (Math.abs(s) < o.r + c.r + 1) { bd = f; side = s >= 0 ? -1 : 1; } } if (side) { tx = c.x + ux * 10 + uz * side * 12; tz = c.z + uz * 10 - ux * side * 12; } const sp = c.spd; if (w.A.open && hyp(c.x + c.vx * .9, c.z + c.vz * .9) > w.R - 4 && sp > 10) { g.brk = 1; g.thr = 0; }
    }
    const da = wrapA(Math.atan2(tx - c.x, tz - c.z) - c.yaw); g.steer = clamp(-da * 2.4, -1, 1); if (Math.abs(da) > .75 && c.spd > 16) { g.hand = Math.abs(da) > 1.1 ? 1 : 0; if (Math.abs(da) > 1) { g.thr = .3; } }
    for (const s of this.shots) if (s.by !== c.i && !s.seen?.has(c.i) && s.k !== 'pel') { const dx = c.x - s.x, dz = c.z - s.z, d = hyp(dx, dz); if (d < 11 && (s.dx || 0) * dx + (s.dz || 0) * dz > d * .9) { (s.seen ||= new Set()).add(c.i); if (this.rnd() < [.1, .28, .5][sk]) g.jump = 1; } }
    if (c.spd < 1.5 && t > 1) c.stuck += dt; else c.stuck = Math.max(0, c.stuck - dt * 2); if (c.stuck > 1.1) { c.rev = .9; c.stuck = 0; c.tries = (c.tries || 0) + 1; if (c.tries > 3) { c.tries = 0; g.reset = 1; } } if (c.spd > 12) c.tries = 0; if (c.rev > 0) { c.rev -= dt; g.thr = 0; g.brk = 1; g.steer = -g.steer; }
  }
  shoot(c, dt) {
    const g = c.gbot && c.side ? (c.ginp ||= { ...IDLE }) : c.inp, sk = this.o.skill ?? 1, G = c.gai ||= { next: 1 + this.rnd() * 3, err: 0 }; g.mg = g.ms = g.sp = 0; g.aim = 0; if (c.fin || this.over) return; const o = this.nearest(c, 60); if (!o) { g.aim = clamp(-c.aim * 3, -1, 1); if (c.bag[0] && (c.bag[0].k === 'blue') && this.t > G.next) { g.sp = 1; G.next = this.t + 2; } return; } const d = hyp(o.x - c.x, o.z - c.z), lead = d / 62, tx = o.x + (o.vx - c.vx * .3) * lead, tz = o.z + (o.vz - c.vz * .3) * lead; if (this.t > G.eT || !G.eT) { G.eT = this.t + .7; G.err = (this.rnd() - .5) * [.3, .16, .07][sk]; } const want = clamp(wrapA(Math.atan2(tx - c.x, tz - c.z) - c.yaw + G.err), c.side ? -4 : -2.6, c.side ? 4 : 2.6), e = wrapA(want - c.aim); g.aim = clamp(e * 6, -1, 1); const on = Math.abs(e) < .07 + 1.2 / d; if (on && d < 38) g.mg = this.t % 2.4 < [.5, 1, 1.6][sk] ? 1 : 0; if (on && this.t > G.next) { const k = c.bag[0]?.k; if (k && d < (k === 'bomb' ? 34 : 50) && (k !== 'bomb' || d > 12) && !(k === 'blue' && c.place === 1)) { g.sp = 1; } else if (c.mis > 0 && d < 45) g.ms = 1; G.next = this.t + [4.5, 3, 1.9][sk] * (.6 + this.rnd()); }
  }
}
