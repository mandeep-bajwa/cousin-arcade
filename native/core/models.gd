class_name Models extends Node3D
## Real shapes for what used to be put together from blocks. They arrive in one list; the first of their own numbers says which shape it is.
var names: PackedStringArray; var mm: Array[MultiMesh] = []; var nodes: Array[MultiMeshInstance3D] = []; var host: Host; var id := 12; var m := ShaderMaterial.new()
const CODE := """shader_type spatial; render_mode cull_back;
uniform sampler2D aC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D aN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D bN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cC : source_color, filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cN : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D det : filter_linear_mipmap, repeat_enable; uniform vec3 aM; uniform vec3 bM; uniform vec3 cM;
varying vec3 lp; varying vec3 ln; varying vec3 wp; varying vec4 mt; varying flat vec4 own; varying float ao; varying vec3 pc; varying vec3 pt; varying vec3 sp; varying float tk;
float h29(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 camo(vec3 c, float k) { vec3 a = abs(ln); vec2 u = a.z > a.x && a.z > a.y ? sp.xy : a.y > a.x ? sp.xz : sp.zy; if (k < .5) return c; if (k < 1.5) { float q = texture(det, u * .22 + .3).r; return c * (q > .53 ? .55 : q < .4 ? 1.25 : 1.0); } if (k < 2.5) return c * (abs(fract(u.x * 2.6 + sin(u.y * 5.0) * .22) - .5) < .17 ? .42 : 1.0); if (k < 3.5) { float q = h29(floor(u * 7.0)); return c * (q < .3 ? .55 : q < .5 ? 1.4 : 1.0); } if (k < 4.5) { vec2 q = floor(vec2(u.x * 1.7 + u.y * 1.1, u.y * 1.9 - u.x * .8)); float f = h29(q + step(fract(u.x * 1.7 + u.y * 1.1), fract(u.y * 1.9 - u.x * .8)) * 7.0); return c * (f < .34 ? .5 : f < .55 ? 1.45 : 1.0); } if (k < 5.5) { float q = a.y > .5 ? sp.z : sp.y - .02; return abs(q) < .055 || abs(abs(q) - .1) < .018 ? vec3(.88, .86, .72) : c; } return c * (mod(floor(u.x * 4.5) + floor(u.y * 4.5), 2.0) < .5 ? .55 : 1.25); }
vec3 unpaint(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
void vertex() { vec4 k = CUSTOM1; tk = step(.5, k.a); pc = k.rgb * k.rgb; pt = unpaint(COLOR.rgb); sp = VERTEX * length(MODEL_MATRIX[1].xyz); own = INSTANCE_CUSTOM; mt = CUSTOM0; ao = UV.x; lp = VERTEX; ln = NORMAL; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
vec3 rel(vec3 c, vec3 k) { vec3 r = c / k; float l = dot(c, vec3(.3, .59, .11)) / dot(k, vec3(.3, .59, .11)); return mix(vec3(l), r, .3); }
vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy) * w.x + texture(t, p.xz) * w.y + texture(t, p.xy) * w.z; }
void fragment() {
	vec3 c = pc; float kind = floor(own.x / 64.0 + .01); if (tk > .5) c *= kind > .5 ? camo(pt, kind + .01) : pt; float g = mt.a * 255.0 / 40.0, r = mt.r, me = mt.g, lit = mt.b * 255.0 / 63.0; vec3 n = normalize(ln), w = pow(abs(n), vec3(6.0)); w /= w.x + w.y + w.z; vec3 b = vec3(0.0);
	float d1 = texture(det, lp.xy * .31 + lp.z * vec2(.27, .19)).r, d2 = texture(det, lp.xz * 1.3 + lp.y * vec2(.9, 1.1)).g;
	if (g > .5 && lit < .05) { vec4 k; if (g < 1.5) { c *= mix(vec3(1.0), rel(tri(bC, lp * .8, w).rgb, bM), .9); k = tri(bN, lp * .8, w); r = .72; } else if (g < 2.5) { c *= mix(vec3(1.0), rel(tri(aC, lp * .45, w).rgb, aM), .8); k = tri(aN, lp * .45, w); } else { c *= mix(vec3(1.0), rel(tri(cC, lp * .5, w).rgb, cM), .45); k = tri(cN, lp * .5, w); r = mix(r, .4 + k.b * .3, .5); }
		vec2 a = k.rg * 2.0 - 1.0; b = vec3(0.0, a.y, a.x) * w.x + vec3(a.x, 0.0, a.y) * w.y + vec3(a.x, a.y, 0.0) * w.z; b *= exp(-length(VERTEX) * .012) * (g < 2.5 ? .8 : .45); }
	float worn = smoothstep(.56, .74, d1 * .6 + d2 * .4) * (g > 2.5 ? .5 : .2); c = mix(c, c * .62 + .05, worn); c *= .9 + d1 * .2; float low = 1.0 - smoothstep(.1, 1.3, lp.y); c = mix(c, c * vec3(.62, .54, .44), low * .5 * step(.02, lp.y + .3));
	c *= mix(vec3(.36, .33, .4), vec3(1.0), ao); ALBEDO = c; ROUGHNESS = clamp(r + worn * .2, .05, 1.0); METALLIC = me; SPECULAR = .5; AO = ao; AO_LIGHT_AFFECT = .25; NORMAL = normalize((VIEW_MATRIX * vec4(mat3(MODEL_MATRIX) * (n * 1.0 + b), 0.0)).xyz);
	EMISSION = c * lit * 1.1 + c * max(own.z, 0.0) * .9; CLEARCOAT = g > 2.5 ? .35 : 0.0; CLEARCOAT_ROUGHNESS = .25;
}"""
func start(h: Host, dir: String, list: PackedStringArray, grain := ["concrete", "deck", "plate2"], id_ := 12) -> void:
	id = id_; host = h; names = list; m.shader = Mats.shader("models", CODE)
	var i := 0; for a: String in ["a", "b", "c"]: m.set_shader_parameter(a + "C", Mats.tex(grain[i] + "_c")); m.set_shader_parameter(a + "N", Mats.tex(grain[i] + "_n")); m.set_shader_parameter(a + "M", Mats.avg(grain[i])); i += 1
	m.set_shader_parameter("det", Mats.pic("detail"))
	for n in list:
		var r := MultiMesh.new(); r.transform_format = MultiMesh.TRANSFORM_3D; r.use_colors = true; r.use_custom_data = true; r.mesh = load(dir + n + ".res"); var q := MultiMeshInstance3D.new(); q.multimesh = r; q.material_override = m; q.physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF; add_child(q); mm.append(r); nodes.append(q)
func fill(k: float) -> void:
	var b := host.vm.floats("~%d %.4f" % [id, k]); var L: Array = []; L.resize(names.size()); for i in b.size() / 20: var j := int(b[i * 20 + 16] + .5) % 64; if j < 0 or j >= L.size(): continue
		if L[j] == null: L[j] = PackedFloat32Array()
		var a: PackedFloat32Array = L[j]; L[j] = null; a.append_array(b.slice(i * 20, i * 20 + 20)); L[j] = a
	for j in L.size():
		var r := mm[j]; nodes[j].visible = L[j] != null; if L[j] == null: r.visible_instance_count = 0; continue
		var a: PackedFloat32Array = L[j]; var n := a.size() / 20; if r.instance_count < n: r.instance_count = 0; r.instance_count = nearest_po2(n + 3)
		var x := AABB(Vector3(a[3], a[7], a[11]), Vector3.ZERO); for i in range(1, n): x = x.expand(Vector3(a[i * 20 + 3], a[i * 20 + 7], a[i * 20 + 11])) # how near the nearest is decides how finely they are drawn
		nodes[j].custom_aabb = x.grow(r.mesh.get_aabb().get_longest_axis_size()); a.resize(r.instance_count * 20); r.buffer = a; r.visible_instance_count = n
