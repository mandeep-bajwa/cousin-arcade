class_name Shapes extends Node3D
## The simple shapes everything is made of: a few meshes, drawn many times over from the lists the game keeps.
var mats: Array = []; var mm: Array[MultiMesh] = []; var live: bool; var first: int; var host: Host; var nodes: Array[MultiMeshInstance3D] = []; var mute: Array = []
const HEAD := """shader_type spatial; render_mode cull_%s;
varying vec3 wp; varying vec3 wn; varying flat vec4 own; varying float ao; varying vec3 lm; varying vec3 lu; varying vec3 ln;
uniform sampler2D aC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D aN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D det : filter_linear_mipmap, repeat_enable; uniform vec3 aM; uniform vec3 bM; uniform vec3 cM;
uniform float rough = .8; uniform float shine = .3; uniform float round_ = 0.0; uniform float coat = 0.0;
vec3 rel(vec3 c, vec3 m) { vec3 r = c / m; float l = dot(c, vec3(.3, .59, .11)) / dot(m, vec3(.3, .59, .11)); return mix(vec3(l), r, .3); }
vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy) * w.x + texture(t, p.xz) * w.y + texture(t, p.xy) * w.z; }
float h29(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 camo(vec3 c, float k) { vec3 a = abs(ln); vec2 u = a.z > a.x && a.z > a.y ? lm.xy : a.y > a.x ? lm.xz : lm.zy; u += own.w; if (k < .5) return c; if (k < 1.5) { float q = texture(det, u * .22 + .3).r; return c * (q > .53 ? .55 : q < .4 ? 1.25 : 1.0); } if (k < 2.5) return c * (abs(fract(u.x * 2.6 + sin(u.y * 5.0) * .22) - .5) < .17 ? .42 : 1.0); if (k < 3.5) { float q = h29(floor(u * 7.0)); return c * (q < .3 ? .55 : q < .5 ? 1.4 : 1.0); } if (k < 4.5) { vec2 q = floor(vec2(u.x * 1.7 + u.y * 1.1, u.y * 1.9 - u.x * .8)); float f = h29(q + step(fract(u.x * 1.7 + u.y * 1.1), fract(u.y * 1.9 - u.x * .8)) * 7.0); return c * (f < .34 ? .5 : f < .55 ? 1.45 : 1.0); } if (k < 5.5) { float q = a.y > .5 ? lm.z : lm.y - .02; return abs(q) < .055 || abs(abs(q) - .1) < .018 ? vec3(.88, .86, .72) : c; } return c * (mod(floor(u.x * 4.5) + floor(u.y * 4.5), 2.0) < .5 ? .55 : 1.25); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)); }
float emblem(vec2 p, float k) { p *= 2.2; if (k < 1.5) return min(seg(vec2(abs(p.x), p.y), vec2(0.0, .45), vec2(.7, -.35)), 9.0) - .17; if (k < 2.5) { float a = atan(p.x, p.y), r = length(p), s = 1.25664; a = mod(a + s * .5, s) - s * .5; vec2 q = vec2(cos(a), abs(sin(a))) * r - vec2(.85, 0.0); vec2 d = vec2(cos(.628), sin(.628)) * .34 - vec2(.85, 0.0); return (q.x * d.y - q.y * d.x) / length(d) * -1.0; } if (k < 3.5) return min(max(seg(p, vec2(.25, .8), vec2(-.35, -.05)), -9.0) - .14, min(seg(p, vec2(-.35, -.05), vec2(.35, .05)) - .12, seg(p, vec2(.35, .05), vec2(-.25, -.8)) - .12)); if (k < 4.5) { vec2 q = vec2(abs(p.x), p.y + .1); return min(length(q - vec2(.33, .3)) - .4, max(q.x * .75 + abs(q.y - .25) * .66 - .56, q.y - .3)); } if (k < 5.5) { float t = -.05 + .75 * abs(fract(p.x * 1.18 + .5) * 2.0 - 1.0); return max(max(abs(p.x) - .8, -p.y - .6), p.y - t); } if (k < 6.5) { float m = length((p + vec2(0.0, .28)) * vec2(.85, 1.0)) - .42; for (float i = -1.5; i < 2.0; i += 1.0) m = min(m, length(p - vec2(i * .46, .62 - abs(i) * .22)) - .2); return m; } if (k < 7.5) { float m = min(length(p - vec2(0.0, .18)) - .66, max(abs(p.x) - .36, abs(p.y + .55) - .28)); m = max(m, .2 - length(vec2(abs(p.x), p.y) - vec2(.28, .14))); return max(m, .035 - abs(abs(p.x) - .13) + step(-.4, p.y) * 9.0 * -1.0); } return length(p) - .8; }
vec3 unpaint(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
void vertex() {
	vec3 s2 = vec3(dot(MODEL_MATRIX[0].xyz, MODEL_MATRIX[0].xyz), dot(MODEL_MATRIX[1].xyz, MODEL_MATRIX[1].xyz), dot(MODEL_MATRIX[2].xyz, MODEL_MATRIX[2].xyz)); s2 = max(s2, vec3(1e-8));
	if (round_ > 0.0) { vec3 s = sqrt(s2); float r = min(round_, .22 * min(s.x, min(s.y, s.z))); vec3 k = r / s; VERTEX = sign(VERTEX) * (vec3(.5) - k) + NORMAL * k; }
	NORMAL = normalize(NORMAL / %s); own = INSTANCE_CUSTOM; ln = NORMAL; lu = VERTEX; lm = VERTEX * sqrt(s2); wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * (NORMAL%s)); COLOR.rgb = unpaint(COLOR.rgb);
}
"""
const BODY := """void fragment() {
	vec3 c = COLOR.rgb; float r = rough; float kind = own.x; vec3 n = NORMAL; float cc = coat;
	if (kind > 19.5) { vec2 q = lu.xy * 1.0; q.x *= sign(ln.z) * 1.0; float k = kind - 20.0, m = 1.0 - smoothstep(-.02, .06, emblem(q, k)); vec3 e = vec3(.92, .89, .74); if (k > 7.5) { vec2 p = q * 2.2; e = vec3(.9, .6, .06); float f = min(length(vec2(abs(p.x) - .27, p.y - .2)) - .12, max(abs(length(p) - .46) - .06, p.y + .05)); e = mix(vec3(.02), e, smoothstep(0.0, .05, f)); } c = mix(c, e, m * step(.5, abs(ln.z))); kind = 0.0; } else if (kind > 9.0) { c = camo(c, kind - 10.0 + .01); vec3 g = pow(abs(normalize(ln)), vec3(6.0)); g /= g.x + g.y + g.z; vec4 k = tri(cN, lm, g); vec3 t = rel(tri(cC, lm, g).rgb, cM); float wear = smoothstep(.55, .75, texture(det, lm.xy * .5 + lm.z * .4 + .1).g); c *= mix(vec3(1.0), t, .5); c = mix(c, vec3(.16, .15, .13), wear * .35); r = .46 + k.b * .18; METALLIC = .12 + wear * .3; cc *= .6; float dirt = texture(det, wp.xz * .5 + wp.y * .4).r; c *= .82 + dirt * .36; kind = 0.0; }
	if (kind > .5) { vec3 g = normalize(wn); vec3 w = pow(abs(g), vec3(6.0)); w /= w.x + w.y + w.z; vec3 p = wp * (kind < 1.5 ? .33 : .4); vec4 k; float me = 0.0; cc = 0.0;
		if (kind < 1.5) { c *= mix(vec3(1.0), rel(tri(aC, p, w).rgb, aM), .85); k = tri(aN, p, w); r = .82; } else if (kind < 2.5) { c *= rel(tri(bC, p, w).rgb, bM); k = tri(bN, p, w); r = .7; } else { c *= rel(tri(cC, p, w).rgb, cM); k = tri(cN, p, w); r = .38; me = .55; }
		METALLIC = me; r = clamp(r * (.6 + k.b * .6), .1, 1.0); vec2 a = k.rg * 2.0 - 1.0; vec3 b = vec3(0.0, a.y, a.x) * w.x + vec3(a.x, 0.0, a.y) * w.y + vec3(a.x, a.y, 0.0) * w.z; n = normalize(n + (VIEW_MATRIX * vec4(b * .8 * exp(-length(VERTEX) * .01), 0.0)).xyz);
		float dirt = texture(det, wp.xz * .06 + wp.y * .04).r; c *= .86 + dirt * .28; if (wp.y > -.6) c *= 1.0 - .3 * (1.0 - smoothstep(0.0, 1.0, wp.y)); NORMAL = n; }
	ALBEDO = c; ROUGHNESS = r; SPECULAR = shine; %s
	if (own.y > 1.02) EMISSION = c * (own.y - 1.0) * 2.2; else if (own.z > .02) EMISSION = c * own.z * .5;
}"""
static var made := {}
static func shader(two: bool, coat: bool) -> Shader:
	var k := [two, coat]; if not made.has(k): var s := Shader.new(); s.code = Mats.old(HEAD % ["disabled" if two else "back", "s2", ""] + BODY % ("CLEARCOAT = cc; CLEARCOAT_ROUGHNESS = .18; RIM = .25 * cc; RIM_TINT = .6;" if coat else "")); made[k] = s
	return made[k]
## clear and coloured, like ice or jelly
static func glass() -> Shader:
	if not made.has("ice"): var s := Shader.new(); s.code = Mats.old(HEAD % ["back", "s2", ""] + "void fragment() { float f = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 2.0); vec3 c = COLOR.rgb; float k = texture(det, wp.xy * .9 + wn.xz * .3).r; ALBEDO = c * (.55 + k * .5); ROUGHNESS = .08; SPECULAR = .7; ALPHA = clamp(.42 + f * .6, 0.0, 1.0) * (own.x > .5 ? 1.6 : 1.0); EMISSION = c * (.10 + f * .55) * max(own.y, .3); }"); made["ice"] = s
	return made["ice"]
static func cube(fine: bool) -> ArrayMesh: # corners that are rounded off by the shader, always by the same amount
	var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var i := 0
	for ax in 3: for sg: float in [-1.0, 1.0]:
		var n := Vector3.ZERO; n[ax] = sg; var u := Vector3.ZERO; u[(ax + 1) % 3] = 1; var v := n.cross(u); var L := [-1.0, -.7, -.35, .35, .7, 1.0] if fine else [-1.0, -.35, .35, 1.0]; var N := L.size()
		for a in N: for b in N:
			var x: float = L[a]; var y: float = L[b]; var c := Vector3(signf(x) * .5, signf(y) * .5, .5); var bend := Vector2(0.0 if absf(x) < .5 else (absf(x) - .35) / .65, 0.0 if absf(y) < .5 else (absf(y) - .35) / .65) * PI / 4; var m := (n + u * tan(bend.x) * signf(x) + v * tan(bend.y) * signf(y)).normalized(); st.set_normal(m); st.add_vertex(n * c.z + u * c.x + v * c.y)
		for a in N - 1: for b in N - 1: var q := i + a * N + b; for t in [q, q + 1, q + N + 1, q, q + N + 1, q + N]: st.add_index(t)
		i += N * N
	return st.commit()
static func ring() -> ArrayMesh:
	var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for i in 65: var a := i / 64.0 * TAU; for r: float in [.84, 1.0]: st.set_normal(Vector3.UP); st.add_vertex(Vector3(cos(a) * r, 0, sin(a) * r))
	for i in 64: var q := i * 2; for t in [q, q + 1, q + 3, q, q + 3, q + 2]: st.add_index(t)
	return st.commit()
## o: grain = three surfaces for painted, wooden and metal things; ice = see-through; reach = how far the shapes may be away
func start(h: Host, id0: int, moving: bool, o := {}) -> void:
	host = h; first = id0; live = moving; var fine := 1.0; var S := SphereMesh.new(); S.radius = 1; S.height = 2; S.radial_segments = int(o.get("seg", 20 if moving else 16)); S.rings = S.radial_segments / 2; var C := CylinderMesh.new(); C.top_radius = 1; C.bottom_radius = 1; C.height = 1; C.radial_segments = 16 if o.has("seg") else 24 if moving else 14; C.rings = 0; var H := SphereMesh.new(); H.radius = 1; H.height = 1; H.is_hemisphere = true; H.radial_segments = 28; H.rings = 10; var K := CylinderMesh.new(); K.top_radius = 0; K.bottom_radius = 1; K.height = 1; K.radial_segments = 14; K.rings = 0
	var M := [S, C, cube(moving), H, K, ring()]; if fine < 1: return
	for i in 6:
		var m := MultiMesh.new(); m.transform_format = MultiMesh.TRANSFORM_3D; m.use_colors = true; m.use_custom_data = true; m.mesh = M[i]; mm.append(m); var q := MultiMeshInstance3D.new(); q.multimesh = m; q.custom_aabb = AABB(Vector3(-4000, -200, -4000), Vector3(8000, 600, 14000)); q.extra_cull_margin = 10; nodes.append(q); add_child(q); q.physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF
		if i == 5: var k := ShaderMaterial.new(); var s := Shader.new(); s.code = Mats.old("shader_type spatial; render_mode unshaded, cull_disabled, blend_mix, depth_draw_never; void fragment() { ALBEDO = mix(COLOR.rgb / 12.92, pow((COLOR.rgb + .055) / 1.055, vec3(2.4)), step(.04045, COLOR.rgb)) * 1.6; ALPHA = .95; }"); k.shader = s; q.material_override = k; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		else:
			var k := ShaderMaterial.new(); k.shader = shader(i == 3, moving) if not o.get("ice", false) else glass(); if o.get("ice", false): q.material_override = k; k.set_shader_parameter("round_", .05 if i == 2 else 0.0); q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; mats.append(k); continue
			 for a: Array in [["a", o.get("grain", ["concrete", "deck", "plate2"])[0]], ["b", o.get("grain", ["concrete", "deck", "plate2"])[1]], ["c", o.get("grain", ["concrete", "deck", "plate2"])[2]]]: k.set_shader_parameter(a[0] + "C", Mats.tex(a[1] + "_c")); k.set_shader_parameter(a[0] + "N", Mats.tex(a[1] + "_n")); k.set_shader_parameter(a[0] + "M", Mats.avg(a[1]))
			k.set_shader_parameter("det", Mats.pic("detail")); k.set_shader_parameter("rough", (.42 if i != 2 else .5) if moving else .85); k.set_shader_parameter("shine", .5 if moving else .25); k.set_shader_parameter("coat", .55 if moving and i != 2 else .25 if moving else 0.0); k.set_shader_parameter("round_", (.05 if moving else .07) if i == 2 else 0.0); q.material_override = k; mats.append(k)
func fill(k: float) -> void:
	for i in 6:
		if i in mute: continue # lent to Models
		var b := host.vm.floats("~%d %.4f" % [first + i, k]); var n := b.size() / 20; var m := mm[i]; nodes[i].visible = n > 0; if n == 0: m.visible_instance_count = 0; continue
		if m.instance_count < n or not live: m.instance_count = 0; m.instance_count = n if not live else nearest_po2(n + 32)
		if b.size() < m.instance_count * 20: b.resize(m.instance_count * 20)
		m.buffer = b; m.visible_instance_count = n
