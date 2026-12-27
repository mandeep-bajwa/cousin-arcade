class_name Shapes extends Node3D
## The simple shapes everything is made of: a few meshes, drawn many times over from the lists the game keeps.
var mats: Array = []; var mm: Array[MultiMesh] = []; var live: bool; var first: int; var host: Host; var nodes: Array[MultiMeshInstance3D] = []
const HEAD := """shader_type spatial; render_mode cull_%s;
varying vec3 wp; varying vec3 wn; varying flat vec4 own; varying float ao;
uniform sampler2D aC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D aN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D det : filter_linear_mipmap, repeat_enable; uniform vec3 aM; uniform vec3 bM; uniform vec3 cM;
uniform float rough = .8; uniform float shine = .3; uniform float round_ = 0.0; uniform float coat = 0.0;
vec3 rel(vec3 c, vec3 m) { vec3 r = c / m; float l = dot(c, vec3(.3, .59, .11)) / dot(m, vec3(.3, .59, .11)); return mix(vec3(l), r, .3); }
vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy) * w.x + texture(t, p.xz) * w.y + texture(t, p.xy) * w.z; }
vec3 unpaint(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
void vertex() {
	vec3 s2 = vec3(dot(MODEL_MATRIX[0].xyz, MODEL_MATRIX[0].xyz), dot(MODEL_MATRIX[1].xyz, MODEL_MATRIX[1].xyz), dot(MODEL_MATRIX[2].xyz, MODEL_MATRIX[2].xyz)); s2 = max(s2, vec3(1e-8));
	if (round_ > 0.0) { vec3 s = sqrt(s2); float r = min(round_, .22 * min(s.x, min(s.y, s.z))); vec3 k = r / s; VERTEX = sign(VERTEX) * (vec3(.5) - k) + NORMAL * k; }
	NORMAL = normalize(NORMAL / %s); own = INSTANCE_CUSTOM; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * (NORMAL%s)); COLOR.rgb = unpaint(COLOR.rgb);
}
"""
const BODY := """void fragment() {
	vec3 c = COLOR.rgb; float r = rough; float kind = own.x; vec3 n = NORMAL; float cc = coat;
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
	host = h; first = id0; live = moving; var fine := 1.0; var S := SphereMesh.new(); S.radius = 1; S.height = 2; S.radial_segments = 28 if moving else 18; S.rings = 14 if moving else 9; var C := CylinderMesh.new(); C.top_radius = 1; C.bottom_radius = 1; C.height = 1; C.radial_segments = 24 if moving else 14; C.rings = 0; var H := SphereMesh.new(); H.radius = 1; H.height = 1; H.is_hemisphere = true; H.radial_segments = 28; H.rings = 10; var K := CylinderMesh.new(); K.top_radius = 0; K.bottom_radius = 1; K.height = 1; K.radial_segments = 14; K.rings = 0
	var M := [S, C, cube(moving), H, K, ring()]; if fine < 1: return
	for i in 6:
		var m := MultiMesh.new(); m.transform_format = MultiMesh.TRANSFORM_3D; m.use_colors = true; m.use_custom_data = true; m.mesh = M[i]; mm.append(m); var q := MultiMeshInstance3D.new(); q.multimesh = m; q.custom_aabb = AABB(Vector3(-4000, -200, -4000), Vector3(8000, 600, 14000)); q.extra_cull_margin = 10; nodes.append(q); add_child(q); q.physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF
		if i == 5: var k := ShaderMaterial.new(); var s := Shader.new(); s.code = "shader_type spatial; render_mode unshaded, cull_disabled, blend_mix, depth_draw_never; void fragment() { ALBEDO = mix(COLOR.rgb / 12.92, pow((COLOR.rgb + .055) / 1.055, vec3(2.4)), step(.04045, COLOR.rgb)) * 1.6; ALPHA = .95; }"; k.shader = s; q.material_override = k; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		else:
			var k := ShaderMaterial.new(); k.shader = shader(i == 3, moving) if not o.get("ice", false) else glass(); if o.get("ice", false): q.material_override = k; k.set_shader_parameter("round_", .05 if i == 2 else 0.0); q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; mats.append(k); continue
			 for a: Array in [["a", o.get("grain", ["concrete", "deck", "plate2"])[0]], ["b", o.get("grain", ["concrete", "deck", "plate2"])[1]], ["c", o.get("grain", ["concrete", "deck", "plate2"])[2]]]: k.set_shader_parameter(a[0] + "C", Mats.tex(a[1] + "_c")); k.set_shader_parameter(a[0] + "N", Mats.tex(a[1] + "_n")); k.set_shader_parameter(a[0] + "M", Mats.avg(a[1]))
			k.set_shader_parameter("det", Mats.pic("detail")); k.set_shader_parameter("rough", (.42 if i != 2 else .5) if moving else .85); k.set_shader_parameter("shine", .5 if moving else .25); k.set_shader_parameter("coat", .55 if moving and i != 2 else .25 if moving else 0.0); k.set_shader_parameter("round_", (.05 if moving else .07) if i == 2 else 0.0); q.material_override = k; mats.append(k)
func fill(k: float) -> void:
	for i in 6:
		var b := host.vm.floats("~%d %.4f" % [first + i, k]); var n := b.size() / 20; var m := mm[i]; nodes[i].visible = n > 0; if n == 0: m.visible_instance_count = 0; continue
		if m.instance_count < n or not live: m.instance_count = 0; m.instance_count = n if not live else nearest_po2(n + 32)
		if b.size() < m.instance_count * 20: b.resize(m.instance_count * 20)
		m.buffer = b; m.visible_instance_count = n
