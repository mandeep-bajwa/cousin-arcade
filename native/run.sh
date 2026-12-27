#!/bin/bash
# one still from the game: run.sh out.png ticks [WxH] [more args]
cd /home/claude/godot/speedway; export VK_ICD_FILENAMES=$(ls /usr/share/vulkan/icd.d/lvp*.json|head -1); S=${3:-1280x720}
timeout ${T:-280} xvfb-run -a -s "-screen 0 1920x1080x24" ../bin/godot --path . --rendering-method forward_plus --windowed --resolution $S -- --shot=$1,$2 ${@:4} 2>&1 | grep -v "^$\|XDG\|ALSA\|audio\|Audio" | grep -i "error\|warn\|built\|saved\|frame\|   at:\|Vulkan"  | head -${L:-24}
