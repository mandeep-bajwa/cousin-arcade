#!/usr/bin/env python3
"""Puts the game's own scripts together for Godot. Only what talks to the browser's 3D is exchanged."""
import re, json, os
S = '/home/claude/cousin-arcade/games/rubber-regime/'; H = os.path.dirname(os.path.abspath(__file__)) + '/'; O = '/home/claude/godot/rubber/js/'; os.makedirs(O, exist_ok=True)
r = lambda n: open(S + n).read(); me = lambda n: open(H + n).read()
def cut(s, a, b, new):
    i = s.index(a); j = s.index(b, i); return s[:i] + new + s[j:]
def swap(s, a, b, n=1):
    assert s.count(a) >= 1, a[:80]; return s.replace(a, b) if n == 0 else s.replace(a, b, n)
core = r('js/core.js')
old = core; core = cut(core, '/* ---------- drawing: every shape', '  sph(x, y, z, r, col)', me('stagecore.js'))
core = cut(core, '  cyl(ax, ay, az, bx, by, bz, r, col, b = this.C', '  bar(ax,', '  cyl(ax, ay, az, bx, by, bz, r, col, b = this.C, r2 = r) { bcyl(b.id, this.flash, this.glow, b.A && this.mt ? Art.what(col) : 0, ax, ay, az, bx, by, bz, r, r2, col); }\n')
i = core.index('  ell(x, y, z, sx, sy, sz, yaw, col'); j = core.index('  /* box: x,y,z', i); core = core[:i] + '  ell(x, y, z, sx, sy, sz, yaw, col, b = this.S) { bell(b.id, this.flash, this.glow, b.A && this.mt ? Art.what(col) : 0, x, y, z, sx, sy, sz, yaw, col); }\n' + core[j:]
core = cut(core, 'G.boot = () => {', 'const _v = new THREE', '''G.boot = () => {
  const el = $('gl'); G.r = { domElement: el, capabilities: { isWebGL2: true }, setClearColor() { }, setSize() { }, setPixelRatio() { }, shadowMap: {} }; G.scene = { add() { }, traverse() { } }; G.cam = new THREE.PerspectiveCamera(42, 1, .3, 3000); G.pc = G.cam;
  G.hemi = { intensity: .5 }; G.sun = { intensity: .64, color: new THREE.Color(0xfff0d8) }; G.world = { children: [], add(m) { send(m); } }; const sp = () => ({ position: new THREE.Vector3(), updateMatrixWorld() { } }); G.lamp = { intensity: 0, ...sp(), target: sp() };
  G.stat = new DrawSet(G.scene, 26000); G.d = new DrawSet(G.scene, 7000, true); G.over = $('over'); G.over.live = 1; el.world = 1; $('mm').live = 2; G.o = G.over.getContext('2d'); addEventListener('resize', G.size); G.size();
};
G.size = () => { const w = innerWidth, h = innerHeight; G.W = w; G.Hh = h; hudOld = true; G.cam.aspect = w / h; G.cam.updateProjectionMatrix(); G.over.width = w; G.over.height = h; };
G.clear = (sky, near, far, air) => { cmd('clear'); G.stat.begin(); G.fx.length = 0; G.words.length = 0; G.shake = 0; G.air(sky, near, far, air); Eye.cut = true; G.lamp.intensity = 0; G.hemi.intensity = .6; G.sun.intensity = .76; G.sun.color.set(0xfff0d8); };
G.light = (x, y, z, span) => { G.li = [x, y, z, span]; };
''')
# the sums that a small JavaScript engine is slow at are done by the machine itself
i = core.index('  set(i, r, u, f, k) {'); j = core.index('\n', i); core = core[:i] + '  set(i, r, u, f, k) { rset(i, r, u, f, k, this.s, this.yaw); }' + core[j:]
core = swap(core, 'place(x, y, z) { const s = this.s; this.pose();', 'place(x, y, z) { const s = this.s; this.pose(); rget(T, KP);')
core = cut(core, '  solve(n = 3) {', '  timers(dt) {', '  solve(n = 3) { rtie(this.p, n, this.s, 0); }\n')
i = core.index('    const pvx = p[6] - q[6], pvy'); j = core.index('    const gy = env.ground(p[6], p[8], this);'); core = core[:i] + '    this.spd = rverlet(p, q, limp ? 1 : 0, grav) / dt;\n' + core[j:]
core = swap(core, 'for (let i = 0; i < 33; i += 3) { p[i] += ax; p[i + 2] += az; }', 'rshove(p, ax, az);')
i = core.index('      let sx = 0, sy = 0, sz = 0;'); j = core.index('    }\n', i); core = core[:i] + '      rpull(p, st, this.grounded ? grav : 0);\n' + core[j:]
core = swap(core, 'this.solve(limp ? 5 : 3); this.leash(); this.floor(env, limp);', 'rtie(p, limp ? 5 : 3, s, 1); this.floor(env, limp);')
core = swap(core, 'for (let i = 0; i < 11; i++) { const j = i * 3, g = env.ground(', 'const top = env.top === undefined ? 1e9 : env.top; for (let i = 0; i < 11; i++) { const j = i * 3; if (p[j + 1] > top + RAD[i] * this.s) continue; const g = env.ground(')
core = swap(core, 'for (let i = 0; i < 11; i++) { const k = KP[i], j = i * 3; p[j] +=', 'rget(T, KP); for (let i = 0; i < 11; i++) { const k = KP[i], j = i * 3; p[j] +=')
i = core.index('    const P = i => [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], ch = P(CHEST)'); j = core.index('    if (this.carry) {', i); core = core[:i] + '    const P = i => [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], h = P(HEAD), out = this.ko > 0 || this.dead; rdraw(d.ids ||= [d.S.id, d.C.id, d.B.id, d.H.id, d.K.id], d.flash, d.glow, p, s, this.yaw, c, v, v === c ? c : this.pants || c, this.boots || PAL.ink, this.hat, this.hatCol, out ? 1 : 0);\n' + core[j:]
core = swap(core, 'for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {\n      const a = B[i], b = B[j];', 'const XZ = B.length * 3 <= (this.xz ? this.xz.length : 0) ? this.xz : this.xz = new Float32Array(B.length * 3 + 60); for (let i = 0; i < B.length; i++) { const b = B[i], p = b.p; XZ[i * 3] = p[6]; XZ[i * 3 + 1] = p[8]; XZ[i * 3 + 2] = b.dead || b.heldBy || b.riding ? -99 : .41 * b.s + .05; } const PR = rpairs(XZ, B.length); for (let k = 0; k < PR.length; k += 2) {\n      const a = B[PR[k]], b = B[PR[k + 1]];')
# sound: recordings by name, the rest was only for when they were missing
i = core.index('const snd = {'); j = core.index('/* ---------- input ---------- */')
core = core[:i] + '''const snd = {
  on: true, music: true, last: {}, rec: { on: true }, a: { currentTime: 0, state: 'running' }, init() { }, vol() { this.on = SET.sfx > 0; this.music = SET.mus > 0; cmd('vol', SET.sfx, SET.mus); },
  gate(k, gap) { const t = performance.now() / 1000; if (!this.on || t - (this.last[k] || -9) < gap) return false; this.last[k] = t; return true; }, play(k, gap, v = 1) { if (this.gate(k, gap)) cmd('snd', k, v); },
  whoosh() { this.play('whoosh', .06); }, hit(v = 1) { this.play('hit', .035, v); }, squeak() { this.play('squeak', .12); }, ko() { this.play('ko', .15); }, boom() { this.play('boom', .08); }, splash() { this.play('splash', .1); }, cash() { this.play('cash', .12); }, click() { this.play('click', .03); }, ready() { this.play('ready', .2); }, alarm() { this.play('alarm', 3); }, deny() { this.play('deny', .15); },
  engine(v, on) { on = on && this.on ? 1 : 0; if (!on && !this.eOn) return; this.eOn = on; cmd('engine', v, on); },
  tune(road) { const id = !this.music ? '' : road ? 'road' : G.mode instanceof War ? 'war' : 'rumble', p = road ? 'road' : G.mode instanceof War ? 'war' : 'rumble', k = id + p; if (k === this.song) return; this.song = k; cmd('tune', id, p); }
};

''' + core[j:]
war = r('js/war.js'); war = swap(war, 'const tex = canvasTex(3072, 2280, (c, w, h) => {', "const tex = canvasTex(768, 570, (c, w, h) => { c.scale(.25, .25); w = 3072; h = 2280; "); war = swap(war, 'this.mapImg = tex.image;', "tex.paint = 'war'; this.mapImg = tex.image;") if 'this.mapImg = tex.image;' in war else war
# the paint name has to be there before the mesh is handed over
war = swap(war, "const uv = g.attributes.uv;", "tex.paint = 'war'; const uv = g.attributes.uv;")
war = swap(war, "ground: (x, z) => land(x, z) ? 0 : VOID,", "top: 0, ground: (x, z) => land(x, z) ? 0 : VOID,")
i = war.index('f = new Float64Array(GW * GH).fill(1e9)'); j = war.index('this.flows.set(goal, f); return f;'); war = war[:i] + 'f = new Float64Array(GW * GH); rflow(goal, GW, GH, this.block, this.near, f); ' + war[j:]
i = war.index("c.fillStyle = '#1597a5'; c.fillRect(0, 0, w, h);"); j = war.index("c.fillStyle = '#b9793f'; for (const n of this.nodes)"); war = war[:i] + 'if (!this.mapPic) { const cv = this.mapPic = document.createElement("canvas"), C = c; cv.width = w; cv.height = h; c = cv.getContext("2d"); ' + war[i:j] + 'c = C; } c.drawImage(this.mapPic, 0, 0, w, h); ' + war[j:]
road = r('js/road.js'); i = road.index('const tx = canvasTex('); j = road.index('tx.wrapT = THREE.RepeatWrapping;', i); road = road[:i] + "const tx = { paint: 'road' + this.route }; " + road[j + len('tx.wrapT = THREE.RepeatWrapping;'):]
main = r('js/main.js'); main = cut(main, 'const shots = () => {', 'const GOALS', "const shots = () => { for (const k of [...BK, ...UK]) cmd('shot', k); };\n")
main = cut(main, 'const pickSet = ', '{ const slide', "const pickSet = () => { [...$('vK').children].forEach((b, i) => b.setAttribute('aria-pressed', i === (SET.shake ? 0 : 1))); };\n")
main = swap(main, "opts('vG', ['Automatic', 'Best looking', 'Fastest'], i => { SET.gfx = i; applyGfx(); });", "$('vG').onclick = () => { snd.click(); cmd('graphics'); };")
main = swap(main, 'm.hud(G.o); }', "m.hud(G.o); cmd('live', 'over', G.o.L, -1); }"); main = swap(main, "G.d.mix(k); G.k = k;", "G.k = k;")
main = swap(main, '`<li class="${w.gd[i] ? \'ok\' : \'\'}">${q[0]}</li>`', '`<li class="${w.gd[i] ? \'ok\' : \'\'}"><i></i>${q[0]}</li>`')
main = swap(main, '`https://mandeep-bajwa.github.io/rajahs-arcade/#rubber-regime/${Net.code}`', '`https://mandeep-bajwa.github.io/rajahs-arcade/#rubber-regime/${Net.code}`')
main = swap(main, "try { G.boot(); In.init(); applyGfx(); Menu.show(); Art.load(); shots(); if (!window.NOLOOP) requestAnimationFrame(tick); } catch (e) {", "try { G.boot(); In.init(); applyGfx(); Menu.show(); shots(); snd.vol(); { const st = globalThis.START; if (st && st.room) { $('onC').value = st.room; if (st.name) { $('onN').value = st.name; $('onJ').click(); } } } requestAnimationFrame(tick); } catch (e) {")
main = swap(main, '<canvas width="144" height="100"></canvas>', '<img src="icon/' + "${k}" + '">'); main = re.sub(r"cmd\('shot', k\)", '0', main)
rum = swap(r('js/rumble.js'), 'new Ring({ ground:', 'new Ring({ top: 0, ground:'); net = r('js/net.js')
P = json.load(open('/tmp/rubM.json')) if os.path.exists('/tmp/rubM.json') else None
if P: json.dump({k: [[round(q['h'], 4), round(q['r'], 4)] for q in v] for k, v in P.items()}, open(H + 'pieces.json', 'w'))
pieces = open(H + 'pieces.json').read()
html = r('index.html').replace('Version 1.5', ''); html = re.sub(r'<script[\s\S]*?</script>', '', html); html = html.replace('#goals li::before{content:"";', '#goals li i{').replace('#goals li.ok::before{', '#goals li.ok i{')
html = html.replace('.it canvas{', '.it img{')
html = html.replace('<div class="seg" id="vG" role="group" aria-label="Graphics"></div>', '<button id="vG" style="background:var(--ink2);justify-self:start">Open graphics settings</button>')
import sys; sys.path.insert(0, '/home/claude/godot/games-js'); import pc
html = cut(html, '<p id="touchnote">', '<section class="mode"><h2>Online', '<div class="modes9">'); html = swap(html, '<div class="row"><button id="bHelp">', '</div><div class="row"><button id="bHelp">')
main = swap(main, '<b></b><i></i><em hidden></em>`; ', '<b></b><i></i><em hidden></em><u>${d.n}</u>`; ')
# real smoke, fire and dust in the place of little balls
core = swap(core, "add(x, y, z, vx, vy, vz, r, col, life, kind = 0) { if", "add(x, y, z, vx, vy, vz, r, col, life, kind = 0) { if (kind === 0 || kind === 3) return cloud9(x, y, z, vx, vy, vz, r, col, life, kind); if")
i = core.index("boom(x, y, z, r) { this.puff("); j = core.index("snd.boom(); },", i); core = core[:i] + "boom(x, y, z, r) { blast9(x, y, z, r); this.stars(x, y + .5, z, 5); shake(.35); " + core[j:]
i = core.index("splash(x, y, z) { this.puff("); j = core.index("this.add(", i); core = core[:i] + "splash(x, y, z) { splash9(x, y, z); " + core[j:]
html = pc.words(html).replace('</body>', '<style>' + me('desk.css') + '</style></body>'); main = pc.words(main)
open(O + 'three.js.txt', 'w').write(r('js/three.min.js')); open(O + 'page.html.txt', 'w').write(html)
open(O + 'game.js.txt', 'w').write('"use strict";\nconst PIECES = ' + pieces + ';\n' + '\n'.join([core, me('stage.js'), rum, war, road, net, main, me('hooks.js')])); print('built', len(html))
