/* Small modelling kit: put coloured shapes together, get one mesh per kind of surface back. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const col = new THREE.Color(), m4 = new THREE.Matrix4(), eu = new THREE.Euler(), qt = new THREE.Quaternion(), ps = new THREE.Vector3(), sc = new THREE.Vector3();
export const MAT = {};
export function materials() {
  Object.assign(MAT, {
    paint: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .32, metalness: .15, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.1 }),
    matte: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .78, metalness: 0 }), soft: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .85, sheen: .6, sheenRoughness: .5, sheenColor: new THREE.Color(.5, .5, .5) }),
    metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .26, metalness: .95, envMapIntensity: 1.2 }), dark: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .25 }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), glass: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .05, metalness: .1, transparent: true, opacity: .42, clearcoat: 1, envMapIntensity: 1.6 }), flat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, flatShading: true }), wood: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 }), snowy: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), conc: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), leaf: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide })
  }); return MAT;
}
export const G = {
  box: (w, h, d, r = .06, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), sph: (r = 1, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b), ico: (r = 1, d = 1) => new THREE.IcosahedronGeometry(r, d), cyl: (a, b, h, n = 18, o = false) => new THREE.CylinderGeometry(a, b, h, n, 1, o), cone: (r, h, n = 14) => new THREE.ConeGeometry(r, h, n), cap: (r, l, n = 12) => new THREE.CapsuleGeometry(r, l, 6, n), tor: (r, t, a = Math.PI * 2, n = 24) => new THREE.TorusGeometry(r, t, 10, n, a), disc: (r, n = 24) => new THREE.CircleGeometry(r, n), plane: (w, h) => new THREE.PlaneGeometry(w, h), lathe: (p, n = 24) => new THREE.LatheGeometry((p[0][1] > p[p.length - 1][1] ? [...p].reverse() : p).map(v => new THREE.Vector2(...v)), n),
  tube: (p, r, n = 24, k = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(v => new THREE.Vector3(...v))), n, r, k), dome: (r, a = 20, b = 10, th = Math.PI / 2) => new THREE.SphereGeometry(r, a, b, 0, Math.PI * 2, 0, th)
};
/* k.add(shape, colour, [x,y,z], [rx,ry,rz], [sx,sy,sz] or one number, surface) */
export class Kit {
  constructor() { this.p = {}; }
  add(g, c, p = [0, 0, 0], r, s = 1, mat = 'matte', fn) { if (g.index === null) { const n = g.attributes.position.count, ix = new Uint32Array(n); for (let i = 0; i < n; i++) ix[i] = i; g.setIndex(new THREE.BufferAttribute(ix, 1)); } eu.set(...(r || [0, 0, 0])); Array.isArray(s) ? sc.set(...s) : sc.setScalar(s); m4.compose(ps.set(...p), qt.setFromEuler(eu), sc); const P = g.attributes.position; const n = P.count, C = new Float32Array(n * 3); col.set(c); for (let i = 0; i < n; i++) { let k = fn ? fn(P.getX(i), P.getY(i), P.getZ(i)) : 1; if (k && k.isColor) { C[i * 3] = k.r; C[i * 3 + 1] = k.g; C[i * 3 + 2] = k.b; } else { C[i * 3] = col.r * k; C[i * 3 + 1] = col.g * k; C[i * 3 + 2] = col.b * k; } } g.applyMatrix4(m4); if (m4.determinant() < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(a)) g.deleteAttribute(a); g.morphAttributes = {}; g.clearGroups && g.clearGroups(); (this.p[mat] ||= []).push(g); return this; }
  geos() { const o = {}; for (const k in this.p) o[k] = this.p[k].length > 1 ? mergeGeometries(this.p[k]) : this.p[k][0]; return o; }
  build(shadow = true) { const g = new THREE.Group(), o = this.geos(); for (const k in o) { const m = new THREE.Mesh(o[k], MAT[k]); m.castShadow = shadow && k !== 'glow' && k !== 'glass'; m.receiveShadow = k !== 'glow'; g.add(m); } return g; }
}
/* the same thing many times over; each entry: { x, y, z, ry, s, c } */
export function many(kit, L, shadow = true, near = false) { const g = new THREE.Group(), o = kit.geos(); if (!L.length) return g; for (const k in o) { const m = new THREE.InstancedMesh(o[k], MAT[k], L.length); L.forEach((e, i) => { eu.set(e.rx || 0, e.ry || 0, e.rz || 0); Array.isArray(e.s) ? sc.set(...e.s) : sc.setScalar(e.s ?? 1); m4.compose(ps.set(e.x, e.y, e.z), qt.setFromEuler(eu), sc); m.setMatrixAt(i, m4); if (e.c) m.setColorAt(i, col.set(e.c)); }); m.castShadow = shadow && k !== 'glow' && k !== 'glass'; m.receiveShadow = k !== 'glow'; m.computeBoundingSphere(); m.frustumCulled = true; g.add(m); } return g; }
/* split a long list into neighbourhoods so that only what is in view gets drawn */
export function spread(make, L, cell = 130, shadow = true) { const g = new THREE.Group(), B = new Map(); for (const e of L) { const k = Math.floor(e.x / cell) + ',' + Math.floor(e.z / cell); (B.get(k) || B.set(k, []).get(k)).push(e); } let geo = null; for (const l of B.values()) { const k = make(); if (geo) k.geos = () => geo; else { geo = k.geos(); k.geos = () => geo; } g.add(many(k, l, shadow)); } return g; }
export const shade = (c, k) => { const q = new THREE.Color(c); return k < 1 ? q.multiplyScalar(k) : q.lerp(new THREE.Color('#fff'), k - 1); };
