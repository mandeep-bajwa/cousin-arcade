class_name Rain extends MultiMeshInstance3D
## Rain or snow around the camera, moved by the graphics card alone. kind 0 rain, 1 snow, 2 drifting ash. amount follows the particle setting.
const N := [2600, 2200, 700]; var kind := 0; var gfx: Gfx; var amount := 1.0
func start(g: Gfx, k: int, a := 1.0, box := Vector3(46, 26, 46), wind := Vector3(2.5, 0, 1.0), tint := Color(.75, .85, 1.0), sc := 1.0) -> void:
	gfx = g; kind = k; amount = a; var m := ShaderMaterial.new()
	m.shader = Mats.shader("rain%d" % k, "shader_type spatial; render_mode unshaded, depth_draw_never, cull_disabled, shadows_disabled, world_vertex_coords, " + ("blend_mix" if k else "blend_add") + ";" + """
uniform float sc = 1.0; uniform vec3 box; uniform vec3 wind; uniform vec3 tint; varying vec2 q; varying flat float fade; varying flat float hot;
vec3 h3(float n) { return fract(sin(vec3(n * 12.9898, n * 78.233, n * 37.719)) * vec3(43758.5453, 22578.1459, 19642.3490)); }
void vertex() { float id = float(INSTANCE_ID); vec3 r = h3(id + 1.0), r2 = h3(id + 733.0); vec3 vel = """ + ["vec3(wind.x, -21.0 - r2.x * 6.0, wind.z)", "vec3(wind.x * .5, -1.6 - r2.x * 1.1, wind.z * .5)", "vec3(wind.x * .4, .5 + r2.x * .7, wind.z * .4)"][k] + """; vel *= sc; vec3 c = CAMERA_POSITION_WORLD; vec3 p = r * box + vel * mod(TIME, 1000.0); """ + ("" if k == 0 else "p.x += sin(TIME * (.6 + r2.y) + id) * .5; p.z += cos(TIME * (.5 + r2.z) + id * 2.0) * .5; ") + """p = mod(p - c, box) - box * .5 + c; q = UV * 2.0 - 1.0; vec3 d = normalize(vel), to = p - c; float l = length(to);
	""" + ("vec3 s = normalize(cross(d, to)); VERTEX = p + s * q.x * (.006 + l * .0009) + d * q.y * (.34 + r2.y * .3);" if k == 0 else "VERTEX = p + (INV_VIEW_MATRIX[0].xyz * q.x + INV_VIEW_MATRIX[1].xyz * q.y) * %s * sqrt(sc) * (.6 + r2.y);" % (".034" if k == 1 else ".028")) + """
	hot = r2.z; vec3 e = abs(p - c) / (box * .5); fade = (1.0 - smoothstep(.7, 1.0, max(e.x, max(e.y, e.z)))) * smoothstep(1.0 * sc, 3.5 * sc, l); }
void fragment() { """ + ["float a = (1.0 - abs(q.x)) * (1.0 - q.y * q.y); ALBEDO = tint * a * fade * .16; ALPHA = 1.0;", "float a = smoothstep(1.0, .3, length(q)); ALBEDO = tint; ALPHA = a * fade * .85;", "float a = smoothstep(1.0, .2, length(q)); ALBEDO = mix(vec3(.05, .045, .045), tint, step(.72, hot)); ALPHA = a * fade * .8;"][k] + " }")
	m.set_shader_parameter("sc", sc); m.set_shader_parameter("box", box); m.set_shader_parameter("wind", wind); m.set_shader_parameter("tint", Vector3(tint.r, tint.g, tint.b)); var qm := QuadMesh.new(); qm.size = Vector2(2, 2); qm.material = m; var mm := MultiMesh.new(); mm.transform_format = MultiMesh.TRANSFORM_3D; mm.mesh = qm; mm.instance_count = N[k]; for i in N[k]: mm.set_instance_transform(i, Transform3D())
	multimesh = mm; custom_aabb = AABB(Vector3(-4000, -1000, -4000), Vector3(8000, 2000, 8000)); cast_shadow = SHADOW_CASTING_SETTING_OFF; fit(); gfx.changed.connect(fit)
func fit() -> void: var f: float = gfx.v.fx; multimesh.visible_instance_count = int(N[kind] * amount * f * f)
func _exit_tree() -> void: if gfx and gfx.changed.is_connected(fit): gfx.changed.disconnect(fit)
