extends Shell
var field := Harrow.new(); var snd := Voices.new(); var amount := -1.0; var lush := -1.0; var name_ := {}
const F := { saira400 = "res://art/font/saira400.ttf", saira600 = "res://art/font/saira600.ttf", cond600 = "res://art/font/sairac600.ttf", cond800 = "res://art/font/sairac800.ttf" }
func keyrows() -> Array: return [["KeyW", "Up, forward"], ["KeyS", "Down, back"], ["KeyA", "Left"], ["KeyD", "Right"], ["KeyV", "Take control of a unit, swap"], ["KeyC", "Leave the unit"], ["Space", "Last alert. In a unit: fire"], ["KeyQ", "Attack move. In a unit: previous unit"], ["KeyE", "Whole army. In a unit: next unit"], ["KeyX", "Stop"], ["KeyZ", "Hold"], ["KeyF", "Patrol. In a unit: special"], ["KeyG", "Dig in or burrow"], ["KeyR", "Repair"], ["Delete", "Sell"], ["KeyH", "Go to your base"], ["KeyB", "AI commander"], ["KeyT", "Signals to your allies"], ["KeyP", "Pause"]]
func faces() -> Dictionary: return F
func facekey(f: String, b: int) -> String: return ("cond800" if b else "cond600") if "Condensed" in f else "saira600" if b else "saira400"
func scene() -> void:
	scripts = ["res://js/three.js.txt", "res://js/pre.js.txt"]; after_ = ["res://js/game.js.txt"]; var mk: FontFile = load("res://art/font/marks.ttf"); for k: String in F: (load(F[k]) as FontFile).fallbacks = [mk]
	ui.look.merge({ font = F.saira600, head = F.cond800, ink = Color("#fff3e6"), dim = Color("#d8bfb8"), main = Color("#ffd25e"), main_ink = Color("#2a1a29"), card = Color("#3b2536"), btn = Color("#2a1a29"), on = Color("#2768e8"), on_ink = Color.WHITE, size = 24 }, true)
	for i in 10: page.pictures["pic/thumb%d" % i] = load("res://art/pic/thumb%d.png" % i)
	add_child(field); field.start(host, gfx, page, cam); add_child(snd); snd.start({}); snd.song_gain = .55
func told(c: Array) -> void:
	if field.told(c): return
	match c[0]:
		"snd": snd.say(c[1], c[2], c[3], c[4])
		"beep": snd.beep(int(c[1]), c[2], c[3], c[4], c[5])
		"vol": snd.levels(c[1], c[2])
		"tune": snd.tune(c[1])
		"hum": snd.hum(c[1], c[2], c[3], c[4])
		"speak": snd.speak(c[1], c[2], c[3], int(c[4]))
func frame(f: Array, dt: float) -> void:
	if f.is_empty(): return
	if gfx.v.fx != amount: amount = gfx.v.fx; host.js("amount", [amount])
	if gfx.v.plants != lush: lush = gfx.v.plants; host.js("lush", [lush])
	field.frame(f, dt)
