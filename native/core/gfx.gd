class_name Gfx extends Node
## Graphics settings: presets, single options, and an automatic mode that finds what the computer can manage.
signal changed
var host: Host; var env: Environment; var sun: DirectionalLight3D; var cam_far := 1.0; var gl := false; var auto_level := 3; var low_since := 0; var pace: PackedFloat32Array = []; var fps: Label; var last := 0; var scene_warm := 0.0; var auto_scale := 1.0; var gpu := 0.0; var worst := 0.0; var glow_base := .5; var no_gi := false; var ui_base := 1.2; var roomy := 0; var trial := 0.0; var still := false ## still: best edges without looking at earlier pictures, for games whose shapes change places in their lists
const NAMES := ["Lowest", "Low", "Medium", "High", "Ultra", "Cinematic"]
## scale of the picture (above 1 every pixel of the screen is made from several), edges, shadows, bounced light, contact shadows, reflections, glow, plants, distance, particles
const P := [
	{ scale = .6, aa = 0, shadow = 0, gi = 0, ao = 0, ssr = 0, glow = 0, plants = 0.0, far = .45, fx = .35 },
	{ scale = .77, aa = 1, shadow = 1, gi = 0, ao = 0, ssr = 0, glow = 1, plants = .35, far = .65, fx = .6 },
	{ scale = 1.0, aa = 1, shadow = 2, gi = 0, ao = 1, ssr = 0, glow = 1, plants = .7, far = .85, fx = .8 },
	{ scale = 1.0, aa = 2, shadow = 3, gi = 0, ao = 2, ssr = 0, glow = 1, plants = 1.0, far = 1.0, fx = 1.0 },
	{ scale = 1.0, aa = 2, shadow = 4, gi = 1, ao = 3, ssr = 1, glow = 1, plants = 1.0, far = 1.3, fx = 1.0 },
	{ scale = 1.5, aa = 2, shadow = 4, gi = 2, ao = 4, ssr = 2, glow = 1, plants = 1.0, far = 1.6, fx = 1.0 } ]
var s := { mode = "auto", preset = 3, vsync = 1, cap = 0, window = 1, renderer = "", ui = 0, hold = 1, opt = {} }
var v: Dictionary = P[3]
func start(h: Host) -> void:
	host = h; process_mode = PROCESS_MODE_ALWAYS; gl = RenderingServer.get_current_rendering_method() == "gl_compatibility"; var j: Variant = JSON.parse_string(host.saves.get("gfx", "")) if host.saves.has("gfx") else null
	if j is Dictionary: s.merge(j, true)
	else: # first start: a guess from the kind of graphics card, corrected as soon as the game runs
		var t := RenderingServer.get_video_adapter_type(); auto_level = 1 if t == RenderingDevice.DEVICE_TYPE_INTEGRATED_GPU else 0 if t == RenderingDevice.DEVICE_TYPE_CPU else 3
	if s.has("trying"): s.top = int(s.trying) - 1; s.erase("trying"); save() # the last climb ended the program: stay below it from now on
	if s.has("found"): auto_level = clampi(int(s.found), 0, NAMES.size() - 1)
	fps = Label.new(); fps.set_anchors_and_offsets_preset(Control.PRESET_TOP_LEFT); fps.position = Vector2(12, 4); fps.add_theme_font_size_override("font_size", 20); fps.add_theme_constant_override("outline_size", 6); fps.add_theme_color_override("font_outline_color", Color.BLACK); fps.visible = false; var c := CanvasLayer.new(); c.layer = 90; add_child(c); c.add_child(fps); RenderingServer.viewport_set_measure_render_time(get_viewport().get_viewport_rid(), true)
	var testing := false
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--gfx="): s.mode = "set"; s.preset = int(a.substr(6)); s.opt = {}; s.hold = 0; testing = true
	if not testing: window()
	else: s.vsync = 0
	for a in OS.get_cmdline_user_args(): if a.begins_with("--ui="): s.ui = int(a.substr(5))
	for a in OS.get_cmdline_user_args(): if a.begins_with("--bench="): bench(int(a.substr(8)), level())
	apply(); fit(); get_window().size_changed.connect(fit); get_window().size_changed.connect(func() -> void: if v.scale >= 1.0: apply())
## Menus and words are laid out on a page 1080 tall. A big monitor shows that page large by itself; a laptop shows it small, so there everything is drawn a bit bigger.
func fit() -> void:
	var w := get_window(); var d := DisplayServer.screen_get_dpi() / 96.0 if OS.get_name() == "Windows" else DisplayServer.screen_get_scale(); var tall := w.size.y / clampf(d, 1.0, 3.0); var k := minf(w.size.x / 1920.0, w.size.y / 1080.0); if k <= 0.0: return
	var f: float = clampf(1296.0 / maxf(tall, 1.0), 1.2, 1.45) / 1.2 * ui_base * [1.0, .85, 1.0, 1.15, 1.3][clampi(int(s.ui), 0, 4)]
	f = clampf(f, .8, w.size.y / k / 730.0); if absf(w.content_scale_factor - f) > .004: w.content_scale_factor = f
func save() -> void: host.saves["gfx"] = JSON.stringify(s); host.dirty = .4
func bind(e: Environment, l: DirectionalLight3D) -> void: env = e; sun = l; scene_warm = 0.0; apply()
func window() -> void:
	var m: int = [DisplayServer.WINDOW_MODE_WINDOWED, DisplayServer.WINDOW_MODE_FULLSCREEN, DisplayServer.WINDOW_MODE_EXCLUSIVE_FULLSCREEN][int(s.window)]
	if DisplayServer.window_get_mode() != m: DisplayServer.window_set_mode(m); if m == DisplayServer.WINDOW_MODE_WINDOWED: var z := Vector2i(Vector2(DisplayServer.screen_get_size()) * .8); DisplayServer.window_set_size(z); DisplayServer.window_set_position(DisplayServer.screen_get_position() + (DisplayServer.screen_get_size() - z) / 2)
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_ENABLED if int(s.vsync) else DisplayServer.VSYNC_DISABLED); Engine.max_fps = int(s.cap)
## no more than 8K inside, whatever the screen
func most() -> float: return clampf(4320.0 / maxf(get_window().size.y, 1.0), 1.0, 2.0)
func level() -> int: return auto_level if s.mode == "auto" else int(s.preset)
## how big the picture is inside, and how its edges are smoothed: the part that can change in the middle of play
func sized() -> void:
	var vp := get_viewport(); var top_ := int(v.ao) > 3; var sc: float = v.scale
	if sc == 1.0 and s.mode != "custom" and not top_ and not gl: sc = minf(1.0, (1620.0 if still else 1440.0) / maxf(get_window().size.y, 1.0)) # a 4K screen is filled from a smaller picture, sharpened: hard to see, and half the work
	sc = clampf(sc * (auto_scale if s.mode == "auto" or int(s.hold) else 1.0), .4, most()); vp.scaling_3d_scale = sc; vp.scaling_3d_mode = Viewport.SCALING_3D_MODE_BILINEAR if gl or sc > .99 else Viewport.SCALING_3D_MODE_FSR2 if int(v.aa) == 2 and not still else Viewport.SCALING_3D_MODE_FSR
	vp.use_taa = int(v.aa) == 2 and not gl and sc > .99 and not still; vp.screen_space_aa = (Viewport.SCREEN_SPACE_AA_SMAA if sc > .99 else Viewport.SCREEN_SPACE_AA_FXAA) if int(v.aa) == 1 and not gl else Viewport.SCREEN_SPACE_AA_DISABLED; vp.msaa_3d = (Viewport.MSAA_2X if sc > 1.2 or not top_ and get_window().size.y > 1300 else Viewport.MSAA_4X) if int(v.aa) == 3 or still and int(v.aa) == 2 or gl and int(v.aa) > 0 else Viewport.MSAA_DISABLED;
func apply() -> void:
	v = (P[level()] as Dictionary).duplicate(); if s.mode == "custom": v.merge(s.opt, true)
	var vp := get_viewport(); var top_ := int(v.ao) > 3; sized(); vp.mesh_lod_threshold = .3 if top_ else [4.0, 2.5, 1.5, 1.0, 1.0][clampi(int(v.shadow), 0, 4)]; vp.use_debanding = not gl
	RenderingServer.directional_shadow_atlas_set_size([1024, 2048, 4096, 4096, 8192 if top_ else 6144][int(v.shadow)], int(v.shadow) < 4 or not top_); var soft: int = 5 if top_ and int(v.shadow) > 3 else mini(3, int(v.shadow)); RenderingServer.directional_soft_shadow_filter_set_quality(soft); RenderingServer.positional_soft_shadow_filter_set_quality(maxi(soft, 2)); vp.positional_shadow_atlas_size = 4096 if int(v.shadow) > 3 else 2048
	if sun and is_instance_valid(sun) and sun.has_meta("flat"): sun.shadow_enabled = int(v.shadow) > 0; sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL; sun.directional_shadow_max_distance = sun.get_meta("flat"); sun.light_angular_distance = .5 if int(v.shadow) > 2 else 0
	elif sun and is_instance_valid(sun): sun.shadow_enabled = int(v.shadow) > 0; sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS if int(v.shadow) < 2 else DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS; sun.directional_shadow_max_distance = [40.0, 70.0, 110.0, 160.0, 220.0][int(v.shadow)] * sun.get_meta("reach", 1.0); sun.light_angular_distance = .5 if int(v.shadow) > 2 else 0.0
	if env:
		env.sdfgi_enabled = int(v.gi) > 0 and not gl and not no_gi and not env.get_meta("no_gi", false); env.ssao_enabled = int(v.ao) > 0; env.ssil_enabled = int(v.ao) > 2 and not gl; env.ssr_enabled = (int(v.ssr) > 0 or env.get_meta("wet", false) and int(v.shadow) > 2) and not gl; env.ssr_max_steps = 128 if int(v.ssr) > 1 else 64; env.glow_enabled = int(v.glow) > 0 and not gl
	var ao := int(v.ao); RenderingServer.environment_set_ssao_quality([0, 1, 2, 3, 4][ao], ao < 4, .5, 2, 50, 300)
	if not gl: # how finely each of these is worked out: in half the size up to High, in the full size above
		var gi := int(v.gi); RenderingServer.environment_set_ssil_quality([1, 1, 1, 1, 3][ao], ao < 4, .5, 2, 50, 300); RenderingServer.environment_glow_set_use_bicubic_upscale(true)
		RenderingServer.environment_set_volumetric_fog_volume_size([64, 64, 64, 80, 128][ao], [64, 64, 64, 80, 128][ao]); RenderingServer.environment_set_ssr_half_size(int(v.ssr) < 2); RenderingServer.environment_set_ssr_roughness_quality([1, 2, 3][int(v.ssr)])
		RenderingServer.gi_set_use_half_resolution(gi < 2); RenderingServer.environment_set_sdfgi_ray_count([1, 1, 4][gi]); RenderingServer.environment_set_sdfgi_frames_to_update_light([3, 3, 2][gi]); RenderingServer.environment_set_sdfgi_frames_to_converge([4, 4, 5][gi])
	changed.emit()
## Automatic: watches how long the graphics card takes. First the size of the picture bends a little, then the level drops. When the card is mostly idle the level climbs, and a level that once proved too much is not tried again until Automatic is chosen anew.
func _process(dt: float) -> void:
	var rid := get_viewport().get_viewport_rid(); gpu = lerpf(gpu, RenderingServer.viewport_get_measured_render_time_gpu(rid), .1); scene_warm += dt; if trial > 0.0: trial -= dt; if trial <= 0.0: s.erase("trying"); s.found = auto_level; save()
	pace.append(dt); if pace.size() < 90: return
	var q := pace.duplicate(); q.sort(); var mid := q[45]; worst = q[88]; pace.clear()
	if fps.visible: fps.text = "%d fps   slowest %d   graphics %.1f ms   game %.1f ms   %s%s" % [roundi(1.0 / mid), roundi(1.0 / worst), gpu, Performance.get_monitor(Performance.TIME_PROCESS) * 1000.0, NAMES[level()], "  %d%%" % roundi(get_viewport().scaling_3d_scale * 100) if absf(get_viewport().scaling_3d_scale - 1.0) > .005 else ""]
	if (s.mode != "auto" and not int(s.hold)) or scene_warm < 1.5 or not get_window().has_focus(): return
	var hz := DisplayServer.screen_get_refresh_rate(); var want := 1.0 / minf(60.0, hz if hz > 30.0 else 60.0); if s.mode != "auto": hold(want, mid); return
	if scene_warm < 3.0: return
	var over := mid > want * 1.12 and (gpu > want * 850.0 or gpu < .01)
	if over: low_since += 1; if low_since >= 2: low_since = 0; bend()
	else: low_since = 0; climb(want); if auto_scale < 1.0 and gpu > 0.1 and gpu < want * 550.0: auto_scale = minf(1.0, auto_scale + .06); apply()
## A level chosen by hand stays as chosen; only the size of the picture gives way, and comes back as soon as there is room. The time per picture goes with its area, so one look is enough to know how far to go.
func hold(want: float, mid: float) -> void:
	var ms := want * 1000.0; var k := auto_scale
	if mid > want * 1.1 and gpu > ms * .9: k *= clampf(sqrt(ms * .85 / gpu), .7, .96)
	elif mid > want * 1.1 and gpu < .01: k -= .08
	elif gpu > .1 and k < 1.0 and gpu * pow(minf(1.0, k + .08) / k, 2.0) < ms * .8: k += .08
	k = clampf(snappedf(k, .02), .58, 1.0)
	if absf(k - auto_scale) > .015: auto_scale = k; sized(); scene_warm = 0.0
## The next level up costs up to four times as much, so it waits for ten quiet looks in a row with that much room.
func climb(want: float) -> void:
	if Time.get_ticks_msec() < 45000: return # the launcher takes a program that stops in its first 25 seconds for one that cannot run
	var up := auto_level + 1; if up > 4 and RenderingServer.get_video_adapter_type() != RenderingDevice.DEVICE_TYPE_DISCRETE_GPU: return
	if up > mini(NAMES.size() - 1, int(s.get("top", 9))) or auto_scale < 1.0 or gpu < .1 or gpu > want * (220.0 if up > 4 else 350.0) or worst > want * 1.5: roomy = 0; return
	roomy += 1; if roomy < 10: return
	roomy = 0; auto_level = up; s.trying = up; host.saves["gfx"] = JSON.stringify(s); host.flush(); trial = 6.0; print("graphics: ", NAMES[up]); apply(); scene_warm = 0.0
func bend() -> void:
	roomy = 0
	if auto_scale > .8 and auto_level > 0: auto_scale -= .12
	elif auto_level > 0: auto_level -= 1; auto_scale = 1.0; s.found = auto_level; s.top = auto_level; save()
	elif auto_scale > .7: auto_scale -= .1
	else: return
	print("graphics: ", NAMES[auto_level], " ", auto_scale); apply(); scene_warm = 0.0

## --heavy: what costs the most triangles
func heavy(at: Node) -> void:
	var L := []; for q: Node in at.find_children("*", "GeometryInstance3D", true, false):
		var m: Mesh = null; var n := 1; if q is MeshInstance3D: m = q.mesh
		elif q is MultiMeshInstance3D and q.multimesh: m = q.multimesh.mesh; n = q.multimesh.visible_instance_count if q.multimesh.visible_instance_count >= 0 else q.multimesh.instance_count
		elif q is GPUParticles3D: m = q.draw_pass_1; n = q.amount
		if m: L.append([m.get_faces().size() / 3 * n, n, str(q.get_path()).right(60), q.is_visible_in_tree(), "shadow" if q.cast_shadow else "", q.visibility_range_end, str(m.resource_path).right(30)])
	L.sort_custom(func(a: Array, b: Array) -> bool: return a[0] > b[0]); for a: Array in L.slice(0, 14): print("heavy ", a)
## --bench: times each setting by itself, starting from a level, and prints what every one of them costs
func bench(n: int, base: int) -> void:
	await get_tree().create_timer(float(OS.get_environment("WAITB")) if OS.has_environment("WAITB") else 6.0).timeout
	var T := [["all", {}], ["gi 0", { gi = 0 }], ["ao 2", { ao = 2 }], ["ao 0", { ao = 0 }], ["ssr 0", { ssr = 0 }], ["shadow 3", { shadow = 3 }], ["shadow 0", { shadow = 0 }], ["aa 1", { aa = 1 }], ["glow 0", { glow = 0 }], ["far 1", { far = 1.0 }], ["far .45", { far = .45 }], ["plants 0", { plants = 0.0 }], ["fx .35", { fx = .35 }], ["scale .67", { scale = .67 }], ["level 3", P[3]], ["level 2", P[2]], ["all again", {}]]
	RenderingServer.render_loop_enabled = true; get_viewport().disable_3d = false
	for t: Array in T:
		s.mode = "custom"; s.preset = base; s.opt = (P[base] as Dictionary).merged(t[1], true); apply()
		for i in 5: await get_tree().process_frame
		var a := Time.get_ticks_usec()
		for i in n: await get_tree().process_frame
		print("DBG bench ", t[0], "  ", snappedf((Time.get_ticks_usec() - a) / 1000.0 / n, .1), " ms  calls ", Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME), "  corners ", Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME), "  game ", snappedf(Performance.get_monitor(Performance.TIME_PROCESS) * 1000.0, .1))
	get_tree().quit()

# ----- the settings page, shared by every game -----
func seg(names: Array, now: int, f: Callable) -> Dictionary: var k := []; for i in names.size(): k.append({ t = "btn", small = true, text = names[i], pressed = i == now, id = "g%s%d" % [str(names), i], on = func() -> void: f.call(i) })
	return { t = "row", gap = 6, k = k }
func line(name: String, note: String, ctl: Dictionary) -> Dictionary: return { t = "row", gap = 24, k = [{ t = "col", gap = 0, w = 470, k = [{ t = "p", text = name }] + ([{ t = "p", text = note, dim = true, size = 19 }] if note else []) }, ctl] }
func opt(k: String, x: Variant) -> void:
	if s.mode != "custom": s.opt = v.duplicate(); s.preset = level(); s.mode = "custom"
	s.opt[k] = x; save(); apply()
func page(redo: Callable) -> Array:
	var set_ := func(f: Callable) -> Callable: return func(i: int) -> void: f.call(i); redo.call()
	var near := func(L: Array, x: float) -> int: var b := 0; for i in L.size(): if absf(L[i] - x) < absf(L[b] - x): b = i
		return b
	var pick := 0 if s.mode == "auto" else NAMES.size() + 1 if s.mode == "custom" else int(s.preset) + 1; var sc := [.5, .6, .7, .77, .85, 1.0, 1.25, 1.5, 2.0]; var pl := [0.0, .35, .7, 1.0]; var fa := [.45, .65, .85, 1.0, 1.3, 1.6]; var fx := [.35, .6, 1.0]
	var L := [line("Quality", "Automatic keeps the game near 60 frames a second. Now: %s." % NAMES[level()] if s.mode == "auto" else "Press F3 while playing to see the frame rate.", seg(["Automatic"] + NAMES + (["Your own"] if s.mode == "custom" else []), pick, set_.call(func(i: int) -> void: if i <= NAMES.size(): s.mode = "auto" if i == 0 else "set"; auto_scale = 1.0; s.preset = maxi(0, i - 1); if i == 0: auto_level = maxi(auto_level, 2); s.erase("top")
			save(); apply()))),
		line("Hold 60 frames a second", "When the card cannot keep up, the picture is drawn a little smaller and sharpened. Nothing else changes.", seg(["Off", "On"], int(s.hold), set_.call(func(i: int) -> void: s.hold = i; auto_scale = 1.0; save(); apply()))),
		line("Window", "", seg(["In a window", "Full screen", "Full screen, exclusive"], int(s.window), set_.call(func(i: int) -> void: s.window = i; save(); window()))),
		line("Size of menus and text", "", seg(["Automatic", "Small", "Normal", "Large", "Largest"], int(s.ui), set_.call(func(i: int) -> void: s.ui = i; save(); fit()))),
		line("Match the screen (VSync)", "Off can feel quicker, but the picture may tear.", seg(["Off", "On"], int(s.vsync), set_.call(func(i: int) -> void: s.vsync = i; save(); window()))),
		line("Frame limit", "", seg(["None", "30", "60", "120", "144"], [0, 30, 60, 120, 144].find(int(s.cap)), set_.call(func(i: int) -> void: s.cap = [0, 30, 60, 120, 144][i]; save(); window()))),
		{ t = "h3", text = "Fine tuning" },
		line("Picture sharpness", "Lower helps a weak card. Over 100% is for strong ones.", seg(["50%", "60%", "70%", "77%", "85%", "100%", "125%", "150%", "200%"], near.call(sc, v.scale), set_.call(func(i: int) -> void: opt("scale", sc[i])))),
		line("Smooth edges", "", seg(["Off", "Fast", "Best"], mini(2, int(v.aa)), set_.call(func(i: int) -> void: opt("aa", i)))),
		line("Shadows", "", seg(["Off", "Low", "Medium", "High", "Ultra"], int(v.shadow), set_.call(func(i: int) -> void: opt("shadow", i)))),
		line("Shading in corners", "", seg(["Off", "On", "Good", "Fine", "Best"], int(v.ao), set_.call(func(i: int) -> void: opt("ao", i)))),
		line("Bounced light", "Beautiful and expensive.", seg(["Off", "On", "Best"], int(v.gi), set_.call(func(i: int) -> void: opt("gi", i)))),
		line("Reflections", "", seg(["Simple", "Detailed", "Best"], int(v.ssr), set_.call(func(i: int) -> void: opt("ssr", i)))),
		line("Glow", "", seg(["Off", "On"], int(v.glow), set_.call(func(i: int) -> void: opt("glow", i)))),
		line("Plants and small things", "", seg(["None", "Few", "Many", "All"], near.call(pl, v.plants), set_.call(func(i: int) -> void: opt("plants", pl[i])))),
		line("View distance", "", seg(["Shortest", "Short", "Medium", "Far", "Farther", "Farthest"], near.call(fa, v.far), set_.call(func(i: int) -> void: opt("far", fa[i])))),
		line("Smoke and sparks", "", seg(["Few", "Some", "All"], near.call(fx, v.fx), set_.call(func(i: int) -> void: opt("fx", fx[i])))),
		line("For older computers", "Uses OpenGL. Plainer, but it runs almost anywhere. Takes effect the next time you start the game.", seg(["Off", "On"], 1 if s.renderer == "gl_compatibility" else 0, set_.call(func(i: int) -> void: renderer("gl_compatibility" if i else "")))),
		{ t = "h3", text = "Thanks" }, { t = "p", text = Credits.TEXT, size = 16, w = 1080, dim = 1 } ]
	return L
func renderer(r: String) -> void:
	s.renderer = r; save(); var f := FileAccess.open("user://graphics.cfg", FileAccess.WRITE); if f: f.store_string("[rendering]\nrenderer/rendering_method=\"%s\"\n" % r if r else "\n")
