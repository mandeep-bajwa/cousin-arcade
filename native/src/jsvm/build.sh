#!/bin/bash
# builds the JavaScript extension for every system
cd "$(dirname "$0")"; Q=../quickjs; O=/home/claude/godot/lib; F="-O2 -shared -fPIC -DNDEBUG -D_GNU_SOURCE -DCONFIG_VERSION=\"x\" -fvisibility=hidden -I$Q -I. jsvm.c $Q/quickjs.c $Q/libregexp.c $Q/libunicode.c $Q/dtoa.c -w"
for t in ${1:-x86_64-linux-gnu.2.28:jsvm.so x86_64-windows-gnu:jsvm.dll x86_64-macos.11.0:jsvm-x86_64.dylib aarch64-macos.11.0:jsvm-aarch64.dylib}; do python3 -m ziglang cc -target ${t%%:*} $F -o $O/${t##*:} -lm -s || echo FAILED $t; done; ls -la $O
