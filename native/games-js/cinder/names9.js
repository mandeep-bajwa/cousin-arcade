
/* 0 yours or nobody's, 1 an ally, 2 an enemy */
const role9 = o => o >= G.neu || o === G.me ? 0 : ally(o) ? 1 : 2, CMD9 = ['Vance', 'Rook', 'Flint', 'Thorn'];
/* what an army is called: the player, or its commander when the computer runs it */
const who9 = i => i === G.me && !(net && net.w9) ? 'You' : G.names ? G.names[i] : net && !G.p[i].ai ? net.foe : G.mis >= 0 ? FX[G.p[i].f].name : CMD9[i];
const full9 = i => `${who9(i)} (${ROLE9[role9(i)]})`;
/* P puts a place on the screen; u is how large one point is drawn; me is the unit being driven */
function tags(cx, P, u = 1, me = null) {
  const T = [], L = []; cx.save(); cx.font = '600 14px Saira,sans-serif'; const ctl = {}; if (net) for (const s in G.ctls) if (+s !== net.seat) ctl[G.ctls[s].id] = net.names ? net.names[s] : net.foe;
  for (const e of G.e) {
    const r = role9(e.o), who = ctl[e.id]; if (!r && !who || e.hp <= 0 || !known(e) || e.k === 'well') continue; if (e.b) { if (e.k !== 'hq') { if (me) { const q = P(e.x, e.y, 2.6); if (q) cx.mark(q[0], q[1], 7, r); } continue; } const q = P(e.x, e.y, 3.9); if (q) T.push([q[0], q[1], full9(e.o), r, TINT[G.p[e.o].sk], 15]); continue; }
    const q = P(e.x, e.y, me ? isInf(e.k) ? 1.35 : flies(e) ? 3.4 : e.k === 'giant' ? 3 : 1.9 : flies(e) ? 3 : e.k === 'giant' ? 2.8 : isInf(e.k) ? 1.35 : 1.75); if (!q) continue; if (me && r) cx.mark(q[0], q[1] - 6, Math.max(4.5, 8 - Math.hypot(e.x - me.x, e.y - me.y) * .13), r);
    if (who) T.push([q[0], q[1] - 12 * u, `${who} (${r ? ROLE9[r] : 'your army'})`, r, TINT[G.p[e.o].sk]]); else L.push({ o: e, k: e.o, x: e.x, y: e.y, sy: q[1], up: 90 * u, q, r });
  }
  for (const h of lead9(L, me ? 5 : Math.min(9, 4.5 * u))) T.push([h.q[0], h.top - (me ? 16 : 14 * u), full9(h.k), h.r, TINT[G.p[h.k].sk]]); tags9(cx, T, u, me ? 4 : cam.x - (W / 2 - 4) * u, me ? t3.w - 4 : cam.x + (W / 2 - 4) * u); cx.restore();
}
