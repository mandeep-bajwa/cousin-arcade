#!/bin/bash
# puts the shared parts into a game's project: sync.sh speedway
cd /home/claude/godot; P=$1; mkdir -p $P/core $P/lib; cp core/*.js $P/core/; mkdir -p $P/src; rm -f $P/core/*.uid; for f in core/*.gd; do python3 tools/gd.py $f $P/$f || exit 1; done; for f in code/$P/*.gd; do python3 tools/gd.py $f $P/src/$(basename $f) || exit 1; done; cp lib/jsvm.so lib/jsvm.dll lib/jsvm-x86_64.dylib lib/jsvm-aarch64.dylib $P/lib/; cp src/wr/addons/webrtc_native/lib/libwebrtc_native.macos.template_release.universal.framework/*.dylib $P/lib/webrtc.dylib; cp src/wr/addons/webrtc_native/lib/libwebrtc_native.linux.template_release.x86_64.so $P/lib/webrtc.so; cp src/wr/addons/webrtc_native/lib/libwebrtc_native.windows.template_release.x86_64.dll $P/lib/webrtc.dll
cat > $P/lib/jsvm.gdextension <<'X'
[configuration]
entry_symbol = "jsvm_init"
compatibility_minimum = "4.4"
[libraries]
linux.x86_64 = "jsvm.so"
windows.x86_64 = "jsvm.dll"
macos.x86_64 = "jsvm-x86_64.dylib"
macos.arm64 = "jsvm-aarch64.dylib"
X
cat > $P/lib/webrtc.gdextension <<'X'
[configuration]
entry_symbol = "webrtc_extension_init"
compatibility_minimum = "4.3"
[libraries]
linux.x86_64 = "webrtc.so"
windows.x86_64 = "webrtc.dll"
macos = "webrtc.dylib"
X
[ -d code/$P/shd ] && mkdir -p $P/shd && cp code/$P/shd/* $P/shd/
exit 0
