#!/bin/bash
# builds the JavaScript extension for every system
cd "$(dirname "$0")"; Q=../quickjs; O=/home/claude/godot/lib; Z="python3 -m ziglang"
for t in ${1:-x86_64-linux-gnu.2.28:jsvm.so x86_64-windows-gnu:jsvm.dll x86_64-macos.11.0:jsvm-x86_64.dylib aarch64-macos.11.0:jsvm-aarch64.dylib}; do T=${t%%:*}; B=/tmp/jsvmo-$T; mkdir -p $B; F="-O2 -ffp-contract=off -fPIC -DNDEBUG -D_GNU_SOURCE -fvisibility=hidden -I$Q -I. -w"; ok=1
for c in $Q/quickjs.c $Q/libregexp.c $Q/libunicode.c $Q/dtoa.c; do o=$B/$(basename $c .c).o; [ -f $o ] || $Z cc -target $T $F -DCONFIG_VERSION=\"x\" -c $c -o $o || ok=0; done; $Z cc -target $T $F -c jsvm.c -o $B/jsvm.o && $Z c++ -target $T $F -std=c++17 -c canvas.cpp -o $B/canvas.o && $Z c++ -target $T -shared -s $B/*.o -o $O/${t##*:} || ok=0; [ $ok = 1 ] || echo FAILED $t; done; ls -la $O | awk '{print $5,$9}'
