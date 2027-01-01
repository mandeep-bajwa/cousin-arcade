extends Node3D
var host := Host.new(); var ui := UIKit.new(); var gfx := Gfx.new(); var snd := Sound.new(); var cam := Camera3D.new(); var place: Place; var key := ""; var race: Race; var S := {}; var show_ := {}; var car: Rider; var car_y := 0.0; var busy := false; var pads := -1; var tab := arg("tab") if arg("tab") else "game"; var wait_key := ""; var red: ColorRect; var hudmap: Dictionary = {}; var gifs := {}; var gifn := {}; var test := {}; var ticks := 0; var frames := []; var ready_ := false; var dyn := {}; var bubbles := []
func arg(n: String) -> String:
	for a in OS.get_cmdline_user_args(): if a.begins_with("--" + n + "="): return a.substr(n.length() + 3)
	return ""
func _ready() -> void:
	if DisplayServer.get_name() == "headless": get_window().size = Vector2i(1920, 1080)
	get_tree().auto_accept_quit = false; var t0 := Time.get_ticks_msec(); add_child(host); add_child(ui); host.ui = ui; ui.host = host; host.command.connect(act); add_child(snd); add_child(cam); cam.far = 3500; cam.near = .12; cam.current = true; ui.layer = 10
	ui.look.merge({ font = "res://art/font/sofia.ttf", head = "res://art/font/bagel.ttf", ink = Color("#fff6df"), dim = Color(.8, .9, .84, .85), main = Color("#ff4f8b"), card = Color(.024, .13, .1, .9), btn = Color(.06, .357, .235, .95), on = Color("#ffd23f"), on_ink = Color("#06281f"), size = 25 }, true)
	ui.clicked.connect(func() -> void: snd.play("click")); ui.more = extra; var L := CanvasLayer.new(); L.layer = 5; add_child(L); red = ColorRect.new(); red.set_anchors_preset(Control.PRESET_FULL_RECT); red.mouse_filter = Control.MOUSE_FILTER_IGNORE; var m := ShaderMaterial.new(); m.shader = Mats.shader("red", "shader_type canvas_item; uniform float d; uniform float w; void fragment() { vec2 q = UV - .5; float r = dot(q, q); COLOR = vec4(vec3(.75, .04, .08), d * smoothstep(.12, .55, r) * .75); COLOR.a = max(COLOR.a, 0.0); }"); red.material = m; red.visible = false; L.add_child(red)
	host.boot(["res://js/app.js.txt"]); gfx.ui_base = 1.0; add_child(gfx); gfx.start(host); keys.start(host, [], [[7, "Speed up"], [6, "Slow down, reverse"], [0, "Jump"], [1, "Handbrake, drift"], [2, "Missile"], [3, "Special weapon"], [5, "Machine gun"], [4, "Look back"]]); gfx.changed.connect(func() -> void: host.js("amount", [gfx.v.fx])); S = host.js("getSet"); snd.levels(S.vol, S.mus); print("boot ", Time.get_ticks_msec() - t0, " ms"); gifn = JSON.parse_string(FileAccess.get_file_as_string("res://art/gif/gifs.json"))
	host.js("amount", [gfx.v.fx]); host.js("startup", [arg("name"), arg("room")]); host.take(); test = { "laps": "--laps" in OS.get_cmdline_user_args(), "shot": arg("shot"), "js": arg("js") }
	if arg("do"): steps = JSON.parse_string(FileAccess.get_file_as_string(arg("do")))
	if test.js: host.js("T", JSON.parse_string("[" + test.js + "]"))
	if test.shot: DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED); var z := arg("size").split("x"); if z.size() == 2: DisplayServer.window_set_size(Vector2i(int(z[0]), int(z[1])))
	if test.shot or test.laps: drawing(false) # no picture until the one that is kept
	ready_ = true
func act(c: Array) -> void:
	match c[0]:
		"snd": if c[1] == "tune": snd.tune(c[2])
			else: snd.play(c[1])
		"sfx": snd.play(c[1], c[2], c[3])
		"show": show_ = { veh = c[1], look = c[2], screen = c[3] }; shown()
		"world": begin(c[1])
		"unworld": if race: race.queue_free(); race = null
			red.visible = false; snd.engines([], 1.0)
		"watch": if race: race.me = int(c[1])
		"view": S.view = c[1]
		"settings": settings()
		"focus": (func() -> void: if ui.ids.has(c[1]) and is_instance_valid(ui.ids[c[1]]): ui.ids[c[1]].grab_focus()).call_deferred()
		"blur": get_viewport().gui_release_focus()
		"guns": guns(c[1])
		"fxs": icons("fx", c[1])
		"bubble": bubble(c)
		"fetchgif": fetch(c[1])
		"gifdata": decode(c[1], Marshalls.base64_to_raw(c[2]))
		"pickgif": pick()
		_: if race: race.act(c)

# ----- the place behind the menus -----
func shown() -> void:
	if race or busy or "quick" in arg("js") or arg("shot").begins_with("tour:") or (arg("do") and not arg("shot")) or arg("shot") == "faces": return
	if place == null: await stage("beach", true); if race: return
	if car: car.queue_free()
	furs(); car = Rider.new(); add_child(car); car.setup(host, { veh = show_.veh, look = show_.look }, false); car.line.visible = false; var p: Array = place.J.spot; car.position = Vector3(p[0], p[1], p[2]); gfx.scene_warm = 0.0
func stage(id: String, r: bool) -> void:
	var k := id + str(r); if k == key and place: return
	busy = true; if car: car.queue_free(); car = null
	if place: place.queue_free(); place = null
	await get_tree().process_frame; var t0 := Time.get_ticks_msec(); var p := Place.new(); add_child(p); place = p; key = k; await p.build(id, r, gfx); busy = false; print("built ", k, " ", Time.get_ticks_msec() - t0, " ms")
var turn := 0
func begin(w: Dictionary) -> void:
	turn += 1; var mine := turn; while busy: await get_tree().process_frame
	if mine != turn: return
	if race: race.queue_free(); race = null
	await get_tree().process_frame; await stage(w.id, w.race); if mine != turn: return
	if car: car.queue_free(); car = null
	var t0 := Time.get_ticks_msec(); S = host.js("getSet"); var r := Race.new(); r.S = S; add_child(r); await r.setup(w, host, place, gfx, cam, snd); if mine != turn: r.queue_free(); return
	for n: Array in r.items: pass
	hudmap = { path = w.path, solid = w.solid, R = w.R, race = w.race }; race = r; print("cars ", Time.get_ticks_msec() - t0, " ms"); host.js("built"); host.take(); gfx.scene_warm = 0.0
func menu_cam(t: float, dt: float) -> void:
	if place == null or not place.J.has("spot"): return
	var p: Array = place.J.spot; var c := Vector3(p[0], p[1], p[2]); var g: bool = show_.get("screen", "home") == "garage"; car_y += dt * (.5 if g else .18); if car: car.rotation.y = float(p[3]) + car_y * (1.0 if g else 0.0) + (.5 if not g else 0.0); car.live(car.p1, t, sin(t * .4) * .4, 6.0)
	var a := float(p[3]) + .55 + (sin(t * .1) * .12 if not g else 0.0); var d := 5.6 if g else 6.4; cam.position = c + Vector3(sin(a) * d, 1.9 if g else 1.7, cos(a) * d); var q := c + Vector3(0, .85, 0); cam.look_at(q); cam.fov = 45; var off := 1.75 if show_.get("screen") != "home" else 1.35; cam.position -= cam.basis.x * off

var cost := []
func _process(dt: float) -> void:
	if not ready_: return
	var c0 := Time.get_ticks_usec(); work(dt); if test.laps and race: cost.append(Time.get_ticks_usec() - c0)
func work(dt: float) -> void:
	host.step(dt); var t := Time.get_ticks_msec() / 1000.0; if test.shot or test.laps: dt = 1.0 / 60.0
	host.check(host.vm.call_js("frame", JSON.stringify([dt, pad(), [cam.position.x, cam.position.z]]))); host.take()
	if race: var F := host.vm.floats("OUT"); if F.size() > 300 and int(F[2]) == race.V.size(): race.frame(F, dt); paint_hud(F)
	else: menu_cam(t, dt); if place: place.tick(t, dt, 99.0, 0)
	for b in bubbles.duplicate(): b[1] -= dt; if b[1] <= 0 or not is_instance_valid(b[0]): bubbles.erase(b); if is_instance_valid(b[0]): b[0].queue_free()
	animate(t); if arg("do"): script_(ticks / 60.0 if test.shot else t)
	if test.shot or test.laps: testing()
func paint_hud(F: PackedFloat32Array) -> void:
	var k := 16 + race.me * Race.CS; var low: float = .25 + .15 * sin(race.t * 6) if F[k + 30] < 30 and F[k + 27] < .5 else 0.0; var d := clampf(race.dmg + low, 0, 1); red.visible = d > .01; (red.material as ShaderMaterial).set_shader_parameter("d", d)
	var m: Control = ui.ids.get("map") if ui.ids.has("map") and is_instance_valid(ui.ids.map) else null; if m: if not m.has_meta("wired"): m.set_meta("wired", 1); m.draw.connect(draw_map.bind(m))
		m.queue_redraw()
func draw_map(m: Control) -> void:
	if race == null or race.F.is_empty(): return
	var F := race.F; if not hudmap.has("k"):
		var lo := Vector2(INF, INF); var hi := -lo; if hudmap.race: for p: Array in hudmap.path: var v := Vector2(p[0], p[1]); lo = lo.min(v); hi = hi.max(v)
		else: lo = -Vector2.ONE * float(hudmap.R); hi = -lo
		hudmap.k = 226.0 / maxf(hi.x - lo.x, hi.y - lo.y); hudmap.c = (lo + hi) / 2.0; if hudmap.race: var L := PackedVector2Array(); for p: Array in hudmap.path: var q := on_map(p[0], p[1]); if L.is_empty() or L[L.size() - 1].distance_to(q) > 4.0: L.append(q)
			L.append(L[0]); hudmap.line = L
	if hudmap.race: m.draw_polyline(hudmap.line, Color(0, .05, .04, .7), 13); m.draw_circle(hudmap.line[0], 6, Color(0, .05, .04, .7)); m.draw_polyline(hudmap.line, Color(1, .965, .875, .95), 6)
	else:
		m.draw_circle(Vector2(125, 125), 117, Color(0, 0, 0, .45), true, -1, true); m.draw_arc(Vector2(125, 125), 115, 0, TAU, 70, Color(1, .96, .87, .8), 3, true); for p: Array in hudmap.solid: m.draw_circle(on_map(p[0], p[1]), maxf(2.5, float(p[2]) * hudmap.k), Color(1, .96, .87, .35), true, -1, true)
		if F[1] < float(hudmap.R) - 1: m.draw_arc(on_map(0, 0), F[1] * hudmap.k, 0, TAU, 70, Color(1, .25, .36), 3, true)
	for i in race.V.size(): if i != race.me and F[16 + i * Race.CS + 27] < .5: dotc(m, i, 6.5)
	dotc(m, race.me, 9)
func on_map(x: float, z: float) -> Vector2: return Vector2(125, 125) + (Vector2(x, z) - (hudmap.c as Vector2)) * float(hudmap.k)
func dotc(m: Control, i: int, r: float) -> void: var o := 16 + i * Race.CS; var p := on_map(race.F[o], race.F[o + 2]); m.draw_circle(p, r + 2.5, Color.WHITE if i == race.me else Color(0, 0, 0, .7), true, -1, true); m.draw_circle(p, r, race.V[i].tag.modulate if i != race.me else Color("#ff4f8b"), true, -1, true)
func fill(id: String, k: Array) -> void:
	if not ui.ids.has(id) or not is_instance_valid(ui.ids[id]): return
	var n: Control = ui.ids[id]; for c in n.get_children(): n.remove_child(c); c.queue_free()
	for o: Dictionary in k: var q := ui.make(o, "hud"); if q: n.add_child(q)
func wet(k: String) -> String: return "torp-" + k if race and str(race.W.id) == "reef" and k in ["mis", "heat", "blue"] else k
func guns(L: Array) -> void: dyn.guns = L; fill("guns", L.map(func(g: Array) -> Dictionary: var z := 92 if g[3] else 70; return { t = "col", gap = 0, align = "end", selfy = "end", tint = "#ffffff66" if g[4] else "#ffffff", k = [{ t = "img", src = "res://art/icon/%s.webp" % wet(g[0]), w = z, h = z, own = "center" } if g[0] else { t = "space", w = z, h = z }, { t = "p", text = g[1], size = 20, edge = 8, own = "center" }, { t = "p", text = g[2], size = 18, edge = 8, dim = true, own = "center" }] }))
func icons(id: String, L: Array) -> void: fill(id, L.map(func(g: Array) -> Dictionary: return { t = "row", gap = 4, k = [{ t = "img", src = "res://art/icon/%s.webp" % g[0], w = 46, h = 46 }, { t = "p", text = str(int(g[1])), size = 26, edge = 8, selfy = "center" }] }))

# ----- moving pictures -----
func extra(o: Dictionary, L: String) -> Control:
	if o.t != "gif": return null
	var r := TextureRect.new(); r.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; r.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED; r.set_meta("gif", o.src); r.add_to_group("gif"); r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	if not o.has("on"): return r
	var b := Button.new(); b.focus_mode = Control.FOCUS_NONE; b.pressed.connect(func() -> void: ui.say(L, o.on)); b.add_child(r); r.set_anchors_preset(Control.PRESET_FULL_RECT); b.add_theme_stylebox_override("normal", ui.box(ui.look.btn)); return b
func gif(n: String) -> Array: # [frames, seconds a frame]
	if not gifs.has(n):
		if not gifn.has(n): return []
		var d: Array = gifn[n]; var s: Texture2D = load("res://art/gif/%s.webp" % n); var L := []; for i in int(d[0]): var a := AtlasTexture.new(); a.atlas = s; a.region = Rect2(i % int(d[1]) * int(d[2]), i / int(d[1]) * int(d[3]), d[2], d[3]); L.append(a)
		gifs[n] = [L, float(d[4])]
	return gifs[n]
func animate(t: float) -> void:
	for r in get_tree().get_nodes_in_group("gif"): var g := gif(r.get_meta("gif")); if g.size() and g[0].size(): var f: Texture2D = g[0][int(t / maxf(.02, g[1])) % g[0].size()]; if r.texture != f: r.texture = f
func decode(k: String, b: PackedByteArray) -> void:
	var L := []; var im := Image.new(); var s := .1
	if b.size() > 6 and b.slice(0, 3).get_string_from_ascii() == "GIF":
		var R := Gif.read(b); s = R[1]; for q: Image in R[0]: L.append(ImageTexture.create_from_image(q))
	elif (im.load_webp_from_buffer(b) if b.slice(0, 4).get_string_from_ascii() == "RIFF" else im.load_png_from_buffer(b) if b[0] == 0x89 else im.load_jpg_from_buffer(b)) == OK: L = [ImageTexture.create_from_image(im)]
	gifs[k] = [L, s]
func fetch(u: String) -> void:
	if gifs.has(u): return
	gifs[u] = [[], .1]; var h := HTTPRequest.new(); h.download_body_size_limit = 8 << 20; h.timeout = 20; add_child(h); h.request_completed.connect(func(r: int, code: int, _h: PackedStringArray, b: PackedByteArray) -> void: if r == 0 and code == 200 and b.size() > 12: decode(u, b)
		h.queue_free()); h.request(u)
func pick() -> void: DisplayServer.file_dialog_show("Choose a picture", "", "", false, DisplayServer.FILE_DIALOG_MODE_OPEN_FILE, ["*.gif,*.webp,*.png,*.jpg,*.jpeg;Pictures"], func(ok: bool, p: PackedStringArray, _i: int) -> void: if ok and p.size(): var b := FileAccess.get_file_as_bytes(p[0]); if b.size() < 2500000: host.js("sendGif", [Marshalls.raw_to_base64(b), ""]))
func bubble(c: Array) -> void:
	if race == null or int(c[1]) >= race.V.size(): return
	var r: Rider = race.V[int(c[1])]; for b in bubbles.duplicate(): if is_instance_valid(b[0]) and b[0].get_parent() == r: b[0].queue_free(); bubbles.erase(b)
	var n: Node3D
	if c[2] in ["t", "e"]: var l := Label3D.new(); l.text = c[3]; l.font = ui.font("font"); l.font_size = 170 if c[2] == "e" else 76; l.outline_size = 22; l.pixel_size = .0075; l.width = 700; l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART; n = l; l.billboard = BaseMaterial3D.BILLBOARD_ENABLED; l.no_depth_test = true
	else: var s := Sprite3D.new(); s.pixel_size = .013; s.billboard = BaseMaterial3D.BILLBOARD_ENABLED; s.no_depth_test = true; s.set_meta("gif", c[3]); s.add_to_group("gif"); n = s
	n.position.y = 4.4; r.add_child(n); bubbles.append([n, 4.5])

# ----- keys, controllers, settings -----
var keys := Keys.new()
func pad() -> Variant:
	var L := Input.get_connected_joypads(); if L.is_empty(): return null
	var d: int = L[0]; var B := keys.buttons(d); var b := 0; for i in 16: if B[i] > .4 and Keys.JOY[i] >= 0: b |= 1 << int(Keys.JOY[i])
	return { x = Input.get_joy_axis(d, JOY_AXIS_LEFT_X), rx = Input.get_joy_axis(d, JOY_AXIS_RIGHT_X), lt = B[6], rt = B[7], b = b }
func _input(e: InputEvent) -> void:
	if not e is InputEventKey or e.echo: return
	var c: int = e.physical_keycode if e.physical_keycode else e.keycode; var n := OS.get_keycode_string(c)
	if wait_key and e.pressed: get_viewport().set_input_as_handled(); if c != KEY_ESCAPE: host.js("setKey", [wait_key, n]); S = host.js("getSet")
		wait_key = ""; settings(); return
	if e.pressed and c == KEY_F3: gfx.fps.visible = not gfx.fps.visible; return
	if e.pressed and c == KEY_F11: gfx.s.window = 0 if int(gfx.s.window) else 1; gfx.save(); gfx.window(); return
	if e.pressed and c == KEY_ESCAPE:
		get_viewport().set_input_as_handled(); if ui.layers.has("settings"): close_set()
		else: host.js("key", ["Escape", true]); host.take()
		return
	var f := get_viewport().gui_get_focus_owner(); if e.pressed and f is LineEdit: return
	if race and not ui.layers.has("sheet") and not ui.layers.has("settings"): get_viewport().set_input_as_handled()
	host.js("key", [n, e.pressed]); host.take()
func _notification(w: int) -> void:
	if w == NOTIFICATION_WM_CLOSE_REQUEST: host.leave()
func close_set() -> void: keys.ask = ""; ui.show_layer("settings", null); host.js("settingsClosed"); host.take()
func settings() -> void:
	S = host.js("getSet"); if race: race.S = S
	var put_ := func(k: String, v: Variant) -> void: host.js("setSet", [k, v]); S[k] = v; if race: race.S = S
		snd.levels(S.vol, S.mus)
	var tabs := { t = "row", gap = 8, k = [["game", "Game"], ["gfx", "Graphics"], ["keys", "Controls"]].map(func(a: Array) -> Dictionary: return { t = "btn", text = a[1], pressed = tab == a[0], id = "tab" + a[0], on = func() -> void: tab = a[0]; settings() }) }; var L := []
	var sl := func(n: String, k: String, a: float, b: float, st: float) -> Dictionary: return gfx.line(n, "", { t = "slider", id = "s" + k, min = a, max = b, step = st, value = S[k], w = 360, on = func(v: float) -> void: put_.call(k, v) })
	if tab == "game": L = [sl.call("Sound", "vol", 0, 1, .05), sl.call("Music", "mus", 0, 1, .05), sl.call("Field of view", "fov", 55, 105, 1), sl.call("Camera distance", "dist", .7, 2, .05), gfx.line("View", "C changes it while driving.", gfx.seg(["Behind", "Close", "Driver"], int(S.view), func(i: int) -> void: put_.call("view", i); settings())), gfx.line("Sliding", "Loose is a trial: tap the handbrake while turning, then hold the slide with the throttle. Steer in for more, out for less.", gfx.seg(["Classic", "Loose"], int(S.get("slide", 0)), func(i: int) -> void: put_.call("slide", i); settings())), gfx.line("Camera shake", "", gfx.seg(["Off", "On"], int(S.shake), func(i: int) -> void: put_.call("shake", i); settings()))]
	elif tab == "gfx": L = gfx.page(settings)
	else:
		L = [{ t = "row", gap = 8, k = [{ t = "btn", text = "Arrow keys", id = "la", small = true, on = func() -> void: host.js("layout", [0]); settings() }, { t = "btn", text = "WASD", id = "lw", small = true, on = func() -> void: host.js("layout", [1]); settings() }] }]
		for a: Array in S.keys: L.append(gfx.line(a[1], "", { t = "btn", small = true, w = 190, id = "k" + a[0], text = "Press a key" if wait_key == a[0] else a[2], pressed = wait_key == a[0], on = func() -> void: wait_key = a[0]; settings() }))
		L += keys.padrows(gfx, settings); if keys.bown.size(): L.append({ t = "btn", small = true, text = "Back to the usual buttons", id = "cusual", w = 330, on = func() -> void: keys.usual(); settings() })
		L.append({ t = "p", w = 760, dim = true, size = 20, text = "On a controller the left stick steers and the right stick aims." })
	ui.show_layer("settings", { t = "layer", shade = "#04120d99", block = 1, z = 25, focus = "tab" + tab, k = [{ t = "abs", at = "c", k = [{ t = "card", pad = 34, k = [{ t = "col", gap = 18, k = [{ t = "row", k = [{ t = "h2", text = "Settings", grow = 1 }, tabs], gap = 30 }, { t = "scroll", id = "setsc" + tab, w = 1180, h = minf(660.0, get_viewport().get_visible_rect().size.y - 240.0), k = [{ t = "col", gap = 13, k = L }] }, { t = "btn", text = "Done", kind = "main", id = "sdone", own = "start", w = 200, on = close_set }] }] }] }] })

# ----- tests -----
var steps: Array = []; var said := 0.0 # --do=file: [[second, "what", ...], ...]
func script_(t: float) -> void:
	while steps.size() and t >= float(steps[0][0]): var q: Array = steps.pop_front(); print("do ", q); if q[1] == "quit": host.leave()
		else: host.js("T", q.slice(1)); host.take()
	if t - said > 2.0: said = t; print(JSON.stringify(host.js("T", ["state"])))
## --tour=beach:300:700,snow-versus:200 keeps pictures of several tracks at these moments; --shot=file,moment keeps one; --laps only watches the match finish
var tour := []; var tour_at := -1
func testing() -> void:
	ticks += 1
	if test.shot == "faces": faces(); return
	if test.shot.begins_with("tour:"):
		if tour_at < 0: tour = Array(test.shot.substr(5).split(",")); tour_at = 0; leg(); return
		if busy or race == null: ticks = 0; return
		var a: PackedStringArray = tour[tour_at].split(":"); for i in range(1, a.size()): if ticks == int(a[i]) - 1: drawing(true)
			elif ticks == int(a[i]): await keep("/tmp/t_%s_%s.png" % [a[0], a[i]]); drawing(false); if i == a.size() - 1: tour_at += 1; if tour_at >= tour.size(): host.leave(); return
				else: leg()
				return
	elif test.shot:
		var a: PackedStringArray = test.shot.split(","); if busy or place == null or ("quick" in test.js and race == null): ticks = 0; return
		for i in range(0, a.size() - 1, 2):
			if ticks == int(a[i + 1]) - 1: drawing(true)
			if ticks == int(a[i + 1]): await keep(a[i])
				if i + 2 >= a.size(): host.leave()
				else: drawing(false)
				return
	else:
		if ticks % 600 == 0: print(JSON.stringify(host.js("T", ["state"])))
		var s: Variant = host.js("T", ["state"]) if ticks % 60 == 0 else null; if s and s.results: cost.sort(); print("finished ", ticks, " typical ", cost[cost.size() / 2] / 1000.0, " ms, slowest hundredth ", cost[cost.size() * 99 / 100] / 1000.0, " worst ", cost[-1] / 1000.0); host.leave()
		if ticks > 30000: print("too slow"); host.vm.floats("!"); get_tree().quit(1)
## --shot=faces: a portrait of everybody for the garage
func faces() -> void:
	test.shot = ""; Rider.coats_ = 12; var v := SubViewport.new(); v.size = Vector2i(360, 360); v.transparent_bg = true; v.own_world_3d = true; v.msaa_3d = Viewport.MSAA_8X; v.render_target_update_mode = SubViewport.UPDATE_ALWAYS; add_child(v); var c := Camera3D.new(); v.add_child(c); c.fov = 30; c.position = Vector3(.55, 1.25, 2.6); c.look_at_from_position(c.position, Vector3(0, .98, 0)); var l := DirectionalLight3D.new(); v.add_child(l); l.rotation = Vector3(-.8, .5, 0); l.light_energy = 1.6; var e := Environment.new(); e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR; e.ambient_light_color = Color(.8, .88, 1); e.ambient_light_energy = .7; e.tonemap_mode = Environment.TONE_MAPPER_AGX; e.tonemap_exposure = 1.3; c.environment = e; drawing(true); get_viewport().disable_3d = true
	for id: String in ["monk"] if false else host.js("folkIds"): var p := Rider.person(host, host.js("plainLook", [id])); v.add_child(p); await get_tree().process_frame; await get_tree().process_frame; await RenderingServer.frame_post_draw; v.get_texture().get_image().save_png("/tmp/face_%s.png" % id); p.queue_free(); print("saved ", id)
	host.leave()
func leg() -> void: var n: PackedStringArray = tour[tour_at].split(":")[0].split("-"); if race: race.queue_free(); race = null
	ticks = 0; host.js("T", ["quick", { track = n[0], mode = n[1] if n.size() > 1 else "race", bots = 5, laps = 3, lives = 9 }, true]); host.take()
func keep(f: String) -> void: await RenderingServer.frame_post_draw; get_viewport().get_texture().get_image().save_png(f); print("saved ", f, " ", Time.get_ticks_msec() / 1000, " s, draws ", Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME), " tris ", Performance.get_monitor(Performance.RENDER_TOTAL_PRIMITIVES_IN_FRAME))
func furs() -> void: Rider.coats_ = [0, 0, 6, 9, 12][clampi(int(gfx.v.shadow), 0, 4)]
func drawing(on: bool) -> void: RenderingServer.render_loop_enabled = on; get_viewport().disable_3d = not on
