extends SceneTree
## grows palms, tree crowns and grass once and keeps them: godot --headless --path speedway -s res://src/gen.gd
func _init() -> void:
	DirAccess.make_dir_recursive_absolute("res://art/gen"); for n in ["island1", "island2", "island3", "jacaranda", "small", "firA", "firB", "firC"]: ResourceSaver.save(Look.grow_crown(n), "res://art/gen/%s.res" % n, ResourceSaver.FLAG_COMPRESS)
	for i in 4: ResourceSaver.save(Look.grow_palm(i + 3), "res://art/gen/palm%d.res" % i, ResourceSaver.FLAG_COMPRESS)
	for i in 3: ResourceSaver.save(Look.grow_tuft(i), "res://art/gen/tuft%d.res" % i, ResourceSaver.FLAG_COMPRESS)
	print("grown"); quit()
