class_name Race extends Node3D
## Draws a running match from the numbers in OUT and the messages that come with it.
const CS := 41; const SK := ["mis", "heat", "blue", "bomb", "pel", "mini", "big", "anchor"]; const DK := ["banana", "fish", "snow", "slime", "zap", "wrap", "fire", "worm"]; const IK := ["laser", "heat", "blue", "bomb", "spread", "mini", "big", "anchor", "speed", "armor", "inv"]
const BULLET := { beach = Color(1.9, .22, .05), jungle = Color(2.6, .55, .08), snow = Color(1.7, .16, .05), world = Color(2.4, .5, .06), planet = Color(.5, 2.0, 2.2), space = Color(2.9, 1.05, .12), neon = Color(2.9, 1.15, .1), reef = Color(2.9, .9, .08) }
var W: Dictionary; var me := 0; var V: Array = []; var cam: Camera3D; var gfx: Gfx; var host: Host; var place: Place; var snd: Sound; var S := {}; var t := 0.0; var bang := Blasts.new()
var movers := []; var beasts := []; var shots := {}; var drops := {}; var tr := []; var tm := []; var items := []; var ib: MultiMesh; var ir: MultiMesh; var kinds := ""; var skids: MultiMesh; var ski := 0; var zone: MeshInstance3D; var flash: OmniLight3D; var smoke: MultiMesh; var fire: MultiMesh; var anch := []
var yaw := 0.0; var cy := 0.0; var snap := true; var bk := false; var shake := 0.0; var fv := 0.0; var dmg := 0.0; var pod: Podium; var deck: Node3D; var ride := 0.0; var F: PackedFloat32Array
static func thing(n: String) -> Node3D: var m := Rider.load_(n); Rider.dress(m); return m
func setup(w: Dictionary, h: Host, p: Place, g: Gfx, c: Camera3D, sn: Sound) -> void:
	W = w; host = h; place = p; gfx = g; cam = c; snd = sn; me = int(w.me)
	Rider.coats_ = [0, 0, 5, 7, 10 if int(gfx.v.ao) > 3 else 8][clampi(int(gfx.v.shadow), 0, 4)]
	for i in w.cars.size(): var r := Rider.new(); add_child(r); r.setup(host, w.cars[i], i == me); V.append(r); anch.append(anchor()); if w.id == "reef": r.air()
		await get_tree().process_frame
	for m: Array in w.move:
		var n: Node3D
		if m[0] == "gate": n = gate(m[5]); n.position = Vector3(m[6], m[7], m[8]); n.rotation.y = m[4]
		elif m[0] == "geyser": n = vent(); n.position = Vector3(m[6], m[7], m[8])
		else: n = thing("mv-" + str(m[1]))
		add_child(n); var core: Node = n.find_child("core", true, false); movers.append([n, m, core, n.find_children("leg*", "", true, false), core.get_parent().get_children() if core and m[1] == "devil" else []])
	for b: Array in w.beasts: var n := thing("bs-" + str(b[0])); var X := Rider.extras(n, "bs-" + str(b[0])); n.position = Vector3(b[1], b[2] + float(X.get("lift", 0)), b[3]); n.rotation.y = b[4]; add_child(n); beasts.append([n, b, X, n.find_child("arm", true, false)])
	deck = Stunts.make(w.get("stunts", []), str(w.id), gfx); add_child(deck); add_child(bang); bang.start("res://art/fx/blast.png"); pickups(); marks(); smoke = cloud(1000, false); fire = cloud(1200, true)
	if not w.race: zone = MeshInstance3D.new(); var cm := CylinderMesh.new(); cm.top_radius = 1; cm.bottom_radius = 1; cm.height = 14; cm.radial_segments = 90; cm.cap_top = false; cm.cap_bottom = false; zone.mesh = cm; var k := StandardMaterial3D.new(); k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; k.albedo_color = Color(1.6, .3, .5, .24); k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.blend_mode = BaseMaterial3D.BLEND_MODE_ADD; k.cull_mode = BaseMaterial3D.CULL_DISABLED; zone.material_override = k; zone.position.y = 6; zone.visible = false; add_child(zone)
	flash = OmniLight3D.new(); flash.omni_range = 34; flash.light_energy = 0; add_child(flash)
	for i in 40: var q := MeshInstance3D.new(); var c2 := CylinderMesh.new(); c2.top_radius = 1; c2.bottom_radius = 1; c2.height = 1; c2.radial_segments = 6; q.mesh = c2; var k := StandardMaterial3D.new(); k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; k.blend_mode = BaseMaterial3D.BLEND_MODE_ADD; k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; q.material_override = k; q.visible = false; q.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; add_child(q); tm.append(q)
static func glow(c: Color, a := 1.0) -> StandardMaterial3D: var k := StandardMaterial3D.new(); k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; k.albedo_color = c; if a < 1.0: k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.albedo_color.a = a; k.blend_mode = BaseMaterial3D.BLEND_MODE_ADD; k.cull_mode = BaseMaterial3D.CULL_DISABLED
	return k
static func solid(m: Mesh, k: Material, p := Vector3(), r := Vector3()) -> MeshInstance3D: var q := MeshInstance3D.new(); q.mesh = m; q.material_override = k; q.position = p; q.rotation = r; return q
static func bx(x: float, y: float, z: float) -> BoxMesh: var b := BoxMesh.new(); b.size = Vector3(x, y, z); return b
static func cy_(a: float, b: float, h: float, n := 16) -> CylinderMesh: var c := CylinderMesh.new(); c.top_radius = a; c.bottom_radius = b; c.height = h; c.radial_segments = n; return c
static func col(c: String, me_ := 0.0, ro := .7) -> StandardMaterial3D: var k := StandardMaterial3D.new(); k.albedo_color = Color(c); k.metallic = me_; k.roughness = ro; return k
func gate(w: float) -> Node3D:
	var g := Node3D.new(); for s in [-1, 1]: g.add_child(solid(bx(.5, 1.9, .5), col("#2a3048", .9, .3), Vector3(s * w / 2, .9, 0)))
	var b := Node3D.new(); b.name = "beam"; g.add_child(b); for y in [.35, .8]: b.add_child(solid(cy_(.07, .07, w, 8), glow(Color(3, .3, .5)), Vector3(0, y, 0), Vector3(0, 0, PI / 2))); b.add_child(solid(bx(w, .55, .01), glow(Color(1, .1, .2), .25), Vector3(0, y, 0)))
	return g
func vent() -> Node3D: var g := Node3D.new(); g.add_child(solid(cy_(1.45, 2.7, .55, 22), col("#6d2f2c", 0, .95), Vector3(0, .07, 0))); g.add_child(solid(cy_(1.05, 1.05, .05, 18), glow(Color(2.4, 1.2, .5)), Vector3(0, .36, 0))); return g
func anchor() -> Array: var n := thing("anchor"); n.visible = false; add_child(n); var m := MultiMesh.new(); m.transform_format = MultiMesh.TRANSFORM_3D; var o := TorusMesh.new(); o.inner_radius = .065; o.outer_radius = .135; o.rings = 10; o.ring_segments = 6; o.material = col("#59616f", .9, .3); m.mesh = o; m.instance_count = 12; var q := MultiMeshInstance3D.new(); q.multimesh = m; q.visible = false; q.custom_aabb = AABB(Vector3(-900, -200, -900), Vector3(1800, 500, 1800)); add_child(q); return [n, q, false, Vector3()]
func pickups() -> void:
	var n: int = W.items.size(); if n == 0: return
	var sp := SphereMesh.new(); sp.radius = .95; sp.height = 1.9; var k := ShaderMaterial.new(); k.shader = Mats.shader("item", "shader_type spatial; render_mode depth_draw_never, shadows_disabled, specular_schlick_ggx; void fragment() { float f = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 2.5); ALBEDO = vec3(.8, .95, 1.0); ROUGHNESS = .04; SPECULAR = .9; EMISSION = vec3(.35, .75, 1.0) * f * .8; ALPHA = .1 + f * .6; }"); sp.material = k; ib = mm(sp, n)
	var to := TorusMesh.new(); to.inner_radius = .93; to.outer_radius = 1.07; to.rings = 30; to.ring_segments = 8; var rk := StandardMaterial3D.new(); rk.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; rk.vertex_color_use_as_albedo = true; to.material = rk; ir = mm(to, n, true)
	for i in n: ir.set_instance_color(i, Color(.9, 2.2, 1.2) if W.items[i][3] else Color(2.4, 1.5, .4)); var s := Sprite3D.new(); s.billboard = BaseMaterial3D.BILLBOARD_ENABLED; s.pixel_size = 1.75 / 256.0; s.shaded = false; s.visible = false; s.alpha_cut = SpriteBase3D.ALPHA_CUT_DISCARD; add_child(s); items.append([s, 0.0, Vector3(W.items[i][0], W.items[i][1], W.items[i][2])])
func mm(m: Mesh, n: int, c := false) -> MultiMesh: var q := MultiMesh.new(); q.transform_format = MultiMesh.TRANSFORM_3D; q.use_colors = c; q.mesh = m; q.instance_count = n; var i := MultiMeshInstance3D.new(); i.multimesh = q; i.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; i.custom_aabb = AABB(Vector3(-900, -300, -900), Vector3(1800, 700, 1800)); add_child(i); return q
func cloud(n: int, hot: bool) -> MultiMesh:
	var q := QuadMesh.new(); q.size = Vector2(2, 2); var m := Look.cloud(hot, gfx.gl); q.material = m
	var r := MultiMesh.new(); r.transform_format = MultiMesh.TRANSFORM_3D; r.use_colors = true; r.use_custom_data = true; r.mesh = q; r.instance_count = n; var i := MultiMeshInstance3D.new(); i.multimesh = r; i.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; i.custom_aabb = AABB(Vector3(-900, -300, -900), Vector3(1800, 700, 1800)); add_child(i); return r
func marks() -> void:
	var a := ArrayMesh.new(); var A := []; A.resize(Mesh.ARRAY_MAX); A[Mesh.ARRAY_VERTEX] = PackedVector3Array([Vector3(0, 0, 0), Vector3(1, 0, 0), Vector3(0, 0, 1), Vector3(1, 0, 1)]); A[Mesh.ARRAY_INDEX] = PackedInt32Array([0, 1, 2, 2, 1, 3]); a.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A)
	var k := StandardMaterial3D.new(); k.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; k.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA; k.vertex_color_use_as_albedo = true; k.cull_mode = BaseMaterial3D.CULL_DISABLED; k.render_priority = 2; a.surface_set_material(0, k); skids = mm(a, 900, true)
func shell(k: String) -> Node3D:
	var g := Node3D.new(); match k:
		"pel": var c := CapsuleMesh.new(); c.radius = .07; c.height = .85; g.add_child(solid(c, glow(Color(2.4, 1.9, 1)), Vector3(), Vector3(PI / 2, 0, 0)))
		"bomb": var s := SphereMesh.new(); s.radius = .45; s.height = .9; g.add_child(solid(s, col("#23252f", .5, .25))); g.add_child(solid(cy_(.12, .12, .2, 10), col("#59616f", .9, .3), Vector3(0, .45, 0))); var f := SphereMesh.new(); f.radius = .1; f.height = .2; g.add_child(solid(f, glow(Color(3, 2, .5)), Vector3(0, .62, 0)))
		"mini", "big": var s := SphereMesh.new(); s.radius = .38; s.height = .76; var c := Color(1, 2.6, 1.4) if k == "mini" else Color(2.6, 1.1, 1.7); g.add_child(solid(s, glow(c))); var o := TorusMesh.new(); o.inner_radius = .55; o.outer_radius = .65; g.add_child(solid(o, glow(Color(2, 2, 2)), Vector3(), Vector3(.6, .4, 0)))
		"anchor": var a := thing("anchor"); a.scale = Vector3.ONE * .65; a.rotation.x = PI / 2; g.add_child(a)
		_:
			var c := { mis = "#e33b4b", heat = "#ff8a2b", blue = "#3f8cff" }[k] as String; var z := 1.35 if k == "blue" else 1.0; var r := Vector3(PI / 2, 0, 0); g.add_child(solid(cy_(.16 * z, .16 * z, .95 * z, 14), col("#f3f1ea", .1, .3), Vector3(), r)); g.add_child(solid(cy_(0, .16 * z, .42 * z, 14), col(c, .1, .3), Vector3(0, 0, .68 * z), r)); g.add_child(solid(cy_(.17 * z, .17 * z, .14 * z, 14), col(c, .1, .3), Vector3(0, 0, -.25 * z), r))
			for i in 4: g.add_child(solid(bx(.03, .3 * z, .3 * z), col(c, .1, .3), Vector3(sin(i * PI / 2) * .24 * z, cos(i * PI / 2) * .24 * z, -.42 * z), Vector3(0, 0, -i * PI / 2)))
	if W.id == "reef" and k in ["mis", "heat", "blue"]: for q in g.get_children(): q.free()
		torpedo(g, k)
	return g
## under water the missiles are torpedoes: long, dark, with a turning screw
func torpedo(g: Node3D, k: String) -> void:
	var z := 1.4 if k == "blue" else 1.1; var c: String = { mis = "#e33b4b", heat = "#ff8a2b", blue = "#3f8cff" }[k]; var r := Vector3(PI / 2, 0, 0); g.add_child(solid(cy_(.23 * z, .23 * z, 1.5 * z, 18), col("#4a5a50", .7, .35), Vector3(), r)); var s := SphereMesh.new(); s.radius = .23 * z; s.height = .5 * z; g.add_child(solid(s, col(c, .2, .3), Vector3(0, 0, .75 * z))); g.add_child(solid(cy_(.235 * z, .235 * z, .1 * z, 18), glow(Color(c) * 2.2), Vector3(0, 0, .45 * z), r)); g.add_child(solid(cy_(.23 * z, .08 * z, .5 * z, 18), col("#3a463f", .7, .35), Vector3(0, 0, -.98 * z), r))
	for i in 4: g.add_child(solid(bx(.03, .34 * z, .26 * z), col(c, .2, .35), Vector3(sin(i * PI / 2) * .24 * z, cos(i * PI / 2) * .24 * z, -.9 * z), Vector3(0, 0, -i * PI / 2)))
	var p := Node3D.new(); p.name = "screw"; p.position.z = -1.26 * z; g.add_child(p)
	for i in 3: p.add_child(solid(bx(.1 * z, .4 * z, .03), col("#c9a24a", .95, .25), Vector3(sin(i * TAU / 3) * .16 * z, cos(i * TAU / 3) * .16 * z, 0), Vector3(0, .5, -i * TAU / 3)))

func act(c: Array) -> void:
	match c[0]:
		"blast": bang.add(Vector3(c[1], c[2], c[3]), c[4], int(c[5]), Color(c[6]))
		"trace": tr.append([Vector3(c[1], c[2], c[3]), c[4], c[5], c[6], int(c[7]), 0.0]); if tr.size() > 40: tr.pop_front()
		"skid": for i in range(0, c[1].size(), 14): mark(c[1], i)
		"flash": flash.position = Vector3(c[1], c[2], c[3]); flash.light_color = Color(c[5]); flash.light_energy = 14.0 * float(c[4])
		"shake": shake = maxf(shake, c[1])
		"podium": pod = Podium.new(); add_child(pod); pod.start(host, W, c[1], c[2], cam); for r: Rider in V: r.visible = false; r.tag.visible = false
		"cheer": if pod: pod.cheer(c[1], int(c[2]))
		"dmg": dmg = maxf(dmg, c[1])
		"hurt": V[int(c[1])].hit = 1.0
		"items": var s: String = c[1]; for i in s.length(): if s[i] != "-" and (kinds == "" or kinds[i] != s[i]): items[i][0].texture = load("res://art/icon/%s-halo.webp" % (("torp-" if str(W.id) == "reef" and IK[s.unicode_at(i) - 97] in ["mis", "heat", "blue"] else "") + IK[s.unicode_at(i) - 97])); items[i][1] = 0.0 if kinds == "" or kinds[i] == "-" else items[i][1]
			kinds = s
func mark(a: Array, i: int) -> void:
	var l0 := Vector3(a[i], a[i + 1], a[i + 2]); var r0 := Vector3(a[i + 3], a[i + 4], a[i + 5]); var l1 := Vector3(a[i + 7], a[i + 8], a[i + 9]); var x := r0 - l0; var z := l1 - l0; skids.set_instance_transform(ski, Transform3D(x, Vector3.UP, z, l0)); skids.set_instance_color(ski, Color(.05, .045, .05, a[i + 13])); ski = (ski + 1) % 900

func frame(o: PackedFloat32Array, dt: float) -> void:
	if pod:
		F = o; t += dt; pod.frame(t, dt); snd.engines([], dt); snd.ear = cam.global_transform; world(dt); shots_(dt); pick(dt); tracers(dt); place.tick(t, dt, F[9], int(F[10])); smoke.buffer = host.vm.floats("@0 %f" % dt); fire.buffer = host.vm.floats("@1 %f" % dt); flash.light_energy = 0.0; for q: Array in anch: q[0].visible = false; q[1].visible = false
		return
	F = o; t += dt; var mt := F[0]; var nc := int(F[2]); var focus := int(F[7]); var over := F[8] > .5; var back := F[12] > .5; var P := cam.position; var near := []
	for i in nc:
		var r: Rider = V[i]; var k := 16 + i * CS; var inside: bool = i == me and int(S.view) == 2 and not back and not over and r.side == null; var vis := r.pose(F, k, t, dt, inside); var d := Vector2(F[k] - P.x, F[k + 2] - P.z).length(); r.tag.visible = vis and i != me and d < 90 and d > 5; r.tag.pixel_size = .0068 * clampf(d / 16.0, .4, 1.7); r.tag.global_position = Vector3(F[k], F[k + 1] + 2.9 * maxf(.6, r.sz), F[k + 2])
		r.line.visible = vis and not over and mt > -4.0 and (i == me or d < 60); if r.side: r.line.position = r.side.position + r.guns.position + Vector3(0, .1, 0)
		else: r.line.position = Vector3(r.pivot.x, r.pivot.y + .1, r.pivot.z * .2)
		r.line.rotation.y = F[k + 11]; haul(i, k, r); if vis and F[k + 25] <= 0.0: near.append([0.0 if i == me else d + 4.0, r.id, F[k + 4], F[k + 18], F[k + 14], F[k + 9] > .5])
	near.sort_custom(func(a: Array, b: Array) -> bool: return a[0] < b[0]); snd.engines(near.slice(0, 4) if F[11] < .5 else [], dt)
	if over: circle(focus, dt)
	else: look(16 + me * CS, V[me], dt, back)
	snd.ear = cam.global_transform; world(dt); shots_(dt); pick(dt); tracers(dt); place.tick(t, dt, F[9], int(F[10])); if zone: zone.visible = F[1] < float(W.R) - .5; zone.scale = Vector3(F[1], 1, F[1])
	smoke.buffer = host.vm.floats("@0 %f" % dt); fire.buffer = host.vm.floats("@1 %f" % dt); flash.light_energy = maxf(0, flash.light_energy - dt * 50.0); dmg = maxf(0, dmg - dt * 1.6)
func haul(i: int, k: int, r: Rider) -> void:
	var a: Array = anch[i]; if F[k + 22] <= 0.0 or F[k + 25] > 0.0 or F[k + 27] > .5: a[0].visible = false; a[1].visible = false; a[2] = false; return
	var y := F[k + 3]; var b := Vector3(F[k] - sin(y) * 1.3 * r.sz, F[k + 1] + .5, F[k + 2] - cos(y) * 1.3 * r.sz); if not a[2]: a[2] = true; a[3] = b - Vector3(sin(y), 0, cos(y)) * 3
	var d: Vector3 = a[3] - b; d.y = 0; d = d.normalized() if d.length() > .01 else Vector3.BACK; var p := b + d * 3.2; var h: Variant = host.js("wprobe", [p.x, p.z]); p.y = float(h) + .25 if h != null and h > -40.0 else F[k + 1]; a[3] = p; var A := atan2(d.x, d.z); a[0].position = p; a[0].basis = Basis(Vector3.UP, A) * Basis(Vector3.RIGHT, 1.15); a[0].visible = true; a[1].visible = true
	for j in 12: var f := (j + .5) / 12.0; a[1].multimesh.set_instance_transform(j, Transform3D(Basis.from_euler(Vector3(1.57 if j % 2 else 0.0, A + 1.57, 0)).scaled_local(Vector3(1.5, 1, 1)), Vector3(lerpf(b.x, p.x, f), lerpf(b.y, p.y + .45, f) - sin(f * PI) * .2, lerpf(b.z, p.z, f))))
func look(k: int, r: Rider, dt: float, back: bool) -> void:
	var gunner := F[k + 36] > .5; var big := maxf(.75, r.sz); var sp := clampf(F[k + 4] / 45, 0, 1); var want := F[k + 3] + (F[k + 11] if gunner else 0.0) + (PI if back else 0.0); if snap: yaw = want
	yaw += wrapf(want - yaw, -PI, PI) * (1.0 - exp(-(60.0 if back != bk else 10.0 if gunner else 3.0 if F[k + 9] else 5.5) * dt)); bk = back; var ds: float = S.dist; var view := int(S.view); var D := (6.0 if view == 1 else 8.8) * ds * lerpf(1, big, .6); var H := (2.6 if view == 1 else 3.9) * (.55 + .45 * ds) * lerpf(1, big, .6)
	if r.side: D += 1; H += .4
	var pos := Vector3(F[k], F[k + 1], F[k + 2]); var f := Vector3(sin(yaw), 0, cos(yaw)); var ty := pos.y; if F[k + 25] > 0 and F[k + 26] == 2.0: ty = maxf(pos.y, F[k + 34] - 3)
	cy = ty if snap else lerpf(cy, ty, 1.0 - exp(-(6.0 if F[k + 9] else 11.0) * dt)); var at: Vector3
	if view == 2 and not gunner and not r.side: var p := Vector3(pos.x, pos.y + float(r.X.seat[1]) * r.sz + 1.15, pos.z) + f * .1; cam.position = p; at = p + f * 10 + Vector3(0, -.4 + r.pi_ * 9, 0)
	else:
		var p := pos - f * D; p.y = cy + H; var g: Variant = host.js("wprobe", [p.x, p.z]); if g != null and g > -40.0: p.y = maxf(p.y, float(g) + 1.2)
		cam.position = p; at = Vector3(pos.x + f.x * 6, cy + 1.5, pos.z + f.z * 6)
	cam.look_at(at); var up9 := F[k + 38] != 0.0 or F[k + 39] != 0.0; ride = move_toward(ride, 1.0 if up9 else 0.0, dt * (5.0 if up9 else 2.6))
	if ride > 0.0 and not gunner: # on a loop the camera goes round with the car
		var B := Basis(Vector3.UP, F[k + 3]) * Basis(Vector3.RIGHT, -F[k + 38]) * Basis(Vector3.BACK, -F[k + 39]); if back: B = B * Basis(Vector3.UP, PI)
		var near_: bool = view == 2 and not r.side; var q := pos + B * (Vector3(0, float(r.X.seat[1]) * r.sz + 1.1, .1) if near_ else Vector3(0, 3.0, -4.9) * lerpf(1, big, .5)); var T := Transform3D(Basis(), q).looking_at(pos + B * Vector3(0, .9 if near_ else 1.3, 9.0), B.y); var e := smoothstep(0.0, 1.0, ride); cam.transform = Transform3D(cam.basis.orthonormalized().slerp(T.basis.orthonormalized(), e), cam.position.lerp(T.origin, e))
	Stunts.clear9(deck, 0.0 if ride > .02 else 1.0)
	shake = maxf(0, shake - dt * 2.2); if shake > 0 and S.shake: var q := shake * shake * .5; var a := t * 38; cam.position += Vector3(sin(a * 1.1) * q, sin(a * 1.7) * q * .7, 0); cam.rotation.z += sin(a) * q * .05
	fv = lerpf(fv, sp * 10 + (9.0 if F[k + 16] > 0 or F[k + 23] > 0 else 0.0), 1.0 - exp(-4 * dt)); cam.fov = float(S.fov) + fv; snap = false
var orb := 0.0
func circle(i: int, dt: float) -> void:
	var k := 16 + i * CS; orb += dt * .35; var p := Vector3(F[k], F[k + 1], F[k + 2]); var a := orb + F[k + 3] * 0.0; var q := p + Vector3(sin(a) * 8.5, 3.2, cos(a) * 8.5); var g: Variant = host.js("wprobe", [q.x, q.z]); if g != null and g > -40.0: q.y = maxf(q.y, float(g) + 1.2)
	cam.position = cam.position.lerp(q, 1.0 - exp(-3.0 * dt)); cam.look_at(p + Vector3(0, .9, 0) - cam.basis.x * -1.8); cam.fov = lerpf(cam.fov, 58, 1.0 - exp(-2 * dt)); snap = true
func world(dt: float) -> void:
	var p := 16 + int(F[2]) * CS + int(F[3]) * 9 + int(F[4]) * 11; var mt := F[0]
	for q: Array in movers:
		var n: Node3D = q[0]; var m: Array = q[1]; var o := Vector3(F[p], F[p + 1], F[p + 2]); var ya := F[p + 3]; var on := F[p + 4] > .5; var warn := F[p + 5] > .5; var u := F[p + 6]; var v := F[p + 7]; p += 8
		if m[0] == "gate": n.get_node("beam").visible = on or (warn and sin(t * 40) > .3); continue
		if m[0] == "geyser": continue
		var k: String = m[1]; n.visible = on or k == "crab" or k == "camel"; n.position = o; n.rotation = Vector3(0, ya, 0); var rr: float = { snowball = 2.4, log = .8, ball = 1.6 }.get(k, 0.0); if rr > 0: n.position.y += rr - .1; if q[2]: q[2].rotation.x = u * float(m[3]) * (v if v else 6.0) / rr
		if k == "asteroid": n.rotation = Vector3(mt * 1.3, mt, 0)
		if k == "devil": var j := 0; for c: Node3D in q[4]: c.position.x = sin(t * 5 + j * .8) * .15 * j; c.position.z = cos(t * 5 + j * .8) * .15 * j; j += 1
		if k == "jelly": n.position.y += .5 + sin(t * 1.8 + o.x) * .35; n.scale = Vector3(1 + sin(t * 3.6) * .09, 1 - sin(t * 3.6) * .11, 1 + sin(t * 3.6) * .09)
		if k == "shark":
			n.position.y += .25 + sin(t * 1.3) * .15; n.rotation.y += sin(t * 5.0) * .07; for l: Node3D in q[3]: l.rotation.y = sin(t * 5.0 - 1.0) * .5
			continue
		var i := 0; for l: Node3D in q[3]: if k in ["pigeons", "drone"]: l.position.y = absf(sin(t * 6 + i)) * .15
			else: l.rotation.x = sin(t * (16 if k == "crab" else 9) + i * 2) * .5
			i += 1
		if k == "crab": n.rotation.y += 1.57
	var i := 0
	for b: Array in beasts:
		var n: Node3D = b[0]; var B: Array = b[1]; var X: Dictionary = b[2]; var q := mt - F[p]; var tx := F[p + 1]; var tz := F[p + 2]; var has := F[p] > -90.0; p += 3; var aim := has and q < 1.4; i += 1
		if X.get("dig"): var on := has and q > .75 and q < 2.4; n.visible = on; if on: var f := (q - .75) / .4 if q < 1.15 else 1.0 - (q - 1.9) / .5 if q > 1.9 else 1.0; var g: Variant = host.js("wprobe", [tx, tz]); n.position = Vector3(tx, (float(g) if g != null else 0.0) - 9 + f * 8, tz); n.rotation.y = t * .6
			continue
		if X.get("fly"): n.position.y = float(B[2]) + 3 + sin(t * 1.6 + i) * .5; n.rotation.z = sin(t * 1.1 + i) * .08; if B[0] == "ufo": n.rotation.y = t * 1.4
		if aim and B[0] != "ufo": n.rotation.y = lerp_angle(n.rotation.y, atan2(tx - n.position.x, tz - n.position.z), .2)
		if b[3]: b[3].rotation.x = lerpf(-1.2, 1.5, q / .35) if q < .35 and q > 0 else 1.5 * (1 - (q - .35) / .55) if q < .9 and q > 0 else sin(t * 2.4 + i) * .15 - .15
		elif not X.get("fly"): n.scale.y = 1 + sin(t * 3 + i) * .02
		if not X.get("fly"): n.position.y = float(B[2]) + float(X.get("lift", 0)) + (sin(q / .5 * PI) * .7 if q > 0 and q < .5 else absf(sin(t * 2.2 + i)) * .07)
func shots_(dt: float) -> void:
	var p := 16 + int(F[2]) * CS; var seen := {}
	for i in int(F[3]):
		var id := int(F[p]); seen[id] = 1; var k: String = SK[int(F[p + 1])]; if not shots.has(id): shots[id] = shell(k); add_child(shots[id])
		var n: Node3D = shots[id]; n.position = Vector3(F[p + 2], F[p + 3], F[p + 4]); if k == "bomb": n.rotation.x += dt * 9
		else: n.rotation.y = atan2(F[p + 5], F[p + 6]); if n.has_node("screw"): n.get_node("screw").rotation.z += dt * 26.0
		p += 9
	for id: int in shots.keys(): if not seen.has(id): shots[id].queue_free(); shots.erase(id)
	seen = {}
	for i in int(F[4]):
		var id := int(F[p]); seen[id] = 1; var k: String = DK[int(F[p + 1])]; var d := Vector3(F[p + 2], F[p + 3], F[p + 4]); if not drops.has(id): var m := thing("th-" + k); add_child(m); var o := TorusMesh.new(); o.inner_radius = 1.5; o.outer_radius = 1.85; var r := solid(o, glow(Color(2, .4, .6), .8), d + Vector3(0, .12, 0)); r.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; r.scale.y = .05; add_child(r); drops[id] = [m, r]
		var v: Node3D = drops[id][0]; var r: Node3D = drops[id][1]; var f := clampf((F[0] - F[p + 5]) / maxf(.01, F[p + 6] - F[p + 5]), 0, 1); var b := Vector3(F[p + 8], F[p + 9] + 3.4, F[p + 10]); if k == "worm": v.visible = false
		elif f < 1: v.position = Vector3(lerpf(b.x, d.x, f), lerpf(b.y, d.y + .2, f) + sin(f * PI) * 4.5, lerpf(b.z, d.z, f)); v.rotation = Vector3(t * 9, t * 5, 0)
		else: v.position = d; v.rotation = Vector3(0, id * 2.0, 0); if k == "slime": v.scale = Vector3(3.4, .25, 3.4); if W.id == "reef" and not v.has_meta("ink"): v.set_meta("ink", 1); for a: MeshInstance3D in v.find_children("*", "MeshInstance3D", true, false): a.material_override = col("#14101f", .1, .12)
		if f >= 1: v.visible = k in ["banana", "fish", "slime"]
		r.visible = f < 1; var z := (.8 if k in ["banana", "fish"] else 1.7) * (1.5 - f * .5); r.scale = Vector3(z, .05, z); p += 11
	for id: int in drops.keys(): if not seen.has(id): drops[id][0].queue_free(); drops[id][1].queue_free(); drops.erase(id)
func pick(dt: float) -> void:
	for i in items.size():
		var e: Array = items[i]; var on := kinds.length() > i and kinds[i] != "-"; var p: Vector3 = e[2]; var far := Vector2(p.x - cam.position.x, p.z - cam.position.z).length() > 170; e[1] = minf(1, e[1] + dt * 3.6) if on and not far else 0.0; var k: float = e[1]; var y := p.y + 1.35 + sin(t * 2 + i) * .12; ib.set_instance_transform(i, Transform3D(Basis(Vector3.UP, t + i).scaled(Vector3.ONE * maxf(k, .0001)), Vector3(p.x, y, p.z))); var z := 0.0001 if far else 1.0 if on else .55; ir.set_instance_transform(i, Transform3D(Basis.from_scale(Vector3(z, 1, z)), Vector3(p.x, p.y + .12, p.z))); var s: Sprite3D = e[0]; s.visible = k > .02; s.position = Vector3(p.x, y, p.z); s.scale = Vector3.ONE * maxf(k, .01)
func tracers(dt: float) -> void:
	var n := 0; for q: Array in tr: q[5] += dt
	tr = tr.filter(func(q: Array) -> bool: return q[5] < (.38 if q[4] else .1))
	for q: Array in tr: if n >= 40: break
		else: var m: MeshInstance3D = tm[n]; n += 1; var L: bool = q[4]; var f: float = q[5] / (.38 if L else .1); var l: float = q[3] if L else minf(7, q[3]); var c: float = q[3] / 2 if L else minf(q[3] - l / 2, q[3] * f + 1); m.position = q[0] + Vector3(q[1], 0, q[2]) * c; var w := .13 * (1 - f) + .02 if L else .05; m.basis = Basis(Vector3.UP, atan2(q[1], q[2])) * Basis(Vector3.RIGHT, PI / 2) * Basis.from_scale(Vector3(w, l, w)); (m.material_override as StandardMaterial3D).albedo_color = Color(4, 1.2, 2.4) * (1 - f) if L else BULLET.get(W.id, Color(2.6, 1.0, .15)); m.visible = true
	for i in range(n, 40): tm[i].visible = false
