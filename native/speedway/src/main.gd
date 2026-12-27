extends Node3D
var w: World; var cars: Array[Car] = []; var me: Car; var cam := Camera3D.new(); var t := -4.2; var cy := 0.0; var shake := 0.0; var fov := 68.0; var shot := ""; var shot_at := 0; var frames := 0; var inside := false; var phase := "load"; var spinc := 2.5; var snd: Sound; var done_at := 0.0; var place := 1; var tock := 9
var hud: Control; var big: Label; var l_place: Label; var l_lap: Label; var l_spd: Label; var l_time: Label; var menu: Control; var l_who: Label; var l_ride: Label; var stop: Control; var loadl: Label
const WHO := ["dog", "shark", "dragon", "robot", "pirate", "fox", "knight", "alien", "gorilla", "astro", "wizard"]
const NAME := ["Rajah the dachshund", "Shark", "Dragon", "Robot", "Pirate", "Fox", "Knight", "Alien", "Gorilla", "Astronaut", "Wizard"]
const RIDE := ["rascal", "dart", "bruiser", "hopper", "trident", "wasp", "mammoth"]
const RNAME := ["Rascal, classic kart", "Dart, racing kart", "Bruiser, muscle kart", "Hopper, dune kart", "Trident, tri-bike", "Wasp, motorcycle", "Mammoth, tank"]
const COL := ["#d8283f", "#2c5fd6", "#ffb31f", "#1fa88a", "#ff5fb0", "#37c8e8", "#7a4be0", "#5fc24a"]
const LAPS := 3
var who := 0; var ride := 0; var paint := 0
func label(p: Node, size: int, at: Vector2, preset := Control.PRESET_TOP_LEFT, face := "bagel") -> Label:
	var l := Label.new(); l.add_theme_font_override("font", load("res://art/font/%s.ttf" % face)); l.add_theme_font_size_override("font_size", size); l.add_theme_constant_override("outline_size", size / 5); l.add_theme_color_override("font_outline_color", Color(.06, .05, .1, .75)); p.add_child(l); l.set_anchors_and_offsets_preset(preset); l.position += at; return l
func box(vis: bool) -> Control: var c := Control.new(); c.set_anchors_preset(Control.PRESET_FULL_RECT); c.mouse_filter = Control.MOUSE_FILTER_IGNORE; c.visible = vis; ui.add_child(c); return c
var ui := CanvasLayer.new(); var stage: Stage; var pace := []; var level := 0; var fpsl: Label
## when the graphics card cannot keep up, give up the dearest effects one at a time
func keep_up(dt: float) -> void:
	if shot or dt > .3: return
	pace.append(dt)
	if pace.size() < 150: return
	pace.sort(); var mid: float = pace[75]; pace.clear()
	if fpsl.visible: fpsl.text = "%d fps, quality step %d" % [1.0 / mid, level]
	if mid > 1.0 / 52.0 and level < 5:
		level += 1; print("quality step ", level, " at ", 1.0 / mid, " fps")
		match level:
			1: stage.env.sdfgi_enabled = false
			2: stage.env.ssil_enabled = false; RenderingServer.directional_shadow_atlas_set_size(4096, true)
			3: get_viewport().scaling_3d_mode = Viewport.SCALING_3D_MODE_FSR2; get_viewport().scaling_3d_scale = .77
			4: get_viewport().scaling_3d_scale = .59; stage.env.ssao_enabled = false; stage.sun.directional_shadow_max_distance = 90.0
			5: get_viewport().scaling_3d_scale = .5; RenderingServer.directional_shadow_atlas_set_size(2048, true); stage.env.glow_enabled = false
func _ready() -> void:
	add_child(ui); process_mode = Node.PROCESS_MODE_ALWAYS
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--art="):
			for p in a.substr(6).split("|", false): if not ProjectSettings.load_resource_pack(p, false): push_error("missing art " + p)
		if a.begins_with("--shot="): shot = a.substr(7).split(",")[0]; shot_at = int(a.substr(7).split(",")[1])
	var back := ColorRect.new(); back.color = Color("#16324a"); back.set_anchors_preset(Control.PRESET_FULL_RECT); ui.add_child(back); loadl = label(ui, 64, Vector2(-330, -60), Control.PRESET_CENTER); loadl.text = "Raking the beach..."
	for i in 3: await get_tree().process_frame
	var t0 := Time.get_ticks_msec(); w = World.new(Tracks.beach()); var st := Stage.new(); stage = st; add_child(st); st.build(w); print("built in ", Time.get_ticks_msec() - t0, " ms")
	snd = Sound.new(); add_child(snd); add_child(cam); cam.far = 6000.0; cam.near = .08; cam.current = true; screens(); grid(); trial(); back.queue_free(); loadl.queue_free(); phase = "menu"
	if "--laps" in OS.get_cmdline_user_args():
		start(); me.bot = true; var mx := 0.0; var t1 := Time.get_ticks_usec()
		for i in 60 * 260: tick(1.0 / 60.0); for c in cars: mx = maxf(mx, absf(c.fwd))
		for c in cars: print("car ", cars.find(c), " laps ", snappedf(c.prog / w.length, .01), " y ", snappedf(c.position.y, .1))
		print("tick ms ", (Time.get_ticks_usec() - t1) / 15600000.0); print("lap length ", w.length, " top ", mx); get_tree().quit(); return
	if shot:
		if shot_at > 0:
			start(); me.bot = true
			for i in shot_at: tick(1.0 / 60.0)
			cy = me.yaw; look(1.0)
func screens() -> void:
	hud = box(false); l_place = label(hud, 120, Vector2(48, 20)); l_lap = label(hud, 44, Vector2(56, 170)); l_time = label(hud, 36, Vector2(56, 228), Control.PRESET_TOP_LEFT, "sofia"); l_spd = label(hud, 84, Vector2(-420, -150), Control.PRESET_BOTTOM_RIGHT); l_spd.custom_minimum_size.x = 370; l_spd.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	big = label(hud, 170, Vector2(-600, -280), Control.PRESET_CENTER); big.custom_minimum_size.x = 1200; big.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	menu = box(true); label(menu, 128, Vector2(80, 50)).text = "Sukhu Speedway"; label(menu, 40, Vector2(90, 214), Control.PRESET_TOP_LEFT, "sofia").text = "Sunburn Bay, an early look at the new version"
	l_who = label(menu, 60, Vector2(90, -330), Control.PRESET_BOTTOM_LEFT); l_ride = label(menu, 60, Vector2(90, -250), Control.PRESET_BOTTOM_LEFT)
	label(menu, 34, Vector2(90, -140), Control.PRESET_BOTTOM_LEFT, "sofia").text = "Left and right: driver.   Up and down: vehicle.   C: color.   Enter: race.   Esc: quit."
	fpsl = label(ui, 26, Vector2(-420, 20), Control.PRESET_TOP_RIGHT, "sofia"); fpsl.visible = false
	stop = box(false); label(stop, 100, Vector2(-190, -190), Control.PRESET_CENTER).text = "Paused"; label(stop, 40, Vector2(-420, -30), Control.PRESET_CENTER, "sofia").text = "Esc: keep driving.   M: back to the menu.   Q: quit the game."
func grid() -> void:
	for c in cars: c.queue_free()
	cars.clear(); var rest := range(11).filter(func(k: int) -> bool: return k != who); rest.shuffle()
	for i in 8:
		var c := Car.new(); add_child(c); var k: int = who if i == 0 else rest[i - 1]; c.setup(w, RIDE[ride if i == 0 else (i - 1) % 6], WHO[k], Color(COL[(paint + i) % 8]), 7 - i, 1.0 if i == 0 else .9 + .012 * i); c.bot = i > 0; c.up = Vector3.UP; c.pose(1.0 / 60.0); cars.append(c)
	me = cars[0]; cy = me.yaw; me.landed.connect(func(h: float) -> void: shake = minf(1.0, h * .045); snd.hit("land" if h < 16.0 else "crash", 3, -8.0))
	l_who.text = NAME[who]; l_ride.text = RNAME[ride]
func start() -> void: phase = "race"; t = -4.2; tock = 9; done_at = 0.0; menu.visible = false; hud.visible = true; snd.music("m_beach.ogg"); cy = me.yaw
func to_menu() -> void: phase = "menu"; stop.visible = false; hud.visible = false; menu.visible = true; snd.music("m_menu.ogg"); grid()
func _unhandled_input(e: InputEvent) -> void:
	if not e.is_pressed() or e.is_echo(): return
	var k := (e as InputEventKey).physical_keycode if e is InputEventKey else KEY_NONE; var b := (e as InputEventJoypadButton).button_index if e is InputEventJoypadButton else -1
	if phase == "menu":
		var old := [who, ride, paint]
		if k in [KEY_RIGHT, KEY_D] or b == JOY_BUTTON_DPAD_RIGHT: who = (who + 1) % 11
		if k in [KEY_LEFT, KEY_A] or b == JOY_BUTTON_DPAD_LEFT: who = (who + 10) % 11
		if k in [KEY_DOWN, KEY_S] or b == JOY_BUTTON_DPAD_DOWN: ride = (ride + 1) % 7
		if k in [KEY_UP, KEY_W] or b == JOY_BUTTON_DPAD_UP: ride = (ride + 6) % 7
		if k == KEY_C or b == JOY_BUTTON_Y: paint = (paint + 1) % 8
		if old != [who, ride, paint]: snd.hit("click", 2); grid()
		if k in [KEY_ENTER, KEY_KP_ENTER, KEY_SPACE] or b == JOY_BUTTON_A: start()
		if k == KEY_ESCAPE: get_tree().quit()
	elif phase == "race":
		if done_at > 0.0 and (k == KEY_ENTER or b == JOY_BUTTON_A): to_menu(); return
		if k == KEY_ESCAPE or b == JOY_BUTTON_START: phase = "pause"; stop.visible = true
		if k == KEY_V or b == JOY_BUTTON_BACK: inside = not inside
		if k == KEY_R or b == JOY_BUTTON_B: me.reset()
	elif phase == "pause":
		if k == KEY_ESCAPE or b == JOY_BUTTON_START: phase = "race"; stop.visible = false
		if k == KEY_M: to_menu()
		if k == KEY_Q: get_tree().quit()
	if k == KEY_F3: fpsl.visible = not fpsl.visible
	if k == KEY_F11: DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED if DisplayServer.window_get_mode() != DisplayServer.WINDOW_MODE_WINDOWED else DisplayServer.WINDOW_MODE_FULLSCREEN)
func keys() -> void:
	var k := func(a: Key, b: Key) -> float: return 1.0 if Input.is_physical_key_pressed(a) or Input.is_physical_key_pressed(b) else 0.0
	me.inp.thr = maxf(k.call(KEY_W, KEY_UP), Input.get_joy_axis(0, JOY_AXIS_TRIGGER_RIGHT)); me.inp.brk = maxf(k.call(KEY_S, KEY_DOWN), Input.get_joy_axis(0, JOY_AXIS_TRIGGER_LEFT)); var j := Input.get_joy_axis(0, JOY_AXIS_LEFT_X)
	me.inp.steer = clampf(k.call(KEY_D, KEY_RIGHT) - k.call(KEY_A, KEY_LEFT) + (j if absf(j) > .12 else 0.0), -1, 1); me.inp.hand = k.call(KEY_SHIFT, KEY_CTRL) > 0 or Input.is_joy_button_pressed(0, JOY_BUTTON_RIGHT_SHOULDER); me.inp.jump = k.call(KEY_SPACE, KEY_SPACE) > 0 or Input.is_joy_button_pressed(0, JOY_BUTTON_A)
func tick(dt: float) -> void:
	t += dt
	if not me.bot: keys()
	var bo := me.bst
	for c in cars: c.p0 = c.global_transform if c.p1 == Transform3D() else c.p1; c.global_transform = c.p0; c.drive(dt, t >= 0.0)
	for i in cars.size():
		for j in range(i + 1, cars.size()):
			var a := cars[i]; var b := cars[j]; var d := b.position - a.position; var q := Vector2(d.x, d.z).length()
			if absf(d.y) < 1.5 and q < 2.3 and q > .01:
				var n := Vector3(d.x, 0, d.z) / q; var o := (2.3 - q) / 2.0; a.position -= n * o; b.position += n * o; var k := (b.v - a.v).dot(n)
				if k < 0.0:
					a.v += n * k * .7; b.v -= n * k * .7
					if k < -4.0 and (a == me or b == me): snd.hit("crash", 3, -14.0); shake = maxf(shake, .3)
	for c in cars: c.p1 = c.global_transform
	if me.bst > bo + .3: snd.hit("boost", 2, -8.0)
	place = 1
	for c in cars: if c != me and c.prog > me.prog: place += 1
	if me.lap >= LAPS and done_at == 0.0: done_at = t; me.bot = true; snd.hit("win", 1, -4.0)
func look(dt: float) -> void:
	var p := me.position
	if phase == "menu":
		spinc += dt * .22; var o := Vector3(sin(spinc) * 3.9, 1.35, cos(spinc) * 3.9); cam.position = p + o; cam.position.y = maxf(cam.position.y, w.probe(cam.position.x, cam.position.z) + .5); cam.fov = 48; cam.look_at(p + Vector3.UP * .75); return
	var sp := absf(me.fwd); cy = lerp_angle(cy, me.yaw, 1.0 - exp(-6.5 * dt)); var F := Vector3(sin(cy), 0, cos(cy)); shake *= exp(-5.0 * dt); fov = lerpf(fov, 66.0 + sp * .42 + (10.0 if me.bst > 0.0 else 0.0), 1.0 - exp(-4.0 * dt)); cam.fov = minf(fov, 98.0) * .82; var jit := Vector3(randf() - .5, randf() - .5, randf() - .5) * shake * .35
	if inside: var B := me.global_basis; cam.position = p + B * Vector3(0, 1.32, .25) + jit * .4; cam.look_at(cam.position + B.z, B.y); return
	var q := p - F * (5.0 + sp * .025) + Vector3.UP * 2.1; q.y = maxf(q.y, w.probe(q.x, q.z) + 1.0); cam.position = q + jit; cam.look_at(p + F * 5.0 + Vector3.UP * 1.05); cam.rotate_object_local(Vector3.BACK, me.steer * .02 * minf(1.0, sp / 20.0))
func clock(s: float) -> String: return "%d:%05.2f" % [int(s) / 60, fmod(s, 60.0)]
func _process(dt: float) -> void:
	if phase == "load": return
	if not shot and phase == "race":
		var f := Engine.get_physics_interpolation_fraction()
		for c in cars: if c.p1 != Transform3D(): c.global_transform = c.p0.interpolate_with(c.p1, f)
	keep_up(dt)
	if phase != "pause" and not (shot and phase == "race"): look(dt)
	snd.drive(me, dt, phase == "race")
	if phase == "race":
		l_place.text = str(place) + ["st", "nd", "rd"][place - 1] if place < 4 else str(place) + "th"; l_lap.text = "Lap %d of %d" % [clampi(me.lap + 1, 1, LAPS), LAPS]; l_time.text = clock(maxf(0, t)) if done_at == 0.0 else clock(done_at); l_spd.text = "%d km/h" % (absf(me.fwd) * 3.6)
		var n := ceili(-t); big.text = str(n) if n > 0 and n <= 3 else "Go!" if t >= 0.0 and t < .8 else "Finished!  Press Enter" if done_at > 0.0 else ""; big.add_theme_font_size_override("font_size", 90 if done_at > 0.0 else 170)
		if n != tock and n < 4 and n >= 0: tock = n; snd.hit("click", 2, -2.0, .8 if n > 0 else 1.5)
	if shot:
		frames += 1; print("frame ", frames, " ", Time.get_ticks_msec(), "  tris ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME), " calls ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME))
		if frames == 9: get_viewport().get_texture().get_image().save_png(shot); print("saved"); get_tree().quit()
func _physics_process(dt: float) -> void:
	if phase == "race" and not shot: tick(dt)

func trial() -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--off="):
			for o in a.substr(6).split(","):
				if o == "pcss": stage.sun.light_angular_distance = 0.0
				if o == "ssil": stage.env.ssil_enabled = false
				if o == "ssao": stage.env.ssao_enabled = false
				if o == "sun": stage.sun.shadow_enabled = false
				if o == "sea": for q in stage.get_children(): if q is MeshInstance3D and q.mesh is PlaneMesh: q.visible = false
				if o == "leaf": for q in stage.get_children(): if q is MultiMeshInstance3D: q.visible = false
				if o == "dust": for c in cars: for d in c.dust: d.visible = false
