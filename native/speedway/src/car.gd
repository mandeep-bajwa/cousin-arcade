class_name Car extends Node3D
## Driving model carried over from the first version, plus a body that leans, dives and squats, wheels that follow the ground, dust and skid marks.
const VEH := { dart = [84, 36, 80], rascal = [76, 48, 72], hopper = [70, 58, 62], bruiser = [62, 74, 52], wasp = [96, 12, 95], trident = [88, 28, 86], mammoth = [46, 98, 36] }
var w: World
var v := Vector3.ZERO; var yaw := 0.0; var spin := 0.0; var steer := 0.0; var air := false; var bst := 0.0; var dr := 0.0; var surf := 0; var skid := 0.0
var vmax: float; var acc: float; var turn: float; var grip: float; var jv: float
var inp := { thr = 0.0, brk = 0.0, steer = 0.0, hand = false, jump = false }; var held := false
var s := 0.0; var prog := 0.0; var lap := 0; var bot := false; var lane := 0.0; var fwd := 0.0
var body: Node3D; var wheels: Array = []; var steerers: Array = []; var up := Vector3.UP; var tilt := Vector2.ZERO; var tv := Vector2.ZERO; var old_v := Vector3.ZERO; var squash := 0.0; var sq_v := 0.0
var dust: Array = []; var p0 := Transform3D(); var p1 := Transform3D()
signal landed(hard: float)

func setup(world: World, id: String, who: String, color: Color, i: int, pace := 1.0) -> void:
	w = world; var V: Array = VEH[id]; vmax = (29.0 + V[0] * .15) * pace; acc = 13.0 + V[0] * .11; turn = 1.45 + V[2] * .0115; grip = 4.0 + V[2] * .055; jv = 5.1 + (100 - V[1]) * .043
	var m: Node3D = (load("res://art/car/%s.glb" % id) as PackedScene).instantiate(); add_child(m)
	Look.car(m, color); body = m.find_child("body", true, false)
	for q in m.find_children("wheel*", "Node3D", true, false):
		if q.name.substr(5).is_valid_int(): wheels.append(q)
	for q in m.find_children("steer*", "Node3D", true, false): steerers.append(q)
	var X: Dictionary = {}; var holder := m.find_child(id, true, false); if holder and holder.has_meta("extras"): X = holder.get_meta("extras")
	var seat: Array = X.get("seat", [0, .46, -.38])
	var p: Node3D = (load("res://art/car/p-%s.glb" % who) as PackedScene).instantiate(); Look.car(p, Color.WHITE); body.add_child(p); p.position = Vector3(seat[0], seat[1], seat[2])
	for k in 2:
		var d := Look.dust(); add_child(d); d.position = Vector3(-.8 if k else .8, .15, -1.0); dust.append(d)
	var a := w.at(-9.0 - (i >> 1) * 7.0, 3.4 if i % 2 else -3.4); position = Vector3(a.x, a.y, a.z); yaw = a.yaw; w.probe(a.x, a.z); s = w.p_s; prog = s - w.length; lane = 3.4 if i % 2 else -3.4

func reset() -> void:
	var a := w.at(s, clampf(w.p_lat, -4, 4)); position = Vector3(a.x, a.y + .3, a.z); yaw = a.yaw; v = Vector3.ZERO; spin = 0.0; air = true

func think() -> void:
	var ahead := 9.0 + fwd * .55; var a := w.at(s + ahead, lane); var d := wrapf(atan2(a.x - position.x, a.z - position.z) - yaw, -PI, PI)
	inp.steer = clampf(-d * 2.6, -1.0, 1.0); inp.thr = 1.0 if absf(d) < .5 or fwd < 16.0 else .35; inp.brk = 1.0 if absf(d) > .8 and fwd > 20.0 else 0.0
	for r in w.rocks:
		var q := Vector2(r.x - position.x, r.z - position.z)
		if q.length() < 26.0 and absf(wrapf(atan2(q.x, q.y) - yaw, -PI, PI)) < .3: w.probe(r.x, r.z); lane = move_toward(lane, -signf(w.p_lat) * 3.0, .25)

func drive(dt: float, go: bool) -> void:
	if bot: think()
	var P := position; w.probe(P.x, P.z); surf = World.ROAD if air else w.surface(P.x, P.z); var sp := 1.0; var gr := grip
	if not air:
		match surf:
			World.OFF: sp *= .74; gr *= .8
			World.MUD: sp *= .6
			World.WATER: sp *= .7; gr *= .6
			World.BOOST: if bst < .8: bst = 1.05; v.x += sin(w.p_boost) * 6.0; v.z += cos(w.p_boost) * 6.0
	if bst > 0.0: bst -= dt; sp *= 1.32
	var top := vmax * sp; var thr: float = inp.thr if go else 0.0; var hand: bool = inp.hand and go; steer = lerpf(steer, inp.steer if go else 0.0, 1.0 - exp(-12.0 * dt))
	var F := Vector3(sin(yaw), 0, cos(yaw)); var f := v.x * F.x + v.z * F.z; var l := -v.x * F.z + v.z * F.x
	var rate := turn * clampf(absf(f) / 7.0, 0, 1) * (1.0 - .3 * clampf(absf(f) / 48.0, 0, 1)) * (-1.0 if f < -.5 else 1.0) * (1.42 if hand else 1.0) * (.45 if air else 1.0)
	yaw = wrapf(yaw - steer * rate * dt + spin * dt, -PI, PI); spin *= exp(-(1.5 if air else 3.2) * dt)
	if not air:
		F = Vector3(sin(yaw), 0, cos(yaw)); f = v.x * F.x + v.z * F.z; l = -v.x * F.z + v.z * F.x
		if inp.brk > 0.0 and f > .6: f -= 34.0 * dt
		elif inp.brk > 0.0 and thr <= 0.0 and go: f = maxf(f - 16.0 * dt, -11.0 * sp)
		elif thr > 0.0:
			if f < top: f = minf(top, f + (acc * (1.25 - .85 * clampf(f / top, 0, 1)) + (26.0 if bst > 0.0 else 0.0)) * thr * minf(1.0, sp + .2) * dt)
			else: f = maxf(top, f - (7.0 + (f - top) * 1.6) * dt)
		else: f -= signf(f) * minf(absf(f), (4.0 + absf(f) * .25) * dt)
		if hand: f -= signf(f) * minf(absf(f), 6.5 * dt)
		var over := absf(l); l *= exp(-gr * (.24 if hand else 1.0) * dt)
		if hand and absf(steer) > .4 and f > 13.0: dr += dt
		else:
			if dr > .85 and not hand and f > 10.0: bst = maxf(bst, minf(.9, dr * .42))
			dr = 0.0
		skid = minf(1.0, over / 9.0 + .3) if over > 4.5 or (hand and f > 8.0) else 0.0
		v.x = F.x * f - F.z * l; v.z = F.z * f + F.x * l
		if inp.jump and not held and go: v.y = maxf(v.y, 0.0) * .4 + jv; air = true; P.y += .02
	else: skid = 0.0
	held = inp.jump; fwd = f
	var ox := P.x; var oz := P.z; P.x += v.x * dt; P.z += v.z * dt
	for r in w.rocks:
		var q := Vector2(P.x - r.x, P.z - r.z); var rr: float = r.r + 1.1
		if q.length() < rr and P.y < r.y + r.r * 1.5:
			var nn := q.normalized(); P.x = r.x + nn.x * rr; P.z = r.z + nn.y * rr; var k := v.x * nn.x + v.z * nn.y
			if k < 0.0: v.x -= nn.x * k * 1.5; v.z -= nn.y * k * 1.5; spin += randf_range(-1, 1) * minf(2.0, -k * .1); if k < -8.0: landed.emit(-k)
	w.probe(P.x, P.z)
	if absf(w.p_lat) > w.hw + 6.5 and w.p_lat < 59.0:
		var sg := signf(w.p_lat); var nx := w.TZ[w.p_i] * sg; var nz := -w.TX[w.p_i] * sg; var k := v.x * nx + v.z * nz; var push := absf(w.p_lat) - w.hw - 6.5
		P.x += nx * push; P.z += nz * push
		if k < 0.0: v.x -= nx * k * 1.25; v.z -= nz * k * 1.25
		w.probe(P.x, P.z)
	var h := w.p_h
	if air:
		v.y -= w.g * dt; P.y += v.y * dt
		if P.y <= h: var hard := -v.y; P.y = h; air = false; v.y = 0.0; sq_v -= hard * .16; if hard > 7.0: landed.emit(hard)
	else:
		var yb := P.y + (v.y - w.g * dt) * dt
		if h >= yb - .11:
			v.y = clampf(lerpf(v.y, (h - P.y) / dt, .5), -14.0, 12.0)
			if h - P.y > 1.3: P.x = ox; P.z = oz; v.x *= -.3; v.z *= -.3
			else: P.y = h
		else: air = true; v.y = maxf(v.y, 0.0); P.y = yb
	var d := w.p_s - s
	if d > w.length / 2.0: d -= w.length
	if d < -w.length / 2.0: d += w.length
	if absf(d) < 60.0: prog += d
	s = w.p_s; lap = floori(prog / w.length); position = P; pose(dt)

func pose(dt: float) -> void:
	var F := Vector3(sin(yaw), 0, cos(yaw)); var R := Vector3(-F.z, 0, F.x); var P := position
	if not air:
		var a := w.probe(P.x + F.x, P.z + F.z); var b := w.probe(P.x - F.x, P.z - F.z); var c := w.probe(P.x + R.x, P.z + R.z); var e := w.probe(P.x - R.x, P.z - R.z)
		up = up.lerp((F * 2.0 + Vector3.UP * (a - b)).cross(R * 2.0 + Vector3.UP * (c - e)).normalized() * -1.0 if false else Vector3(-(F.x * (a - b) + R.x * (c - e)) / 2.0, 1.0, -(F.z * (a - b) + R.z * (c - e)) / 2.0).normalized(), 1.0 - exp(-16.0 * dt)).normalized()
	else: up = up.lerp(Vector3.UP, 1.0 - exp(-1.5 * dt)).normalized()
	var x := up.cross(F).normalized(); basis = Basis(x, up, x.cross(up))
	# weight moves about: the body is a sprung mass over the wheels
	var A := (v - old_v) / dt; old_v = v; var want := Vector2(clampf(-A.dot(F) * .0035, -.09, .09), clampf(-A.dot(R) * .0042, -.13, .13)) if not air else Vector2.ZERO
	tv += ((want - tilt) * 150.0 - tv * 13.0) * dt; tilt += tv * dt; sq_v += (-squash * 190.0 - sq_v * 13.0) * dt; squash = clampf(squash + sq_v * dt, -.22, .16)
	body.rotation = Vector3(tilt.x, 0, tilt.y); body.position.y = squash
	for q in steerers: q.rotation.y = -steer * .42
	for q in wheels: q.rotation.x += fwd / .38 * dt
	for q in dust:
		q.emitting = not air and absf(fwd) > 6.0 and (surf != World.ROAD or skid > .2); q.amount_ratio = clampf(absf(fwd) / 30.0, .2, 1.0)
