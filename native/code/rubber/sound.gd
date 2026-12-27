class_name Sound extends Node
var list := {}; var V := {}; var vol := 1.0; var mus := .8; var song := AudioStreamPlayer.new(); var amb := AudioStreamPlayer.new(); var pool := []; var eng := AudioStreamPlayer.new(); var eon := 0.0; var ew := 0.0; var place := ""
func _ready() -> void:
	process_mode = PROCESS_MODE_ALWAYS; list = JSON.parse_string(FileAccess.get_file_as_string("res://art/snd/list.json")); for p in [song, amb, eng]: add_child(p)
	for i in 24: var p := AudioStreamPlayer.new(); add_child(p); pool.append(p)
	for k: String in list: if not k.begins_with("l_"): V[k] = []; for i in int(list[k][0]): V[k].append(load("res://art/snd/%s%d.ogg" % [k, i]))
	eng.stream = motor(); eng.volume_db = -80
static func db(v: float) -> float: return linear_to_db(v) if v > .001 else -80.0
static func motor() -> AudioStreamWAV: # one second of a small motorbike at its lowest turn
	var R := 22050; var B := PackedByteArray(); B.resize(R * 2); var lp := 0.0; var r := RandomNumberGenerator.new(); r.seed = 4
	for i in R: var t := float(i) / R; var a := fposmod(t * 48.0, 1.0) * 2 - 1; var b := signf(fposmod(t * 24.0, 1.0) - .5); var pop := exp(-fposmod(t * 24.0, 1.0) * 9.0) * r.randf_range(-1, 1); lp += (a * .5 + b * .35 + pop * .8 - lp) * .22; B.encode_s16(i * 2, int(clampf(lp, -1, 1) * 24000))
	var s := AudioStreamWAV.new(); s.format = AudioStreamWAV.FORMAT_16_BITS; s.mix_rate = R; s.data = B; s.loop_mode = AudioStreamWAV.LOOP_FORWARD; s.loop_end = R; return s
func levels(v: float, m: float) -> void: vol = v; mus = m; song.volume_db = db(mus * .5); amb.volume_db = db(vol * .15 * (float(list["l_" + place][1]) if place else 0.0) * 2.0)
func play(k: String, v := 1.0) -> void:
	if vol < .01 or not V.has(k): return
	for p: AudioStreamPlayer in pool: if not p.playing: p.stream = V[k].pick_random(); p.volume_db = db(v * vol * .55 * float(list[k][1])); p.pitch_scale = randf_range(.94, 1.06); p.play(); return
func ring(n: String) -> AudioStream: var s: AudioStream = load("res://art/snd/%s.ogg" % n).duplicate(); s.loop = true; return s
func tune(id: String, p: String) -> void:
	if id: song.stream = ring("m_" + id); song.play()
	else: song.stop()
	place = p; amb.stream = ring("l_%s0" % p); amb.play(); levels(vol, mus)
func engine(v: float, on: bool) -> void: ew = .16 if on else 0.0; var g := fmod(v, 14.0) / 14.0; eng.pitch_scale = lerpf(eng.pitch_scale, (48.0 + v * .9 + g * 46.0) / 48.0, .3)
func _process(dt: float) -> void: eon = lerpf(eon, ew * vol, 1 - exp(-10 * dt)); eng.volume_db = db(eon); if eon > .002 and not eng.playing: eng.play(); elif eon <= .002 and eng.playing: eng.stop()
