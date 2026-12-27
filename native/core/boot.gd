extends Node
## Adds the art that the launcher keeps apart from the game, then starts it.
func _ready() -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--art="):
			for f in a.substr(6).split("|", false): if not ProjectSettings.load_resource_pack(f, false): push_error("art " + f)
	get_tree().change_scene_to_file.call_deferred("res://game.tscn")
