/* ---------- drawing: every shape goes into a list that Godot draws from ---------- */
let batN = 0, statV = 0;
class Batch { constructor(cap, live, mt) { this.id = batN++; this.cap = cap; this.A = mt; this.live = live; this.mesh = { visible: true }; bnew(this.id, cap, live ? 1 : 0); } get n() { return bcount(this.id); } swap() { bbegin(this.id); } mix() { } end() { } }
class DrawSet {
  constructor(scene, cap, live) { this.live = live; this.S = new Batch(cap, live, 1); this.C = new Batch(cap, live, 1); this.B = new Batch(cap, live, 1); this.H = new Batch(600, live, 1); this.K = new Batch(live ? 1500 : cap, live, 1); this.R = new Batch(400, live, 0); this.X = live ? new Batch(500, live, 0) : null; this.all = [this.S, this.C, this.B, this.H, this.K, this.R]; if (live) this.all.push(this.X); this._f = null; this.flash = 0; this.glow = 1; this.mt = 0; }
  set f(m) { this._f = m; bframe(m ? m.elements : null); } get f() { return this._f; }
  begin() { this.mt = 0; for (const b of this.all) b.swap(); this.f = null; this.flash = 0; this.glow = 1; } mix() { } end() { if (!this.live) statV++; }
  put(b, ax, ay, az, bx, by, bz, cx, cy, cz, x, y, z, col) { bput(b.id, this.flash, this.glow, b.A && this.mt ? Art.what(col) : 0, ax, ay, az, bx, by, bz, cx, cy, cz, x, y, z, col); }
  /* a real model: which one, where, which way it looks, its colour, how far it leans forward, how tall */
  toy(i, x, y, z, yaw, col, p = 0, h = 1) { const b = this.X; if (!b) return; const S = Math.sin(yaw), C = Math.cos(yaw), q = Math.sin(p), c = Math.cos(p); bput(b.id, this.flash, this.glow, i, C, 0, -S, S * q * h, c * h, C * q * h, S * c, -q, C * c, x, y, z, col); }
