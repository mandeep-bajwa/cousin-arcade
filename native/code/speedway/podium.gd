class_name Podium extends Node3D
## The first three on their blocks. The winner bows, or does not.
var who := []; var kind := ""; var n := 0; var t0 := 0.0; var now := 0.0; var cam: Camera3D; var at := Vector3(); var yaw := 0.0; var conf: MultiMesh; var bits := []; var eye := Vector3()
const H := [1.7, 1.15, .75]; const X := [0.0, 1.95, -1.95]; const C := ["#ffc83d", "#cfd8e2", "#d08a4e"]
func start(host: Host, W: Dictionary, L: Array, p: Array, c: Camera3D) -> void:
	cam = c; at = Vector3(p[0], p[1], p[2]); yaw = p[3]; position = at; rotation.y = yaw; var base := Race.solid(Race.bx(7.2, .3, 3.4), Race.col("#17332c", .2, .5), Vector3(0, .1, 0)); add_child(base)
	for i in mini(3, L.size()):
		var x: float = X[i]; var h: float = H[i]; add_child(Race.solid(Race.bx(1.85, h, 1.9), Race.col("#f4efe0" if i else "#fff6df", .05, .4), Vector3(x, h / 2 + .2, 0))); add_child(Race.solid(Race.bx(1.95, .14, 2.0), Race.col(C[i], .85, .25), Vector3(x, h + .22, 0)))
		var s := Label3D.new(); s.text = str(i + 1); s.font = load("res://art/font/bagel.ttf"); s.font_size = 150; s.pixel_size = .0055; s.modulate = Color(C[i]).darkened(.25); s.outline_size = 0; s.position = Vector3(x, h * .5 + .2, .96); s.shaded = false; add_child(s)
		var d: Dictionary = W.cars[int(L[i])]; var k: Dictionary = d.look.duplicate(); k.stand = 1; var q := Rider.person(host, k); var f := Node3D.new(); f.position = Vector3(x, h + .3, 0); add_child(f); f.add_child(q); q.position.y = .455; var P := { root = f, body = q }; for a: String in ["arm0", "arm1", "fore0", "fore1", "leg0", "leg1", "head", "tail"]: P[a] = q.find_child(a, true, false)
		P.hy = P.head.position.y if P.head else 0.0; who.append(P); var l := Label3D.new(); l.text = d.look.nm; l.font = load("res://art/font/sofia.ttf"); l.font_size = 72; l.pixel_size = .0042; l.outline_size = 16; l.position = Vector3(x, h + 2.75, 0); l.billboard = BaseMaterial3D.BILLBOARD_ENABLED; add_child(l)
	for a: Array in [[-3.4, 4.6, 3.6, "#ffe2b0"], [3.6, 4.2, 3.2, "#cfe6ff"]]: var o := OmniLight3D.new(); o.position = Vector3(a[0], a[1], a[2]); o.light_color = Color(a[3]); o.light_energy = 2.4; o.omni_range = 9.0; add_child(o)
	var m := QuadMesh.new(); m.size = Vector2(.11, .07); var mt := StandardMaterial3D.new(); mt.vertex_color_use_as_albedo = true; mt.cull_mode = BaseMaterial3D.CULL_DISABLED; mt.roughness = .5; m.material = mt; conf = MultiMesh.new(); conf.transform_format = MultiMesh.TRANSFORM_3D; conf.use_colors = true; conf.mesh = m; conf.instance_count = 260; var R := RandomNumberGenerator.new(); R.seed = 5
	for i in 260: bits.append([Vector3(R.randf_range(-5, 5), R.randf_range(0, 7), R.randf_range(-3, 3.4)), R.randf_range(.7, 1.5), R.randf() * TAU, R.randf_range(2, 6)]); conf.set_instance_color(i, Color.from_hsv(R.randf(), .75, 1.0))
	var mi := MultiMeshInstance3D.new(); mi.multimesh = conf; mi.custom_aabb = AABB(Vector3(-8, -2, -8), Vector3(16, 14, 16)); mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(mi)
func cheer(k: String, i: int) -> void: kind = k; n = i; t0 = now
func frame(t: float, dt: float) -> void:
	now += dt; var s := now - t0; var B := Basis(Vector3.UP, yaw + sin(now * .22) * .22); var e := 1.0 - exp(-now * 1.6); var push := .9 if kind and s < 3.5 else 0.0; var p := at + B * Vector3(0, 2.7, lerpf(12.5, 8.1 - push, e)); eye = eye.lerp(p, 1.0 - exp(-5.0 * dt)) if now > .1 else p; cam.position = eye; cam.look_at(at + Vector3(0, 1.75, 0)); cam.fov = 48; cam.position += cam.basis.x * 1.55
	for i in 260: var b: Array = bits[i]; var q: Vector3 = b[0]; q.y = fposmod(q.y - now * b[1], 7.5); q.x += sin(now * 1.3 + b[2]) * .3; conf.set_instance_transform(i, Transform3D(Basis.from_euler(Vector3(now * b[3], b[2] + now * 2.0, b[2])), q))
	for i in who.size(): var A := idle(t + i * 1.7); if kind and i == 0: A = blend(A, taunt(n, s) if kind == "taunt" else kind_(n, s), minf(1, s * 5.0))
		elif kind and i > 0: A = blend(A, sulk(i, s) if kind == "taunt" else clap(s + i * .13), minf(1, s * 4.0))
		elif i == 0: A = blend(A, proud(t), .8)
		wear(who[i], A)
	for P: Dictionary in who: if P.tail: P.tail.rotation.y = sin(t * 6.0) * .35
## a pose: a0 a1 arms [forward and up, out, bend of the elbow, turn], l legs, h head, y up, ry turn, rx bow, rz lean, x aside
static func P0() -> Dictionary: return { a0 = [.05, .16, .2, 0.0], a1 = [.05, .16, .2, 0.0], l0 = [0.0, 0.0], l1 = [0.0, 0.0], h = [0.0, 0.0, 0.0], y = 0.0, ry = 0.0, rx = 0.0, rz = 0.0, x = 0.0, z = 0.0 }
static func blend(a: Dictionary, b: Dictionary, f: float) -> Dictionary:
	var r := {}; for k: String in a:
		if a[k] is Array: var L := []; for i in a[k].size(): L.append(lerpf(a[k][i], b[k][i], f))
			r[k] = L
		else: r[k] = lerpf(a[k], b[k], f)
	return r
static func wear(P: Dictionary, A: Dictionary) -> void:
	for i in 2:
		var a: Node3D = P["arm%d" % i]; var f: Node3D = P["fore%d" % i]; var l: Node3D = P["leg%d" % i]; var s := 1.0 if i else -1.0; var v: Array = A["a%d" % i]; if a: a.basis = Basis(Vector3.BACK, s * float(v[1])) * Basis(Vector3.RIGHT, -float(v[0])) * Basis(Vector3.UP, s * float(v[3]))
		if f: f.rotation.x = -float(v[2])
		if l: l.rotation = Vector3(-float(A["l%d" % i][0]), 0, s * float(A["l%d" % i][1]))
	if P.head: P.head.rotation = Vector3(A.h[0], A.h[1], A.h[2])
	var r: Node3D = P.root; if not r.has_meta("p"): r.set_meta("p", r.position)
	r.position = (r.get_meta("p") as Vector3) + Vector3(A.x, A.y, A.z); r.rotation = Vector3(0, A.ry, 0); var q: Node3D = P.body; q.transform = Transform3D(Basis(Vector3.BACK, A.rz) * Basis(Vector3.RIGHT, A.rx), Vector3(0, .455, 0))
static func idle(t: float) -> Dictionary: var A := P0(); A.y = 0.0; A.h = [sin(t * 1.4) * .05, sin(t * .7) * .3, 0.0]; A.a0[2] = .25 + sin(t * 1.6) * .05; A.a1[2] = .25 + sin(t * 1.6) * .05; return A
static func proud(t: float) -> Dictionary: var A := P0(); var j := absf(sin(t * 5.0)); A.a0 = [2.9, .3, .2 + j * .2, 0.0]; A.a1 = [2.9, .3, .2 + j * .2, 0.0]; A.y = j * .16; A.h = [-.15, sin(t * 2.0) * .3, 0.0]; return A
static func clap(s: float) -> Dictionary: var A := P0(); var c := absf(sin(s * 9.0)) * .35; A.a0 = [1.0, -.12 + c * .5, 1.1, -.5 + c]; A.a1 = [1.0, -.12 + c * .5, 1.1, -.5 + c]; A.h = [0.0, 0.0, sin(s * 3.0) * .1]; return A
static func sulk(i: int, s: float) -> Dictionary: var A := P0(); if i == 1: A.a0 = [.75, -.25, 2.2, -.5]; A.a1 = [.75, -.25, 2.2, -.5]; A.h = [.1, sin(s * 2.4) * .35, 0.0]; A.l1 = [.25 if sin(s * 9.0) > 0 else 0.0, 0.0]
	else: A.a1 = [2.2, -.35, 2.3, -.3]; A.h = [.45, sin(s * 3.0) * .12, 0.0]; A.rx = .12
	return A
## five ways to be nice about it
static func kind_(n: int, s: float) -> Dictionary:
	var A := P0(); var w := sin(s * 3.2)
	match n:
		0: var b := maxf(0, sin(s * 1.7)); A.rx = b * .75; A.a1 = [.9, -.35, 1.9, -.4]; A.a0 = [-.35, .5, .2, 0.0]; A.h = [b * .25, 0.0, 0.0]
		1: A = clap(s); A.ry = sin(s * 1.4) * .75
		2: A.a1 = [2.75, .35 + sin(s * 8.0) * .35, .25, 0.0]; A.a0 = [.8, -.3, 1.8, -.4]; A.h = [0.0, w * .35, .08]
		3: var u := clampf(s * 1.5 - .4, 0, 1); A.a0 = [lerpf(.8, 1.5, u), lerpf(-.3, 1.1, u), lerpf(1.7, .15, u), 0.0]; A.a1 = A.a0.duplicate(); A.h = [.12, w * .5, 0.0]; A.rx = .12 # this is for all of you
		_: A.a0 = [1.15, -.42, 1.35, -.5]; A.a1 = [1.15, -.42, 1.35, -.5]; A.rx = .22 + sin(s * 2.2) * .16; A.h = [.2, 0.0, 0.0]
	return A
static func rnd(q: float, z: float) -> float: return fposmod(sin(q * 12.9 + z * 78.2) * 437.5, 1.0)
## fourteen ways not to be
static func taunt(n: int, s: float) -> Dictionary:
	var A := P0(); var b := sin(s * TAU * 2.0); var j := absf(sin(s * TAU)); var k := fmod(s, 2.0)
	match n:
		0: var f := .15 * absf(sin(s * 5.0)); A.a0 = [.1, 1.5, 0.0, 0.0]; A.a1 = [.1, 1.5, 0.0, 0.0]; A.a0 = [0.0, 1.55, 2.1 + f * 2, 1.57]; A.a1 = [0.0, 1.55, 2.1 + f * 2, 1.57]; A.ry = sin(s * 1.6) * .6; A.h = [0.0, sin(s * 1.6) * .9, 0.0]; A.y = f * .2 # muscles
		1: var f := absf(sin(s * 9.0)); A.a0 = [.2, .5 + f * .9, 2.3, .5]; A.a1 = [.2, .5 + f * .9, 2.3, .5]; A.rx = .3; A.y = f * .1; A.h = [sin(s * 18.0) * .35, 0.0, 0.0]; A.ry = sin(s * 2.0) * .5; A.l0 = [f * .4, .15]; A.l1 = [-f * .4, .15] # chicken
		2: A.x = sin(s * 1.8) * .42; A.ry = 1.35; A.l0 = [sin(s * 7.0) * .55, 0.0]; A.l1 = [-sin(s * 7.0) * .55, 0.0]; A.a0 = [-sin(s * 7.0) * .5, .2, .6, 0.0]; A.a1 = [sin(s * 7.0) * .5, .2, .6, 0.0]; A.h = [.12, -.7, 0.0]; A.rx = -.1 # moonwalk
		3: A.a1 = [1.5, .55, .05, 0.0]; A.a0 = [.7, -.25, 1.7, -.4]; A.rx = .16 + sin(s * 16.0) * .05; A.h = [-.2 + sin(s * 16.0) * .1, .5, 0.0]; A.ry = .35; A.y = absf(sin(s * 8.0)) * .04 # point and laugh
		4: A.ry = PI; A.rx = .45; A.rz = sin(s * 13.0) * .16; A.x = sin(s * 13.0) * .06; A.a0 = [.7, .3, .6, 0.0]; A.a1 = [.7, .3, .6, 0.0]; A.h = [-.4, sin(s * 2.0) * .9, 0.0] # shake it
		5: var d := 1.0 if k < 1.0 else -1.0; A.rz = -.16 * d; A.h = [.5, -.5 * d, 0.0]; var up := [1.9, 1.35, .05, 0.0]; var over := [1.5, -.6, 1.7, -.2]; A.a1 = up if d > 0 else over; A.a0 = over if d > 0 else up; A.y = maxf(0, .12 - fmod(s, 1.0)) # dab
		6: var f := sin(s * 9.0); A.a0 = [.15 * f, -.4 * f, .05, 0.0]; A.a1 = [.15 * -f, .4 * f, .05, 0.0]; A.rz = f * .13; A.x = -f * .07; A.h = [0.0, 0.0, -f * .1] # floss
		7: var y := clampf(sin(s * 1.6) * 1.6, 0, 1); A.a1 = [2.35, -.2, 2.0 - y * .3, -.3]; A.a0 = [2.6 * y, .5 * y + .1, .3, 0.0]; A.h = [-.45 * y, .2, 0.0]; A.rx = -.14 * y # yawn
		8: var f := sin(s * 9.0) * .22; A.a0 = [1.75, -.22, 2.15 + f, -.3]; A.a1 = [1.75, -.22, 2.15 - f, -.3]; A.h = [.3, sin(s * 4.0) * .25, 0.0]; A.rx = .15; A.y = 0.0 # boo hoo
		9: A.a0 = [.95, .75, .9, .2]; A.a1 = [.75 + sin(s * 15.0) * .28, -.1, 1.45, -.5]; A.rx = -.22; A.h = [sin(s * 7.5) * .35, 0.0, 0.0]; A.l1 = [.35, .15]; A.y = absf(sin(s * 7.5)) * .05; A.ry = .4 # air guitar
		10: var q := fmod(s, 1.5); var u := clampf(q / .8, 0, 1); A.y = sin(u * PI) * 1.35; A.rx = -u * TAU if u < 1.0 else 0.0; A.a0 = [2.6 if u < 1.0 else 1.5, .5 if u < 1.0 else 1.35, .2, 0.0]; A.a1 = A.a0.duplicate(); A.l0 = [sin(u * PI) * 1.3, 0.0]; A.l1 = [sin(u * PI) * 1.3, 0.0] # back flip
		11: var q := floorf(s * 4.0); A.a0 = [rnd(q, 1.0) * 1.5, .2, 1.57 * roundf(rnd(q, 2.0)), 0.0]; A.a1 = [rnd(q, 3.0) * 1.5, .2, 1.57 * roundf(rnd(q, 4.0)), 0.0]; A.ry = (rnd(q, 5.0) - .5) * 1.4; A.h = [0.0, (rnd(q, 6.0) - .5) * 1.4, 0.0] # robot
		12: A.a1 = [1.55, .3, .1, 0.0]; A.a1[0] = 1.45 - .5 * j; A.a0 = [.3, .85, 1.9, 1.2]; A.h = [.15, 0.0, sin(s * TAU) * .12]; A.rz = .06 # thumbs down
		_: A.y = j * .3; A.a0 = [3.0, .45 + b * .2, .1, 0.0]; A.a1 = [3.0, .45 - b * .2, .1, 0.0]; A.ry = s * 5.0; A.l0 = [j * .5, .1]; A.l1 = [-j * .3, .1] # spinning about
	return A
