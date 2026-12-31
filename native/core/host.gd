class_name Host extends Node
## Runs a game's JavaScript and gives it what a browser would: time, saves, online rooms, sound and screens.
signal command(c: Array)
var vm: JSVM; var ui: UIKit; var saves := {}; var save_file := "user://save.json"; var dirty := 0.0; var t0 := Time.get_ticks_usec(); var ws := {}; var rtc := {}
var broker := "wss://0.peerjs.com"; var broken := false; var spent := 0.0; var js_name := ""
const ICE := [{ "urls": ["stun:stun.l.google.com:19302"] }, { "urls": ["turn:eu-0.turn.peerjs.com:3478", "turn:us-0.turn.peerjs.com:3478"], "username": "peerjs", "credential": "peerjsp" }]

func boot(files: Array, prefix := "") -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--broker="): broker = a.substr(9)
		if a.begins_with("--save="): save_file = a.substr(7)
		if a.begins_with("--name="): js_name = a.substr(7)
		if a.begins_with("--status="): status_file = a.substr(9)
	if FileAccess.file_exists(save_file): var j: Variant = JSON.parse_string(FileAccess.get_file_as_string(save_file)); if j is Dictionary: saves = j
	for a: String in OS.get_cmdline_user_args():
		if a.begins_with("--import=") and FileAccess.file_exists(a.substr(9)):
			var o: Variant = JSON.parse_string(FileAccess.get_file_as_string(a.substr(9)))
			if o is Dictionary:
				for k: String in o:
					if not saves.has(k) and not k.ends_with("room") and k != "cs-hosted": saves[k] = o[k]; dirty = .5
	vm = JSVM.new(); add_child(vm); check(vm.run(FileAccess.get_file_as_string("res://core/bridge.js"))); clock(); js("loadStore", [saves]); if prefix: check(vm.run(prefix))
	more(files)
## in tests time runs by the frame, not by the clock
var fake := 0.0
func now() -> float: return fake if fake > 0.0 else (Time.get_ticks_usec() - t0) / 1000.0
func more(files: Array) -> void:
	for f in files: check(vm.run(FileAccess.get_file_as_string(f)))
	take()
func check(s: String) -> String:
	if s.begins_with("!"): push_error("JS " + s.substr(1, 1500)); print("JS ERROR ", s.substr(1, 1500)); return ""
	return s
func js(f: String, a: Array = []) -> Variant:
	var s := check(vm.call_js(f, JSON.stringify(a))); return JSON.parse_string(s) if s else null
func clock() -> void: vm.call_js("advance", "[%f,%d]" % [now(), int(Time.get_unix_time_from_system() * 1000.0)])
func take() -> void:
	var s := vm.call_js("pull", "[]"); if s == "[]": return
	var q: Variant = JSON.parse_string(check(s)); if q is Array: for c: Array in q: act(c)
func act(c: Array) -> void:
	match c[0]:
		"log": print("js ", c[1])
		"err": print("JS ERROR ", c[1]); push_warning(c[1])
		"save":
			if c[2] == null: saves.erase(c[1])
			else: saves[c[1]] = c[2]
			dirty = .4
		"ui": ui.show_layer(c[1], c[2])
		"put": ui.put(c[1], c[2])
		"clip": DisplayServer.clipboard_set(c[1])
		"open": OS.shell_open(c[1])
		"quit": leave()
		"ws", "wst", "wsx", "rtc", "rtcx", "sdp", "ice", "dc", "dcb": net(c)
		_: command.emit(c)
## Out for good. A connection that is still closing must not keep the program alive: a small watchman ends it after two seconds.
func leave() -> void:
	status(true)
	flush(); for n: int in rtc.keys(): if not rtc[n].dead: rtc[n].p.close()
	for n: int in ws.keys(): ws[n].s.close()
	vm.floats("!")
	print("leaving"); get_tree().quit()
var online := false
func flush() -> void:
	dirty = 0.0; var f := FileAccess.open(save_file + ".new", FileAccess.WRITE); if f: f.store_string(JSON.stringify(saves)); f.close(); DirAccess.rename_absolute(ProjectSettings.globalize_path(save_file + ".new"), ProjectSettings.globalize_path(save_file))
func _notification(w: int) -> void:
	if w == NOTIFICATION_WM_CLOSE_REQUEST and dirty > 0.0: flush()
## The launcher shows friends which room you are in: the room code, how many are there, and whether a match is running.
var status_file := ""
var status_at := 0.0
var status_was := "-"
func status(gone := false) -> void:
	if status_file == "": return
	var o: Variant = null if gone else js("where9")
	var s := JSON.stringify(o) if o is Dictionary else "{}"
	if s == status_was: return
	status_was = s
	var f := FileAccess.open(status_file, FileAccess.WRITE)
	if f: f.store_string(s); f.close()
func step(dt: float) -> void:
	status_at -= dt
	if status_at < 0.0 and status_file != "": status_at = 1.5; status()
	clock(); poll(); take(); if dirty > 0.0: dirty -= dt; if dirty <= 0.0: flush()

# ----- online -----
func news(a: Array) -> void: check(vm.call_js("netev", JSON.stringify(a)))
func net(c: Array) -> void:
	var n := int(c[1])
	match c[0]:
		"ws":
			var s := WebSocketPeer.new(); s.inbound_buffer_size = 1 << 20; s.outbound_buffer_size = 1 << 20; var tls := TLSOptions.client_unsafe() if "localhost" in broker or "127.0.0.1" in broker else TLSOptions.client()
			ws[n] = { s = s, up = false, q = [] }; if s.connect_to_url(broker + str(c[2]), tls) != OK: ws[n].bad = true
		"wst": if ws.has(n): if ws[n].up: ws[n].s.send_text(c[2])
			else: ws[n].q.append(c[2])
		"wsx": if ws.has(n): ws[n].s.close(); ws.erase(n)
		"rtc":
			online = true
			var p := WebRTCPeerConnection.new(); p.initialize({ "iceServers": ICE }); var o := { p = p, ch = null, was = 0, dead = false, t = Time.get_ticks_msec(), full = 0, raw = c.size() > 5 and bool(int(c[5])) }; rtc[n] = o
			p.session_description_created.connect(func(type: String, sdp: String) -> void: p.set_local_description(type, sdp); news(["sdp", n, type, sdp]))
			p.ice_candidate_created.connect(func(m: String, i: int, name: String) -> void: news(["ice", n, m, i, name]))
			p.data_channel_received.connect(func(ch: WebRTCDataChannel) -> void: ch.write_mode = WebRTCDataChannel.WRITE_MODE_TEXT; o.ch = ch)
			if int(c[2]): o.ch = p.create_data_channel(c[3], { "ordered": true } if int(c[4]) else { "ordered": false, "maxRetransmits": 0 }); o.ch.write_mode = WebRTCDataChannel.WRITE_MODE_TEXT; p.create_offer()
		"sdp": if rtc.has(n): rtc[n].p.set_remote_description(c[2], c[3])
		"ice": if rtc.has(n): rtc[n].p.add_ice_candidate(c[2], int(c[3]), c[4])
		"dc": if rtc.has(n) and rtc[n].ch and rtc[n].ch.get_ready_state() == WebRTCDataChannel.STATE_OPEN: rtc[n].ch.put_packet(str(c[2]).to_utf8_buffer())
		"dcb": if rtc.has(n) and rtc[n].ch and rtc[n].ch.get_ready_state() == WebRTCDataChannel.STATE_OPEN: rtc[n].ch.write_mode = WebRTCDataChannel.WRITE_MODE_BINARY; rtc[n].ch.put_packet(Marshalls.base64_to_raw(c[2])); rtc[n].ch.write_mode = WebRTCDataChannel.WRITE_MODE_TEXT
		"rtcx": if rtc.has(n): rtc[n].dead = true; rtc[n].t = Time.get_ticks_msec()
func poll() -> void:
	for n: int in ws.keys():
		var o: Dictionary = ws[n]; var s: WebSocketPeer = o.s; s.poll(); var st := s.get_ready_state()
		if st == WebSocketPeer.STATE_OPEN:
			if not o.up: o.up = true; for m in o.q: s.send_text(m)
			while s.get_available_packet_count() and ws.has(n): news(["wsm", n, s.get_packet().get_string_from_utf8()])
		elif st == WebSocketPeer.STATE_CLOSED or o.has("bad"): ws.erase(n); news(["wsc", n])
	for n: int in rtc.keys():
		var o: Dictionary = rtc[n]; var p: WebRTCPeerConnection = o.p; p.poll()
		if o.dead: if Time.get_ticks_msec() - o.t > 400: p.close(); rtc.erase(n)
		if o.dead: continue
		var ch: WebRTCDataChannel = o.ch
		if ch:
			ch.poll(); var st := ch.get_ready_state()
			if st == WebRTCDataChannel.STATE_OPEN:
				if o.was == 0: o.was = 1; news(["open", n])
				while ch.get_available_packet_count() and not o.dead: var k := ch.get_packet(); news(["data", n, k.get_string_from_utf8()] if not o.raw or ch.was_string_packet() else ["datab", n, Marshalls.raw_to_base64(k)])
				var b := ch.get_buffered_amount(); if b or o.full: o.full = b; news(["buf", n, b])
				else: news(["buf", n, 0])
			elif o.was == 1 and st == WebRTCDataChannel.STATE_CLOSED: o.was = 2; news(["close", n]); continue
		var cs := p.get_connection_state(); if cs == WebRTCPeerConnection.STATE_FAILED or cs == WebRTCPeerConnection.STATE_CLOSED: if o.was != 2: o.was = 2; news(["close", n])
