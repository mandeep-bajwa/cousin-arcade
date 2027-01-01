extends SceneTree
func _init() -> void:
	var D: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("/tmp/bk/man.json")); var O := "res://art/man/"
	for q: Array in [["pos", Image.FORMAT_RGBAH], ["nor", Image.FORMAT_RGBA8]]:
		var t := ImageTexture.create_from_image(Image.create_from_data(4096, int(D.h), false, q[1], FileAccess.get_file_as_bytes("/tmp/bk/%s.bin" % q[0]))); print(q[0], ResourceSaver.save(t, O + q[0] + ".res", ResourceSaver.FLAG_COMPRESS))
	made("/tmp/bk/man.json", O); made("/tmp/bk/hold.json", O + "hold_")
	quit()
func made(file: String, O: String) -> void:
	var D: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(file))
	for k: String in D.meshes:
		var m: Dictionary = D.meshes[k]; var n: int = m.id.size(); var A := []; A.resize(Mesh.ARRAY_MAX); var v := PackedVector3Array(); var no := PackedVector3Array(); var uv := PackedVector2Array(); var u2 := PackedVector2Array(); var c := PackedFloat32Array()
		for i in n: v.append(Vector3(m.v[i * 3], m.v[i * 3 + 1], m.v[i * 3 + 2])); no.append(Vector3(m.n[i * 3], m.n[i * 3 + 1], m.n[i * 3 + 2])); uv.append(Vector2(m.uv[i * 2], m.uv[i * 2 + 1])); u2.append(Vector2(m.id[i], 0)); c.append_array([m.col[i * 3], m.col[i * 3 + 1], m.col[i * 3 + 2], m.mt[i]])
		A[Mesh.ARRAY_VERTEX] = v; A[Mesh.ARRAY_NORMAL] = no; A[Mesh.ARRAY_TEX_UV] = uv; A[Mesh.ARRAY_TEX_UV2] = u2; A[Mesh.ARRAY_CUSTOM0] = c; A[Mesh.ARRAY_INDEX] = PackedInt32Array(m.ix); var s := ArrayMesh.new(); s.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A, [], {}, Mesh.ARRAY_CUSTOM_RGBA_FLOAT << Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT); ResourceSaver.save(s, O + k + ".res", ResourceSaver.FLAG_COMPRESS)
