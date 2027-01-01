class_name Blasts extends MultiMeshInstance3D
## Explosions filmed from a simulation and played back: fire that turns into smoke. Made once, used by every game.
const CAP := 48; const LIFE := [1.2, 1.4, 1.5, 2.2]; var L: Array = []; var m := ShaderMaterial.new(); var buf := PackedFloat32Array(); var speed := 1.0
const CODE := "shader_type spatial; render_mode unshaded, blend_premul_alpha, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled; uniform sampler2D t : source_color, filter_linear_mipmap; uniform sampler2D dp : hint_depth_texture, repeat_disable, filter_nearest; uniform vec3 lit = vec3(1.0); uniform float fire = 2.3; varying vec4 d; varying vec3 c; varying float far;
void vertex() { d = INSTANCE_CUSTOM; c = COLOR.rgb; float s = length(MODEL_MATRIX[0].xyz); vec3 o = MODEL_MATRIX[3].xyz; vec3 r = INV_VIEW_MATRIX[0].xyz, u = INV_VIEW_MATRIX[1].xyz, z = INV_VIEW_MATRIX[2].xyz; float g = .72 + .28 * smoothstep(0.0, .35, d.x); vec3 w = o + (r * VERTEX.x * sign(d.z - .5) + u * VERTEX.y) * s * g + z * s * .3; vec4 v = VIEW_MATRIX * vec4(w, 1.0); far = -v.z; POSITION = PROJECTION_MATRIX * v; }
vec4 cell(float i, float n, vec2 uv, vec2 q) { vec2 a = vec2(mod(i, n), floor(i / n)); return texture(t, (q + (a + clamp(uv, .01, .99)) / n) * .5); }
void fragment() { float k = d.y, n = k > 2.5 ? 8.0 : 5.0, top = n * n - 1.0, f = clamp(d.x, 0.0, .999) * top, a = floor(f); vec2 q = vec2(mod(k, 2.0), floor(k * .5)); vec4 x = mix(cell(a, n, UV, q), cell(min(top, a + 1.0), n, UV, q), f - a); float l = dot(x.rgb, vec3(.5, .4, .1)), h = smoothstep(.12, .6, l) * step(k, 2.5) * smoothstep(1.0, .55, d.x);
float al = x.a * smoothstep(1.0, .45, d.x) * d.w * mix(.8, 1.0, h); 
#if CURRENT_RENDERER == RENDERER_COMPATIBILITY
vec4 z = INV_PROJECTION_MATRIX * vec4(vec3(SCREEN_UV, texture(dp, SCREEN_UV).r) * 2.0 - 1.0, 1.0);
#else
vec4 z = INV_PROJECTION_MATRIX * vec4(SCREEN_UV * 2.0 - 1.0, texture(dp, SCREEN_UV).r, 1.0);
#endif
al *= clamp((-z.z / z.w - far) * 3.0 + .4, 0.0, 1.0); vec3 o = mix((x.rgb * 1.5 + vec3(.16, .145, .135)) * lit, x.rgb * c * fire, h); ALBEDO = o * al; ALPHA = al * (1.0 - h * .35); }"
func start(pic: String) -> void:
	m.shader = Mats.shader("blasts", CODE); m.set_shader_parameter("t", load(pic)); m.render_priority = 31; var q := QuadMesh.new(); q.size = Vector2.ONE; q.material = m; var r := MultiMesh.new(); r.transform_format = MultiMesh.TRANSFORM_3D; r.use_colors = true; r.use_custom_data = true; r.mesh = q; r.instance_count = CAP; r.visible_instance_count = 0; multimesh = r; custom_aabb = AABB(Vector3.ONE * -2000, Vector3.ONE * 4000); cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; buf.resize(CAP * 20)
## kind: 0 a rolling fireball, 1 a hard blast with black smoke, 2 a big round one, 3 only smoke
func add(at: Vector3, size: float, kind := -1, tint := Color.WHITE, life := 1.0, solid := 1.0) -> void:
	if L.size() >= CAP: L.pop_front()
	if kind < 0: kind = randi() % 3
	L.append([at, size, kind, 0.0, LIFE[kind] * life * randf_range(.9, 1.15), randf(), tint, solid])
func _process(dt: float) -> void:
	if L.is_empty() and multimesh.visible_instance_count == 0: return
	for e: Array in L: e[3] += minf(dt, .05) * speed / e[4]
	L = L.filter(func(e: Array) -> bool: return e[3] < 1.0); var V := get_viewport().get_camera_3d(); if V: var f := V.global_basis.z; L.sort_custom(func(a: Array, b: Array) -> bool: return a[0].dot(f) < b[0].dot(f))
	var i := 0; for e: Array in L:
		var p: Vector3 = e[0]; var s: float = e[1]; var c: Color = e[6]; var R: Array = [s, 0, 0, p.x, 0, s, 0, p.y + e[3] * s * .12, 0, 0, s, p.z, c.r, c.g, c.b, 1, e[3], e[2], e[5], e[7]]; for j in 20: buf[i + j] = R[j]
		i += 20
	multimesh.buffer = buf; multimesh.visible_instance_count = L.size()
