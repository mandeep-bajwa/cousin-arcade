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
