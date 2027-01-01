extends Node3D
var host := Host.new(); var ui := UIKit.new(); var gfx := Gfx.new(); var snd := Sound.new(); var cam := Camera3D.new(); var page := Page.new(); var ground := Ground.new(); var stat := Shapes.new(); var live := Shapes.new(); var statv := -1.0; var ticks := 0; var keys := Keys.new(); var F: Array = []; var cost: Array = []; var open_ := false; var steps: Array = []; var said := 0.0; var shots: Array = []; var part := [0, 0, 0, 0]; var puffs := Puffs.new(); var toys := Models.new(); var bang := Blasts.new(); var flash := OmniLight3D.new()
const KEYROWS := [["KeyW", "Up, forward, speed up"], ["KeyS", "Down, back, brake"], ["KeyA", "Left"], ["KeyD", "Right"], ["KeyF", "War: enter a unit. Rumble: punch"], ["KeyR", "Headbutt or belly slam"], ["Space", "Jump. War: last alert"], ["KeyG", "Hold to grab"], ["KeyQ", "War: attack move, or turn left"], ["KeyE", "War: turn right. Highway: steal a club"], ["KeyX", "War: stop"], ["KeyZ", "War: whole army"], ["KeyH", "War: go home"], ["KeyJ", "Highway: punch. Player two: jump"], ["KeyK", "Highway: kick. Player two: punch"], ["KeyL", "Highway: steal a club. Player two: grab"], ["KeyI", "Player two: headbutt"], ["ArrowUp", "Player two: up"], ["ArrowDown", "Player two: down"], ["ArrowLeft", "Player two: left"], ["ArrowRight", "Player two: right"], ["KeyP", "Pause"]]
const PADROWS := [[0, "Jump. Highway: gas"], [1, "Rumble: grab. Highway: brake"], [2, "Punch"], [3, "Headbutt. Highway: kick"], [5, "Grab, steal a club"], [6, "Highway: brake"], [7, "Punch. Highway: gas"], [9, "Pause"]]
func arg(n: String) -> String:
	for a in OS.get_cmdline_user_args(): if a.begins_with("--" + n + "="): return a.substr(n.length() + 3)
	return ""
func _ready() -> void:
	if DisplayServer.get_name() == "headless": get_window().size = Vector2i(1920, 1080)
	get_tree().auto_accept_quit = false; var t0 := Time.get_ticks_msec(); add_child(host); add_child(page); add_child(ui); host.ui = ui; ui.host = host; ui.layer = 20; host.command.connect(act); add_child(snd); add_child(cam); cam.far = 6000; cam.near = .15; cam.current = true
	ui.look.merge({ font = "res://art/font/rubik600.ttf", head = "res://art/font/dela.ttf", ink = Color("#fff1d6"), dim = Color(1, .945, .84, .75), main = Color("#f0432c"), card = Color("#2a1836f4"), btn = Color("#47305a"), on = Color("#ffc52e"), on_ink = Color("#2a1836"), size = 24 }, true)
	host.boot(["res://core/canvas.js", "res://core/dom.js"]); gfx.still = true; add_child(gfx); gfx.start(host); keys.start(host, KEYROWS, PADROWS); add_child(ground); ground.start(host, gfx); gfx.bind(ground.env, ground.sun)
	for k in DirAccess.get_files_at("res://art/icon"): var n := k.trim_suffix(".import").trim_suffix(".remap"); if n.ends_with(".png"): page.pictures["icon/" + n.get_basename()] = load("res://art/icon/" + n)
	host.more(["res://js/three.js.txt"]); page.key = func(f: String, b: int) -> String: return "dela" if "Dela" in f else "rubik700" if b else "rubik400"
	page.start(host, { rubik400 = "res://art/font/rubik400.ttf", rubik600 = "res://art/font/rubik600.ttf", rubik700 = "res://art/font/rubik700.ttf", dela = "res://art/font/dela.ttf" }); host.js("page", [FileAccess.get_file_as_string("res://js/page.html.txt")]); host.js("setup", [arg("name"), arg("room")]); host.more(["res://js/game.js.txt"])
	add_child(puffs); puffs.start(host); flash.omni_range = 16; flash.light_energy = 0; flash.light_color = Color("#ffb765"); add_child(flash); many(); gfx.changed.connect(many); add_child(stat); stat.start(host, 0, false); add_child(live); live.start(host, 6, true); add_child(toys); toys.start(host, "res://art/toy/", ["hq", "boi", "dep", "gym", "gar", "tow", "towH", "glv", "sil", "fist", "tnk", "tnkT", "tnkG", "dzr", "dzrB", "cat", "catT", "catA", "blp", "bik", "whl"]); add_child(bang); bang.start("res://art/fx/blast.png"); if arg("js"): var j: Array = JSON.parse_string("[" + arg("js") + "]"); host.js("hook", j); host.take()
	if arg("do"): steps = JSON.parse_string(FileAccess.get_file_as_string(arg("do")))
	if arg("shot"): shots = Array(arg("shot").split(","))
	if testing(): drawing(false)
	print("built in ", Time.get_ticks_msec() - t0, " ms"); if arg("tab"): keys.tab = arg("tab"); settings()
func many() -> void: host.js("setmany9", [gfx.v.fx])
func testing() -> bool: return arg("shot") != "" or "--laps" in OS.get_cmdline_user_args()
func act(c: Array) -> void:
	if page.act(c): return
	match c[0]:
		"flash": flash.position = Vector3(c[1], c[2], c[3]); flash.omni_range = 12.0 + 8.0 * float(c[4]); flash.light_energy = 9.0 * float(c[4])
		"blast": bang.add(Vector3(c[1], c[2], c[3]), c[4], int(c[5]))
		"clear": ground.clear(); bang.L.clear()
		"air": ground.air(c[1]); if ground.env.has_meta("no_gi"): gfx.bind(ground.env, ground.sun)
		"mesh": ground.mesh(c[1])
		"plants": ground.plants(c[1], int(c[2]), c[3], c[4])
		"water": ground.water(c[1], c[2], c[3])
		"snd": snd.play(c[1], c[2])
		"vol": snd.levels(c[1], c[2])
		"engine": snd.engine(c[1], bool(int(c[2])))
		"tune": snd.tune(c[1], c[2])
		"graphics": settings()
		"meter": gfx.fps.visible = not gfx.fps.visible
func settings() -> void:
	open_ = true; keys.sheet(ui, gfx, "#2a1836aa", settings, close_set)
func close_set() -> void: open_ = false; keys.ask = ""; ui.show_layer("settings", null)
func _input(e: InputEvent) -> void:
	if e is InputEventKey and e.pressed and e.keycode == KEY_F11: gfx.s.window = 0 if int(gfx.s.window) else 1; gfx.save(); gfx.window(); return
	if open_: if keys.hears(e): get_viewport().set_input_as_handled(); return
		if e is InputEventKey and e.pressed and e.keycode == KEY_ESCAPE: close_set(); get_viewport().set_input_as_handled()
		return
	if e is InputEventKey and not get_viewport().gui_get_focus_owner() is LineEdit:
		var q := keys.turn(e as InputEventKey)
		if q == null: get_viewport().set_input_as_handled(); return
		if page.feed(q): get_viewport().set_input_as_handled()
		return
	if page.feed(e): get_viewport().set_input_as_handled()
func _notification(w: int) -> void:
	if w == NOTIFICATION_WM_CLOSE_REQUEST: host.leave()
	if w == NOTIFICATION_APPLICATION_FOCUS_OUT and host.vm and not testing(): host.js("blurred", [])
func pads() -> void:
	var L := []; for d in Input.get_connected_joypads(): var B := keys.buttons(d).map(func(v: float) -> int: return 1 if v > .4 else 0)
		L.append([B, Input.get_joy_axis(d, 0), Input.get_joy_axis(d, 1), Input.get_joy_axis(d, 2), Input.get_joy_axis(d, 3)])
	if L.size() or part[3]: part[3] = L.size(); host.js("setpads", L)
func _process(dt: float) -> void:
	var a := Time.get_ticks_usec(); ticks += 1; pads(); if testing(): host.fake += 1000.0 / 60; host.step(1.0 / 60)
	else: host.step(dt)
	host.js("raf", [host.now()]); var b := Time.get_ticks_usec(); host.take(); var f: Variant = host.js("frame9"); if not f is Array: return
	F = f; cam.position = Vector3(F[0], F[1], F[2]); cam.quaternion = Quaternion(F[3], F[4], F[5], F[6]).normalized(); cam.fov = F[7]; if F[24] != statv: statv = F[24]; stat.fill(1)
	var c := Time.get_ticks_usec(); live.fill(F[8]); toys.fill(F[8]); var st := 1.0 / 60 if testing() else dt; puffs.fill(st); flash.light_energy = maxf(0.0, flash.light_energy - st * 40.0); flash.visible = flash.light_energy > .02; ground.frame(F); ground.follow(cam.position); var reach: float = clampf((cam.position - Vector3(F[9], F[10], F[11])).length() + F[12] * 1.4, 40.0, 260.0); if absf(reach - ground.sun.get_meta("reach_", 0.0)) > 12.0: ground.sun.set_meta("reach_", reach); ground.sun.directional_shadow_max_distance = reach * [.5, .7, .9, 1.0, 1.2][int(gfx.v.shadow)]
	if testing() or arg("do"):
		cost.append(Time.get_ticks_usec() - a)
		if arg("slow") and cost[-1] > 120000: print("SLOW ", ticks / 60.0, " ", cost[-1] / 1000, " rules ", (b - a) / 1000, " page ", (c - b) / 1000)
		part[0] += b - a; part[1] += c - b; part[2] += Time.get_ticks_usec() - c; check()
## --shot=file,tick,file,tick…; --laps only plays for a while; --do=file: [[second, "what", ...], ...]
func check() -> void:
	if steps.size() or arg("do"):
		var t := ticks / 60.0 if testing() else host.now() / 1000.0
		while steps.size() and t >= float(steps[0][0]):
			var q: Array = steps.pop_front(); print("do ", q); if q[1] == "quit": report(); host.leave()
			elif q[1] == "key": host.js("keyev", [int(q[3]), q[2], q[2], 0, 0])
			elif q[1] == "mouse": host.js("mouse", q.slice(2))
			elif q[1] == "real": var m: Array = host.js("hook", ["ev", q[2]]); var at: Vector2 = get_viewport().get_final_transform() * Vector2(m[0], m[1]); print("real ", m, " ", at); var mv := InputEventMouseMotion.new(); mv.position = at; mv.global_position = at; Input.parse_input_event(mv); for on: bool in [true, false]: var c := InputEventMouseButton.new(); c.button_index = MOUSE_BUTTON_LEFT; c.pressed = on; c.position = at; c.global_position = at; Input.parse_input_event(c)
			elif q[1] == "aim": var m: Array = host.js("hook", ["ev", q[2]]); print("aim ", m); for k: String in q[3]: host.js("mouse", [k, m[0], m[1], q[4] if q.size() > 4 else 0, 0, 0, 0])
			elif q[1] == "click": for k in ["move", "down", "up"]: host.js("mouse", [k, q[2], q[3], q[4] if q.size() > 4 else 0, 0, 0, 0])
			else: print("js ", JSON.stringify(host.js("hook", q.slice(1)))); host.take()
	if shots.size() >= 2:
		if ticks == int(shots[1]) - 1: drawing(true)
		elif ticks == int(shots[1]): var n: String = shots[0]; shots = shots.slice(2); await keep(n); drawing(false); if shots.is_empty(): report(); host.leave()
	elif "--laps" in OS.get_cmdline_user_args() and ticks >= (int(arg("ticks")) if arg("ticks") else 1800): report(); print("finished ", JSON.stringify(host.js("hook", ["info"]))); host.leave()
func report() -> void:
	if "--heavy" in OS.get_cmdline_user_args(): gfx.heavy(self)
	var k := cost.slice(30); k.sort(); if k.size(): print("tick typical ", k[k.size() / 2] / 1000.0, " ms, slowest hundredth ", k[k.size() * 99 / 100] / 1000.0, " worst ", k[-1] / 1000.0, "   rules ", part[0] / 1000.0 / ticks, " page ", part[1] / 1000.0 / ticks, " shapes ", part[2] / 1000.0 / ticks)
func keep(f: String) -> void: await RenderingServer.frame_post_draw; get_viewport().get_texture().get_image().save_png(f); print("saved ", f, " draws ", Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME), " tris ", Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME))
func drawing(on: bool) -> void: RenderingServer.render_loop_enabled = on; get_viewport().disable_3d = not on
