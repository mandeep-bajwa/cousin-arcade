class_name Shell extends Node3D
## What every game with its own web page shares: start, screens, mouse and keys, graphics settings, tests. A game fills in faces(), scene(), told() and frame().
var host := Host.new(); var ui := UIKit.new(); var gfx := Gfx.new(); var cam := Camera3D.new(); var page := Page.new(); var ticks := 0; var cost: Array = []; var open_ := false; var steps: Array = []; var shots: Array = []; var part := [0, 0, 0]; var padn := 0; var look := {}; var scripts := []; var after_ := []
func arg(n: String) -> String:
	for a in OS.get_cmdline_user_args(): if a.begins_with("--" + n + "="): return a.substr(n.length() + 3)
	return ""
func faces() -> Dictionary: return {}
func facekey(_f: String, b: int) -> String: return faces().keys()[1 if b else 0]
func scene() -> void: pass
func ready_() -> void: pass
func told(_c: Array) -> void: pass
func frame(_f: Array, _dt: float) -> void: pass
func _ready() -> void:
	if DisplayServer.get_name() == "headless": get_window().size = Vector2i(1920, 1080)
	get_tree().auto_accept_quit = false; var t0 := Time.get_ticks_msec(); add_child(host); add_child(page); add_child(ui); host.ui = ui; ui.host = host; ui.layer = 20; host.command.connect(act); add_child(cam); cam.current = true; ui.look.merge(look, true)
	host.boot(["res://core/canvas.js", "res://core/dom.js"]); gfx.still = true; add_child(gfx); gfx.start(host); Mats.gl = gfx.gl; scene(); page.key = facekey; host.more(scripts); page.start(host, faces()); host.js("page", [FileAccess.get_file_as_string("res://js/page.html.txt")]); host.js("setup", [arg("name"), arg("room")]); host.more(after_); ready_()
	if arg("js"): host.js("hook", JSON.parse_string("[" + arg("js") + "]")); host.take()
	if arg("do"): steps = JSON.parse_string(FileAccess.get_file_as_string(arg("do")))
	if arg("shot"): shots = Array(arg("shot").split(","))
	if testing(): drawing(false)
	print("built in ", Time.get_ticks_msec() - t0, " ms"); if arg("tab") == "gfx": settings()
func testing() -> bool: return arg("shot") != "" or "--laps" in OS.get_cmdline_user_args()
func act(c: Array) -> void:
	if page.act(c): return
	match c[0]:
		"graphics": settings()
		"meter": gfx.fps.visible = not gfx.fps.visible
		_: told(c)
func settings() -> void:
	open_ = true; ui.show_layer("settings", { t = "layer", shade = "#000000a0", block = 1, z = 25, k = [{ t = "abs", at = "c", k = [{ t = "card", pad = 34, k = [{ t = "col", gap = 18, k = [{ t = "h2", text = "Graphics and window" }, { t = "scroll", id = "setsc", w = 1180, h = minf(680.0, get_viewport().get_visible_rect().size.y - 240.0), k = [{ t = "col", gap = 13, k = gfx.page(settings) }] }, { t = "btn", text = "Done", kind = "main", id = "sdone", own = "start", w = 200, on = close_set }] }] }] }] })
func close_set() -> void: open_ = false; ui.show_layer("settings", null)
func _input(e: InputEvent) -> void:
	if e is InputEventKey and e.pressed and e.keycode == KEY_F11: gfx.s.window = 0 if int(gfx.s.window) else 1; gfx.save(); gfx.window(); return
	if e is InputEventKey and e.pressed and e.keycode == KEY_F3: gfx.fps.visible = not gfx.fps.visible; return
	if open_: if e is InputEventKey and e.pressed and e.keycode == KEY_ESCAPE: close_set(); get_viewport().set_input_as_handled()
		return
	if page.feed(e): get_viewport().set_input_as_handled()
func _notification(w: int) -> void:
	if w == NOTIFICATION_WM_CLOSE_REQUEST:
		if host.vm: host.js("leaving")
		host.take(); host.poll(); host.leave()
	if w == NOTIFICATION_APPLICATION_FOCUS_OUT and host.vm and not testing(): host.js("blurred", [])
func pads() -> void:
	var L := []; for d in Input.get_connected_joypads(): var B := []; for b: int in [JOY_BUTTON_A, JOY_BUTTON_B, JOY_BUTTON_X, JOY_BUTTON_Y, JOY_BUTTON_LEFT_SHOULDER, JOY_BUTTON_RIGHT_SHOULDER, -4, -5, JOY_BUTTON_BACK, JOY_BUTTON_START, JOY_BUTTON_LEFT_STICK, JOY_BUTTON_RIGHT_STICK, JOY_BUTTON_DPAD_UP, JOY_BUTTON_DPAD_DOWN, JOY_BUTTON_DPAD_LEFT, JOY_BUTTON_DPAD_RIGHT]: B.append(1 if (Input.is_joy_button_pressed(d, b) if b >= 0 else Input.get_joy_axis(d, -b) > .4) else 0)
		L.append([B, Input.get_joy_axis(d, 0), Input.get_joy_axis(d, 1), Input.get_joy_axis(d, 2), Input.get_joy_axis(d, 3)])
	if L.size() or padn: padn = L.size(); host.js("setpads", L)
func _process(dt: float) -> void:
	var a := Time.get_ticks_usec(); ticks += 1; pads(); if testing(): dt = 1.0 / 60; host.fake += 1000.0 / 60
	host.step(dt); host.js("raf", [host.now()]); var b := Time.get_ticks_usec(); host.take(); var f: Variant = host.js("frame9"); var c := Time.get_ticks_usec(); frame(f if f is Array else [], dt)
	if testing() or arg("do"):
		cost.append(Time.get_ticks_usec() - a)
		if arg("slow") and cost[-1] > 120000: print("SLOW ", ticks / 60.0, " ", cost[-1] / 1000, " rules ", (b - a) / 1000, " page ", (c - b) / 1000)
		part[0] += b - a; part[1] += c - b; part[2] += Time.get_ticks_usec() - c; check()
## --shot=file,tick,file,tick...; --laps plays for a while; --do=file: [[second, "what", ...], ...]
func check() -> void:
	if arg("do"):
		var t := ticks / 60.0 if testing() else host.now() / 1000.0
		while steps.size() and t >= float(steps[0][0]):
			var q: Array = steps.pop_front(); print("do ", q); if q[1] == "quit": report(); host.leave(); return
			elif q[1] == "key": host.js("keyev", [int(q[3]), q[2], q[2], 0, 0])
			elif q[1] == "mouse": host.js("mouse", q.slice(2))
			elif q[1] == "real": var m: Array = host.js("hook", ["ev", q[2]]); var at: Vector2 = get_viewport().get_final_transform() * Vector2(m[0], m[1]); print("real ", m, " ", at); var mv := InputEventMouseMotion.new(); mv.position = at; mv.global_position = at; Input.parse_input_event(mv); for on: bool in [true, false]: var c := InputEventMouseButton.new(); c.button_index = MOUSE_BUTTON_LEFT; c.pressed = on; c.position = at; c.global_position = at; Input.parse_input_event(c)
			elif q[1] == "aim": var m: Array = host.js("hook", ["ev", q[2]]); print("aim ", m); for k: String in q[3]: host.js("mouse", [k, m[0], m[1], q[4] if q.size() > 4 else 0, 0, 0, 0])
			elif q[1] == "click": for k in ["move", "down", "up"]: host.js("mouse", [k, q[2], q[3], q[4] if q.size() > 4 else 0, 0, 0, 0])
			else: print("js ", JSON.stringify(host.js("hook", q.slice(1)))); host.take()
	if shots.size() >= 2:
		if ticks == int(shots[1]) - (int(arg("warm")) if arg("warm") else 2): drawing(true)
		elif ticks == int(shots[1]): var n: String = shots[0]; shots = shots.slice(2); await keep(n); drawing(false); if shots.is_empty(): report(); host.leave()
	elif "--laps" in OS.get_cmdline_user_args() and ticks >= (int(arg("ticks")) if arg("ticks") else 1800): report(); print("finished ", JSON.stringify(host.js("hook", ["info"]))); host.leave()
func report() -> void:
	if "--heavy" in OS.get_cmdline_user_args(): heavy()
	var k := cost.slice(30); k.sort(); if k.size(): print("tick typical ", k[k.size() / 2] / 1000.0, " ms, slowest hundredth ", k[k.size() * 99 / 100] / 1000.0, " worst ", k[-1] / 1000.0, "   rules ", part[0] / 1000.0 / ticks, " page ", part[1] / 1000.0 / ticks, " shapes ", part[2] / 1000.0 / ticks)
## --heavy: what costs the most triangles
func heavy() -> void:
	var L := []; for q: Node in find_children("*", "GeometryInstance3D", true, false):
		var m: Mesh = null; var n := 1; if q is MeshInstance3D: m = q.mesh
		elif q is MultiMeshInstance3D and q.multimesh: m = q.multimesh.mesh; n = q.multimesh.visible_instance_count if q.multimesh.visible_instance_count >= 0 else q.multimesh.instance_count
		elif q is GPUParticles3D: m = q.draw_pass_1; n = q.amount
		if m: L.append([m.get_faces().size() / 3 * n, n, str(q.get_path()), q.is_visible_in_tree()])
	L.sort_custom(func(a: Array, b: Array) -> bool: return a[0] > b[0]); for a: Array in L.slice(0, 14): print("heavy ", a)
func keep(f: String) -> void: await RenderingServer.frame_post_draw; get_viewport().get_texture().get_image().save_png(f); print("saved ", f, " draws ", Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME), " tris ", Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME))
func drawing(on: bool) -> void: RenderingServer.render_loop_enabled = on; get_viewport().disable_3d = not on
