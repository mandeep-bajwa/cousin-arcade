/* The loose way of sliding: a tap on the handbrake while turning throws the tail out, and the throttle keeps it there. Steer into the turn for more angle and a tighter line, out of it for less; steering all the way out, braking or lifting ends it.
   The rule that the wheels follow the slide and the player only adds to it is from Tire Money, copyright (c) 2026 Oversight Supply, MIT licence. */
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), sat = v => v < 0 ? 0 : v > 1 ? 1 : v;
export function slide9(c, top, thr, brk, hand, stun, dt, grip) {
  const s = Math.hypot(c.vx, c.vz), h = Math.atan2(c.vx, c.vz); let q = c.sl9;
  if (!q) { if (!hand || c.air || stun || Math.abs(c.steer) < .3 || s < 12 || Math.abs(wrap(c.yaw - h)) > 1.2) return false; q = c.sl9 = { d: -Math.sign(c.steer), t: 0, a: wrap(c.yaw - h) * -Math.sign(c.steer) }; }
  const into = -c.steer * q.d, k = sat((into + 1) / 2); q.t += dt;
  if (c.air || stun || s < 7 || Math.abs(wrap(c.yaw - h) * q.d - q.a) > .7 || (!hand && (brk || !thr)) || (!hand && into < -.75 && q.a < .16)) { c.sl9 = null; if (c.dr > .85 && s > 10 && !stun) c.bst = Math.max(c.bst, Math.min(.9, c.dr * .42)); c.dr = 0; return false; }
  const want = (into < -.75 && !hand ? .04 : .2 + .46 * k) + (hand ? .16 : 0); q.a += (want - q.a) * (1 - Math.exp(-(hand ? 7 : 4.2) * dt));
  const hold = Math.min(1, grip / c.grip), w = c.turn * (.1 + .78 * k) * (1 - .22 * sat(s / 48)) * hold * sat(q.t * 4 + .25), H = h + q.d * w * dt, lim = top * (hand ? .8 : .93);
  const S = s > lim ? s - (4 + (s - lim) * .9) * dt : Math.min(lim, s + c.acc * .5 * thr * dt); c.vx = Math.sin(H) * S; c.vz = Math.cos(H) * S; c.yaw = wrap(H + q.d * q.a); c.spin = 0; c.dr += k > .35 ? dt : 0; c.skid = Math.min(1, .45 + q.a * .7); return true;
}
