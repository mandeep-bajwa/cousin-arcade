class_name Ground extends Node3D
## The place around the game: sky, light, sea, land, plants.
var env := Environment.new(); var sun := DirectionalLight3D.new(); var lamp := SpotLight3D.new(); var gfx: Gfx; var sky := ShaderMaterial.new(); var things: Array = []; var far_: Array = []; var grass: Array = []; var seas: Array = []; var A := {}; var host: Host; var nz: NoiseTexture2D; var rain: Rain
static var pieces := {}; static var _t := {}
func start(h: Host, g: Gfx) -> void:
	host = h; gfx = g; Mats.gl = g.gl; var s := Shader.new(); s.code = SKY; sky.shader = s; var k := Sky.new(); k.sky_material = sky; k.radiance_size = Sky.RADIANCE_SIZE_256; k.process_mode = Sky.PROCESS_MODE_QUALITY; env.background_mode = Environment.BG_SKY; env.sky = k; env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY; env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY; env.tonemap_mode = Environment.TONE_MAPPER_AGX; env.tonemap_exposure = 1.0; env.ssao_radius = 1.4; env.ssao_intensity = 2.4; env.ssil_intensity = .7; env.glow_intensity = .7; env.glow_bloom = .03; env.glow_hdr_threshold = 1.3; env.adjustment_enabled = true; env.adjustment_saturation = 1.25; env.adjustment_contrast = 1.1; env.sdfgi_cascades = 4; env.sdfgi_min_cell_size = .4; env.sdfgi_use_occlusion = true; env.sdfgi_read_sky_light = true; env.sdfgi_energy = 1.0
	env.fog_enabled = true; env.fog_mode = Environment.FOG_MODE_DEPTH; env.fog_depth_curve = 1.0; env.fog_sky_affect = 0.0; env.fog_aerial_perspective = 0.0; env.fog_sun_scatter = .1; var w := WorldEnvironment.new(); w.environment = env; add_child(w)
	sun.shadow_enabled = true; sun.directional_shadow_blend_splits = true; sun.shadow_bias = .04; sun.shadow_normal_bias = 1.1; sun.light_angular_distance = .6; sun.light_specular = .45; add_child(sun); lamp.spot_range = 90; lamp.spot_angle = 30; lamp.spot_angle_attenuation = .7; lamp.light_color = Color("#ffe9b8"); lamp.light_energy = 0; lamp.shadow_enabled = false; add_child(lamp)
	var f := FastNoiseLite.new(); f.frequency = .012; f.fractal_octaves = 4; nz = NoiseTexture2D.new(); nz.width = 512; nz.height = 512; nz.seamless = true; nz.as_normal_map = true; nz.bump_strength = 7.0; nz.noise = f; gfx.changed.connect(detail)
func clear() -> void:
	for n: Node in things: n.queue_free()
	if rain: rain.queue_free(); rain = null
	things.clear(); far_.clear(); grass.clear(); seas.clear()
func keep(n: Node) -> void: things.append(n); add_child(n)
static func lin(h: String) -> Vector3: var c := Color(h).srgb_to_linear(); return Vector3(c.r, c.g, c.b)
const PIC := { beach = .5947, clouds = .5996, sunset = .605, dusk = .605 }
func air(o: Dictionary) -> void:
	A = o; var S := Vector3(o.sun[0], o.sun[1], o.sun[2]).normalized(); sun.look_at_from_position(S * 100.0, Vector3.ZERO); var ph: bool = PIC.has(o.pic); for k: Array in [["hz", lin(o.sky)], ["zen", lin(o.zen)], ["sun_c", lin(o.sunC)], ["sun_d", S], ["hill_c", lin(o.hillC)], ["cloud", o.clouds], ["hills", o.hills], ["stars", o.stars], ["city", o.city], ["photo", ph], ["gain", { beach = 1.5, clouds = 1.6, sunset = 1.5, dusk = 1.5 }.get(o.pic, 1.0)]]: sky.set_shader_parameter(k[0], k[1])
	if ph: sky.set_shader_parameter("pic", load("res://art/sky/%s.jpg" % o.pic)); sky.set_shader_parameter("hdr", load("res://art/sky/%s_l.hdr" % o.pic)); sky.set_shader_parameter("off", PIC[o.pic] - (atan2(S.z, S.x) / TAU + .5))
	env.fog_light_color = Color(o.sky); env.fog_depth_begin = o.near; env.fog_depth_end = o.far * 1.15; env.set_meta("no_gi", o.stars > 0); env.tonemap_exposure = { beach = .84, clouds = .8, sunset = .85, dusk = .62 }.get(o.pic, 1.0 if o.stars == 0 else 1.25); env.ambient_light_color = Color("#6a55c8"); env.ambient_light_sky_contribution = .35 if o.stars > 0 else 1.0; detail()
	if rain: rain.queue_free(); rain = null
	if o.stars > 0 and o.city > 0: rain = Rain.new(); add_child(rain); rain.start(gfx, 0, .7, Vector3(46, 26, 46), Vector3(3, 0, 1.2), Color(.8, .75, 1.0))
	elif o.sky == "#d4ecf6": rain = Rain.new(); add_child(rain); rain.start(gfx, 1, .8, Vector3(46, 26, 46), Vector3(1.5, 0, .8), Color(1, 1, 1))
func frame(f: Array) -> void:
	var c := Color.hex((int(f[14]) << 8) | 255); var night: bool = A.get("stars", 0) > 0; sun.light_color = c.lerp(Color(A.get("sunC", "#ffffff")), .35); sun.light_energy = f[13] * (2.7 if not night else 1.9) * (.8 if gfx.gl else 1.0); env.ambient_light_energy = f[15] * (.85 if not night else 1.7); lamp.light_energy = f[16] * 34.0; lamp.visible = f[16] > .01
	if lamp.visible: lamp.look_at_from_position(Vector3(f[17], f[18], f[19]), Vector3(f[20], f[21], f[22]) + Vector3(0, .001, 0))
## how far the settings let plants be seen
func detail() -> void:
	var f: float = gfx.v.far; var p: float = gfx.v.plants
	for a in far_: var q: GeometryInstance3D = a[0]; q.visibility_range_end = a[1] * f; q.visibility_range_end_margin = a[1] * f * .12; q.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF if not gfx.gl and gfx.level() > 1 else GeometryInstance3D.VISIBILITY_RANGE_FADE_DISABLED
	for q: MultiMeshInstance3D in grass: q.visible = p > .01; q.multimesh.visible_instance_count = int(q.multimesh.instance_count * p)

# ----- land -----
func mesh(d: Dictionary) -> void:
	var a := []; a.resize(Mesh.ARRAY_MAX); var P := host.vm.floats(d.n + "p"); var N := host.vm.floats(d.n + "n"); var n := P.size() / 3; var V := PackedVector3Array(); var W := PackedVector3Array(); V.resize(n); W.resize(n); for i in n: V[i] = Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); W[i] = Vector3(N[i * 3], N[i * 3 + 1], N[i * 3 + 2])
	a[Mesh.ARRAY_VERTEX] = V; a[Mesh.ARRAY_NORMAL] = W; var U := host.vm.floats(d.n + "u"); if U.size(): var u := PackedVector2Array(); u.resize(n); for i in n: u[i] = Vector2(U[i * 2], 1.0 - U[i * 2 + 1])
		a[Mesh.ARRAY_TEX_UV] = u
	var C := host.vm.floats(d.n + "c"); if C.size(): var c := PackedColorArray(); c.resize(n); for i in n: c[i] = Color(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]).srgb_to_linear()
		a[Mesh.ARRAY_COLOR] = c
	var I := host.vm.floats(d.n + "i"); var ix := PackedInt32Array(); var tot := I.size() if I.size() else n; ix.resize(tot); for i in range(0, tot, 3): for k in 3: ix[i + k] = int(I[i + [0, 2, 1][k]]) if I.size() else i + [0, 2, 1][k]
	var g: Array = d.g if d.g.size() else [[0, tot, 0]]; var m := ArrayMesh.new(); var by := {}
	for q: Array in g: var part := ix.slice(int(q[0]), int(q[0]) + int(q[1])); if by.has(int(q[2])): by[int(q[2])].append_array(part)
		else: by[int(q[2])] = part
	for k: int in by: a[Mesh.ARRAY_INDEX] = by[k]; m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a); m.surface_set_material(m.get_surface_count() - 1, surface(d.m[k]))
	var q := MeshInstance3D.new(); q.mesh = m; q.position = Vector3(d.at[0], d.at[1], d.at[2]); q.gi_mode = GeometryInstance3D.GI_MODE_STATIC; keep(q); host.js("meshTaken", [d.n])
func surface(m: Dictionary) -> Material:
	var f: Dictionary = m; if f.f == "laid": var lm := Mats.laid({ c = [1.0, 1.0, 1.0], map = m.map, ro = .95 }, { name = f.name, tile = f.tile, size = f.size, k = f.k, hue = .4 }); if A.get("stars", 0) > 0 and A.get("city", 0) > 0: lm.set_shader_parameter("wet", .8); lm.set_shader_parameter("rain", 1.0); lm.set_shader_parameter("dark", .8)
		return lm
	if f.f == "land":
		var o := { aC = Mats.tex(f.a[0] + "_c"), aN = Mats.tex(f.a[0] + "_n"), bC = Mats.tex(f.b[0] + "_c"), bN = Mats.tex(f.b[0] + "_n"), cC = Mats.tex(f.c[0] + "_c"), cN = Mats.tex(f.c[0] + "_n"), aM = Mats.avg(f.a[0]), bM = Mats.avg(f.b[0]), cM = Mats.avg(f.c[0]), us = Vector3(1.0 / f.a[1], 1.0 / f.b[1], 1.0 / f.c[1]), hue = f.hue, pure = f.pure if f.a[0] != "grass" else .66, bump = f.bump, col = Color(m.cl) }; if m.map: o.map = Mats.pic(m.map)
		var pick: String = f.pick.replace("(1.0 - smoothstep(-.1, .06,q.r-q.g))", "(1.-smoothstep(-.1,.06,q.r-q.g))")
		var code := LAND
		if gfx.gl: code = code.replace(" uniform sampler2D cN : filter_linear_mipmap_anisotropic, repeat_enable;", "").replace("away(cN, Px, 0.0, fr * .6)", "vec4(.5, .5, .85, 1.0)").replace("away(cN, Pz, 0.0, fr * .6)", "vec4(.5, .5, .85, 1.0)"); o.erase("cN")
		if not m.map: code = code.replace(" uniform sampler2D map : source_color, filter_linear_mipmap_anisotropic;", "")
		return Mats.mat("rland%s%s" % [m.map != "", pick], code.replace("PICK", glsl(pick)).replace("BASE", "texture(map, UV).rgb" if m.map else "COLOR.rgb").replace("TWO", "cull_disabled" if m.two else "cull_back"), o)
	var k := StandardMaterial3D.new(); k.albedo_color = Color(m.cl); k.vertex_color_use_as_albedo = m.vc; k.roughness = .9; return k
static func glsl(s: String) -> String: var r := RegEx.new(); r.compile("(?<![\\d.\\w])(\\d+)(?![\\d.])"); return r.sub(s, "$1.0", true)
const LAND := """shader_type spatial; render_mode TWO;
uniform sampler2D aC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D aN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D map : source_color, filter_linear_mipmap_anisotropic;
uniform vec3 aM; uniform vec3 bM; uniform vec3 cM; uniform vec3 us; uniform vec4 col : source_color;""" + Mats.COM + """
void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() {
	vec3 g = normalize(wn); if (!FRONT_FACING) g = -g; float dist = length(VERTEX), fr = smoothstep(50.0, 240.0, dist); vec3 dB = texture(det, wp.xz * .013).rgb, dC = texture(det, wp.xz * .071).rgb; float lo = dB.r, md = dC.r; float kk = smoothstep(.42, .58, dB.g); vec2 P = vec2(wp.x, -wp.z);
	vec3 base = BASE * col.rgb; vec3 q = pow(base, vec3(.4545)); vec3 tA = away(aC, P * us.x, kk, fr).rgb, tB = away(bC, P * us.y, kk, fr).rgb; vec4 mA = away(aN, P * us.x, 0.0, fr), mB = away(bN, P * us.y, 0.0, fr); float lA = dot(tA, vec3(.33)) / dot(aM, vec3(.33)), lB = dot(tB, vec3(.33)) / dot(bM, vec3(.33)); float pk = PICK; float wB = smoothstep(.3, .7, pk + (md - .5) * .5 + (lB - lA) * .12);
	vec3 ax = abs(g); vec2 cw = pow(vec2(ax.x, ax.z), vec2(4.0)); cw /= max(cw.x + cw.y, 1e-4); vec2 Px = vec2(wp.z, wp.y) * us.z, Pz = vec2(wp.x, wp.y) * us.z; vec3 tC = away(cC, Px, 0.0, fr * .6).rgb * cw.x + away(cC, Pz, 0.0, fr * .6).rgb * cw.y; vec4 mx = away(cN, Px, 0.0, fr * .6), mz = away(cN, Pz, 0.0, fr * .6); float wC = (1.0 - smoothstep(.6, .8, g.y + (md - .5) * .15));
	vec3 rA = mix(base * rel(tA, aM), tA, pure), rB = mix(base * rel(tB, bM), tB, pure), rC = mix(base * rel(tC, cM), tC, pure); ALBEDO = mix(mix(rA, rB, wB), rC, wC) * (1.0 + (lo - .5) * .3); ROUGHNESS = clamp(mix(mix(mA.b, mB.b, wB), mx.b * cw.x + mz.b * cw.y, wC), .4, 1.0); SPECULAR = .25;
	vec2 nf = (mix(mA.rg, mB.rg, wB) * 2.0 - 1.0) * bump; vec2 a1 = mx.rg * 2.0 - 1.0, a2 = mz.rg * 2.0 - 1.0; vec3 nn = normalize(g + mix(vec3(nf.x, 0.0, -nf.y), (vec3(0.0, a1.y, a1.x) * cw.x + vec3(a2.x, a2.y, 0.0) * cw.y) * 1.3, wC) * (1.0 - fr * .5)); NORMAL = normalize((VIEW_MATRIX * vec4(nn, 0.0)).xyz);
}"""

# ----- plants and rocks -----
## every piece of a model: [[mesh, material, where], ...], standing on the ground
static func model(n: String) -> Array:
	if pieces.has(n): return pieces[n]
	var tree := ResourceLoader.exists("res://art/tree/%s.glb" % n); var r := []; var s: Node = (load("res://art/%s/%s.glb" % ["tree" if tree else "mod", n]) as PackedScene).instantiate(); if tree: r.append([])
	for q: MeshInstance3D in s.find_children("*", "MeshInstance3D", true, false):
		var t := q.transform; var p := q.get_parent()
		while p is Node3D: t = (p as Node3D).transform * t; p = p.get_parent()
		if tree: r[0].append([q.mesh, t])
		else: r.append([[q.mesh, t]])
	s.free()
	if tree: r[0].append([Look.crown(n), Transform3D()])
	else:
		for L: Array in r: var b := AABB(); for e: Array in L: var k: AABB = e[1] * (e[0] as Mesh).get_aabb(); b = k if b.size == Vector3.ZERO else b.merge(k)
			for e: Array in L: e[1] = Transform3D(Basis(), -Vector3(b.get_center().x, b.position.y, b.get_center().z)) * e[1]
	pieces[n] = r; return r
func plants(n: String, piece: int, x: Array, o: Dictionary) -> void:
	n = { shrub4 = "shrub3", gazania = "dandelion" }.get(n, n)
	var L: Array; var is_grass := n == "bermuda"
	if is_grass: L = [[Look.tuft(piece % 3), Transform3D(Basis().scaled(Vector3.ONE * o.h * 2.1 / Look.tuft(piece % 3).get_aabb().size.y))]]
	else: var M := model(n); L = M[mini(piece, M.size() - 1)]
	var cell: float = maxf(48.0, o.cell * 1.4); var B := {}; for i in range(0, x.size(), 5): var k := Vector2i(floori(x[i] / cell), floori(x[i + 2] / cell)); if B.has(k): B[k].append(i)
		else: B[k] = [i]
	var small: bool = not o.shadow
	for e: Array in L:
		var crown_: bool = e[0].surface_get_material(0) is ShaderMaterial; var T: Array = o.leaf if crown_ and not is_grass else [] if is_grass else o.tint; var mt: Material = tint(e[0]) if T.size() and not crown_ else null
		for k: Vector2i in B:
			var ids: Array = B[k]; var m := MultiMesh.new(); m.transform_format = MultiMesh.TRANSFORM_3D; m.use_colors = T.size() > 0; m.mesh = e[0]; m.instance_count = ids.size(); var i0: int = ids[0]; var c := Vector3(x[i0], x[i0 + 1], x[i0 + 2]); var big := 0.0
			for j in ids.size(): var i: int = ids[j]; big = maxf(big, x[i + 4]); m.set_instance_transform(j, Transform3D(Basis(Vector3.UP, x[i + 3]).scaled(Vector3.ONE * x[i + 4]), Vector3(x[i], x[i + 1], x[i + 2]) - c) * e[1]); if T.size(): m.set_instance_color(j, Color(T[(i / 5) % T.size()]).srgb_to_linear())
			var q := MultiMeshInstance3D.new(); q.multimesh = m; q.position = c; if mt: q.material_override = mt
			q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if o.shadow else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; keep(q); var hi: float = big * o.h; if hi < 3.0 and hi > 0: far_.append([q, 60.0 + cell + hi * 90.0])
			if small: grass.append(q)
static func tint(m: Mesh) -> Material:
	var b := m.surface_get_material(0); if not b is BaseMaterial3D or m.get_surface_count() > 1: return null
	if not _t.has(b): var q := b.duplicate() as BaseMaterial3D; q.vertex_color_use_as_albedo = true; q.vertex_color_is_srgb = false; _t[b] = q
	return _t[b]

# ----- sea -----
func water(y: float, deep: String, size: float) -> void:
	var m := ShaderMaterial.new(); m.shader = Mats.shader("sea%s" % gfx.gl, SEA.replace("ZFIX", "zb * 2.0 - 1.0" if gfx.gl else "zb")); m.set_shader_parameter("nz", nz); var c := lin(deep); m.set_shader_parameter("deep_c", c); var sea := Node3D.new(); sea.position.y = y; keep(sea); seas.append(sea); if size > 9000.0: sea.set_meta("follow", 1)
	for a: Array in [[700.0, 230, 0.0], [size * 2.0, 1, -.3]]: var p := PlaneMesh.new(); p.size = Vector2(a[0], a[0]); p.subdivide_width = a[1]; p.subdivide_depth = a[1]; var q := MeshInstance3D.new(); q.mesh = p; q.position.y = a[2]; q.material_override = m; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; sea.add_child(q)
func follow(p: Vector3) -> void: for s: Node3D in seas: s.position.x = snappedf(p.x, 3.0434783); s.position.z = snappedf(p.z, 3.0434783)
const SEA := """shader_type spatial; render_mode cull_disabled, specular_schlick_ggx;
uniform sampler2D depth_t : hint_depth_texture, repeat_disable, filter_nearest; uniform sampler2D scr : hint_screen_texture, repeat_disable, filter_linear_mipmap; uniform sampler2D nz : repeat_enable, filter_linear_mipmap_anisotropic; uniform vec3 deep_c; varying vec3 wp; varying float hi;
vec3 wave(vec2 p, vec2 d, float l, float a, float t) { float k = 6.2832 / l, f = k * (dot(d, p) - sqrt(9.8 / k) * t); return vec3(d.x * cos(f) * a, sin(f) * a, d.y * cos(f) * a); }
void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; float far = (1.0 - smoothstep(120.0, 340.0, length(VERTEX.xz))); vec3 o = wave(wp.xz, normalize(vec2(.3, -1.0)), 23.0, .28, TIME) + wave(wp.xz, normalize(vec2(-.5, -.9)), 13.0, .14, TIME) + wave(wp.xz, normalize(vec2(.9, -.4)), 9.0, .06, TIME); VERTEX += o * far; wp += o * far; hi = o.y * far * 2.1; }
void fragment() {
	vec2 a = wp.xz * .045 + TIME * vec2(.012, .02), b = wp.xz * .13 - TIME * vec2(.03, .014), c2 = wp.xz * .4 + TIME * vec2(.05, -.04); vec3 n = texture(nz, a).xyz + texture(nz, b).xyz + texture(nz, c2).xyz - 1.5; float dist = length(wp - CAMERA_POSITION_WORLD); float cal = 1.0 / (1.0 + dist * .008); vec3 nw = normalize(vec3(n.x * .6 * cal, 1.0, n.y * .6 * cal));
	NORMAL = normalize((VIEW_MATRIX * vec4(nw, 0.0)).xyz); float zb = texture(depth_t, SCREEN_UV).r; vec4 v = INV_PROJECTION_MATRIX * vec4(SCREEN_UV * 2.0 - 1.0, ZFIX, 1.0); float deep = max(0.0, VERTEX.z - v.z / v.w);
	vec2 off = nw.xz * .05 * clamp(deep, 0.0, 1.0); vec3 under = texture(scr, SCREEN_UV + off).rgb; vec3 trans = exp(-deep * vec3(.5, .16, .13)); vec3 body = mix(deep_c * .75 + vec3(.0, .03, .03), deep_c * .42, clamp(deep * .08, 0.0, 1.0)); body *= .85 + smoothstep(.45, .75, texture(nz, a * .7).z) * .3;
	float foam = (1.0 - smoothstep(.0, .9, deep)) * smoothstep(.35, .6, texture(nz, wp.xz * .22 + TIME * .03).z + sin(deep * 7.0 - TIME * 1.6) * .2); float web = texture(nz, wp.xz * .09 + TIME * .012).x * .5 + texture(nz, wp.xz * .37 - TIME * .02).y * .5, lace = texture(nz, wp.xz * .9 + TIME * .03).x; foam = max(foam, smoothstep(.86, 1.25, hi + (web - .5) * 1.6) * smoothstep(.44, .62, lace) * .6 * smoothstep(.4, 1.2, deep) * cal); body += vec3(.02, .16, .13) * smoothstep(.0, 1.0, hi) * .8; float f = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 5.0);
	ALBEDO = mix(body * .5, vec3(.9), foam); EMISSION = mix(under * trans + body * (1.0 - trans.g) * .7, vec3(0.0), max(foam, f * .85)); ROUGHNESS = mix(.06 + min(.2, dist * .0006), .9, foam); SPECULAR = .5;
}"""
const SKY := """shader_type sky; render_mode use_half_res_pass;
uniform vec3 hz; uniform vec3 zen; uniform vec3 sun_c; uniform vec3 sun_d; uniform vec3 hill_c; uniform float cloud; uniform float hills; uniform float stars; uniform float city; uniform bool photo; uniform sampler2D pic : source_color, filter_linear, repeat_enable; uniform sampler2D hdr : filter_linear, repeat_enable; uniform float off; uniform float gain = 1.0;
float h9(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n9(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h9(i), h9(i + vec2(1, 0)), f.x), mix(h9(i + vec2(0, 1)), h9(i + vec2(1, 1)), f.x), f.y); } float o9(vec2 p) { float a = .5, r = 0.0; for (int i = 0; i < 5; i++) { r += a * n9(p); p = p * 2.05 + 7.1; a *= .5; } return r; }
vec3 paint(vec3 d) { float y = d.y, s = max(dot(d, sun_d), 0.0); vec3 c = mix(hz, zen, smoothstep(0.0, .55, y)); c += sun_c * (pow(s, 2200.0) * 6.0 + pow(s, 60.0) * .3 + pow(s, 8.0) * .1) * step(0.0, y + .02);
	if (stars > 0.0 && y > .02) { vec2 q = vec2(atan(d.x, d.z) * 60.0, y * 90.0); vec2 i = floor(q); float t = h9(i); c += step(.985, t) * (1.0 - smoothstep(.04, .24, length((fract(q) - .5) * vec2(sqrt(1.0 - y * y), 1.0)))) * stars * (.6 + .4 * sin(TIME * 2.0 + t * 90.0)) * smoothstep(.02, .3, y) * 1.6; }
	if (cloud > 0.0 && y > .01) { vec2 p = d.xz / (y + .16) * 1.5 + TIME * vec2(.006, .003); float f = o9(p), g = o9(p + sun_d.xz * .14), k = smoothstep(.62 - cloud * .24, .86 - cloud * .2, f) * smoothstep(.01, .16, y); c = mix(c, mix(mix(zen, hz, .55), hz * .55 + sun_c * .62, clamp((f - g) * 3.2 + .55, 0.0, 1.0)), k * .85); }
	return c; }
vec3 land(vec3 c, vec3 d) { if (hills <= 0.0) return c; float a = atan(d.x, d.z) * 3.0, y = d.y; for (float j = 0.0; j < 3.0; j++) { vec2 q = vec2(a * (2.2 + j * 1.1) + j * 13.0, j * 7.0); float h = city > 0.0 ? floor(n9(floor(q * vec2(6.0, 1.0))) * 9.0) / 9.0 * 1.1 : o9(q * 1.3) * 1.25; h = (h - .22) * hills * (1.0 - j * .27); float k = (1.0 - smoothstep(h, h + .0016, y)) * step(-.2, y); vec3 m = mix(hz, hill_c, .32 + j * .24); if (city > 0.0) { vec2 w = vec2(q.x * 42.0, y * 420.0); m += step(.8, h9(floor(w) + j)) * step(.3, fract(w.x)) * step(.35, fract(w.y)) * vec3(1.0, .5, .75) * (.5 + j * .5); } c = mix(c, m, k); } return c; }
void sky() { vec3 d = EYEDIR; float u = atan(d.z, d.x) * .15915494 + .5 + off, v = .5 - asin(clamp(d.y, -1.0, 1.0)) * .31830989;
	if (AT_CUBEMAP_PASS) { COLOR = photo ? mix(hz, min(textureLod(hdr, vec2(u, v), 0.0).rgb, vec3(6.0)) * gain, smoothstep(-.2, .15, d.y)) : min(paint(d), vec3(4.0)); }
	else { vec3 c = photo ? mix(hz, textureLod(pic, vec2(u, clamp(v * 1.88235, 0.0, .998)), 0.0).rgb * 1.1, smoothstep(-.01, .09, d.y)) + sun_c * pow(max(dot(d, sun_d), 0.0), 2600.0) * 5.0 : paint(d); COLOR = d.y < 0.0 ? hz : photo ? c : land(c, d); } }"""
