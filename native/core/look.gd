class_name Look
## Materials and small shapes.
static var _t := {}
static func tex(n: String) -> Texture2D: return load("res://art/tex/%s.jpg" % n)

static func puff() -> Texture2D:
	if _t.has("puff"): return _t.puff
	var im := Image.create(128, 128, false, Image.FORMAT_RGBA8); var f := FastNoiseLite.new(); f.frequency = .028; f.fractal_octaves = 5
	for y in 128:
		for x in 128:
			var d := Vector2(x - 64, y - 64).length() / 64.0; var a := clampf((1.0 - d) * 1.5 + f.get_noise_2d(x, y) * .9 - .15, 0, 1) * clampf((1.0 - d) * 3.0, 0, 1); im.set_pixel(x, y, Color(1, 1, 1, a * a * (3.0 - 2.0 * a)))
	im.generate_mipmaps(); _t.puff = ImageTexture.create_from_image(im); return _t.puff

## what smoke is made of: r g the slope, b the lumps, a fine grain. Repeats without a seam.
static func lumps() -> Texture2D:
	if _t.has("lumps"): return _t.lumps
	var N := 128; var C := FastNoiseLite.new(); C.noise_type = FastNoiseLite.TYPE_CELLULAR; C.frequency = .045; C.fractal_octaves = 2; C.fractal_gain = .45; C.cellular_return_type = FastNoiseLite.RETURN_DISTANCE; C.seed = 4; var F := FastNoiseLite.new(); F.frequency = .05; F.fractal_octaves = 3; F.seed = 9
	var a := C.get_seamless_image(N, N, true); var b := F.get_seamless_image(N, N); a.convert(Image.FORMAT_L8); b.convert(Image.FORMAT_L8); var A := a.get_data(); var B := b.get_data(); var H := PackedFloat32Array(); H.resize(N * N); for i in N * N: H[i] = A[i] / 255.0 * .75 + B[i] / 255.0 * .25
	var o := PackedByteArray(); o.resize(N * N * 4)
	for y in N:
		for x in N: var k := y * N + x; var gx: float = H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N]; var gy: float = H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x]; o[k * 4] = clampi(roundi(127.5 + gx * 560.0), 0, 255); o[k * 4 + 1] = clampi(roundi(127.5 + gy * 560.0), 0, 255); o[k * 4 + 2] = roundi(H[k] * 255.0); o[k * 4 + 3] = B[k]
	var im := Image.create_from_data(N, N, false, Image.FORMAT_RGBA8, o); im.generate_mipmaps(); _t.lumps = ImageTexture.create_from_image(im); return _t.lumps
## Smoke and fire for a MultiMesh of squares. Every puff is a lumpy ball with its own light and shade that tears into wisps as it ages.
## The idea of the lumpy ball and of the tearing comes from Tire Money, copyright (c) 2026 Oversight Supply, MIT licence (see credits.txt).
static func cloud(hot: bool, gl: bool) -> ShaderMaterial:
	var m := ShaderMaterial.new(); var z := "texture(dp, SCREEN_UV).r * 2.0 - 1.0" if gl else "texture(dp, SCREEN_UV).r"
	m.shader = Mats.shader("cloud%s%s" % [hot, gl], ("shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, shadows_disabled, fog_disabled, cull_disabled;" if hot else "shader_type spatial; render_mode depth_draw_never, shadows_disabled, cull_disabled, diffuse_lambert_wrap, specular_disabled;") + """
uniform sampler2D t : repeat_enable, filter_linear_mipmap; uniform sampler2D dp : hint_depth_texture, repeat_disable, filter_nearest; varying vec4 c; varying vec2 q; varying flat vec4 k; varying flat float sz; varying flat vec3 up; varying flat vec3 rt;
void vertex() { c = COLOR; k = INSTANCE_CUSTOM; float s = MODEL_MATRIX[0][0]; sz = s; q = VERTEX.xy; vec2 v = q * s * %s; VERTEX = (INV_VIEW_MATRIX[0].xyz * v.x + INV_VIEW_MATRIX[1].xyz * v.y) / max(s, 1e-4); up = VIEW_MATRIX[1].xyz; NORMAL = vec3(0.0, 1.0, 0.0); }
void fragment() { float d = length(q); if (d > 1.0) discard; vec2 r = mat2(vec2(k.x, k.y), vec2(-k.y, k.x)) * q; vec2 o = vec2(fract(k.w * 7.31), fract(k.w * 3.17)); float age = clamp(k.z, 0.0, 1.0); vec4 n = texture(t, r * mix(.30, .22, age) + o - vec2(0.0, age * .06)); vec4 n2 = texture(t, r * .74 + o.yx + age * .05); float lump = n.b * .7 + n2.b * .3;
""" % ("1.0" if hot else "1.22") + ("""	float big = smoothstep(.16, .5, sz); float a = pow(max(0.0, 1.0 - d), 1.6); float tear = smoothstep(age * .75 - .12, age * .75 + .2, lump * (1.25 - d * .7)); float body = a * mix(1.0, tear * 1.7, big); vec3 hotc = mix(c.rgb, c.rgb * vec3(1.0, .62, .32), clamp(age * 1.3 + d * .5 - .15, 0.0, 1.0) * big); ALBEDO = hotc * body * c.a * 1.2 * smoothstep(.2, 1.6, -VERTEX.z); }""" if hot else """	float big = smoothstep(.12, .45, sz); float rr = d * 1.12 - (lump - .5) * mix(.2, mix(.6, .85, age), big); float m = smoothstep(1.0, .62, rr); float er = smoothstep(.35, 1.0, age); m *= mix(1.0, smoothstep(er * .8 - .2, er * .8 + .14, lump), big); if (m < .004) discard;
	vec2 sl = (n.rg - .5) * 1.5 + (n2.rg - .5) * .7; sl = sl * mat2(vec2(k.x, k.y), vec2(-k.y, k.x)); float zz = sqrt(max(0.0, 1.0 - min(rr * rr, 1.0))); vec3 N = normalize(vec3(q - sl * big * 1.25, zz * .75 + .22)); NORMAL = normalize(N + up * .25); float shade = mix(.62, 1.12, clamp(.5 + dot(N, up) * .42 + (lump - .5) * .7, 0.0, 1.0)); ALBEDO = c.rgb * mix(1.0, shade, big); BACKLIGHT = c.rgb * .22 * (1.0 - zz * .6);
	vec4 v = INV_PROJECTION_MATRIX * vec4(SCREEN_UV * 2.0 - 1.0, ZZ, 1.0); float dd = VERTEX.z - v.z / v.w; ALPHA = clamp(m * c.a * mix(1.0, 1.25, big), 0.0, 1.0) * clamp(dd * 1.4 + .1 + zz * .2, 0.0, 1.0) * smoothstep(.8, 7.5, -VERTEX.z); }""".replace("ZZ", z)))
	m.set_shader_parameter("t", lumps()); m.render_priority = 3; return m

## leaves of the scanned trees, as many small cards that carry the light of the whole crown
static func crown(n: String) -> ArrayMesh: return Mats.grown(load("res://art/gen/%s.res" % n))
static func palm(i: int) -> ArrayMesh: return Mats.grown(load("res://art/gen/palm%d.res" % i))
static func tuft(i: int) -> ArrayMesh: return Mats.grown(load("res://art/gen/tuft%d.res" % i))
## these three are grown once, by tools/gen.gd, and kept
static func grow_crown(n: String) -> ArrayMesh:
	var d: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://art/tree/%s.json" % n)); var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var mid := Vector3(d.mid[0], d.mid[1], d.mid[2]); var b := 0
	for a: Array in d.quads:
		for e: Array in [[-1, -1], [1, -1], [1, 1], [-1, 1]]:
			var q: Vector3 = Vector3(a[0], a[1], a[2]) + Vector3(a[3], a[4], a[5]) * e[0] + Vector3(a[6], a[7], a[8]) * e[1]; var r: Vector3 = Vector3((q.x - mid.x) / d.size[0], (q.y - mid.y) / d.size[1] + .28, (q.z - mid.z) / d.size[2]); var g := .5 + .5 * minf(1.0, r.length() * 1.5)
			st.set_color(Color(g, g, g)); st.set_normal(r.normalized()); st.set_uv(Vector2(a[9] + a[11] * (e[0] + 1) / 2.0, a[10] + a[12] * (1 - e[1]) / 2.0)); st.add_vertex(q)
		for i in [0, 2, 1, 0, 3, 2]: st.add_index(b + i)
		b += 4
	var m := st.commit(); m.surface_set_material(0, leaf(load("res://art/tree/%s.webp" % n), Color(.95, 1.0, .85))); return m

static func leaf(t: Texture2D, c := Color.WHITE, sway := .06) -> ShaderMaterial:
	var s := Shader.new(); s.code = Mats.old("""shader_type spatial; render_mode cull_disabled;
uniform sampler2D t : source_color, filter_linear_mipmap_anisotropic; uniform vec4 c : source_color; uniform float sway; uniform bool has_t;
void vertex() { vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; float k = max(0.0, VERTEX.y) * sway; VERTEX.x += (sin(TIME * 1.3 + w.x * .15 + w.z * .1) + .4 * sin(TIME * 3.7 + w.z)) * k * .35; VERTEX.z += cos(TIME * 1.1 + w.z * .2) * k * .25; }
void fragment() { vec4 q = has_t ? texture(t, UV) : vec4(1.0); if (q.a < .4) discard; ALBEDO = q.rgb * c.rgb * COLOR.rgb; ROUGHNESS = .62; SPECULAR = .35; BACKLIGHT = ALBEDO * vec3(.3, .36, .1); if (!FRONT_FACING) NORMAL = -NORMAL; }""")
	var m := ShaderMaterial.new(); m.shader = s; m.set_shader_parameter("t", t); m.set_shader_parameter("c", c); m.set_shader_parameter("sway", sway); m.set_shader_parameter("has_t", t != null); return m

## a coconut palm with real leaflets
static func grow_palm(seed_: int) -> ArrayMesh:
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

static func grow_tuft(seed_: int) -> ArrayMesh:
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

static func dot() -> Texture2D:
	if not _t.has("dot"):
		var g := GradientTexture2D.new(); var r := Gradient.new(); r.set_color(0, Color.WHITE); r.add_point(.25, Color(1, 1, 1, .75)); r.set_color(2, Color(1, 1, 1, 0)); g.gradient = r; g.fill = GradientTexture2D.FILL_RADIAL; g.fill_from = Vector2(.5, .5); g.fill_to = Vector2(1, .5); g.width = 64; g.height = 64; _t.dot = g
	return _t.dot
