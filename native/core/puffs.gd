class_name Puffs extends Node3D
## Smoke, sparks and dust. The game adds them with puff(layer, ...): layer 0 smoke, 1 fire and sparks, 2 is free for the game.
var L: Array[MultiMesh] = []; var host: Host
func start(h: Host, box := AABB(Vector3(-900, -300, -900), Vector3(1800, 700, 1800))) -> void:
	host = h
	for i in 2:
		var hot := i == 1; var q := QuadMesh.new(); q.size = Vector2(2, 2); var m := Look.cloud(hot, Mats.gl); q.material = m; var r := MultiMesh.new(); r.transform_format = MultiMesh.TRANSFORM_3D; r.use_colors = true; r.use_custom_data = true; r.mesh = q; r.instance_count = [1000, 1200][i]; var n := MultiMeshInstance3D.new(); n.multimesh = r; n.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF; n.custom_aabb = box; add_child(n); L.append(r)
func fill(dt: float) -> void:
	for i in 2: var b := host.vm.floats("@%d %.5f" % [i, dt]); var m := L[i]; var n := b.size() / 20; m.visible_instance_count = n; if n: b.resize(m.instance_count * 20); m.buffer = b
