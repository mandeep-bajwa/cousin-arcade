class_name World extends RefCounted
## The shape of a level: where the ground is and what it is made of. Same numbers as the first version of the game.
const VOID := -400.0
enum { ROAD, OFF, ICE, MUD, WATER, BOOST, DRIFT }
var T: Dictionary
var hw: float
var g: float
var length: float
var ds: float
var n := 0
var X := PackedFloat32Array(); var Z := PackedFloat32Array(); var H := PackedFloat32Array(); var TX := PackedFloat32Array(); var TZ := PackedFloat32Array()
var ramps: Array = []; var patches: Array = []; var rocks: Array = []
const E := 300
const GN := 600
var near := PackedInt32Array()
## results of the last probe
var p_h := 0.0; var p_s := 0.0; var p_lat := 0.0; var p_surf := ROAD; var p_i := 0; var p_boost := 0.0

static func i32(v: int) -> int:
	v &= 0xffffffff
	return v - 0x100000000 if v & 0x80000000 else v
static func hash3(a: int, b: int, c: int) -> float:
	var h := i32(i32(a * 374761393) + i32(b * 668265263) + i32(c * 1274126177))
	h = i32((h ^ ((h & 0xffffffff) >> 13)) * 1274126177)
	h &= 0xffffffff
	return float((h ^ (h >> 16)) & 0xffffffff) / 4294967296.0
static func noise(x: float, z: float, s: int = 0) -> float:
	var i := floori(x); var j := floori(z); var u := x - i; var v := z - j
	var a := u * u * (3.0 - 2.0 * u); var b := v * v * (3.0 - 2.0 * v)
	return lerpf(lerpf(hash3(i, j, s), hash3(i + 1, j, s), a), lerpf(hash3(i, j + 1, s), hash3(i + 1, j + 1, s), a), b) * 2.0 - 1.0
static func fbm(x: float, z: float, o: int, s: int) -> float:
	var a := 0.5; var r := 0.0
	for k in o:
		r += a * noise(x, z, s + k); x *= 2.03; z *= 2.03; a *= 0.5
	return r

func _init(t: Dictionary) -> void:
	T = t; hw = t.hw; g = t.g; _road()

func _even(q: PackedVector3Array) -> Array:
	var D := PackedFloat64Array([0.0]); var L := 0.0
	for i in range(1, q.size() + 1):
		var a := q[i - 1]; var b := q[i % q.size()]; L += Vector2(a.x - b.x, a.y - b.y).length(); D.append(L)
	var m := roundi(L / 2.0); var r := PackedVector3Array(); var j := 0
	for i in m:
		var s := i * L / m
		while D[j + 1] < s: j += 1
		r.append(q[j].lerp(q[(j + 1) % q.size()], (s - D[j]) / (D[j + 1] - D[j])))
	return [r, L]

func _road() -> void:
	var P: Array = T.pts; var c := P.size(); var raw := PackedVector3Array()
	for i in c:
		var a := P[(i + c - 1) % c] as Vector3; var b := P[i] as Vector3; var d := P[(i + 1) % c] as Vector3; var e := P[(i + 2) % c] as Vector3
		for k in 40:
			var t := k / 40.0
			raw.append(0.5 * (2.0 * b + (d - a) * t + (2.0 * a - 5.0 * b + 4.0 * d - e) * t * t + (3.0 * b - a - 3.0 * d + e) * t * t * t))
	var q: PackedVector3Array = _even(raw)[0]
	for k in 90:
		var o := q.duplicate(); var m := q.size()
		for i in m: q[i] = (o[(i + m - 1) % m] + o[i] * 2.0 + o[(i + 1) % m]) / 4.0
	var ev := _even(q); q = ev[0]; length = ev[1]; n = q.size(); ds = length / n
	for a in [X, Z, H, TX, TZ]: a.resize(n)
	var hh := PackedFloat32Array(); hh.resize(n)
	for i in n: X[i] = q[i].x; Z[i] = q[i].y; hh[i] = q[i].z
	for k in 6:
		var o := hh.duplicate()
		for i in n: hh[i] = (o[(i + n - 1) % n] + o[i] * 2.0 + o[(i + 1) % n]) / 4.0
	H = hh
	for i in n:
		var a := (i + n - 1) % n; var b := (i + 1) % n; var v := Vector2(X[b] - X[a], Z[b] - Z[a]).normalized(); TX[i] = v.x; TZ[i] = v.y
	near.resize(GN * GN); near.fill(-1); var best := PackedFloat32Array(); best.resize(GN * GN); best.fill(1e9); var R := 46
	for i in n:
		var cx := roundi(X[i] + E); var cz := roundi(Z[i] + E)
		for z in range(maxi(0, cz - R), mini(GN - 1, cz + R) + 1):
			for x in range(maxi(0, cx - R), mini(GN - 1, cx + R) + 1):
				var dx := x - E - X[i]; var dz := z - E - Z[i]; var d := dx * dx + dz * dz; var k := z * GN + x
				if d < best[k] and d < R * R: best[k] = d; near[k] = i
	for r in T.ramps: ramps.append({ s = r[0] * length, len = r[1], h = r[2], lat = r[3], w = r[4] })
	for b in T.boosts:
		var p := at(b[0] * length, b[1]); patches.append({ x = p.x, z = p.z, r = 3.6, k = BOOST, yaw = p.yaw, y = p.y })
	for b in T.patches:
		var p := at(b[0] * length, b[1]); patches.append({ x = p.x, z = p.z, r = b[2], k = b[3], yaw = p.yaw, y = p.y })
	for b in T.rocks:
		var p := at(b[0] * length, b[1]); rocks.append({ x = p.x, z = p.z, r = b[2], y = p.y })

func at(s: float, lat: float = 0.0) -> Dictionary:
	s = fposmod(s, length); var f := s / ds; var i := int(f) % n; var j := (i + 1) % n; var t := f - floorf(f)
	var v := Vector2(lerpf(TX[i], TX[j], t), lerpf(TZ[i], TZ[j], t)).normalized()
	return { x = lerpf(X[i], X[j], t) - v.y * lat, z = lerpf(Z[i], Z[j], t) + v.x * lat, y = lerpf(H[i], H[j], t), yaw = atan2(v.x, v.y), tx = v.x, tz = v.y }

func height(x: float, z: float) -> float: return T.nat.call(x, z)

func ramp_at(s: float, lat: float) -> float:
	var h := 0.0
	for r in ramps:
		var d: float = s - r.s
		if d < -length / 2.0: d += length
		if d >= 0.0 and d <= r.len:
			var e := clampf((r.w / 2.0 - absf(lat - r.lat)) / 1.2, 0.0, 1.0)
			if e > 0.0: h = maxf(h, r.h * pow(d / r.len, 1.25) * e)
	return h

func probe(x: float, z: float) -> float:
	var gx := roundi(x + E); var gz := roundi(z + E); var k := -1
	if gx >= 0 and gz >= 0 and gx < GN and gz < GN: k = near[gz * GN + gx]
	if k < 0: p_h = height(x, z); p_lat = 60.0; p_surf = OFF; return p_h
	var dx := x - X[k]; var dz := z - Z[k]; var f := (dx * TX[k] + dz * TZ[k]) / ds; var i := k
	if f < 0.0: i = (k + n - 1) % n; f += 1.0
	f = clampf(f, 0.0, 1.0); var j := (i + 1) % n
	p_lat = -dx * TZ[k] + dz * TX[k]; p_s = (i + f) * ds; p_i = i; var a := absf(p_lat); var rh := lerpf(H[i], H[j], f)
	if a <= hw + 1.5: p_h = rh + ramp_at(p_s, p_lat); p_surf = OFF if a > hw else ROAD; return p_h
	p_surf = OFF; p_h = lerpf(rh - 0.12, height(x, z), smoothstep(hw + 1.5, 40.0, a)); return p_h

func surface(x: float, z: float) -> int:
	var k := p_surf
	for p in patches:
		var d := Vector2(p.x - x, p.z - z).length()
		if d < p.r:
			if p.k == BOOST: p_boost = p.yaw; return BOOST
			k = p.k
	return k

static func new_like(o: World) -> World: return o
