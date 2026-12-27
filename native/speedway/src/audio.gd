class_name Sound extends Node
var P := {}; var eng: AudioStreamPlayer; var skid: AudioStreamPlayer; var song: AudioStreamPlayer; var gear := 0.0; var pitch := .6
static func get_s(n: String) -> AudioStream: return load("res://art/snd/" + n)
func _ready() -> void:
	eng = _loop("engine.wav", -60); skid = _loop("skid0.ogg", -60); _loop("l_beach0.ogg", -14); song = _loop("m_menu.ogg", -12)
func _loop(n: String, db: float) -> AudioStreamPlayer:
	var p := AudioStreamPlayer.new(); var s := get_s(n).duplicate()
	if s is AudioStreamWAV: s.loop_mode = AudioStreamWAV.LOOP_FORWARD; s.loop_end = s.data.size() / 2
	else: s.loop = true
	p.stream = s; p.volume_db = db; add_child(p); p.play(); return p
func music(n: String) -> void: var s := get_s(n).duplicate(); s.loop = true; song.stream = s; song.play()
func hit(n: String, k: int, db := -6.0, pitch_ := 1.0) -> void:
	var p := AudioStreamPlayer.new(); p.stream = get_s("%s%d.ogg" % [n, randi() % k]); p.volume_db = db; p.pitch_scale = pitch_ * randf_range(.94, 1.06); add_child(p); p.finished.connect(p.queue_free); p.play()
func drive(c: Car, dt: float, on: bool) -> void:
	var f := absf(c.fwd) / c.vmax; var g := fmod(f * 4.0, 1.0) if f < .99 else .95; var want := .55 + f * .75 + g * .55 + (.35 if c.air else 0.0) + (.2 if c.bst > 0 else 0.0); pitch = lerpf(pitch, want, 1.0 - exp(-9.0 * dt)); eng.pitch_scale = clampf(pitch, .3, 3.0); eng.volume_db = lerpf(eng.volume_db, -15.0 + (3.5 if c.inp.thr > 0 else 0.0) if on else -60.0, 1.0 - exp(-8.0 * dt))
	skid.volume_db = lerpf(skid.volume_db, -14.0 if c.skid > .1 and on else -60.0, 1.0 - exp(-(20.0 if c.skid > .1 else 6.0) * dt))
