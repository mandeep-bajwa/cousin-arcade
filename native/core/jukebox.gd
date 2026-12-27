class_name Jukebox extends Node
## Recorded sounds by name, small signals made on the spot, one song and one noise of the place.
var list := {}; var V := {}; var vol := 1.0; var mus := .8; var song := AudioStreamPlayer.new(); var amb := AudioStreamPlayer.new(); var pool := []; var made := {}; var tones := {}; var now_ := ""; var place := ""; var song_gain := .5; var gain := .55; var last := {}
func start(signals := {}) -> void:
	process_mode = PROCESS_MODE_ALWAYS; tones = signals; list = JSON.parse_string(FileAccess.get_file_as_string("res://art/snd/list.json")); add_child(song); add_child(amb); for i in 24: var p := AudioStreamPlayer.new(); add_child(p); pool.append(p)
	for k: String in list: if not k.begins_with("l_"): V[k] = []; for i in int(list[k][0]): V[k].append(load("res://art/snd/%s%d.ogg" % [k, i]))
static func db(v: float) -> float: return linear_to_db(v) if v > .001 else -80.0
func levels(v: float, m: float) -> void: vol = v; mus = m; song.volume_db = db(mus * song_gain); amb.volume_db = db(vol * float(list["l_" + place][1]) * .5) if place else -80.0
func play(k: String, v := 1.0, rate := 1.0, gap := 35) -> void:
	if vol < .01: return
	var t := Time.get_ticks_msec(); if t - last.get(k, -9999) < gap: return
	last[k] = t; var s: AudioStream; var g := gain; if V.has(k) and V[k].size(): s = V[k].pick_random(); g *= float(list[k][1]); rate *= randf_range(.95, 1.05)
	else: s = synth(k)
	if s: for p: AudioStreamPlayer in pool: if not p.playing: p.stream = s; p.volume_db = db(v * vol * g); p.pitch_scale = rate; p.play(); return
## [wave: 0 sine, 1 triangle, 2 square, 3 saw, 4 noise; from, to, seconds, loudness, after]
func synth(k: String) -> AudioStream:
	if made.has(k): return made[k]
	if not tones.has(k): made[k] = null; return null
	var R := 22050; var n := 0; for a: Array in tones[k]: n = maxi(n, int((a[3] + a[5] + .03) * R))
	var B := PackedByteArray(); B.resize(n * 2); var M := PackedFloat32Array(); M.resize(n)
	for a: Array in tones[k]:
		var ph := 0.0; var o := int(a[5] * R); var L := int(a[3] * R); var lp := 0.0
		for i in L: var f := float(i) / L; ph += float(a[1]) * pow(float(a[2]) / a[1], f) / R; var p := fposmod(ph, 1.0); var w := sin(ph * TAU); if a[0] == 1: w = 4.0 * absf(p - .5) - 1.0
			elif a[0] == 2: w = signf(p - .5) * .8
			elif a[0] == 3: w = p * 2.0 - 1.0
			elif a[0] == 4: lp += (randf_range(-1, 1) - lp) * clampf(float(a[1]) * 6.0 / R, .02, 1.0); w = lp * 1.6
			M[o + i] += w * float(a[4]) * minf(1, i / 110.0) * pow(.02, f)
	for i in n: B.encode_s16(i * 2, int(clampf(M[i], -1, 1) * 32000))
	var s := AudioStreamWAV.new(); s.format = AudioStreamWAV.FORMAT_16_BITS; s.mix_rate = R; s.data = B; made[k] = s; return s
func ring(n: String) -> AudioStream: var s: AudioStream = load("res://art/snd/%s.ogg" % n).duplicate(); s.loop = true; return s
func tune(id: String) -> void:
	if id == now_: return
	now_ = id; if id: song.stream = ring("m_" + id); song.play()
	else: song.stop()
func around(p: String) -> void:
	if p == place: return
	place = p; if p: amb.stream = ring("l_%s0" % p); amb.play()
	else: amb.stop()
	levels(vol, mus)
## a signal the game describes itself: wave, from, to, seconds, loudness
func beep(w: int, a: float, b: float, d: float, v: float) -> void: var k := "b%d_%d_%d_%d" % [w, a / 10, b / 10, d * 50]; tones[k] = [[w, maxf(20, a), maxf(20, b), d, minf(1.0, .8), 0]]; play(k, v * 2.2, 1.0, 20)
