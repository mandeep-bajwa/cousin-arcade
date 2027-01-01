class_name Page extends CanvasLayer
## Draws a game's menus and signs from the boxes and words that dom.js works out, and hands back the mouse and the keys.
signal lock(on: bool)
var host: Host; var layers := {}; var tex := {}; var fonts := {}; var edits := {}; var root := Control.new(); var live := {}; var locked := false; var mouse := Vector2.ZERO; var size := Vector2.ZERO; var pictures := {}; var world_mouse := true; var lost := 0.0
func start(h: Host, faces: Dictionary) -> void:
	host = h; layer = 10; root.set_anchors_preset(Control.PRESET_FULL_RECT); root.mouse_filter = Control.MOUSE_FILTER_IGNORE; add_child(root)
	for k: String in faces: fonts[k] = load(faces[k]); host.js("addfont", [k, Marshalls.raw_to_base64((fonts[k] as FontFile).data)])
	resize(); get_viewport().size_changed.connect(resize)
func resize() -> void: size = root.get_viewport_rect().size; host.js("viewsize", [size.x, size.y])
func act(c: Array) -> bool:
	match c[0]:
		"box": box(int(c[1]), c[2], c[3] if c.size() > 3 else 0)
		"live": live_(str(c[1]), c[2], c[3], Vector2(c[4], c[5]) if c.size() > 5 else Vector2.ZERO)
		"cursor": Input.set_default_cursor_shape([Input.CURSOR_ARROW, Input.CURSOR_POINTING_HAND, Input.CURSOR_CROSS, Input.CURSOR_ARROW][int(c[1])])
		"lock": locked = bool(int(c[1])); Input.mouse_mode = Input.MOUSE_MODE_CAPTURED if locked else Input.MOUSE_MODE_VISIBLE; lock.emit(locked)
		"color": pickcolor(int(c[1]), c[2])
		_: return false
	return true
func box(n: int, L: Variant, z: Variant) -> void:
	if layers.has(n): layers[n].queue_free(); layers.erase(n)
	if L == null: return
	var top := Control.new(); top.mouse_filter = Control.MOUSE_FILTER_IGNORE; top.set_anchors_preset(Control.PRESET_FULL_RECT); top.set_meta("z", int(z)); layers[n] = top; root.add_child(top); var at := root.get_child_count() - 1
	while at > 0 and int(root.get_child(at - 1).get_meta("z", 0)) > int(z): at -= 1
	root.move_child(top, at); var st: Array = [[top, Vector2.ZERO]]; var cur: Array = []
	var cut := func() -> void:
		if cur.is_empty(): return
		var p := Control.new(); p.mouse_filter = Control.MOUSE_FILTER_IGNORE; var its := cur.duplicate(); p.position = -st[-1][1]; p.draw.connect(paint.bind(p, its)); st[-1][0].add_child(p); cur.clear()
	for o: Array in L:
		match o[0]:
			"(": cut.call(); var c := Control.new(); c.clip_contents = true; c.mouse_filter = Control.MOUSE_FILTER_IGNORE; var px := top.get_screen_transform().get_scale(); var c0 := (Vector2(o[1], o[2]) * px + Vector2(.01, .01)).floor() / px; c.position = c0 - st[-1][1]; c.size = ((Vector2(o[1], o[2]) + Vector2(o[3], o[4])) * px).ceil() / px - c0; st[-1][0].add_child(c); st.append([c, c0])
			")": cut.call(); st.pop_back()
			"v": cut.call(); inlay(o, st[-1][0], st[-1][1])
			"e": cut.call(); edit(o, st[-1][0], st[-1][1])
			_: cur.append(o)
	cut.call()
static func col(a: Variant) -> Color: return Color(a[0], a[1], a[2], a[3]) if a else Color.TRANSPARENT
func paint(p: Control, L: Array) -> void:
	for o: Array in L:
		match o[0]:
			"b": boxed(p, o)
			"t": text(p, Vector2(o[1], o[2]), str(o[3]), float(o[4]), o[5], col(o[6]), float(o[7]), o[8], float(o[9]))
			"c": var t := canvas(int(o[1]), int(o[2]), int(o[10]), int(o[11])); if t: picture(p, t, Rect2(o[3], o[4], o[5], o[6]), int(o[7]), float(o[8]))
			"m": var t: Texture2D = pictures.get(o[1]); if t: picture(p, t, Rect2(o[2], o[3], o[4], o[5]), 1 if o[7] == "cover" else 2, float(o[6]))
			"s": var t := svg(str(o[1])); if t: p.draw_texture_rect(t, Rect2(o[2], o[3], o[4], o[5]), false, Color(1, 1, 1, o[6]))
			"x": p.draw_set_transform_matrix(Transform2D(0, Vector2(o[1], o[2])) * Transform2D(float(o[4]), Vector2.ONE * float(o[3]), 0, Vector2.ZERO) * Transform2D(0, -Vector2(o[1], o[2])))
			"X": p.draw_set_transform_matrix(Transform2D())
## a small drawing, kept once it was made
func svg(q: String) -> Texture2D:
	if not tex.has(q): var im := Image.new(); tex[q] = ImageTexture.create_from_image(im) if im.load_svg_from_string(q, 2.0) == OK else null
	return tex[q]
func boxed(p: Control, o: Array) -> void:
	var r := Rect2(o[1], o[2], o[3], o[4]); var s := StyleBoxFlat.new(); s.bg_color = col(o[6]); s.draw_center = o[6] != null; var c: Array = o[5]; s.corner_radius_top_left = int(c[0]); s.corner_radius_top_right = int(c[1]); s.corner_radius_bottom_right = int(c[2]); s.corner_radius_bottom_left = int(c[3]); s.anti_aliasing_size = .8; s.corner_detail = 10
	if o[8]:
		for q: Array in o[8]: var h := s.duplicate() as StyleBoxFlat; h.bg_color = col(q[4]); h.draw_center = true; var g := float(q[3]); if float(q[2]) > 0.0: h.shadow_color = Color(h.bg_color, h.bg_color.a * .55); h.shadow_size = int(q[2]); h.bg_color.a *= .5
			p.draw_style_box(h, r.grow(g) * Transform2D(0, -Vector2(q[0], q[1])))
	if o[9]: gradient(p, r, c, o[9])
	if o[7]: var w: Array = o[7][0]; s.border_width_top = roundi(w[0]); s.border_width_right = roundi(w[1]); s.border_width_bottom = roundi(w[2]); s.border_width_left = roundi(w[3]); s.border_color = col(o[7][1])
	if o[6] != null or o[7]: p.draw_style_box(s, r)
	if o[10]: var q := s.duplicate() as StyleBoxFlat; q.draw_center = false; q.set_border_width_all(int(o[10][0])); q.border_color = col(o[10][1]); var g := float(o[10][0]) + float(o[10][2]); for i in 4: q.set_corner_radius(i, int(float(c[i]) + g))
		p.draw_style_box(q, r.grow(g))
func gradient(p: Control, r: Rect2, c: Array, g: Array) -> void:
	var k := JSON.stringify(g); if not tex.has(k):
		var t := GradientTexture2D.new(); var q := Gradient.new(); q.offsets = PackedFloat32Array(g[2].map(func(s: Array) -> float: return s[1])); q.colors = PackedColorArray(g[2].map(func(s: Array) -> Color: return col(s[0]))); t.gradient = q; t.width = 128; t.height = 128
		if g[0] == "r": t.fill = GradientTexture2D.FILL_RADIAL; t.fill_from = Vector2(.5, .5); t.fill_to = Vector2(1, 1)
		else: var a := deg_to_rad(float(g[1])); var d := Vector2(sin(a), -cos(a)); d /= maxf(absf(d.x), absf(d.y)); t.fill_from = Vector2(.5, .5) - d / 2; t.fill_to = Vector2(.5, .5) + d / 2
		tex[k] = t
	if float(c[0]) + float(c[1]) + float(c[2]) + float(c[3]) < 1.0: p.draw_texture_rect(tex[k], r, false); return
	var P := PackedVector2Array(); var U := PackedVector2Array(); var C := [Vector2(1, 1), Vector2(-1, 1), Vector2(-1, -1), Vector2(1, -1)]; var O := [r.position, Vector2(r.end.x, r.position.y), r.end, Vector2(r.position.x, r.end.y)]
	for i in 4: for j in 9: var a := PI + i * PI / 2 + j * PI / 16; var q: Vector2 = O[i] + C[i] * float(c[i]) + Vector2(cos(a), sin(a)) * float(c[i]); P.append(q); U.append((q - r.position) / r.size)
	p.draw_colored_polygon(P, Color.WHITE, U, tex[k])
func font(k: Variant) -> Font: return fonts.get(k, fonts.values()[0])
var spaced := {}
func face(k: Variant, sp: float) -> Font:
	if absf(sp) < .2: return font(k)
	var q := "%s|%.1f" % [k, sp]; if not spaced.has(q): var v := FontVariation.new(); v.base_font = font(k); v.spacing_glyph = roundi(sp); spaced[q] = v
	return spaced[q]
func text(p: Control, at: Vector2, t: String, fs: float, k: Variant, c: Color, sp := 0.0, sh: Variant = null, line := 0.0) -> void:
	var f := face(k, sp); var n := maxi(1, roundi(fs)); var y := at.y + (f.get_ascent(n) - f.get_descent(n)) / 2.0
	for q: Array in (sh if sh else []):
		var d := Vector2(q[0], q[1])
		if float(q[2]) > 0.0: p.draw_string_outline(f, Vector2(at.x, y) + d, t, 0, -1, n, int(q[2]), Color(col(q[4]), col(q[4]).a * .5))
		p.draw_string(f, Vector2(at.x, y) + d, t, 0, -1, n, col(q[4]))
	p.draw_string(f, Vector2(at.x, y), t, 0, -1, n, c); if line: var ly := y + 3 if line > 0 else at.y; p.draw_line(Vector2(at.x, ly), Vector2(at.x + absf(line), ly), c, maxf(1, fs / 14))
func canvas_by(id: int) -> Texture2D: return tex[id][0] if tex.has(id) else null
func canvas(id: int, ver: int, w: int, h: int) -> Texture2D:
	var e: Variant = tex.get(id); if e and e[1] == ver and e[0].get_width() == w: return e[0]
	var b := host.vm.floats("#%d" % id).to_byte_array(); if b.size() != w * h * 4: return e[0] if e else null
	var im := Image.create_from_data(w, h, false, Image.FORMAT_RGBA8, b); if e and e[0].get_width() == w and e[0].get_height() == h: e[0].update(im); e[1] = ver; return e[0]
	tex[id] = [ImageTexture.create_from_image(im), ver]; return tex[id][0]
func picture(p: Control, t: Texture2D, r: Rect2, fit: int, a: float) -> void:
	var s := Rect2(Vector2.ZERO, t.get_size()); var k := r.size / s.size; if fit == 1: var m := maxf(k.x, k.y); var z := r.size / m; s = Rect2((s.size - z) / 2, z)
	elif fit == 2: var m := minf(k.x, k.y); var z := s.size * m; r = Rect2(r.position + (r.size - z) / 2, z)
	p.draw_texture_rect_region(t, r, s, Color(1, 1, 1, a))
func edit(o: Array, par: Control, off: Vector2) -> void:
	var e := LineEdit.new(); var f := font(o[8]); e.position = Vector2(o[2], o[3]) - off; e.text = str(o[6]); e.placeholder_text = str(o[10]); e.max_length = int(o[11]); e.add_theme_font_override("font", f); e.add_theme_font_size_override("font_size", roundi(o[7])); var c := col(o[9]); e.add_theme_color_override("font_color", c); e.add_theme_color_override("font_placeholder_color", Color(c, c.a * .5)); e.add_theme_color_override("caret_color", c); for s in ["normal", "focus", "read_only"]: e.add_theme_stylebox_override(s, StyleBoxEmpty.new())
	e.secret = bool(int(o[14])); e.alignment = HORIZONTAL_ALIGNMENT_CENTER if int(o[15]) else HORIZONTAL_ALIGNMENT_LEFT; e.context_menu_enabled = false; par.add_child(e); e.size = Vector2(o[4], o[5]); var id := int(o[1]); var caret: int = edits.get(id, e.text.length()); e.caret_column = caret
	e.text_changed.connect(func(v: String) -> void: edits[id] = e.caret_column; host.js("typed", [id, v, false])); e.focus_entered.connect(func() -> void: host.js("editfocus", [id, true])); e.focus_exited.connect(func() -> void: if not e.is_queued_for_deletion() and e.is_inside_tree(): host.js("editfocus", [id, false])); e.text_submitted.connect(func(_v: String) -> void: host.js("typed", [id, e.text, true]))
	if int(o[12]): e.grab_focus.call_deferred(); (func() -> void: if is_instance_valid(e): e.caret_column = caret).call_deferred()
func pickcolor(id: int, v: String) -> void:
	var w := PopupPanel.new(); var c := ColorPicker.new(); c.color = Color(v); c.edit_alpha = false; w.add_child(c); add_child(w); c.color_changed.connect(func(q: Color) -> void: host.js("typed", [id, "#" + q.to_html(false), false])); w.popup_hide.connect(w.queue_free); w.popup(Rect2i(Vector2i(mouse), Vector2i(320, 420)))
## a canvas that covers the picture: words and lines that change all the time
func inlay(o: Array, par: Control, off: Vector2) -> void:
	var h := Control.new(); h.mouse_filter = Control.MOUSE_FILTER_IGNORE; h.clip_contents = true; h.position = Vector2(o[2], o[3]) - off; h.size = Vector2(o[4], o[5]); par.add_child(h); var c := Control.new(); c.mouse_filter = Control.MOUSE_FILTER_IGNORE; c.scale = h.size / Vector2(o[6], o[7]); h.add_child(c); var n := str(o[1]); var L: Array = live[n][1] if live.has(n) else []; live[n] = [c, L]; c.draw.connect(func() -> void: sketch(c, live[n][1]))
func live_(n: String, L: Array, z: Variant, full := Vector2.ZERO) -> void:
	if z == null:
		if live.has(n):
			live[n][1] = L; var q: Variant = live[n][0]
			if is_instance_valid(q): # the picture may have changed its size after the page was laid out
				if full.x > 0 and q.get_parent() is Control and not q.scale.is_equal_approx(q.get_parent().size / full): q.scale = q.get_parent().size / full
				q.queue_redraw()
		else: live[n] = [null, L]
		return
	if not live.has(n): var c := Control.new(); c.mouse_filter = Control.MOUSE_FILTER_IGNORE; c.set_anchors_preset(Control.PRESET_FULL_RECT); c.set_meta("z", int(z)); live[n] = [c, []]; root.add_child(c); root.move_child(c, 0); c.draw.connect(func() -> void: sketch(c, live[n][1]))
	live[n][1] = L; live[n][0].queue_redraw()
func sketch(p: Control, L: Array) -> void:
	for o: Array in L:
		match o[0]:
			"f": var P := pts(o[1]); var c := col(o[2]); if P.size() == 4 and P[0].y == P[1].y and P[1].x == P[2].x and P[2].y == P[3].y: p.draw_rect(Rect2(P[0], P[2] - P[0]).abs(), c)
				elif P.size() > 2: if not Geometry2D.triangulate_polygon(P).is_empty(): p.draw_colored_polygon(P, c)
			"l": var P := pts(o[1]); if int(o[4]) > 0: for i in P.size() - 1: p.draw_dashed_line(P[i], P[i + 1], col(o[2]), maxf(1, o[3]), float(o[4]))
				elif P.size() == 2: p.draw_line(P[0], P[1], col(o[2]), maxf(1, o[3]), true)
				else: p.draw_polyline(P, col(o[2]), maxf(1, o[3]), true)
			"t":
				var fs := maxi(1, roundi(o[4])); var f := font(key.call(o[5], int(o[11])) if key.is_valid() else o[5]); var w := f.get_string_size(o[1], 0, -1, fs).x; var x: float = -w * [0, 1, .5][int(o[7])]; var y: float = [0.0, f.get_ascent(fs), (f.get_ascent(fs) - f.get_descent(fs)) / 2, -f.get_descent(fs), f.get_ascent(fs) * .85][int(o[8])]; p.draw_set_transform(Vector2(o[2], o[3]), float(o[9])); if float(o[10]) > 0.0: p.draw_string_outline(f, Vector2(x, y), o[1], 0, -1, fs, roundi(o[10]), col(o[6]))
				else: p.draw_string(f, Vector2(x, y), o[1], 0, -1, fs, col(o[6]))
				p.draw_set_transform(Vector2.ZERO)
			"B": var X: float = o[1]; var Y: float = o[2]; var w: float = o[3]; var k: float = o[5]; p.draw_rect(Rect2(X - w / 2 - k, Y - k, w + 2 * k, 5 * k), Color(.08, .05, .08, .8)); var v: float = w * float(o[4]); if v > 0.0: p.draw_rect(Rect2(X - w / 2, Y, v, 3 * k), col(o[6])); p.draw_rect(Rect2(X - w / 2, Y, v, k), Color(1, 1, 1, .4))
				for q in 3: p.draw_rect(Rect2(X - w / 2 + w * (q + 1) / 4.0 - .4 * k, Y, .8 * k, 3 * k), Color(.08, .05, .08, .75))
			"M": marker(p, Vector2(o[1], o[2]), o[3], int(o[4]))
			"N": nametag(p, o)
			"q": var t := canvas(int(str(o[1]).substr(1)), int(o[2]), int(o[3]), int(o[4])); if t: var a: Array = o[5]; p.draw_set_transform_matrix(Transform2D(Vector2(a[0], a[1]), Vector2(a[2], a[3]), Vector2(a[4], a[5]))); p.draw_texture_rect(t, Rect2(o[6], o[7], o[8], o[9]), false, Color(1, 1, 1, o[10])); p.draw_set_transform(Vector2.ZERO)
			"g": glowing(p, o)
			"i": var t: Texture2D = pictures.get(o[1]) if not str(o[1]).begins_with("#") else canvas(int(str(o[1]).substr(1)), int(o[2]), int(o[5]), int(o[6])); if t: p.draw_set_transform(Vector2(o[7], o[8]), float(o[12])); p.draw_texture_rect_region(t, Rect2(0, 0, o[9], o[10]), Rect2(o[3], o[4], o[5], o[6]), Color(1, 1, 1, o[11])); p.draw_set_transform(Vector2.ZERO)
const ROLE := [Color("ffd34d"), Color("4fe08a"), Color("ff4a3d")]
## who somebody belongs to, told by shape as well as colour: round and green is an ally, red and pointing down an enemy
func marker(p: Control, c: Vector2, s: float, r: int) -> void:
	var dark := Color(.08, .03, .1, .9)
	if r == 2: var e := s * 1.55; p.draw_colored_polygon(PackedVector2Array([c + Vector2(-e, -e * .8), c + Vector2(e, -e * .8), c + Vector2(0, e)]), dark); p.draw_colored_polygon(PackedVector2Array([c + Vector2(-s, -s * .62), c + Vector2(s, -s * .62), c + Vector2(0, s * .62)]), ROLE[2])
	elif r == 1: p.draw_circle(c, s * 1.05, dark); p.draw_circle(c, s * .72, ROLE[1])
func nametag(p: Control, o: Array) -> void:
	var fs := maxi(8, roundi(o[3])); var f := font(key.call(o[7], 1) if key.is_valid() else o[7]); var w := f.get_string_size(o[4], 0, -1, fs).x; var r := int(o[5]); var h := fs * 1.45; var m := fs * 1.15 if r else 0.0; var b := Rect2(roundf(o[1] - (w + m + fs * .8) / 2), roundf(o[2] - h), roundf(w + m + fs * .8), roundf(h))
	p.draw_rect(b, Color(.08, .03, .1, .8)); p.draw_rect(Rect2(b.position.x, b.end.y - 1, b.size.x, maxf(2, fs * .16)), col(o[6])); marker(p, b.position + Vector2(fs * .85, h * .5), fs * .36, r)
	p.draw_string(f, Vector2(b.position.x + fs * .4 + m, b.position.y + (h + f.get_ascent(fs) - f.get_descent(fs)) / 2), o[4], 0, -1, fs, Color(1, .97, .92))
var key: Callable
## a round fade: [g, centre, radii, stops, box]
func glowing(p: Control, o: Array) -> void:
	var k := "g" + JSON.stringify(o[3]) + str(o[4]); if not tex.has(k): var t := GradientTexture2D.new(); var q := Gradient.new(); q.offsets = PackedFloat32Array(o[3].map(func(s: Array) -> float: return lerpf(o[4], 1.0, s[0]))); q.colors = PackedColorArray(o[3].map(func(s: Array) -> Color: return col(s[1]))); t.gradient = q; t.width = 256; t.height = 256; t.fill = GradientTexture2D.FILL_RADIAL; t.fill_from = Vector2(.5, .5); t.fill_to = Vector2(1, .5); if tex.size() > 900: tex.clear()
		tex[k] = t
	var c := Vector2(o[1][0], o[1][1]); var r: float = o[2]; var b := Rect2(o[5][0], o[5][1], o[5][2], o[5][3]); var out := b.intersection(Rect2(c - Vector2(r, r), Vector2(r, r) * 2)); if out.has_area(): p.draw_texture_rect_region(tex[k], out, Rect2((out.position - c + Vector2(r, r)) / (2 * r) * 256, out.size / (2 * r) * 256))
static func pts(a: Array) -> PackedVector2Array: var P := PackedVector2Array(); P.resize(a.size() / 2); for i in P.size(): P[i] = Vector2(a[i * 2], a[i * 2 + 1])
	return P

# ----- mouse and keys -----
const CODE := { KEY_SPACE: "Space", KEY_ENTER: "Enter", KEY_KP_ENTER: "NumpadEnter", KEY_ESCAPE: "Escape", KEY_TAB: "Tab", KEY_BACKSPACE: "Backspace", KEY_DELETE: "Delete", KEY_INSERT: "Insert", KEY_HOME: "Home", KEY_END: "End", KEY_PAGEUP: "PageUp", KEY_PAGEDOWN: "PageDown", KEY_LEFT: "ArrowLeft", KEY_RIGHT: "ArrowRight", KEY_UP: "ArrowUp", KEY_DOWN: "ArrowDown", KEY_SHIFT: "ShiftLeft", KEY_CTRL: "ControlLeft", KEY_ALT: "AltLeft", KEY_META: "MetaLeft", KEY_CAPSLOCK: "CapsLock", KEY_MINUS: "Minus", KEY_EQUAL: "Equal", KEY_BRACKETLEFT: "BracketLeft", KEY_BRACKETRIGHT: "BracketRight", KEY_BACKSLASH: "Backslash", KEY_SEMICOLON: "Semicolon", KEY_APOSTROPHE: "Quote", KEY_COMMA: "Comma", KEY_PERIOD: "Period", KEY_SLASH: "Slash", KEY_QUOTELEFT: "Backquote", KEY_KP_ADD: "NumpadAdd", KEY_KP_SUBTRACT: "NumpadSubtract", KEY_KP_MULTIPLY: "NumpadMultiply", KEY_KP_DIVIDE: "NumpadDivide", KEY_KP_PERIOD: "NumpadDecimal" }
static func code(e: InputEventKey) -> String:
	var k: int = e.physical_keycode if e.physical_keycode else e.keycode; if k >= KEY_A and k <= KEY_Z: return "Key" + char(k)
	if k >= KEY_0 and k <= KEY_9: return "Digit" + char(k)
	if k >= KEY_F1 and k <= KEY_F12: return "F%d" % (k - KEY_F1 + 1)
	if k >= KEY_KP_0 and k <= KEY_KP_9: return "Numpad%d" % (k - KEY_KP_0)
	var c: String = CODE.get(k, ""); if e.location == KEY_LOCATION_RIGHT and c.ends_with("Left") and not c.begins_with("A" + "rrow"): c = c.trim_suffix("Left") + "Right"
	return c
static func named(e: InputEventKey, c: String) -> String:
	if c.begins_with("Shift") or c.begins_with("Control") or c.begins_with("Alt") or c.begins_with("Meta"): return c.trim_suffix("Left").trim_suffix("Right")
	if c == "Space": return " "
	if c == "NumpadEnter": return "Enter"
	return char(e.unicode) if e.unicode > 31 else OS.get_keycode_string(e.keycode).to_lower() if c.begins_with("Key") else c.trim_prefix("Digit").trim_prefix("Numpad")
static func mod(e: InputEventWithModifiers) -> int: return int(e.shift_pressed) | int(e.ctrl_pressed) << 1 | int(e.alt_pressed) << 2
func feed(e: InputEvent) -> bool:
	if e is InputEventMouseMotion:
		var m: Vector2 = e.position; if not locked: mouse = m
		host.js("mouse", ["move", mouse.x, mouse.y, 0, e.relative.x, e.relative.y, mod(e)]); return true
	if e is InputEventMouseButton:
		mouse = e.position if not locked else mouse; var b: int = e.button_index; if b in [MOUSE_BUTTON_WHEEL_UP, MOUSE_BUTTON_WHEEL_DOWN]: if e.pressed: host.js("mouse", ["wheel", mouse.x, mouse.y, 0, 0, (-100 if b == MOUSE_BUTTON_WHEEL_UP else 100) * maxf(1, e.factor), mod(e)])
			return true
		if b <= 3: var f := get_viewport().gui_get_focus_owner(); if f is LineEdit and e.pressed and not f.get_global_rect().has_point(e.position): f.release_focus()
			host.js("mouse", ["down" if e.pressed else "up", mouse.x, mouse.y, [0, 0, 2, 1][b], 0, 0, mod(e)]); return true
	if e is InputEventKey:
		var c := code(e); if c == "": return false
		var f := get_viewport().gui_get_focus_owner(); if f is LineEdit and e.pressed and not c in ["Escape", "Tab"]: return false
		if c == "Escape" and e.pressed and locked: locked = false; Input.mouse_mode = Input.MOUSE_MODE_VISIBLE; host.js("unlock"); return true
		host.js("keyev", [1 if e.pressed else 0, c, named(e, c), mod(e), 1 if e.echo else 0]); return true
	return false
