extends Shell
var cave := Cave.new(); var d := Shapes.new(); var ice := Shapes.new(); var st := Shapes.new(); var puffs := Puffs.new(); var toys := Models.new(); var bang := Blasts.new(); var snd := Jukebox.new(); var sv := -1.0; var eye := Vector2.ZERO; var tags: Array = []; var plate := Control.new(); var frost := ColorRect.new(); var amount := -1.0
const F := { nun600 = "res://art/font/nunito600.ttf", nun800 = "res://art/font/nunito800.ttf", nun900 = "res://art/font/nunito900.ttf" }
const TONES := { open = [[1, 392, 392, .35, .4, 0], [1, 494, 494, .35, .4, .09], [1, 587, 587, .35, .4, .18], [1, 784, 784, .35, .4, .27], [1, 988, 988, .35, .4, .36]], win = [[1, 523, 523, .3, .4, 0], [1, 659, 659, .3, .4, .12], [1, 784, 784, .3, .4, .24], [1, 1047, 1047, .3, .4, .36], [1, 784, 784, .3, .4, .48], [1, 1047, 1047, .3, .4, .6]], lose = [[1, 440, 431, .4, .4, 0], [1, 415, 407, .4, .4, .2], [1, 370, 362, .4, .4, .4], [1, 294, 288, .4, .4, .6]], windup = [[2, 300, 300, .05, .15, 0], [2, 360, 360, .05, .15, .09], [2, 430, 430, .05, .15, .18]], beep = [[1, 500, 500, .1, .4, 0]], go = [[1, 900, 900, .3, .45, 0]] }
func keyrows() -> Array: return [["KeyA", "Left"], ["KeyD", "Right"], ["KeyW", "Up"], ["KeyS", "Down"], ["KeyQ", "Melt left"], ["KeyE", "Melt right"], ["KeyF", "Use item"], ["Space", "Use item, playing alone"], ["KeyR", "Give up when stuck"], ["ArrowLeft", "Player two: left"], ["ArrowRight", "Player two: right"], ["ArrowUp", "Player two: up"], ["ArrowDown", "Player two: down"], ["Comma", "Player two: melt left"], ["Period", "Player two: melt right"], ["Slash", "Player two: use item"]]
func padrows() -> Array: return [[4, "Melt left"], [5, "Melt right"], [0, "Use item"], [8, "Give up when stuck"]]
func faces() -> Dictionary: return F
func facekey(_f: String, b: int) -> String: return "nun800" if b else "nun600"
func scene() -> void:
	scripts = ["res://core/drawset.js", "res://js/pre.js.txt"]; after_ = ["res://js/game.js.txt"]; look = {}; ui.look.merge({ font = F.nun800, head = F.nun900, ink = Color("#eef6ff"), dim = Color("#a9bbd8"), main = Color("#ffb13b"), main_ink = Color("#27170a"), card = Color("#13244af4"), btn = Color("#24407a"), on = Color("#8fd4f2"), on_ink = Color("#0b1733"), size = 24 }, true)
	add_child(cave); cave.start(gfx); add_child(d); d.start(host, 0, false, { fine = 1, grain = ["concrete", "planks", "plate2"] }); add_child(ice); ice.start(host, 6, true, { ice = true }); add_child(st); st.start(host, 12, false, { grain = ["concrete", "planks", "plate2"] }); for s in [d, ice]: s.live = true
	add_child(bang); bang.start("res://art/fx/blast.png"); add_child(toys); toys.start(host, "res://art/toy/", ["lan", "coat", "scf", "boot", "mit", "cry", "cap", "stm", "beet", "wky", "owl", "wng", "dyn", "bel", "bts", "glb", "mag", "dec", "trp", "kee"], ["concrete", "planks", "plate2"], 18)
	for k in DirAccess.get_files_at("res://art/icon"): var n := k.trim_suffix(".import").trim_suffix(".remap"); if n.ends_with(".png"): page.pictures["pic/" + n.get_basename()] = load("res://art/icon/" + n)
	add_child(puffs); puffs.start(host, AABB(Vector3(-20, -14, -8), Vector3(40, 28, 16))); add_child(snd); snd.start(TONES); snd.around("cave"); snd.song_gain = .42; cam.fov = 29; cam.near = 1.0; cam.far = 120
	var c := CanvasLayer.new(); c.layer = 5; add_child(c); frost.set_anchors_preset(Control.PRESET_FULL_RECT); frost.mouse_filter = Control.MOUSE_FILTER_IGNORE; frost.color = Color(.6, .85, 1, 0); c.add_child(frost); plate.set_anchors_preset(Control.PRESET_FULL_RECT); plate.mouse_filter = Control.MOUSE_FILTER_IGNORE; plate.draw.connect(names); c.add_child(plate)
func told(c: Array) -> void:
	match c[0]:
		"blast": bang.add(Vector3(c[1], c[2], c[3]), c[4], int(c[5]))
		"level": cave.level(c[1])
		"holes": cave.holes(host.vm.floats("holes9"))
		"tags": tags = c[1]; plate.queue_redraw()
		"snd": snd.play(c[1])
		"vol": snd.levels(c[1], .8 * float(c[2]))
		"tune": snd.tune(c[1])
func frame(f: Array, dt: float) -> void:
	if f.is_empty(): return
	if gfx.v.fx != amount: amount = gfx.v.fx; host.js("amount", [amount])
	d.fill(1); toys.fill(1); ice.fill(1); if f[4] != sv: sv = f[4]; st.fill(1)
	puffs.fill(0.0 if int(f[8]) else dt); cave.lights(host.vm.floats("lights9"), int(f[0])); cave.tick(dt); eye = eye.lerp(Vector2(f[2], f[3]), 1.0 - exp(-2.2 * dt)); var a := get_viewport().get_visible_rect().size.aspect(); var tall := maxf(16.9, 28.4 / a); var far := tall / 2.0 / tan(deg_to_rad(cam.fov / 2)) + .5
	var s: float = f[1] * .012; cam.position = Vector3(eye.x * .13 + randf_range(-s, s), 1.6 + eye.y * .1 + randf_range(-s, s), far); cam.look_at(Vector3(eye.x * .035, .22, 0)); frost.color.a = f[5] * .14
func names() -> void:
	var n := page.font("nun800"); for q: Array in tags:
		var p := cam.unproject_position(Vector3(q[0], q[1], .3)); var w := n.get_string_size(q[2], 0, -1, 19).x; var at_ := p - Vector2(w / 2, 0); plate.draw_string_outline(n, at_, q[2], 0, -1, 19, 7, Color(.02, .04, .11, .85)); plate.draw_string(n, at_, q[2], 0, -1, 19, Color(q[3])); if int(q[4]): plate.draw_colored_polygon(PackedVector2Array([p + Vector2(-8, -26), p + Vector2(8, -26), p + Vector2(0, -16)]), Color(q[3]))
