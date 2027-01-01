extends SceneTree
## models.json to meshes, with coarser versions for far away
func _init() -> void:
	var D: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("/tmp/vx/models.json")); DirAccess.make_dir_recursive_absolute("res://art/veh")
	for k: String in D:
		var m: Dictionary = D[k]; var n: int = m.ao.size(); var A := []; A.resize(Mesh.ARRAY_MAX); var v := PackedVector3Array(); var no := PackedVector3Array(); var c := PackedColorArray(); var u := PackedVector2Array(); var q := PackedByteArray(); var u2 := PackedVector2Array()
		for i in n: v.append(Vector3(m.v[i * 3], m.v[i * 3 + 1], m.v[i * 3 + 2])); no.append(Vector3(m.n[i * 3], m.n[i * 3 + 1], m.n[i * 3 + 2])); c.append(Color(sqrt(m.c[i * 4]), sqrt(m.c[i * 4 + 1]), sqrt(m.c[i * 4 + 2]), m.c[i * 4 + 3])); u.append(Vector2(m.ao[i], 0)); q.append_array([int(m.q[i * 4] * 255), int(m.q[i * 4 + 1] * 255), int(m.q[i * 4 + 2] * 63), int(m.q[i * 4 + 3] * 40)])
		A[Mesh.ARRAY_VERTEX] = v; A[Mesh.ARRAY_NORMAL] = no; var c2 := PackedByteArray(); for k2 in c: c2.append_array([int(k2.r * 255 + .5), int(k2.g * 255 + .5), int(k2.b * 255 + .5), int(k2.a * 255)])
		A[Mesh.ARRAY_CUSTOM1] = c2; A[Mesh.ARRAY_TEX_UV] = u
		for i in m.go.size() / 2: u2.append(Vector2(m.go[i * 2], m.go[i * 2 + 1]))
		if u2.size(): A[Mesh.ARRAY_TEX_UV2] = u2
		A[Mesh.ARRAY_CUSTOM0] = q; A[Mesh.ARRAY_INDEX] = PackedInt32Array(m.ix); var f := (Mesh.ARRAY_CUSTOM_RGBA8_UNORM << Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT) | (Mesh.ARRAY_CUSTOM_RGBA8_UNORM << Mesh.ARRAY_FORMAT_CUSTOM1_SHIFT)
		var s := ImporterMesh.new(); s.add_surface(Mesh.PRIMITIVE_TRIANGLES, A, [], {}, null, "", f); s.generate_lods(25, 60, []); var r := s.get_mesh(); print(k, " ", n, " ", s.get_surface_lod_count(0), " ", ResourceSaver.save(r, "res://art/veh/" + k + ".res", ResourceSaver.FLAG_COMPRESS))
	quit()
