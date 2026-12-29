#!/bin/bash
# Sets up everything needed to change and test the Godot games on an empty Linux machine:  bash tools/workshop.sh
# Works in /home/claude/godot, with this repository at /home/claude/cousin-arcade, because the build scripts use those addresses.
# Leaves out the source art (700 MB). Fixes to rules, menus and code do not need it; new art or models do.
set -e; R=$(cd "$(dirname "$0")/.." && pwd); C=/home/claude/cousin-arcade; W=/home/claude/godot; mkdir -p /home/claude
[ "$R" = $C ] || [ -e $C ] || ln -s "$R" $C; [ "$(readlink -f $C)" = "$(readlink -f "$R")" ] || { echo "$C is another copy"; exit 1; }
cd $C; [ -d node_modules/fflate ] || npm install --ignore-scripts --no-audit --no-fund >/dev/null; [ -d games/sukhu-speedway/node_modules/esbuild ] || (cd games/sukhu-speedway && npm install --no-audit --no-fund >/dev/null)
mkdir -p $W/bin $W/lib games/cinderwake/art/mesh; [ -f games/cinderwake/art/mesh/rocks.json ] || cp native/kit/need/rocks.json games/cinderwake/art/mesh/
if [ ! -x $W/bin/godot ]; then curl -fsSL -o /tmp/godot.zip https://github.com/godotengine/godot/releases/download/4.8-stable/Godot_v4.8-stable_linux.x86_64.zip; (cd $W/bin; python3 -c "import zipfile; zipfile.ZipFile('/tmp/godot.zip').extractall('.')"; chmod +x Godot_v4.8*; ln -sf Godot_v4.8-stable_linux.x86_64 godot); fi
for d in code core games-js tools; do mkdir -p $W/$d; cp -r native/$d/. $W/$d/; done; cp native/*.sh $W/; cp native/kit/lib/* $W/lib/
V=$W/src/wr/addons/webrtc_native/lib; mkdir -p $V/libwebrtc_native.macos.template_release.universal.framework
cp native/kit/lib/webrtc.dylib $V/libwebrtc_native.macos.template_release.universal.framework/libwebrtc_native.dylib; cp native/kit/lib/webrtc.so $V/libwebrtc_native.linux.template_release.x86_64.so; cp native/kit/lib/webrtc.dll $V/libwebrtc_native.windows.template_release.x86_64.dll
for g in cross cinder rubber thaw speedway; do mkdir -p $W/$g/js $W/$g/lib; cp -r native/kit/$g/. $W/$g/; cp native/kit/lib/*.uid $W/$g/lib/; if [ -f $W/$g/mean.json ]; then mkdir -p $W/$g/art/tex; mv $W/$g/mean.json $W/$g/art/tex/; fi; done
bash "$W/tools/js.sh" all; for g in cross cinder rubber thaw speedway; do ( cd $W; ./sync.sh $g; bin/godot --headless --path $g --import ) >/dev/null 2>&1 || true; done; echo "workshop ready in $W"
