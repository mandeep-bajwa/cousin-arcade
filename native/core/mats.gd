class_name Mats
## Turns the description of a baked surface into a Godot material.
const LAND := { beach = ["sand", 5.0, "grassrock", 7.0, "cliff", 9.0, .6, .45, 1.0], jungle = ["leaves", 5.0, "mud", 5.0, "mossrock", 7.0, .55, .5, 1.0], snow = ["snow", 7.0, "snowfield", 9.0, "cliff", 9.0, .2, .2, 1.3], planet = ["redsand", 6.0, "laterite", 6.0, "cliff2", 12.0, .6, .4, 1.0], reef = ["sand", 5.0, "wetsand", 5.0, "mossrock", 8.0, .6, .35, 1.2], world = ["grass", 2.6, "sand", 5.0, "cliff", 9.0, .6, .6, 1.4] }
static var gl := false; static var mean := {}; static var _s := {}; static var _t := {}
const COM := """
varying vec3 wp; varying vec3 wn; uniform sampler2D det : filter_linear_mipmap, repeat_enable; uniform float hue = .5; uniform float pure = 0.0; uniform float bump = 1.0;
vec3 rel(vec3 c, vec3 m) { vec3 r = c / m; float l = dot(c, vec3(.3, .59, .11)) / dot(m, vec3(.3, .59, .11)); return mix(vec3(l), r, hue); }
vec4 two(sampler2D t, vec2 p, float k) { return mix(texture(t, p), texture(t, vec2(p.y, -p.x) * .61 + .37), k); }
vec4 away(sampler2D t, vec2 p, float k, float f) { vec4 a = two(t, p, k); return mix(a, texture(t, p * .17), f); }
"""
const VERT := "void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); %s }\n"
const T3 := "uniform sampler2D %s : %sfilter_linear_mipmap_anisotropic, repeat_enable;\n"
static func smp(n: String) -> String: return T3 % [n, "source_color, " if n.ends_with("C") or n == "map" or n == "emap" else ""]
static func tex(n: String) -> Texture2D: return load("res://art/tex/%s.jpg" % n)
static func pic(i: Variant) -> Texture2D: return load("res://art/pic/%s.png" % str(i if i is String else int(i)))
static func avg(n: String) -> Vector3:
	if mean.is_empty(): mean = JSON.parse_string(FileAccess.get_file_as_string("res://art/tex/mean.json"))
	var a: Array = mean[n]; return Vector3(a[0], a[1], a[2])
## the old renderer forgets that a picture holds colours when it is handed to a function: say it again
static func close(code: String, k: int, o: String, e: String) -> int:
	var d := 1
	while d > 0 and k < code.length():
		if code[k] == o: d += 1
		elif code[k] == e: d -= 1
		k += 1
	return k
## The plain OpenGL mode reads colours as stored and wants them back the same way, so pictures and colours are straightened going in and bent again coming out.
static func old(code: String) -> String:
	if not gl or not code.strip_edges().begins_with("shader_type spatial"): return code
	var u := RegEx.new(); u.compile("uniform (sampler2D|vec3|vec4) (\\w+) *:[^;]*source_color[^;]*;"); var pics: Array[String] = []; var last := 0
	var cols: Array[String] = []
	for m in u.search_all(code):
		last = m.get_end()
		if m.get_string(1) == "sampler2D": pics.append(m.get_string(2))
		else: cols.append(m.get_string(2) + "|" + m.get_string(1))
	var r := RegEx.new(); r.compile("\\b(two|away|tri|flat9)\\([a-z]C," + ("|\\b(texture|textureLod|textureGrad)\\((" + "|".join(pics) + ")," if pics.size() else "")); var out := ""; var at := 0
	for m in r.search_all(code):
		var i := m.get_start()
		if i < at: continue
		var k := close(code, m.get_end(), "(", ")")
		out += code.substr(at, i - at) + "dec9(" + code.substr(i, k - i) + ")"; at = k
	out += code.substr(at)
	for q in cols:
		var n := q.get_slice("|", 0); var x := RegEx.new(); x.compile("(?<![.\\w])(?<!vec4 )(?<!vec3 )" + n + "\\b(?! *:)"); out = x.sub(out, "dec9(%s)" % n if q.ends_with("4") else "dec9(vec4(%s, 1.0)).rgb" % n, true)
	var f := out.find("void fragment()"); var e := close(out, out.find("{", f) + 1, "{", "}") - 1; var body := out.substr(f, e - f)
	if "ALBEDO" in body: out = out.insert(e, " ALBEDO = enc9(ALBEDO);" + (" EMISSION = enc9(EMISSION);" if "EMISSION" in body else "") + " ")
	var j := out.find(";") + 1; if "render_mode" in out.substr(j, 20): j = out.find(";", j) + 1
	return out.substr(0, j) + "\nvec4 dec9(vec4 z9) { return vec4(mix(z9.rgb / 12.92, pow((z9.rgb + .055) / 1.055, vec3(2.4)), step(.04045, z9.rgb)), z9.a); } vec3 enc9(vec3 z9) { return mix(z9 * 12.92, 1.055 * pow(max(z9, vec3(0.0)), vec3(.4166667)) - .055, step(.0031308, z9)); }\n" + out.substr(j)
## meshes that were kept together with their paint
static func grown(m: ArrayMesh) -> ArrayMesh:
	if not gl or m.has_meta("old"): return m
	m.set_meta("old", true)
	for i in m.get_surface_count():
		var k := m.surface_get_material(i) as ShaderMaterial
		if k: var s := Shader.new(); s.code = old(k.shader.code); k.shader = s
	return m
static func shader(key: String, code: String) -> Shader:
	if not _s.has(key): var s := Shader.new(); s.code = old(code); _s[key] = s
	return _s[key]
static func mat(key: String, code: String, o: Dictionary) -> ShaderMaterial:
	var m := ShaderMaterial.new(); m.shader = shader(key, code); m.set_shader_parameter("det", pic("detail"))
	for k: String in o: m.set_shader_parameter(k, o[k])
	return m
static func lin(c: Array) -> Color: return Color(c[0], c[1], c[2]).linear_to_srgb()

static func land(id: String) -> ShaderMaterial:
	var L: Array = LAND[id]; var code := "shader_type spatial;\n" + "".join(["aC", "aN", "bC", "bN", "cC", "cN"].map(smp)) + "uniform vec3 aM; uniform vec3 bM; uniform vec3 cM; uniform vec3 us; varying float lay;" + COM + VERT % "lay = UV2.x;" + """
void fragment() {
	vec3 g = normalize(wn); float dist = length(VERTEX), fr = smoothstep(35.0, 170.0, dist); vec3 dB = texture(det, wp.xz * .013).rgb, dC = texture(det, wp.xz * .071).rgb; float kk = smoothstep(.42, .58, dB.r); vec2 P = vec2(wp.x, -wp.z);
	vec3 tA = away(aC, P * us.x, kk, fr).rgb, tB = away(bC, P * us.y, kk, fr).rgb; vec4 mA = away(aN, P * us.x, 0.0, fr), mB = away(bN, P * us.y, 0.0, fr); float lA = dot(tA, vec3(.33)) / dot(aM, vec3(.33)), lB = dot(tB, vec3(.33)) / dot(bM, vec3(.33)); float wB = smoothstep(.36, .64, lay + (dB.g - .5) * .35 + (dC.r - .5) * .4 + (lB - lA) * .12);
	vec3 ax = abs(g); vec2 cw = pow(vec2(ax.x, ax.z), vec2(4.0)); cw /= max(cw.x + cw.y, 1e-4); vec2 Px = vec2(wp.z, wp.y) * us.z, Pz = vec2(wp.x, wp.y) * us.z; float ff = fr * .6; vec3 tC = away(cC, Px, 0.0, ff).rgb * cw.x + away(cC, Pz, 0.0, ff).rgb * cw.y; vec4 mx = away(cN, Px, 0.0, ff), mz = away(cN, Pz, 0.0, ff); float wC = (1.0 - smoothstep(.62, .80, g.y + (dC.r - .5) * .16));
	vec3 b = COLOR.rgb; vec3 rA = mix(b * rel(tA, aM), tA, pure), rB = mix(b * rel(tB, bM), tB, pure), rC = mix(b * rel(tC, cM), tC, pure); ALBEDO = mix(mix(rA, rB, wB), rC, wC) * (1.0 + (dB.r - .5) * .35); float r = mix(mix(mA.b, mB.b, wB), mx.b * cw.x + mz.b * cw.y, wC); ROUGHNESS = clamp(r, .35, 1.0); SPECULAR = .25;
	vec2 nf = (mix(mA.rg, mB.rg, wB) * 2.0 - 1.0) * bump; vec3 wF = vec3(nf.x, 0.0, -nf.y); vec2 a1 = mx.rg * 2.0 - 1.0, a2 = mz.rg * 2.0 - 1.0; vec3 wS = vec3(0.0, a1.y, a1.x) * cw.x + vec3(a2.x, a2.y, 0.0) * cw.y; vec3 nn = normalize(g + mix(wF, wS * 1.3, wC) * (1.0 - fr * .5)); NORMAL = normalize((VIEW_MATRIX * vec4(nn, 0.0)).xyz);
}"""
	return mat("land", code, { aC = tex(L[0] + "_c"), aN = tex(L[0] + "_n"), bC = tex(L[2] + "_c"), bN = tex(L[2] + "_n"), cC = tex(L[4] + "_c"), cN = tex(L[4] + "_n"), aM = avg(L[0]), bM = avg(L[2]), cM = avg(L[4]), us = Vector3(1 / L[1], 1 / L[3], 1 / L[5]), hue = L[6], pure = L[7], bump = L[8] })

## the plain version for the old renderer
static func laid0(m: Dictionary, f: Dictionary) -> StandardMaterial3D:
	var k := StandardMaterial3D.new(); var a := avg(f.name); var c := lin(m.c); k.vertex_color_use_as_albedo = m.get("vc", false); k.cull_mode = BaseMaterial3D.CULL_DISABLED; k.roughness = maxf(.6, m.get("ro", 1.0)); k.metallic_specular = .2; k.metallic = m.get("me", 0.0) * .5
	if m.has("map"): k.albedo_texture = pic(m.map); k.albedo_color = c
	else: k.albedo_texture = tex(f.name + "_c"); k.uv1_scale = Vector3(f.size[0] / f.tile, f.size[1] / f.tile, 1); k.albedo_color = Color(c.r / a.x, c.g / a.y, c.b / a.z).linear_to_srgb()
	if m.has("emissiveMap"): k.emission_enabled = true; k.emission_texture = pic(m.emissiveMap); k.emission_energy_multiplier = m.get("ei", 1.0)
	return k
static func laid(m: Dictionary, f: Dictionary) -> ShaderMaterial:
	var turn: bool = f.get("turn", false); var rows: bool = f.get("rows", false); var hm: bool = m.has("map"); var he: bool = m.has("emissiveMap"); var key := "laid%s%s%s%s" % [turn, rows, hm, he]
	var code := "shader_type spatial; render_mode cull_disabled;\n" + smp("aC") + smp("aN") + (smp("map") if hm else "") + (smp("emap") if he else "") + "uniform vec3 aM; uniform vec2 uz; uniform float uk; uniform vec4 col : source_color; uniform float ro; uniform float me; uniform float ei; uniform vec2 rep = vec2(1.0); uniform float wet = 0.0; uniform float dark = .55; uniform float rain = 0.0;" + COM + VERT % "" + "void fragment() { vec3 base = COLOR.rgb * col.rgb;" + ("base *= texture(map, UV * rep).rgb;" if hm else "") + """
	float fr = smoothstep(40.0, 190.0, length(VERTEX)); vec3 dB = texture(det, wp.xz * .017).rgb; vec2 P = """ + ("(UV * uz).yx" if turn else "UV * uz") + "; vec3 tA = away(aC, P, " + ("0.0" if rows else "smoothstep(.42, .58, dB.r)") + """, fr * .8).rgb; vec4 mA = away(aN, P, 0.0, fr * .8); ALBEDO = base * mix(vec3(1.0), rel(tA, aM), uk) * (1.0 + (dB.r - .5) * .3); ROUGHNESS = clamp(ro * (.45 + mA.b * .75), .12, 1.0); METALLIC = me; SPECULAR = .3;
	vec3 g = normalize(wn); if (!FRONT_FACING) g = -g; float pud = 0.0; vec2 rip = vec2(0.0); if (wet > 0.0) { float hollow = texture(det, wp.xz * .011).g * .62 + texture(det, wp.xz * .047).r * .38 - (mA.b - .5) * .12; float lie = smoothstep(.9, .985, g.y) * (1.0 - smoothstep(90.0, 230.0, length(VERTEX))); pud = smoothstep(.505, .56, hollow) * lie * min(1.0, wet * 1.2); ALBEDO *= mix(1.0, dark, wet * smoothstep(.5, .9, g.y)); ALBEDO = mix(ALBEDO, ALBEDO * .5, pud); ROUGHNESS = mix(ROUGHNESS * mix(1.0, .5, wet), .035, pud); METALLIC = mix(METALLIC, 0.0, pud); SPECULAR = mix(.3, .55, max(wet * .6, pud));
	if (rain > 0.0 && length(VERTEX) < 45.0) { for (int i = 0; i < 2; i++) { vec2 cp = wp.xz * (i == 0 ? 1.7 : 2.6) + float(i) * 7.3; vec2 id = floor(cp); vec2 h = fract(sin(vec2(dot(id, vec2(127.1, 311.7)), dot(id, vec2(269.5, 183.3)))) * 43758.5453); float ph = fract(TIME * 1.25 + h.x + h.y * 3.0); vec2 dv = fract(cp) - .3 - h * .4; float dl = length(dv); rip += dv / max(dl, .01) * sin((dl - ph * .38) * 46.0) * smoothstep(.07, .0, abs(dl - ph * .38)) * (1.0 - ph) * rain; } } }
	vec3 e1 = dFdx(wp), e2 = dFdy(wp), f2 = cross(e2, g), f1 = cross(g, e1); vec2 d1 = dFdx(UV), d2 = dFdy(UV); vec3 tg = f2 * d1.x + f1 * d2.x, bt = f2 * d1.y + f1 * d2.y; float iv = inversesqrt(max(max(dot(tg, tg), dot(bt, bt)), 1e-12)); vec2 nf = (mA.rg * 2.0 - 1.0) * bump * (1.0 - fr * .7) * (1.0 - pud * .95) * (1.0 - wet * .35);""" + (" nf = nf.yx;" if turn else "") + " vec3 nn = normalize(g + tg * iv * nf.x + bt * iv * nf.y + vec3(rip.x, 0.0, rip.y) * .22 * (pud * .8 + .2)); NORMAL = normalize((VIEW_MATRIX * vec4(nn, 0.0)).xyz);" + (" EMISSION = texture(emap, UV * rep).rgb * ei;" if he else "") + "}"
	var o := { aC = tex(f.name + "_c"), aN = tex(f.name + "_n"), aM = avg(f.name), uz = Vector2(f.size[0] / f.tile, f.size[1] / f.tile), uk = f.get("k", 1.0), hue = f.get("hue", .5), bump = f.get("bump", 1.0), col = lin(m.c), ro = m.get("ro", 1.0), me = m.get("me", 0.0), ei = m.get("ei", 1.0) * 1.6 }
	if hm: o.map = pic(m.map)
	if he: o.emap = pic(m.emissiveMap)
	if m.has("rep"): o.rep = Vector2(m.rep[0], m.rep[1])
	return mat(key, code, o)

static func grain(m: Dictionary, f: Dictionary) -> ShaderMaterial:
	var code := "shader_type spatial;\n" + smp("aC") + smp("aN") + "uniform vec3 aM; uniform float ut; uniform float uk; uniform float ro; uniform float me; uniform bool flat_; uniform vec4 col : source_color;" + COM + VERT % "" + """
void fragment() { vec3 g = flat_ ? normalize(cross(dFdy(wp), dFdx(wp))) : normalize(wn); vec3 ax = pow(abs(g), vec3(5.0)); ax /= ax.x + ax.y + ax.z; vec3 P = wp * ut; vec3 tA = texture(aC, P.zy).rgb * ax.x + texture(aC, P.xz).rgb * ax.y + texture(aC, P.xy).rgb * ax.z; vec4 n1 = texture(aN, P.zy), n2 = texture(aN, P.xz), n3 = texture(aN, P.xy); vec3 b = COLOR.rgb * col.rgb; ALBEDO = mix(b * mix(vec3(1.0), rel(tA, aM), uk), tA, pure); ROUGHNESS = clamp(ro * (.6 + .5 * (n1.b * ax.x + n2.b * ax.y + n3.b * ax.z)), .1, 1.0); METALLIC = me; SPECULAR = .3;
	vec2 a = n1.rg * 2.0 - 1.0, q = n2.rg * 2.0 - 1.0, c = n3.rg * 2.0 - 1.0; vec3 w = vec3(0.0, a.y, a.x) * ax.x + vec3(q.x, 0.0, q.y) * ax.y + vec3(c.x, c.y, 0.0) * ax.z; vec3 nn = flat_ ? g : normalize(wn); NORMAL = normalize((VIEW_MATRIX * vec4(nn + w * bump * exp(-length(VERTEX) * .012), 0.0)).xyz); }"""
	return mat("wrap", code, { aC = tex(f.name + "_c"), aN = tex(f.name + "_n"), aM = avg(f.name), ut = 1.0 / f.tile, uk = f.k, hue = .35, pure = f.get("pure", 0.0), bump = f.bump, ro = m.get("ro", .8), me = m.get("me", 0.0), flat_ = m.get("flat", false), col = lin(m.c) })

static func puddle(m: Dictionary, kind: String) -> ShaderMaterial:
	var K: String = { mud = "ALBEDO = b * mix(vec3(.5), rel(mc, aM) * 1.15, hi); ALPHA = (1.0 - smoothstep(.8, .98, rr)); ROUGHNESS = mix(.06, .75, hi); vec2 nf = (mu.rg * 2.0 - 1.0) * hi * 1.1;", ice = "float cr = (1.0 - smoothstep(.0, .035, abs(e1.r - .5))) * .6 + (1.0 - smoothstep(.0, .03, abs(texture(det, wp.zx * .05).g - .5))) * .7; ALBEDO = mix(b * .55, vec3(.93, .97, 1.0), clamp(cr * .6 + (e2.r - .4) * .35, 0.0, 1.0)); ALPHA = (1.0 - smoothstep(.82, 1.0, rr)) * .9; ROUGHNESS = mix(.04, .5, cr); vec2 nf = (e2.gb - .5) * .12;", water = "ALBEDO = b * .35; ALPHA = (1.0 - smoothstep(.78, 1.0, rr)) * .82; ROUGHNESS = .03; vec2 nf = (e2.gb - .5 + texture(det, wp.xz * .4 + TIME * .05).gb - .5) * .1;" }.get(kind, "")
	var code := "shader_type spatial; render_mode depth_draw_never;\n" + smp("aC") + smp("aN") + "uniform vec3 aM; uniform vec4 col : source_color;" + COM + VERT % "" + "void fragment() { vec3 e1 = texture(det, wp.xz * .09).rgb, e2 = texture(det, wp.xz * .31).rgb; float rr = length(UV - .5) * 2.0 + (e1.r - .5) * .5 + (e2.r - .5) * .22; vec4 mu = texture(aN, wp.xz * .3); vec3 mc = texture(aC, wp.xz * .3).rgb; float hi = smoothstep(.35, .7, e1.g * .6 + dot(mc, vec3(1.0)) / dot(aM, vec3(1.0)) * .25); vec3 b = col.rgb;" + K + " SPECULAR = .6; NORMAL = normalize(NORMAL + (VIEW_MATRIX * vec4(nf.x, 0.0, -nf.y, 0.0)).xyz); }"
	var r := mat("pud" + kind, code, { aC = tex("mud_c"), aN = tex("mud_n"), aM = avg("mud"), col = lin(m.c) }); r.render_priority = 1; return r

static func globe(m: Dictionary) -> ShaderMaterial:
	var ring: bool = m.get("ring", false); var code := """shader_type spatial; render_mode unshaded, fog_disabled; uniform vec3 a; uniform vec3 b; uniform vec3 c; varying vec3 p; varying vec3 n; varying vec3 w;
void vertex() { p = VERTEX; n = normalize(mat3(MODEL_MATRIX) * NORMAL); w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
float h(vec3 q) { q = fract(q * .3183 + .1); q *= 17.0; return fract(q.x * q.y * q.z * (q.x + q.y + q.z)); } float N(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + vec3(1, 1, 1)), f.x), f.y), f.z); } float F(vec3 q) { float r = 0.0, k = .5; for (int i = 0; i < 5; i++) { r += k * N(q); q = q * 2.1 + 3.0; k *= .5; } return r; }
void fragment() { vec3 v = normalize(CAMERA_POSITION_WORLD - w); """ + ("float l = F(vec3(p.y * 9.0, p.y * 2.0, 1.0) + F(p * 3.0) * .6);" if ring else "float l = smoothstep(.47, .56, F(p * 3.0));") + " vec3 q = mix(a, b, l); " + ("q = mix(q, c, smoothstep(.55, .75, F(vec3(p.y * 16.0, 2.0, p.y))) * .6);" if ring else "q = mix(q, c, smoothstep(.52, .7, F(p * 4.0 + 9.0)) * .85);") + " float d = max(dot(n, normalize(vec3(.6, .5, -.25))), 0.0); float r = pow(1.0 - max(dot(n, v), 0.0), 3.0); ALBEDO = q * (.03 + 1.25 * d) + mix(a, vec3(.6, .8, 1.0), .6) * r * (.1 + d); }"
	var U: Dictionary = m.un; return mat("globe%s" % ring, code, { a = Vector3(U.a[0], U.a[1], U.a[2]), b = Vector3(U.b[0], U.b[1], U.b[2]), c = Vector3(U.c[0], U.c[1], U.c[2]) })

static func make(m: Dictionary, id: String) -> Material:
	var f: Variant = m.get("fx")
	if f is Dictionary:
		match f.f:
			"land": return land(f.id)
			"laid": return laid(m, f)
			"wrap": return grain(m, f)
			"puddle": return puddle(m, f.kind)
	if m.has("un"): return globe(m)
	var k := StandardMaterial3D.new(); k.albedo_color = lin(m.c) if m.get("c") else Color.WHITE; k.roughness = m.get("ro", 1.0); k.metallic = m.get("me", 0.0); k.metallic_specular = .35; k.vertex_color_use_as_albedo = m.get("vc", false); k.vertex_color_is_srgb = false; k.texture_repeat = true
	if m.has("map"): k.albedo_texture = pic(m.map)
	if m.has("rep"): k.uv1_scale = Vector3(m.rep[0], m.rep[1], 1)
	if m.has("em"): k.emission_enabled = true; k.emission = lin(m.em); k.emission_energy_multiplier = float(m.get("ei", 1.0)) * 1.6; if m.has("emissiveMap"): k.emission_texture = pic(m.emissiveMap); k.emission_operator = BaseMaterial3D.EMISSION_OP_MULTIPLY
	if m.t == "Basic": k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; if m.get("name") == "glow": k.albedo_color = Color(2.2, 2.2, 2.2)
	if m.get("cc", 0.0) or m.get("name") == "paint": k.clearcoat_enabled = true; k.clearcoat = .6
	if int(m.get("side", 0)) == 2: k.cull_mode = BaseMaterial3D.CULL_DISABLED
	elif int(m.get("side", 0)) == 1: k.cull_mode = BaseMaterial3D.CULL_FRONT
	if m.get("at", 0.0): k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR; k.alpha_scissor_threshold = m.at; k.backlight_enabled = true; k.backlight = Color(.25, .3, .1)
	elif m.get("tr", false) or m.get("add", false): k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.albedo_color.a = m.get("op", 1.0); k.blend_mode = BaseMaterial3D.BLEND_MODE_ADD if m.get("add", false) else BaseMaterial3D.BLEND_MODE_MIX
	if m.get("po", 0): k.render_priority = 1
	if m.get("name") == "leaf": k.backlight_enabled = true; k.backlight = Color(.25, .3, .1)
	return k

## fresh snow lies on whatever faces up
static func snowed(b: Material) -> Material:
	if not b is BaseMaterial3D: return b
	var o := b as BaseMaterial3D; var hm := o.albedo_texture != null; var hn := o.normal_texture != null and o.normal_enabled; var cut := o.transparency != BaseMaterial3D.TRANSPARENCY_DISABLED; var code := "shader_type spatial;%s\n" % (" render_mode cull_disabled;" if cut else "") + (smp("map") if hm else "") + (T3 % ["nm", "hint_normal, "] if hn else "") + "uniform vec4 col : source_color;" + COM + VERT % "" + "void fragment() { vec4 a = " + ("texture(map, UV)" if hm else "vec4(1.0)") + " * col; " + ("if (a.a < .42) discard; " if cut else "") + "float q = texture(det, wp.xz * .21 + wp.y * .13).r; float k = smoothstep(.25, .6, wn.y + (q - .5) * .8); ALBEDO = mix(a.rgb, vec3(.86, .9, .96), k * .92); ROUGHNESS = mix(.85, .75, k); SPECULAR = .3; " + ("NORMAL_MAP = texture(nm, UV).rgb; NORMAL_MAP_DEPTH = 1.0 - k * .6;" if hn else "") + "}"
	var p := { col = o.albedo_color }; if hm: p.map = o.albedo_texture
	if hn: p.nm = o.normal_texture
	return mat("snow%s%s%s" % [hm, hn, cut], code, p)

const SKY := """shader_type sky; render_mode use_half_res_pass;
uniform vec3 top; uniform vec3 mid; uniform vec3 hor; uniform vec3 sun_c; uniform vec3 sun_d; uniform float cloud; uniform float stars; uniform float moons; uniform bool photo; uniform sampler2D pic : source_color, filter_linear, repeat_enable; uniform sampler2D hdr : filter_linear, repeat_enable; uniform float off; uniform float gain = 1.0;
float h(vec3 p) { p = fract(p * .3183 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); } float f(vec2 p) { float a = .5, r = 0.0; for (int i = 0; i < 5; i++) { r += a * n(p); p = p * 2.03 + 7.1; a *= .5; } return r; }
vec3 paint(vec3 d) { float y = d.y; vec3 c = mix(hor, mid, smoothstep(-.02, .22, y)); c = mix(c, top, smoothstep(.15, .85, y)); float s = max(dot(d, sun_d), 0.0);
	if (stars > 0.0) { vec3 q = d * 180.0; vec3 i = floor(q); float k = h(i); vec3 g = fract(q) - .5; float st = smoothstep(.985, 1.0, k) * (1.0 - smoothstep(.0, .42, length(g))); c += st * stars * (.7 + .8 * h(i + 3.0)) * mix(vec3(1.0), vec3(.7, .85, 1.4), h(i + 7.0)) * 2.5 * smoothstep(-.4, .35, y + stars * .4 - .2); if (stars > .9) { float b = f(d.xz * 2.3 + d.y * 1.7), e = f(d.zy * 2.9 + 4.0); c += vec3(.42, .12, .62) * pow(b, 2.6) * 1.5 + vec3(.05, .32, .55) * pow(e, 3.0) * 1.6; } }
	if (cloud > 0.0 && y > .015) { vec2 p = d.xz / (y + .13) * 1.1 + TIME * .006; float k = f(p), e = f(p + sun_d.xz * .12); float m = smoothstep(1.0 - cloud, 1.05 - cloud * .45, k); vec3 w = mix(mix(hor, vec3(1.0), .75), mid * .8 + .1, clamp((e - k) * 2.5 + .35, 0.0, 1.0)); c = mix(c, w, m * smoothstep(.015, .16, y) * .92); }
	if (moons > 0.0) { vec3 a = normalize(vec3(-.55, .42, -.7)), b = normalize(vec3(.2, .55, -.8)); for (int i = 0; i < 2; i++) { vec3 m = i == 0 ? a : b; float r = i == 0 ? .14 : .05; vec3 u = normalize(cross(m, vec3(0, 1, 0))), v = cross(u, m); vec2 p = vec2(dot(d, u), dot(d, v)) / r; float l = length(p); if (l < 1.0 && dot(d, m) > 0.0) { vec3 N = u * p.x + v * p.y - m * sqrt(1.0 - l * l); float L = max(dot(N, normalize(sun_d + vec3(0, .3, .2))), 0.0); c = mix(c, mix(c, (i == 0 ? vec3(.98, .76, .62) : vec3(.7, .75, .9)) * (.75 + .35 * f(p * 3.0 + 9.0)), .25 + .75 * L), (1.0 - smoothstep(.97, 1.0, l))); } } }
	return c + sun_c * (pow(s, 900.0) * 9.0 + pow(s, 60.0) * .32 + pow(s, 7.0) * .14); }
void sky() { vec3 d = EYEDIR; float u = atan(d.z, d.x) * .15915494 + .5 + off, v = .5 - asin(clamp(d.y, -1.0, 1.0)) * .31830989;
	if (AT_CUBEMAP_PASS) { COLOR = photo ? min(textureLod(hdr, vec2(u, v), 0.0).rgb, vec3(12.0)) * gain : min(paint(d), vec3(6.0)); }
	else { COLOR = photo ? textureLod(pic, vec2(u, clamp(v * 1.88235, .0, .998)), 0.0).rgb * 1.15 + sun_c * (pow(max(dot(d, sun_d), 0.0), 1800.0) * 12.0) : paint(d); } }"""
static func sky(id: String, L: Dictionary) -> ShaderMaterial:
	var photo := id in ["beach", "jungle", "snow", "world"]; var info: Dictionary = { beach = .5947, jungle = .5996, snow = .6069, world = .6001 }; var S := Vector3(L.sun[0], L.sun[1], L.sun[2]).normalized(); var v3 := func(h: String) -> Vector3: var c := Color(h).srgb_to_linear(); return Vector3(c.r, c.g, c.b)
	var m := ShaderMaterial.new(); m.shader = shader("sky", SKY); var o := { top = v3.call(L.top), mid = v3.call(L.mid), hor = v3.call(L.hor), sun_c = v3.call(L.sunC), sun_d = S, cloud = L.get("cloud", 0.0), stars = L.get("stars", 0.0), moons = L.get("moons", 0.0), photo = photo, gain = 1.6 }
	if photo: o.pic = load("res://art/sky/%s.jpg" % id); o.hdr = load("res://art/sky/%s_l.hdr" % id); o.off = info[id] - (atan2(S.z, S.x) / TAU + .5)
	for k: String in o: m.set_shader_parameter(k, o[k])
	return m
