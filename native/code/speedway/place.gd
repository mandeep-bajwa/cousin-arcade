class_name Place extends Node3D
## One track or arena, put together from its baked description.
var J: Dictionary; var env: Environment; var sun: DirectionalLight3D; var lamps: Array = []; var sea: Node3D; var spin: Array = []; var bob: Array = []; var flow: Array = []; var grass: Array = []; var far_: Array = []; var glows: Array = []; var gfx: Gfx; var bits: PackedByteArray; var points: MultiMesh; var pts: Array = []; var mist := 0.0
static var models := {}
## how wet the road is, and what falls from the sky: kind, how much, wind, colour
const WET := { neon = 1.0, world = .55, jungle = .5 }; const SKYFALL := { neon = [0, .8, Vector3(3, 0, 1.5), Color(.75, .7, 1.0)], jungle = [0, .35, Vector3(1.5, 0, .6), Color(.8, .9, .8)], snow = [1, 1.0, Vector3(3, 0, 1.6), Color(.93, .96, 1.0)] }
const SKIP := ["shrub4", "gazania", "chest"]
func f32(a: Array) -> PackedFloat32Array: return bits.slice(int(a[0]), int(a[0]) + int(a[1]) * 4).to_float32_array()
func geo(g: Dictionary, land: bool) -> ArrayMesh:
	var A := []; A.resize(Mesh.ARRAY_MAX); A[Mesh.ARRAY_VERTEX] = bits.slice(int(g.p[0]), int(g.p[0]) + int(g.p[1]) * 4).to_vector3_array()
	if g.get("n"): A[Mesh.ARRAY_NORMAL] = bits.slice(int(g.n[0]), int(g.n[0]) + int(g.n[1]) * 4).to_vector3_array()
	if g.get("u"):
		var u := bits.slice(int(g.u[0]), int(g.u[0]) + int(g.u[1]) * 4).to_vector2_array(); if not land: for i in u.size(): u[i].y = 1.0 - u[i].y
		A[Mesh.ARRAY_TEX_UV] = u
	if g.get("l"): var l := f32(g.l); var v := PackedVector2Array(); v.resize(l.size()); for i in l.size(): v[i].x = l[i]
		A[Mesh.ARRAY_TEX_UV2] = v
	if g.get("c"): A[Mesh.ARRAY_COLOR] = bits.slice(int(g.c[0]), int(g.c[0]) + int(g.c[1]) * 4).to_color_array()
	A[Mesh.ARRAY_INDEX] = bits.slice(int(g.i[0]), int(g.i[0]) + int(g.i[1]) * 4).to_int32_array(); var m := ArrayMesh.new(); m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A); return m
## every piece of a model file in reading order: [mesh, surface, where]
static func model(n: String, tree: bool) -> Array:
	if models.has(n): return models[n]
	var r := []; var s: Node = (load("res://art/%s/%s.glb" % ["tree" if tree else "mod", n]) as PackedScene).instantiate()
	for q: MeshInstance3D in s.find_children("*", "MeshInstance3D", true, false):
		var t := q.transform; var p := q.get_parent()
		while p is Node3D: t = (p as Node3D).transform * t; p = p.get_parent()
		if q.mesh.get_surface_count() == 1: r.append([q.mesh, t])
		else:
			for i in q.mesh.get_surface_count(): var m := ArrayMesh.new(); m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, q.mesh.surface_get_arrays(i)); m.surface_set_material(0, q.mesh.surface_get_material(i)); r.append([m, t])
	s.free(); models[n] = r; return r
func rest() -> void: await get_tree().process_frame

func build(id: String, race: bool, g: Gfx) -> void:
	gfx = g; Mats.gl = g.gl; var n := "res://art/stage/%s-%s" % [id, "race" if race else "arena"]; J = JSON.parse_string(FileAccess.get_file_as_string(n + ".json")); bits = FileAccess.get_file_as_bytes(n + ".bin"); await rest()
	var L: Dictionary = J.L; light(id, L); var M := []; var GM := {}; var time := Time.get_ticks_msec()
	for m: Dictionary in J.mat: M.append(Mats.make(m, id))
	for I: Dictionary in J.inst:
		if Time.get_ticks_msec() - time > 60: await rest(); time = Time.get_ticks_msec()
		var x := f32(I.x); var mesh: Mesh; var mt: Material; var local := Transform3D(); var md: Dictionary = J.mat[int(I.m)]
		if I.has("ref"):
			var name_: String = I.ref[0]; if name_ in SKIP: continue
			if int(I.ref[2]) < 0: mesh = Look.crown(name_)
			else: var q: Array = model(name_, bool(int(I.ref[1]))); if int(I.ref[2]) >= q.size(): continue
				else: mesh = q[int(I.ref[2])][0]; local = q[int(I.ref[2])][1]
			if I.get("snow"): mt = snow(mesh)
		else:
			var k := int(I.g); if not GM.has(k): GM[k] = geo(J.geo[k], md.get("fx") != null and md.fx.f != "laid" or md.has("un")) # pictures from the browser stand on their heads
			mesh = GM[k]; mt = M[int(I.m)]
		var node: GeometryInstance3D
		if int(I.n) == 1 and not I.has("c"):
			var q := MeshInstance3D.new(); q.mesh = mesh; q.transform = xf(x, 0) * local; node = q
		else:
			var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.use_colors = I.has("c"); mm.mesh = mesh; mm.instance_count = int(I.n); var c0 := Vector3(); for i in int(I.n): c0 += Vector3(x[i * 12 + 3], x[i * 12 + 7], x[i * 12 + 11])
			c0 /= float(I.n); var C := f32(I.c) if I.has("c") else PackedFloat32Array()
			for i in int(I.n): var t := xf(x, i) * local; t.origin -= c0; mm.set_instance_transform(i, t); if I.has("c"): mm.set_instance_color(i, Color(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]))
			if I.has("c"): mt = tinted(mesh if mt == null else null, mt)
			var q := MultiMeshInstance3D.new(); q.multimesh = mm; q.position = c0; node = q
		if mt: node.material_override = mt
		node.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if int(I.sh) else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(node)
		if md.t == "Basic" and md.get("c") and absf(md.c[0] - .0296) < .001 and lamps.size() < 8: var lm := StandardMaterial3D.new(); lm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; lm.albedo_color = Color("#301014"); node.material_override = lm; lamps.append(lm)
		if I.has("spin"): spin.append(node)
		if I.has("bob"): bob.append([node, node.position.y, float(I.bob)])
		if md.get("flow") and not mt in flow: flow.append(mt)
		var r := mesh.get_aabb().size.length() * (absf(x[0]) + absf(x[1]) + absf(x[2])) * local.basis.get_scale().x; if r < 4.0 and int(I.n) > 0 and not md.get("fx") is Dictionary: far_.append([node, 60.0 + r * 55.0])
	if J.get("palms"):
		var P := f32(J.palms); var S := [[], [], [], []]; var k := P.size() / 5; for i in k: S[i % 4].append(Transform3D(Basis(Vector3.UP, P[i * 5 + 3]).scaled(Vector3.ONE * P[i * 5 + 4]), Vector3(P[i * 5], P[i * 5 + 1], P[i * 5 + 2])))
		for i in 4: many(Look.palm(i) if id != "reef" else Reef.kelp(i), S[i], 90.0 if id != "reef" else 45.0, 0.0 if id != "reef" else 150.0, true); await rest()
	if J.get("tufts"):
		var P := f32(J.tufts); var S := [[], [], []]; var k := P.size() / 4; var R := RandomNumberGenerator.new(); R.seed = 3; var gc: Color = { beach = Color(1.9, 1.6, 1.1), jungle = Color(.8, 1.05, .7), world = Color(1.15, 1.25, .9), reef = Color(.45, 1.05, .8) }.get(id, Color.WHITE)
		for i in k: S[i % 3].append(Transform3D(Basis(Vector3.UP, R.randf() * TAU).scaled(Vector3.ONE * P[i * 4 + 3] * R.randf_range(1.0, 1.6)), Vector3(P[i * 4], P[i * 4 + 1], P[i * 4 + 2])))
		for i in 3: var t := Look.tuft(i); (t.surface_get_material(0) as ShaderMaterial).set_shader_parameter("c", gc); grass.append_array(many(t, S[i], 40.0, 85.0, false)); await rest()
	if J.get("water"): water()
	var wt: float = WET.get(id, 0.0); if wt > 0.0: for i in J.mat.size(): if M[i] is ShaderMaterial and J.mat[i].get("fx") is Dictionary and J.mat[i].fx.f == "laid": M[i].set_shader_parameter("wet", wt); M[i].set_shader_parameter("dark", .95 if id == "neon" else .55); M[i].set_shader_parameter("rain", 1.0 if SKYFALL.has(id) and SKYFALL[id][0] == 0 else 0.0)
	if SKYFALL.has(id): var S: Array = SKYFALL[id]; var r := Rain.new(); add_child(r); r.start(gfx, S[0], S[1], Vector3(46, 26, 46), S[2], S[3])
	if id == "neon": traffic()
	if id == "reef": add_child(Reef.new().start(gfx, sun, race))
	bits = PackedByteArray(); detail(); gfx.changed.connect(detail); gfx.bind(env, sun)
func _exit_tree() -> void: if gfx and gfx.changed.is_connected(detail): gfx.changed.disconnect(detail)
func xf(x: PackedFloat32Array, i: int) -> Transform3D: var k := i * 12; return Transform3D(Vector3(x[k], x[k + 4], x[k + 8]), Vector3(x[k + 1], x[k + 5], x[k + 9]), Vector3(x[k + 2], x[k + 6], x[k + 10]), Vector3(x[k + 3], x[k + 7], x[k + 11]))
var _sn := {}
func snow(m: Mesh) -> Material: var b := m.surface_get_material(0); if not _sn.has(b): _sn[b] = Mats.snowed(b)
	return _sn[b]
func tinted(m: Mesh, k: Material) -> Material:
	var b := m.surface_get_material(0) if m else k; if not b is BaseMaterial3D: return b
	if not _sn.has([b]): var q := b.duplicate() as BaseMaterial3D; q.vertex_color_use_as_albedo = true; q.vertex_color_is_srgb = false; _sn[[b]] = q
	return _sn[[b]]
func many(mesh: Mesh, L: Array, cell: float, far: float, shadow: bool) -> Array:
	var B := {}; var out := []
	for t: Transform3D in L: var k := Vector2i(floori(t.origin.x / cell), floori(t.origin.z / cell)); if B.has(k): B[k].append(t)
		else: B[k] = [t]
	for k: Vector2i in B:
		var m := MultiMesh.new(); m.transform_format = MultiMesh.TRANSFORM_3D; m.mesh = mesh; m.instance_count = B[k].size(); var c: Vector3 = B[k][0].origin
		for i in B[k].size(): var t: Transform3D = B[k][i]; t.origin -= c; m.set_instance_transform(i, t)
		var q := MultiMeshInstance3D.new(); q.multimesh = m; q.position = c; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadow else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(q); out.append(q); if far > 0.0: far_.append([q, far])
	return out
## the graphics settings that belong to the scenery
func detail() -> void:
	var f: float = gfx.v.far; var p: float = gfx.v.plants
	for a in far_: if is_instance_valid(a[0]): var q: GeometryInstance3D = a[0]; q.visibility_range_end = a[1] * f; q.visibility_range_end_margin = a[1] * f * .12; q.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF if not gfx.gl and gfx.level() > 1 else GeometryInstance3D.VISIBILITY_RANGE_FADE_DISABLED
	for q: MultiMeshInstance3D in grass: q.visible = p > .01; q.multimesh.visible_instance_count = int(q.multimesh.instance_count * p)
	if env: env.fog_density = mist * (1.0 if f >= 1.0 else 1.0 / f)

func light(id: String, L: Dictionary) -> void:
	var S := Vector3(L.sun[0], L.sun[1], L.sun[2]).normalized(); var photo := id in ["beach", "jungle", "snow", "world"]; sun = DirectionalLight3D.new(); sun.light_color = Color(L.sunC); sun.light_energy = L.sunI * { beach = .95, jungle = 1.0, snow = .8, world = .95, space = .8, planet = .95, neon = .8, reef = 1.0 }[id]; sun.light_angular_distance = .5; sun.shadow_enabled = true; sun.directional_shadow_split_1 = .06; sun.directional_shadow_split_2 = .18; sun.directional_shadow_split_3 = .45; sun.directional_shadow_blend_splits = true; sun.shadow_bias = .04; sun.shadow_normal_bias = 1.2; add_child(sun); sun.look_at_from_position(S * 100.0, Vector3.ZERO)
	var e := Environment.new(); var sk := Sky.new(); sk.sky_material = Mats.sky(id, L); sk.process_mode = Sky.PROCESS_MODE_QUALITY; sk.radiance_size = Sky.RADIANCE_SIZE_256; e.background_mode = Environment.BG_SKY; e.sky = sk; e.ambient_light_source = Environment.AMBIENT_SOURCE_SKY; e.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	var H: Array = L.hemi; if not photo: e.ambient_light_color = Color(H[0]).lerp(Color(H[1]), .35); e.ambient_light_sky_contribution = .45; e.ambient_light_energy = { space = .5, neon = .75, planet = .8, reef = 1.0 }[id]
	e.tonemap_mode = Environment.TONE_MAPPER_AGX; e.tonemap_exposure = { beach = .8, jungle = 1.05, snow = .74, world = .8, space = 1.15, planet = 1.0, neon = 1.25, reef = 1.12 }[id]; e.ssao_radius = 1.6; e.ssao_intensity = 2.2; e.ssil_intensity = .7; e.glow_intensity = .5 + L.bloom * .7; e.glow_bloom = .04 if photo else .08; e.glow_hdr_threshold = 1.25; e.glow_blend_mode = Environment.GLOW_BLEND_MODE_SOFTLIGHT if false else Environment.GLOW_BLEND_MODE_ADDITIVE
	e.sdfgi_cascades = 4; e.sdfgi_min_cell_size = .4; e.sdfgi_use_occlusion = true; e.sdfgi_energy = 1.0; e.fog_enabled = true; e.fog_light_color = Color(L.fog); mist = L.dens * (.27 if photo else .4); e.fog_density = mist; e.fog_aerial_perspective = .55 if photo else 0.0; e.fog_sky_affect = 0.0; e.fog_sun_scatter = .12 if photo else 0.0; if id in ["space", "neon"]: e.set_meta("no_gi", true)
	if id == "neon": e.set_meta("wet", true); e.ssr_max_steps = 40; e.ssr_fade_in = .1; e.ssr_fade_out = 1.5; e.ssr_depth_tolerance = .6
	e.adjustment_enabled = true; e.adjustment_saturation = { beach = 1.3, jungle = 1.3, snow = 1.15, world = 1.3, space = 1.3, planet = 1.2, neon = 1.35, reef = 1.3 }[id]; e.adjustment_contrast = 1.14; if gfx.gl: sun.light_energy *= .8; e.ambient_light_energy *= 1.2; e.adjustment_contrast = 1.05 # the old renderer adds light on top of light
	if id == "reef": e.fog_density = mist; e.fog_aerial_perspective = 0.0; e.fog_sky_affect = .55; e.fog_height = 0.0; e.set_meta("no_gi", true); e.glow_bloom = .06; if gfx.gl: e.tonemap_exposure = .66
	env = e; var w := WorldEnvironment.new(); w.environment = e; add_child(w)

func water() -> void:
	var f := FastNoiseLite.new(); f.frequency = .012; f.fractal_octaves = 4; var t := NoiseTexture2D.new(); t.width = 512; t.height = 512; t.seamless = true; t.as_normal_map = true; t.bump_strength = 7.0; t.noise = f; var s := Mats.shader("sea%s" % gfx.gl, SEA.replace("ZFIX", "zb * 2.0 - 1.0" if gfx.gl else "zb")); var m := ShaderMaterial.new(); m.shader = s; m.set_shader_parameter("nz", t); m.set_shader_parameter("fog_c", Color(J.L.fog)); sea = Node3D.new(); add_child(sea); sea.position.y = J.sea
	for a: Array in [[900.0, 260, 0.0], [16000.0, 1, -.35]]: var p := PlaneMesh.new(); p.size = Vector2(a[0], a[0]); p.subdivide_width = a[1]; p.subdivide_depth = a[1]; var q := MeshInstance3D.new(); q.mesh = p; q.position.y = a[2]; q.material_override = m; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; sea.add_child(q)
const SEA := """shader_type spatial; render_mode cull_disabled, specular_schlick_ggx;
uniform sampler2D depth_t : hint_depth_texture, repeat_disable, filter_nearest; uniform sampler2D scr : hint_screen_texture, repeat_disable, filter_linear_mipmap; uniform sampler2D nz : repeat_enable, filter_linear_mipmap_anisotropic; varying vec3 wp; varying float hi;
vec3 wave(vec2 p, vec2 d, float l, float a, float t) { float k = 6.2832 / l, f = k * (dot(d, p) - sqrt(9.8 / k) * t); return vec3(d.x * cos(f) * a, sin(f) * a, d.y * cos(f) * a); }
void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; float far = (1.0 - smoothstep(120.0, 430.0, length(wp.xz))); vec3 o = wave(wp.xz, normalize(vec2(.3, -1.0)), 19.0, .14, TIME) + wave(wp.xz, normalize(vec2(-.5, -.9)), 11.0, .08, TIME) + wave(wp.xz, normalize(vec2(.9, -.4)), 6.0, .035, TIME); VERTEX += o * far; wp += o * far; hi = o.y * far * 3.9; }
void fragment() {
	vec2 a = wp.xz * .06 + TIME * vec2(.012, .02), b = wp.xz * .17 - TIME * vec2(.03, .014), c2 = wp.xz * .55 + TIME * vec2(.05, -.04); vec3 n = texture(nz, a).xyz + texture(nz, b).xyz + texture(nz, c2).xyz - 1.5; float dist = length(wp - CAMERA_POSITION_WORLD); vec3 nw = normalize(vec3(n.x * .55, 1.0, n.y * .55) * vec3(1.0 / (1.0 + dist * .01), 1.0, 1.0 / (1.0 + dist * .01)));
	NORMAL = normalize((VIEW_MATRIX * vec4(nw, 0.0)).xyz); float zb = texture(depth_t, SCREEN_UV).r; vec4 v = INV_PROJECTION_MATRIX * vec4(SCREEN_UV * 2.0 - 1.0, ZFIX, 1.0); float deep = max(0.0, VERTEX.z - v.z / v.w);
	vec2 off = nw.xz * .05 * clamp(deep, 0.0, 1.0); vec3 under = texture(scr, SCREEN_UV + off).rgb; vec3 trans = exp(-deep * vec3(.62, .14, .11)); vec3 body = mix(vec3(.012, .16, .19), vec3(.004, .045, .085), clamp(deep * .1, 0.0, 1.0));
	float foam = (1.0 - smoothstep(.0, .55, deep)) * smoothstep(.35, .6, texture(nz, wp.xz * .22 + TIME * .03).z + sin(deep * 9.0 - TIME * 1.6) * .2); float web = texture(nz, wp.xz * .09 + TIME * .012).x * .5 + texture(nz, wp.xz * .37 - TIME * .02).y * .5, lace = texture(nz, wp.xz * .9 + TIME * .03).x; foam = max(foam, smoothstep(.86, 1.25, hi + (web - .5) * 1.6) * smoothstep(.44, .62, lace) * .6 * smoothstep(.4, 1.2, deep) / (1.0 + dist * .01)); body += vec3(.02, .16, .13) * smoothstep(.0, 1.0, hi) * .8; float f = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 5.0);
	ALBEDO = mix(vec3(0.0), vec3(.9), foam); EMISSION = mix(under * trans + body * (1.0 - trans.g) * 1.2, vec3(0.0), max(foam, f * .85)); ROUGHNESS = mix(.05 + min(.18, dist * .0006), .9, foam); SPECULAR = .5;
}"""
## lines of little lights between the towers
func traffic() -> void:
	var R := RandomNumberGenerator.new(); R.seed = 3; points = MultiMesh.new(); points.transform_format = MultiMesh.TRANSFORM_3D; points.use_colors = true; var q := QuadMesh.new(); q.size = Vector2(1.5, 1.5); var k := StandardMaterial3D.new(); k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; k.billboard_mode = BaseMaterial3D.BILLBOARD_ENABLED; k.vertex_color_use_as_albedo = true; k.blend_mode = BaseMaterial3D.BLEND_MODE_ADD; k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.albedo_texture = Look.dot(); q.material = k; points.mesh = q; points.instance_count = 500
	for i in 500: var l := i % 10; pts.append([l % 2, -300.0 + (l * 137 % 600) + R.randf_range(-2, 2), -34.0 + l * 9 + R.randf_range(-.6, .6), R.randf_range(-430, 430), (1 if i % 2 else -1) * R.randf_range(16, 26)]); points.set_instance_color(i, Color(3, 2.4, 1.3) if i % 2 else Color(3, .4, .5))
	var m := MultiMeshInstance3D.new(); m.multimesh = points; m.custom_aabb = AABB(Vector3(-500, -100, -500), Vector3(1000, 300, 1000)); m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(m)
var _k := 0
func tick(t: float, dt: float, tide: float, lights: int) -> void:
	for q in spin: q.rotation.y += dt * .03
	for b in bob: b[0].position.y = b[1] + sin(t + b[2]) * .25
	for m in flow: if m is StandardMaterial3D: m.uv1_offset.y = fmod(t * 1.6, 1.0)
	if sea and tide < 90.0: sea.position.y = float(J.sea) + .1 + (12.0 - tide) / 17.0 * 2.35
	for i in lamps.size(): lamps[i].albedo_color = Color(.4, 3, .9) if lights == 4 else Color(3, .3, .4) if i < lights else Color("#301014")
	if points: _k = (_k + 1) % 2; for i in range(_k, 500, 2): var p: Array = pts[i]; var q := fposmod(p[3] + p[4] * t + 430.0, 860.0) - 430.0; points.set_instance_transform(i, Transform3D(Basis(), Vector3(q if p[0] else p[1], p[2], p[1] if p[0] else q)))
