class_name Gfx extends Node
## Graphics settings: presets, single options, and an automatic mode that finds what the computer can manage.
signal changed
var host: Host; var env: Environment; var sun: DirectionalLight3D; var cam_far := 1.0; var gl := false; var auto_level := 3; var low_since := 0; var pace: PackedFloat32Array = []; var fps: Label; var last := 0; var scene_warm := 0.0; var auto_scale := 1.0; var gpu := 0.0; var worst := 0.0; var glow_base := .5; var no_gi := false; var ui_base := 1.2; var still := false ## still: best edges without looking at earlier pictures, for games whose shapes change places in their lists
const NAMES := ["Lowest", "Low", "Medium", "High", "Ultra"]
## scale of the picture, edges, shadows, bounced light, contact shadows, reflections, glow, plants, distance, particles
const P := [
	{ scale = .6, aa = 0, shadow = 0, gi = 0, ao = 0, ssr = 0, glow = 0, plants = 0.0, far = .45, fx = .35 },
	{ scale = .77, aa = 1, shadow = 1, gi = 0, ao = 0, ssr = 0, glow = 1, plants = .35, far = .65, fx = .6 },
	{ scale = 1.0, aa = 1, shadow = 2, gi = 0, ao = 1, ssr = 0, glow = 1, plants = .7, far = .85, fx = .8 },
	{ scale = 1.0, aa = 2, shadow = 3, gi = 0, ao = 2, ssr = 0, glow = 1, plants = 1.0, far = 1.0, fx = 1.0 },
	{ scale = 1.0, aa = 2, shadow = 4, gi = 1, ao = 2, ssr = 1, glow = 1, plants = 1.0, far = 1.3, fx = 1.0 } ]
var s := { mode = "auto", preset = 3, vsync = 1, cap = 0, window = 1, renderer = "", ui = 0, opt = {} }
var v: Dictionary = P[3]
func start(h: Host) -> void:
	host = h; process_mode = PROCESS_MODE_ALWAYS; gl = RenderingServer.get_current_rendering_method() == "gl_compatibility"; var j: Variant = JSON.parse_string(host.saves.get("gfx", "")) if host.saves.has("gfx") else null
	if j is Dictionary: s.merge(j, true)
	else: # first start: a guess from the kind of graphics card, corrected as soon as the game runs
		var t := RenderingServer.get_video_adapter_type(); auto_level = 1 if t == RenderingDevice.DEVICE_TYPE_INTEGRATED_GPU else 0 if t == RenderingDevice.DEVICE_TYPE_CPU else 3
	if s.has("found"): auto_level = int(s.found)
	fps = Label.new(); fps.set_anchors_and_offsets_preset(Control.PRESET_TOP_LEFT); fps.position = Vector2(12, 4); fps.add_theme_font_size_override("font_size", 20); fps.add_theme_constant_override("outline_size", 6); fps.add_theme_color_override("font_outline_color", Color.BLACK); fps.visible = false; var c := CanvasLayer.new(); c.layer = 90; add_child(c); c.add_child(fps); RenderingServer.viewport_set_measure_render_time(get_viewport().get_viewport_rid(), true)
	var testing := false
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--gfx="): s.mode = "set"; s.preset = int(a.substr(6)); s.opt = {}; testing = true
	if not testing: window()
	else: s.vsync = 0
	for a in OS.get_cmdline_user_args(): if a.begins_with("--ui="): s.ui = int(a.substr(5))
	apply(); fit(); get_window().size_changed.connect(fit)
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
func level() -> int: return auto_level if s.mode == "auto" else int(s.preset)
func apply() -> void:
	v = (P[level()] as Dictionary).duplicate(); if s.mode == "custom": v.merge(s.opt, true)
	var vp := get_viewport(); var sc: float = v.scale * (auto_scale if s.mode == "auto" else 1.0); vp.scaling_3d_scale = clampf(sc, .4, 1.0); vp.scaling_3d_mode = Viewport.SCALING_3D_MODE_BILINEAR if gl or sc > .99 else Viewport.SCALING_3D_MODE_FSR2 if int(v.aa) == 2 and not still else Viewport.SCALING_3D_MODE_FSR
	vp.use_taa = int(v.aa) == 2 and not gl and sc > .99 and not still; vp.screen_space_aa = Viewport.SCREEN_SPACE_AA_FXAA if int(v.aa) == 1 and not gl else Viewport.SCREEN_SPACE_AA_DISABLED; vp.msaa_3d = Viewport.MSAA_4X if int(v.aa) == 3 or still and int(v.aa) == 2 or gl and int(v.aa) > 0 else Viewport.MSAA_DISABLED; vp.mesh_lod_threshold = [4.0, 2.5, 1.5, 1.0, .7][clampi(int(v.shadow), 0, 4)]
	RenderingServer.directional_shadow_atlas_set_size([1024, 2048, 4096, 4096, 8192][int(v.shadow)], true); RenderingServer.directional_soft_shadow_filter_set_quality([0, 1, 2, 3, 4][int(v.shadow)])
	if sun and is_instance_valid(sun) and sun.has_meta("flat"): sun.shadow_enabled = int(v.shadow) > 0; sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL; sun.directional_shadow_max_distance = sun.get_meta("flat"); sun.light_angular_distance = .5 if int(v.shadow) > 2 else 0
	elif sun and is_instance_valid(sun): sun.shadow_enabled = int(v.shadow) > 0; sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS if int(v.shadow) < 2 else DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS; sun.directional_shadow_max_distance = [40.0, 70.0, 110.0, 160.0, 220.0][int(v.shadow)] * sun.get_meta("reach", 1.0); sun.light_angular_distance = .5 if int(v.shadow) > 2 else 0.0
	if env:
		env.sdfgi_enabled = int(v.gi) > 0 and not gl and not no_gi and not env.get_meta("no_gi", false); env.ssao_enabled = int(v.ao) > 0; env.ssil_enabled = int(v.ao) > 1 and level() > 3 and not gl; env.ssr_enabled = (int(v.ssr) > 0 or env.get_meta("wet", false) and int(v.shadow) > 2) and not gl; env.glow_enabled = int(v.glow) > 0 and not gl
	RenderingServer.environment_set_ssao_quality([0, 1, 2][int(v.ao)], true, .5, 2, 50, 300); RenderingServer.environment_set_ssil_quality(RenderingServer.ENV_SSIL_QUALITY_LOW, true, .5, 2, 50, 300); RenderingServer.gi_set_use_half_resolution(true); RenderingServer.environment_set_sdfgi_frames_to_update_light(RenderingServer.ENV_SDFGI_UPDATE_LIGHT_IN_8_FRAMES); RenderingServer.environment_set_sdfgi_frames_to_converge(RenderingServer.ENV_SDFGI_CONVERGE_IN_25_FRAMES); changed.emit()
## Automatic: watches how long the graphics card takes. First the size of the picture bends a little, then the level drops; it climbs back only once per start.
func _process(dt: float) -> void:
	var rid := get_viewport().get_viewport_rid(); gpu = lerpf(gpu, RenderingServer.viewport_get_measured_render_time_gpu(rid), .1); scene_warm += dt; pace.append(dt); if pace.size() < 90: return
	var q := pace.duplicate(); q.sort(); var mid := q[45]; worst = q[88]; pace.clear()
	if fps.visible: fps.text = "%d fps   slowest %d   graphics %.1f ms   game %.1f ms   %s%s" % [roundi(1.0 / mid), roundi(1.0 / worst), gpu, Performance.get_monitor(Performance.TIME_PROCESS) * 1000.0, NAMES[level()], "  %d%%" % roundi(get_viewport().scaling_3d_scale * 100) if get_viewport().scaling_3d_scale < .995 else ""]
	if s.mode != "auto" or scene_warm < 3.0 or not get_window().has_focus(): return
	var hz := DisplayServer.screen_get_refresh_rate(); var want := 1.0 / minf(60.0, hz if hz > 30.0 else 60.0); var over := mid > want * 1.12 and (gpu > want * 850.0 or gpu < .01)
	if over: low_since += 1; if low_since >= 2: low_since = 0; bend()
	else: low_since = 0; if auto_scale < 1.0 and gpu > 0.1 and gpu < want * 550.0: auto_scale = minf(1.0, auto_scale + .06); apply()
func bend() -> void:
	if auto_scale > .8 and auto_level > 0: auto_scale -= .12
	elif auto_level > 0: auto_level -= 1; auto_scale = 1.0; s.found = auto_level; save()
	elif auto_scale > .7: auto_scale -= .1
	else: return
	print("graphics: ", NAMES[auto_level], " ", auto_scale); apply(); scene_warm = 0.0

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
	var pick := 0 if s.mode == "auto" else 6 if s.mode == "custom" else int(s.preset) + 1; var sc := [.5, .6, .7, .77, .85, 1.0]; var pl := [0.0, .35, .7, 1.0]; var fa := [.45, .65, .85, 1.0, 1.3]; var fx := [.35, .6, 1.0]
	var L := [line("Quality", "Automatic keeps the game near 60 frames a second. Now: %s." % NAMES[level()] if s.mode == "auto" else "Press F3 while playing to see the frame rate.", seg(["Automatic"] + NAMES + (["Your own"] if s.mode == "custom" else []), pick, set_.call(func(i: int) -> void: if i < 6: s.mode = "auto" if i == 0 else "set"; auto_scale = 1.0; s.preset = maxi(0, i - 1); if i == 0: auto_level = maxi(auto_level, 2)
			save(); apply()))),
		line("Window", "", seg(["In a window", "Full screen", "Full screen, exclusive"], int(s.window), set_.call(func(i: int) -> void: s.window = i; save(); window()))),
		line("Size of menus and text", "", seg(["Automatic", "Small", "Normal", "Large", "Largest"], int(s.ui), set_.call(func(i: int) -> void: s.ui = i; save(); fit()))),
		line("Match the screen (VSync)", "Off can feel quicker, but the picture may tear.", seg(["Off", "On"], int(s.vsync), set_.call(func(i: int) -> void: s.vsync = i; save(); window()))),
		line("Frame limit", "", seg(["None", "30", "60", "120", "144"], [0, 30, 60, 120, 144].find(int(s.cap)), set_.call(func(i: int) -> void: s.cap = [0, 30, 60, 120, 144][i]; save(); window()))),
		{ t = "h3", text = "Fine tuning" },
		line("Picture sharpness", "Lower draws fewer pixels. The biggest help for a weak card.", seg(["50%", "60%", "70%", "77%", "85%", "100%"], near.call(sc, v.scale), set_.call(func(i: int) -> void: opt("scale", sc[i])))),
		line("Smooth edges", "", seg(["Off", "Fast", "Best"], mini(2, int(v.aa)), set_.call(func(i: int) -> void: opt("aa", i)))),
		line("Shadows", "", seg(["Off", "Low", "Medium", "High", "Ultra"], int(v.shadow), set_.call(func(i: int) -> void: opt("shadow", i)))),
		line("Shading in corners", "", seg(["Off", "On", "Best"], int(v.ao), set_.call(func(i: int) -> void: opt("ao", i)))),
		line("Bounced light", "Beautiful and expensive.", seg(["Off", "On"], int(v.gi), set_.call(func(i: int) -> void: opt("gi", i)))),
		line("Reflections", "", seg(["Simple", "Detailed"], int(v.ssr), set_.call(func(i: int) -> void: opt("ssr", i)))),
		line("Glow", "", seg(["Off", "On"], int(v.glow), set_.call(func(i: int) -> void: opt("glow", i)))),
		line("Plants and small things", "", seg(["None", "Few", "Many", "All"], near.call(pl, v.plants), set_.call(func(i: int) -> void: opt("plants", pl[i])))),
		line("View distance", "", seg(["Shortest", "Short", "Medium", "Far", "Farthest"], near.call(fa, v.far), set_.call(func(i: int) -> void: opt("far", fa[i])))),
		line("Smoke and sparks", "", seg(["Few", "Some", "All"], near.call(fx, v.fx), set_.call(func(i: int) -> void: opt("fx", fx[i])))),
		line("For older computers", "Uses OpenGL. Plainer, but it runs almost anywhere. Takes effect the next time you start the game.", seg(["Off", "On"], 1 if s.renderer == "gl_compatibility" else 0, set_.call(func(i: int) -> void: renderer("gl_compatibility" if i else "")))),
		{ t = "h3", text = "Thanks" }, { t = "p", text = Credits.TEXT, size = 16, w = 1080, dim = 1 } ]
	return L
func renderer(r: String) -> void:
	s.renderer = r; save(); var f := FileAccess.open("user://graphics.cfg", FileAccess.WRITE); if f: f.store_string("[rendering]\nrenderer/rendering_method=\"%s\"\n" % r if r else "\n")
