class_name Rider extends Node3D
## A vehicle with its people. Shape and numbers come from the game, movement of springs, wheels and heads is done here.
static var kinds := {}; static var folk := {}
var tilt := Node3D.new(); var body: Node3D; var guns: Node3D; var bar: Node3D; var rim: Node3D; var steerers := []; var wheels := []; var radii := []; var X: Dictionary; var id: String; var p1: Node3D; var p2: Node3D; var side: Node3D; var swh: Node3D; var paint: StandardMaterial3D; var metal: StandardMaterial3D; var bubble: MeshInstance3D; var tag: Label3D; var line: Node3D
var sz := 1.0; var lean := 0.0; var pi_ := 0.0; var ro := 0.0; var sus := 0.0; var sv := 0.0; var py := 0.0; var lv := 0.0; var wh := 0.0; var hit := 0.0; var acc := 0.0; var lf := 0.0; var worn := -1.0; var hue := Color.WHITE; var wr := 0.0; var pivot := Vector3(); var dents: Array = []; var dome: MeshInstance3D; var flat := 0.0
static func plain(n: String, c := Color.WHITE) -> StandardMaterial3D:
	var k := StandardMaterial3D.new(); k.vertex_color_use_as_albedo = true; k.vertex_color_is_srgb = false
	match n:
		"paint": k.roughness = .28; k.metallic = .35; k.metallic_specular = .6; k.clearcoat_enabled = true; k.clearcoat = 1.0; k.clearcoat_roughness = .06
		"metal": k.roughness = .22; k.metallic = .95
		"dark": k.roughness = .55; k.metallic = .3
		"glow": k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; k.albedo_color = Color(2.2, 2.2, 2.2)
		"glass": k.roughness = .04; k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.albedo_color.a = .4; k.metallic = .2
		"soft": k.roughness = .9; k.rim_enabled = true; k.rim = .25; k.rim_tint = .8
		_: k.roughness = .82
	if c != Color.WHITE: k.albedo_color = c
	return k
static var _m := {}
static func shared(n: String) -> StandardMaterial3D: if not _m.has(n): _m[n] = plain(n)
	return _m[n]
static func load_(n: String) -> Node3D: return (load("res://art/car/%s.glb" % n) as PackedScene).instantiate()
static func dress(m: Node, own := {}) -> void:
	for q: MeshInstance3D in m.find_children("*", "MeshInstance3D", true, false):
		for i in q.mesh.get_surface_count(): var o := q.mesh.surface_get_material(i); var n: String = o.resource_name if o else "matte"; if o is BaseMaterial3D and (o as BaseMaterial3D).albedo_texture: continue
			else: q.set_surface_override_material(i, own.get(n, shared(n)))
static func extras(m: Node3D, id_: String) -> Dictionary: var h: Node = m if str(m.name) == id_ and m.has_meta("extras") else m.find_child(id_, true, false); return h.get_meta("extras") if h and h.has_meta("extras") else {}

func setup(host: Host, c: Dictionary, me: bool) -> void:
	id = c.veh; add_child(tilt); var m := load_(id); tilt.add_child(m); X = extras(m, id); hue = Color(c.look.pc); paint = plain("paint", hue); metal = plain("metal"); var own := { paint = paint, metal = metal }; dress(m, own); body = m.find_child("body", true, false); guns = m.find_child("gun", true, false); bar = m.find_child("bar", true, false); rim = m.find_child("rim", true, false)
	for q: Node3D in m.find_children("wheel*", "", true, false): if str(q.name).substr(5).is_valid_int(): wheels.append(q)
	for q in m.find_children("steer*", "", true, false): steerers.append(q)
	radii = X.get("wr", []); p1 = person(host, c.look); body.add_child(p1); p1.position = v3(X.seat)
	if c.get("side"):
		side = load_("sc-" + id); dress(side, own); tilt.add_child(side); side.position = v3(X.side); var Y := extras(side, "sc-" + id); p2 = person(host, c.look2 if c.look2 else c.look); side.add_child(p2); p2.position = v3(Y.get("seat", [0, .5, -.25])); guns.visible = false; guns = side.find_child("gun2", true, false); swh = side.find_child("wh", true, false)
	pivot = tilt.global_transform.affine_inverse() * guns.global_position if tilt.is_inside_tree() else guns.position
	for i in 3: dents.append(dent(i)); body.add_child(dents[i])
	bubble = MeshInstance3D.new(); var sp := SphereMesh.new(); sp.radius = 2.1; sp.height = 4.2; bubble.mesh = sp; bubble.material_override = bub(); bubble.position.y = .9; bubble.visible = false; bubble.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(bubble)
	tag = Label3D.new(); tag.text = c.look.nm + (" & " + str(c.look2.nm) if c.get("look2") else ""); tag.font = load("res://art/font/sofia.ttf"); tag.font_size = 72; tag.outline_size = 18; tag.pixel_size = .0072; tag.billboard = BaseMaterial3D.BILLBOARD_ENABLED; tag.modulate = Color(c.look.pc).lerp(Color.WHITE, .55); tag.no_depth_test = false; tag.top_level = true; tag.visible = false; add_child(tag)
	line = Node3D.new(); tilt.add_child(line); var ms := MeshInstance3D.new(); ms.mesh = beam(); var s := Mats.shader("aim", "shader_type spatial; render_mode unshaded, blend_add, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled; uniform vec3 c : source_color; uniform float k; void fragment() { float x = max(1.0 - abs(UV.x * 2.0 - 1.0), 0.0), a = max(1.0 - UV.y, 0.0) * smoothstep(0.0, .06, UV.y); ALBEDO = c * (pow(x, 1.6) * a + pow(x, 8.0) * a) * k; }"); var sm := ShaderMaterial.new(); sm.shader = s; sm.set_shader_parameter("c", Color("#ff3b5c") if me else Color(c.look.pc)); sm.set_shader_parameter("k", 1.5 if me else .35); ms.material_override = sm; ms.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; line.add_child(ms)
## under water everybody drives in a bubble of air
func air() -> void:
	dome = MeshInstance3D.new(); var sp := SphereMesh.new(); var r: float = { wasp = 1.75, trident = 1.85, dart = 1.9, rascal = 1.95, hopper = 2.05, bruiser = 2.2, mammoth = 2.5 }.get(id, 2.0); sp.radius = r; sp.height = r * 2; sp.radial_segments = 40; sp.rings = 24; dome.mesh = sp; dome.position.y = .85; dome.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; var m := ShaderMaterial.new(); m.render_priority = 2
	m.shader = Mats.shader("dome", "shader_type spatial; render_mode blend_mix, depth_draw_never, shadows_disabled, specular_schlick_ggx; varying vec3 p; void vertex() { p = VERTEX; } void fragment() { float f = pow(1.0 - clamp(dot(normalize(NORMAL), normalize(VIEW)), 0.0, 1.0), 2.6); vec3 oil = .5 + .5 * cos(6.283 * (f * 1.4 + p.y * .16 + sin(p.x * 1.7 + TIME) * .06 + vec3(0.0, .33, .67))); ALBEDO = vec3(.7, .95, 1.0); ROUGHNESS = .03; SPECULAR = .9; EMISSION = mix(vec3(.35, .8, .95), oil, .45) * f * .9; ALPHA = .05 + f * .55; }"); dome.material_override = m; add_child(dome)
static func beam() -> ArrayMesh:
	var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for d: Vector3 in [Vector3(.055, 0, 0), Vector3(0, .055, 0)]: for q: Array in [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]: st.set_uv(Vector2(q[0] * .5 + .5, q[1])); st.add_vertex(d * q[0] + Vector3(0, 0, 1.4 + 15.0 * q[1]))
	return st.commit()
static func bub() -> ShaderMaterial:
	var m := ShaderMaterial.new(); m.shader = Mats.shader("bub", "shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, shadows_disabled, fog_disabled; varying vec3 p; void vertex() { p = VERTEX; } void fragment() { float f = pow(1.0 - abs(dot(normalize(NORMAL), normalize(VIEW))), 2.2); ALBEDO = mix(vec3(1.0, .12, .4), vec3(.08, .75, 1.0), .5 + .5 * sin(p.y * 4.0 + p.x * 3.0 + TIME * 3.0)) * (f * 1.6 + .08) * (1.0 + .3 * sin(TIME * 6.0)); }"); return m
func dent(i: int) -> Node3D:
	var R := RandomNumberGenerator.new(); R.seed = i * 7 + 5; var S: Array = { wasp = [.24, .8, .5], trident = [.3, .7, .6], dart = [.5, .42, .9], rascal = [.55, .6, .85], hopper = [.5, .85, .9], bruiser = [.68, .75, 1.1], mammoth = [.75, .95, 1.2] }[id]; var g := Node3D.new(); g.visible = false
	for j in 4: var s := 1.0 if j % 2 else -1.0; var q := MeshInstance3D.new(); var b := BoxMesh.new(); b.size = Vector3(R.randf_range(.3, .52), .03, R.randf_range(.3, .6)); var k := StandardMaterial3D.new(); k.albedo_color = Color("#2b2724") if j % 2 else Color("#6d3a22"); k.roughness = .95; b.material = k; q.mesh = b; q.position = Vector3(s * S[0] * R.randf_range(.5, 1.05), S[1] + R.randf() * .14, (R.randf() * 2 - 1) * S[2]); q.rotation = Vector3(R.randf() - .5, R.randf() * 3, s * R.randf_range(.4, 1.0)); g.add_child(q)
	return g
static func v3(a: Array) -> Vector3: return Vector3(a[0], a[1], a[2])

## people are modelled by the game itself, so every skin, outfit, hair and color works
## fur: the same skin drawn again and again, each time a little further out and with fewer hairs left
const FURRY := { dog = [.013, 150.0, 1.5], fox = [.036, 100.0, 1.1], gorilla = [.032, 90.0, 1.2] }
static var coats_ := 8; static var _f := {}
const FUR := "shader_type spatial; render_mode cull_back, diffuse_burley; uniform float at = 0.0; uniform float long = .03; uniform float fine = 90.0; uniform float comb = 1.0; varying vec3 p0; varying vec3 n0; float h3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float ns(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void vertex() { p0 = VERTEX; n0 = NORMAL; vec3 d = vec3(0.0, -.55, -.35) * comb; d -= NORMAL * dot(d, NORMAL); VERTEX += (NORMAL + d * at) * long * at; }
void fragment() { vec3 c = COLOR.rgb; float clump = ns(p0 * 16.0), tone = ns(p0 * 7.0 + 3.0); if (at > .01) { vec3 q = p0 * fine; q.y *= .62; vec3 i = floor(q), f = fract(q) - .5; float hi = h3(i + 7.0), need = at * (1.0 - .35 * clump); f -= (vec3(h3(i), h3(i + 3.1), h3(i + 5.7)) - .5) * .4; vec3 a = abs(n0); f = a.x > a.y && a.x > a.z ? vec3(0.0, f.yz) : a.y > a.z ? vec3(f.x, 0.0, f.z) : vec3(f.xy, 0.0); if (hi < need || length(f) > .62 * (1.0 - at * .62)) discard; c *= .8 + hi * .4; } c *= mix(.58, 1.12, at) * (.86 + tone * .28); ALBEDO = c; ROUGHNESS = .78; SPECULAR = .25; RIM = .35; RIM_TINT = .7; BACKLIGHT = c * .18; AO = mix(.55, 1.0, at); AO_LIGHT_AFFECT = .3; }"
static func fur(kind: String) -> Material:
	var k := kind + str(coats_); if not _f.has(k):
		var F: Array = FURRY[kind]; var first: ShaderMaterial; var last: ShaderMaterial
		for i in coats_ + 1:
			var m := ShaderMaterial.new(); m.shader = Mats.shader("fur", FUR); m.set_shader_parameter("at", float(i) / maxf(1, coats_)); m.set_shader_parameter("long", F[0]); m.set_shader_parameter("fine", F[1]); m.set_shader_parameter("comb", F[2])
			if last: last.next_pass = m
			else: first = m
			last = m
		_f[k] = first
	return _f[k]
static func person(host: Host, look: Dictionary) -> Node3D:
	var key := JSON.stringify([look.ch, look.sk, look.of, look.oc, look.hs, look.hc, look.get("stand", 0)])
	if not folk.has(key):
		if folk.size() > 40: folk.clear()
		var T: Variant = host.js("model", [look]); if T == null: return Node3D.new()
		var V := host.vm.floats("M_pos").to_byte_array().to_vector3_array(); var N := host.vm.floats("M_nor").to_byte_array().to_vector3_array(); var C := host.vm.floats("M_col").to_byte_array().to_color_array(); var I := host.vm.floats("M_idx").to_byte_array().to_int32_array(); folk[key] = [T, V, N, C, I, {}, str(look.ch)]
	var f: Array = folk[key]; return limb(f[0], f, "0")
static func limb(o: Dictionary, f: Array, path: String) -> Node3D:
	var n: Node3D
	if o.has("v"):
		if not f[5].has(path): var a := int(o.v[0]); var b := a + int(o.v[1]); var A := []; A.resize(Mesh.ARRAY_MAX); A[Mesh.ARRAY_VERTEX] = (f[1] as PackedVector3Array).slice(a, b); A[Mesh.ARRAY_NORMAL] = (f[2] as PackedVector3Array).slice(a, b); A[Mesh.ARRAY_COLOR] = (f[3] as PackedColorArray).slice(a, b); A[Mesh.ARRAY_INDEX] = (f[4] as PackedInt32Array).slice(int(o.v[2]), int(o.v[2]) + int(o.v[3])); var m := ArrayMesh.new(); m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A); f[5][path] = m
		var q := MeshInstance3D.new(); q.mesh = f[5][path]; q.material_override = fur(f[6]) if o.m == "soft" and coats_ > 0 and FURRY.has(f[6]) else shared(o.m); n = q
	elif o.has("cape"): n = cape(o.cape)
	else: n = Node3D.new()
	n.name = o.n if o.n else "part"; n.transform = Transform3D(Basis(Quaternion(o.r[0], o.r[1], o.r[2], o.r[3])).scaled_local(v3(o.s)), v3(o.p)); var i := 0
	for k: Dictionary in o.k: n.add_child(limb(k, f, path + "." + str(i))); i += 1
	return n
static func cape(d: Dictionary) -> MeshInstance3D:
	var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var s := int(d.s); var r := int(d.r)
	for j in r + 1: for i in s + 1: st.set_uv(Vector2(float(i) / s * 2 - 1, float(j) / r)); st.set_normal(Vector3(0, 0, -1)); st.add_vertex(Vector3((float(i) / s * 2 - 1) * float(d.w), .8 - float(j) / r * float(d.l), -.3))
	for j in r: for i in s: var a := j * (s + 1) + i; for q in [a, a + 1, a + s + 1, a + 1, a + s + 2, a + s + 1]: st.add_index(q)
	var m := ShaderMaterial.new(); m.shader = Mats.shader("cape", "shader_type spatial; render_mode cull_disabled; uniform float w; uniform float l; uniform bool split; uniform vec4 c : source_color; instance uniform float f = 0.0; void vertex() { float v = UV.y, h = UV.x, lift = f * 1.05 + .16, t = TIME, wv = sin(t * (6.0 + f * 9.0) - v * 5.0 + h * 1.4) * .09 * v * (.3 + f), gap = split && v > .3 ? sign(h) * (v - .3) * .12 : 0.0; VERTEX = vec3(h * w * (1.0 + v * .25) + gap, .8 - v * l * cos(lift) + wv, -.3 - v * l * sin(lift) - (1.0 - h * h) * .08 + abs(h) * .06 * (1.0 - v)); NORMAL = normalize(vec3(h * .3, sin(lift), -cos(lift))); } void fragment() { ALBEDO = c.rgb; ROUGHNESS = .8; if (!FRONT_FACING) NORMAL = -NORMAL; }"); m.set_shader_parameter("w", d.w); m.set_shader_parameter("l", d.l); m.set_shader_parameter("split", bool(d.get("split", false))); m.set_shader_parameter("c", Color(d.c))
	var q := MeshInstance3D.new(); q.mesh = st.commit(); q.material_override = m; q.custom_aabb = AABB(Vector3(-2, -2, -3), Vector3(4, 4, 4)); q.set_meta("cape", 1); return q
func live(p: Node3D, t: float, steer: float, spd: float) -> void:
	if not p.has_meta("parts"): p.set_meta("parts", [p.find_child("head", true, false), p.find_child("tail", true, false), p.find_child("ear0", true, false), p.find_child("ear1", true, false), p.find_children("*", "MeshInstance3D", true, false).filter(func(q: Node) -> bool: return q.has_meta("cape"))])
	var P: Array = p.get_meta("parts"); var h: Node3D = P[0]; if h: h.rotation = Vector3(sin(t * 7) * .012 * (1 + spd * .04) + hit * sin(t * 40) * .14, -steer * .42, steer * .12); h.position.x = steer * -.03
	if P[1]: P[1].rotation.y = sin(t * (3 + spd * .1)) * .2 + steer * .3
	for i in 2: var e: Node3D = P[2 + i]; if e: var f := minf(1, spd / 38); var k := -1.0 if i == 0 else 1.0; e.rotation.x = f * .75 + sin(t * (7 + f * 12) + k) * (.03 + f * .11); e.rotation.z = k * (.08 + f * .5) + steer * .16 + sin(t * (6 + f * 11) + k * 2) * (.02 + f * .09)
	for c: MeshInstance3D in P[4]: c.set_instance_shader_parameter("f", minf(1, spd / 30))

## F holds this car's numbers from place o; see snap() in app.js
func pose(F: PackedFloat32Array, o: int, t: float, dt: float, inside: bool) -> bool:
	var pos := Vector3(F[o], F[o + 1], F[o + 2]); var yaw := F[o + 3]; var spd := F[o + 4]; var fwd := F[o + 5]; var steer := F[o + 6]; var air := F[o + 9] > .5; var hurt := F[o + 13]; var id2 := id == "wasp" or id == "trident"
	acc = lerpf(acc, (fwd - lf) / maxf(dt, .002), 1.0 - exp(-6.0 * dt)); lf = fwd; var b := Basis(Vector3.UP, yaw); var vis := F[o + 27] < .5
	if F[o + 25] > 0.0:
		if F[o + 26] == 1.0: wr += dt; pos.y += sin(minf(1, wr / .9) * PI) * 2.6; b = b * Basis(Vector3.RIGHT, wr * 7) * Basis(Vector3.BACK, wr * 3); if wr > .9: vis = false
	else: wr = 0.0
	if F[o + 24] > 0.0 and F[o + 24] < 2.5 and F[o + 30] > 70.0: vis = vis and sin(t * 26) > -.4
	visible = vis; sz = lerpf(sz, F[o + 12], 1.0 - exp(-7.0 * dt)); transform = Transform3D(b.scaled(Vector3.ONE * sz) if F[o + 25] <= 0.0 else b.scaled_local(Vector3.ONE * sz), pos); flat = F[o + 40]; if F[o + 38] != 0.0 or F[o + 39] != 0.0: transform.basis = (Basis(Vector3.UP, yaw) * Basis(Vector3.RIGHT, -F[o + 38]) * Basis(Vector3.BACK, -F[o + 39])).scaled(Vector3.ONE * sz)
	if flat > 0.0: transform.basis = transform.basis.scaled_local(Vector3(1 + .42 * flat, 1 - .84 * flat, 1 + .26 * flat))
	p1.visible = not inside
	lean = lerpf(lean, steer * float(X.lean) * clampf(spd / 20, 0, 1) * (1.5 if F[o + 19] else 1.0), 1.0 - exp(-9.0 * dt)); pi_ = lerpf(pi_, -clampf(-F[o + 10] * .025, -.3, .35) if air else F[o + 7], 1.0 - exp(-12.0 * dt)); ro = lerpf(ro, F[o + 8], 1.0 - exp(-12.0 * dt)); tilt.rotation = Vector3(-pi_, 0, -ro)
	var vy := (pos.y - py) / maxf(dt, .001); py = pos.y; var ac := clampf((vy - lv) * .02, -.4, .4); lv = vy; sv += (-sus * 190 - sv * 15 - ac * 28) * dt; sus = clampf(sus + sv * dt, -.14, .14); var sh := (.6 if F[o + 15] == 1.0 else 0.0) + (.5 if F[o + 21] > 0 else 0.0) + hurt * .5
	body.position.y = sus + (sin(t * 43) * .006 * (1 + sh * 6) if spd > 2 and not air else sin(t * 60) * .003); body.rotation = Vector3(clampf(acc * -.0035, -.07, .07), 0, lean * (1.0 if id2 else -.55) + sin(t * 37) * sh * .05)
	wh += fwd * dt; for i in wheels.size(): var r: float = radii[i] if i < radii.size() else .4; wheels[i].rotation.x = fmod(wh / r, TAU)
	for q: Node3D in steerers: q.rotation.y = -steer * .42
	if bar: bar.rotation.y = -steer * .35
	if rim: rim.rotation.z = steer * 1.1
	if swh: swh.rotation.x = fmod(wh / .36, TAU)
	guns.rotation.y = lerp_angle(guns.rotation.y, F[o + 11], 1.0 - exp(-30.0 * dt)); live(p1, t, steer, spd); if p2: live(p2, t + 2, steer, spd); p2.rotation.y = guns.rotation.y * .8
	hit = maxf(0, hit - dt * 2.5); if absf(hurt - worn) > .03: worn = hurt; var k := 1.0 - .55 * hurt; paint.albedo_color = Color(hue.r * k, hue.g * k, hue.b * k); paint.clearcoat = 1.0 - hurt; paint.roughness = .28 + hurt * .5; metal.albedo_color = Color(k, k, k); for i in 3: dents[i].visible = hurt > .18 + i * .25
	if dome: dome.visible = vis and not inside; dome.scale = Vector3(1 + sin(t * 2.3) * .025, 1 + sin(t * 2.3 + 2.0) * .03, 1 + cos(t * 1.9) * .025)
	bubble.visible = F[o + 24] > 0.0 and vis; return vis
