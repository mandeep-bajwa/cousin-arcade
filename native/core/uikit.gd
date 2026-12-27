class_name UIKit extends CanvasLayer
## Draws the screens a game describes. A screen is a tree of plain dictionaries; see bridge.js show().
var host: Host; var layers := {}; var ids := {}; var kept := {}; var pics := {}; signal clicked; var more: Callable
var look := { "font": "", "head": "", "ink": Color("#ffffff"), "dim": Color(1, 1, 1, .72), "main": Color("#ff4f8b"), "main_ink": Color("#ffffff"), "card": Color(.06, .1, .12, .82), "btn": Color(1, 1, 1, .1), "on": Color("#fff6df"), "on_ink": Color("#06281f"), "line": Color(1, 1, 1, .16), "r": 12, "size": 26 }
var F := {}
func font(k: String) -> Font: if not F.has(k): F[k] = load(look[k]) if look[k] else ThemeDB.fallback_font
	return F[k]
func box(c: Color, r := -1, pad := Vector4(18, 10, 18, 10), line := Color.TRANSPARENT, w := 0) -> StyleBoxFlat:
	var s := StyleBoxFlat.new(); s.bg_color = c; s.set_corner_radius_all(look.r if r < 0 else r); s.content_margin_left = pad.x; s.content_margin_top = pad.y; s.content_margin_right = pad.z; s.content_margin_bottom = pad.w; s.anti_aliasing_size = .7
	if w: s.set_border_width_all(w); s.border_color = line
	return s
func show_layer(name: String, tree: Variant) -> void:
	if layers.has(name):
		var old: Control = layers[name]; hold(old); old.queue_free(); remove_child(old); layers.erase(name)
	if tree == null: return
	var root := Control.new(); root.set_anchors_preset(Control.PRESET_FULL_RECT); root.mouse_filter = Control.MOUSE_FILTER_IGNORE if not tree.get("block") else Control.MOUSE_FILTER_STOP; root.name = name; layers[name] = root
	if tree.has("shade"): var c := ColorRect.new(); c.color = Color(tree.shade); c.set_anchors_preset(Control.PRESET_FULL_RECT); c.mouse_filter = Control.MOUSE_FILTER_IGNORE; root.add_child(c)
	root.z_index = int(tree.get("z", 0)); add_child(root); for k in (tree.k if tree.get("t") == "layer" else [tree]): var n := make(k, name); if n: root.add_child(n)
	order(); restore(root); var f: Variant = tree.get("focus"); if f and ids.has(f) and is_instance_valid(ids[f]) and not get_viewport().gui_get_focus_owner(): (ids[f] as Control).grab_focus.call_deferred()
func order() -> void: var L := get_children(); L.sort_custom(func(a: Node, b: Node) -> bool: return (a.z_index if a is Control else 0) < (b.z_index if b is Control else 0)); for i in L.size(): move_child(L[i], i)
## what was typed, scrolled to and selected survives a screen being drawn again
func hold(n: Node) -> void:
	for q in n.find_children("*", "", true, false):
		if q.has_meta("id"):
			if q is ScrollContainer: kept[q.get_meta("id")] = q.scroll_vertical
			if q is Control and q.has_focus(): kept["focus"] = q.get_meta("id")
			if q is LineEdit and q.has_focus(): kept["text"] = [q.get_meta("id"), q.text, q.caret_column]
func restore(root: Control) -> void:
	for q in root.find_children("*", "", true, false):
		if not q.has_meta("id"): continue
		var i: String = q.get_meta("id")
		if q is ScrollContainer and kept.has(i): q.set_deferred("scroll_vertical", kept[i])
		if kept.get("focus") == i and q is Control and q.focus_mode != Control.FOCUS_NONE: q.grab_focus.call_deferred(); kept.erase("focus")
		if q is LineEdit and kept.has("text") and kept.text[0] == i: q.text = kept.text[1]; q.set_deferred("caret_column", kept.text[2]); kept.erase("text")
func put(id: String, o: Dictionary) -> void:
	if not ids.has(id) or not is_instance_valid(ids[id]): return
	var n: Control = ids[id]
	for k: String in o:
		match k:
			"text": if n is RichTextLabel: (n as RichTextLabel).text = str(o.text)
				else: n.set("text", str(o.text))
			"show": n.visible = bool(o.show)
			"v": if n is Range: (n as Range).set_value_no_signal(o.v)
				elif n.has_meta("bar"): n.set_meta("v", float(o.v)); n.queue_redraw()
			"color": n.add_theme_color_override("font_color", Color(str(o.color)))
			"tint": n.modulate = Color(str(o.tint))
			"src": (n as TextureRect).texture = pic(o.src)
			"pop": n.pivot_offset = n.size / 2.0; n.scale = Vector2.ONE * float(o.pop); var tw := n.create_tween(); tw.set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT); tw.tween_property(n, "scale", Vector2.ONE, .28)
			"x": n.position.x = o.x
			"y": n.position.y = o.y
			"rot": n.pivot_offset = n.size / 2.0; n.rotation = o.rot
func say(layer: String, i: Variant, v: Variant = null) -> void:
	if i is Callable: (i.call() if v == null else i.call(v)); return
	host.check(host.vm.call_js("uiev", JSON.stringify([layer, int(i), v]))); host.take()
func pic(s: String) -> Texture2D:
	if not pics.has(s): pics[s] = load(s) if s.begins_with("res://") else null
	return pics[s]
func wire(b: BaseButton, o: Dictionary, L: String) -> void:
	b.pressed.connect(func() -> void: clicked.emit(); if o.has("on"): say(L, o.on)); b.disabled = bool(o.get("off", false)); b.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	if o.get("nofocus"): b.focus_mode = Control.FOCUS_NONE
func make(o: Dictionary, L: String) -> Control:
	var n: Control; var size: int = int(o.get("size", look.size)); var kids: Array = o.get("k", [])
	match o.get("t", "col"):
		"abs":
			var m := MarginContainer.new(); var p: String = o.get("at", "tl"); n = m
			var pre: int = { "tl": 0, "tr": 1, "bl": 2, "br": 3, "l": 4, "t": 5, "r": 6, "b": 7, "c": 8, "full": 15 }[p]; m.set_anchors_and_offsets_preset(pre); m.grow_horizontal = Control.GROW_DIRECTION_BEGIN if p in ["tr", "br", "r"] else Control.GROW_DIRECTION_BOTH if p in ["t", "b", "c"] else Control.GROW_DIRECTION_END; m.grow_vertical = Control.GROW_DIRECTION_BEGIN if p in ["bl", "br", "b"] else Control.GROW_DIRECTION_BOTH if p in ["l", "r", "c"] else Control.GROW_DIRECTION_END
			var mx := float(o.get("mx", 0)); var my := float(o.get("my", 0))
			if p == "full": for e: Array in [["left", mx], ["right", mx], ["top", my], ["bottom", my]]: m.add_theme_constant_override("margin_" + e[0], int(e[1]))
			else: var d := Vector2(-mx if p in ["tr", "br", "r"] else mx, -my if p in ["bl", "br", "b"] else my); m.offset_left += d.x; m.offset_right += d.x; m.offset_top += d.y; m.offset_bottom += d.y
			m.mouse_filter = Control.MOUSE_FILTER_IGNORE
		"col", "row", "flow":
			var c: Container = VBoxContainer.new() if o.get("t", "col") == "col" else HBoxContainer.new() if o.t == "row" else HFlowContainer.new(); n = c
			if o.get("t") == "flow": c.add_theme_constant_override("h_separation", int(o.get("gap", 10))); c.add_theme_constant_override("v_separation", int(o.get("gap", 10)))
			else: c.add_theme_constant_override("separation", int(o.get("gap", 10)))
			c.set("alignment", { "start": 0, "center": 1, "end": 2 }.get(o.get("align", "start"), 0)); c.mouse_filter = Control.MOUSE_FILTER_IGNORE
		"grid": var c := GridContainer.new(); c.columns = int(o.get("n", 2)); c.add_theme_constant_override("h_separation", int(o.get("gap", 10))); c.add_theme_constant_override("v_separation", int(o.get("gapy", o.get("gap", 10)))); n = c
		"card": var c := PanelContainer.new(); var pad := float(o.get("pad", 26)); c.add_theme_stylebox_override("panel", box(Color(o.bg) if o.has("bg") else look.card, int(o.get("r", look.r + 6)), Vector4(pad, pad * .8, pad, pad * .8), Color(o.get("edge", "#00000000")), int(o.get("bw", 0)))); n = c
		"scroll": var c := ScrollContainer.new(); c.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED; c.follow_focus = true; n = c
		"h1", "h2", "h3", "p", "num":
			var l := Label.new(); n = l; l.text = str(o.get("text", "")); var T: String = o.get("t"); l.add_theme_font_override("font", font("head" if T in ["h1", "h2", "num"] else "font")); if T == "h3": var fv := FontVariation.new(); fv.base_font = font("font"); fv.variation_embolden = .7; l.add_theme_font_override("font", fv)
			l.add_theme_font_size_override("font_size", int(o.get("size", { "h1": look.size * 3.2, "h2": look.size * 1.9, "h3": look.size * 1.05, "num": look.size * 2, "p": look.size }[T]))); l.add_theme_color_override("font_color", Color(o.color) if o.has("color") else look.dim if o.get("dim") else look.ink)
			if o.has("edge"): l.add_theme_constant_override("outline_size", int(o.edge)); l.add_theme_color_override("font_outline_color", Color(0, 0, 0, .62))
			if o.get("wrap", T == "p" and o.has("w")): l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
			if o.has("line"): l.add_theme_constant_override("line_spacing", int(o.line))
			l.horizontal_alignment = { "left": 0, "center": 1, "right": 2 }.get(o.get("text_align", "left"), 0); l.mouse_filter = Control.MOUSE_FILTER_IGNORE
		"rich": var l := RichTextLabel.new(); n = l; l.bbcode_enabled = true; l.fit_content = true; l.scroll_active = false; l.text = o.get("text", ""); l.add_theme_font_override("normal_font", font("font")); l.add_theme_font_size_override("normal_font_size", size); l.add_theme_color_override("default_color", look.ink); l.mouse_filter = Control.MOUSE_FILTER_IGNORE; l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		"btn":
			var b := Button.new(); n = b; b.text = str(o.get("text", "")); var on := bool(o.get("pressed", false)); var kind: String = o.get("kind", ""); wire(b, o, L); var sm := bool(o.get("small", false)); var pd := Vector4(14, 5, 14, 5) if sm else Vector4(24, 11, 24, 11)
			var c0: Color = look.main if kind == "main" else look.on if on else Color(1, 1, 1, 0) if kind == "text" else Color(o.bg) if o.has("bg") else look.btn; var ink: Color = look.main_ink if kind == "main" else look.on_ink if on else look.ink
			b.add_theme_stylebox_override("normal", box(c0, -1, pd)); b.add_theme_stylebox_override("hover", box(c0.lightened(.14) if c0.a > .5 else Color(c0.r, c0.g, c0.b, minf(1.0, c0.a + .12)), -1, pd)); b.add_theme_stylebox_override("pressed", box(c0.darkened(.15), -1, pd)); b.add_theme_stylebox_override("disabled", box(Color(c0, c0.a * .45), -1, pd)); b.add_theme_stylebox_override("focus", box(Color(0, 0, 0, 0), -1, pd, look.on if not on else look.main, 3))
			for k in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color", "font_hover_pressed_color"]: b.add_theme_color_override(k, ink)
			b.add_theme_color_override("font_disabled_color", Color(ink, .4)); b.add_theme_font_override("font", font("head" if kind == "main" or o.get("big") else "font")); b.add_theme_font_size_override("font_size", int(o.get("size", look.size * (1.25 if kind == "main" else .85 if sm else 1.0)))); if o.get("left"): b.alignment = HORIZONTAL_ALIGNMENT_LEFT
			if o.has("img"): b.icon = pic(o.img); b.expand_icon = o.has("w"); b.icon_alignment = HORIZONTAL_ALIGNMENT_CENTER if not b.text else HORIZONTAL_ALIGNMENT_LEFT; b.add_theme_constant_override("icon_max_width", int(o.get("iw", 64))); if o.get("above"): b.vertical_icon_alignment = VERTICAL_ALIGNMENT_TOP; b.icon_alignment = HORIZONTAL_ALIGNMENT_CENTER
			if o.has("tip"): b.tooltip_text = o.tip
		"tile": # a button with things inside
			var b := Button.new(); wire(b, o, L); var on := bool(o.get("pressed", false)); var pad := float(o.get("pad", 14)); var c0: Color = look.on if on else Color(o.bg) if o.has("bg") else look.btn; var E := box(c0, -1, Vector4(pad, pad, pad, pad)); b.add_theme_stylebox_override("normal", E); b.add_theme_stylebox_override("hover", box(c0.lightened(.12) if c0.a > .5 else Color(c0, minf(1, c0.a + .1)))); b.add_theme_stylebox_override("pressed", E); b.add_theme_stylebox_override("disabled", box(Color(c0, c0.a * (.9 if on else .6)))); b.add_theme_stylebox_override("focus", box(Color(0, 0, 0, 0), -1, Vector4(), look.main, 3))
			var m := MarginContainer.new(); for e in ["left", "right", "top", "bottom"]: m.add_theme_constant_override("margin_" + e, int(pad))
			m.mouse_filter = Control.MOUSE_FILTER_IGNORE; b.add_child(m); m.set_anchors_preset(Control.PRESET_FULL_RECT); for k in kids: if on and not (k as Dictionary).has("color"): recolor(k)
			for k in kids: var q := make(k, L); if q: deaf(q); m.add_child(q)
			m.minimum_size_changed.connect(func() -> void: b.custom_minimum_size = Vector2(maxf(float(o.get("w", 0)), m.get_combined_minimum_size().x), maxf(float(o.get("h", 0)), m.get_combined_minimum_size().y))); kids = []; n = b; b.set_deferred("custom_minimum_size", m.get_combined_minimum_size().max(Vector2(o.get("w", 0), o.get("h", 0)))); base(n, o); b.custom_minimum_size = m.get_combined_minimum_size().max(Vector2(o.get("w", 0), o.get("h", 0))); return n
		"swatch": var b := Button.new(); wire(b, o, L); var c := Color(o.color); var on := bool(o.get("pressed", false)); for k in ["normal", "hover", "pressed", "disabled"]: b.add_theme_stylebox_override(k, box(c, 40, Vector4(), look.ink if on else Color(0, 0, 0, .3), 5 if on else 2)); b.add_theme_stylebox_override("focus", box(Color(0, 0, 0, 0), 40, Vector4(), look.main, 3)); b.custom_minimum_size = Vector2(46, 46); n = b
		"color": var b := ColorPickerButton.new(); b.color = Color(o.value); b.custom_minimum_size = Vector2(66, 46); b.popup_closed.connect(func() -> void: say(L, o.on, "#" + b.color.to_html(false))); n = b
		"slider":
			var s := HSlider.new(); s.min_value = o.get("min", 0); s.max_value = o.get("max", 1); s.step = o.get("step", .01); s.value = o.get("value", 0); s.custom_minimum_size = Vector2(o.get("w", 300), 34); s.value_changed.connect(func(v: float) -> void: say(L, o.on, v)); n = s
			var g := box(look.line, 6, Vector4(0, 5, 0, 5)); var a := box(look.main, 6, Vector4(0, 5, 0, 5)); s.add_theme_stylebox_override("slider", g); s.add_theme_stylebox_override("grabber_area", a); s.add_theme_stylebox_override("grabber_area_highlight", a)
		"input":
			var e := LineEdit.new(); e.text = str(o.get("value", "")); e.placeholder_text = o.get("ph", ""); e.max_length = int(o.get("max", 0)); e.add_theme_font_override("font", font("font")); e.add_theme_font_size_override("font_size", size); e.add_theme_stylebox_override("normal", box(Color(0, 0, 0, .35), -1, Vector4(18, 11, 18, 11), look.line, 2)); e.add_theme_stylebox_override("focus", box(Color(0, 0, 0, 0), -1, Vector4(18, 11, 18, 11), look.on, 3)); e.add_theme_color_override("font_color", look.ink); e.context_menu_enabled = true; e.emoji_menu_enabled = true
			if o.has("on"): e.text_changed.connect(func(v: String) -> void: say(L, o.on, v))
			if o.has("enter"): e.text_submitted.connect(func(v: String) -> void: say(L, o.enter, v))
			n = e
		"img": var r := TextureRect.new(); r.texture = pic(o.get("src", "")); r.expand_mode = TextureRect.EXPAND_IGNORE_SIZE; r.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED if not o.get("fill") else TextureRect.STRETCH_KEEP_ASPECT_COVERED; r.mouse_filter = Control.MOUSE_FILTER_IGNORE; n = r
		"bar": var c := Control.new(); c.set_meta("bar", 1); c.set_meta("v", float(o.get("v", 0))); var col := Color(o.get("color", "#ffffff")); var bk := Color(o.get("back", "#00000066")); c.custom_minimum_size = Vector2(o.get("w", 200), o.get("h", 14)); c.draw.connect(func() -> void: var R := Rect2(Vector2.ZERO, c.size); c.draw_style_box(box(bk, int(c.size.y / 2), Vector4()), R); var v: float = clampf(c.get_meta("v"), 0, 1); if v > .01: c.draw_style_box(box(col, int(c.size.y / 2), Vector4()), Rect2(0, 0, maxf(c.size.y, c.size.x * v), c.size.y))); c.mouse_filter = Control.MOUSE_FILTER_IGNORE; n = c
		"dot": var c := Control.new(); var col := Color(o.color); var d := float(o.get("d", 18)); c.custom_minimum_size = Vector2(d, d); c.draw.connect(func() -> void: c.draw_circle(c.size / 2.0, d / 2.0, col, true, -1, true)); c.size_flags_vertical = Control.SIZE_SHRINK_CENTER; c.mouse_filter = Control.MOUSE_FILTER_IGNORE; n = c
		"space": n = Control.new(); n.mouse_filter = Control.MOUSE_FILTER_IGNORE
		"node": n = Control.new(); n.mouse_filter = Control.MOUSE_FILTER_IGNORE # a place for the game to draw in
		_:
			n = more.call(o, L) if more.is_valid() else null; if n == null: push_warning("ui " + str(o.get("t"))); return null
			kids = []
	base(n, o); for k in kids: var q := make(k, L); if q: n.add_child(q)
	return n
func base(n: Control, o: Dictionary) -> void:
	if o.has("w") or o.has("h"): n.custom_minimum_size = Vector2(o.get("w", n.custom_minimum_size.x), o.get("h", n.custom_minimum_size.y))
	if o.get("grow"): n.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	if o.get("growy"): n.size_flags_vertical = Control.SIZE_EXPAND_FILL
	if o.has("self") or o.has("own"): n.size_flags_horizontal = { "start": 0, "center": 4, "end": 8, "fill": 1 }[o.get("self", o.get("own"))]
	if o.has("selfy"): n.size_flags_vertical = { "start": 0, "center": 4, "end": 8, "fill": 1 }[o.selfy]
	if o.has("tint"): n.modulate = Color(o.tint)
	if o.has("hide"): n.visible = not o.hide
	if o.has("id"): ids[o.id] = n; n.set_meta("id", o.id)
func deaf(n: Control) -> void: n.mouse_filter = Control.MOUSE_FILTER_IGNORE; for q in n.get_children(): if q is Control: deaf(q)
func recolor(k: Dictionary) -> void:
	if k.get("t") in ["h1", "h2", "h3", "p", "num"] and not k.has("color"): k.color = "#" + (look.on_ink as Color).to_html(); k.erase("dim")
	for q in k.get("k", []): recolor(q)
