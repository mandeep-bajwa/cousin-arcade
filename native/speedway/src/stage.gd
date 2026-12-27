class_name Stage extends Node3D
## Builds everything you look at from the shape of the level.
var w: World; var env: Environment; var sun: DirectionalLight3D
const LAND_CODE := """shader_type spatial;
uniform sampler2D ac : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D an : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bc : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bn : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cc : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cn : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec3 tint_a : source_color = vec3(1.0); uniform vec3 tint_b : source_color = vec3(1.0);
varying vec3 wp; varying vec3 wn;
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = NORMAL; }
// the same picture twice, turned and scaled, so that no pattern shows
vec3 two(sampler2D t, vec2 p, float k) { return mix(texture(t, p).rgb, texture(t, vec2(p.y, -p.x) * .43 + .37).rgb, k); }
void fragment() {
	float big = ns(wp.xz * .035), k = smoothstep(.35, .65, ns(wp.xz * .11 + 7.0)); vec2 pa = wp.xz / 4.2, pb = wp.xz / 5.5;
	vec3 A = two(ac, pa, k) * tint_a, B = two(bc, pb, k) * tint_b, nA = two(an, pa, k * .6), nB = two(bn, pb, k * .6);
	vec3 bw = pow(abs(wn), vec3(5.0)); bw /= bw.x + bw.y + bw.z; vec3 q = wp / 8.5; vec3 C = texture(cc, q.zy).rgb * bw.x + texture(cc, q.xz).rgb * bw.y + texture(cc, q.xy).rgb * bw.z; vec3 nC = texture(cn, q.zy).rgb * bw.x + texture(cn, q.xz).rgb * bw.y + texture(cn, q.xy).rgb * bw.z;
	float gb = clamp(COLOR.g + (big - .5) * .7 + (nB.b - nA.b) * .35, 0.0, 1.0); gb = smoothstep(.38, .62, gb); float gc = smoothstep(.32, .5, (1.0 - wn.y) * 1.25 + (nC.b - .5) * .2);
	vec3 col = mix(mix(A, B, gb), C, gc), n = mix(mix(nA, nB, gb), nC, gc); col *= .82 + big * .36;
	float wet = smoothstep(.75, -.15, wp.y + (big - .5) * .8); col *= mix(1.0, .5, wet);
	ALBEDO = col; ROUGHNESS = mix(clamp(n.b, .3, 1.0), .18, wet * .85); SPECULAR = .4; vec2 d = n.rg * 2.0 - 1.0; vec3 nw = normalize(wn + vec3(d.x, 0.0, -d.y) * mix(1.0, .8, gc) * (1.0 - wet * .6)); NORMAL = normalize((VIEW_MATRIX * vec4(nw, 0.0)).xyz);
}"""
const ROAD_CODE := """shader_type spatial;
uniform sampler2D rc : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D rn : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D sc : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D sn : filter_linear_mipmap_anisotropic, repeat_enable; uniform float hw; uniform vec3 tint : source_color;
varying vec3 wp; varying vec3 wn; varying vec3 wt;
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
void vertex() { wp = VERTEX; wn = NORMAL; wt = TANGENT; }
void fragment() {
	float lat = UV.x, s = UV.y; vec2 p = wp.xz / 4.0; vec3 R = mix(texture(rc, p).rgb, texture(rc, p.yx * .37).rgb, .35), rN = texture(rn, p).rgb, S = texture(sc, wp.xz / 4.2).rgb * tint, sN = texture(sn, wp.xz / 4.2).rgb;
	float big = ns(wp.xz * .13), fine = ns(wp.xz * .9), e = abs(lat);
	float groove = exp(-pow((e - 2.1 - sin(s * .012) * .8) * .85, 2.0)); R *= mix(1.0, .62, groove * (.55 + .45 * big)); R *= .85 + big * .35;
	float line = smoothstep(.09, .06, abs(e - hw + .55)) + smoothstep(.09, .06, e) * step(fract(s / 9.0), .45); float worn = smoothstep(.2, .55, fine * .6 + big * .5); R = mix(R, vec3(.78, .76, .7) * (.7 + rN.b * .4), clamp(line, 0.0, 1.0) * worn * .85);
	// kerb
	float drift = smoothstep(hw - 2.6, hw + .3, e + (big - .5) * 5.0 + (fine - .5) * 1.6 + (sN.b - .5)); drift = max(drift, smoothstep(.74, .9, ns(wp.xz * .06 + 3.0) + (fine - .5) * .25) * .8);
	ALBEDO = mix(R, S, drift); vec3 n = mix(rN, sN, drift); ROUGHNESS = mix(clamp(n.b * .95, .3, 1.0) - groove * .18 * (1.0 - drift), 1.0, 0.0); SPECULAR = .45; vec2 d = n.rg * 2.0 - 1.0; vec3 nw = normalize(wn + vec3(d.x, 0.0, -d.y) * .9); NORMAL = normalize((VIEW_MATRIX * vec4(nw, 0.0)).xyz);
}"""
const SEA_CODE := """shader_type spatial; render_mode cull_disabled, specular_schlick_ggx;
uniform sampler2D depth_t : hint_depth_texture, repeat_disable, filter_nearest; uniform sampler2D scr : hint_screen_texture, repeat_disable, filter_linear_mipmap; uniform sampler2D nz : repeat_enable, filter_linear_mipmap_anisotropic;
varying vec3 wp;
vec3 wave(vec2 p, vec2 d, float l, float a, float t) { float k = 6.2832 / l, f = k * (dot(d, p) - sqrt(9.8 / k) * t); return vec3(d.x * cos(f) * a, sin(f) * a, d.y * cos(f) * a); }
void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; float far = smoothstep(500.0, 120.0, length(wp.xz)); vec3 o = wave(wp.xz, normalize(vec2(.3, -1.0)), 19.0, .16, TIME) + wave(wp.xz, normalize(vec2(-.5, -.9)), 11.0, .09, TIME) + wave(wp.xz, normalize(vec2(.9, -.4)), 6.0, .04, TIME); VERTEX += o * far; wp += o * far; }
void fragment() {
	vec2 a = wp.xz * .06 + TIME * vec2(.012, .02), b = wp.xz * .17 - TIME * vec2(.03, .014), c2 = wp.xz * .55 + TIME * vec2(.05, -.04); vec3 n = texture(nz, a).xyz + texture(nz, b).xyz + texture(nz, c2).xyz - 1.5; float dist = length(wp - CAMERA_POSITION_WORLD); vec3 nw = normalize(vec3(n.x * .55, 1.0, n.y * .55) * vec3(1.0 / (1.0 + dist * .01), 1.0, 1.0 / (1.0 + dist * .01)));
	NORMAL = normalize((VIEW_MATRIX * vec4(nw, 0.0)).xyz); float zb = texture(depth_t, SCREEN_UV).r; vec4 v = INV_PROJECTION_MATRIX * vec4(SCREEN_UV * 2.0 - 1.0, zb, 1.0); float deep = max(0.0, VERTEX.z - v.z / v.w);
	vec2 off = nw.xz * .05 * clamp(deep, 0.0, 1.0); vec3 under = texture(scr, SCREEN_UV + off).rgb; vec3 trans = exp(-deep * vec3(.62, .14, .11)); vec3 body = mix(vec3(.012, .16, .19), vec3(.004, .045, .085), clamp(deep * .1, 0.0, 1.0));
	float foam = smoothstep(.55, .0, deep) * smoothstep(.35, .6, texture(nz, wp.xz * .22 + TIME * .03).z + sin(deep * 9.0 - TIME * 1.6) * .2); float f = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 5.0);
	ALBEDO = mix(vec3(0.0), vec3(.9), foam); EMISSION = mix(under * trans + body * (1.0 - trans.g) * 1.2, vec3(0.0), max(foam, f * .85)); ROUGHNESS = mix(.05 + min(.18, dist * .0006), .9, foam); SPECULAR = .5; METALLIC = 0.0;
}"""

func build(world: World) -> void:
	w = world; _land(); _road(); _sea(); _sky(); _grow()

func _shader(code: String, o: Dictionary) -> ShaderMaterial:
	var s := Shader.new(); s.code = code; var m := ShaderMaterial.new(); m.shader = s
	for k in o: m.set_shader_parameter(k, o[k])
	return m

func _land() -> void:
	var S := 1.5; var N := 432; var O := -N * S / 2.0; var hs := PackedFloat32Array(); hs.resize((N + 1) * (N + 1)); var gs := PackedFloat32Array(); gs.resize(hs.size())
	var rows := func(j: int) -> void:
		var q := World.new_like(w)
		for i in N + 1:
			var x := O + i * S; var z := O + j * S; var h := q.probe(x, z); var a := absf(q.p_lat)
			if a < q.hw + .3: h = q.H[q.p_i] - .35
			hs[j * (N + 1) + i] = h; gs[j * (N + 1) + i] = smoothstep(2.0, 5.5, h + World.noise(x * .04, z * .04, 5) * 3.0) * smoothstep(q.hw + 1.0, q.hw + 7.0, a)
	for j in N + 1: rows.call(j)
	var mat := _shader(LAND_CODE, { ac = Look.tex("sand_c"), an = Look.tex("sand_n"), bc = Look.tex("grassrock_c"), bn = Look.tex("grassrock_n"), cc = Look.tex("cliff_c"), cn = Look.tex("cliff_n"), tint_a = Color(.98, .95, .88), tint_b = Color(.72, .95, .5) }); var C := 48
	for cj in N / C:
		for ci in N / C:
			var V := PackedVector3Array(); var NN := PackedVector3Array(); var CC := PackedColorArray(); var I := PackedInt32Array()
			for j in C + 1:
				for i in C + 1:
					var a := ci * C + i; var b := cj * C + j; var k := b * (N + 1) + a; V.append(Vector3(O + a * S, hs[k], O + b * S)); var l := hs[k - 1 if a > 0 else k]; var r := hs[k + 1 if a < N else k]; var u := hs[k - N - 1 if b > 0 else k]; var d := hs[k + N + 1 if b < N else k]; NN.append(Vector3(l - r, 2.0 * S, u - d).normalized()); CC.append(Color(0, gs[k], 0))
			for j in C:
				for i in C: var a := j * (C + 1) + i; I.append_array([a, a + 1, a + C + 1, a + 1, a + C + 2, a + C + 1])
			var A := []; A.resize(Mesh.ARRAY_MAX); A[Mesh.ARRAY_VERTEX] = V; A[Mesh.ARRAY_NORMAL] = NN; A[Mesh.ARRAY_COLOR] = CC; A[Mesh.ARRAY_INDEX] = I; var m := ArrayMesh.new(); m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A); var q := MeshInstance3D.new(); q.mesh = m; q.material_override = mat; add_child(q)

func _road() -> void:
	var V := PackedVector3Array(); var N := PackedVector3Array(); var U := PackedVector2Array(); var I := PackedInt32Array(); var K := 25; var steps := int(w.length); var half := w.hw + 1.6
	for i in steps + 1:
		var s := i * w.length / steps; var a := w.at(s)
		for k in K:
			var lat := (k / (K - 1.0) * 2.0 - 1.0) * half; var e := smoothstep(w.hw, half, absf(lat)); V.append(Vector3(a.x - a.tz * lat, a.y + w.ramp_at(fposmod(s, w.length), lat) + .03 - e * .5, a.z + a.tx * lat)); U.append(Vector2(lat, s)); N.append(Vector3.UP)
	for i in steps:
		for k in K - 1: var a := i * K + k; I.append_array([a, a + K, a + 1, a + 1, a + K, a + K + 1])
	for i in range(0, V.size()):
		var c := i % K; var r := i / K; var l := V[i - 1 if c > 0 else i]; var ri := V[i + 1 if c < K - 1 else i]; var b := V[i - K if r > 0 else i]; var f := V[i + K if r < steps else i]; var n := (f - b).cross(ri - l).normalized(); N[i] = n if n.y > 0.0 else -n
	var A := []; A.resize(Mesh.ARRAY_MAX); A[Mesh.ARRAY_VERTEX] = V; A[Mesh.ARRAY_NORMAL] = N; A[Mesh.ARRAY_TEX_UV] = U; A[Mesh.ARRAY_INDEX] = I; var m := ArrayMesh.new(); m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A); var q := MeshInstance3D.new(); q.mesh = m
	var mat := _shader(ROAD_CODE.replace("render_mode", "render_mode"), { rc = Look.tex("asphalt_c"), rn = Look.tex("asphalt_n"), sc = Look.tex("sand_c"), sn = Look.tex("sand_n"), hw = w.hw, tint = Color(.98, .95, .88) }); q.material_override = mat; q.name = "road"; add_child(q)

func _sea() -> void:
	var p := PlaneMesh.new(); p.size = Vector2(700, 420); p.subdivide_width = 280; p.subdivide_depth = 170; var q := MeshInstance3D.new(); q.mesh = p; q.position = Vector3(0, w.T.sea, 300); var f := FastNoiseLite.new(); f.frequency = .012; f.fractal_octaves = 4; var t := NoiseTexture2D.new(); t.width = 512; t.height = 512; t.seamless = true; t.as_normal_map = true; t.bump_strength = 7.0; t.noise = f; var m := _shader(SEA_CODE, { nz = t }); q.material_override = m; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(q)
	var far := q.duplicate() as MeshInstance3D; var fp := PlaneMesh.new(); fp.size = Vector2(16000, 16000); far.mesh = fp; far.position = Vector3(0, w.T.sea - .3, 0); add_child(far)

func _sky() -> void:
	var u := .5947; var el := deg_to_rad(48.0); var d := Vector3(sin(TAU * u) * cos(el), sin(el), -cos(TAU * u) * cos(el)); var rot := 1.15; d = d.rotated(Vector3.UP, rot)
	var s := DirectionalLight3D.new(); s.light_color = Color(1.0, .93, .82); s.light_energy = 3.1; s.light_angular_distance = .6; s.shadow_enabled = true; s.directional_shadow_max_distance = 170.0; s.directional_shadow_split_1 = .06; s.directional_shadow_split_2 = .18; s.directional_shadow_split_3 = .45; s.directional_shadow_blend_splits = true; s.shadow_bias = .04; s.shadow_normal_bias = 1.2; add_child(s); s.look_at_from_position(d * 100.0, Vector3.ZERO)
	var e := Environment.new(); var sk := Sky.new(); var pm := PanoramaSkyMaterial.new(); pm.panorama = load("res://art/sky/beach.hdr"); pm.energy_multiplier = 1.15; sk.sky_material = pm; e.background_mode = Environment.BG_SKY; e.sky = sk; e.sky_rotation = Vector3(0, rot, 0); e.ambient_light_source = Environment.AMBIENT_SOURCE_SKY; e.reflected_light_source = Environment.REFLECTION_SOURCE_SKY; e.ambient_light_sky_contribution = 1.0
	e.tonemap_mode = Environment.TONE_MAPPER_AGX; e.tonemap_exposure = 1.0; e.ssao_enabled = true; e.ssao_radius = 1.6; e.ssao_intensity = 2.2; e.ssil_enabled = true; e.ssil_intensity = .7; e.glow_enabled = true; e.glow_intensity = .5; e.glow_bloom = .04; e.glow_hdr_threshold = 1.3
	e.sdfgi_enabled = not OS.has_feature("web") and not "--no-gi" in OS.get_cmdline_user_args(); e.sdfgi_cascades = 4; e.sdfgi_min_cell_size = .4; e.sdfgi_use_occlusion = true; e.fog_enabled = true; e.fog_light_color = Color(.68, .79, .9); e.fog_density = .0007; e.fog_aerial_perspective = .55; e.fog_sky_affect = 0.0; e.fog_sun_scatter = .15
	e.adjustment_enabled = true; e.adjustment_saturation = 1.3; e.adjustment_contrast = 1.16; var n := WorldEnvironment.new(); n.environment = e; env = e; sun = s; add_child(n)

func _many(mesh: Mesh, L: Array, far := 0.0, shadow := true) -> void:
	var B := {}
	for t: Transform3D in L:
		var k := Vector2i(floori(t.origin.x / 60.0), floori(t.origin.z / 60.0)); if not B.has(k): B[k] = []
		B[k].append(t)
	for k in B:
		var m := MultiMesh.new(); m.transform_format = MultiMesh.TRANSFORM_3D; m.mesh = mesh; m.instance_count = B[k].size(); var c := Vector3((k.x + .5) * 60.0, 0, (k.y + .5) * 60.0)
		for i in B[k].size(): var t: Transform3D = B[k][i]; t.origin -= c; m.set_instance_transform(i, t)
		var q := MultiMeshInstance3D.new(); q.multimesh = m; q.position = c; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadow else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		if far > 0.0: q.visibility_range_end = far; q.visibility_range_end_margin = far * .15; q.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF
		add_child(q)

static func meshes(path: String) -> Array:
	var r := []; var s: Node = (load(path) as PackedScene).instantiate()
	for q: MeshInstance3D in s.find_children("*", "MeshInstance3D", true, false):
		var t := q.transform; var p := q.get_parent()
		while p is Node3D: t = (p as Node3D).transform * t; p = p.get_parent()
		r.append([q.mesh, t])
	s.free(); return r

func _place(path: String, L: Array, far := 0.0, shadow := true, pick := -1) -> void:
	var M := meshes(path)
	for i in M.size():
		if pick >= 0 and i % M.size() != pick: continue
		var l := []; for t: Transform3D in L: l.append(t * M[i][1])
		_many(M[i][0], l, far, shadow)

func _grow() -> void:
	var R := RandomNumberGenerator.new(); R.seed = 11
	var spot := func(n: int, lo: float, hi: float, from: float, to: float, steep: float, s0: float, s1: float, sink := .1, lean := .0) -> Array:
		var L := []; var tries := 0
		while L.size() < n and tries < n * 14:
			tries += 1; var a := w.at(R.randf() * w.length, 0.0); var lat := (R.randf_range(from, to)) * (1.0 if R.randf() < .5 else -1.0); var x: float = a.x - a.tz * lat; var z: float = a.z + a.tx * lat; var h := w.probe(x, z)
			if h < lo or h > hi or absf(w.p_lat) < from: continue
			var g := Vector2(w.probe(x + 1.5, z) - h, w.probe(x, z + 1.5) - h).length() / 1.5
			if g > steep: continue
			var sc := R.randf_range(s0, s1); var b := Basis(Vector3.UP, R.randf() * TAU).scaled(Vector3.ONE * sc)
			if lean > 0.0: b = Basis(Vector3.RIGHT, R.randf_range(-lean, lean)) * b
			L.append(Transform3D(b, Vector3(x, h - sink * sc, z)))
		return L
	for i in 4: _many(Look.palm(i + 3), spot.call(46, .7, 9.0, 11.5, 60.0, .5, .85, 1.25, .1))
	for n in ["island1", "island2", "island3"]:
		var L: Array = spot.call(42, 5.0, 40.0, 15.0, 75.0, .7, .9, 1.5, .1); _place("res://art/tree/%s.glb" % n, L, 260.0); _many(Look.crown(n), L)
	for n in ["shrub2", "shrub3"]: _place("res://art/mod/%s.glb" % n, spot.call(110, 2.0, 40.0, 10.5, 40.0, .8, .9, 2.0, .02), 110.0)
	for i in 3: _many(Look.tuft(i), spot.call(7500, 2.3, 40.0, 9.6, 24.0, .9, 1.0, 2.1, .0), 85.0, false)
	for n in ["boulder2", "boulder3", "boulder4", "boulder5", "boulder6"]: _place("res://art/mod/%s.glb" % n, spot.call(34, -2.0, 40.0, 11.0, 62.0, 1.5, .7, 2.6, .25))
	_place("res://art/mod/coast.glb", spot.call(10, -3.0, 1.0, 24.0, 80.0, 2.0, .8, 1.6, .3)); _place("res://art/mod/log.glb", spot.call(16, .4, 4.0, 10.5, 25.0, .5, .8, 1.4, .05))
	var rk := meshes("res://art/mod/boulder2.glb"); var bb: AABB = rk[0][1] * rk[0][0].get_aabb(); var ro := []
	for r in w.rocks: var k: float = r.r * 2.2 / maxf(bb.size.x, bb.size.z); ro.append(Transform3D(Basis(Vector3.UP, r.x).scaled(Vector3(k, k * 1.25, k)), Vector3(r.x, w.probe(r.x, r.z) - .2, r.z)))
	_place("res://art/mod/boulder2.glb", ro); _place("res://art/mod/ship.glb", [Transform3D(Basis(Vector3.UP, .9), Vector3(70, w.T.sea - .8, 215))])
	for i in 9: var a := w.at(w.length * (.05 + i * .11), -11.0 if i % 2 else 11.0); _place("res://art/mod/%s.glb" % ["barrel", "crate", "barrier"][i % 3], [Transform3D(Basis(Vector3.UP, a.yaw + (0.0 if i % 3 != 2 else PI / 2)), Vector3(a.x, w.probe(a.x, a.z), a.z))])
