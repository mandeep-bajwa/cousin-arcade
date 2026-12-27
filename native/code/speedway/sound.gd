class_name Sound extends Node
## Recorded sounds near and far, engines of the closest cars, music and the noise of the place.
var list := {}; var V := {}; var ear := Transform3D(); var last := {}; var vol := .8; var mus := .5; var song: AudioStreamPlayer; var amb: AudioStreamPlayer; var eng := []; var pool := []; var made := {}; var tune_ := ""
func _ready() -> void:
	process_mode = PROCESS_MODE_ALWAYS; list = JSON.parse_string(FileAccess.get_file_as_string("res://art/snd/list.json")); song = AudioStreamPlayer.new(); amb = AudioStreamPlayer.new(); add_child(song); add_child(amb); for i in 26: var p := AudioStreamPlayer.new(); add_child(p); pool.append(p)
	for k: String in list: if not k.begins_with("l_"): V[k] = []; for i in int(list[k][0]): V[k].append(load("res://art/snd/%s%d.ogg" % [k, i]))
	for i in 4: eng.append([loop("engine.wav"), loop("skid0.ogg"), .6, -70.0, -70.0])
func loop(n: String) -> AudioStreamPlayer:
	var p := AudioStreamPlayer.new(); var s: AudioStream = load("res://art/snd/" + n).duplicate()
	if s is AudioStreamWAV: s.loop_mode = AudioStreamWAV.LOOP_FORWARD; s.loop_end = s.data.size() / 2
	else: s.loop = true
	p.stream = s; p.volume_db = -80; add_child(p); return p
func levels(v: float, m: float) -> void: vol = v; mus = m; song.volume_db = db(mus * .75); amb.volume_db = db(vol * .3)
static func db(v: float) -> float: return linear_to_db(v) if v > .001 else -80.0
func tune(id: String) -> void:
	if tune_ == id: return
	tune_ = id; var s: AudioStream = load("res://art/snd/m_%s.ogg" % id).duplicate(); s.loop = true; song.stream = s; song.play(); if id != "menu": var a: AudioStream = load("res://art/snd/l_%s0.ogg" % id).duplicate(); a.loop = true; amb.stream = a; amb.play()
	else: amb.stop()
	levels(vol, mus)
func play(k: String, x := INF, z := INF) -> void:
	if vol < .01: return
	var now := Time.get_ticks_msec(); if now - last.get(k, -999) < (45 if k == "mg" else 60): return
	last[k] = now; var v := 1.0; if x != INF: var d := Vector2(x - ear.origin.x, z - ear.origin.z).length(); v = pow(clampf(1.15 - d / 95.0, 0, 1), 1.6); if v < .02: return
	var q := "b_" + k.substr(6) if k.begins_with("beast:") else k; var s: AudioStream; var g := 1.0
	if V.has(q) and V[q].size(): s = V[q].pick_random(); g = float(list[q][1]) * .8 * (.5 if k == "click" else 1.0)
	else: s = synth(k); g = .5
	if s == null: return
	for p: AudioStreamPlayer in pool: if not p.playing: p.stream = s; p.volume_db = db(v * g * vol); p.pitch_scale = randf_range(.94, 1.06) if V.has(q) else 1.0; p.play(); return
## the short signals are made here: [wave, from, to, seconds, loudness, after]
const TONES := { curse = [[1, 900, 260, .45, .4, 0], [1, 1350, 390, .45, .2, 0]], pick = [[1, 520, 540, .09, .45, 0], [1, 780, 800, .14, .45, .07]], power = [[1, 523, 523, .16, .4, 0], [1, 659, 659, .16, .4, .06], [1, 784, 784, .16, .4, .12], [1, 1046, 1046, .16, .4, .18]], jump = [[0, 240, 560, .17, .4, 0]], slip = [[0, 1250, 240, .5, .4, 0]], fall = [[0, 900, 90, 1.1, .4, 0]], beep = [[2, 440, 440, .16, .2, 0]], go = [[2, 880, 880, .5, .22, 0], [2, 1320, 1320, .5, .1, 0]], lap = [[2, 660, 660, .13, .16, 0], [2, 880, 880, .13, .16, .09], [2, 1100, 1100, .13, .16, .18]], lose = [[1, 392, 392, .28, .4, 0], [1, 370, 370, .28, .4, .2], [1, 349, 349, .28, .4, .4], [1, 311, 311, .28, .4, .6]], chat = [[0, 880, 880, .07, .2, 0], [0, 1180, 1180, .09, .2, .06]], warn = [[2, 980, 980, .07, .16, 0]], sentry = [[2, 1500, 1500, .05, .16, 0], [2, 1500, 1500, .05, .16, .09], [2, 1500, 1500, .05, .16, .18]] }
func synth(k: String) -> AudioStream:
	k = k.trim_prefix("beast:")
	if made.has(k): return made[k]
	if not TONES.has(k): made[k] = null; return null
	var R := 22050; var n := 0; for a: Array in TONES[k]: n = maxi(n, int((a[3] + a[5] + .03) * R))
	var B := PackedByteArray(); B.resize(n * 2); var M := PackedFloat32Array(); M.resize(n)
	for a: Array in TONES[k]:
		var ph := 0.0; var o := int(a[5] * R); var L := int(a[3] * R)
		for i in L: var f := float(i) / L; ph += float(a[1]) * pow(float(a[2]) / a[1], f) / R; var p := fposmod(ph, 1.0); var w := sin(ph * TAU) if a[0] == 0 else 4.0 * absf(p - .5) - 1.0 if a[0] == 1 else signf(p - .5) * .8; M[o + i] += w * float(a[4]) * minf(1, i / 110.0) * pow(.02, f)
	for i in n: B.encode_s16(i * 2, int(clampf(M[i], -1, 1) * 32000))
	var s := AudioStreamWAV.new(); s.format = AudioStreamWAV.FORMAT_16_BITS; s.mix_rate = R; s.data = B; made[k] = s; return s
const BASE := { wasp = 1.25, trident = 1.1, dart = 1.3, rascal = 1.0, hopper = .9, bruiser = .72, mammoth = .55 }
## L: [distance, vehicle, speed, throttle, skid, air] of the nearest
func engines(L: Array, dt: float) -> void:
	for i in 4:
		var e: Array = eng[i]; var on := i < L.size() and vol > .01; var a := -70.0; var b := -70.0
		if on: var q: Array = L[i]; var v := pow(clampf(1.1 - q[0] / 70.0, 0, 1), 1.6) * vol; var f: float = q[2] / 42.0; var g := fmod(f * 4.0, 1.0) if f < .99 else .95; var want: float = (.55 + f * .75 + g * .55 + (.35 if q[5] else 0.0)) * BASE[q[1]]; e[2] = lerpf(e[2], want, 1.0 - exp(-9.0 * dt)); a = db(v * (.16 + .08 * q[3])) - (0.0 if i == 0 else 3.0); b = db(v * q[4] * .3)
		e[3] = lerpf(e[3], a, 1.0 - exp(-10.0 * dt)); e[4] = lerpf(e[4], b, 1.0 - exp(-(20.0 if b > e[4] else 7.0) * dt)); for k in 2: var p: AudioStreamPlayer = e[k]; p.volume_db = e[3 + k]; if e[3 + k] > -55.0 and not p.playing: p.play(randf()); elif e[3 + k] < -60.0 and p.playing: p.stop()
		e[0].pitch_scale = clampf(e[2], .25, 3.5)
