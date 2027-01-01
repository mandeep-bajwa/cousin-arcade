/* Lists of simple shapes for Godot: ball, cylinder, box, half ball, cone, ring. Middles, sizes and colours go straight to native memory. */
(() => {
  let N = 0; class Batch { constructor(cap, live) { this.id = N++; this.cap = cap; bnew(this.id, cap, live ? 1 : 0); } get n() { return bcount(this.id); } }
  globalThis.Shapes = class {
    constructor(cap, live, few = cap) { const b = c => new Batch(c, live); this.first = N; this.S = b(cap); this.C = b(cap); this.B = b(cap); this.H = b(few); this.K = b(few); this.R = b(Math.min(400, few)); this.all = [this.S, this.C, this.B, this.H, this.K, this.R]; this.clear(); }
    clear() { for (const b of this.all) bbegin(b.id); this.flash = 0; this.glow = 1; this.mt = 0; this.f = null; }
    set f(m) { bframe(m); }
    /* where the next shapes stand: place, turn, size */
    at(x, y, z, yaw = 0, k = 1, pitch = 0, roll = 0, mx = 1) { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch), e = Math.cos(roll), f = Math.sin(roll), X = k * mx; bframe([(a * e + b * d * f) * X, c * f * X, (-b * e + a * d * f) * X, 0, (-a * f + b * d * e) * k, c * e * k, (b * f + a * d * e) * k, 0, b * c * k, -d * k, a * c * k, 0, x, y, z, 1]); }
    ell(b, x, y, z, sx, sy, sz, yaw, col) { bell(b.id, this.flash, this.glow, this.mt, x, y, z, sx, sy, sz, yaw, col); }
    ball(x, y, z, r, col, ry = r, rz = r) { this.ell(this.S, x, y, z, r, ry, rz, 0, col); }
    box(x, y, z, sx, sy, sz, col, yaw = 0) { this.ell(this.B, x, y, z, sx, sy, sz, yaw, col); }
    dome(x, y, z, r, h, col, rz = r) { this.ell(this.H, x, y, z, r, h, rz, 0, col); }
    cone(x, y, z, r, h, col, rz = r) { this.ell(this.K, x, y + h / 2, z, r, h, rz, 0, col); }
    post(x, y, z, r, h, col) { this.ell(this.C, x, y + h / 2, z, r, h, r, 0, col); }
    ring(x, y, z, r, col) { this.ell(this.R, x, y, z, r, 1, r, 0, col); }
    rod(ax, ay, az, bx, by, bz, r, col, b = this.C, r2 = r) { bcyl(b.id, this.flash, this.glow, this.mt, ax, ay, az, bx, by, bz, r, r2, col); }
    bar(ax, ay, az, bx, by, bz, w, col, t = w) { bcyl(this.B.id, this.flash, this.glow, this.mt, ax, ay, az, bx, by, bz, w, t, col); }
    /* a real model from core/models.gd: which one, where, which way it looks, its colour, camouflage, size, how far it leans */
    toy(b, i, x, y, z, yaw, col, camo = 0, s = 1, p = 0) { const S = Math.sin(yaw) * s, C = Math.cos(yaw) * s, q = Math.sin(p), c = Math.cos(p); bput(b.id, this.flash, this.glow, i + camo * 64, C, 0, -S, S * q, c * s, C * q, S * c, -q * s, C * c, x, y, z, col); }
    spike(ax, ay, az, bx, by, bz, r, col) { bcyl(this.K.id, this.flash, this.glow, this.mt, ax, ay, az, bx, by, bz, r, r, col); }
    /* a circle standing up, facing the camera */
    hoop(x, y, z, r, w, col, n = 20, a0 = 0, a1 = 6.2832) { let px, py; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; if (i) this.rod(px, py, z, X, Y, z, w, col); px = X; py = Y; } }
  };
})();
