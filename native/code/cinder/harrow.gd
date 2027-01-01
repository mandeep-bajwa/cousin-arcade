class_name Harrow extends Node3D
## Shows what the game's code builds: every shape and material arrives once, places arrive in every picture.
var host: Host; var gfx: Gfx; var page: Page; var cam: Camera3D; var M := {}; var K := {}; var S := {}; var envs := {}; var sun := DirectionalLight3D.new(); var sun2 := DirectionalLight3D.new(); var we := WorldEnvironment.new(); var omni: Array[OmniLight3D] = []; var pf := MultiMeshInstance3D.new(); var pm := ShaderMaterial.new(); var veil := ColorRect.new(); var mode := -1; var land_ := {}; var shd := {}; var box := SubViewport.new(); var bcam := Camera3D.new(); var broot := Node3D.new(); var jobs: Array = []; var busy := 0; var shade := .0; var vm_: ShaderMaterial; var tod := 0; var exposure := 1.0; var base_sat := 1.07; var rain: Rain; var falls := 0
const BAKE := { "gndT": "gnd", "rockT": "rock", "panT": "pan", "skinT": "skin", "wavT": "wav" }; const GLOB := ["air9", "sun9", "sky9", "clk9", "dst9", "ph1", "ph2", "hemS", "hemG"]; const BIG := AABB(Vector3(-900, -900, -900), Vector3(1800, 1800, 1800))
static func bake(n: String) -> Texture2D: return load("res://art/bake/%s.png" % n)
func start(h: Host, g: Gfx, p: Page, c: Camera3D) -> void:
	host = h; gfx = g; page = p; cam = c; add_child(sun); add_child(sun2); sun.shadow_enabled = true; sun2.visible = false; sun2.shadow_enabled = false; add_child(we); sun.set_meta("flat", 60.0); sun.shadow_bias = .03; sun.shadow_normal_bias = .8; sun.light_specular = .8
	for i in 4: var l := OmniLight3D.new(); l.light_color = Color(1, .62, .3); l.omni_range = 8; l.omni_attenuation = 1.2; l.visible = false; add_child(l); omni.append(l)
	var q := QuadMesh.new(); q.size = Vector2(2, 2); Mats.gl = gfx.gl; pm.shader = sh("puffs"); pm.set_shader_parameter("t", bake("puff")); pm.render_priority = 30; q.material = pm; var r := MultiMesh.new(); r.transform_format = MultiMesh.TRANSFORM_3D; r.use_colors = true; r.use_custom_data = true; r.mesh = q; r.instance_count = 3200; r.visible_instance_count = 0; pf.multimesh = r; pf.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; pf.custom_aabb = BIG; add_child(pf)
	var y := CanvasLayer.new(); y.layer = -1; add_child(y); veil.set_anchors_preset(Control.PRESET_FULL_RECT); veil.mouse_filter = Control.MOUSE_FILTER_IGNORE; vm_ = ShaderMaterial.new(); vm_.shader = Mats.shader("veil9", "shader_type canvas_item; uniform vec4 hz; uniform float t; uniform float vig = .3; float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); } void fragment() { float a = 0.0; if (hz.a > .01) { vec2 q = vec2(UV.x, 1.0 - UV.y) * vec2(2.6, 3.4) + vec2(-t * .22, t * .05); float f = ns(q) * .55 + ns(q * 2.7 + vec2(-t * .3, 0.0)) * .3 + ns(q * 6.1 + vec2(-t * .5, 0.0)) * .15; a = hz.a * smoothstep(.12, .95, f); } vec2 v = UV * 2.0 - 1.0; float g = vig * smoothstep(.5, 2.0, dot(v, v)); COLOR = vec4(mix(hz.rgb, vec3(.03, .005, .04), g / max(g + a, 1e-4)), 1.0 - (1.0 - a) * (1.0 - g)); }"); veil.material = vm_; y.add_child(veil)
	box.own_world_3d = true; box.transparent_bg = true; box.render_target_update_mode = SubViewport.UPDATE_DISABLED; box.msaa_3d = Viewport.MSAA_4X; add_child(box); box.add_child(broot); bcam.projection = Camera3D.PROJECTION_ORTHOGONAL; bcam.near = .1; bcam.far = 400; box.add_child(bcam); var e := Environment.new(); e.background_mode = Environment.BG_COLOR; e.background_color = Color(0, 0, 0, 0); e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR; e.ambient_light_color = Color(.8, .82, .95); e.ambient_light_energy = .45; e.tonemap_mode = Environment.TONE_MAPPER_ACES; e.tonemap_exposure = .62; var sk := Sky.new(); var ps := ProceduralSkyMaterial.new(); ps.sky_top_color = Color(.65, .7, .85); ps.sky_horizon_color = Color(.55, .5, .5); ps.ground_bottom_color = Color(.3, .25, .25); sk.sky_material = ps; e.sky = sk; e.reflected_light_source = Environment.REFLECTION_SOURCE_SKY; var w := WorldEnvironment.new(); w.environment = e; box.add_child(w); var l := DirectionalLight3D.new(); l.light_color = Color(1, .97, .92); l.light_energy = 2.6; box.add_child(l); l.look_at_from_position(Vector3(-1, 3, 2.4), Vector3.ZERO)
	Mats.gl = gfx.gl; add_child(bang); bang.start("res://art/fx/blast.png")
func glob(n: String, a: Array) -> void: RenderingServer.global_shader_parameter_set(n, Vector4(a[0], a[1], a[2], a[3]))
func root(id: int) -> Node3D:
	if not S.has(id): var n := Node3D.new(); add_child(n); S[id] = n; n.visible = false
	return S[id]
func val(v: Variant) -> Variant:
	if v is String: return page.canvas_by(int(v.substr(3))) if v.begins_with("T:#") else bake(v.substr(2))
	if v is Array: match v.size():
			3: return Vector3(v[0], v[1], v[2])
			4: return Vector4(v[0], v[1], v[2], v[3])
			12: var a := PackedVector3Array(); for i in 4: a.append(Vector3(v[i * 3], v[i * 3 + 1], v[i * 3 + 2])); return a
			96: var a := PackedVector4Array(); for i in 24: a.append(Vector4(v[i * 4], v[i * 4 + 1], v[i * 4 + 2], v[i * 4 + 3])); return a
	return v
func told(c: Array) -> bool:
	match c[0]:
		"mat": mat(int(c[1]), c[2], c[3])
		"mp": if K.has(int(c[1])): for k: String in c[2]: K[int(c[1])].set_shader_parameter(k, val(c[2][k]))
		"matx": K.erase(int(c[1]))
		"mesh": mesh(c)
		"meshx":
			if M.has(int(c[1])):
				if M[int(c[1])].plots != null: for w: Node in M[int(c[1])].plots: w.queue_free()
				M[int(c[1])].node.queue_free(); M.erase(int(c[1]))
		"vis": if M.has(int(c[1])): M[int(c[1])].node.visible = c[2] > 0
		"at": if M.has(int(c[1])): var n: Node3D = M[int(c[1])].node; n.position = Vector3(c[2], c[3], c[4]); n.rotation = Vector3(c[5], c[6], c[7]); n.scale = Vector3.ONE * float(c[8])
		"land": var T := { phG = c[1] + "_c", phGn = c[1] + "_n", phR = c[2] + "_c", phRn = c[2] + "_n" }; land_.clear(); for k: String in T: land_[k] = Mats.tex(T[k])
			glob("ph1", c[3]); glob("ph2", c[4]); for m: ShaderMaterial in K.values(): if m.get_meta("land", false): for k: String in land_: m.set_shader_parameter(k, land_[k])
		"env": env(int(c[1]), int(c[2]), int(c[3]))
		"can": page.canvas(int(c[1]), int(c[2]), int(c[3]), int(c[4]))
		"blast": bang.add(Vector3(c[1], c[2], c[3]), c[4], int(c[5]), Color(c[6], c[7], c[8]), c[9])
		"shots": var im := Image.create_empty(int(c[2]), int(c[3]), true, Image.FORMAT_RGBA8); page.pictures[c[1]] = ImageTexture.create_from_image(im)
		"shot": jobs.append(c)
		_: return false
	return true
func mat(id: int, n: String, P: Dictionary) -> void:
	var m := ShaderMaterial.new(); if not shd.has(n): shd[n] = sh(n)
	m.shader = shd[n]; for k: String in BAKE: m.set_shader_parameter(k, bake(BAKE[k]))
	if n == "ground" or n == "rock": m.set_meta("land", true); for k: String in land_: m.set_shader_parameter(k, land_[k])
	for k: String in P: m.set_shader_parameter(k, val(P[k]))
	K[id] = m
## the paint of a soldier: one for every army
const COAT := ["2f74ee", "ff3d38", "ef8a24", "6dff93", "e03a4c", "4aa2ff", "34ad5c", "ff9a2e", "9650e0", "c46bff", "f2f4fa", "e4ecff", "1fb9bd", "3df0e6", "ee6aac", "ff72b8"]; var coats := {}; var bang := Blasts.new()
func man(sk: int) -> ShaderMaterial:
	if coats.has(sk): return coats[sk]
	if not shd.has("man"): shd["man"] = sh("man")
	var m := ShaderMaterial.new(); m.shader = shd["man"]; var f := sk & 1; for q: Array in [["posT", "pos.res"], ["norT", "nor.res"], ["alb", "alb%d.png" % f], ["orm", "orm%d.png" % f], ["nrm", "nrm%d.png" % f], ["galb", "galb.png"], ["gorm", "gorm.png"], ["gnrm", "gnrm.png"]]: m.set_shader_parameter(q[0], load("res://art/man/" + q[1]))
	m.set_shader_parameter("gndT", bake("gnd")); var t := Color(COAT[sk % 16]).srgb_to_linear(); m.set_shader_parameter("team", Vector3(t.r, t.g, t.b)); m.set_shader_parameter("glow", Vector3(t.r, t.g, t.b) if f else Vector3(.4, .8, 1.0)); m.set_shader_parameter("dark", float(f)); coats[sk] = m; return m
var rides := {}
const SHELL := [["7a2230", "ff3d38"], ["1f6a40", "6dff93"], ["27457a", "4aa2ff"], ["8a4c16", "ff9a2e"], ["57267c", "c46bff"], ["8b90a0", "e4ecff"], ["1c6a6e", "3df0e6"], ["86305f", "ff72b8"]]
static func shape(nm: PackedStringArray) -> String: # the baked model that stands in for a plain one: 1 at the end for the Skein
	if not nm[2] in ["h", "t", "spin", "b", "g", "leg6l", "leg6r"]: return ""
	var p := "res://art/veh/%s_%s%s.res" % [nm[1], nm[2], "1" if int(nm[0]) & 1 and nm[1] != "well" else ""]; return p if ResourceLoader.exists(p) else ""
func veh(sk: int) -> ShaderMaterial:
	if rides.has(sk): return rides[sk]
	var f := "skein" if sk & 1 else "veh"; if not shd.has(f): shd[f] = sh(f)
	var m := ShaderMaterial.new(); m.shader = shd[f]; m.set_shader_parameter("gndT", bake("gnd")); var q: Array = SHELL[(sk % 16) >> 1]; var t := Color(q[0] if sk & 1 else COAT[sk % 16]).srgb_to_linear(); m.set_shader_parameter("team", Vector3(t.r, t.g, t.b)); if sk & 1: t = Color(q[1]).srgb_to_linear(); m.set_shader_parameter("glow", Vector3(t.r, t.g, t.b))
	rides[sk] = m; return m
static func f3(a: PackedFloat32Array) -> PackedVector3Array: return a.to_byte_array().to_vector3_array()
## [mesh, id, scene, material, names, corners, casts, cap, order, name, list]
func mesh(c: Array) -> void:
	var id := int(c[1]); var A := []; A.resize(Mesh.ARRAY_MAX); var fl := 0; var n := int(c[5]); var g := "g9_%d_" % id
	for k: String in c[4]:
		var a := host.vm.floats(g + k); if a.is_empty(): continue
		match k:
			"position": A[Mesh.ARRAY_VERTEX] = f3(a)
			"normal": A[Mesh.ARRAY_NORMAL] = f3(a)
			"uv", "uv9", "q9": A[Mesh.ARRAY_TEX_UV] = a.to_byte_array().to_vector2_array()
			"c9", "dp": A[Mesh.ARRAY_CUSTOM0] = a; fl |= [0, Mesh.ARRAY_CUSTOM_R_FLOAT, 0, Mesh.ARRAY_CUSTOM_RGB_FLOAT, Mesh.ARRAY_CUSTOM_RGBA_FLOAT][a.size() / n] << Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT
			"mr", "g9": A[Mesh.ARRAY_CUSTOM1] = a; fl |= Mesh.ARRAY_CUSTOM_RGBA_FLOAT << Mesh.ARRAY_FORMAT_CUSTOM1_SHIFT
	A[Mesh.ARRAY_INDEX] = host.vm.floats(g + "ix").to_byte_array().to_int32_array(); var m := ArrayMesh.new(); var rocky := str(c[9]).begins_with("rocks")
	if rocky: var z := ImporterMesh.new(); z.add_surface(Mesh.PRIMITIVE_TRIANGLES, A, [], {}, null, "", fl); z.generate_lods(25, 60, []); m = z.get_mesh()
	else: m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A, [], {}, fl)
	var k: ShaderMaterial = K.get(int(c[3])); var o := int(c[8]); if k and o and k.render_priority != o: k.render_priority = o
	var nm := str(c[9]).split("|"); if nm.size() == 3 and nm[2] == "man": m = load("res://art/man/%s%d.res" % [nm[1], int(nm[0]) & 1]); k = man(int(nm[0])); var h: ArrayMesh = m.duplicate(); h.surface_set_material(0, k); m = h
	elif nm.size() == 3 and shape(nm) != "": m = (load(shape(nm)) as ArrayMesh).duplicate(); m.surface_set_material(0, veh(int(nm[0]) if nm[1] != "well" else 0))
	elif nm.size() == 3 and nm[2] == "hand": m = (load("res://art/man/hold_%s%d.res" % [nm[1], int(nm[0]) & 1]) as ArrayMesh).duplicate(); k = man(int(nm[0])).duplicate(); k.set_shader_parameter("still", 1.0); m.surface_set_material(0, k)
	elif k: m.surface_set_material(0, k)
	var q: GeometryInstance3D; var cap := int(c[7]); if cap: var r := MultiMesh.new(); r.transform_format = MultiMesh.TRANSFORM_3D; r.use_colors = true; r.use_custom_data = true; r.mesh = m; r.instance_count = cap; r.visible_instance_count = 0; var w := MultiMeshInstance3D.new(); w.multimesh = r; q = w; q.visible = false
	else: var w := MeshInstance3D.new(); w.mesh = m; q = w
	q.name = str(c[9]).validate_node_name() + str(id); q.custom_aabb = BIG if c[9] != "ground" else AABB(); q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if int(c[6]) else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; root(int(c[2])).add_child(q); M[id] = { node = q, mesh = m, cap = cap, plots = [] if rocky and cap else null }
static func sh(n: String) -> Shader:
	var s: Shader = load("res://shd/%s.gdshader" % n)
	if not Mats.gl: return s
	var q := Shader.new(); q.code = Mats.old(s.code); return q
func env(id: int, w: int, h: int) -> void:
	var a := host.vm.floats("env9"); var im := Image.create_from_data(w, h, false, Image.FORMAT_RGBAF, a.to_byte_array()); im.convert(Image.FORMAT_RGBH); var t := ImageTexture.create_from_image(im); if envs.has(id): (envs[id].sky.sky_material as PanoramaSkyMaterial).panorama = t; return
	var p := PanoramaSkyMaterial.new(); p.panorama = t; var s := Sky.new(); s.sky_material = p; s.radiance_size = Sky.RADIANCE_SIZE_128; var e := Environment.new(); e.sky = s; e.background_mode = Environment.BG_COLOR; e.background_color = Color(.02, .01, .02); e.ambient_light_source = Environment.AMBIENT_SOURCE_SKY; e.reflected_light_source = Environment.REFLECTION_SOURCE_SKY; e.tonemap_mode = Environment.TONE_MAPPER_ACES; e.tonemap_white = 6; e.adjustment_enabled = true; e.adjustment_contrast = 1.08; e.adjustment_saturation = base_sat; e.glow_enabled = true; e.glow_intensity = .55; e.glow_bloom = .02; e.glow_hdr_threshold = 1.05; e.glow_blend_mode = Environment.GLOW_BLEND_MODE_ADDITIVE; e.ssao_radius = .75; e.ssao_intensity = 2.0; e.set_meta("no_gi", true); envs[id] = e
static func dir(l: DirectionalLight3D, d: Vector3) -> void: l.look_at_from_position(Vector3.ZERO, d, Vector3.UP if absf(d.normalized().y) < .99 else Vector3.RIGHT)
## [mode, eye, lights, air, storm, exposure, moved, extra, lamps, view]
func frame(f: Array, _dt: float) -> void:
	var m := int(f[0]); var V: Array = f[1]; var L: Array = f[2]; var A: Array = f[3]; var D: Array = f[6]; var sc := int(D[0]); var r: Array = f[9]
	for i in range(1, D.size(), 4):
		var q: Variant = M.get(int(D[i])); if q == null: continue
		var n := int(D[i + 2]); q.node.visible = n > 0
		if n == 0:
			if q.plots != null: for w: Node in q.plots: w.visible = false
			continue
		var u: MultiMesh = (q.node as MultiMeshInstance3D).multimesh; var b := host.vm.floats("%%%d" % int(D[i + 1])); if b.size() != u.instance_count * 20: u.instance_count = b.size() / 20
		if q.plots != null: plots(q, b, n); continue
		u.buffer = b; u.visible_instance_count = n
	if m != mode or we.environment != envs.get(sc): mode = m; for k: int in S: S[k].visible = k == sc
		if m == 2: sun.remove_meta("flat"); sun.set_meta("reach", .42)
		else: sun.set_meta("flat", 60.0)
		if envs.has(sc): we.environment = envs[sc]; gfx.bind(envs[sc], sun)
	var e: Environment = we.environment; var i := 0; for n: String in ["air9", "sun9", "sky9", "clk9", "dst9"]: glob(n, A.slice(i, i + 4)); i += 4
	sun.visible = true; sun.light_color = Color(L[3], L[4], L[5]).linear_to_srgb(); sun.light_energy = float(L[6]) * (.7 if m < 3 else .6); dir(sun, Vector3(L[0], L[1], L[2])); var hi := float(L[13]) * .55; glob("hemS", [L[7] * hi, L[8] * hi, L[9] * hi, 0]); glob("hemG", [L[10] * hi, L[11] * hi, L[12] * hi, 0]); if e: e.ambient_light_energy = float(L[14]) * .8; e.tonemap_exposure = float(f[5]) * .62; e.adjustment_saturation = 1.06 if int(f[7][0]) == 2 else base_sat
	var win := page.size; var P := Vector3(V[0], V[1], V[2]); var F := Vector3(V[3], V[4], V[5]); cam.basis = Basis.looking_at(F, Vector3.UP); var rh := maxf(1.0, r[3]); var dx := (float(r[0]) + float(r[2]) / 2.0 - win.x / 2.0) / rh; var dy := (float(r[1]) + rh / 2.0 - win.y / 2.0) / rh
	if m == 1: var tall: float = V[6]; var D2 := tall * win.y / rh * .5 * 1.75 + 14.0; cam.projection = Camera3D.PROJECTION_ORTHOGONAL; cam.size = tall * win.y / rh; cam.near = .5; cam.far = D2 * 2.0; cam.position = P + F * (90.0 - D2) - cam.basis.x * dx * tall + cam.basis.y * dy * tall; reach(minf(D2 * 1.8, 120.0))
	elif m == 2: var nr: float = V[7]; var h := 2.0 * nr * tan(deg_to_rad(V[6]) / 2.0); cam.position = P; cam.set_frustum(h * win.y / rh, Vector2(-dx * h, dy * h), nr, V[8])
	else: var nr: float = V[7]; var h := 2.0 * nr * tan(deg_to_rad(V[6]) / 2.0); cam.position = P; cam.set_frustum(h, Vector2(float(V[9]) * h * win.x / win.y / 2.0, float(V[10]) * h / 2.0), nr, V[8]); reach(60.0)
	var W := host.vm.floats("lights9"); for j in 4: var o := omni[j]; var v := W[j * 4 + 3] if j < int(f[8]) else 0.0; o.visible = v > .05; if o.visible: o.position = Vector3(W[j * 4], W[j * 4 + 1], W[j * 4 + 2]); o.light_energy = v * 1.4
	bang.m.set_shader_parameter("lit", Vector3(.5, .47, .45) + Vector3(L[3], L[4], L[5]) * float(L[6]) * .22)
	pf.visible = m < 3; if m < 3:
		var b := host.vm.floats("&"); var n := b.size() / 20; var u := pf.multimesh; u.visible_instance_count = n; if n: b.resize(u.instance_count * 20); u.buffer = b
		pm.set_shader_parameter("pp", 1.0 if m == 2 else 0.0); var lv := cam.basis.inverse() * -Vector3(L[0], L[1], L[2]).normalized(); pm.set_shader_parameter("lv", lv); var k := float(L[6]) * .42; pm.set_shader_parameter("lc", Vector3(L[3] * k, L[4] * k, L[5] * k)); var am: float = f[7][2]; pm.set_shader_parameter("la", Vector3(am, am, am * 1.15))
	var z: Array = f[4]; veil.visible = m < 3; if veil.visible: vm_.set_shader_parameter("hz", Vector4(pow(z[0], .6), pow(z[1], .6), pow(z[2], .6), z[3])); vm_.set_shader_parameter("t", A[12])
	var w9 := int(z[4]) if m == 2 and z.size() > 4 else 0; if w9 != falls: falls = w9; if rain: rain.queue_free(); rain = null
		if w9 > 1: rain = Rain.new(); add_child(rain); rain.start(gfx, w9 - 1, 1.0, Vector3(18, 10, 18), Vector3(3, 0, 1.2), Color(.95, .97, 1.0) if w9 == 2 else Color(4.0, 1.3, .25), .42)
	photo()
## Rocks lie all over the map. Sorted into plots, those out of sight are skipped and those far away are drawn plainer, in the picture and in the shadows.
func plots(q: Dictionary, b: PackedFloat32Array, n: int) -> void:
	var L := {}; for i in n: var k := Vector2i(floori(b[i * 20 + 3] / 13.0), floori(b[i * 20 + 11] / 13.0)); if not L.has(k): L[k] = []
		L[k].append(i)
	var j := 0; var R: float = q.mesh.get_aabb().size.length() * .5 + q.mesh.get_aabb().get_center().length(); q.node.visible = false
	for k: Vector2i in L:
		if j == q.plots.size(): var w := MultiMeshInstance3D.new(); w.multimesh = MultiMesh.new(); w.multimesh.transform_format = MultiMesh.TRANSFORM_3D; w.multimesh.use_colors = true; w.multimesh.use_custom_data = true; w.multimesh.mesh = q.mesh; w.cast_shadow = q.node.cast_shadow; q.node.get_parent().add_child(w); q.plots.append(w)
		var w: MultiMeshInstance3D = q.plots[j]; j += 1; var I: Array = L[k]; var o := PackedFloat32Array(); var box := AABB(); var first_ := true
		for i: int in I:
			o.append_array(b.slice(i * 20, i * 20 + 20)); var a := i * 20; var g := R * sqrt(maxf(b[a] * b[a] + b[a + 4] * b[a + 4] + b[a + 8] * b[a + 8], maxf(b[a + 1] * b[a + 1] + b[a + 5] * b[a + 5] + b[a + 9] * b[a + 9], b[a + 2] * b[a + 2] + b[a + 6] * b[a + 6] + b[a + 10] * b[a + 10])))
			var t := AABB(Vector3(b[a + 3], b[a + 7], b[a + 11]) - Vector3.ONE * g, Vector3.ONE * g * 2.0); box = t if first_ else box.merge(t); first_ = false
		if w.multimesh.instance_count != I.size(): w.multimesh.instance_count = I.size()
		w.multimesh.buffer = o; w.custom_aabb = box; w.visible = true
	for i in range(j, q.plots.size()): q.plots[i].visible = false
func reach(d: float) -> void:
	sun.set_meta("flat", d); if absf(sun.directional_shadow_max_distance - d) > .5: sun.directional_shadow_max_distance = d
## the pictures on the buttons, one after the other
func photo() -> void:
	if busy:
		if not RenderingServer.render_loop_enabled and "--pics" in OS.get_cmdline_user_args(): RenderingServer.force_draw(false)
		busy -= 1
		if busy == 0:
			box.render_target_update_mode = SubViewport.UPDATE_DISABLED
			var im := box.get_texture().get_image()
			if im:
				im.convert(Image.FORMAT_RGBA8); im.generate_mipmaps(); (page.pictures[box.get_meta("key")] as ImageTexture).set_image(im)
		return
	if jobs.is_empty() or DisplayServer.get_name() == "headless": return
	var c: Array = jobs.pop_front(); for n in broot.get_children(): n.queue_free()
	for a: Array in c[2]:
		var q: Variant = M.get(int(a[0])); if q == null: continue
		var u := MultiMesh.new(); u.transform_format = MultiMesh.TRANSFORM_3D; u.use_colors = true; u.use_custom_data = true; u.mesh = q.mesh; u.instance_count = 1; u.set_instance_transform(0, Transform3D(Basis.from_scale(Vector3(a[4], a[4], a[5])), Vector3(a[1], a[2], a[3]))); u.set_instance_custom_data(0, Color(999, 0, 1, 0)); u.set_instance_color(0, Color.WHITE); var w := MultiMeshInstance3D.new(); w.multimesh = u; broot.add_child(w)
	var t: Texture2D = page.pictures[c[1]]; box.size = Vector2i(t.get_size()); box.set_meta("key", c[1]); var at_ := Vector3(c[3][0], c[3][1], c[3][2]); bcam.size = c[4]; bcam.look_at_from_position(at_ + Vector3(.612 * 100, 50, .612 * 100), at_); bcam.current = true; box.render_target_update_mode = SubViewport.UPDATE_ALWAYS; busy = 3
