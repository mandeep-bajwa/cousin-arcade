#!/bin/bash
# pictures without a graphics card: same project, art left uncompressed
cd /home/claude/godot; mkdir -p view; (cd speedway && tar cf - --exclude=.godot --exclude='*.import' .) | tar xf - -C view
if [ -n "$IMPORT" ] || [ ! -d view/.godot ]; then timeout 300 bin/godot --headless --path view --import >/dev/null 2>&1; sed -i 's/mipmaps\/generate=false/mipmaps\/generate=true/; s/detect_3d\/compress_to=1/detect_3d\/compress_to=0/' $(grep -rl 'importer="texture"' view/art --include=*.import); timeout 300 bin/godot --headless --path view --import >/dev/null 2>&1; fi
export VK_ICD_FILENAMES=$(ls /usr/share/vulkan/icd.d/lvp*.json|head -1)
timeout ${T:-280} xvfb-run -a -s "-screen 0 1920x1080x24" bin/godot --path view --windowed --resolution ${3:-1280x720} -- --shot=$1,$2 ${@:4} 2>&1 | grep -i "script error\|saved\|frame\|parse\|   at: .*gd" | tail -${L:-6}
