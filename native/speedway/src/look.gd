class_name Look
## Materials and small shapes.
static var _t := {}
static func tex(n: String) -> Texture2D: return load("res://art/tex/%s.jpg" % n)

static func car(m: Node3D, color: Color) -> void:
	for q: MeshInstance3D in m.find_children("*", "MeshInstance3D", true, false):
		for i in q.mesh.get_surface_count():
			var o := q.mesh.surface_get_material(i) as BaseMaterial3D; var k := StandardMaterial3D.new(); k.vertex_color_use_as_albedo = true; k.vertex_color_is_srgb = false; k.albedo_color = Color.WHITE
			match o.resource_name if o else "matte":
				"paint": k.roughness = .28; k.metallic = .35; k.metallic_specular = .6; k.clearcoat_enabled = true; k.clearcoat = 1.0; k.clearcoat_roughness = .06; k.albedo_color = color
				"metal": k.roughness = .22; k.metallic = .95
				"dark": k.roughness = .55; k.metallic = .3
				"glow": k.emission_enabled = true; k.emission = Color(1, .9, .7); k.emission_energy_multiplier = 1.6
				"glass": k.roughness = .04; k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.albedo_color.a = .4; k.metallic = .2
				_: k.roughness = .82
			q.set_surface_override_material(i, k)

static func dust() -> GPUParticles3D:
	var p := GPUParticles3D.new(); p.amount = 90; p.lifetime = 1.3; p.local_coords = false; p.emitting = false; p.fixed_fps = 60
	var m := ParticleProcessMaterial.new(); m.direction = Vector3(0, .6, -1); m.spread = 28; m.initial_velocity_min = 1.0; m.initial_velocity_max = 4.0; m.gravity = Vector3(0, .5, 0); m.damping_min = 1.0; m.damping_max = 2.5; m.angle_min = 0; m.angle_max = 360; m.angular_velocity_min = -40; m.angular_velocity_max = 40
	var c := Curve.new(); c.add_point(Vector2(0, .25)); c.add_point(Vector2(.4, .75)); c.add_point(Vector2(1, 1)); var ct := CurveTexture.new(); ct.curve = c; m.scale_curve = ct; m.scale_min = 1.4; m.scale_max = 3.4
	var g := Gradient.new(); g.set_color(0, Color(.86, .72, .52, 0)); g.add_point(.08, Color(.86, .72, .52, .42)); g.set_color(g.get_point_count() - 1, Color(.9, .8, .64, 0)); var gt := GradientTexture1D.new(); gt.gradient = g; m.color_ramp = gt; p.process_material = m
	var q := QuadMesh.new(); var k := StandardMaterial3D.new(); k.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES; k.billboard_keep_scale = true; k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.vertex_color_use_as_albedo = true; k.albedo_texture = puff(); k.roughness = 1.0; k.proximity_fade_enabled = true; k.proximity_fade_distance = .6; q.material = k; p.draw_pass_1 = q; p.visibility_aabb = AABB(Vector3(-30, -8, -30), Vector3(60, 20, 60)); return p

static func puff() -> Texture2D:
	if _t.has("puff"): return _t.puff
	var im := Image.create(128, 128, false, Image.FORMAT_RGBA8); var f := FastNoiseLite.new(); f.frequency = .028; f.fractal_octaves = 5
	for y in 128:
		for x in 128:
			var d := Vector2(x - 64, y - 64).length() / 64.0; var a := clampf((1.0 - d) * 1.5 + f.get_noise_2d(x, y) * .9 - .15, 0, 1) * clampf((1.0 - d) * 3.0, 0, 1); im.set_pixel(x, y, Color(1, 1, 1, a * a * (3.0 - 2.0 * a)))
	im.generate_mipmaps(); _t.puff = ImageTexture.create_from_image(im); return _t.puff

## leaves of the scanned trees, as many small cards that carry the light of the whole crown
static func crown(n: String) -> ArrayMesh:
	var d: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://art/tree/%s.json" % n)); var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var mid := Vector3(d.mid[0], d.mid[1], d.mid[2]); var b := 0
	for a: Array in d.quads:
		for e: Array in [[-1, -1], [1, -1], [1, 1], [-1, 1]]:
			var q: Vector3 = Vector3(a[0], a[1], a[2]) + Vector3(a[3], a[4], a[5]) * e[0] + Vector3(a[6], a[7], a[8]) * e[1]; var r: Vector3 = Vector3((q.x - mid.x) / d.size[0], (q.y - mid.y) / d.size[1] + .28, (q.z - mid.z) / d.size[2]); var g := .5 + .5 * minf(1.0, r.length() * 1.5)
			st.set_color(Color(g, g, g)); st.set_normal(r.normalized()); st.set_uv(Vector2(a[9] + a[11] * (e[0] + 1) / 2.0, a[10] + a[12] * (1 - e[1]) / 2.0)); st.add_vertex(q)
		for i in [0, 2, 1, 0, 3, 2]: st.add_index(b + i)
		b += 4
	var m := st.commit(); m.surface_set_material(0, leaf(load("res://art/tree/%s.webp" % n), Color(1.25, 1.25, 1.1))); return m

static func leaf(t: Texture2D, c := Color.WHITE, sway := .06) -> ShaderMaterial:
	var s := Shader.new(); s.code = """shader_type spatial; render_mode cull_disabled;
uniform sampler2D t : source_color, filter_linear_mipmap_anisotropic; uniform vec4 c : source_color; uniform float sway; uniform bool has_t;
void vertex() { vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; float k = max(0.0, VERTEX.y) * sway; VERTEX.x += (sin(TIME * 1.3 + w.x * .15 + w.z * .1) + .4 * sin(TIME * 3.7 + w.z)) * k * .35; VERTEX.z += cos(TIME * 1.1 + w.z * .2) * k * .25; }
void fragment() { vec4 q = has_t ? texture(t, UV) : vec4(1.0); if (q.a < .4) discard; ALBEDO = q.rgb * c.rgb * COLOR.rgb; ROUGHNESS = .62; SPECULAR = .35; BACKLIGHT = ALBEDO * vec3(.4, .45, .15); if (!FRONT_FACING) NORMAL = -NORMAL; }"""
	var m := ShaderMaterial.new(); m.shader = s; m.set_shader_parameter("t", t); m.set_shader_parameter("c", c); m.set_shader_parameter("sway", sway); m.set_shader_parameter("has_t", t != null); return m

## a coconut palm with real leaflets
static func palm(seed_: int) -> ArrayMesh:
	var R := RandomNumberGenerator.new(); R.seed = seed_; var H := R.randf_range(7.5, 10.5); var lean := R.randf_range(1.0, 2.8); var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for i in 19:
		var t := i / 18.0; var r := lerpf(.27, .135, t) + (.13 * pow(1.0 - t, 9.0)); var o := Vector3(lean * t * t, H * t - .4, 0)
		for k in 11: var a := k / 10.0 * TAU; var d := Vector3(cos(a), 0, sin(a)); st.set_color(Color.WHITE); st.set_normal(d); st.set_uv(Vector2(k / 10.0, t * H * .55)); st.add_vertex(o + d * r)
	for i in 18:
		for k in 10: var a := i * 11 + k; for q in [a, a + 11, a + 1, a + 1, a + 11, a + 12]: st.add_index(q)
	st.generate_tangents(); var bark := StandardMaterial3D.new(); bark.albedo_texture = tex("palmbark_c"); bark.roughness = .9; var m := st.commit(); m.surface_set_material(0, bark)
	st = SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var top := Vector3(lean, H - .45, 0); var b := 0
	for f in 22:
		var a := f * 2.39996 + R.randf() * .3; var el := lerpf(1.15, -.75, f / 21.0) + R.randf_range(-.12, .12); var L := R.randf_range(3.3, 4.3); var d := Vector3(cos(a), 0, sin(a)); var side := Vector3(-d.z, 0, d.x); var p := top; var e := el; var old := f > 17; var base := Color(.36, .44, .1) if not old else Color(.45, .33, .14); base = base.lerp(Color(.5, .58, .16), R.randf() * .4)
		for i in 30:
			var t := i / 29.0; var dir := (d * cos(e) + Vector3.UP * sin(e)).normalized(); p += dir * L / 30.0; e -= .055 + t * .03; var nn := side.cross(dir).normalized(); if nn.y < 0.0: nn = -nn
			var len := sin(PI * clampf(t * .9 + .1, 0, 1)) * .95 + .12
			for sd: float in [-1.0, 1.0]:
				var out: Vector3 = (side * sd * .82 + dir * .55 - Vector3.UP * (.28 + t * .25)).normalized(); var tip: Vector3 = p + out * len; var wd := dir * .062; var c := base * R.randf_range(.75, 1.15); c.a = 1.0
				for q in [p - wd, p + wd, p + out * len * .55 + wd * .8, tip, p + out * len * .55 - wd * .8]: st.set_color(c); st.set_normal((nn + out * .25).normalized()); st.set_uv(Vector2.ZERO); st.add_vertex(q)
				for q in [0, 1, 2, 0, 2, 4, 4, 2, 3]: st.add_index(b + q)
				b += 5
			if i < 29:
				for q in [p - side * .02, p + side * .02, p + dir * L / 30.0 + side * .018, p + dir * L / 30.0 - side * .018]: st.set_color(Color(.55, .52, .2)); st.set_normal(nn); st.set_uv(Vector2.ZERO); st.add_vertex(q)
				for q in [0, 1, 2, 0, 2, 3]: st.add_index(b + q)
				b += 4
	st.commit(m); m.surface_set_material(1, leaf(null, Color.WHITE, .035)); return m

static func tuft(seed_: int) -> ArrayMesh:
	var R := RandomNumberGenerator.new(); R.seed = seed_; var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var b := 0
	for i in 16:
		var a := R.randf() * TAU; var o := Vector3(cos(a), 0, sin(a)) * R.randf() * .2; var d := Vector3(cos(a + R.randf_range(-.6, .6)), 0, sin(a)); var h := R.randf_range(.16, .38); var bend := R.randf_range(.05, .22); var s := Vector3(-d.z, 0, d.x) * R.randf_range(.007, .012); var c := Color(.09, .17, .025).lerp(Color(.26, .29, .07), R.randf())
		for k in 3:
			var q := k / 3.0; var p := o + d * bend * q * q + Vector3.UP * h * q
			for g: float in [-1.0, 1.0]: st.set_color(c * (.5 + q * .7)); st.set_normal((Vector3.UP * 2.0 + d).normalized()); st.set_uv(Vector2.ZERO); st.add_vertex(p + s * g * (1.0 - q * .5))
		st.set_color(c * 1.25); st.set_normal((Vector3.UP * 2.0 + d).normalized()); st.set_uv(Vector2.ZERO); st.add_vertex(o + d * bend + Vector3.UP * h)
		for q in [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]: st.add_index(b + q)
		b += 7
	var m := st.commit(); m.surface_set_material(0, leaf(null, Color.WHITE, .12)); return m
