class_name Stunts
## Loops and corkscrews: a ribbon to drive on, its rails, legs, and the fences that lead to it. The shape comes from the rules.
const PAINT := { beach = ["#fff3dc", "#ff5a4f", "#ffc83d"], jungle = ["#e8d8a8", "#3f8f4a", "#ffb52e"], snow = ["#f4f8ff", "#2f7fe0", "#e2475a"], space = ["#2a3350", "#4fc3ff", "#bfeaff"], planet = ["#e9c9a0", "#1fa89a", "#ffb060"], world = ["#f6f3ea", "#d8283f", "#2c5fd6"], neon = ["#1c1738", "#ff3fa4", "#35e6ff"], reef = ["#cfeee6", "#1f9fae", "#ffd76a"] }
const DECK := """shader_type spatial; render_mode cull_disabled, shadows_disabled; uniform vec4 a : source_color; uniform vec4 b : source_color; uniform vec4 c : source_color; uniform float glow; uniform float clear9; varying float top;
void vertex() { top = COLOR.r; }
void fragment() { float far9 = smoothstep(3.0, 8.0, length(VERTEX)); if (clear9 * (1.0 - far9) > fract(52.98 * fract(dot(floor(FRAGCOORD.xy), vec2(.0671, .00584))))) discard; float x = UV.x, y = UV.y; float edge = smoothstep(.86, .87, abs(x)); float kerb = step(.5, fract(y * .5)); vec3 k = mix(a.rgb, b.rgb, kerb); float ch = step(.5, fract(y * .16 - TIME * 1.2 + abs(x) * .32)) * (1.0 - smoothstep(.5, .52, abs(x))) * smoothstep(.0, .04, .5 - abs(x)); vec3 road = mix(a.rgb * .34, vec3(.05), glow * .6); float seam = smoothstep(.97, .99, fract(y * .25)); road *= 1.0 - seam * .4; vec3 q = mix(road, c.rgb, ch * .85); q = mix(q, k, edge); q = mix(b.rgb * .55, q, top); ALBEDO = q; ROUGHNESS = mix(.55, .3, glow); METALLIC = .15; SPECULAR = .4; EMISSION = (c.rgb * ch * (.25 + glow * 1.5) + b.rgb * edge * kerb * glow * 1.6) * top; if (!FRONT_FACING) NORMAL = -NORMAL; }"""
## beside a loop, the part right in front of the camera goes see-through
static func clear9(q: Node3D, v: float) -> void:
	if q and q.has_meta("m"): (q.get_meta("m") as ShaderMaterial).set_shader_parameter("clear9", v)
static func make(L: Array, id: String, gfx: Gfx) -> Node3D:
	var root := Node3D.new(); var P: Array = PAINT.get(id, PAINT.world); var lit := id in ["space", "neon", "reef"]; var m := ShaderMaterial.new(); m.shader = Mats.shader("deck9", DECK); root.set_meta("m", m); m.set_shader_parameter("a", Color(P[0])); m.set_shader_parameter("b", Color(P[1])); m.set_shader_parameter("c", Color(P[2])); m.set_shader_parameter("glow", 1.0 if lit else 0.0); var steel := Race.col(P[1], .6, .35); if lit: steel.emission_enabled = true; steel.emission = Color(P[1]); steel.emission_energy_multiplier = .9
	for q: Dictionary in L:
		var A: Array = q.pts; var n := A.size() / 9; var w: float = q.w; var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var dist := 0.0; var row := [[-1.0, 0.0, 1.0], [-.9, .0, 1.0], [0.0, 0.0, 1.0], [.9, 0.0, 1.0], [1.0, 0.0, 1.0], [1.0, -.32, 0.0], [-1.0, -.32, 0.0], [-1.0, 0.0, 0.0]]; var last := Vector3(); var edge := [[], []]
		for i in n:
			var c := v(A, i, 0); var r := v(A, i, 3); var u := v(A, i, 6); if i: dist += c.distance_to(last)
			last = c; for e: Array in row: st.set_color(Color(e[2], 0, 0)); st.set_uv(Vector2(e[0], dist)); st.add_vertex(c + r * w * e[0] + u * e[1])
			edge[0].append(c - r * (w + .06) + u * .1); edge[1].append(c + r * (w + .06) + u * .1)
			var y0 := v(A, 0, 0).y; var g := i / float(n - 1)
			if q.k == "loop":
				if i in [int(n * .2), int(n * .27), int(n * .73), int(n * .8)]: var z := (1.0 if g < .5 else -1.0) * float(q.side); post(root, c + r * z * (w + .3), c.y - y0 + .4, steel)
			elif i % 8 == 4 and c.y - y0 > 2.0: for z in [-1.0, 1.0]: if r.y * z < .25: post(root, c + r * z * (w + .12), (c + r * z * w).y - y0 + .4, steel)
		var k := row.size(); for i in n - 1: for j in k - 1: var o := i * k + j; for z in [o, o + 1, o + k, o + 1, o + k + 1, o + k]: st.add_index(z)
		st.generate_normals(); var mi := MeshInstance3D.new(); mi.mesh = st.commit(); mi.material_override = m; root.add_child(mi); for e: Array in edge: root.add_child(pipe(e, .13, steel))
		for z: Array in q.walls: root.add_child(fence(z, P, lit))
	return root
static func v(a: Array, i: int, k: int) -> Vector3: return Vector3(a[i * 9 + k], a[i * 9 + k + 1], a[i * 9 + k + 2])
static func post(root: Node3D, top: Vector3, h: float, m: Material) -> void: var q := Race.solid(Race.cy_(.13, .2, h, 10), m, top - Vector3(0, h / 2, 0)); root.add_child(q)
static func pipe(L: Array, r: float, m: Material) -> MeshInstance3D:
	var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var N := 7; var side := Vector3.RIGHT
	for i in L.size():
		var d: Vector3 = ((L[mini(i + 1, L.size() - 1)] as Vector3) - (L[maxi(i - 1, 0)] as Vector3)).normalized(); side = (side - d * side.dot(d)).normalized(); var u := d.cross(side)
		for j in N + 1: var a := TAU * j / N; var e := side * cos(a) + u * sin(a); st.set_normal(e); st.add_vertex(L[i] + e * r)
	for i in L.size() - 1: for j in N: var o := i * (N + 1) + j; for z in [o, o + N + 1, o + 1, o + 1, o + N + 1, o + N + 2]: st.add_index(z)
	var q := MeshInstance3D.new(); q.mesh = st.commit(); q.material_override = m; return q
static func fence(a: Array, P: Array, lit: bool) -> MeshInstance3D:
	var st := SurfaceTool.new(); st.begin(Mesh.PRIMITIVE_TRIANGLES); var n := a.size() / 3; var d := 0.0; var last := Vector3(); var L := []
	for i in n: L.append(Vector3(a[i * 3], a[i * 3 + 1], a[i * 3 + 2]))
	for i in n:
		var p: Vector3 = L[i]; var f: Vector3 = (L[mini(i + 1, n - 1)] - L[maxi(i - 1, 0)]).normalized(); var s := f.cross(Vector3.UP).normalized() * .22; if i: d += p.distance_to(last)
		last = p; for e: Array in [[-1.0, -.4, 0.0], [-.8, .95, .8], [.8, .95, 1.0], [1.0, -.4, 1.8]]: st.set_uv(Vector2(d, e[1])); st.add_vertex(p + s * e[0] + Vector3(0, e[1], 0))
	for i in n - 1: for j in 3: var o := i * 4 + j; for z in [o, o + 1, o + 4, o + 1, o + 5, o + 4]: st.add_index(z)
	st.generate_normals(); var m := ShaderMaterial.new(); m.shader = Mats.shader("fence9", "shader_type spatial; render_mode cull_disabled; uniform vec4 a : source_color; uniform vec4 b : source_color; uniform float glow; void fragment() { float k = step(.5, fract(UV.x * .5 + abs(UV.y - .3) * .5 - TIME * .8)); ALBEDO = mix(a.rgb, b.rgb, k); EMISSION = b.rgb * k * glow; ROUGHNESS = .55; if (!FRONT_FACING) NORMAL = -NORMAL; }"); m.set_shader_parameter("a", Color(P[0])); m.set_shader_parameter("b", Color(P[1])); m.set_shader_parameter("glow", 1.3 if lit else .12); var q := MeshInstance3D.new(); q.mesh = st.commit(); q.material_override = m; return q
