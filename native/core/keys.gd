class_name Keys extends RefCounted
## Your own keys and controller buttons. A key that was given another job is turned into the game's usual key for that job before the game hears of it,
## so the rules of a game never need to know. Two jobs that would share a key change places.
var host: Host
var rows: Array = [] # [usual key, what it does]
var pads: Array = [] # [usual button, what it does]
var own := {} # usual key: the key that does it now
var bown := {} # usual button: the button that does it now
var ask := "" # what waits for a press: "k" + key or "p" + button
var down := {} # keys held down: what the game was told
var was: Array = []
var redo: Callable
const PAD := ["A", "B", "X", "Y", "Left shoulder", "Right shoulder", "Left trigger", "Right trigger", "View", "Menu", "Left stick press", "Right stick press", "D-pad up", "D-pad down", "D-pad left", "D-pad right"]
const JOY := [JOY_BUTTON_A, JOY_BUTTON_B, JOY_BUTTON_X, JOY_BUTTON_Y, JOY_BUTTON_LEFT_SHOULDER, JOY_BUTTON_RIGHT_SHOULDER, -4, -5, JOY_BUTTON_BACK, JOY_BUTTON_START, JOY_BUTTON_LEFT_STICK, JOY_BUTTON_RIGHT_STICK, JOY_BUTTON_DPAD_UP, JOY_BUTTON_DPAD_DOWN, JOY_BUTTON_DPAD_LEFT, JOY_BUTTON_DPAD_RIGHT]
const FIXED := ["Escape", "Enter", "NumpadEnter", "Tab", "F3", "F11", "MetaLeft", "MetaRight"]
const WORDS := { Space = "Space", ShiftLeft = "Shift", ControlLeft = "Ctrl", AltLeft = "Alt", ShiftRight = "Right Shift", ControlRight = "Right Ctrl", AltRight = "Right Alt", ArrowUp = "Up", ArrowDown = "Down", ArrowLeft = "Left", ArrowRight = "Right", Comma = ",", Period = ".", Slash = "/", Minus = "-", Equal = "=", BracketLeft = "[", BracketRight = "]", Backslash = "\\", Semicolon = ";", Quote = "'", Backquote = "`", PageUp = "Page up", PageDown = "Page down" }

func start(h: Host, keys: Array, buttons: Array) -> void:
	host = h
	rows = keys
	pads = buttons
	var j: Variant = JSON.parse_string(host.saves.get("controls9", "")) if host.saves.has("controls9") else null
	if not j is Dictionary: return
	# only what makes sense: every key once, every button once
	var seen := {}
	for r: Array in rows:
		var c := str(j.get("k", {}).get(r[0], r[0]))
		if c in FIXED or seen.has(c) or key_of(c) == 0: own = {}; seen = {}; break
		seen[c] = 1
		if c != r[0]: own[r[0]] = c
	var ok := {}
	for i in 16: ok[clampi(int(j.get("p", {}).get(str(i), i)), 0, 15)] = 1
	if ok.size() == 16: for i in 16: if int(j.get("p", {}).get(str(i), i)) != i: bown[i] = int(j.p[str(i)])
func save() -> void:
	var p := {}
	for i: int in bown: p[str(i)] = bown[i]
	host.saves["controls9"] = JSON.stringify({ k = own, p = p })
	host.dirty = .4
func key(c: String) -> String: return own.get(c, c)
func button(i: int) -> int: return bown.get(i, i)
static func word(c: String) -> String: return WORDS.get(c, c.trim_prefix("Key").trim_prefix("Digit"))
static func key_of(c: String) -> int:
	if c.length() == 4 and c.begins_with("Key"): return c.unicode_at(3)
	if c.length() == 6 and c.begins_with("Digit"): return c.unicode_at(5)
	if c.length() < 4 and c.begins_with("F") and c.substr(1).is_valid_int(): return KEY_F1 + int(c.substr(1)) - 1
	if c.length() == 7 and c.begins_with("Numpad"): return KEY_KP_0 + int(c.substr(6))
	if c.ends_with("Right") and not c in ["ArrowRight", "BracketRight"]: c = c.trim_suffix("Right") + "Left"
	for k: int in Page.CODE: if Page.CODE[k] == c: return k
	return 0

func give(want: String, c: String) -> void: # the job want is done by the key c from now on
	var old := key(want)
	for r: Array in rows: if r[0] != want and key(r[0]) == c: own[r[0]] = old
	own[want] = c
	for r: String in own.keys(): if own[r] == r: own.erase(r)
	save()
func give_pad(want: int, b: int) -> void:
	var old := button(want)
	for i in 16: if i != want and button(i) == b: bown[i] = old
	bown[want] = b
	for i: int in bown.keys(): if bown[i] == i: bown.erase(i)
	save()
func usual() -> void:
	own = {}
	bown = {}
	ask = ""
	save()

## What the game should hear for this key: the event itself, another one in its place, or nothing.
func turn(e: InputEventKey) -> InputEventKey:
	var c := Page.code(e)
	if own.is_empty() and down.is_empty() or c == "": return e
	var to := c
	if not e.pressed and down.has(c): to = down[c]; down.erase(c)
	elif e.pressed and e.echo and down.has(c): to = down[c]
	else:
		if own.has(c): to = "" # this key gave its job away
		for w: String in own: if own[w] == c: to = w
		if e.pressed: down[c] = to
	if to == c: return e
	if to == "": return null
	var q := e.duplicate() as InputEventKey
	var k := key_of(to)
	q.physical_keycode = k as Key
	q.keycode = k as Key
	q.location = KEY_LOCATION_RIGHT if to.ends_with("Right") and not to.begins_with("Arrow") and not to.begins_with("Bracket") else KEY_LOCATION_UNSPECIFIED
	if c.begins_with("Shift"): q.shift_pressed = false
	if c.begins_with("Control"): q.ctrl_pressed = false
	if c.begins_with("Alt"): q.alt_pressed = false
	q.unicode = 0
	if k >= KEY_A and k <= KEY_Z: q.unicode = k if q.shift_pressed else k + 32
	elif k > 32 and k < 127: q.unicode = k
	return q

## the sixteen buttons of a controller, as the game expects them, 0 to 1
func buttons(d: int) -> Array:
	var B := []
	for b: int in JOY: B.append((1.0 if Input.is_joy_button_pressed(d, b as JoyButton) else 0.0) if b >= 0 else maxf(0.0, Input.get_joy_axis(d, -b as JoyAxis)))
	if ask != "": listen(B); return B.map(func(_v: float) -> float: return 0.0)
	if bown.is_empty(): return B
	var O := []
	for i in 16: O.append(B[button(i)])
	return O
func listen(B: Array) -> void:
	if ask.begins_with("p"):
		if was.size() == 16: for i in 16: if B[i] > .6 and was[i] < .4: give_pad(int(ask.substr(1)), i); ask = ""; was = []; redo.call_deferred(); return
		was = B
## while a line waits for a press: true when this event was for it
func hears(e: InputEvent) -> bool:
	if ask == "" or not e is InputEventKey: return false
	if not e.pressed or e.echo: return true
	var c := Page.code(e as InputEventKey)
	if ask.begins_with("k") and c != "" and not c in FIXED: give(ask.substr(1), c)
	ask = ""
	was = []
	redo.call()
	return true

func page(gfx: Gfx, again: Callable) -> Array:
	redo = again
	var L := [{ t = "p", w = 1100, dim = true, size = 20, text = "Click a line, then press what you want to use. If something else already uses it, the two change places. Hints inside the game still show the usual keys." }]
	L += keyrows(gfx, again) + padrows(gfx, again)
	L.append({ t = "btn", small = true, text = "Back to the usual controls", id = "cusual", w = 330, off = own.is_empty() and bown.is_empty(), on = func() -> void: usual(); again.call() })
	return L
func keyrows(gfx: Gfx, again: Callable) -> Array:
	var L := []
	for r: Array in rows:
		var a := "k" + str(r[0])
		L.append(gfx.line(r[1], "Usually " + word(r[0]) if own.has(r[0]) else "", { t = "btn", small = true, w = 230, id = "c" + a, text = "Press a key" if ask == a else word(key(r[0])), pressed = ask == a, on = func() -> void: ask = "" if ask == a else a; again.call() }))
	if L.size(): L.push_front({ t = "h3", text = "Keyboard" })
	return L
func padrows(gfx: Gfx, again: Callable) -> Array:
	redo = again
	if pads.is_empty(): return []
	var L := [{ t = "h3", text = "Controller" }]
	if Input.get_connected_joypads().is_empty(): L.append({ t = "p", dim = true, size = 20, text = "Connect a controller to change its buttons." })
	for r: Array in pads:
		var i := int(r[0])
		var a := "p%d" % i
		L.append(gfx.line(r[1], "Usually " + PAD[i] if bown.has(i) else "", { t = "btn", small = true, w = 230, id = "c" + a, text = "Press a button" if ask == a else PAD[button(i)], pressed = ask == a, off = Input.get_connected_joypads().is_empty(), on = func() -> void: ask = "" if ask == a else a; was = []; again.call() }))
	return L

## the settings that open over a game: pictures and window, or keys and buttons
var tab := "gfx"
func sheet(ui: UIKit, gfx: Gfx, shade: String, again: Callable, shut: Callable) -> void:
	var mk := func(a: Array) -> Dictionary: return { t = "btn", text = a[1], pressed = tab == a[0], id = "tab" + a[0], on = func() -> void: tab = a[0]; ask = ""; again.call() }
	var tabs := { t = "row", gap = 8, k = [["gfx", "Graphics and window"], ["keys", "Controls"]].map(mk) }
	var L: Array = gfx.page(again) if tab == "gfx" else page(gfx, again)
	ui.show_layer("settings", { t = "layer", shade = shade, block = 1, z = 25, k = [{ t = "abs", at = "c", k = [{ t = "card", pad = 34, k = [{ t = "col", gap = 18, k = [{ t = "row", gap = 30, k = [{ t = "h2", text = "Settings", grow = 1 }, tabs] }, { t = "scroll", id = "setsc" + tab, w = 1180, h = minf(680.0, ui.get_viewport().get_visible_rect().size.y - 240.0), k = [{ t = "col", gap = 13, k = L }] }, { t = "btn", text = "Done", kind = "main", id = "sdone", own = "start", w = 200, on = shut }] }] }] }] })
