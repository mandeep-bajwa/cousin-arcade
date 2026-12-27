class_name Voices extends Jukebox
## Adds left, right and far away to the recordings, the engine you sit in, the wind, and the spoken reports.
const ALIAS := { bullet = ["mg", .55, 1.0], bullet_s = ["pulse", .55, 1.0], hero = ["mg", .65, .85], hero_s = ["pulse", .65, .85], flak = ["mg", .6, 1.1], snipe = ["cannon", .75, 1.15], snipe_s = ["cannon", .75, 1.25], shell = ["cannon", .8, 1.0], shell_s = ["laser", .65, 1.0], rocket = ["rocket", .6, 1.0], rocket_s = ["rocket", .6, 1.15], blast = ["boom", .9, 1.0], boom = ["boom", 1.25, .95], big = ["bigboom", 1.6, .8], tick = ["hit", .3, 1.0], build = ["build", .55, 1.0], load = ["reload", 1.2, 1.0] }
const SIG := ["click", "go", "no", "ready", "rank", "alert", "sel", "sel_s", "ack", "ack_s"]
var engine := AudioStreamPlayer.new(); var kind := ""; var tts := ""; var windy := AudioStreamPlayer.new()
func start(signals := {}) -> void:
	super(signals); add_child(engine); add_child(windy); windy.stream = ring("l_wind0"); for i in 5: for j in 2:
		var b := AudioServer.bus_count; AudioServer.add_bus(b); AudioServer.set_bus_name(b, "p%d%d" % [i, j]); AudioServer.set_bus_send(b, "Master"); var p := AudioEffectPanner.new(); p.pan = (i - 2) * .38; AudioServer.add_bus_effect(b, p); if j: var l := AudioEffectLowPassFilter.new(); l.cutoff_hz = 2600; AudioServer.add_bus_effect(b, l); var r := AudioEffectReverb.new(); r.wet = .16; r.dry = .9; r.room_size = .7; AudioServer.add_bus_effect(b, r)
	if DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH): var v := DisplayServer.tts_get_voices_for_language("en"); if v.size(): tts = v[0]
func say(k: String, v: float, pan: float, far: float) -> void:
	if vol < .01: return
	var rate := 1.0; if ALIAS.has(k): var a: Array = ALIAS[k]; k = a[0]; v *= a[1]; rate = a[2]
	var s: AudioStream; if V.has(k) and V[k].size(): s = V[k].pick_random()
	if s: for p: AudioStreamPlayer in pool: if not p.playing: p.stream = s; p.bus = "Master" if k in SIG else "p%d%d" % [clampi(roundi(pan * 2.5) + 2, 0, 4), 1 if far > .55 else 0]; p.volume_db = db(v * vol * float(list[k][1]) * (1.0 if k in SIG else gain)); p.pitch_scale = rate * (1.0 if k in SIG else randf_range(.94, 1.06)); p.play(); return
func hum(wind: float, k: String, pitch: float, v: float) -> void:
	if wind > 0: if not windy.playing: windy.play()
		windy.volume_db = db(wind * vol * 1.6)
	else: windy.stop()
	if k != kind: kind = k; if k: engine.stream = ring("l_%s0" % k); engine.play()
		else: engine.stop()
	if k: engine.pitch_scale = pitch; engine.volume_db = db(v * vol * .5)
func speak(t: String, v: float, pitch: float, now: int) -> void: if tts: DisplayServer.tts_speak(t, tts, int(clampf(v, 0, 1) * 100), pitch, 1.08, 0, now > 0)
