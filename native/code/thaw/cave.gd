class_name Cave extends Node3D
## One level: blocks that melt, the walls behind them, and the light. A cell is a metre; the middle of the board is the middle of the world.
var gfx: Gfx; var env := Environment.new(); var key_ := DirectionalLight3D.new(); var lamps: Array[OmniLight3D] = []; var things: Array[Node] = []; var ice: MultiMesh; var ice_at := {}; var cap: MultiMesh; var turning: Array = []; var W := 28; var H := 16; var theme := -1; var ices: ShaderMaterial; var G: Array = []; var motes: GPUParticles3D
## name of: rock, wall behind, its size, colour of the wall, ice light and deep, snow on top, light from afar, fog, ambient
const TH := [
	{ rock = "cliff", wall = "cliff", wt = 7.0, wc = Color(.42, .56, .78), rc = Color(.62, .72, .92), a = Color("#a8e0fb"), b = Color("#2f7fc0"), cap = Color("#f4fbff"), sun = Color("#9cc8ff"), se = .55, fog = Color("#16305a"), amb = Color("#5b86c8"), ae = .5, mote = Color("#ffffff"), fall = -.5 },
	{ rock = "mossrock", wall = "mossrock", wt = 6.0, wc = Color(.5, .72, .45), rc = Color(.8, .95, .7), a = Color("#d3ea9c"), b = Color("#5c8a42"), cap = Color("#a8d848"), sun = Color("#cfe8a0"), se = .5, fog = Color("#1c3a26"), amb = Color("#6f9a62"), ae = .45, mote = Color("#d8ff8a"), fall = .25 },
	{ rock = "brick", wall = "brick", wt = 5.0, wc = Color(.75, .55, .45), rc = Color(.9, .78, .7), a = Color("#f2c998"), b = Color("#a55e34"), cap = Color("#d9d4cc"), sun = Color("#ffc890"), se = .5, fog = Color("#3a2015"), amb = Color("#a8785a"), ae = .42, mote = Color("#ff9a40"), fall = .5 },
	{ rock = "stone", wall = "cliff2", wt = 8.0, wc = Color(.35, .7, .72), rc = Color(.6, .85, .85), a = Color("#ffdcc6"), b = Color("#c2707a"), cap = Color("#ffeec9"), sun = Color("#9ff0f0"), se = .6, fog = Color("#0b4552"), amb = Color("#4aa8b0"), ae = .5, mote = Color("#c8fbff"), fall = .4 },
	{ rock = "block", wall = "block", wt = 6.0, wc = Color(.32, .28, .6), rc = Color(.62, .55, .95), a = Color("#e6dcff"), b = Color("#6a58d0"), cap = Color("#ffd970"), sun = Color("#c8b8ff"), se = .5, fog = Color("#1c1546"), amb = Color("#7a68c8"), ae = .5, mote = Color("#fff3c0"), fall = -.08 } ]
func start(g: Gfx) -> void:
	gfx = g; env.background_mode = Environment.BG_COLOR; env.background_color = Color("#060b1c"); env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR; env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY; var sk := Sky.new(); var pm := ProceduralSkyMaterial.new(); pm.sky_top_color = Color("#31487a"); pm.sky_horizon_color = Color("#a9c8ee"); pm.ground_bottom_color = Color("#0a1024"); pm.ground_horizon_color = Color("#5a4a5a"); pm.sun_angle_max = 0; sk.sky_material = pm; sk.radiance_size = Sky.RADIANCE_SIZE_256; env.sky = sk
	env.tonemap_mode = Environment.TONE_MAPPER_AGX; env.tonemap_exposure = 1.25; env.ssao_radius = .8; env.ssao_intensity = 2.6; env.ssil_intensity = .8; env.glow_intensity = .8; env.glow_bloom = .06; env.glow_hdr_threshold = 1.1; env.adjustment_enabled = true; env.adjustment_saturation = 1.22; env.adjustment_contrast = 1.08; env.set_meta("no_gi", true); env.fog_enabled = true; env.fog_density = .006; env.fog_sky_affect = 0.0
	var we := WorldEnvironment.new(); we.environment = env; add_child(we); key_.shadow_enabled = true; key_.shadow_bias = .03; key_.shadow_normal_bias = .8; key_.light_angular_distance = 1.2; add_child(key_); key_.look_at_from_position(Vector3(-9, 17, 22), Vector3.ZERO); key_.directional_shadow_max_distance = 60; key_.set_meta("flat", 60.0)
	for i in 64: var l := OmniLight3D.new(); l.visible = false; l.omni_attenuation = 1.2; l.light_specular = .6; l.light_size = .15; add_child(l); lamps.append(l)
	gfx.changed.connect(detail)
func detail() -> void:
	env.volumetric_fog_enabled = int(gfx.v.ao) > 1 and not gfx.gl; for i in lamps.size(): lamps[i].shadow_enabled = i < (8 if int(gfx.v.ao) > 3 and int(gfx.v.shadow) > 3 else [0, 0, 1, 2, 3][int(gfx.v.shadow)]) and not gfx.gl
	if motes: motes.amount_ratio = gfx.v.fx
func keep(n: Node) -> void: things.append(n); add_child(n)
func at(i: int) -> Vector3: return Vector3(i % W - W / 2.0 + .5, H / 2.0 - .5 - i / W, 0)
func level(o: Dictionary) -> void:
	for n in things: n.queue_free()
	things.clear(); turning.clear(); G = o.g; W = int(o.w); H = int(o.h); theme = int(o.theme); var T: Dictionary = TH[theme]; var R := RandomNumberGenerator.new(); R.seed = int(o.seed) * 7 + theme
	key_.light_color = T.sun; key_.light_energy = T.se * 1.6; env.ambient_light_color = T.amb; env.ambient_light_energy = T.ae; env.fog_light_color = T.fog; env.volumetric_fog_density = .012; env.volumetric_fog_albedo = T.sun; env.volumetric_fog_length = 60.0; env.volumetric_fog_ambient_inject = .25; env.background_color = T.fog.darkened(.6); detail()
	# blocks
	var L := []; var S := []; var ro := []
	for i in G.size(): var g := int(G[i]); if g in [1, 5, 6]: L.append(i)
		elif g == 2: ro.append(i)
	ice = MultiMesh.new(); ice.transform_format = MultiMesh.TRANSFORM_3D; ice.use_colors = true; ice.use_custom_data = true; ice.mesh = Shapes.cube(true); ice.instance_count = L.size(); ice_at.clear(); for k in L.size(): ice_at[L[k]] = k; ice.set_instance_transform(k, Transform3D(Basis(), at(L[k]))); ice.set_instance_color(k, Color(R.randf(), 1, 0)); ice.set_instance_custom_data(k, Color(1, 0, 1 if int(G[L[k]]) == 6 else 0, 1 if int(G[L[k]]) == 5 else 0))
	ices = ShaderMaterial.new(); ices.shader = Mats.shader("ice9", ICE); ices.set_shader_parameter("ca", T.a); ices.set_shader_parameter("cb", T.b); ices.set_shader_parameter("det", Mats.pic("detail")); ices.set_shader_parameter("style", theme); put(ice, ices, true)
	for i in G.size(): var g := int(G[i]); var up := int(G[i - W]) if i >= W else 2; if g in [1, 2, 5, 6] and not up in [1, 2, 5, 6, 9, 10, 11, 13]: S.append(i)
	cap = MultiMesh.new(); cap.transform_format = MultiMesh.TRANSFORM_3D; cap.use_custom_data = true; cap.mesh = Shapes.cube(true); cap.instance_count = S.size() * 2; var ch: float = [.17, .16, .07, .1, .07][theme]
	for k in S.size() * 2: var i: int = S[k / 2]; var f := k % 2; var w := .56 if theme < 2 else .5; var h := ch * (R.randf_range(.75, 1.3) if theme < 2 else 1.0); cap.set_instance_transform(k, Transform3D(Basis().scaled(Vector3(w, h, 1.0 + (.12 if theme < 2 else .03))), at(i) + Vector3(-.25 + .5 * f, .5 - h * .3, 0))); cap.set_instance_custom_data(k, Color(1, 0, float(i), 0))
	for k in S.size(): var i: int = S[k]; if ice_at.has(i): ice_at[i] = [ice_at[i], k * 2]
	var cm := ShaderMaterial.new(); cm.shader = Mats.shader("cap9", CAP); cm.set_shader_parameter("col", T.cap); cm.set_shader_parameter("det", Mats.pic("detail")); cm.set_shader_parameter("rough", [.75, .95, .35, .8, .3][theme]); cm.set_shader_parameter("metal", [0.0, 0.0, .8, 0.0, .9][theme]); put(cap, cm, true)
	var rm := MultiMesh.new(); rm.transform_format = MultiMesh.TRANSFORM_3D; rm.use_colors = true; rm.mesh = Shapes.cube(true); rm.instance_count = ro.size(); for k in ro.size(): var v := R.randf_range(.8, 1.1); rm.set_instance_transform(k, Transform3D(Basis(), at(ro[k]))); rm.set_instance_color(k, Color(v, v, v))
	var stone_ := wall(T.rock, 2.6, T.rc, .055); put(rm, stone_, true)
	# the mountain goes on around the board
	for a: Array in [[Vector3(-W / 2.0 - 15, 0, 0), Vector3(30, 60, 1)], [Vector3(W / 2.0 + 15, 0, 0), Vector3(30, 60, 1)], [Vector3(0, H / 2.0 + 15, 0), Vector3(W, 30, 1)], [Vector3(0, -H / 2.0 - 15, 0), Vector3(W, 30, 1)]]: var q := MeshInstance3D.new(); var b := BoxMesh.new(); b.size = a[1]; q.mesh = b; q.position = a[0]; q.material_override = wall(T.rock, 2.6, T.rc * .8, 0.0); keep(q)
	backdrop(T, R); dust(T); gfx.bind(env, key_)
func put(m: MultiMesh, k: Material, shadow: bool) -> MultiMeshInstance3D: var q := MultiMeshInstance3D.new(); q.multimesh = m; q.material_override = k; q.custom_aabb = AABB(Vector3(-20, -12, -12), Vector3(40, 24, 14)); q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadow else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; keep(q); return q
func wall(n: String, size: float, c: Color, r: float) -> ShaderMaterial:
	var m := ShaderMaterial.new(); m.shader = Mats.shader("wall9", WALL); for a: Array in [["aC", Mats.tex(n + "_c")], ["aN", Mats.tex(n + "_n")], ["aM", Mats.avg(n)], ["size", 1.0 / size], ["col", c], ["round_", r], ["det", Mats.pic("detail")]]: m.set_shader_parameter(a[0], a[1])
	return m
## holes: for every cell how much of it is there (less than nothing: growing back from the sides) and how hot or cracked it is
func holes(b: PackedFloat32Array) -> void:
	for i: int in ice_at:
		var v: Variant = ice_at[i]; var k: int = v[0] if v is Array else v; var p := b[i * 2]; var c := ice.get_instance_custom_data(k); if absf(c.r - p) > .001 or absf(c.g - b[i * 2 + 1]) > .001:
			ice.set_instance_custom_data(k, Color(p, b[i * 2 + 1], c.b, c.a)); if v is Array: for f in 2: var o := cap.get_instance_custom_data(v[1] + f); o.r = 1.0 if p > .98 else 0.0; cap.set_instance_custom_data(v[1] + f, o)
func lights(b: PackedFloat32Array, n: int) -> void:
	for i in 64:
		var l := lamps[i]; l.visible = i < n; if i >= n: continue
		var o := i * 7; l.position = Vector3(b[o], b[o + 1], b[o + 2]); l.omni_range = b[o + 3]; var gb := b[o + 5]; var bl := floorf(gb / 2.0); l.light_color = Color(b[o + 4], gb - bl * 2.0, bl / 255.0); l.light_energy = b[o + 6]; l.light_volumetric_fog_energy = 1.2

# ----- behind the board -----
func mesh(m: Mesh, k: Material, p: Vector3, b := Basis(), shadow := true) -> MeshInstance3D: var q := MeshInstance3D.new(); q.mesh = m; q.material_override = k; q.transform = Transform3D(b, p); q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadow else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; keep(q); return q
func solid(c: Color, rough := .8, metal := 0.0, glow := 0.0) -> StandardMaterial3D: var k := StandardMaterial3D.new(); k.albedo_color = c; k.roughness = rough; k.metallic = metal; if glow > 0.0: k.emission_enabled = true; k.emission = c; k.emission_energy_multiplier = glow
	return k
func model(n: String, p: Vector3, size: float, turn: float, tint := Color.WHITE) -> void:
	var s: Node3D = (load("res://art/mod/%s.glb" % n) as PackedScene).instantiate(); var b := AABB(); var L := s.find_children("*", "MeshInstance3D", true, false)
	for q: MeshInstance3D in L: var t := q.transform; var u := q.get_parent(); while u is Node3D and u != s: t = u.transform * t; u = u.get_parent()
		var k := t * q.mesh.get_aabb(); b = k if b.size == Vector3.ZERO else b.merge(k)
	var f := size / maxf(.01, maxf(b.size.x, b.size.y)); s.transform = Transform3D(Basis(Vector3.UP, turn).scaled(Vector3.ONE * f), p) * Transform3D(Basis(), -Vector3(b.get_center().x, b.position.y, b.get_center().z)); if tint != Color.WHITE: for q: MeshInstance3D in L: var m := q.mesh.surface_get_material(0); if m is BaseMaterial3D: var d := m.duplicate() as BaseMaterial3D; d.albedo_color = d.albedo_color * tint; q.material_override = d
	keep(s)
func backdrop(T: Dictionary, R: RandomNumberGenerator) -> void:
	var n := FastNoiseLite.new(); n.seed = R.randi() % 9999; n.frequency = .09; n.fractal_octaves = 4; var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var NX := 110; var NY := 64; var deep := 2.6 if theme != 4 and theme != 2 else .5
	for y in NY + 1: for x in NX + 1: var X := (x / float(NX) - .5) * 44.0; var Y := (y / float(NY) - .5) * 26.0; var ridge := 1.0 - absf(n.get_noise_2d(X * .6, Y * .6)) * 2.0; st.add_vertex(Vector3(X, Y, -4.6 + (n.get_noise_2d(X, Y) * .9 + ridge * .7) * deep + clampf((Vector2(X / 20.0, Y / 11.0).length() - .75) * 6.0, 0, 3.0)))
	for y in NY: for x in NX: var q := y * (NX + 1) + x; for t in [q, q + NX + 1, q + 1, q + 1, q + NX + 1, q + NX + 2]: st.add_index(t)
	st.generate_normals(); mesh(st.commit(), wall(T.wall, T.wt, T.wc, 0.0), Vector3.ZERO, Basis(), false)
	match theme:
		0:
			var k := ShaderMaterial.new(); k.shader = Mats.shader("ice9", ICE); k.set_shader_parameter("ca", T.a); k.set_shader_parameter("cb", T.b); k.set_shader_parameter("det", Mats.pic("detail")); k.set_shader_parameter("lone", true)
			for i in 46: var c := CylinderMesh.new(); c.top_radius = 0.0; c.bottom_radius = R.randf_range(.25, .8); c.height = R.randf_range(1.5, 6.0); c.radial_segments = 7; c.rings = 3; var up := i % 2 == 0; var y := (8.6 - c.height / 2) if up else (-8.6 + c.height / 2); mesh(c, k, Vector3(R.randf_range(-15, 15), y, R.randf_range(-3.2, -1.6)), Basis(Vector3.BACK, PI if up else R.randf_range(-.15, .15)))
			for i in 7: model(["boulder3", "boulder4", "boulder6"][i % 3], Vector3(R.randf_range(-14, 14), R.randf_range(-8.5, -7), -2.6), R.randf_range(2.0, 4.5), R.randf() * 6, Color(.75, .9, 1.2))
		1:
			for i in 16:
				var x := R.randf_range(-15, 15); var h := R.randf_range(2.5, 11.0); var r := R.randf_range(.7, 2.2); var z := R.randf_range(-3.2, -1.7); var c := CylinderMesh.new(); c.top_radius = r * .16; c.bottom_radius = r * .28; c.height = h; mesh(c, solid(Color("#cfc6a4"), .9), Vector3(x, -8.5 + h / 2, z)); var s := SphereMesh.new(); s.radius = r; s.height = r * 1.1; s.is_hemisphere = true; var col: Color = [Color("#b85ad0"), Color("#e8985a"), Color("#5ac0a8")][i % 3]; mesh(s, solid(col, .6, 0.0, .25), Vector3(x, -8.5 + h - r * .15, z))
				for j in 5: var d := SphereMesh.new(); d.radius = r * .13; d.height = r * .2; var a := j * 1.26 + i; mesh(d, solid(Color("#ffeec0"), .7, 0.0, .5), Vector3(x + cos(a) * r * .62, -8.5 + h - r * .15 + r * .72, z + sin(a) * r * .62), Basis(), false)
			for i in 12: model(["fern", "nettle", "roots"][i % 3], Vector3(R.randf_range(-14, 14), R.randf_range(-8.6, 5), -2.2), R.randf_range(2.0, 3.6), R.randf() * 6)
		2:
			for i in 11:
				var g := MeshInstance3D.new(); var r := R.randf_range(1.2, 3.8); g.mesh = gear(r, int(8 + r * 4)); g.material_override = solid([Color("#b0763a"), Color("#7d7a78"), Color("#8a5a34")][i % 3], .38, .85); g.position = Vector3(R.randf_range(-14, 14), R.randf_range(-7, 7), R.randf_range(-3.6, -2.2)); keep(g); turning.append([g, R.randf_range(.1, .4) * (1 if i % 2 else -1) / r * 2.0])
			for i in 7: var c := CylinderMesh.new(); var r := R.randf_range(.18, .42); c.top_radius = r; c.bottom_radius = r; c.height = 40; mesh(c, solid(Color("#8f8278"), .35, .8), Vector3(R.randf_range(-15, 15), 0, R.randf_range(-3, -2)) if i % 2 else Vector3(0, R.randf_range(-7.5, 7.5), R.randf_range(-3, -2)), Basis() if i % 2 else Basis(Vector3.BACK, PI / 2))
			for i in 5: var o := OmniLight3D.new(); o.position = Vector3(-12 + i * 6, -7.5, -2); o.light_color = Color("#ff7a2a"); o.light_energy = 3.0; o.omni_range = 6; keep(o); var s := SphereMesh.new(); s.radius = .8; s.height = .7; mesh(s, solid(Color("#ff7a2a"), .9, 0.0, 3.0), o.position + Vector3(0, -.8, -.6), Basis(), false)
		3:
			for i in 9: model(["boulder2", "boulder5", "coast"][i % 3], Vector3(R.randf_range(-14, 14), R.randf_range(-9, -6.5), -2.8), R.randf_range(3.0, 6.0), R.randf() * 6, Color(.6, .95, .95))
			for i in 40: var c := CapsuleMesh.new(); c.radius = R.randf_range(.08, .22); c.height = R.randf_range(1.0, 5.0); mesh(c, solid([Color("#ff8f7a"), Color("#e86a9a"), Color("#5ad0b0"), Color("#f0c878")][i % 4], .8, 0.0, .15), Vector3(R.randf_range(-15, 15), -8.4 + c.height / 2, R.randf_range(-3.2, -1.5)), Basis(Vector3.BACK, R.randf_range(-.4, .4)))
			var k := ShaderMaterial.new(); k.shader = Mats.shader("shaft9", SHAFT); for i in 6: var q := QuadMesh.new(); q.size = Vector2(R.randf_range(1.5, 3.0), 26); mesh(q, k, Vector3(-13 + i * 5.2, 1, -1.2 - i % 2), Basis(Vector3.BACK, -.45), false)
		4:
			var sk := ShaderMaterial.new(); sk.shader = Mats.shader("night9", NIGHT); var q := QuadMesh.new(); q.size = Vector2(60, 34); mesh(q, sk, Vector3(0, 0, -3.9), Basis(), false)
			for i in 5: var t := TorusMesh.new(); t.inner_radius = 2.2 + i * 1.15; t.outer_radius = t.inner_radius + .16; t.rings = 72; var g := mesh(t, solid(Color("#e8b850"), .25, .9), Vector3(5.5, 2.4, -3.0), Basis(Vector3.RIGHT, PI / 2 + i * .23).rotated(Vector3.UP, i * .4)); turning.append([g, .12 + i * .04, Vector3(.3, 1, .2).normalized()])
			var s := SphereMesh.new(); s.radius = 1.5; s.height = 3.0; mesh(s, wall("moon", 3.0, Color(1.5, 1.35, 1.9), 0.0), Vector3(5.5, 2.4, -3.0)); for i in 6: var c := CylinderMesh.new(); c.top_radius = .55; c.bottom_radius = .7; c.height = 20; mesh(c, wall("stone", 3.0, Color(.6, .55, .95), 0.0), Vector3(-13 + i * 5.2, 0, -2.6))
static func gear(r: float, n: int) -> ArrayMesh:
	var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var P := []; for i in n * 4: var a := (i + .5 * (i % 2)) / (n * 4.0) * TAU; var d := r if i % 4 < 2 else r * .84; P.append(Vector2(cos(a), sin(a)) * d)
	var N := P.size(); var z := .28; var hole := r * .4
	for i in N:
		var a: Vector2 = P[i]; var b: Vector2 = P[(i + 1) % N]; var c := a.normalized() * hole; var d := b.normalized() * hole; var f := func(L: Array) -> void: for t in [0, 1, 2, 0, 2, 3]: st.add_vertex(L[t])
		f.call([Vector3(c.x, c.y, z), Vector3(d.x, d.y, z), Vector3(b.x, b.y, z), Vector3(a.x, a.y, z)]); f.call([Vector3(a.x, a.y, z), Vector3(b.x, b.y, z), Vector3(b.x, b.y, -z), Vector3(a.x, a.y, -z)]); f.call([Vector3(d.x, d.y, z), Vector3(c.x, c.y, z), Vector3(c.x, c.y, -z), Vector3(d.x, d.y, -z)])
	st.generate_normals(); return st.commit()
func dust(T: Dictionary) -> void:
	motes = GPUParticles3D.new(); motes.amount = 260; motes.lifetime = 9.0; motes.preprocess = 9.0; motes.visibility_aabb = AABB(Vector3(-20, -12, -6), Vector3(40, 24, 12)); var p := ParticleProcessMaterial.new(); p.emission_shape = ParticleProcessMaterial.EMISSION_SHAPE_BOX; p.emission_box_extents = Vector3(16, 9, 2.5); p.gravity = Vector3.ZERO; p.direction = Vector3(.3, signf(T.fall), 0); p.spread = 25; p.initial_velocity_min = absf(T.fall) * .5; p.initial_velocity_max = absf(T.fall) * 1.5; p.scale_min = .4; p.scale_max = 1.2; p.turbulence_enabled = true; p.turbulence_noise_strength = .25; p.turbulence_noise_scale = 3.0; motes.process_material = p
	var q := QuadMesh.new(); q.size = Vector2(.07, .07); var k := StandardMaterial3D.new(); k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; k.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES; k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.albedo_texture = Look.dot(); k.albedo_color = Color(T.mote, .7); if theme in [1, 2]: k.emission_enabled = true; k.emission = T.mote; k.emission_energy_multiplier = 2.0; k.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	q.material = k; motes.draw_pass_1 = q; motes.position.z = .6; motes.amount_ratio = gfx.v.fx; keep(motes)
func tick(dt: float) -> void: for a: Array in turning: if a.size() > 2: a[0].rotate(a[2], dt * a[1])
	else: a[0].rotate_z(dt * a[1])

const ICE := """shader_type spatial;
uniform vec4 ca : source_color; uniform vec4 cb : source_color; uniform sampler2D det : filter_linear_mipmap, repeat_enable; uniform int style; uniform bool lone; varying vec3 lp; varying vec3 ln; varying flat vec4 own; varying flat float sd; varying vec3 vdir;
void vertex() {
	own = lone ? vec4(1.0, 0.0, 0.0, 0.0) : INSTANCE_CUSTOM; sd = lone ? fract(MODEL_MATRIX[3].x * .37) : COLOR.r; if (!lone) { VERTEX = sign(VERTEX) * (vec3(.5) - .05) + NORMAL * .05; float k = abs(own.x); if (k < .999) { if (own.x >= 0.0) VERTEX.y = -.5 + (VERTEX.y + .5) * k; else { float s = VERTEX.x < 0.0 ? -1.0 : 1.0; VERTEX.x = s * (.5 - (.5 - abs(VERTEX.x)) * k); } if (k < .01) VERTEX *= 0.0; } }
	lp = lone ? (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz : VERTEX; ln = NORMAL; vdir = lp - (inverse(MODEL_MATRIX) * vec4(CAMERA_POSITION_WORLD, 1.0)).xyz;
}
void fragment() {
	vec3 v = normalize(vdir), n = normalize(ln), a = abs(n); vec2 u = a.z > a.x && a.z > a.y ? lp.xy : a.y > a.x ? lp.xz : lp.zy; vec2 s = (a.z > a.x && a.z > a.y ? v.xy / max(abs(v.z), .25) : a.y > a.x ? v.xz / max(abs(v.y), .25) : v.zy / max(abs(v.x), .25));
	float h = clamp(lp.y + .5, 0.0, 1.0); if (lone) h = clamp(lp.y * .055 + .5, 0.0, 1.0); vec2 o = vec2(sd * 7.3, sd * 3.1); float c1 = texture(det, u * .32 + s * .05 + o).r, c2 = texture(det, u * .55 + s * .14 + o.yx).g, c3 = texture(det, u * .8 + s * .26 - o).b;
	float cr = (1.0 - smoothstep(0.0, .045, abs(c1 - .5))) * .9 + (1.0 - smoothstep(0.0, .03, abs(c2 - .52))) * .5; float bub = smoothstep(.72, .82, c3); vec3 deep = mix(cb.rgb * .55, ca.rgb, pow(h, 1.4) * .75 + c2 * .25); vec3 c = mix(deep, vec3(1.0), clamp(cr * .45 + bub * .25, 0.0, 1.0));
	if (own.z > .5) { vec2 q = u + (vec2(c1, c2) - .5) * .35; float k = min(abs(fract(q.x * 2.1 + q.y * .7 + sd) - .5), abs(fract(q.y * 1.7 - q.x * .9 + sd * 2.0) - .5)); float w = .035 + max(0.0, -own.y) * .06; c = mix(c, vec3(.01, .02, .06), smoothstep(w, w * .4, k) * .9); } if (own.w > .5) c *= .86;
	float f = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 3.0); ALBEDO = c; ROUGHNESS = mix(.12, .45, c3) + (style == 1 ? .4 : 0.0); SPECULAR = .6; EMISSION = c * ca.rgb * (.07 + f * .25); if (own.y > 0.0) EMISSION += vec3(1.0, .38, .08) * own.y * 3.0 * smoothstep(.36, .5, max(abs(lp.x), abs(lp.y))); BACKLIGHT = ca.rgb * .35;
}"""
const CAP := """shader_type spatial;
uniform vec4 col : source_color; uniform sampler2D det : filter_linear_mipmap, repeat_enable; uniform float rough; uniform float metal; varying vec3 wp;
void vertex() { vec3 s = vec3(length(MODEL_MATRIX[0].xyz), length(MODEL_MATRIX[1].xyz), length(MODEL_MATRIX[2].xyz)); float r = .48 * min(s.y, .2); vec3 k = r / s; vec3 n = NORMAL; VERTEX = sign(VERTEX) * (vec3(.5) - k) + n * k; NORMAL = normalize(n / (s * s)); if (INSTANCE_CUSTOM.r < .5) VERTEX *= 0.0; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
void fragment() { float q = texture(det, wp.xz * .8 + wp.y * .4).r; ALBEDO = col.rgb * (.82 + q * .3); ROUGHNESS = rough; METALLIC = metal; SPECULAR = .4; BACKLIGHT = col.rgb * .2 * (1.0 - metal); }"""
const WALL := """shader_type spatial;
uniform sampler2D aC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D aN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D det : filter_linear_mipmap, repeat_enable; uniform vec3 aM; uniform float size; uniform vec4 col : source_color; uniform float round_; varying vec3 wp; varying vec3 wn;
vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy) * w.x + texture(t, p.xz) * w.y + texture(t, p.xy) * w.z; }
void vertex() { if (round_ > 0.0) VERTEX = sign(VERTEX) * (vec3(.5) - round_) + NORMAL * round_; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() { vec3 g = normalize(wn), w = pow(abs(g), vec3(5.0)); w /= w.x + w.y + w.z; vec3 p = vec3(wp.x, -wp.y, wp.z) * size; vec3 c = tri(aC, p, w).rgb; vec4 k = tri(aN, p, w); float q = texture(det, wp.xy * .05 + wp.z * .03).r; ALBEDO = c * col.rgb * COLOR.rgb * (.7 + q * .6); ROUGHNESS = clamp(k.b, .3, 1.0); SPECULAR = .3; vec2 a = k.rg * 2.0 - 1.0; vec3 b = vec3(0.0, -a.y, a.x) * w.x + vec3(a.x, 0.0, a.y) * w.y + vec3(a.x, -a.y, 0.0) * w.z; NORMAL = normalize((VIEW_MATRIX * vec4(normalize(g + b * 1.2), 0.0)).xyz); }"""
const SHAFT := """shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, shadows_disabled, cull_disabled, fog_disabled; void fragment() { float e = sin(UV.x * 3.1416); ALBEDO = vec3(.35, .9, .95) * e * e * (1.0 - UV.y) * (.10 + .05 * sin(TIME * .5 + UV.x * 9.0 + NODE_POSITION_WORLD.x)); }"""
const NIGHT := """shader_type spatial; render_mode unshaded, fog_disabled, shadows_disabled; float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); } float fb(vec2 p) { float a = .5, r = 0.0; for (int i = 0; i < 5; i++) { r += a * n(p); p = p * 2.03 + 7.1; a *= .5; } return r; }
void fragment() { vec2 u = UV * vec2(60.0, 34.0); float a = fb(u * .12), b = fb(u * .2 + 9.0); vec3 c = mix(vec3(.012, .01, .05), vec3(.09, .04, .2), a) + vec3(.02, .10, .2) * pow(b, 3.0) * 2.0 + vec3(.25, .08, .3) * pow(a, 4.0) * 1.6; for (int k = 0; k < 2; k++) { vec2 q = u * (k == 0 ? 1.6 : 3.4), i = floor(q); float s = h(i + float(k) * 31.0); vec2 o = vec2(h(i + 3.0), h(i + 5.0)) * .6 + .2; c += vec3(1.0, .93, .8) * step(.86, s) * (1.0 - smoothstep(0.0, .1, length(fract(q) - o))) * (1.2 + sin(TIME * 2.0 + s * 90.0) * .6); } ALBEDO = c * 1.3; }"""
