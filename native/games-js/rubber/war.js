/* War: build a base, haul scrap, throw the other army off the island. */
const cellOf = (x, z) => { const i = clamp(Math.floor(x / CS) + GW / 2, 0, GW - 1), j = clamp(Math.floor(z / CS) + GH / 2, 0, GH - 1); return j * GW + i; };
const cx = c => (c % GW - GW / 2 + .5) * CS, cz = c => ((c / GW | 0) - GH / 2 + .5) * CS;

const UT = {
  lug: { n: 'Lugger', c: 75, t: 5, at: 'hq', hp: 70, sp: 4.6, s: .95, hat: 2, hatCol: PAL.yel, d: 'Carries scrap crates home. Drops them when punched.' },
  bru: { n: 'Bruiser', c: 100, t: 5, at: 'gym', hp: 110, sp: 5, s: 1, hat: 4, hatCol: PAL.ink, d: 'Punches, grabs the knocked out, and throws them off the island.' },
  sli: { n: 'Slinger', c: 150, t: 6, at: 'gym', hp: 75, sp: 4.6, s: .95, hat: 5, hatCol: PAL.cream, d: 'Lobs bricks from range. Folds up close.' },
  big: { n: 'Big Lad', c: 350, t: 11, at: 'gym', need: 'gar', hp: 380, sp: 3.6, s: 1.55, tough: 260, power: 2.6, hat: 6, hatCol: PAL.steel, d: 'Belly slams flatten whole crowds. Needs a Garage.' },
  bik: { n: 'Biker', c: 250, t: 8, at: 'gar', hp: 130, sp: 12, s: 1, hat: 1, hatCol: PAL.cream, d: 'Fast. Rams people flat, best against slingers and luggers.' },
  tnk: { n: 'Pudding tank', c: 550, t: 14, at: 'gar', hp: 480, sp: 4.2, r: 2, d: 'Shells send entire squads flying. Weak to a mob up close.' },
  med: { n: 'Medic', c: 125, t: 6, at: 'gym', hp: 85, sp: 5.2, s: .95, hat: 2, hatCol: PAL.cream, power: .6, d: 'Patches up the hurt and wakes the knocked out. Takes no part in the fighting.' },
  pop: { n: 'Popper', c: 175, t: 7, at: 'gym', hp: 60, sp: 7, s: .9, hat: 1, hatCol: PAL.tom, d: 'Runs at the enemy and bursts. Bursts when knocked over too, so hit him from afar.' },
  fix: { n: 'Fixer', c: 200, t: 7, at: 'gar', hp: 85, sp: 5, s: .95, hat: 2, hatCol: 0xff8a2b, power: .7, d: 'Mends buildings and vehicles close by.' },
  dzr: { n: 'Dozer', c: 500, t: 12, at: 'gar', hp: 620, sp: 6, r: 2, d: 'Shoves whole squads off the edge and knocks buildings down. Needs to get close.' },
  cat: { n: 'Catapult', c: 600, t: 14, at: 'gar', hp: 260, sp: 3.4, r: 2, d: 'Outranges Slap towers and wrecks bases. Helpless when anyone gets near.' },
  blp: { n: 'Blimp', c: 650, t: 15, at: 'gar', need: 'gym', hp: 240, sp: 5.4, r: 2, d: 'Flies over water and drops anvils. Only Slingers and Slap towers can reach it.' }
};
const BT = {
  hq: { n: 'Headquarters', c: 0, w: 8, d: 8, hp: 2600, pw: 20, h: 6 },
  boi: { n: 'Boiler', c: 250, t: 6, w: 5, d: 5, hp: 600, pw: 50, h: 5, t2: 'Makes 50 power.' },
  dep: { n: 'Scrap depot', c: 400, t: 9, w: 6, d: 5, hp: 800, pw: -10, h: 3, t2: 'Drop off point. Arrives with a free Lugger.' },
  gym: { n: 'Gym', c: 300, t: 8, w: 7, d: 6, hp: 900, pw: -15, h: 4, t2: 'Trains Bruisers, Slingers and Big Lads.' },
  gar: { n: 'Garage', c: 700, t: 13, w: 7, d: 7, hp: 1000, pw: -25, h: 4, need: 'gym', t2: 'Bikers, tanks and Highway raids. Needs a Gym.' },
  tow: { n: 'Slap tower', c: 350, t: 8, w: 3, d: 3, hp: 650, pw: -15, h: 6, need: 'gym', t2: 'A spring loaded glove that punches intruders. Needs a Gym.' },
  sil: { n: 'Fist silo', c: 1500, t: 22, w: 6, d: 6, hp: 900, pw: -45, h: 6, need: 'gar', t2: 'Charges the Big Fist from the sky. Needs a Garage.' }
};
/* what a unit throws: how wide, how hard, how far people fly, and what it does to a building */
const BANG = { shell: [3.4, 48, 13, 60], bowl: [4.2, 52, 14, 165], drop: [3, 42, 10, 95] }, SHOT = ['brick', 'shell', 'bowl', 'drop'], VEH = { tnk: 1, dzr: 1, cat: 1, blp: 1 }, AIR = { sli: 1 }, SEE = { tnk: 15, sli: 15, cat: 25, blp: 16, pop: 13 }, OLDU = ['lug', 'bru', 'sli', 'big', 'bik', 'tnk'], sd = t => t & 1; // armies 0 and 2 are one side, 1 and 3 the other
const TEAM = [{ n: 'Tomato Front', c: PAL.tom, css: '#f0432c', k: 0xb92a18 }, { n: 'Plum Directorate', c: PAL.vio, css: '#8a6cff', k: 0x452ca8 }, { n: 'Mustard Guard', c: 0xf5a51f, css: '#f5a51f', k: 0xb36b08 }, { n: 'Blueberry Bureau', c: 0x2f8fe8, css: '#2f8fe8', k: 0x1a559c }];
const DIFF = [{ n: 'Recruit', inc: 2, wave: 120, start: 500, fist: 0 }, { n: 'Sergeant', inc: 5, wave: 80, start: 1000, fist: 150 }, { n: 'Commissar', inc: 10, wave: 62, start: 1500, fist: 110 }];

/* the shapes themselves are made by bake/toys.py, in this order */
const TOY = {}; ['hq', 'boi', 'dep', 'gym', 'gar', 'tow', 'towH', 'glv', 'sil', 'fist', 'tnk', 'tnkT', 'tnkG', 'dzr', 'dzrB', 'cat', 'catT', 'catA', 'blp', 'bik', 'whl'].forEach((k, i) => TOY[k] = i);
function drawBuilding(d, k, x, z, tm, o = {}) {
  const c = TEAM[tm].c, q = o.sq || 0, up = o.rise === undefined ? 1 : o.rise, t = G.time, sy = Math.max(.02, up) * (1 - q * .22), sx = 1 + q * .1, st = 0x8b93a8;
  d.flash = o.fl || 0; d.f = frame(x, 0, z, 0, 0, 0, sx, sy, sx); d.toy(TOY[k], 0, 0, 0, 0, c);
  if (k === 'hq') { d.mt = 0; for (let i = 0; i < 5; i++) { const w = Math.sin(t * 4 - i * .9) * .05 * (i + 1); d.box(.2 + i * .34, 8.55, w, .36, .92, .05, Math.sin(t * 4 - i * .9 - .6) * .3, c); } }
  if (k === 'boi' && o.low) { d.glow = 2; d.sph(-.7, 3.95, 0, .2, Math.sin(t * 8) > 0 ? 0xff3020 : 0x501010); d.glow = 1; }
  if (k === 'tow') { const y = o.yaw || 0, e = o.ext || 0, S = Math.sin(y), C = Math.cos(y), L = .9 + e * (o.len || 4.5), dy = -e * 2.8; d.toy(TOY.towH, 0, 3.9, 0, y, c); for (let i = 0; i < 12; i++) { const a = .45 + i / 12 * (L - .6), r = .2 + (i & 1) * .07; d.ell(S * a, 4.32 + dy * a / L, C * a, r, r, .06, y, st); } d.toy(TOY.glv, S * (L + .55), 4.32 + dy, C * (L + .55), y, c, e * .5); }
  if (k === 'sil') d.toy(TOY.fist, 0, 2.05 + (o.ch || 0) * 1.7, 0, 0, c);
  d.f = null; d.flash = 0;
}
function drawTank(d, x, z, yaw, tur, tm, o = {}) {
  const c = TEAM[tm].c, w = o.wob || 0, r = (o.rec || 0) * .7; d.flash = o.fl || 0; d.f = frame(x, o.y || 0, z, yaw, w * .5 + (o.pitch || 0), w * .3); d.toy(TOY.tnk, 0, 0, 0, 0, c);
  d.f = frame(x, o.y || 0, z, tur, w * .7, w * .4); d.toy(TOY.tnkT, 0, 1.28, 0, 0, c, 0, 1 + w * .15); d.toy(TOY.tnkG, 0, 1.78, .72 - r, 0, c, -.08); d.f = null; d.flash = 0;
}

function drawDozer(d, x, z, yaw, tm, o = {}) {
  const c = TEAM[tm].c, up = (o.rec || 0) * .7; d.flash = o.fl || 0; d.f = frame(x, o.y || 0, z, yaw, (o.wob || 0) * .3 + (o.pitch || 0), 0); d.toy(TOY.dzr, 0, 0, 0, 0, c); d.mt = 1; for (const g of [-.95, .95]) d.bar(g, .7, .7, g, .66 + up, 1.85, .2, 0xffc52e, .2); d.mt = 0; d.toy(TOY.dzrB, 0, .74 + up, 2, 0, c, -up * .3); d.f = null; d.flash = 0;
}
function drawCat(d, x, z, yaw, tur, tm, o = {}) {
  const c = TEAM[tm].c, w = o.wob || 0; d.flash = o.fl || 0; d.f = frame(x, o.y || 0, z, yaw, (o.pitch || 0), w * .15); d.toy(TOY.cat, 0, 0, 0, 0, c);
  d.f = frame(x, o.y || 0, z, tur, 0, 0); d.toy(TOY.catT, 0, .9, 0, 0, c); const a = -1.05 + (o.rec || 0) * 1.9, S = Math.sin(a), C = Math.cos(a); d.toy(TOY.catA, 0, 1.45, .1, 0, c, a); if (!(o.rec > .05)) d.sph(0, 1.45 + C * 2.5, .1 + S * 2.5, .4, 0x8a5a3c); d.f = null; d.flash = 0;
}
function drawBlimp(d, x, y, z, yaw, tm, o = {}) {
  const t = G.time; d.flash = o.fl || 0; d.f = frame(x, y + Math.sin(t * 1.7 + x) * .15, z, yaw, (o.pitch || 0), Math.sin(t * 1.3) * .04); d.toy(TOY.blp, 0, 0, 0, 0, TEAM[tm].c);
  const p = t * 22; for (const q of [p, p + 1.571]) d.bar(Math.cos(q) * .62, 1.6 + Math.sin(q) * .62, -2.98, -Math.cos(q) * .62, 1.6 - Math.sin(q) * .62, -2.98, .14, 0x54465e, .05); if (!(o.rec > .1)) { d.sph(0, -.68, .1, .32, 0x2a1836); d.cyl(0, -.5, .1, 0, -.35, .1, .08, 0xc9cedb); } d.f = null; d.flash = 0;
}
/* what the helpers carry, so they can be told from a distance */
function drawKit(d, u) {
  const b = u.b, p = b.p, S = Math.sin(b.yaw), C = Math.cos(b.yaw), x = p[3] - S * .42 * b.s, y = p[4], z = p[5] - C * .42 * b.s; if (b.dead) return; d.mt = 1;
  if (u.k === 'med') { d.box(x, y - .28, z, .62, .56, .3, b.yaw, 0xffffff); d.box(x - S * .16, y - .17, z - C * .16, .4, .13, .06, b.yaw, 0xe0321c); d.box(x - S * .16, y - .3, z - C * .16, .13, .4, .06, b.yaw, 0xe0321c); const hx = p[0], hy = p[1] + .34 * b.s, hz = p[2]; d.box(hx, hy, hz, .5, .09, .17, b.yaw, 0xe0321c); d.box(hx, hy, hz, .17, .09, .5, b.yaw, 0xe0321c); }
  if (u.k === 'fix') { d.box(x, y - .25, z, .55, .42, .3, b.yaw, 0xff8a2b); d.bar(x + C * .2, y, z - S * .2, x + C * .3, y + .75, z - S * .3, .1, 0xc9cedb, .1); d.sph(x + C * .3, y + .8, z - S * .3, .15, 0xc9cedb); }
  if (u.k === 'pop') { const q = .42 + .03 * Math.sin(G.time * 12); d.sph(x - S * .15, y + .05, z - C * .15, q, 0x2a1836); d.cyl(x - S * .15, y + .4, z - C * .15, x - S * .3, y + .68, z - C * .3, .05, 0xd29a55); d.sph(x - S * .3, y + .7, z - C * .3, .1 + .05 * Math.sin(G.time * 30), 0xffd34d); } d.mt = 0;
}

class War {
  constructor(o) {
    Object.assign(this, { diff: 1, tm: 0, client: false, vs: false, slot: 0, map: 0, n: 2, r9: 0 }, o); if (this.n > 2 && MAPS[this.map].at.length < 4) this.map = 1; useMap(this.map); const N = this.N = [...Array(this.n).keys()]; this.cap = this.n > 2 ? 30 : 46; this.UK = this.r9 ? Object.keys(UT) : OLDU; this.nid = 1; this.pil = new Map(); this.tape = new Tape(.14); this.t = 0; this.units = []; this.blds = []; this.shots = []; this.sel = []; this.groups = {}; this.fists = []; this.ver = 0; this.flows = new Map(); this.D = DIFF[this.diff];
    this.cash = N.map(t => this.cpu(t) ? (sd(t) ? this.D.start : 1200) : 1200); this.builds = N.map(() => null); this.place = null; this.q = N.map(() => ({})); this.cx = -40; this.cz = 24; this.zoom = 44; this.pings = []; this.stats = [0, 1].map(() => ({ ko: 0, sea: 0, lost: 0 })); this.raidAt = 45;
    this.ring = new Ring({ top: 0, ground: (x, z) => land(x, z) ? 0 : VOID, onDead: (b, a) => this.died(b.u, a), onFall: b => this.fell(b.u), onKO: (b, a) => { if (a) this.stats[sd(a.team)].ko++; }, extra: (a, x, z, k) => this.smack(a, x, z, k), solid: b => this.solid(b), cares: b => this.hears(b.x, b.z) || Net.host });
    this.nodes = MAP.nodes.map(n => ({ x: n[0], z: n[1], a: n[2], m: n[2], seed: Math.random() * 9 }));
    this.block = new Uint8Array(GW * GH); this.edges = []; this.near = new Uint8Array(GW * GH);
    for (let c = 0; c < GW * GH; c++) { const x = cx(c), z = cz(c); if (!land(x, z, .9)) this.block[c] = 2; } for (let c = 0; c < GW * GH; c++) if (!this.block[c]) { const i = c % GW, j = c / GW | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = (j + b) * GW + i + a; if (i + a < 0 || i + a >= GW || j + b < 0 || j + b >= GH || this.block[n] === 2) { this.near[c] = 1; this.edges.push([cx(c), cz(c), a, b]); break; } } }
    this.terrain(); const at = MAP.at, B = t => t < this.n; this.cx = at[this.tm][0] * .87; this.cz = at[this.tm][1] * .87; if (this.client) { this.hq = N.map(t => ({ x: at[t][0], z: at[t][1] })); return; }
    this.hq = []; for (const t of N) { const [x, z] = at[t], s = x < 0 ? 1 : -1, w = z < 0 ? -1 : 1, H = this.hq[t] = this.addB('hq', t, x, z, true); this.addB('boi', t, x - 9 * s, z - 6 * w, true); for (let i = 0; i < 3; i++) this.addU('lug', t, x + (5 + i * 1.5) * s, z + 6 * w);
      /* somebody to jump into for everyone on the bigger side */ for (let i = 0; i < Math.max(3, this.most || 0); i++) this.addU('bru', t, x + (7 - (i / 4 | 0) * 1.8) * s, z + (-3 + i % 4 * 1.6) * w); }
    this.ais = N.map(tm => ({ tm, t: 4 + tm * .37, wave: this.D.wave * (sd(tm) ? 1 : .8) + tm * 6, n: 0, list: this.diff ? ['dep', 'gym', 'boi', 'tow', 'gar', 'dep', 'boi', 'tow', 'gym', 'sil', 'boi', 'tow', 'tow'] : ['gym', 'boi', 'dep', 'tow', 'boi', 'gar'], train: 0 }));
  }
  /* whose army somebody has, and whether the computer runs an army */
  arm(p) { return p.ar === undefined || this.n < 3 ? p.tm : p.ar; }
  cpu(t) { return Net.on ? !Net.players.some(p => this.arm(p) === t) : t !== 0; }
  opts() { return { diff: this.diff, vs: this.vs, map: this.map, n: this.n, r9: this.r9 }; }
  foes(t) { return this.N.filter(a => sd(a) !== sd(t)); }
  /* a seat for somebody who comes in late: the army on their side with the fewest people */
  seat(p) { if (this.n < 3) return p.tm; const c = this.N.filter(t => sd(t) === p.tm).map(t => [Net.players.filter(q => q !== p && q.ar === t).length, t]).sort((a, b) => a[0] - b[0]); return c[0][1]; }
  hears(x, z) { const c = this.ctrl; return Math.hypot(x - (c ? c.x : this.cx), z - (c ? c.z : this.cz)) < (c ? 80 : this.zoom * 1.3); }
  say(tm, t, bad, s) { Net.say(p => tm < 0 || this.arm(p) === tm, t, bad, s); }
  terrain() {
    const real = Math.random; let sd = 4711; Math.random = () => (sd = (sd * 16807) % 2147483647) / 2147483647; try { this.terrain2(); } finally { Math.random = real; }
  }
  terrain2() {
    useMap(this.map); if (MAP.pal) return this.terrain3();
    G.clear(0xa9dfe4, 180, 1500, { zen: 0x2f8fd0, sun: [.5, .72, .46], pic: 'beach', clouds: .9, hills: .2, hillC: 0x5f9fa6 }); const W = G.world, sh = new THREE.Shape(); for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU, r = edgeR(a); sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, -Math.sin(a) * r); }
    for (const p of PITS) { const h = new THREE.Path(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU; h[i ? 'lineTo' : 'moveTo'](p[0] + Math.cos(a) * p[2], -p[1] + Math.sin(a) * p[3]); } sh.holes.push(h); }
    const g = new THREE.ExtrudeGeometry(sh, { depth: 9, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, -9, 0); const P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getY(i) < -5) { P.setX(i, P.getX(i) * .95); P.setZ(i, P.getZ(i) * .95); } g.computeVertexNormals();
    const tex = canvasTex(768, 570, (c, w, h) => { c.scale(.25, .25); w = 3072; h = 2280;  c.scale(2, 2); w /= 2; h /= 2;
      const X = x => (x + 70) / 140 * w, Z = z => (z + 52) / 104 * h; c.fillStyle = '#a5d6a0'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { c.fillStyle = pick(['#98cc95', '#b3dfaa', '#9fd29b']); c.beginPath(); c.ellipse(rnd(0, w), rnd(0, h), rnd(12, 60), rnd(8, 34), rnd(0, 3), 0, 7); c.fill(); }
      c.lineCap = 'round'; c.lineJoin = 'round'; for (const [col, wd] of [['#d2b78a', 58], ['#e6cfa2', 44]]) { c.strokeStyle = col; c.lineWidth = wd; for (const s of [1, -1]) { c.beginPath(); c.moveTo(X(-46 * s), Z(27 * s)); c.quadraticCurveTo(X(-22 * s), Z(6 * s), X(0), Z(0)); c.stroke(); c.beginPath(); c.moveTo(X(-46 * s), Z(27 * s)); c.quadraticCurveTo(X(-34 * s), Z(42 * s), X(0), Z(40 * s)); c.quadraticCurveTo(X(34 * s), Z(38 * s), X(45 * s), Z(8 * s)); c.lineTo(X(46 * s), Z(-22 * s)); c.stroke(); } }
      c.fillStyle = '#e6cfa2'; for (const s of [1, -1]) { c.beginPath(); c.ellipse(X(-47 * s), Z(27 * s), 130, 110, 0, 0, 7); c.fill(); } c.beginPath(); c.ellipse(X(0), Z(0), 80, 66, 0, 0, 7); c.fill();
      c.strokeStyle = '#f6ecc8'; c.lineWidth = 16; c.beginPath(); for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU, r = edgeR(a) - .5; c.lineTo(X(Math.cos(a) * r), Z(Math.sin(a) * r)); } c.stroke(); for (const p of PITS) { c.beginPath(); c.ellipse(X(p[0]), Z(p[1]), (p[2] + .5) / 140 * w, (p[3] + .5) / 104 * h, 0, 0, 7); c.stroke(); }
      for (let i = 0; i < 700; i++) { c.fillStyle = pick(['#86bd86', '#fff1d6', '#c8e8bd', '#7db37f']); c.fillRect(rnd(0, w), rnd(0, h), 1.6, 1.6); }
    });
    tex.paint = 'war'; const uv = g.attributes.uv; for (let i = 0; i < P.count; i++) uv.setXY(i, (P.getX(i) + 70) / 140, 1 - (P.getZ(i) + 52) / 104);
    const lay = { a: ['grass', 3.2], b: ['mud', 6], c: ['cliff', 11], pick: 'smoothstep(-.06,.08,q.r-q.g)*1.1', pure: .28, bump: 1.2 }, m = new THREE.Mesh(g, Art.on ? [Art.land(pretty(new THREE.MeshPhongMaterial({ map: tex, shininess: 3 }), { rim: 0 }), lay), Art.land(pretty(new THREE.MeshPhongMaterial({ color: 0xd09a78, shininess: 4 }), { rim: .05 }), { ...lay, pure: .5 })] : [pretty(new THREE.MeshPhongMaterial({ map: tex, shininess: 4 }), { grain: 'ground', rim: 0 }), pretty(new THREE.MeshPhongMaterial({ color: 0xd08a62, shininess: 4 }), { grain: 'rock', rim: .1 })]); m.receiveShadow = true; W.add(m); tex.paint = 'war'; this.mapImg = tex.image;
    W.add(water(-13, 0x12869a));
    const st = G.stat; if (Art.on) { this.wild(st); st.end(); return; } let n = 0; for (let i = 0; i < 1500 && n < 95; i++) { const x = rnd(-60, 60), z = rnd(-44, 44); if (!land(x, z, 1.2) || Math.hypot(Math.abs(x) - 46, z + Math.sign(x) * 27) < 20 && x * z < 0 || this.nodes && this.nodes.some(o => Math.hypot(o.x - x, o.z - z) < 7) || Math.abs(z) < 5 || land(x, z, 5) && Math.random() < .75) continue; n++; const s = rnd(.7, 1.25), k = Math.random(); if (k < .6) { st.post(x, 0, z, .18 * s, 1 * s, 0x9a6a45); st.cone(x, .7 * s, z, 1.15 * s, 1.7 * s, 0x3f9a76); st.cone(x, 1.6 * s, z, .85 * s, 1.5 * s, 0x56b388); } else if (k < .85) { st.sph(x, .15, z, .55 * s, 0xb7b2c4); st.sph(x + .5 * s, .1, z + .2, .35 * s, 0xa29cb4); } else { st.sph(x, .35 * s, z, .6 * s, 0x6cc08f); st.sph(x + .4, .3, z + .3, .4 * s, 0x82d0a0); } }
    for (let i = 0; i < 30; i++) { const a = rnd(0, TAU), r = rnd(95, 170); st.sph(Math.cos(a) * r, -13.5, Math.sin(a) * r, rnd(1.5, 5), pick([0xc07a56, 0xa5d6a0, 0xb7b2c4])); }
    /* far islands, and grass, flowers and pebbles underfoot */
    for (let i = 0; i < 22; i++) { const a = i / 22 * TAU + rnd(-.1, .1), r = rnd(230, 760), x = Math.cos(a) * r, z = Math.sin(a) * r, s = rnd(10, 30); for (let j = 0; j < 5; j++) { const X = x + rnd(-s, s) * 1.3, Z = z + rnd(-s, s), e = s * rnd(.5, 1); st.ell(X, -14, Z, e * 1.3, e * .3, e * 1.05, 0, pick([0xb5805e, 0xc99a70])); st.ell(X, -14, Z, e * 1.02, e * rnd(.55, .95), e * .84, 0, pick([0x7dbb86, 0x5fa878])); } }
    for (let i = 0; i < (lite() ? 0 : 5200); i++) { const x = rnd(-62, 62), z = rnd(-46, 46); if (!land(x, z, 1) || Math.hypot(Math.abs(x) - 47, z + Math.sign(x) * 27) < 9 && x * z < 0 || Math.hypot(x, z) < 7) continue; const k = Math.random(), s = rnd(.7, 1.3); if (k < .8) for (let j = 0; j < 3; j++) st.cone(x + rnd(-.16, .16), -.02, z + rnd(-.16, .16), .035 * s, rnd(.18, .4) * s, pick([0x6fb27b, 0x5aa06c, 0x86c48a, 0x4f9465])); else if (k < .9) { st.cone(x, -.02, z, .025, .3 * s, 0x5aa06c); st.sph(x, .32 * s, z, .07 * s, pick([0xfff1d6, 0xffc52e, 0xff8fb0])); } else st.sph(x, 0, z, .09 * s, pick([0xb7b2c4, 0x9b93ad])); } st.end();
  }
  terrain3() {
    const M = MAP, K = { day: [0xa9dfe4, 180, 1500, { zen: 0x2f8fd0, sun: [.5, .72, .46], pic: 'beach', clouds: .9, hills: .2, hillC: 0x5f9fa6 }], snow: [0xd4ecf6, 150, 1100, { zen: 0x6fa8d6, sun: [.45, .62, .5], pic: 'clouds', clouds: .9, hills: .4, hillC: 0x9fb8cc }], sunset: [0xf2c9a0, 180, 1500, { zen: 0x5a78b8, sunC: 0xffd2a0, sun: [.62, .5, .42], pic: 'sunset', clouds: .8, hills: .3, hillC: 0xa87868 }], dusk: [0xf0c4a8, 180, 1500, { zen: 0x6a74b4, sunC: 0xffdcb0, sun: [.55, .56, .4], pic: 'dusk', clouds: .8, hills: .2, hillC: 0x7a7f9a }] }[M.sky]; G.clear(...K);
    const paint = { paint: 'war' + this.map }, lay = { a: M.lay.slice(0, 2), b: M.lay.slice(2, 4), c: ['cliff', 11], pick: M.pick, pure: M.pure, bump: 1.2 }, top = Art.land(pretty(new THREE.MeshPhongMaterial({ map: paint }), { rim: 0 }), lay), side = Art.land(pretty(new THREE.MeshPhongMaterial({ color: M.col }), { rim: .05 }), { ...lay, pure: .5 });
    const piece = (p, holes) => { const sh = new THREE.Shape(), n = p[2] > 30 ? 200 : 90; for (let i = 0; i <= n; i++) { const a = i / n * TAU, r = edgeR(a, p); sh[i ? 'lineTo' : 'moveTo'](p[0] + Math.cos(a) * r, -p[1] - Math.sin(a) * r); } for (const q of holes) { const h = new THREE.Path(); for (let i = 0; i <= 72; i++) { const a = i / 72 * TAU; h[i ? 'lineTo' : 'moveTo'](q[0] + Math.cos(a) * q[2], -q[1] + Math.sin(a) * q[3]); } sh.holes.push(h); }
      const g = new THREE.ExtrudeGeometry(sh, { depth: 9, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, -9, 0); const P = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < P.count; i++) { if (P.getY(i) < -5) { P.setX(i, p[0] + (P.getX(i) - p[0]) * .95); P.setZ(i, p[1] + (P.getZ(i) - p[1]) * .95); } } g.computeVertexNormals(); for (let i = 0; i < P.count; i++) uv.setXY(i, (P.getX(i) + HX + 8) / (2 * HX + 16), 1 - (P.getZ(i) + HZ + 6) / (2 * HZ + 12)); G.world.add(new THREE.Mesh(g, [top, side])); };
    for (const p of PARTS) piece(p, PITS.filter(q => onPart(p, q[0], q[1], 0))); for (const p of ISLES) piece(p, []); G.world.add(water(-13, M.sea)); const st = G.stat; st.mt = 1;
    /* bridges: planks on beams, no railings */
    for (const b of BRIDGES) { const f = b[2] >= b[3], L = f ? b[2] : b[3], W = f ? b[3] : b[2], at = (a, o) => f ? [b[0] + a, b[1] + o] : [b[0] + o, b[1] + a]; for (let i = -L / 2 + .5; i < L / 2; i += 1) { const [x, z] = at(i, 0); if (this.hides(x, z, W)) continue; const w = W + rnd(-.3, .3); st.box(x, -.25 + rnd(0, .04), z, f ? .92 : w, .3, f ? w : .92, rnd(-.02, .02), pick([0xb9793f, 0xc98a4c, 0xa96c38, 0xd29a55])); } for (const o of [-W / 2 + .8, W / 2 - .8]) { const [x, z] = at(0, o); st.box(x, -.9, z, f ? L : .5, .6, f ? .5 : L, 0, 0x7a4e2c); for (let i = -L / 2 + 5; i < L / 2 - 3; i += 7) { const [x, z] = at(i, o); if (!this.hides(x, z, 1)) st.post(x, -15, z, .38, 14.4, 0x7a4e2c); } } }
    st.mt = 0; this.wild(st); st.end();
  }
  /* whether real ground, not a bridge, is here */
  hides(x, z, w) { const s = BRIDGES; BRIDGES = []; const r = land(x, z, w > 2 ? 2 : .5); BRIDGES = s; return r; }
  /* the island with real trees, rocks and undergrowth */
  wild(st) {
    const tr = [], rk = [], sh = [], gr = [], fl = [], T = MAP.trees || [['island1', 'small', 'island2'], 4.6], big = HX * HZ / 2852, base = (x, z) => MAP.at.some(a => Math.hypot(a[0] - x, a[1] - z) < 19) || onBridge(x, z), node = (x, z, r) => this.nodes && this.nodes.some(o => Math.hypot(o.x - x, o.z - z) < r); let n = 0;
    for (let i = 0; i < 2600 * big && n < 150 * big; i++) { const x = rnd(-HX + 2, HX - 2), z = rnd(-HZ + 2, HZ - 2); if (!land(x, z, 1.2) || base(x, z) || node(x, z, 7) || Math.abs(z) < 5 || land(x, z, 5) && Math.random() < .75) continue; n++; let k = Math.random(); if (MAP.sky === 'sunset' && k < .3) k = .6; if (MAP.sky === 'snow' && k > .75) k = .3; const e = { x, y: 0, z, ry: rnd(0, 6), s: rnd(.7, 1.25) }; (k < .5 ? tr : k < .75 ? rk : sh).push(e); }
    Art.scatter(T[0], tr, T[1], { leaf: [0xffffff, 0xe6ffd0, 0xfff2c8], cell: 40 }); Art.scatter(['boulder3', 'boulder4', 'boulder6', 'moss1'], rk, .85, { wide: 1, sink: .12, cell: 40 }); Art.scatter(['shrub2', 'shrub4'], sh, 1.25, { cell: 40 });
    const lush = MAP.grass === undefined ? 1 : MAP.grass; for (let i = 0; i < 6200 * big * lush; i++) { const x = rnd(-HX, HX), z = rnd(-HZ, HZ); if (!land(x, z, .8) || base(x, z) && Math.random() < .8 || Math.hypot(x, z) < 7) continue; (Math.random() < .93 ? gr : fl).push({ x, y: -.02, z, ry: rnd(0, 6), s: rnd(.7, 1.4) }); }
    Art.scatter(['bermuda'], gr, .2, { shadow: false, cell: 16 }); if (lush) Art.scatter(['gazania', 'dandelion', 'periwinkle', 'shrub3'], fl, .42, { shadow: false, cell: 24 });
    const sea = [], isl = [], gn = []; for (let i = 0; i < 46; i++) { const a = rnd(0, TAU), r = rnd(HX + 20, HX + 108); sea.push({ x: Math.cos(a) * r, y: -14, z: Math.sin(a) * r * .8, ry: rnd(0, 6), s: rnd(.5, 2.2) }); } Art.scatter(['boulder2', 'boulder5', 'boulder6'], sea, 3, { wide: 1, sink: .8, cell: 200 });
    for (let i = 0; i < 20; i++) { const a = i / 20 * TAU + rnd(-.1, .1), r = rnd(230, 720), x = Math.cos(a) * r, z = Math.sin(a) * r, s = rnd(10, 30); for (let j = 0; j < 4; j++) isl.push({ x: x + rnd(-s, s), y: -14, z: z + rnd(-s, s), ry: rnd(0, 6), s: s * rnd(.6, 1.1) }); for (let j = 0; j < 7; j++) gn.push({ x: x + rnd(-s, s) * .8, y: -14 + s * rnd(.3, .5), z: z + rnd(-s, s) * .8, ry: rnd(0, 6), s: rnd(.8, 1.5) }); } Art.scatter(['boulder2', 'boulder5', 'boulder3'], isl, 1.25, { wide: 1, sink: .25, cell: 400, tint: [0xffffff, 0xd8e8c0] }); Art.scatter(MAP.sky === 'snow' ? ['firA', 'firC'] : ['island1', 'island2'], gn, 9, { cell: 400, shadow: false });
  }
  /* ----- creating and removing things ----- */
  addU(k, tm, x, z, id) {
    const d = UT[k], u = { k, d, tm, x, z, hp: d.hp, max: d.hp, cd: 0, think: rnd(0, .3), order: { k: 'idle' }, id: id || this.nid++ };
    if (VEH[k]) Object.assign(u, { yaw: sd(tm) ? Math.PI : 0, tur: sd(tm) ? Math.PI : 0, wob: 0, rec: 0, fl: 0, v: 0, y: k === 'blp' ? 2 : 0, vy: 0, r: 2 });
    else { const b = u.b = new Body(x, .1, z, { s: d.s, team: sd(tm), col: TEAM[tm].c, vest: k === 'lug' ? PAL.wood : k === 'med' ? 0xffffff : tm === 1 ? PAL.yel : PAL.cream, hat: d.hat, hatCol: d.hatCol, hp: d.hp, tough: d.tough || 100, power: d.power || 1, speed: d.sp, yaw: sd(tm) ? Math.PI : 0 }); b.u = u; b.wantYaw = b.yaw; this.ring.bodies.push(b); if (k === 'bik') Object.assign(u, { bx: x, bz: z, yaw: b.yaw, v: 0, spin: 0, tip: 0 }), b.riding = true; if (k === 'lug') u.order = { k: 'haul' }; }
    this.units.push(u); return u;
  }
  addB(k, tm, x, z, now) {
    const d = BT[k], b = { id: this.nid++, k, d, tm, x, z, hp: now ? d.hp : d.hp * .4, max: d.hp, rise: now ? 1 : .02, sq: 0, fl: 0, yaw: sd(tm) ? 2.4 : -.7, ext: 0, cd: 0, ch: 0, bld: true, rally: [x + (MAP.at[tm][0] < 0 ? 1 : -1) * (d.w / 2 + 3), z + (MAP.at[tm][1] < 0 ? -1 : 1) * (d.d / 2 + 2.5)] };
    for (let c = 0; c < GW * GH; c++) if (Math.abs(cx(c) - x) < d.w / 2 + .4 && Math.abs(cz(c) - z) < d.d / 2 + .4) this.block[c] ||= 1; this.blds.push(b); this.ver++; this.flows.clear(); if (!now) { snd.hit(); shake(.1); if (k === 'dep') this.addU('lug', tm, ...this.spawnAt(b)); } return b;
  }
  spawnAt(b) { for (let r = 1; r < 8; r++) for (let i = 0; i < 10; i++) { const s = MAP.at[b.tm][1] < 0 ? -1 : 1, x = b.x + s * rnd(-1, 1) * (b.d.w / 2 + r), z = b.z + s * (b.d.d / 2 + r * .8); if (land(x, z, 1) && !this.block[cellOf(x, z)]) return [x, z]; } return [b.x, b.z + 5]; }
  has(tm, k) { return this.blds.some(b => b.tm === tm && b.k === k && b.rise >= 1); }
  power(tm) { let g = 0, u = 0; for (const b of this.blds) if (b.tm === tm && b.rise >= 1) b.d.pw > 0 ? g += b.d.pw : u -= b.d.pw; return [g, u]; }
  low(tm) { const p = this.power(tm); return p[1] > p[0]; }
  died(u) { if (u.gone) return; u.dying = 1.6; this.stats[sd(u.tm)].lost++; if (u.b) u.b.riding = false; if (u.b && u.b.carry) u.b.carry = 0; this.sel = this.sel.filter(s => s !== u); if (u.pilot !== undefined) this.eject(u, 'Your unit is out cold for good'); if (!u.b) { FX.boom(u.x, u.k === 'blp' ? u.y : 1, u.z, 3); u.gone = true; } if (u.k === 'pop') this.pop(u); }
  /* a Popper goes off once, however he goes down, as long as he is on land */
  pop(u) { if (u.popped) return; u.popped = true; if (u.b.y < -2) return; this.bang(u.x, .6, u.z, 4.3, 62, 14, u.tm, u.b, 230); FX.word(u.x, 2.4, u.z, 'POP', '#ffd34d', 40); if (!u.b.dead) { u.b.hp = 0; this.ring.release(u.b); this.ring.free(u.b); u.b.dead = true; u.b.deadT = 0; this.died(u); } }
  fell(u) { FX.splash(u.b.x, -13, u.b.z); if (this.ring.cares(u.b) || Math.random() < .3) FX.word(u.b.x, -6, u.b.z, 'SPLOOSH', '#e9ffff', 32); if (!u.dying) { const e = 1 - sd(u.tm), l = u.b.last && u.b.last.u; this.stats[e].sea++; const g = l && sd(l.tm) === e ? l.tm : e; if (!this.cpu(g)) this.cash[g] += 25; } if (!u.dying) this.died(u); u.gone = true; u.b.dead = true; }
  hurtB(b, dmg, tm) { if (b.hp <= 0) return; b.hp -= dmg; b.fl = .6; b.sq = Math.min(1, b.sq + .12 + dmg * .006); if (!this.cpu(b.tm)) this.alert(b.tm, b.x, b.z, 'Our base is under attack'); b.hitBy = tm; if (b.hp <= 0) this.razed(b); }
  razed(b) {
    FX.boom(b.x, 1, b.z, 6); FX.boom(b.x + 1.5, 2, b.z - 1, 4); FX.puff(b.x, 1, b.z, 26, TEAM[b.tm].c, 9, .5); shake(.5); this.blds = this.blds.filter(o => o !== b); for (let c = 0; c < GW * GH; c++) if (this.block[c] === 1 && Math.abs(cx(c) - b.x) < b.d.w / 2 + .4 && Math.abs(cz(c) - b.z) < b.d.d / 2 + .4) this.block[c] = 0; this.flows.clear(); if (this.selB === b) this.selB = null;
    if (b.k === 'hq' && !this.done) {
      if (this.blds.some(o => o.k === 'hq' && sd(o.tm) === sd(b.tm))) { this.N.forEach(t => this.say(t, t === b.tm ? 'Our HQ is gone. Fight on beside our ally' : sd(t) === sd(b.tm) ? `${TEAM[b.tm].n} lost their HQ. Everything rests on ours` : `${TEAM[b.tm].n}: HQ flattened. One to go`, sd(t) === sd(b.tm), 'alarm')); return; }
      this.done = true; for (const u of this.units) { if (u.pilot !== undefined) this.eject(u); if (u.b && sd(u.tm) !== sd(b.tm)) u.b.cheer = 30; } this.endT = 2.4; this.winner = 1 - sd(b.tm);
    } else { for (const t of this.foes(b.tm)) this.say(t, `Enemy ${b.d.n.toLowerCase()} flattened`); this.say(b.tm, `We lost a ${b.d.n.toLowerCase()}`, true); }
  }
  alert(tm, x, z, t) { const A = this.alT ||= this.N.map(() => -99), P = this.piT ||= this.N.map(() => -99); if (this.t - P[tm] < 1.5) return; P[tm] = this.t; if (this.t - A[tm] > 9) { A[tm] = this.t; this.say(tm, t, true, 'alarm'); } Net.toTeam(tm, { m: 'mark', x: Math.round(x), z: Math.round(z) }); if (tm === this.tm) this.ping(x, z); }
  ping(x, z) { this.lastA = [x, z]; if (!this.pings.some(p => Math.hypot(p.x - x, p.z - z) < 8)) this.pings.push({ x, z, t: 3 }); }
  smack(a, x, z, k) {
    const dm = (k === 'butt' ? 11 : 7) * a.power; for (const u of this.units) if (!u.b && sd(u.tm) !== a.team && !u.gone && u.k !== 'blp' && Math.hypot(u.x - x, u.z - z) < 2) { u.hp -= dm * 1.1; u.fl = .7; u.wob = Math.min(1, u.wob + .25); snd.hit(); FX.stars(x, 1.2, z, 3); if (u.hp <= 0) this.died(u); return true; }
    for (const b of this.blds) if (sd(b.tm) !== a.team && Math.abs(b.x - x) < b.d.w / 2 + .9 && Math.abs(b.z - z) < b.d.d / 2 + .9) { this.hurtB(b, dm, a.team); if (this.ring.cares(a)) { snd.hit(.7); FX.stars(x, 1.2, z, 2); } return true; } return false;
  }
  solid(b) { for (const o of this.blds) { const w = o.d.w / 2 + .3 * b.s, h = o.d.d / 2 + .3 * b.s, dx = b.x - o.x, dz = b.z - o.z; if (Math.abs(dx) < w && Math.abs(dz) < h && b.y < 3) { const px = w - Math.abs(dx), pz = h - Math.abs(dz); if (px < pz) b.shift(Math.sign(dx || 1) * Math.min(px, .2), 0, 0); else b.shift(0, 0, Math.sign(dz || 1) * Math.min(pz, .2)); } } }
  /* ----- pathfinding: one distance field per destination, shared by everyone going there ----- */
  flow(goal) {
    let f = this.flows.get(goal); if (f) return f; if (this.flows.size > 90) this.flows.delete(this.flows.keys().next().value);
    f = new Float64Array(GW * GH); rflow(goal, GW, GH, this.block, this.near, f); this.flows.set(goal, f); return f;
  }
  dir(x, z, tx, tz) {
    const d = Math.hypot(tx - x, tz - z) || 1; if (d < 5 && this.clear(x, z, tx, tz)) return [(tx - x) / d, (tz - z) / d]; const f = this.flow(cellOf(tx, tz)); let c = cellOf(x, z);
    for (let s = 0; s < 2; s++) { const i = c % GW, j = c / GW | 0; let bc = c, bv = this.block[c] ? 1e9 : f[c]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const I = i + a, J = j + b; if (I < 0 || J < 0 || I >= GW || J >= GH) continue; if (a && b && !this.block[c] && (this.block[j * GW + I] || this.block[J * GW + i])) continue; const n = J * GW + I; if (f[n] < bv) { bv = f[n]; bc = n; } } if (s && !this.clear(x, z, cx(bc), cz(bc))) break; c = bc; }
    const dx = cx(c) - x, dz = cz(c) - z, l = Math.hypot(dx, dz) || 1; return l < .1 ? [(tx - x) / d, (tz - z) / d] : [dx / l, dz / l];
  }
  clear(x, z, tx, tz) { const d = Math.hypot(tx - x, tz - z), n = Math.ceil(d / 1.2); for (let i = 1; i < n; i++) if (this.block[cellOf(lerp(x, tx, i / n), lerp(z, tz, i / n))]) return false; return true; }
  go(u, tx, tz, stop = .6, face = true) {
    if (u.k === 'blp') { const d = Math.hypot(tx - u.x, tz - u.z); if (d < stop) { this.halt(u); return true; } u.tx = (tx - u.x) / d; u.tz = (tz - u.z) / d; u.go = Math.min(1, d / 3); return false; }
    const d = Math.hypot(tx - u.x, tz - u.z); if (d < stop) { this.halt(u); return true; } let [dx, dz] = this.dir(u.x, u.z, tx, tz); const sp = u.d.sp;
    if (u.b && !u.b.riding) { const v = land(u.x + dx * 1.1, u.z + dz * 1.1) || !land(u.x, u.z); const k = v ? 1 : 0; u.b.mx = dx * sp * k; u.b.mz = dz * sp * k; if (!k) { const e = this.inland(u.x, u.z); u.b.mx = e[0] * sp; u.b.mz = e[1] * sp; } if (face) u.b.wantYaw = Math.atan2(dx, dz); }
    else { u.tx = dx; u.tz = dz; u.go = Math.min(1, d / 3); } return false;
  }
  inland(x, z) { let bx = 0, bz = 0; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, c = Math.cos(a), s = Math.sin(a); if (land(x + c * 2.4, z + s * 2.4)) { bx += c; bz += s; } } const l = Math.hypot(bx, bz) || 1; return [bx / l, bz / l]; }
  halt(u) { if (u.b) { u.b.mx = u.b.mz = 0; } u.go = 0; }
  dist(u, t) { return t.bld ? Math.hypot(Math.max(0, Math.abs(u.x - t.x) - t.d.w / 2), Math.max(0, Math.abs(u.z - t.z) - t.d.d / 2)) : Math.hypot(u.x - t.x, u.z - t.z); }
  alive(t) { return t && !t.gone && !t.dying && t.hp > 0 && (!t.b || t.b.y > -1); }
  seek(u, r) { let best = null, bd = r; for (const o of this.units) { if (sd(o.tm) === sd(u.tm) || !this.alive(o) || o.k === 'blp' && !AIR[u.k]) continue; let d = Math.hypot(o.x - u.x, o.z - u.z); if (o.b && o.b.heldBy) d += 6; if (o.b && o.b.ko > 0) d += u.k === 'bru' ? -1 : 3; if (d < bd) { bd = d; best = o; } } if (best) return best; for (const b of this.blds) if (sd(b.tm) !== sd(u.tm) && b.hp > 0) { const d = this.dist(u, b) + (b.k === 'tow' ? 0 : 3); if (d < bd) { bd = d; best = b; } } return best; }
  /* ----- unit brains ----- */
  brain(u, dt) {
    const o = u.order, b = u.b; u.think -= dt; u.cd -= dt;
    if (u.k === 'lug') { if (o.k === 'haul') return this.haul(u); if (o.k === 'move') { if (this.go(u, o.x, o.z, .8)) u.order = { k: 'idle' }; return; } this.halt(u); return; }
    if (b && b.held) return this.chuck(u); if (u.k === 'med' || u.k === 'fix') return this.tend(u, dt);
    if (o.k === 'move') { if (this.go(u, o.x, o.z, 1.2)) { u.order = { k: 'idle' }; u.home = [u.x, u.z]; } u.tgt = null; if (u.k === 'bik') this.ram(u); return; }
    if (u.think <= 0) { u.think = rnd(.25, .45); if (o.k === 'atk' && this.alive(o.t)) u.tgt = o.t; else { if (o.k === 'atk') u.order = { k: 'idle' }; const t = this.seek(u, SEE[u.k] || 10); if (t || !this.alive(u.tgt) || this.dist(u, u.tgt) > (u.k === 'cat' ? 27 : 17)) u.tgt = t; } if (u.tgt && u.tgt.k === 'blp' && !AIR[u.k]) { u.tgt = null; if (o.k === 'atk') u.order = { k: 'idle' }; } }
    if (this.alive(u.tgt)) return this.fight(u, u.tgt, dt);
    if (o.k === 'amove') { if (this.go(u, o.x, o.z, 2)) { u.order = { k: 'idle' }; u.home = [u.x, u.z]; } return; }
    if (u.home && Math.hypot(u.home[0] - u.x, u.home[1] - u.z) > 4) this.go(u, ...u.home, 1.5); else this.halt(u);
  }
  /* Medics and Fixers: look for somebody hurt, go there, help. With nobody hurt they follow their orders. */
  needs(u, t) { return this.alive(t) && sd(t.tm) === sd(u.tm) && t !== u && (u.k === 'med' ? !!t.b && !t.b.heldBy && (t.hp < t.max * .98 || t.b.ko > 0) : !t.b && t.hp < t.max * .995 && !(t.bld && t.rise < 1)); }
  tend(u, dt) {
    const o = u.order, b = u.b; if (o.k === 'move' || o.k === 'atk') { u.pt = null; const g = o.k === 'atk' ? o.t : o; if (!this.alive(o.t) && o.k === 'atk' || this.go(u, g.x, g.z, o.k === 'atk' ? 9 : 1.2)) { u.order = { k: 'idle' }; u.home = [u.x, u.z]; } return; }
    if (u.think <= 0) { u.think = rnd(.4, .6); if (!this.needs(u, u.pt)) { u.pt = null; let bd = o.k === 'amove' ? 13 : 20; for (const t of u.k === 'med' ? this.units : [...this.units, ...this.blds]) if (this.needs(u, t)) { const d = this.dist(u, t) + t.hp / t.max * 6 - (t.b && t.b.ko > 0 ? 3 : 0); if (d < bd) { bd = d; u.pt = t; } } } }
    const t = u.pt; if (this.needs(u, t)) { const d = this.dist(u, t); if (d > (t.b ? 1.7 : t.bld ? 1.3 : 2.9)) { b.reach = 0; this.go(u, t.x, t.z, .3); return; } this.halt(u); b.wantYaw = Math.atan2(t.x - u.x, t.z - u.z); b.reach = 1; this.help(u, t, dt); return; } b.reach = 0;
    if (o.k === 'amove') { if (this.go(u, o.x, o.z, 2)) { u.order = { k: 'idle' }; u.home = [u.x, u.z]; } return; } if (u.home && Math.hypot(u.home[0] - u.x, u.home[1] - u.z) > 4) this.go(u, ...u.home, 1.5); else this.halt(u);
  }
  help(u, t, dt, k = 1) {
    if (t.b) { t.b.hp = Math.min(t.max, t.b.hp + 17 * dt * k); if (t.b.ko > 0) t.b.ko = Math.max(.01, t.b.ko - 2.2 * dt * k); t.b.stun = Math.max(0, t.b.stun - 25 * dt * k); t.hp = t.b.hp; } else t.hp = Math.min(t.max, t.hp + (t.bld ? 24 : 26) * dt * k);
    if (this.t > (u.fxT || 0)) { u.fxT = this.t + .45; const y = t.b ? t.b.y + 1.2 : 2; if (u.k === 'med') FX.puff(t.x, y, t.z, 3, 0x7be0a8, 1.5, .16); else { FX.stars(t.x + rnd(-1, 1), y, t.z + rnd(-1, 1), 2); if (this.ring.cares(u.b)) snd.hit(.35); } }
  }
  /* a player inside a Medic or Fixer helps everyone around at once */
  burst(u) { if (u.cd > 0) return; u.cd = 3.5; let n = 0; for (const t of u.k === 'med' ? this.units : [...this.units, ...this.blds]) if (this.needs(u, t) && this.dist(u, t) < 5) { u.fxT = 0; this.help(u, t, 1, 1.8); n++; } FX.add(u.x, .12, u.z, 0, 0, 0, 5, u.k === 'med' ? 0x7be0a8 : PAL.yel, .5, 2); if (n) snd.ready(); }
  fight(u, t, dt) {
    const d = this.dist(u, t), yaw = Math.atan2(t.x - u.x, t.z - u.z), b = u.b;
    if (u.k === 'sli') { if (d > 11) return this.go(u, t.x, t.z); if (d < 4.5 && !t.bld && t.k !== 'sli') { const a = Math.atan2(u.x - t.x, u.z - t.z); if (land(u.x + Math.sin(a) * 2, u.z + Math.cos(a) * 2, 1)) { b.mx = Math.sin(a) * u.d.sp * .8; b.mz = Math.cos(a) * u.d.sp * .8; } else this.halt(u); } else this.halt(u); b.wantYaw = yaw; if (u.cd <= 0 && Math.abs(angDiff(b.yaw, yaw)) < .4 && b.start('throwx', .5, { on: () => this.lob(u, t) })) u.cd = 1.9; return; }
    if (u.k === 'tnk') { u.aim = yaw; if (d > 12) this.go(u, t.x, t.z); else this.halt(u); if (d < 13.5 && u.cd <= 0 && Math.abs(angDiff(u.tur, yaw)) < .15) { u.cd = 3; this.shell(u, t.x + rnd(-.6, .6), t.z + rnd(-.6, .6)); } return; }
    if (u.k === 'cat') { u.aim = yaw; if (d > 23) this.go(u, t.x, t.z); else this.halt(u); if (d < 24 && d > 5 && u.cd <= 0 && Math.abs(angDiff(u.tur, yaw)) < .12) { u.cd = 5; this.fling(u, t.x + rnd(-1.2, 1.2), t.z + rnd(-1.2, 1.2)); } return; }
    if (u.k === 'blp') { const f = Math.hypot(t.x - u.x, t.z - u.z); this.go(u, t.x, t.z, .8); if (f < (t.bld ? 3 : 1.7) && u.cd <= 0) { u.cd = 2.3; this.drop9(u); } return; }
    if (u.k === 'dzr') { u.aim = yaw; if (t.bld ? d > 1.9 : d > .6) this.go(u, t.x, t.z, .1); else this.halt(u); if (u.cd <= 0 && (t.bld ? d < 2.3 : !t.b && d < 3.4)) this.bash(u, t); return; }
    if (u.k === 'pop') { if (d > (t.bld ? .9 : 1.5)) this.go(u, t.x, t.z, .1); else this.pop(u); return; }
    if (u.k === 'bik') { if (b.ko > 0) return; u.pass = (u.pass || 0) - dt; if (t.bld) { if (d > 1.6) this.go(u, t.x, t.z); else { this.halt(u); if (u.cd <= 0) { u.cd = .8; u.yaw = yaw; b.act = { k: 'punch', d: .3, t: 0, side: 1, arm: false }; this.hurtB(t, 10, u.tm); } } return; } if (u.pass > 0 && land(u.x + Math.sin(u.yaw) * 5, u.z + Math.cos(u.yaw) * 5, 1)) { u.tx = Math.sin(u.yaw); u.tz = Math.cos(u.yaw); u.go = 1; } else this.go(u, t.x, t.z, .2); if (this.ram(u)) u.pass = .8; if (d < 2.4 && u.cd <= 0 && t.b) { u.cd = .7; const sd = angDiff(yaw, u.yaw) < 0 ? 1 : -1; u.ra = { k: 'punch', side: sd, t: 0 }; this.ring.hurt(t.b, 9, 30, t.x - u.x, .3, t.z - u.z, 5, b); } return; }
    const reach = (u.k === 'big' ? 2.2 : 1.35) + (t.bld ? .1 : t.b ? 0 : 1); if (d > reach) this.go(u, t.x, t.z); else { this.halt(u); }
    if (d < reach + .5) {
      b.wantYaw = yaw; const kd = t.b && t.b.ko > 0;
      if (u.k === 'big' && u.cd <= 0 && !t.bld) { if (b.start('slam', .8, { on: () => this.slam(u) })) u.cd = 2.6; }
      else if (kd && u.k !== 'big' && Math.random() < .05 && t.b.s < 1.3 && this.toEdge(u) < 18) this.ring.grab(b, true);
      else if (u.cd <= 0 && b.start(Math.random() < .12 ? 'butt' : 'punch', .36, { low: kd })) u.cd = rnd(.42, .62);
    }
  }
  slam(u) { const b = u.b, x = b.x + Math.sin(b.yaw) * 1.3, z = b.z + Math.cos(b.yaw) * 1.3; FX.add(x, .1, z, 0, 0, 0, 4, 0xfff1d6, .35, 2); FX.puff(x, .2, z, 10, 0xe6cfa2, 5, .4); snd.boom(); shake(this.ring.cares(b) ? .2 : 0); this.ring.blast(x, .5, z, 3.6, 24, 9, b, u.tm); this.smack(b, x, z, 'butt'); }
  toEdge(u) { let bd = 1e9; for (const e of this.edges) { const d = Math.hypot(e[0] - u.x, e[1] - u.z); if (d < bd) { bd = d; u.edge = e; } } return bd; }
  chuck(u) { const e = u.edge || (this.toEdge(u), u.edge), b = u.b; if (Math.hypot(e[0] - u.x, e[1] - u.z) < 1.4) { this.halt(u); const y = Math.atan2(e[2], e[3]); b.wantYaw = y; if (Math.abs(angDiff(b.yaw, y)) < .35) { this.ring.toss(b); u.edge = null; } } else this.go(u, e[0], e[1], .5); }
  lob(u, t) { const b = u.b, x = b.p[12], y = b.p[13], z = b.p[14]; const lead = t.b ? .25 : 0; this.shoot(x, y, z, t.x + (t.b ? t.b.mx * lead : 0) + rnd(-.4, .4), t.k === 'blp' ? t.y + 1.4 : t.bld ? 1.6 : .9, t.z + (t.b ? t.b.mz * lead : 0) + rnd(-.4, .4), 17, 'brick', u); snd.whoosh(); }
  shell(u, x, z) { u.rec = 1; u.wob = .7; const S = Math.sin(u.tur), C = Math.cos(u.tur); this.shoot(u.x + S * 2.3, 1.9, u.z + C * 2.3, x, .4, z, 21, 'shell', u); FX.puff(u.x + S * 2.6, 1.9, u.z + C * 2.6, 6, 0xffffff, 3, .3); snd.boom(); }
  fling(u, x, z) { u.rec = 1; const S = Math.sin(u.tur), C = Math.cos(u.tur); this.shoot(u.x + S, 3.6, u.z + C, x, .4, z, 13, 'bowl', u); snd.whoosh(); snd.squeak(); }
  drop9(u) { u.rec = 1; this.shots.push({ x: u.x, y: u.y - .8, z: u.z, vx: Math.sin(u.yaw) * u.v * .5, vy: 0, vz: Math.cos(u.yaw) * u.v * .5, k: 'drop', u, tm: u.tm, life: 4 }); snd.whoosh(); }
  /* the Dozer's blade against something solid */
  bash(u, t) { u.cd = .9; u.rec = 1; snd.hit(); FX.stars(u.x + Math.sin(u.yaw) * 2.3, 1, u.z + Math.cos(u.yaw) * 2.3, 4); if (t.bld) return this.hurtB(t, 62, u.tm); t.hp -= 34; t.fl = .8; t.wob = 1; if (t.hp <= 0) this.died(t); }
  shoot(x, y, z, tx, ty, tz, v, k, u) { const d = Math.hypot(tx - x, tz - z), T = Math.max(.25, d / v), g = 20; this.shots.push({ x, y, z, vx: (tx - x) / T, vy: (ty - y) / T + g * T / 2, vz: (tz - z) / T, k, u, tm: u.tm, life: 4 }); }
  ram(u) { let hit = false; if (u.v > 6) for (const o of this.units) if (sd(o.tm) !== sd(u.tm) && o.b && this.alive(o) && !(o.rt > this.t) && Math.hypot(o.x - u.x - Math.sin(u.yaw) * .6, o.z - u.z - Math.cos(u.yaw) * .6) < 1.25 * o.d.s) { o.rt = this.t + 1; this.ring.hurt(o.b, 22, 105, Math.sin(u.yaw), .6, Math.cos(u.yaw), 9, u.b); u.v *= .7; hit = true; } return hit; }
  haul(u) {
    const b = u.b; if (b.carry) { let best = null, bd = 1e9; for (const o of this.blds) if (sd(o.tm) === sd(u.tm) && (o.k === 'hq' || o.k === 'dep') && o.rise >= 1) { const d = this.dist(u, o); if (d < bd) { bd = d; best = o; } } if (!best) return this.halt(u); if (bd < 1.4) { b.carry = 0; this.cash[u.tm] += 40; best.sq = .35; if (!this.cpu(u.tm) && this.ring.cares(b)) { if (u.tm === this.tm && this.hears(u.x, u.z)) snd.cash(); FX.word(u.x, 2.6, u.z, '+40', '#fff1d6', 17); } } else this.go(u, best.x, best.z, .5); return; }
    if (!u.node || u.node.a <= 0) { let bd = 1e9; u.node = null; for (const n of this.nodes) if (n.a > 0) { const d = Math.hypot(n.x - u.x, n.z - u.z) + Math.hypot(n.x - this.hq[u.tm].x, n.z - this.hq[u.tm].z) * .5; if (d < bd) { bd = d; u.node = n; } } if (!u.node) return this.halt(u); u.na = rnd(0, TAU); u.dig = 0; }
    const n = u.node, tx = n.x + Math.cos(u.na) * 2.3, tz = n.z + Math.sin(u.na) * 2.3; if (Math.hypot(tx - u.x, tz - u.z) < 1.2) { this.halt(u); b.wantYaw = Math.atan2(n.x - u.x, n.z - u.z); u.dig = (u.dig || 0) + 1 / 60; b.reach = 1; if (u.dig > 1.1) { u.dig = 0; b.reach = 0; n.a -= 40; b.carry = PAL.wood; if (this.ring.cares(b)) snd.squeak(); } } else { b.reach = 0; this.go(u, tx, tz, .4); }
  }
  drive(u, dt) { // bikes and tanks
    const bik = u.k === 'bik', turn = bik ? 3.6 : u.k === 'dzr' ? 2.6 : 1.9, mx = u.d.sp; if (u.k === 'blp') return this.float9(u, dt); if (u.y < 0 || !land(u.x, u.z)) { u.vy = (u.vy || 0) - 22 * dt; u.y = (u.y || 0) + u.vy * dt; u.x += Math.sin(u.yaw) * u.v * dt; u.z += Math.cos(u.yaw) * u.v * dt; u.pitch = (u.pitch || 0) + dt; if (u.y < -13 && !bik) { FX.splash(u.x, -13, u.z); this.died(u); } return; }
    if (u.pilot === undefined) { let g = u.go || 0; if (g) { const w = Math.atan2(u.tx, u.tz), df = angDiff(w, u.yaw); u.yaw += clamp(df, -turn * dt, turn * dt); g *= Math.abs(df) > 1.2 ? .15 : Math.abs(df) > .5 ? .5 : 1; u.lean = lerp(u.lean || 0, clamp(df, -.5, .5), .1); } else u.lean = lerp(u.lean || 0, 0, .1); u.v = lerp(u.v, g * mx, bik ? .05 : .08); }
    let nx = u.x + Math.sin(u.yaw) * u.v * dt, nz = u.z + Math.cos(u.yaw) * u.v * dt; if (this.block[cellOf(nx, nz)] === 1 || (u.pilot === undefined && !land(nx + Math.sin(u.yaw) * .8, nz + Math.cos(u.yaw) * .8))) { u.v *= -.2; if (this.block[cellOf(u.x, u.z)] === 1) { const e = this.blds.find(o => Math.abs(o.x - u.x) < o.d.w / 2 + 1.5 && Math.abs(o.z - u.z) < o.d.d / 2 + 1.5); if (e) { const l = Math.hypot(u.x - e.x, u.z - e.z) || 1; u.x += (u.x - e.x) / l * .1; u.z += (u.z - e.z) / l * .1; } } } else { u.x = nx; u.z = nz; }
    for (const o of this.units) if (o !== u && !o.gone && o.k !== 'blp' && (VEH[o.k] || o.k === 'bik')) { const dx = u.x - o.x, dz = u.z - o.z, l = Math.hypot(dx, dz) || .1, m = bik || o.k === 'bik' ? 1.7 : 3; if (l < m) { u.x += dx / l * (m - l) * .08; u.z += dz / l * (m - l) * .08; } }
    if (bik) u.spin += u.v * dt / .4; else { u.wob *= .9; u.rec = Math.max(0, u.rec - dt * 2.5); u.fl = Math.max(0, u.fl - dt * 5); const w = u.aim === undefined ? u.yaw : u.aim; u.tur += clamp(angDiff(w, u.tur), -3 * dt, 3 * dt); if (u.v > 2 || u.k === 'dzr' && u.v > .6) { const dz9 = u.k === 'dzr', S = Math.sin(u.yaw), C = Math.cos(u.yaw), fx = u.x + (dz9 ? S * 1.7 : 0), fz = u.z + (dz9 ? C * 1.7 : 0); for (const b of this.ring.bodies) if (b.team !== sd(u.tm) && !b.dead && !b.heldBy && Math.hypot(b.x - fx, b.z - fz) < (dz9 ? 2.1 : 1.9) && !(b.u.rt > this.t)) { b.u.rt = this.t + (dz9 ? .55 : .8); if (dz9) { u.rec = Math.max(u.rec, .6); this.ring.hurt(b, 9, 42, S * 3 + (b.x - fx) * .4, .55, C * 3 + (b.z - fz) * .4, 13, { team: sd(u.tm), u }); } else this.ring.hurt(b, 10, 60, b.x - u.x, .5, b.z - u.z, 7, null); } } }
  }
  /* a Blimp: no ground, no walls, slow to turn */
  float9(u, dt) {
    u.y = lerp(u.y, 7.2, 1 - Math.exp(-dt * 1.2)); if (u.pilot === undefined) { let g = u.go || 0; if (g) { const df = angDiff(Math.atan2(u.tx, u.tz), u.yaw); u.yaw += clamp(df, -1.9 * dt, 1.9 * dt); if (Math.abs(df) > 1) g *= .25; } u.v = lerp(u.v, g * u.d.sp, .04); }
    u.x = clamp(u.x + Math.sin(u.yaw) * u.v * dt, -HX, HX); u.z = clamp(u.z + Math.cos(u.yaw) * u.v * dt, -HZ, HZ); u.pitch = lerp(u.pitch || 0, u.v * .02, .05); u.rec = Math.max(0, u.rec - dt * .6); u.fl = Math.max(0, u.fl - dt * 5); u.wob *= .9; u.tur = u.yaw;
    for (const o of this.units) if (o !== u && o.k === 'blp') { const dx = u.x - o.x, dz = u.z - o.z, l = Math.hypot(dx, dz) || .1; if (l < 4.5) { u.x += dx / l * (4.5 - l) * .04; u.z += dz / l * (4.5 - l) * .04; } }
  }
  unit(u, dt) {
    const b = u.b; if (u.dying) { u.dying -= dt; if (u.dying <= 0) { if (b && !b.gone) FX.puff(b.x, b.y, b.z, 10, b.col, 3, .3); u.gone = true; } return; }
    if (b) {
      u.hp = b.hp; if (u.k === 'bik') {
        if (b.riding) { if (b.ko > 0 || b.heldBy || b.stag > .2 && b.stun > 70 || u.y < -.5) { b.riding = false; b.rx = undefined; b.vel(Math.sin(u.yaw) * u.v, 4, Math.cos(u.yaw) * u.v); if (b.ko <= 0) b.ko = 1.5; u.v = 0; u.tip = 1; } else { if (u.pilot === undefined) this.brain(u, dt); this.drive(u, dt); if (u.ra) { u.ra.t += dt; if (u.ra.t > .4) u.ra = null; } b.ride(dt, u.x, (u.y || 0) + 1.02, u.z, u.yaw, (u.lean || 0) * .6, u.ra); u.bx = u.x; u.bz = u.z; return; } }
        u.x = b.x; u.z = b.z; if (b.ok) { if (Math.hypot(u.bx - b.x, u.bz - b.z) < 1.3 || !land(u.bx, u.bz)) { u.x = land(u.bx, u.bz) ? u.bx : b.x; u.z = land(u.bx, u.bz) ? u.bz : b.z; b.riding = true; b.rx = undefined; u.tip = 0; u.v = 0; u.y = 0; u.vy = 0; } else { const l = Math.hypot(u.bx - b.x, u.bz - b.z); b.mx = (u.bx - b.x) / l * 6; b.mz = (u.bz - b.z) / l * 6; b.wantYaw = Math.atan2(b.mx, b.mz); } } return;
      }
      u.x = b.x; u.z = b.z; if (b.carry && (b.ko > 0 || b.heldBy)) { b.carry = 0; FX.puff(b.x, 1, b.z, 6, PAL.wood, 4, .25); } if (b.ok && u.pilot === undefined) this.brain(u, dt); else if (!b.ok) { b.mx = b.mz = 0; b.reach = 0; if (b.hurtT > G.time - .1 && u.order.k === 'idle' && b.last && b.last.u) u.tgt = b.last.u; } return;
    }
    if (u.pilot === undefined) this.brain(u, dt); this.drive(u, dt);
  }
  step(dt) {
    this.t += dt; if (this.client) return this.replay(dt); this.pilots(dt); for (const u of this.units) { G.em = [u.x, u.z]; this.unit(u, dt); } G.em = null; this.ring.step(dt);
    if (this.units.some(u => u.gone)) { this.units = this.units.filter(u => !u.gone); this.ring.bodies = this.ring.bodies.filter(b => !b.u.gone); this.sel = this.sel.filter(u => !u.gone); }
    for (const b of this.blds) {
      G.em = [b.x, b.z]; b.sq = Math.max(0, b.sq - dt * 2.4); b.fl = Math.max(0, b.fl - dt * 4); if (b.rise < 1) { b.rise = Math.min(1, b.rise + dt * .8); b.hp = Math.min(b.max, b.hp + b.max * .5 * dt); }
      this.smoke(b, dt);
      if (b.k === 'tow' && b.rise >= 1) { b.cd -= dt; if (b.ext > 0 && b.cd < 1.2) b.ext = Math.max(0, b.ext - dt * 3); if (!this.low(b.tm)) { b.think = (b.think || 0) - dt; if (b.think <= 0) { b.think = .2; let t = null, bd = 8.5; for (const u of this.units) if (sd(u.tm) !== sd(b.tm) && this.alive(u)) { const d = Math.hypot(u.x - b.x, u.z - b.z) + (u.b && u.b.ko > 0 ? 4 : 0); if (d < bd) { bd = d; t = u; } } b.tgt = t; } if (this.alive(b.tgt)) { const w = Math.atan2(b.tgt.x - b.x, b.tgt.z - b.z); b.yaw += clamp(angDiff(w, b.yaw), -4 * dt, 4 * dt); if (b.cd <= 0 && Math.abs(angDiff(w, b.yaw)) < .2) { b.cd = 1.5; b.ext = 1; b.len = Math.max(1.5, Math.hypot(b.tgt.x - b.x, b.tgt.z - b.z) - 1); const u = b.tgt; if (u.b) this.ring.hurt(u.b, 26, 105, u.x - b.x, .5, u.z - b.z, 13, { team: sd(b.tm) }); else { u.hp -= 45; u.fl = .8; u.wob = 1; if (u.hp <= 0) this.died(u); } snd.hit(); FX.stars(u.x, 1.5, u.z, 5); } } } }
      if (b.k === 'sil' && b.rise >= 1 && !this.low(b.tm)) { const o = b.ch; b.ch = Math.min(1, b.ch + dt / (this.cpu(b.tm) ? Math.max(100, this.D.fist) : 100)); if (o < 1 && b.ch >= 1) { this.say(b.tm, 'The Big Fist is ready', false, 'ready'); for (const t of this.foes(b.tm)) this.say(t, 'Enemy Big Fist is charged', true); } }
    }
    for (let i = this.shots.length; i--;) { const s = this.shots[i]; G.em = [s.x, s.z]; s.vy -= 20 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.life -= dt; let hit = false; if (s.k === 'brick') { for (const b of this.ring.bodies) if (b.team !== sd(s.tm) && !b.dead && Math.hypot(b.p[3] - s.x, b.p[4] - s.y, b.p[5] - s.z) < .75 * b.s + .15) { this.ring.hurt(b, 13, 36, s.vx, 1, s.vz, 5, s.u.b, HEAD); hit = true; break; } if (!hit) for (const u of this.units) if (!u.b && sd(u.tm) !== sd(s.tm) && (u.k === 'blp' ? Math.abs(s.y - u.y - 1.4) < 1.7 : s.y < 2.2) && Math.hypot(u.x - s.x, u.z - s.z) < 1.8) { u.hp -= u.k === 'blp' ? 16 : 6; u.fl = .5; snd.hit(.5); if (u.hp <= 0) this.died(u); hit = true; break; } if (!hit) for (const b of this.blds) if (sd(b.tm) !== sd(s.tm) && s.y < b.d.h && Math.abs(b.x - s.x) < b.d.w / 2 && Math.abs(b.z - s.z) < b.d.d / 2) { this.hurtB(b, 9, s.tm); hit = true; break; } if (hit || (s.y < .1 && land(s.x, s.z))) { FX.puff(s.x, Math.max(.2, s.y), s.z, 4, PAL.brick, 3, .16); hit = true; } } else { for (const b of this.blds) if (sd(b.tm) !== sd(s.tm) && s.y < b.d.h && Math.abs(b.x - s.x) < b.d.w / 2 + .3 && Math.abs(b.z - s.z) < b.d.d / 2 + .3) hit = true; if (s.y < .3 && land(s.x, s.z)) hit = true; if (hit) { const B = BANG[s.k]; this.bang(s.x, Math.max(.3, s.y), s.z, B[0], B[1], B[2], s.tm, s.u.b || null, B[3]); if (s.k === 'bowl') FX.puff(s.x, .4, s.z, 12, 0x8a4a2c, 7, .4); } } if (hit || s.life < 0 || s.y < -14) { if (s.y < -13) FX.splash(s.x, -13, s.z); this.shots.splice(i, 1); } }
    for (let i = this.fists.length; i--;) { const f = this.fists[i]; f.t += dt; if (!f.hit && f.t > 2.4) { f.hit = true; this.bang(f.x, .5, f.z, 9, 130, 20, f.tm, null, 700); FX.boom(f.x + 2, 1, f.z, 8); FX.word(f.x, 6, f.z, 'KRUMP', '#ffffff', 60); shake(.8); } if (f.t > 4.6) this.fists.splice(i, 1); }
    G.em = null; for (const n of this.nodes) if (n.a < n.m) n.a = Math.min(n.m, n.a + dt * 1.2); for (let i = this.pings.length; i--;) if ((this.pings[i].t -= dt) < 0) this.pings.splice(i, 1);
    if (this.done) { if (this.endT > 0 && (this.endT -= dt) <= 0) for (const tm of [0, 1]) { const s = this.stats[tm], w = tm === this.winner; Net.finale(p => p.tm === tm, w ? (this.n > 2 ? 'Both their HQs are rubble' : 'Their HQ is rubble') : this.n > 2 ? 'Both our HQs are rubble' : 'Our HQ is rubble', `${s.ko} knockouts, ${s.sea} thrown in the sea, ${s.lost} of ours lost, ${this.t / 60 | 0} min ${this.t % 60 | 0} s`, w); } return; }
    for (const t of this.N) { this.produce(t, dt); if (this.cpu(t)) this.enemy(dt, t); else this.cash[t] += dt * 1.5; }
  }
  smoke(b, dt) { if (b.k === 'boi' && Math.random() < dt * 2) FX.add(b.x + 1.5, 5.2, b.z - .9, rnd(-.3, .3), 2.4, 0, .4, 0xffffff, 1.2, 3); if (b.hp < b.max * .45 && Math.random() < dt * 5) FX.add(b.x + rnd(-1, 1) * b.d.w / 3, b.d.h * .6, b.z + rnd(-1, 1), 0, 2, 0, .5, 0x54465e, 1, 3); }
  bang(x, y, z, r, dm, f, tm, att, bdm) { FX.boom(x, y, z, r); this.ring.blast(x, y, z, r, dm, f, att, sd(tm)); for (const u of this.units) if (!u.b && sd(u.tm) !== sd(tm) && !u.gone && u.k !== 'blp' && Math.hypot(u.x - x, u.z - z) < r + 1) { u.hp -= dm * 1.2; u.fl = 1; u.wob = 1; if (u.hp <= 0) this.died(u); } for (const b of this.blds.slice()) if (sd(b.tm) !== sd(tm)) { const d = this.dist({ x, z }, b); if (d < r) this.hurtB(b, bdm * (1 - d / r * .6), tm); } }
  /* ----- production ----- */
  canTrain(tm, k) { const d = UT[k]; return this.UK.includes(k) && this.has(tm, d.at) && (!d.need || this.has(tm, d.need)); }
  train(tm, k, say = () => { }) { const d = UT[k]; if (!this.canTrain(tm, k) || this.units.filter(u => u.tm === tm).length + this.queued(tm) >= this.cap) { say(this.canTrain(tm, k) ? `Army is full (${this.cap})` : 'Not available yet'); return false; } if (this.cash[tm] < d.c) { say('Not enough scrap'); return false; } this.cash[tm] -= d.c; const Q = this.q[tm]; (Q[d.at] ||= []).push({ k, t: 0 }); return true; }
  queued(tm) { return Object.values(this.q[tm]).reduce((a, l) => a + l.length, 0); }
  untrain(tm, k) { const l = this.q[tm][UT[k].at]; if (!l) return; for (let i = l.length; i--;) if (l[i].k === k) { l.splice(i, 1); this.cash[tm] += UT[k].c; return; } }
  startBuild(tm, k, say) { const B = this.builds[tm], d = BT[k]; if (B) return say('One building at a time. Right click it to cancel'); if (d.need && !this.has(tm, d.need)) return say('Needs a ' + BT[d.need].n); if (this.cash[tm] < d.c) return say('Not enough scrap'); this.cash[tm] -= d.c; this.builds[tm] = { k, t: 0 }; }
  unbuild(tm, k) { const B = this.builds[tm]; if (B && B.k === k) { this.cash[tm] += BT[k].c; this.builds[tm] = null; } }
  clickBuild(k) { const B = this.builds[this.tm]; if (B && B.k === k && B.t >= BT[k].t) { this.place = k; snd.click(); } else this.cmd({ c: 'build', k }); }
  /* every player action goes through here, so a click at home and a click from a cousin are the same thing */
  cmd(c) { if (['build', 'train', 'unbuild', 'untrain'].includes(c.c)) snd.click(); if (this.client) return Net.send({ m: 'cmd', c }); this.exec(this.slot, this.tm, c); }
  exec(slot, tm, c) {
    if (this.done) return; const say = t => { Net.say(p => p.slot === slot, t, false, 'deny'); }, uid = i => this.units.find(u => u.id === i && !u.dying), own = i => { const u = uid(i); return u && u.tm === tm ? u : null; };
    if (c.c === 'build' && BT[c.k] && c.k !== 'hq') this.startBuild(tm, c.k, say); if (c.c === 'unbuild') this.unbuild(tm, c.k); if (c.c === 'train' && UT[c.k]) this.train(tm, c.k, say); if (c.c === 'untrain' && UT[c.k]) this.untrain(tm, c.k);
    if (c.c === 'place') { const B = this.builds[tm]; if (!B || B.t < BT[B.k].t) return; if (this.canPlace(B.k, c.x, c.z, tm)) { this.addB(B.k, tm, c.x, c.z); this.builds[tm] = null; } else say('Build on open ground near your base'); }
    if (c.c === 'order') { const us = c.ids.map(own).filter(u => u && u.pilot === undefined), o = { k: c.k, x: c.x, z: c.z }; if (c.t) { o.t = uid(c.t) || this.blds.find(b => b.id === c.t); if (!o.t) return; } if (c.n >= 0) o.n = this.nodes[c.n]; this.order(o, us); }
    if (c.c === 'rally') { const b = this.blds.find(b => b.id === c.b && b.tm === tm); if (b && land(c.x, c.z, 1)) b.rally = [c.x, c.z]; }
    if (c.c === 'fist') { const b = this.blds.find(b => b.tm === tm && b.k === 'sil' && b.ch >= 1); if (b) { b.ch = 0; this.fist(c.x, c.z, tm); } }
    if (c.c === 'in') { const u = own(c.id); if (!u || u.pilot !== undefined) { Net.say(p => p.slot === slot, 'Someone is already in there', true); Net.to(slot, { m: 'out' }); if (slot === this.slot) this.drop(); return; } u.pilot = slot; u.order = { k: 'idle' }; this.pil.set(slot, { u, I: { f: 0, r: 0, yaw: u.b ? u.b.yaw : u.yaw, g: 0, e: 0 } }); }
    if (c.c === 'out') { const p = this.pil.get(slot); if (p) this.eject(p.u); }
    if (c.c === 'raid') { if (!this.has(tm, 'gar')) return say('Build a Garage first'); if (this.t < this.raidAt) return say(`Bikes ready in ${Math.ceil(this.raidAt - this.t)} s`); Menu.raid(this); }
  }
  /* pull whoever is driving out of a unit */
  eject(u, msg) { const s = u.pilot; if (s === undefined) return; u.pilot = undefined; this.pil.delete(s); if (u.b) { u.b.reach = 0; if (u.b.held) this.ring.release(u.b); } this.halt(u); u.home = [u.x, u.z]; if (u.k === 'lug') u.order = { k: 'haul' }; if (s === this.slot) this.drop(msg); else Net.to(s, { m: 'out', t: msg }); }
  produce(tm, dt) {
    const sp = this.low(tm) ? .45 : 1; const bl = this.builds[tm]; if (bl && bl.t < BT[bl.k].t) { bl.t += dt * sp; if (bl.t >= BT[bl.k].t) this.say(tm, BT[bl.k].n + ' ready. Click it, then place it', false, 'ready'); }
    for (const at in this.q[tm]) { const l = this.q[tm][at]; if (!l.length) continue; const B = this.blds.filter(b => b.tm === tm && b.k === at && b.rise >= 1); if (!B.length) continue; l[0].t += dt * sp * (1 + (B.length - 1) * .6); if (l[0].t >= UT[l[0].k].t) { const k = l.shift().k, b = pick(B); b.sq = .7; const u = this.addU(k, tm, ...this.spawnAt(b)); if (k !== 'lug') { u.order = { k: 'amove', x: b.rally[0] + rnd(-2, 2), z: b.rally[1] + rnd(-2, 2) }; if (!land(u.order.x, u.order.z, 1)) u.order = { k: 'idle' }; } if (tm === this.tm) snd.squeak(); } }
  }
  canPlace(k, x, z, tm) {
    const d = BT[k], w = d.w / 2, h = d.d / 2; for (let a = -1; a <= 1; a += .5) for (let b = -1; b <= 1; b += .5) if (!land(x + a * w, z + b * h, .7)) return false;
    for (const o of this.blds) if (Math.abs(o.x - x) < w + o.d.w / 2 + 1.3 && Math.abs(o.z - z) < h + o.d.d / 2 + 1.3) return false; for (const n of this.nodes) if (Math.abs(n.x - x) < w + 3.6 && Math.abs(n.z - z) < h + 3.6) return false;
    return this.blds.some(o => o.tm === tm && Math.hypot(o.x - x, o.z - z) < 17);
  }
  /* ----- enemy commander ----- */
  enemy(dt, tm) {
    const A = this.ais[tm], H = this.hq[tm]; this.cash[tm] += this.D.inc * dt; A.t -= dt; A.wave -= dt; if (A.t > 0) return; A.t = 1.5; const mine = this.units.filter(u => u.tm === tm && !u.dying), army = mine.filter(u => u.k !== 'lug'), lugs = mine.length - army.length;
    if (lugs < 5 && !(this.q[tm].hq || []).length) this.train(tm, 'lug');
    if (!this.blds.some(b => b.tm === tm)) A.b = null; /* no base left: only the troops go on */ else if (!A.b) { const cnt = {}; for (const b of this.blds) if (b.tm === tm) cnt[b.k] = (cnt[b.k] || 0) + 1; const want = {}; want.boi = 1; A.sv = 0; for (const k of A.list) { want[k] = (want[k] || 0) + 1; if ((cnt[k] || 0) < want[k]) { if (this.cash[tm] >= BT[k].c && (!BT[k].need || this.has(tm, BT[k].need))) { this.cash[tm] -= BT[k].c; A.b = { k, t: BT[k].t }; } A.sv = BT[k].c; break; } } }
    else if ((A.b.t -= 1.5) <= 0) { const k = A.b.k; let ok = null; for (let i = 0; i < 160 && !ok; i++) { const o = pick(this.blds.filter(b => b.tm === tm)), a = rnd(0, TAU), r = rnd(6, 15); let x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r; if (k === 'tow' && i < 90 && Math.hypot(x, z) > Math.hypot(H.x, H.z) - 3) continue; if (this.canPlace(k, x, z, tm)) ok = [x, z]; } if (ok) this.addB(k, tm, ...ok); A.b = null; }
    const rich = this.cash[tm] > (A.b ? 120 : A.sv && army.length > 5 + A.n * 2 ? A.sv + 160 : 260); if (rich && army.length < Math.min(this.cap - 6, [13, 26, 34][this.diff]) && this.queued(tm) < 4) { const o = ['bru', 'bru', 'sli']; const num = k => army.filter(u => u.k === k).length, r = k => this.UK.includes(k); if (r('med') && army.length > 4 && num('med') < 2) o.push('med'); if (r('pop') && this.diff) o.push('pop'); if (this.has(tm, 'gar')) { o.push('bik', 'tnk', 'big'); if (r('dzr')) { o.push('dzr'); if (num('cat') < 2) o.push('cat'); if (num('blp') < 1 + this.diff) o.push('blp'); if (!num('fix')) o.push('fix'); } } this.train(tm, pick(o)); }
    for (const u of army) if (u.order.k === 'idle' && this.t - (A.alE || -99) < 6) u.order = { k: 'amove', x: A.alE2[0], z: A.alE2[1] };
    for (const b of this.blds) if (b.fl > 0 && (b.tm === tm || sd(b.tm) === sd(tm) && Math.random() < .3)) { A.alE = this.t; A.alE2 = [b.x, b.z]; }
    if (A.wave <= 0 && army.length >= 3) { A.n++; A.wave = this.D.wave; const n = Math.min(army.length, 3 + A.n * (1 + this.diff)); const T = this.blds.filter(b => sd(b.tm) !== sd(tm)); if (!T.length) return; const t = A.n % 3 === 0 ? pick(T.filter(b => b.k === 'hq')) || pick(T) : pick(T); army.slice().sort(() => Math.random() - .5).slice(0, n).forEach(u => { u.order = { k: 'amove', x: t.x + rnd(-4, 4), z: t.z + rnd(-4, 4) }; if (!land(u.order.x, u.order.z)) u.order.x = t.x, u.order.z = t.z; }); for (const f of this.foes(tm)) this.say(f, this.n > 2 ? `${TEAM[tm].n}: wave ${A.n} is on the move` : `Enemy wave ${A.n} is on the move`, true, 'alarm'); }
    if (this.D.fist) for (const b of this.blds) if (b.tm === tm && b.k === 'sil' && b.ch >= 1) { const t = pick(this.blds.filter(o => sd(o.tm) !== sd(tm) && (o.k !== 'hq' || this.diff > 1))); if (t) { b.ch = 0; this.fist(t.x, t.z, tm); } }
  }
  fist(x, z, tm) { this.fists.push({ x, z, tm, t: 0 }); for (const e of this.foes(tm)) if (!this.cpu(e)) { this.say(e, 'Big Fist incoming. Clear the area', true, 'alarm'); (this.alT ||= this.N.map(() => -99))[e] = this.t; Net.toTeam(e, { m: 'mark', x, z }); if (e === this.tm) this.ping(x, z); } this.say(tm, 'Big Fist away', false, 'alarm'); }
  /* ----- player ----- */
  order(o, us) { us.forEach((u, i) => { u.b && (u.b.reach = 0); if (o.k === 'haul') { u.order = u.k === 'lug' ? { k: 'haul' } : { k: 'move', x: o.x, z: o.z }; if (u.k === 'lug') { u.node = o.n; u.na = rnd(0, TAU); } return; } if (o.k === 'atk') { u.order = u.k === 'lug' ? { k: 'move', x: o.t.x, z: o.t.z } : { k: 'atk', t: o.t }; u.tgt = o.t; return; } if (o.k === 'stop') { u.order = { k: 'idle' }; u.tgt = null; u.home = [u.x, u.z]; return; } const r = Math.sqrt(i) * 1.45, a = i * 2.4; let x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r; if (!land(x, z, 1) || this.block[cellOf(x, z)]) { x = o.x; z = o.z; } u.order = { k: u.k === 'lug' ? 'move' : o.k, x, z }; u.tgt = null; }); }
  /* local click: show the marker straight away, then send the order */
  tellSel(o) { if (!this.sel.length) return; snd.squeak(); if (o.x !== undefined) FX.add(o.x, .12, o.z, 0, 0, 0, 1.6, o.k === 'amove' ? PAL.tom : 0xffffff, .4, 2); this.cmd({ c: 'order', ids: this.sel.map(u => u.id), k: o.k, x: o.x, z: o.z, t: o.t ? o.t.id : 0, n: o.n ? this.nodes.indexOf(o.n) : -1 }); }
  floorAt(mx, my) { _v.set(mx / G.W * 2 - 1, 1 - my / G.Hh * 2, .5).unproject(G.cam).sub(G.cam.position); const t = -G.cam.position.y / _v.y; return [G.cam.position.x + _v.x * t, G.cam.position.z + _v.z * t]; }
  pickAt(mx, my) { let best = null, bd = 30; for (const u of this.units) { if (u.dying) continue; const p = G.project(u.x, u.b ? u.b.y : u.k === 'blp' ? u.y + 1.4 : 1, u.z); if (!p) continue; const d = Math.hypot(p.x - mx, p.y - my) - (u.b ? 0 : 14); if (d < bd) { bd = d; best = u; } } if (best) return best; const [x, z] = this.floorAt(mx, my + 8); return this.blds.find(b => Math.abs(b.x - x) < b.d.w / 2 + .4 && Math.abs(b.z - z) < b.d.d / 2 + .8) || null; }
  jumpIn(u) { if (!u || u.tm !== this.tm || u.dying) return; this.ctrl = u; this.ctT = this.t; this.sel = [u]; this.yawC = u.b && !u.b.riding ? u.b.yaw : u.yaw; this.place = this.drag = null; this.am = this.aimF = false; document.body.classList.add('fp'); this.cmd({ c: 'in', id: u.id }); if (!this.ctrl) return; lockMouse(); banner('You are the ' + u.d.n, 'F to hop out', 1.6); snd.ready(); }
  leave() { if (this.ctrl) { this.cmd({ c: 'out' }); this.drop(); } }
  drop(m) { const u = this.ctrl; if (!u) return; this.ctrl = null; document.body.classList.remove('fp'); this.cx = clamp(u.x, -HX, HX); this.cz = clamp(u.z, -HZ, HZ); try { document.exitPointerLock(); } catch (e) { } if (m) toast(m, true); }
  /* local half: read the controls and turn the camera */
  pilot() {
    const u = this.ctrl, k = In.k, h = In.hit, b = u.b, pad = In.pads[0], F = G.fdt * 60; if (h.KeyF) return this.leave(); if (In.bhit[0] && !document.pointerLockElement && !In.touch) lockMouse(); /* a mouse reports on its own clock, not the screen's: let the turn out over a few pictures, so a steady hand gives a steady turn */ if (document.pointerLockElement) { this.mdx = (this.mdx || 0) + In.dx; const q = Math.abs(this.mdx) < .02 ? this.mdx : this.mdx * (1 - Math.exp(-G.fdt * 62)); this.mdx -= q; this.yawC -= q * .0032 * SET.look; } else if (In.b[1]) this.yawC -= In.dx * .006; if (k.KeyQ) this.yawC += .035 * F; if (k.KeyE) this.yawC -= .035 * F;
    let f = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0), r = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0); if (pad) { r = clamp(r + pad.x, -1, 1); f = clamp(f - pad.y, -1, 1); } if ((!b || b.riding) && (!document.pointerLockElement || b)) this.yawC += angDiff(u.yaw, this.yawC) * Math.min(1, (b ? .08 : .03) * F);
    const e = (In.bhit[0] || h.KeyJ || (pad && pad.hit[2]) ? 1 : 0) | (h.KeyR || (pad && pad.hit[3]) ? 2 : 0) | (h.Space || (pad && pad.hit[0]) ? 4 : 0), I = { f, r, yaw: this.yawC, g: In.b[2] || k.KeyG || (pad && pad.now[5]) ? 1 : 0, e };
    if (this.client) Net.intent(I); else { const p = this.pil.get(this.slot); if (p) { I.e |= p.I.e; p.I = I; } }
  }
  /* host half: move the unit for whoever is inside it */
  steer(u, I, dt) {
    const b = u.b, f = I.f, r = I.r, act = I.e & 1, butt = I.e & 2, jump = I.e & 4, S = Math.sin(I.yaw), C = Math.cos(I.yaw), F = dt * 60; I.e = 0; if (u.dying) return; G.em = [u.x, u.z];
    if (!b || b.riding) { const top = u.d.sp * (b ? 1.35 : 1.4); u.v = lerp(u.v, f * top * (f < 0 ? .5 : 1), Math.min(1, .06 * F)); const tr = -r * (b ? 2.6 : 1.7) * dt * (b ? clamp(u.v / 5, -1, 1) : 1); u.yaw += tr; u.lean = lerp(u.lean || 0, tr * 14 / Math.max(.5, F), .1); u.cd -= dt; u.aim = I.yaw; if (b) { this.ram(u); if (act && !u.ra) { u.ra = { k: 'punch', side: pick([-1, 1]), t: 0 }; let best = null, bd = 3; for (const o of this.units) if (sd(o.tm) !== sd(u.tm) && this.alive(o)) { const d = Math.hypot(o.x - u.x, o.z - u.z); if (d < bd) { bd = d; best = o; } } if (best) { u.ra.side = angDiff(Math.atan2(best.x - u.x, best.z - u.z), u.yaw) < 0 ? 1 : -1; if (best.b) this.ring.hurt(best.b, 18, 60, best.x - u.x, .4, best.z - u.z, 7, b); } else this.smack(b, u.x + Math.sin(u.yaw) * 1.4, u.z + Math.cos(u.yaw) * 1.4, 'butt'); } } else if (u.k === 'blp') { u.v = clamp(u.v, -2, u.d.sp * 1.4); if (act && u.cd <= 0) { u.cd = 1.4; this.drop9(u); } } else if (u.k === 'dzr') { if (act && u.cd <= 0) { const q = { x: u.x + Math.sin(u.yaw) * 2, z: u.z + Math.cos(u.yaw) * 2 }; let T = this.units.find(o => !o.b && sd(o.tm) !== sd(u.tm) && o.k !== 'blp' && Math.hypot(o.x - q.x, o.z - q.z) < 2.6) || this.blds.find(o => sd(o.tm) !== sd(u.tm) && this.dist(q, o) < 1.4); if (T) this.bash(u, T); u.v = Math.max(u.v, u.d.sp * 1.9); u.cd = .8; u.rec = 1; } } else if (u.k === 'cat') { if (act && u.cd <= 0) { u.cd = 3; this.fling(u, u.x + Math.sin(u.tur) * 21, u.z + Math.cos(u.tur) * 21); } } else if (act && u.cd <= 0) { u.cd = 1.7; this.shell(u, u.x + Math.sin(u.tur) * 13, u.z + Math.cos(u.tur) * 13); } return; }
    u.cd -= dt; if (b.heldBy) { if (act) b.grip -= .25; return; } if (u.k === 'pop' && act) return this.pop(u); if ((u.k === 'med' || u.k === 'fix') && butt) return this.burst(u); const l = Math.hypot(f, r) || 1, dx = (S * f - C * r) / l, dz = (C * f + S * r) / l, on = f || r ? 1 : 0, sp = u.d.sp * 1.3; b.mx = dx * sp * on; b.mz = dz * sp * on; if (on) b.wantYaw = Math.atan2(dx, dz);
    if (act) { b.wantYaw = I.yaw; if (b.held) { b.yaw = I.yaw; this.ring.toss(b, 1.15); } else if (u.k === 'sli') { b.start('throwx', .4, { on: () => { const y = b.yaw; let T = { x: u.x + Math.sin(y) * 12, z: u.z + Math.cos(y) * 12 }; let bd = .3; for (const o of this.units) if (sd(o.tm) !== sd(u.tm) && this.alive(o)) { const d = Math.hypot(o.x - u.x, o.z - u.z), a = Math.abs(angDiff(Math.atan2(o.x - u.x, o.z - u.z), y)); if (d < 17 && a < bd) { bd = a; T = o; } } this.lob(u, T); } }); } else b.start('punch', .3); }
    if (butt && !b.held) { if (u.k === 'big') b.start('slam', .75, { on: () => this.slam(u) }); else b.start('butt', .46); } if (jump) b.jump(); const gh = I.g; b.reach = gh && !b.held ? 1 : 0; if (gh && !b.held && !u.gl) { if (this.ring.grab(b)) u.gl = 1; } if (!gh) { if (u.gl && b.held) this.ring.toss(b); u.gl = 0; }
  }
  pilots(dt) { for (const { u, I } of [...this.pil.values()]) this.steer(u, I, dt); G.em = null; }
  input(dt) {
    if (this.done) return; if (this.ctrl) { if (this.ctrl.gone || this.ctrl.dying) this.drop('Your unit is out cold for good'); else return this.pilot(); } const k = In.k, h = In.hit, sp = this.zoom * 1.1 * dt; let mx = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), mz = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0); if (In.win && !In.b[0] && !In.touch) { if (In.ex > G.W - 8) mx = 1; if (!In.ui) { if (In.ex < 8) mx = -1; if (In.ey < 8) mz = -1; if (In.ey > G.Hh - 8) mz = 1; } }
    this.cx += mx * sp; this.cz += mz * sp; if (In.b[1]) { this.cx -= In.dx * this.zoom * .0017; this.cz -= In.dy * this.zoom * .0021; } if (In.wheel) this.zoom = clamp(this.zoom * (1 + clamp(In.wheel, -120, 120) * .0012), 16, 120); this.cx = clamp(this.cx, 4 - HX, HX - 4); this.cz = clamp(this.cz, 6 - HZ, HZ + 2);
    if (h.KeyH) { this.cx = this.hq[this.tm].x; this.cz = this.hq[this.tm].z; } if (h.Space && this.lastA) { this.cx = this.lastA[0]; this.cz = this.lastA[1]; } if (h.KeyX) this.tellSel({ k: 'stop' }); if (h.KeyQ && this.sel.length) { this.am = true; } if (h.KeyF) { if (this.sel.length) return this.jumpIn(this.sel[0]); toast('Select a unit first'); } if (h.KeyZ) { this.sel = this.units.filter(u => u.tm === this.tm && u.k !== 'lug' && !u.dying); this.selB = null; snd.click(); }
    for (let i = 1; i < 10; i++) if (h['Digit' + i]) { if (k.ControlLeft || k.ControlRight || k.ShiftLeft) { this.groups[i] = this.sel.slice(); toast('Group ' + i + ' set'); } else { const g = (this.groups[i] || []).filter(u => !u.gone && !u.dying); if (g.length) { if (this.sel[0] === g[0] && this.sel.length === g.length) { this.cx = g[0].x; this.cz = g[0].z; } this.sel = g; } } }
    const [wx, wz] = this.floorAt(In.x, In.y); this.mw = [wx, wz]; if (h.Escape) { this.place = null; this.aimF = false; this.am = false; this.sel = []; }
    if (In.bhit[0]) {
      if (this.place) { const x = Math.round(wx), z = Math.round(wz); if (this.canPlace(this.place, x, z, this.tm)) { this.cmd({ c: 'place', x, z }); this.place = null; } else { snd.deny(); toast('Build on open ground near your base'); } }
      else if (this.aimF) { this.cmd({ c: 'fist', x: wx, z: wz }); this.aimF = false; }
      else if (this.am) { this.tellSel({ k: 'amove', x: wx, z: wz }); this.am = false; } else this.drag = [In.x, In.y];
    }
    if (In.bup[0] && this.drag) {
      const [x0, y0] = this.drag; this.drag = null; if (Math.hypot(In.x - x0, In.y - y0) > 9) { const a = Math.min(x0, In.x), b = Math.max(x0, In.x), c = Math.min(y0, In.y), d = Math.max(y0, In.y); let s = this.units.filter(u => { if (u.tm !== this.tm || u.dying) return false; const p = G.project(u.x, .8, u.z); return p && p.x >= a && p.x <= b && p.y >= c && p.y <= d; }); if (s.some(u => u.k !== 'lug')) s = s.filter(u => u.k !== 'lug'); this.sel = In.shift ? [...new Set([...this.sel, ...s])] : s; this.selB = null; if (s.length) snd.squeak(); }
      else { const t = this.pickAt(In.x, In.y); const now = performance.now(); if (t && t.tm === this.tm && !t.bld) { if (now - (this.clk || 0) < 320) this.sel = this.units.filter(u => u.tm === this.tm && u.k === t.k && !u.dying && (p => p && p.x > 0 && p.x < G.W && p.y > 0 && p.y < G.Hh)(G.project(u.x, 1, u.z))); else this.sel = In.shift ? [...this.sel, t] : [t]; this.selB = null; this.clk = now; snd.squeak(); if (t.b) t.b.kick(0, 2, 0); } else if (In.touch && this.sel.length) this.rclick(t, wx, wz); else { this.sel = []; this.selB = t && t.bld && t.tm === this.tm ? t : null; } }
    }
    if (In.bhit[2]) { if (this.place || this.aimF || this.am) { this.place = null; this.aimF = this.am = false; } else this.rclick(this.pickAt(In.x, In.y), wx, wz); }
  }
  rclick(t, x, z) { if (!this.sel.length) { if (this.selB && UTAT[this.selB.k] && land(x, z, 1)) { this.selB.rally = [x, z]; this.cmd({ c: 'rally', b: this.selB.id, x, z }); FX.add(x, .1, z, 0, 0, 0, 1.4, PAL.yel, .5, 2); snd.click(); } return; } if (t && sd(t.tm) !== sd(this.tm)) return this.tellSel({ k: 'atk', t }); const n = this.nodes.find(n => Math.hypot(n.x - x, n.z - z) < 3.4); if (n && this.sel.some(u => u.k === 'lug')) return this.tellSel({ k: 'haul', n, x, z }); if (t && t.bld && t.tm === this.tm && (t.k === 'dep' || t.k === 'hq')) return this.tellSel({ k: 'haul', x, z, n: null }); if (land(x, z)) this.tellSel({ k: 'move', x, z }); }
  /* where the driven unit was a step ago and is now, for the camera */
  mark() { const u = this.ctrl; if (!u) { this.mB = null; return; } const p = [u.x, Math.max(-6, u.b ? u.b.y : u.k === 'blp' ? u.y + 1 : 1), u.z]; this.mA = this.mB || p; if (Math.hypot(p[0] - this.mA[0], p[2] - this.mA[2]) > 5) this.mA = p; this.mB = p; }
  draw(d) {
    for (const b of this.blds) drawBuilding(d, b.k, b.x, b.z, b.tm, { sq: b.sq * (.6 + .4 * Math.sin(G.time * 26)), rise: b.rise, yaw: b.yaw, ext: b.ext, len: b.len, ch: b.ch, fl: b.fl * .6, low: b.tm === this.tm && b.k === 'boi' && this.lowNow });
    for (const u of this.units) { if (u.k === 'tnk') drawTank(d, u.x, u.z, u.yaw, u.tur, u.tm, u); else if (u.k === 'dzr') drawDozer(d, u.x, u.z, u.yaw, u.tm, u); else if (u.k === 'cat') drawCat(d, u.x, u.z, u.yaw, u.tur, u.tm, u); else if (u.k === 'blp') drawBlimp(d, u.x, u.y, u.z, u.yaw, u.tm, u); else { if (u.k === 'med' || u.k === 'fix' || u.k === 'pop') drawKit(d, u); if (u.k === 'bik') drawBike(d, u.b.riding ? u.x : u.bx, u.b.riding ? u.y || 0 : .2, u.b.riding ? u.z : u.bz, u.yaw, u.pitch || 0, u.b.riding ? -(u.lean || 0) * .6 : 1.3, TEAM[u.tm].c, u.spin); u.b.draw(d); } }
    for (const u of this.sel) d.ring(u.x, u.k === 'blp' ? u.y - .8 : .06, u.z, u.b ? .85 * u.d.s : 2.2, this.ctrl === u ? PAL.yel : 0xffffff); if (this.selB) { d.ring(this.selB.x, .33, this.selB.z, this.selB.d.w * .75, 0xffffff); if (UTAT[this.selB.k]) { const r = this.selB.rally; d.post(r[0], 0, r[1], .07, 2, PAL.ink); d.box(r[0] + .45, 1.4, r[1], .9, .55, .06, 0, PAL.yel); } }
    d.mt = 1; for (const n of this.nodes) { const k = Math.ceil(n.a / n.m * 16); for (let i = 0; i < k; i++) { const a = i * 2.4 + n.seed, r = Math.sqrt(i) * .52, y = Math.max(0, 1.5 - r * .8); d.box(n.x + Math.cos(a) * r, y * .8, n.z + Math.sin(a) * r, .85, .7, .85, a, [PAL.wood, 0xd29a55, PAL.steel, PAL.yel][i % 4]); } } d.mt = 0;
    for (const s of this.shots) if (s.k === 'brick') d.box(s.x, s.y, s.z, .34, .24, .5, s.life * 9, PAL.brick); else if (s.k === 'drop') { d.box(s.x, s.y, s.z, .55, .35, .8, 0, 0x54465e); d.box(s.x, s.y + .35, s.z, .3, .2, .45, 0, 0x54465e); } else { d.sph(s.x, s.y, s.z, s.k === 'bowl' ? .6 : .38, s.k === 'bowl' ? 0x8a4a2c : PAL.ink); FX.add(s.x, s.y, s.z, 0, 0, 0, .22, 0xffffff, .3, 3); }
    for (const f of this.fists) { const c = TEAM[f.tm].c, y = f.t < 2.4 ? 60 * (1 - (f.t / 2.4) ** 3) : Math.max(0, f.t - 3.3) ** 2 * 40; d.ring(f.x, .15, f.z, 9 * (.9 + .1 * Math.sin(G.time * 12)), sd(f.tm) !== sd(this.tm) ? PAL.tom : 0xffffff); d.cyl(f.x, y + 5, f.z, f.x, y + 22, f.z, 2.3, PAL.cream); d.sph(f.x, y + 3.2, f.z, 3.6, c); for (let i = 0; i < 4; i++) d.sph(f.x - 2.5 + i * 1.7, y + 1.7, f.z + 1.4, 1.35, c); d.sph(f.x + 3.2, y + 3.4, f.z + 1, 1.3, c); }
    if (this.place && this.mw) { const x = Math.round(this.mw[0]), z = Math.round(this.mw[1]), ok = this.canPlace(this.place, x, z, this.tm), b = BT[this.place]; drawBuilding(d, this.place, x, z, this.tm, { fl: .5 + .1 * Math.sin(G.time * 8) }); d.box(x, .02, z, b.w + 1, .08, b.d + 1, 0, ok ? 0x5fd0a5 : 0xf0432c); } if (this.aimF && this.mw) d.ring(this.mw[0], .2, this.mw[1], 9, PAL.yel);
  }
  get free() { return true; }
  camera(dt) {
    if (this.ctrl && this.mB) {
      const u = this.ctrl, A = this.mA, B = this.mB, m = G.k || 0, S = Math.sin(this.yawC), C = Math.cos(this.yawC), x = lerp(A[0], B[0], m), y = lerp(A[1], B[1], m), z = lerp(A[2], B[2], m), e = 1 - Math.exp(-dt * 22), big = u.b ? (u.d.s - 1) * 5 + (u.k === 'bik' ? 2 : 0) : 4.5, D = (8.6 + big) * SET.dist;
      const c = this.cp = this.cp || [x, y, z, 0]; const g2 = this.cg = this.cg && this.cp0 === c ? this.cg : [x, y, z]; this.cp0 = c; const e2 = 1 - Math.exp(-dt * 30); /* twice eased: a rubber body never walks at an even pace */ g2[0] = lerp(g2[0], x, e2); g2[1] = lerp(g2[1], y, e2 * .5); g2[2] = lerp(g2[2], z, e2); c[0] = lerp(c[0], g2[0], e); c[1] = lerp(c[1], g2[1], e * .5); c[2] = lerp(c[2], g2[2], e); const px = c[0] - S * D, pz = c[2] - C * D; let py = c[1] + 1.1 + D * .4, up = 0; /* rises over buildings in the way: gradually, by how far the view runs into them */ for (const b of this.blds) for (let q = .3; q < 1.15; q += .05) { const in2 = Math.min(b.d.w / 2 + 2 - Math.abs(b.x - c[0] + S * D * q), b.d.d / 2 + 2 - Math.abs(b.z - c[2] + C * D * q)); if (in2 > 0) up = Math.max(up, (Math.min(13, (b.d.h + 1.6) / Math.min(1, q)) - py) * Math.min(1, in2 / 1.4)); } const e3 = 1 - Math.exp(-dt * 9); this.cu = lerp(this.cg.up || 0, up, e3); this.cg.up = this.cu; c[3] = lerp(c[3], this.cu, e3); py += c[3];
      G.light(c[0] + S * 22, 0, c[2] + C * 22, 58); G.fov(G.wide(u.v > 6 ? (u.v - 6) * .5 : 0)); G.look(px, py, pz, c[0] + S * 7, c[1] + 1.4, c[2] + C * 7); return;
    }
    G.fov(42);
    this.cp = null; const z = this.zoom; G.light(this.cx, 0, this.cz, clamp(z * 1.05, 26, 100)); const off = G.W > 700 ? z * .12 : 0; G.look(this.cx + off, z * .8, this.cz + z * .62, this.cx + off, 0, this.cz);
  }
  /* what an army is called: the people who run it, or its own name when the computer does */
  who(t) { if (!Net.on) return t === this.tm ? 'You' : TEAM[t].n; const L = Net.players.filter(p => this.arm(p) === t).map(p => p.name); return L.length ? L.join(' and ') : TEAM[t].n; }
  role(t) { return t === this.tm ? 0 : sd(t) === sd(this.tm) ? 1 : 2; }
  names9(o) {
    const me = this.ctrl, T = [], L = [], full = this.N.map(t => `${this.who(t)} (${ROLE9[this.role(t)]})`); o.font = '700 14px Rubik,sans-serif';
    for (const b of this.blds) { const r = this.role(b.tm), hq = b.k === 'hq'; if (!r) continue; const p = G.project(b.x, b.d.h + (hq ? 2.6 : 1.5), b.z); if (!p) continue; if (hq) T.push([p.x, p.y, full[b.tm], r, TEAM[b.tm].css, 15]); else if (!me || Math.hypot(b.x - me.x, b.z - me.z) < 45) o.mark(p.x, p.y - 6, 7, r); }
    for (const u of this.units) { if (u.dying || u === me) continue; const r = this.role(u.tm); if (!r && u.pilot === undefined) continue; const d = me ? Math.hypot(u.x - me.x, u.z - me.z) : 0; if (d > 48) continue; const p = G.project(u.x, u.b ? Math.max(u.b.p[1], .6) + 1 : 3.6 + (u.k === 'blp' ? u.y : 0), u.z); if (!p || p.x < -40 || p.y < -20 || p.x > G.W + 40 || p.y > G.Hh + 40) continue; const s = me ? clamp(9 - d * .12, 4.5, 8) : clamp(260 / this.zoom, 5, 8); if (u.pilot !== undefined && Net.on) { const n = Net.name(u.pilot); if (n) { T.push([p.x, p.y - 4, `${n} (${r ? ROLE9[r] : 'your army'})`, r, TEAM[u.tm].css]); continue; } } if (r) { o.mark(p.x, p.y - 7, s, r); L.push({ o: u, k: u.tm, x: u.x, y: u.z, sy: p.y, p, r }); } }
    for (const h of lead9(L, me ? 8 : clamp(this.zoom * .24, 7, 18))) T.push([h.p.x, h.top - 17, full[h.k], h.r, TEAM[h.k].css]);
    /* what the mouse is over */ if (!me && this.hovT !== (this.t * 8 | 0)) { this.hovT = this.t * 8 | 0; this.hov = In.x < G.W - 340 ? this.pickAt(In.x, In.y) : null; } const v = !me && this.hov; if (v && !v.dying && this.role(v.tm)) T.push([In.x, In.y - 24, `${v.d.n}, ${full[v.tm]}`, this.role(v.tm), TEAM[v.tm].css, 14]);
    tags9(o, T, 1, 4, G.W - (me ? 4 : 344));
  }
  hud(o) {
    this.lowNow = this.low(this.tm); const bar = (x, y, w, f, c) => { o.fillStyle = '#2a1836'; o.fillRect(x - w / 2 - 1.5, y - 1.5, w + 3, 7); o.fillStyle = c; o.fillRect(x - w / 2, y, w * clamp(f, 0, 1), 4); };
    for (const u of this.units) if (!u.dying && (u.hp < u.max || this.sel.includes(u)) && u.pilot === undefined) { const p = G.project(u.x, u.b ? Math.max(u.b.p[1], .6) + .7 : 3 + (u.k === 'blp' ? u.y : 0), u.z); if (p) bar(p.x, p.y, u.b ? 26 : 44, u.hp / u.max, sd(u.tm) !== sd(this.tm) ? '#ff5a48' : u.tm === this.tm ? '#ffc52e' : '#4fe08a'); }
    for (const b of this.blds) if (b.hp < b.max * .995 || b === this.selB) { const p = G.project(b.x, b.d.h + 1, b.z); if (p) bar(p.x, p.y, 60, b.hp / b.max, sd(b.tm) !== sd(this.tm) ? '#ff5a48' : b.tm === this.tm ? '#ffc52e' : '#4fe08a'); }
    this.names9(o);
    if (this.drag && Math.hypot(In.x - this.drag[0], In.y - this.drag[1]) > 9) { o.strokeStyle = '#fff'; o.lineWidth = 2; o.fillStyle = 'rgba(255,255,255,.14)'; const a = [this.drag[0], this.drag[1], In.x - this.drag[0], In.y - this.drag[1]]; o.fillRect(...a); o.strokeRect(...a); }
    if (this.ctrl && !document.pointerLockElement && !In.touch) { o.font = '700 15px Rubik,sans-serif'; o.textAlign = 'center'; o.lineWidth = 4; o.strokeStyle = '#2a1836'; const t = 'Click to look around with the mouse'; o.strokeText(t, G.W / 2, G.Hh - 82); o.fillStyle = '#ffc52e'; o.fillText(t, G.W / 2, G.Hh - 82); }
    if (this.ctrl) { const u = this.ctrl, x = G.W / 2, y = G.Hh - 66, r = (yy, f, c, t) => { o.fillStyle = '#2a1836'; o.beginPath(); o.roundRect(x - 142, yy, 284, 22, 11); o.fill(); o.fillStyle = c; o.beginPath(); o.roundRect(x - 139, yy + 3, Math.max(16, 278 * clamp(f, 0, 1)), 16, 8); o.fill(); o.fillStyle = '#fff'; o.font = '700 13px Rubik,sans-serif'; o.textAlign = 'center'; o.fillText(t, x, yy + 16); }; r(y, u.hp / u.max, '#d8361f', 'Health'); if (u.b) r(y + 27, u.b.stun / 100, '#8a5cc8', u.b.heldBy ? 'Mash punch to break free' : u.b.ko > 0 ? 'Out cold' : 'Wobble'); }
    if (this.am || this.aimF) { o.font = '700 14px Rubik,sans-serif'; o.textAlign = 'left'; o.lineWidth = 4; o.strokeStyle = '#2a1836'; const t = this.am ? 'Attack move: click a spot' : 'Big Fist: click a target'; o.strokeText(t, In.x + 16, In.y - 8); o.fillStyle = '#ffc52e'; o.fillText(t, In.x + 16, In.y - 8); }
  }
  /* ----- online ----- */
  snap() {
    const w = new Wr(), K = Object.keys(UT), KB = Object.keys(BT); w.u8(1); w.f32(this.t); w.u16(this.units.length);
    for (const u of this.units) { const b = u.b; w.u16(u.id); w.u8(K.indexOf(u.k) | (u.tm & 1 ? 16 : 0) | (u.dying ? 32 : 0) | (u.tm & 2 ? 64 : 0)); w.u8(u.pilot === undefined ? 255 : u.pilot); w.u01(u.hp / u.max); if (b) { w.u8((b.ko > 0 ? 1 : 0) | (b.dead ? 2 : 0) | (b.riding ? 4 : 0) | (b.carry ? 8 : 0) | (b.heldBy ? 16 : 0)); w.body(b); } if (u.k === 'bik') { w.xy(b.riding ? u.x : u.bx); w.xy(b.riding ? u.y || 0 : 0); w.xy(b.riding ? u.z : u.bz); w.ang(u.yaw); w.i8((u.lean || 0) * 100); w.ang(u.spin); } if (VEH[u.k]) { w.xy(u.x); w.xy(u.y || 0); w.xy(u.z); w.ang(u.yaw); w.ang(u.tur); w.u01(u.wob); w.u01(u.rec); w.u01(u.fl); } }
    w.u8(this.blds.length); for (const b of this.blds) { w.u16(b.id); w.u8(KB.indexOf(b.k) | (b.tm & 1 ? 16 : 0) | (b.tm & 2 ? 64 : 0)); w.xy(b.x); w.xy(b.z); w.u01(b.hp / b.max); w.u01(b.rise); w.u01(b.sq); w.u01(b.fl); w.ang(b.yaw); w.u01(b.ext); w.u8((b.len || 0) * 20); w.u01(b.ch); w.xy(b.rally[0]); w.xy(b.rally[1]); }
    w.u8(Math.min(255, this.shots.length)); for (const s of this.shots.slice(0, 255)) { w.xy(s.x); w.xy(s.y); w.xy(s.z); w.u8(SHOT.indexOf(s.k)); } w.u8(this.fists.length); for (const f of this.fists) { w.xy(f.x); w.xy(f.z); w.u8(f.tm); w.f32(f.t); } return w.done();
  }
  uiState() { return { m: 'ui', cash: this.cash.map(Math.floor), builds: this.builds, q: this.q, raid: Math.max(0, this.raidAt - this.t), n: this.nodes.map(n => Math.round(n.a)), rd: !!this.raided }; }
  setUI(m) { this.cash = m.cash; this.builds = m.builds; this.q = m.q; this.raidAt = this.t + m.raid; m.n.forEach((a, i) => this.nodes[i].a = a); this.raided = m.rd; if (this.place && !(this.builds[this.tm] && this.builds[this.tm].k === this.place)) this.place = null; }
  read(buf) {
    const r = new Rd(buf), K = Object.keys(UT), KB = Object.keys(BT); r.u8(); const s = { t: r.f32(), u: new Map(), b: [], s: [], f: [] };
    for (let n = r.u16(); n--;) { const id = r.u16(), a = r.u8(), o = { k: K[a & 15], tm: (a & 16 ? 1 : 0) + (a & 64 ? 2 : 0), dying: a & 32, pilot: r.u8(), hp: r.u01() }; if (!VEH[o.k]) { o.fl = r.u8(); o.body = r.body(); } if (o.k === 'bik') { o.x = r.xy(); o.y = r.xy(); o.z = r.xy(); o.yaw = r.ang(); o.lean = r.i8() / 100; o.spin = r.ang(); } if (VEH[o.k]) { o.x = r.xy(); o.y = r.xy(); o.z = r.xy(); o.yaw = r.ang(); o.tur = r.ang(); o.wob = r.u01(); o.rec = r.u01(); o.f = r.u01(); } s.u.set(id, o); }
    for (let n = r.u8(); n--;) { const id = r.u16(), a = r.u8(); s.b.push({ id, k: KB[a & 15], tm: (a & 16 ? 1 : 0) + (a & 64 ? 2 : 0), x: r.xy(), z: r.xy(), hp: r.u01(), rise: r.u01(), sq: r.u01(), fl: r.u01(), yaw: r.ang(), ext: r.u01(), len: r.u8() / 20, ch: r.u01(), rally: [r.xy(), r.xy()] }); }
    for (let n = r.u8(); n--;) s.s.push({ x: r.xy(), y: r.xy(), z: r.xy(), k: SHOT[r.u8()] || 'shell', life: performance.now() / 1000 }); for (let n = r.u8(); n--;) s.f.push({ x: r.xy(), z: r.xy(), tm: r.u8(), t: r.f32() }); this.tape.add(s);
  }
  replay(dt) {
    const T = this.tape.at(); if (!T) return; const [A, B, k] = T, by = this.byId ||= new Map(); this.t = this.tape.now;
    for (const [id, c] of B.u) { const a = A.u.get(id) || c; let u = by.get(id); if (!u) { u = this.addU(c.k, c.tm, 0, 0, id); by.set(id, u); } u.hp = c.hp * u.max; u.dying = c.dying ? 1 : 0; u.pilot = c.pilot === 255 ? undefined : c.pilot; const b = u.b; if (b) { mixBody(b, a.body, c.body, k); b.ko = c.fl & 1; b.dead = !!(c.fl & 2); b.riding = !!(c.fl & 4); b.carry = c.fl & 8 ? PAL.wood : 0; b.heldBy = c.fl & 16 ? 1 : null; u.x = b.x; u.z = b.z; } if (c.x !== undefined) { const j = Math.hypot(c.x - a.x, c.z - a.z) > 5 ? 1 : k, x = lerp(a.x, c.x, j), z = lerp(a.z, c.z, j); u.y = lerp(a.y, c.y, j); u.yaw = a.yaw + angDiff(c.yaw, a.yaw) * k; if (b) { u.bx = x; u.bz = z; u.lean = c.lean; u.spin = c.spin; if (b.riding) { u.x = x; u.z = z; } } else { u.x = x; u.z = z; u.tur = a.tur + angDiff(c.tur, a.tur) * k; u.wob = c.wob; u.rec = c.rec; u.fl = c.f; } } }
    if (this.units.some(u => !B.u.has(u.id))) { for (const u of this.units) if (!B.u.has(u.id)) { u.gone = true; by.delete(u.id); } this.units = this.units.filter(u => !u.gone); this.ring.bodies = this.units.filter(u => u.b).map(u => u.b); this.sel = this.sel.filter(u => !u.gone); }
    this.sel = this.sel.filter(u => !u.dying); const old = new Map(this.blds.map(b => [b.id, b])); this.blds = B.b.map(n => { const b = old.get(n.id) || { bld: true, d: BT[n.k], max: BT[n.k].hp }; Object.assign(b, n); b.hp = n.hp * b.max; if (n.k === 'hq') this.hq[n.tm] = b; this.smoke(b, dt); return b; }); if (this.selB && !this.blds.includes(this.selB)) this.selB = null;
    this.shots = B.s.map((s, i) => { const a = A.s.length === B.s.length ? A.s[i] : s; return { ...s, x: lerp(a.x, s.x, k), y: lerp(a.y, s.y, k), z: lerp(a.z, s.z, k) }; }); this.fists = B.f.map((f, i) => ({ ...f, t: A.f.length === B.f.length ? lerp(A.f[i].t, f.t, k) : f.t })); for (let i = this.pings.length; i--;) if ((this.pings[i].t -= dt) < 0) this.pings.splice(i, 1);
  }
  joined(p) { p.ar = p.ar === undefined || sd(p.ar) !== p.tm || p.ar >= this.n ? this.seat(p) : p.ar; return this.opts(); }
  left(slot) { const p = this.pil.get(slot); if (p) this.eject(p.u); }
  heard(slot, I) { const p = this.pil.get(slot); if (p) { I.e |= p.I.e; p.I = I; } }
  minimap(c, w, h) {
    const MW = 2 * HX + 8, MH = 2 * HZ + 8, X = x => (x + MW / 2) / MW * w, Z = z => (z + MH / 2) / MH * h; if (this.mapFor !== this.map) { this.mapPic = null; this.mapFor = this.map; }
    if (!this.mapPic) {
      const cv = this.mapPic = document.createElement('canvas'), C = c, out = (p, n) => { for (let i = 0; i <= n; i++) { const a = i / n * TAU, r = edgeR(a, p); c[i ? 'lineTo' : 'moveTo'](X(p[0] + Math.cos(a) * r), Z(p[1] + Math.sin(a) * r)); } }; cv.width = w; cv.height = h; c = cv.getContext('2d'); let img = this.mapImg; if (MAP.pal) { img = document.createElement('canvas'); img.width = w; img.height = h; paintMap(img.getContext('2d'), w, h, MAP); }
      const put = L => { c.save(); c.beginPath(); for (const p of L) out(p, 60); c.clip(); c.drawImage(img, X(-HX - 8), Z(-HZ - 6), (2 * HX + 16) / MW * w, (2 * HZ + 12) / MH * h); c.restore(); }; c.fillStyle = '#1597a5'; c.fillRect(0, 0, w, h); put(PARTS); c.fillStyle = '#1597a5'; for (const p of PITS) { c.beginPath(); c.ellipse(X(p[0]), Z(p[1]), p[2] / MW * w, p[3] / MH * h, 0, 0, 7); c.fill(); }
      c.fillStyle = '#c98a4c'; for (const b of BRIDGES) c.fillRect(X(b[0] - b[2] / 2), Z(b[1] - b[3] / 2), b[2] / MW * w, b[3] / MH * h); if (ISLES.length) put(ISLES); c = C;
    } c.drawImage(this.mapPic, 0, 0, w, h); c.fillStyle = '#b9793f'; for (const n of this.nodes) if (n.a > 40) c.fillRect(X(n.x) - 3, Z(n.z) - 3, 6, 6); for (const b of this.blds) { c.fillStyle = ['#e0321c', '#5a38d8', '#ff9d0a', '#1f7be0'][b.tm]; c.fillRect(X(b.x) - b.d.w * .7, Z(b.z) - b.d.d * .7, b.d.w * 1.4, b.d.d * 1.4); } for (const u of this.units) { c.fillStyle = '#2a1836'; c.fillRect(X(u.x) - 2.5, Z(u.z) - 2.5, 5, 5); c.fillStyle = ['#ff6a50', '#a48cff', '#ffc862', '#6cb8ff'][u.tm]; c.fillRect(X(u.x) - 1.5, Z(u.z) - 1.5, 3, 3); } for (const p of this.pings) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(X(p.x), Z(p.z), 4 + (p.t % 1) * 12, 0, 7); c.stroke(); } c.strokeStyle = '#fff'; c.lineWidth = 1.5; const v = this.zoom * .5; c.strokeRect(X(this.cx - v), Z(this.cz - v * .7), v * 2 / MW * w, v * 1.3 / MH * h); }
}
const UTAT = { hq: 1, gym: 1, gar: 1 };
