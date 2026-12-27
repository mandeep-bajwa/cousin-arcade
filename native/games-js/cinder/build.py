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
i = g.index('function bar(X, Y, w, v, o) {'); j = g.index('\n', i); g = g[:i] + "function bar(X, Y, w, v, o) { cx.bar(X, Y, w, Math.max(0, v), ally(o) ? '#7cc8ff' : o !== G.me ? '#ff5a5a' : v > .55 ? '#7be07b' : v > .28 ? '#ffd25e' : '#ff7a4a'); }" + g[j:]
# starting up: nothing to download, nothing that can fail
g = swap(g, "why9 = '', name9 = ''", "why9 = '', name9 = 'Godot'"); i = g.index('function pace4(raw) {'); j = g.index('\n', i); g = g[:i] + 'function pace4() { shots(); }' + g[j:]
g = swap(g, "['view', 'Battlefield', 'New 3D,Classic'], ", ''); g = swap(g, "['q', '3D quality', 'Automatic,High,Low'], ", '')
g = cut(g, "const met9 = {", 'function frame(now) {', "const met9 = { c: 0, a: 0 }, meter9 = () => { };\n")
g = swap(g, "const cv = $('field'), cx" if "const cv = $('field'), cx" in g else "cv = $('field'), cx = cv.getContext('2d')", "cv = $('field'); for (const k of ['field', 'hud3', 'gMap']) $(k).live = 2; const cx = cv.getContext('2d')")
g = swap(g, "for (const id of ['setB', 'setB2']) $(id).onclick", "$('gfxB9').onclick = () => { sfx('click'); tell9('graphics'); }; for (const id of ['setB', 'setB2']) $(id).onclick")
# plants and small stones follow the graphics settings
g = swap(g, "K4.L.forEach((q, i) => { if (s &&", "K4.L.forEach((q, i) => { if (s && i % 20 >= lush9 * 20) return; if (s &&"); g = swap(g, "for (const q of b.L) { if (off[q[2]] || B[q[2]]) continue;", "for (const q of b.L) { if (b.i9++ % 20 >= lush9 * 20 || off[q[2]] || B[q[2]]) continue;"); g = swap(g, "b.n = 0; const all = V4.dive && wide9();", "b.n = b.i9 = 0; const all = V4.dive && wide9();"); g = swap(g, "let fx9 = 1;", "let fx9 = 1; globalThis.lush = v => { lush9 = v; if (V4) { V4.at = null; V4.foK = ''; } };"); g = swap(g, "let fr9 = 1;", "let fr9 = 1, lush9 = 1;")
# the painted ground is only needed for the small map now
g = swap(g, "GS = N > 64 ? 6 : 10; const S = N * GS", "GS = 2; const S = N * GS"); i = g.index("  const gq = N > 64 ? 64 / N : 1; ground = mkc("); j = g.index("\nconst oreS = []", i); g = g[:i] + "}" + g[j:]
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
open(O + 'pre.js.txt', 'w').write(me('pre.js') + room.replace('var LOCALROOM =', 'globalThis.LOCALROOM =', 1) + '\nglobalThis.ART9 = ' + json.dumps(art, separators=(',', ':')) + '; globalThis.THUMB9 = ' + json.dumps(Image.open('/home/claude/godot/cinder/art/pic/thumb0.png').size) + ';')
open(O + 'game.js.txt', 'w').write("(()=>{'use strict';\n" + g + '\n' + me('hooks.js') + '\n})();')
h = re.sub(r'<script[\s\S]*?</script>', '', page); h = re.sub(r'<link[^>]*>', '', h)
h = swap(h, '<div id="optL"', '<button id="gfxB9" style="width:100%;margin:0 0 10px">Graphics and window</button><div id="optL"')
open(O + 'page.html.txt', 'w').write(h); print('built', len(h))
