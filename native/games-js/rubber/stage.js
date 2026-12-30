/* Rubber Regime on Godot's stage: the game keeps drawing its simple shapes, and Godot gets their numbers. This stands in for art.js and look.js. */
const HOST = true, LOOK = { sun: new THREE.Vector3(.47, .78, .42).normalize(), u: { uT: { value: 0 }, uF: { value: 1000 } }, level: 0 };
const lite = () => false, pretty = (m, o = {}) => { m.fx = { f: 'plain', grain: o.grain || '' }; return m; };
let meshN = 0; const hex = c => '#' + (c & 0xffffff).toString(16).padStart(6, '0'), v3 = v => [v.x, v.y, v.z];
const Art = {
  on: true, have: true, busy: false, load() { }, want: () => true, cull() { }, sky() { }, M: PIECES,
  what(col) { return col === PAL.wood || col === 0xd29a55 || col === 0x9a6a45 ? 2 : col === PAL.steel || col === 0x6b5b7c || col === 0xc9cedb ? 3 : 1; },
  land(m, o) { m.fx = { f: 'land', a: o.a, b: o.b, c: o.c, pick: o.pick, hue: o.hue ?? .6, pure: o.pure ?? .3, bump: o.bump || 1 }; return m; },
  laid(m, name, tile, size, k = 1) { m.fx = { f: 'laid', name, tile, size, k }; return m; },
  scatter(kinds, L, size, o = {}) {
    if (!L.length) return; const V = kinds.flatMap(k => this.M[k].slice(0, k === 'bermuda' ? 3 : 99).map((p, i) => [k, i, p[0], p[1]])), B = new Map(); L.forEach((e, i) => { const v = (i * 7919 + (i >> 3)) % V.length, [n, p, h, r] = V[v], k = size / (o.wide ? r : h) * (e.s || 1); let b = B.get(v); if (!b) B.set(v, b = { n, p, h, r, x: [] }); b.x.push(+e.x.toFixed(3), +(e.y - (o.sink || 0) * (e.s || 1)).toFixed(3), +e.z.toFixed(3), +(e.ry || 0).toFixed(2), +k.toFixed(4)); });
    for (const b of B.values()) cmd('plants', b.n, b.p, b.x, { cell: o.cell || 60, shadow: o.shadow !== false, leaf: (o.leaf || []).map(hex), tint: (o.tint || []).map(hex), h: b.h, r: b.r });
  }
};
/* meshes that belong to a place are handed over once */
const send = m => {
  if (m.water) return; const n = 'mesh' + (++meshN) + '_', g = m.geometry, A = g.attributes, L = [].concat(m.material), d = { n, at: v3(m.position), g: g.groups.map(q => [q.start, q.count, q.materialIndex]), m: L.map(k => ({ ...k.fx, cl: hex(k.color ? k.color.getHex() : 0xffffff), map: k.map ? k.map.paint : '', vc: !!k.vertexColors, two: k.side === THREE.DoubleSide })) };
  globalThis[n + 'p'] = A.position.array instanceof Float32Array ? A.position.array : Float32Array.from(A.position.array); globalThis[n + 'n'] = Float32Array.from(A.normal.array); if (A.uv) globalThis[n + 'u'] = Float32Array.from(A.uv.array); if (A.color) globalThis[n + 'c'] = Float32Array.from(A.color.array); if (g.index) globalThis[n + 'i'] = Float32Array.from(g.index.array); cmd('mesh', d);
};
globalThis.meshTaken = n => { for (const k of 'pnuci') delete globalThis[n + k]; };
const water = (y, deep, size = 5200) => { const m = new THREE.Object3D(); m.water = 1; m.position.y = y; cmd('water', y, hex(deep), size); return m; };
const Sky = { init() { } }, Post = { init() { }, size() { }, draw() { } }, Pace = { l: [], tick() { } }, Meter = { add() { }, flip() { cmd('meter'); } }; G.detail = () => { G.size(); };
/* o: zen, sunC, sun [x,y,z], clouds, hills, stars, city, hillC */
G.air = (sky, near, far, o = {}) => { LOOK.sun.set(...(o.sun || [.47, .78, .42])).normalize(); LOOK.u.uF.value = far; G.span = 0; cmd('air', { sky: hex(sky), near, far, zen: hex(o.zen === undefined ? 0x4f86b4 : o.zen), sunC: hex(o.sunC === undefined ? 0xfff0d0 : o.sunC), sun: v3(LOOK.sun), pic: o.pic || '', clouds: o.clouds === undefined ? .8 : o.clouds, hills: o.hills || 0, hillC: hex(o.hillC || 0x6a7f9a), stars: o.stars || 0, city: o.city || 0 }); };
const Eye = {
  a: { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 42 }, b: { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 42 }, cut: true, still: new THREE.PerspectiveCamera(42, 1, .3, 3000),
  save() { const { a, b } = this, c = G.cam; [this.a, this.b] = [b, a]; a.p.copy(c.position); a.q.copy(c.quaternion); a.f = c.fov; if (this.cut || a.p.distanceToSquared(b.p) > 900) { b.p.copy(a.p); b.q.copy(a.q); b.f = a.f; this.cut = false; } },
  mix(k) { const { a, b } = this, c = G.cam; c.position.lerpVectors(a.p, b.p, k); c.quaternion.slerpQuaternions(a.q, b.q, k); G.fov(lerp(a.f, b.f, k)); c.updateMatrixWorld(); },
  hold() { const s = this.still, b = this.b; s.position.copy(b.p); s.quaternion.copy(b.q); s.fov = b.f; s.aspect = G.cam.aspect; s.near = G.cam.near; s.far = G.cam.far; s.updateProjectionMatrix(); s.updateMatrixWorld(); G.pc = s; }
};
G.fov = f => { if (Math.abs(G.cam.fov - f) > .001) { G.cam.fov = f; G.cam.updateProjectionMatrix(); } };
G.wide = (add = 0) => { const a = G.cam.aspect, t = Math.tan((SET.fov + add) * Math.PI / 360); return clamp(Math.atan(t * Math.min(1, (16 / 9 / a) ** .35) * (a < 1.2 ? 1.25 : 1)) * 360 / Math.PI, 30, 100); };
/* one frame, for Godot: what the camera, the lights and the lists of shapes are */
globalThis.frame9 = () => { const c = G.cam, l = G.lamp, s = G.li || [0, 0, 0, 40], m = G.mode; return [c.position.x, c.position.y, c.position.z, c.quaternion.x, c.quaternion.y, c.quaternion.z, c.quaternion.w, c.fov, G.k || 0, s[0], s[1], s[2], s[3], G.sun.intensity, G.sun.color.getHex(), G.hemi.intensity, l.intensity, ...v3(l.position), ...v3(l.target.position), G.time, statV, m instanceof War ? 1 : m instanceof Road ? 2 : 0, m instanceof War && m.ctrl ? 1 : 0, SET.sfx, SET.mus]; };
globalThis.faceOf = (f, w) => /dela/i.test(f) ? 'dela' : +w >= 700 || w === 'bold' ? 'rubik700' : +w >= 600 ? 'rubik600' : 'rubik400';

/* smoke, fire and dust, moved by the engine: layer 0 is smoke, layer 1 fire and sparks */
const LC9 = new Map(), c9 = c => { let q = LC9.get(c); if (!q) { const f = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; q = [f((c >> 16 & 255) / 255), f((c >> 8 & 255) / 255), f((c & 255) / 255)]; LC9.set(c, q); } return q; };
let many9 = 1; globalThis.setmany9 = v => { many9 = v; }; const R9 = (a, b) => a + Math.random() * (b - a), put9 = (l, x, y, z, vx, vy, vz, r, r2, c, life, a, g, drag) => { if (many9 < 1 && Math.random() > many9) return; const q = c9(c); globalThis.puff(l, x, y, z, vx, vy, vz, r, r2, q[0], q[1], q[2], life, a, g, drag); };
const cloud9 = (x, y, z, vx, vy, vz, r, col, life, kind) => { const hot = col === 0xffe08a || col === 0xffc52e || col === 0xff8a2b; if (kind === 3) return put9(0, x, y, z, vx, vy, vz, r * .8, r * 3.4, col, life * 1.7, col === 0xffffff ? .5 : .85, -.3, .5); put9(hot ? 1 : 0, x, y, z, vx, vy, vz, r * .8, r * (hot ? .4 : 2.3), col, life * (hot ? .9 : 1.35), hot ? 1.6 : .8, hot ? 3 : 1.2, 1.9); };
const blast9 = (x, y, z, r) => {
  const k = Math.max(.7, Math.min(3, r / 3.2)), T = Math.PI * 2; cmd('flash', x, y + 1.2, z, k); put9(1, x, y + .5 * k, z, 0, 0, 0, 1.2 * k, 2.3 * k, 0xfff0c8, .12, 3, 0, 0);
  for (let i = 0; i < 9 + 5 * k; i++) { const a = R9(0, T), v = R9(.5, 4.2) * k; put9(1, x + Math.cos(a) * .4 * k, y + R9(.2, 1) * k, z + Math.sin(a) * .4 * k, Math.cos(a) * v, R9(1, 5.5) * k, Math.sin(a) * v, .5 * k, R9(1.2, 2) * k, i % 3 ? 0xff9a35 : 0xffd27a, R9(.4, .85), 2.4, -1, 2.6); }
  for (let i = 0; i < 8 + 5 * k; i++) { const a = R9(0, T), v = R9(.3, 2.2) * k; put9(0, x + Math.cos(a) * .5 * k, y + R9(.5, 1.6) * k, z + Math.sin(a) * .5 * k, Math.cos(a) * v, R9(1.2, 4) * k, Math.sin(a) * v, .6 * k, R9(1.7, 3) * k, i % 3 ? 0x37312f : 0x6b605a, R9(1.3, 2.7), .85, -.35, 1.3); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * T + R9(-.2, .2), v = R9(5, 9) * k; put9(0, x, y + .15, z, Math.cos(a) * v, R9(.2, .9), Math.sin(a) * v, .4 * k, R9(1.1, 1.8) * k, 0xcdb48c, R9(.7, 1.3), .5, -.1, 3); }
  for (let i = 0; i < 14 + 8 * k; i++) { const a = R9(0, T), v = R9(3, 12) * Math.sqrt(k); put9(1, x, y + .4, z, Math.cos(a) * v, R9(4, 13) * Math.sqrt(k), Math.sin(a) * v, .11, .03, i % 2 ? 0xffb24a : 0xffe2a0, R9(.5, 1.1), 3, 16, .3); }
};
const splash9 = (x, y, z) => { const T = Math.PI * 2; for (let i = 0; i < 22; i++) { const a = R9(0, T), v = R9(.6, 3.4); put9(0, x + Math.cos(a) * .4, y, z + Math.sin(a) * .4, Math.cos(a) * v, R9(4, 9.5), Math.sin(a) * v, .16, R9(.45, .9), 0xeafcff, R9(.6, 1.1), .85, 13, .4); } for (let i = 0; i < 12; i++) { const a = i / 12 * T; put9(0, x, y + .1, z, Math.cos(a) * 4, .4, Math.sin(a) * 4, .3, 1.1, 0xf4ffff, .9, .6, 0, 2.4); } };
