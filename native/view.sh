#!/bin/bash
# pictures without a graphics card: same project, art left uncompressed.  view.sh game out.png ticks WxH [game args]   IMPORT=1 after new art
cd /home/claude/godot; G=$1; shift; V=view-$G; mkdir -p $V; (cd $G && tar cf - --exclude=.godot --exclude='*.import' .) | tar xf - -C $V; sed -i "/window.size.mode=3/d" $V/project.godot
if [ -n "$IMPORT" ] || [ ! -d $V/.godot ]; then timeout 500 bin/godot --headless --path $V --import >/dev/null 2>&1; sed -i 's/mipmaps\/generate=false/mipmaps\/generate=true/; s/detect_3d\/compress_to=1/detect_3d\/compress_to=0/' $(grep -rl 'importer="texture"' $V/art --include=*.import); fi
timeout 500 bin/godot --headless --path $V --import >/dev/null 2>&1
export MESA_SHADER_CACHE_DIR=/tmp/mesa-$(grep -m1 flags /proc/cpuinfo | md5sum | cut -c1-8); mkdir -p $MESA_SHADER_CACHE_DIR; export VK_ICD_FILENAMES=$(ls /usr/share/vulkan/icd.d/lvp*.json|head -1)
timeout ${T:-1700} xvfb-run -a -s "-screen 0 3840x2160x24" bin/godot --path $V $MODE --windowed --resolution ${3:-1280x720} -- --shot=$1${2:+,$2} --size=${3:-1280x720} ${@:4} 2>&1 | grep -i "DBG\|script error\|saved\|tick\|frame\|parse\|js \|built\|shader\|   at: .*gd" | tail -${L:-12}
