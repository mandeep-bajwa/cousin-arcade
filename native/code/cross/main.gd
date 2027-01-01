extends Shell
var field := Field.new(); var d := Shapes.new(); var ice := Shapes.new(); var st := Shapes.new(); var gd := Shapes.new(); var puffs := Puffs.new(); var toys := Models.new(); var toys2 := Models.new(); var bang := Blasts.new(); var snd := Jukebox.new(); var sv := -1.0; var amount := -1.0; var old_ := ColorRect.new(); var box := SubViewport.new()
const F := { barlow500 = "res://art/font/barlow500.ttf", barlow700 = "res://art/font/barlow700.ttf", barlow800 = "res://art/font/barlow800.ttf", saira = "res://art/font/saira.ttf", vt323 = "res://art/font/vt323.ttf" }
func keyrows() -> Array: return [["ArrowLeft", "Aim left"], ["ArrowRight", "Aim right"], ["ArrowUp", "More power"], ["ArrowDown", "Less power"], ["KeyA", "Move left"], ["KeyD", "Move right"], ["Space", "Fire"], ["Equal", "Zoom in"], ["Minus", "Zoom out"]]
func padrows() -> Array: return [[0, "Fire, choose"], [1, "Replay, go back"], [3, "See the whole field"], [4, "Previous weapon"], [5, "Next weapon"], [6, "Move left"], [7, "Move right"], [9, "Menu"]]
func faces() -> Dictionary: return F
func facekey(f: String, b: int) -> String: return "vt323" if "VT323" in f else "saira" if "Saira" in f else "barlow700" if b else "barlow500"
func scene() -> void:
	scripts = ["res://core/drawset.js", "res://js/pre.js.txt"]; after_ = ["res://js/game.js.txt"]; var mk: FontFile = load("res://art/font/marks.ttf"); for k: String in F: (load(F[k]) as FontFile).fallbacks = [mk]
	ui.look.merge({ font = F.barlow700, head = F.saira, ink = Color("#1f2318"), dim = Color("#5a5f45"), main = Color("#b23a1a"), main_ink = Color.WHITE, card = Color("#ddd5b4"), btn = Color("#bdb68f"), on = Color("#363c29"), on_ink = Color("#ddd5b4"), size = 25 }, true)
	add_child(field); field.start(gfx, host); add_child(d); d.start(host, 0, true, { seg = 16, grain = ["concrete", "planks", "plate2"] }); add_child(ice); ice.start(host, 6, true, { ice = true }); ice.mute = [4, 5]; var tl: PackedStringArray = ["hul", "tur0", "tur1", "tur2", "tur3", "shi", "bar", "lnk", "whe", "cog"]; add_child(toys); toys.start(host, "res://art/toy/", tl, ["concrete", "planks", "plate2"], 11); toys2.start(host, "res://art/toy/", tl, ["concrete", "planks", "plate2"], 10); add_child(bang); bang.start("res://art/fx/blast.png"); add_child(st); st.start(host, 12, false, { grain = ["concrete", "planks", "plate2"] })
	for k in DirAccess.get_files_at("res://art/icon"): var n := k.trim_suffix(".import").trim_suffix(".remap"); if n.ends_with(".png"): page.pictures["pic/" + n.get_basename()] = load("res://art/icon/" + n)
	add_child(puffs); puffs.start(host, AABB(Vector3(-80, -30, -40), Vector3(160, 110, 80))); add_child(snd); snd.start({}); snd.song_gain = .42; cam.projection = Camera3D.PROJECTION_FRUSTUM; cam.near = 1.0; cam.far = 900; garage()
	var c := CanvasLayer.new(); c.layer = -1; add_child(c); old_.set_anchors_preset(Control.PRESET_FULL_RECT); old_.mouse_filter = Control.MOUSE_FILTER_IGNORE; old_.visible = false; var m := ShaderMaterial.new(); m.shader = Mats.shader("old9", "shader_type canvas_item; uniform sampler2D s : hint_screen_texture, filter_nearest; void fragment() { vec2 q = 1.0 / SCREEN_PIXEL_SIZE; float k = max(1.0, floor(q.y / 216.0)); vec2 g = floor(FRAGCOORD.xy / k); vec3 c = texture(s, (g + .5) * k / q).rgb; int x = int(g.x) & 3, y = int(g.y) & 3; int B[16] = {0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5}; COLOR = vec4(min(vec3(4.0), floor(c * 4.0 + (float(B[y * 4 + x]) + .5) / 16.0 * .9)) / 4.0, 1.0); }"); old_.material = m; c.add_child(old_)
## the tank in the garage has a small room of its own
func garage() -> void:
	box.size = Vector2i(1000, 540); box.own_world_3d = true; box.render_target_update_mode = SubViewport.UPDATE_DISABLED; box.msaa_3d = Viewport.MSAA_4X; add_child(box); var e := Environment.new(); e.background_mode = Environment.BG_COLOR; e.background_color = Color("#3c4636"); e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR; e.ambient_light_color = Color("#a8b0a0"); e.ambient_light_energy = .6; e.tonemap_mode = Environment.TONE_MAPPER_AGX; e.tonemap_exposure = 1.3; e.ssao_enabled = true; e.adjustment_enabled = true; e.adjustment_saturation = 1.2; var sk := Sky.new(); var pm := ProceduralSkyMaterial.new(); pm.sky_horizon_color = Color("#e8d8b0"); pm.sky_top_color = Color("#7f9aa0"); sk.sky_material = pm; e.sky = sk; e.reflected_light_source = Environment.REFLECTION_SOURCE_SKY; var w := WorldEnvironment.new(); w.environment = e; box.add_child(w)
	var c := Camera3D.new(); c.fov = 30; box.add_child(c); c.look_at_from_position(Vector3(0, 2.1, 6.4), Vector3(0, .95, 0)); c.current = true; for a: Array in [[Vector3(-3, 5, 4), Color("#ffe2b0"), 2.6], [Vector3(4, 3, -4), Color("#8fc0ff"), 1.6]]: var l := DirectionalLight3D.new(); l.light_color = a[1]; l.light_energy = a[2]; l.shadow_enabled = a[2] > 2; box.add_child(l); l.look_at_from_position(a[0], Vector3.ZERO)
	var q := MeshInstance3D.new(); var p := CylinderMesh.new(); p.top_radius = 2.7; p.bottom_radius = 2.8; p.height = .3; q.mesh = p; q.position.y = -.17; var k := StandardMaterial3D.new(); k.albedo_texture = Mats.tex("plate2_c"); k.metallic = .5; k.roughness = .5; k.uv1_triplanar = true; k.uv1_scale = Vector3.ONE * .5; q.material_override = k; box.add_child(q); var g := MeshInstance3D.new(); var pl := PlaneMesh.new(); pl.size = Vector2(60, 60); g.mesh = pl; g.position.y = -.32; var gk := StandardMaterial3D.new(); gk.albedo_texture = Mats.tex("concrete_c"); gk.uv1_triplanar = true; gk.uv1_scale = Vector3.ONE * .25; gk.albedo_color = Color(.7, .72, .6); g.material_override = gk; box.add_child(g); box.add_child(gd); box.add_child(toys2); gd.start(host, 18, true, { grain = ["concrete", "planks", "plate2"] }); page.pictures["pic/garage"] = box.get_texture()
func told(c: Array) -> void:
	match c[0]:
		"blast": var tn: Color = field.T.tint; bang.m.set_shader_parameter("lit", Vector3(tn.r * tn.r, tn.g * tn.g, tn.b * tn.b) * .8); bang.add(Vector3(c[1], c[2], c[3]), c[4], int(c[5]))
		"ground": field.ground(c[1], int(c[2]))
		"nobeams": field.nobeams()
		"beam": field.beam(c[1], c[2], c[3], int(c[4]), c[5])
		"snd": snd.play(c[1], c[2] * 1.5, c[3])
		"beep": snd.beep(int(c[1]), c[2], c[3], c[4], c[5])
		"tune": snd.tune(c[1])
		"around": snd.around(c[1])
func frame(f: Array, dt: float) -> void:
	if f.is_empty() or field.map == "": return
	if gfx.v.fx != amount: amount = gfx.v.fx; host.js("amount", [amount])
	d.fill(1); toys.fill(1); ice.fill(1); if f[5] != sv: sv = f[5]; st.fill(1)
	puffs.fill(dt); field.lights(host.vm.floats("lights9"), int(f[4])); field.tick(dt, f[7], f[8], f[10] > 0, f[3] * 2.233); old_.visible = f[6] > 0; box.render_target_update_mode = SubViewport.UPDATE_ALWAYS if f[9] > 0 and not testing() else SubViewport.UPDATE_ONCE if f[9] > 0 else SubViewport.UPDATE_DISABLED; if f[9] > 0: gd.fill(1); toys2.fill(1)
	# what stands at depth nothing falls on exactly the point the page has in mind
	var tall: float = f[2]; var stage: float = f[3]; var far := stage * 2.233; var eye := stage * .8; cam.position = Vector3(f[0], eye, far); cam.set_frustum(tall / far, Vector2(0, (f[1] - eye) / far), 1.0, 900.0)
