#!/usr/bin/env python3
"""Puts Cinderwake's own page together for Godot. Rules, menus, galaxy, colony, online play and models stay as they are; the 3D engine and the sound are exchanged."""
import re, os, json, struct
from PIL import Image
S = '/home/claude/cousin-arcade/games/cinderwake/'; H = os.path.dirname(os.path.abspath(__file__)) + '/'; O = '/home/claude/godot/cinder/js/'; os.makedirs(O, exist_ok=True); me = lambda n: open(H + n).read(); page = open(S + 'index.html').read()
def swap(s, a, b, n=1): assert a in s, a[:110]; return s.replace(a, b, n) if n else s.replace(a, b)
def cut(s, a, b, new): assert a in s, a[:90]; i = s.index(a); assert b in s[i + len(a):], b[:90]; j = s.index(b, i + len(a)); return s[:i] + new + s[j:]
def part(s, a, b): i = s.index(a); return s[i:s.index(b, i + len(a))]
def line(s, a): i = s.index(a); return s[i:s.index('\n', i) + 1]
scr = re.findall(r'<script(?: [^>]*)?>([\s\S]*?)</script>', page); g = max(scr, key=len); print(len(scr), 'scripts', len(g))
E3 = part(g, '// ---------- The 3D engine: Babylon.js', '// ---------- Sky, weather, landmarks'); eng = me('eng3.js')
world = part(E3, '// ----- the ground, rocks and glass of this map', 'function stamp4(')
eng = eng.replace('/*ROCK9*/', line(E3, 'const rock9 = ')).replace('/*MARK9*/', line(E3, 'const mark9 = ')).replace('/*WORLD9*/', world).replace('/*GLOW9*/', line(E3, 'function glowInit4') + line(E3, 'function glow4(')).replace('/*CRYST9*/', part(E3, 'function crystals4(', 'const NOCAST'))
g = g.replace(E3, eng); SN = part(g, '// ---------- Sound: every effect', '// ---------- Effects ----------'); g = g.replace(SN, me('sound3.js').replace('/*HEAR9*/', part(SN, '// how loud, how far left', 'function sfx(')))
# the frame: one packed call instead of many small sums
g = swap(g, "const xf4 = (x, h, y, a, s, rx = 0, rz = 0, sy4 = s) => V4.M.compose(V4.p.set(x, h, y), V4.Q.setFromEuler(V4.E.set(rx, -a, rz, 'YXZ')), V4.s.set(s, sy4, s));", 'const xf4 = (x, h, y, a, s, rx = 0, rz = 0, sy4 = s) => { x0 = x; x1 = h; x2 = y; x3 = a; x4 = s; x5 = rx; x6 = rz; x7 = sy4; return XF9; };')
g = cut(g, 'const spark4 = o =>', ', rr = (a, b)', "const spark4 = o => { if (fx9 < 1 && !o.dot && Math.random() > fx9) return; const c = o.c || SC9; cpart(o.x || 0, o.y || 0, o.h || 0, o.vx || 0, o.vy || 0, o.vh || 0, o.life === undefined ? 1 : o.life, o.s0 === undefined ? .2 : o.s0, o.s1 === undefined ? .6 : o.s1, o.r === undefined ? Math.random() * 6 : o.r, o.vr === undefined ? Math.random() * .8 - .4 : o.vr, c[0], c[1], c[2], o.a === undefined ? .7 : o.a, o.add || 0, o.dot || 0, o.g || 0, o.drag === undefined ? 1 : o.drag); }")
g = swap(g, "// ----- particles, in tiles\n", "// ----- particles\nlet fx9 = 1; const SC9 = [.3, .28, .28]; globalThis.amount = v => { fx9 = v; };\n")
i = g.index('function particles4(dt, see) {'); j = g.index('\n}', i); P4 = g[i:j]; P4 = P4.replace('const lst = []; ', '').replace('lst.push([p.x, p.z / PXU', 'cnow(p.x, p.z / PXU').replace('p.add ? 1 : 0]); }\n', 'p.add ? 1 : 0, 0, 0, 0); }\n', 1); P4 = P4[:P4.index('  for (let i = V4.P.length')] + "  const C = V4.dive ? D3.cam : V4.cam, e = C.matrixWorld.elements, p = C.position; cstep(dt, p.x, p.y, p.z, -e[8], -e[9], -e[10]);"; assert 'cnow(p.x' in P4 and '0, 0, 0); }' in P4; g = g[:i] + P4 + g[j:]
i = g.index('let solo9 = 0; const pics4 = {}; function icon4('); j = g.index('// ----- the same world from the ground', i); g = g[:i] + '''function icon4(sk, k, w, h) {
  const key = 'pic/' + sk + k + w + (solo9 ? 's' : ''); if (!pics4[key]) { pics4[key] = 1; tell9('shots', key, w * 4, h * 4); wait9.push([key, sk, k, w, h, solo9]); } const c = document.createElement('img'); c.src = key; c.style.width = w + 'px'; c.style.height = h + 'px'; return c;
}
/* one picture at a time, so nothing stops for it */
function shots() { const q = wait9.shift(); if (!q) return; const [key, sk, k, w, h, solo] = q, own = [], B4 = new THREE.Box3(), f = sk & 1; const add = (part, x, y, z, s = 1, sz = 1, own5 = k) => { const g = geo4(sk, own5, part); if (!g) return; own.push([mesh4(sk, own5, part), x, y, z, s, s * sz]); if (!g.bb9) g.bb9 = new THREE.Box3().setFromBufferAttribute(g.attributes.position); const q = g.bb9.clone(); q.min.multiplyScalar(s).add(new THREE.Vector3(x, y, z)); q.max.multiplyScalar(s).add(new THREE.Vector3(x, y, z)); B4.union(q); };
  for (const [p3, X, Y, Z, k3] of SPIN4[(isB(k) ? 'b' : 'u') + f + k] || []) add('spin', X, Y, Z, k3, 1, p3); if (isB(k)) { add('b', 0, 0, 0); if (BLD[k].w1) add('g', 0, (f ? SG : CG)[k][0], 0); } else if (isInf(k)) { const n = solo || k === 'eng' || k === 'hero' ? 1 : 3; for (let i = 0; i < n; i++) { const x = n > 1 ? [0, -.8, .5][i] : 0, z = n > 1 ? [.5, -.1, -.6][i] : 0; add('man', x, 0, z); if (!f) for (const q of [-.13, .13]) add('leg', x, .74, z + q, 1, 1, k === 'eng' ? 'eng' : 'man'); } } else { const m = (f ? SV : CV)[k]; add('h', 0, 0, 0); if (m[2]) add('t', m[4], m[3], 0); if (m[5]) for (let i = 0; i < 6; i++) add('leg6' + (i & 1 ? 'r' : 'l'), m[5].x[i >> 1], m[5].y, m[5].z * (i & 1 ? 1 : -1)); }
  const ce = B4.getCenter(new THREE.Vector3()), sz = B4.getSize(new THREE.Vector3()), R = Math.max((sz.x + sz.z) * .36, (sz.y * .87 + (sz.x + sz.z) * .36) * w / h * .5) * 1.06; tell9('shot', key, own, [ce.x, ce.y, ce.z], R * 2 * h / w); }
/* the drawn shape of a part, made if need be without showing it anywhere */
function mesh4(sk, k, part) { put4(sk, k, part, XF9); const b = V4.B.get(sk + '|' + k + '|' + part); if (!b) return 0; b.m.send(); return b.m.id; }

''' + g[j:]
i = g.index("const face5 = (sk, k, w = 60, h = 44) =>"); j = g.index('\n', i); g = g[:i] + "const face5 = (sk, k, w = 60, h = 44) => { solo9 = 1; const c = pic(sk, k, w * 2, h * 2); solo9 = 0; c.style.width = w + 'px'; c.style.height = h + 'px'; return c; }; face5.m = new Map();" + g[j:]
g = swap(g, 'const pic = (f, k, w, h) => { if (top3 && V4 && V4.env && E9.ok && (UNITS[k] || BLD[k])) try { return icon4(f, k, w, h); } catch (e) {} return icon(f, k, w, h); };', 'let solo9 = 0; const pics4 = {}, wait9 = []; const pic = (f, k, w, h) => UNITS[k] || BLD[k] ? icon4(f, k, w, h) : icon(f, k, w, h);')
# shade over what nobody has seen, and the small bars over units
i = g.index('for (let i = 0; i < N * N; i++) { const w = vis[i] ? 0 : G.exp[i] ? .46 : 1; fogA[i]'); j = g.index('fogX.putImageData', i); g = g[:i] + 'if (!fogstep(fogA, vis, G.exp, k, fogI.data)) { ' + g[i:j] + '} ' + g[j:]
i = g.index('function bar(X, Y, w, v, o) {'); j = g.index('\n', i); g = g[:i] + "function bar(X, Y, w, v, o) { cx.bar(X, Y, w, Math.max(0, v), ally(o) ? '#4fe08a' : o !== G.me ? '#ff4a3d' : v > .55 ? '#7cc8ff' : v > .28 ? '#ffd25e' : '#ff7a4a'); }" + g[j:]
# the heavy sums of a new battlefield are done by the machine itself
i = g.index('function noise(seed) {'); g = g[:i] + 'function noise(seed) { const f = noise0(seed), R = rngOf(seed), id = nzset(new Float32Array(65 * 65).map(() => R())); if (id < 0) return f; const q = (x, y) => nzat(id, x, y); q.id = id; return q; }\n' + g[i:].replace('function noise(seed) {', 'function noise0(seed) {', 1)
g = swap(g, 'const fb4 = (nz, x, y, o = 4) => {', 'const fb4 = (nz, x, y, o = 4) => { if (nz.id !== undefined) return nzat(nz.id, x, y, o);')
g = swap(g, "  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i / 2 - 14, y = j / 2 - 14, X = Math.floor(x - .5)", "  if (nz.id === undefined || !land9(T, Hi, N, nz.id, n, H4, RK)) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i / 2 - 14, y = j / 2 - 14, X = Math.floor(x - .5)")
g = swap(g, "I5 = []; let o = 0;\n    for (let j = 0; j <= e; j++)", "I5 = []; let o = 0;\n    if (tile9(u, v, w, e, n, H4, RK, P, Nn, C, g9, COL9, map === 1 || map === 9 ? .45 : 0, cold ? 1 : 0, G.demo ? .93 : .3, u || v ? 0 : G.ore)) { for (let j = 0; j < e; j++) for (let i = 0; i < w; i++) { const z = j * (w + 1) + i, r = z + w + 1; I5.push(z, r, z + 1, z + 1, r, r + 1); } } else for (let j = 0; j <= e; j++)")
g = swap(g, "V4.gt = [];", "V4.gt = []; const COL9 = new Float32Array([a, b, d, rc, lin4('#7fa8a6')].flatMap(q => [q.r, q.g, q.b]));")
# a model is worked out once for each side; other armies get the same one in their own paint
g = swap(g, "this.l.push([p.array, n.array, C, U, F]); return this;", "(this.col ||= []).push(col, N4); this.l.push([p.array, n.array, C, U, F]); return this;")
g = swap(g, "g.setAttribute(k, new THREE.BufferAttribute(a, w)); }); return g; }\n}", "g.setAttribute(k, new THREE.BufferAttribute(a, w)); }); g.col = this.col || []; return g; }\n}")
g = swap(g, "function geo4(sk, k, part) {\n  const key = sk + '|' + k + '|' + part; let g = V4.geos.get(key); if (g !== undefined) return g;", '''const PLAIN9 = new Set(['b', 'g', 'man', 'leg', 'spin', 'h', 't', 'leg6l', 'leg6r', 'prop']), paint9k = (sk, g0) => {
  if (!g0) return g0; const A = SKIN[sk & 1], Z = SKIN[sk], M = {}; for (const n in A) M[A[n]] = Z[n]; const g = new THREE.BufferGeometry(); for (const k in g0.attributes) if (k !== 'color') g.setAttribute(k, g0.attributes[k]); const c = g0.attributes.color.array.slice(); let v = 0; for (let i = 0; i < g0.col.length; i += 2) { const to = M[g0.col[i]], n = g0.col[i + 1]; if (to) { const a = lin4(g0.col[i]), b = lin4(to), r = b.r / Math.max(a.r, 1e-4), q = b.g / Math.max(a.g, 1e-4), w = b.b / Math.max(a.b, 1e-4); for (let j = v * 3; j < (v + n) * 3; j += 3) { c[j] *= r; c[j + 1] *= q; c[j + 2] *= w; } } v += n; }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.w = g0.w; g.sm = g0.sm; g.boundingBox = g0.boundingBox; return g; };
/* the models of both sides are made ready while the menus are open */
let soon9 = null; function soon() { if (!soon9) { soon9 = []; for (const f of [0, 1]) { for (const k in BLD) { soon9.push([f, k, 'b']); if (BLD[k].w1) soon9.push([f, k, 'g']); } for (const k in UNITS) if (isInf(k)) { soon9.push([f, k, 'man']); if (!f) soon9.push([f, k === 'eng' ? 'eng' : 'man', 'leg']); } else { const m = (f ? SV : CV)[k]; if (!m) continue; soon9.push([f, k, 'h']); if (m[2]) soon9.push([f, k, 't']); if (m[5]) soon9.push([f, k, 'leg6r'], [f, k, 'leg6l']); } for (const q in SPIN4) if (+q[1] === f) for (const [p] of SPIN4[q]) soon9.push([f, p, 'spin']); } } const t = clock9(); while (soon9.length && clock9() - t < 3) try { geo4(...soon9.shift()); } catch (e) { } }
function geo4(sk, k, part) {
  const key = sk + '|' + k + '|' + part; let g = V4.geos.get(key); if (g !== undefined) return g; if (sk > 1 && sk < 16 && PLAIN9.has(part)) { g = paint9k(sk, geo4(sk & 1, k, part)); V4.geos.set(key, g); return g; }''')
g = re.sub(r"\$\('gfxC'\)\.textContent = 'Graphics check\..*?gone9\.e : ''\);", "$('gfxC').textContent = '';", g, count=1)
# the small map: what grows and breaks is only looked through a little at a time, and Godot puts the pictures together
i = g.index("mx.drawImage(miniBase, 0, 0);\n"); j = g.index("if (!G.demo) mx.drawImage(fogC, 0, 0);", i); g = g[:i] + '''mx.drawImage(mini9(), 0, 0);
  ''' + g[j:]
g = swap(g, 'function mini() {', '''let m9 = null; function mini9() { // one picture of the ground, corrected bit by bit
  const all = !m9 || m9.of !== miniBase; if (all) { m9 = mkc(N, N); m9.of = miniBase; m9.was = new Uint8Array(N * N); m9.at = 0; m9.getContext('2d').drawImage(miniBase, 0, 0); m9.px = miniBase.getContext('2d').getImageData(0, 0, N, N).data; }
  const q = m9.getContext('2d'), n = all ? N * N : Math.min(N * N, 1800); for (let k = 0; k < n; k++) { const i = m9.at = (m9.at + 1) % (N * N), v = T[i] === 3 ? 2 : G.ore[i] > 0 ? 1 : 0; if (v === m9.was[i]) continue; m9.was[i] = v; q.fillStyle = v === 2 ? '#cbb9ea' : v ? '#7fe3ee' : `rgb(${m9.px[i * 4]},${m9.px[i * 4 + 1]},${m9.px[i * 4 + 2]})`; q.fillRect(i % N, i / N | 0, 1, 1); } return m9;
}
function mini() {''')
g = swap(g, "if (!fogstep(fogA, vis, G.exp, k, fogI.data))", "if (fog9.g !== G.exp || ++fog9.n % 40 === 0) { fog9.g = G.exp; fog9.e = Uint8Array.from(G.exp); } if (!fogstep(fogA, vis, fog9.e, k, fogI.data))"); g = swap(g, 'function fog(dt) {', 'const fog9 = { n: 0 }; function fog(dt) {')
# starting up: nothing to download, nothing that can fail
g = swap(g, "why9 = '', name9 = ''", "why9 = '', name9 = 'Godot'"); i = g.index('function pace4(raw) {'); j = g.index('\n', i); g = g[:i] + 'function pace4() { if (V4 && V4.gt) { if (wait9.length) shots(); else if (!playing) soon(); } }' + g[j:]
g = swap(g, "['view', 'Battlefield', 'New 3D,Classic'], ", ''); g = swap(g, "['q', '3D quality', 'Automatic,High,Low'], ", '')
g = cut(g, "const met9 = {", 'function frame(now) {', "const met9 = { c: 0, a: 0 }, meter9 = () => { };\n")
g = swap(g, "const cv = $('field'), cx" if "const cv = $('field'), cx" in g else "cv = $('field'), cx = cv.getContext('2d')", "cv = $('field'); for (const k of ['field', 'hud3', 'gMap', 'mini']) $(k).live = 2; const cx = cv.getContext('2d')")
g = swap(g, "for (const id of ['setB', 'setB2']) $(id).onclick", "$('gfxB9').onclick = () => { sfx('click'); tell9('graphics'); }; for (const id of ['setB', 'setB2']) $(id).onclick")
# watching a battle that is already running
g = swap(g, "dial({ t: 'join', c,", "dial({ t: 'join', w9: 1, c,")
g = swap(g, "const seat = spot.s; if (own[seat] === undefined) return false;", "const seat = spot.s; if (own[seat] === undefined && !m.w9) return false;")
g = swap(g, "net = { meta: m, seat,", "net = { w9: m.w9 ? 1 : 0, meta: m, seat,")
g = swap(g, "const { own, names: nm, seat } = net, me = own[seat],", "const { own, names: nm, seat } = net, me = net.w9 ? Math.max(0, m.A.findIndex(a => a.ss.length)) : own[seat],")
g = swap(g, "vis = visP[G.me]; G.exp = G.exps[G.me]; fx = [];", "if (net && net.w9) { vis = new Uint8Array(N * N).fill(1); G.exp = new Array(N * N).fill(1); } else { vis = visP[G.me]; G.exp = G.exps[G.me]; } fx = [];")
g = swap(g, "function cmd(c) { if (!playing) return;", "function cmd(c) { if (!playing || (net && net.w9)) return;")
g = swap(g, "function goal() { ", "function goal() { if (net && net.w9) return 'You are watching. The next battle has a place for you'; ")
g = swap(g, "function finish(v, why) { ", "function finish(v, why) { const see9 = net && net.w9; if (see9 && !v) { v = 'The battle is over'; why = G.p.slice(0, G.np).map((p, i) => G.out[p.team] ? '' : G.names[i]).filter(Boolean).join(' and ') + ' won. You are in the next one.'; } ")
g = swap(g, "function keepRoom(k) { try { if (G.over) return;", "function keepRoom(k) { try { if (G.over || (net && net.w9)) return;")
g = swap(g, "document.body.className = 'play f' + mine().f;", "document.body.className = 'play f' + mine().f + (net && net.w9 ? ' see9' : '');")
g = swap(g, "const down = () => { if (link !== L) return;", "const down = () => { if (link !== L) return; if (net && net.w9 && playing) { hang(); spot = null; rview = null; endNet('No result', 'The connection to the room was lost.'); return; }")
g = swap(g, "say((c.ty === 3 && m.ps.length > 1 ?", "if (net.w9) say('You are watching. The next battle has a place for you'); else say((c.ty === 3 && m.ps.length > 1 ?")
# real soldiers: each one is somewhere in a run, a shot, a crouch or a fall, and that moment is a number the game hands over
i = g.index("    const s = S4(3.6) * MAN[e.k][0] * (e.sc || 1), n = squad(e), a = e.path && e.mv ? e.a : e.ta,"); j = g.index("return; }", i)
g = g[:i] + "men9(e, x, y, o, sk, al, hit); " + g[j:]
g = swap(g, "function wreck4(e) {", me('men9.js') + "function wreck4(e) {")
g = swap(g, "if (!q.b && isInf(q.k)) return; V4.wrecks.push(", "if (!q.b && isInf(q.k)) { fall9(q, b.x, b.y); return; } V4.wrecks.push(")
g = swap(g, "  // wrecks burn, then sink\n", "  falls9(dt, see);\n  // wrecks burn, then sink\n")
g = swap(g, "add('man', x, 0, z); if (!f) for (const q of [-.13, .13]) add('leg', x, .74, z + q, 1, 1, k === 'eng' ? 'eng' : 'man'); }", "add('man', x, 0, z); }")
# explosions played back from a simulation; what the game drew itself stays for sparks, dust and pieces
g = swap(g, "  if (b > 1.25) pillar4(x, y, Math.min(1.7, b * .7));\n", "  if (b > 1.25) pillar4(x, y, Math.min(1.7, b * .7));\n  if (b > .3 && V4.see && V4.see(x, y, 4)) { const z9 = Math.min(2.7, .9 + b * 1.15); tell9('blast', x, hAt4(x, y) + z / PXU + z9 * .2, y, z9, b > 1.25 ? 2 : b > .7 ? 1 : 0, 1, f ? .5 : 1, f ? .75 : 1, b > 1 ? 1.25 : .85); }\n")
g = swap(g, "life: .16, s0: 9 * s * U, s1: 15 * s * U,", "life: .1, s0: 5 * s * U, s1: 8 * s * U,"); g = swap(g, "const n = Math.round(4 + 8 * s);", "const n = Math.round(1 + 2 * s);")
g = swap(g, "burst(e.x, e.y, e.z, e.big, e.f); if (e.big <= .5) sfx(", "if (e.b || e.big > .5 || !top3) burst(e.x, e.y, e.z, e.big, e.f); else smoke4(e.x, hAt4(e.x, e.y) + .1, e.y, .5, 3, [.5, .36, .28], .4); if (e.big <= .5) sfx(")
g = swap(g, "life: rr(.5, 1.05), s0: 1.6 * s * U, s1: rr(3.6, 5.8) * s * U, c: f ? [6, 1.3, .7] : [6, 2.1, .4], a: 1, add: .6,", "life: rr(.3, .6), s0: 1 * s * U, s1: rr(2, 3) * s * U, c: f ? [2.4, .6, .4] : [2.4, .9, .25], a: .7, add: .6,")
g = swap(g, "flash4(x, h, y, 5 * s); spark4({ x, h: h + s * U, y, life: .1,", "flash4(x, h, y, 3.2 * s); spark4({ x, h: h + s * U, y, life: .07,")
g = swap(g, "V4.p.set(.17, -.15 + bob + sw, -.3 + k * .05)", "V4.p.set(.17, -.185 + bob + sw, -.36 + k * .05)"); g = swap(g, "V4.s.set(.62, .62, .62)", "V4.s.set(.56, .56, .56)")
g = swap(g, "w / h * .5) * 1.06;", "w / h * .5) * (isInf(k) ? .8 : 1.06);")
# who is who: names over armies, a mark over everybody else's units, and allies in a colour close to yours
i = g.index('function tags(cx, P) {'); j = g.index('\n}', i) + 2; g = g[:i] + open(H + '../tags.js').read() + me('names9.js') + g[j:]
g = swap(g, "sk = i === 0 ? o.f : i === 1 ? 1 - o.f : i; G.p.push(", "sk = layout !== 'ffa' ? [[0, 3, 4, 7], [1, 2, 0, 3]][o.f][i] : i === 0 ? o.f : i === 1 ? 1 - o.f : i; G.p.push(")
g = swap(g, "function labU(e, X, Y) { const d = UNITS[e.k];", "function labU(e, X, Y) { const d = UNITS[e.k]; if (role9(e.o)) cx.mark(X, Y - (d.cat === 'i' ? 22 : e.k === 'giant' ? 62 : e.k === 'heavy' ? 42 : 32) - 8 / cam.z, 6 / cam.z, role9(e.o));")
g = swap(g, "function labB(e, mxx, my) { const d = BLD[e.k];", "function labB(e, mxx, my) { const d = BLD[e.k]; if (role9(e.o) && e.k !== 'hq') cx.mark(mxx, my - (e.k === 'well' ? 48 : d.w1 ? 44 : 62), 7 / cam.z, role9(e.o));")
g = swap(g, "if (typeof tags === 'function') tags(cx, (x, y, h) => on(x, y) && [sx(x, y), sy(x, y) - h * 30]);", "if (!G.demo) tags(cx, (x, y, h) => on(x, y) && [sx(x, y), sy(x, y) - h * 30], 1 / cam.z);")
g = swap(g, "if (typeof pins === 'function' && net) { tags(g, (x, y, h) => Math.hypot(x - u.x, y - u.y) < 30 ? P(x, ground3(x, y) + h * .8, y) : null); pins(", "tags(g, (x, y, h) => Math.hypot(x - u.x, y - u.y) < 30 ? P(x, ground3(x, y) + h * .8, y) : null, 1, u); if (typeof pins === 'function' && net) { pins(")
g = swap(g, "g.fillStyle = friend(e.o) ? '#7cc8ff' : '#ff5a5a'; g.fillRect(p[0] - bw / 2, p[1], bw", "g.fillStyle = e.o === G.me ? '#7cc8ff' : ally(e.o) ? '#4fe08a' : '#ff4a3d'; g.fillRect(p[0] - bw / 2, p[1], bw")
g = swap(g, "function hud() {", "function hud() {\n  if (!G.demo) list9([...Array(G.np).keys()].map(i => [who9(i), i === G.me ? 0 : ally(i) ? 1 : 2, TINT[G.p[i].sk], !stands(i)]));")
g = swap(g, "const whoIs = i => i === G.me ? 'You' : G.names ? G.names[i] :", "const whoIs = i => i === G.me ? 'You' : G.names ? G.names[i] : G.mis < 0 && !net ? who9(i) :")
# plants and small stones follow the graphics settings
g = swap(g, "K4.L.forEach((q, i) => { if (s &&", "K4.L.forEach((q, i) => { if (s && i % 20 >= lush9 * 20) return; if (s &&"); g = swap(g, "for (const q of b.L) { if (off[q[2]] || B[q[2]]) continue;", "for (const q of b.L) { if (b.i9++ % 20 >= lush9 * 20 || off[q[2]] || B[q[2]]) continue;"); g = swap(g, "b.n = 0; const all = V4.dive && wide9();", "b.n = b.i9 = 0; const all = V4.dive && wide9();"); g = swap(g, "let fx9 = 1;", "let fx9 = 1; globalThis.lush = v => { lush9 = v; if (V4) { V4.at = null; V4.foK = ''; } };"); g = swap(g, "let fr9 = 1;", "let fr9 = 1, lush9 = 1;")
# the painted ground is only needed for the small map now
g = swap(g, "GS = N > 64 ? 6 : 10; const S = N * GS", "GS = 1; const S = N * GS"); i = g.index("  const gq = N > 64 ? 64 / N : 1; ground = mkc("); j = g.index("\nconst oreS = []", i); g = g[:i] + "}" + g[j:]
i = g.index('function thumb(i) {'); g = g[:i] + "const thumb = i => { const c = document.createElement('img'); c.src = 'pic/thumb' + i; c.natW = THUMB9[0]; c.natH = THUMB9[1]; return c; };\n" + g[i:].replace('function thumb(i) {', 'function thumbO(i) {', 1)
g = swap(g, 'size4(); world4(); why9', 'size4(); world4(); dirty4 = false; why9')
# the galaxy
g = swap(g, "t = bake9(sc, 'pl' + q.k,", "t = bake9(sc, 'pl' + q.k + i % 3,")
g = swap(g, 'const sc = new BB.Scene(E9.en), big = !touch;', "const sc = new BB.Scene(), big = true;"); g = swap(g, 'const S = BB.Effect.ShadersStore, tx', 'const tx')
g = cut(g, "const L = new BB.DirectionalLight('k'", '// painted once: nebula', ''); g = cut(g, "const pl = g.pl = new BB.DefaultRenderingPipeline('glook'", 'g.pt = 0;', '')
i = g.index("g.sc.activeCamera = g.cam; E9.en.beginFrame();"); j = g.index('E9.air = air; }', i) + 15; i = g.rindex('const air = E9.air;', 0, i); g = g[:i] + "{ const e8 = C.projectionMatrix.elements, V = camA(C, []); V.push(C.fov, C.near, C.far, e8[8], e8[9]); out9 = [3, V, [.55, -.62, -.56, ...lc9('#fff0dc'), 4.2, ...lc9('#ff9ad0'), ...lc9('#506090'), .35, 1], [0, 0, 0, 0, -.55, .62, .56, 0, .5, .6, 1, .5, t, 0, 0, 0, .5, .4, .3, 0], [0, 0, 0, 0, 0], 1.12, hand9(g.sc), [0, 0, .3, 0], 0, rect9()]; }" + g[j:]
g = swap(g, "const g = GX, r = cv.getBoundingClientRect()", "const g = GX, r = cv.getBoundingClientRect()") if "const g = GX, r = cv.getBoundingClientRect()" in g else g
art = {'mean': json.load(open('/home/claude/godot/rubber/art/tex/mean.json')) if os.path.exists('/home/claude/godot/rubber/art/tex/mean.json') else {}, 'rocks': json.load(open(S + 'art/mesh/rocks.json'))}
room = open(S + 'room.js').read()
# somebody who comes in during a battle gets everything that happened so far and watches; the next battle has a place for them
room = swap(room, 'if (r.st === "play" && !r.gal) return say(', 'const see9 = r.st === "play" && !r.gal && m.w9 === 1 && !r.fresh && r.turn < KEEP - 50; if (r.st === "play" && !r.gal && !see9) return say(')
room = swap(room, """        sit(r);
        return;
      }
      if (m.t === "back") {""", """        sit(r);
        if (see9) { const q = con.p; q.w9 = 1; put(q, { ...r.meta, w9: 1 }); put(q, since(r, 0)); }
        return;
      }
      if (m.t === "back") {""")
room = swap(room, 'function go(r) {', 'function go(r) {\n    for (const p of r.ps) p.w9 = 0;')
open(O + 'pre.js.txt', 'w').write(me('pre.js') + room.replace('var LOCALROOM =', 'globalThis.LOCALROOM =', 1) + '\nglobalThis.ART9 = ' + json.dumps(art, separators=(',', ':')) + '; globalThis.THUMB9 = ' + json.dumps(Image.open(next(p for p in ('/home/claude/godot/cinder/art/pic/thumb0.png', '/home/claude/cousin-arcade/native/kit/need/thumb0.png') if os.path.exists(p))).size) + ';')
# a computer has a mouse, a keyboard and a wide screen
import sys; sys.path.insert(0, '/home/claude/godot/games-js'); import pc
g = swap(g, "['left', 'Buttons for', 'Right hand,Left hand'], ['auto', 'Fire by itself when lined up (touch)', 'Off,On'], ", ''); g = swap(g, ", ['size', 'Text size', 'Normal,Large,Largest']]", ']'); g = swap(g, "const setCls = () => { ", "const setCls = () => { opt.left = opt.auto = opt.size = 0; ")
g = swap(g, "bt.unshift(['army', 'Army'], ['box', 'Box'])", "bt.unshift(['army', 'Army'])"); g = swap(g, "g.length ? g.length : 'Hold'", "g.length ? g.length : 'Save'"); g = swap(g, 'Select units first, then hold to save a squad', 'Select units first, then click here to save them as a squad')
g = swap(g, 'select some units, then hold button 1 for a moment.', 'select some units, then press Ctrl and 1, or click button 1.'); g = swap(g, 'to the army you tap', 'to the army you click'); g = swap(g, 'Each tap now orders five', 'Each click now orders five'); g = swap(g, 'Each tap orders one', 'Each click orders one')
g = g.replace('This browser is running the room, so keep this page open.', 'This computer is running the room, so keep the game open.').replace('because this browser could not', 'because this computer could not').replace('so you can close the page and', 'so you can close the game and')
# bigger blasts: a wide ring of dust, smoke that lingers, embers that float
g = swap(g, "if (big) for (let i = 0; i < 5; i++) { const a = rr(0, TAU); spark4({ x, h: h + .06, y,", "if (big) for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + rr(-.2, .2); spark4({ x, h: h + .06, y,")
g = swap(g, "function wreck4(e) {", "function linger4(x, h, y, s) { for (let i = 0; i < 5; i++) V4.later.push([.35 + i * .16, () => { for (let j = 0; j < 2; j++) spark4({ x: x + rr(-.5, .5) * s * U4, y: y + rr(-.5, .5) * s * U4, h: h + rr(.3, 1.2) * s * U4, vx: rr(.2, 1.1) * U4, vy: rr(-.4, .4) * U4, vh: rr(2, 3.4) * Math.sqrt(s) * U4, life: rr(2.4, 4.2), s0: 1.5 * s * U4, s1: rr(5, 8) * s * U4, c: i < 2 ? [.13, .11, .11] : [.24, .21, .2], a: .5, drag: .35 }); }]); for (let i = 0; i < 6 + 6 * s; i++) spark4({ x: x + rr(-1.2, 1.2) * s * U4, y: y + rr(-1.2, 1.2) * s * U4, h: h + rr(.4, 2) * s * U4, vx: rr(-1.6, 2.4) * U4, vy: rr(-1.6, 1.6) * U4, vh: rr(2, 6) * U4, g: -1.2 * U4, life: rr(1.2, 3), s0: .055, s1: .012, c: [6, 2, .4], dot: 1, a: 1, drag: .5 }); }\nfunction wreck4(e) {")
g = swap(g, "if (big) V4.later.push([.22, () => smoke4(", "if (big) linger4(x, h, y, s); if (big) V4.later.push([.22, () => smoke4(")
g = swap(g, "$('lobRoom').hidden = !v;", "$('lobRoom').hidden = !v; $('lobby').classList.toggle('room9', !!v);"); g = pc.words(g)
open(O + 'game.js.txt', 'w').write("(()=>{'use strict';\n" + g + '\n' + me('hooks.js') + '\n})();')
h = re.sub(r'<script[\s\S]*?</script>', '', page); h = re.sub(r'<link[^>]*>', '', h)
h += '<style>input[type=range]{accent-color:#f4b93c}</style>'
h = swap(h, '<div id="optL"', '<button id="gfxB9" style="width:100%;margin:0 0 10px">Graphics and controls</button><div id="optL"')
h = h.replace('</style>', '@media(min-width:900px){.front5 #log{top:176px!important}}</style>', 1) if False else h + '<style>@media(min-width:900px){.front5 #log{top:176px}}</style>'
def two(h, a, m, z): i = h.index(a); j = h.index(m, i); k = h.index(z, j); return h[:i] + '<div class="cols9"><div>' + h[i:j] + '</div><div>' + h[j:k] + '</div></div>' + h[k:]
h = two(h, '<h3>Your army</h3>', '<h3>Map</h3>', '<div class="foot"><button data-close="setup">'); h = two(h, '<ul id="goals" class="goals">', '<h3>How to play</h3>', '</div></section>\n<section id="end"')
i = h.index('<div id="lobRoom"'); h = h[:i] + two(h[i:], '<ul id="seats">', '<div id="hostSet">', '<div class="foot"><button id="goR"')
for k in ('setup', 'camp', 'guide'): h = swap(h, 'id="%s" class="sheet wide"' % k, 'id="%s" class="sheet wide big9"' % k)
h = swap(h, '<button id="pause"', '<ul id="arm9" aria-label="Armies"></ul><button id="pause"')
h = swap(h, 'id="halt" class="sheet"', 'id="halt" class="sheet big9"')
h = cut(h, '<dt>Touch</dt>', '<dt>Direct control</dt>', '<dt>Mouse</dt><dd>Left click or drag selects, double click picks all of that type. Right click orders, right drag moves the view, the wheel zooms.</dd><dt>Squads</dt><dd>Ctrl and a number saves the selected units. The number alone recalls them, and pressing it again jumps there.</dd>'); h = swap(h, 'and tap Take control (V). Left side of the screen moves, right side looks. With a keyboard: WASD, mouse to aim', 'and click Take control (V). WASD moves, mouse to aim')
h = cut(h, '<dt>Mouse</dt><dd>Left drag selects', '<dt>Keys</dt>', ''); h = swap(h, 'then tap the battlefield', 'then click the battlefield'); h = h.replace('Shift + number sets a group, ', '').replace('<small>Hold</small>', '<small>Save</small>')
h = pc.words(h) + '<style>' + me('desk.css') + '</style>'
open(O + 'page.html.txt', 'w').write(h); print('built', len(h))
