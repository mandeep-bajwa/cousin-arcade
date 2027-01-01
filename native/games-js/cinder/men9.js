/* where each motion starts and how many moments it has: see bake/soldiers.py */
const MV9 = { idle: [0, 16], run: [17, 16], fire: [34, 7], duck: [42, 7], die: [50, 25] }, SZ9 = k => S4(2.95) * (k === 'hero' ? 1.18 : 1), down9 = [];
const at9 = (e, n) => { const a = e.path && e.mv ? e.a : e.ta, c = Math.cos(a), q = Math.sin(a), f = n && e.k !== 'x' ? 1.15 : 1; return [INF4[n][0] * c * f - INF4[n][1] * q * f, INF4[n][0] * q * f + INF4[n][1] * c * f, a]; };
function men9(e, x, y, o, sk, al, hit) {
  const s = SZ9(e.k) * (e.sc || 1), n = squad(e), shot = G.t - (e.shot === undefined ? -99 : e.shot), kick = Math.max(0, Math.min(1, e.kick || 0)); if (o.n9 > n && !e.solo) for (let i = n; i < o.n9; i++) fall9(e, x, y, i); o.n9 = n;
  for (let i = o.mates ? 1 : 0; i < n; i++) {
    const [dx, dy, a] = at9(e, i), X = x + dx, Y = y + dy, low = e.dug || e.flat; let m;
    if (e.mv) m = MV9.run[0] + ((o.w / (2.35 * s) + i * .37) % 1 + 1) % 1 * MV9.run[1]; else if (low) m = MV9.duck[0] + kick * MV9.duck[1]; else if (shot < 1.6) m = MV9.fire[0] + kick * MV9.fire[1]; else m = MV9.idle[0] + ((clock * .55 + i * .31 + e.id * .17) % 1) * MV9.idle[1];
    put4(sk, e.k, 'man', xf4(X, hAt4(X, Y), Y, a, s, 0, 0), 99, m, al, hit);
  }
}
/* somebody falls where he stood, lies there a while, and is gone */
function fall9(e, x, y, only) { if (e.hid && !friend(e.o)) return; const n = only === undefined ? Math.max(1, squad(e)) : 1; for (let j = 0; j < n; j++) { const i = only === undefined ? j : only, [dx, dy, a] = at9(e, i); if (down9.length > 70) down9.shift(); down9.push({ g: G, sk: G.p[e.o].sk, k: e.k, x: x + dx, y: y + dy, a: a + rr(-.5, .5), t: -i * .12, s: SZ9(e.k) * (e.sc || 1) }); } }
function falls9(dt, see) { for (let i = down9.length - 1; i >= 0; i--) { const d = down9[i]; d.t += dt; if (d.g !== G || d.t > 9) { down9.splice(i, 1); continue; } if (!see(d.x, d.y) || !(G.demo || vis[cell(d.x, d.y)])) continue; put4(d.sk, d.k, 'man', xf4(d.x, hAt4(d.x, d.y) - Math.max(0, d.t - 8) * .1, d.y, d.a, d.s, 0, 0), 99, MV9.die[0] + Math.max(0, Math.min(1, d.t / .95)) * MV9.die[1], d.t > 7.5 ? Math.max(.06, 1 - (d.t - 7.5) / 1.5) : 1, 0); } }
