#!/bin/bash
# Plays every Godot game of the catalogue on this computer: rules without a picture, a picture, and a room with two players through the public connection service.
mkdir -p t; if [ "$RUNNER_OS" = Windows ]; then export MSYS2_ARG_CONV_EXCL='*'; W=win32; else W=darwin; fi
for id in $(node -p "JSON.parse(require('fs').readFileSync('catalog.json')).games.filter(g=>g.native&&g.native['$W']).map(g=>g.id).join(' ')"); do
  mkdir -p t/$id; node -e "const c=JSON.parse(require('fs').readFileSync('catalog.json')),g=c.games.find(g=>g.id==='$id');console.log([g.package.path,...g.packs.map(p=>c.packs[p]).filter(p=>!p.os||p.os==='$W').map(p=>p.path)].join('\n'))" | tr -d '\r' | while read f; do if [ $W = win32 ]; then 7z x -y -ot/$id "$f" > /dev/null; else unzip -qo "$f" -d t/$id; fi; done; cd t/$id
  if [ $W = win32 ]; then mv engine.exe game.exe; A=$(for f in *.zip; do cygpath -w "$PWD/$f"; done | paste -sd'|' -); D="--rendering-driver d3d12"; P="$(cygpath -w "$PWD")\\"; else if [ $(uname -m) = arm64 ]; then cp engine-arm64 game; else cp engine-x64 game; fi; chmod +x game; A=$(for f in *.zip; do echo "$PWD/$f"; done | paste -sd'|' -); D=""; P="$PWD/"; fi
  case $id in sukhu*) J='--js="quick",{"track":"jungle","laps":1},true'; N=600;; rubber*) J='--js="war",1'; N=300;; *) J='--js="demo"'; N=300;; esac
  until_() { for i in $(seq $3); do sleep 1; grep -q "$1" $2 2>/dev/null && return 0; kill -0 $K 2>/dev/null || { sleep 2; grep -q "$1" $2 2>/dev/null; return $?; }; done; return 1; }
  ./game --headless --log-file laps.log -- "--art=$A" --laps "$J" > /dev/null 2>&1 & K=$!; until_ "^finished" laps.log 200 || echo "$id rules" >> ../failed; kill $K 2>/dev/null; echo "== $id"; grep "^finished\|^tick\|SCRIPT ERROR\|JS ERROR" laps.log | head -8 | cut -c1-240
  ./game $D --windowed --resolution 960x540 --log-file shot.log -- "--art=$A" "--shot=${P}$RUNNER_OS-$id.png,$N" --size=960x540 --gfx=1 "$J" > /dev/null 2>&1 & K=$!; until_ "^saved" shot.log 420; sleep 3; kill $K 2>/dev/null; grep "^saved\|Using Device\|SHADER ERROR" shot.log | head -5 | cut -c1-240
  if ! ls $RUNNER_OS-*.png >/dev/null 2>&1; then ./game --rendering-method gl_compatibility --windowed --resolution 960x540 --log-file shot2.log -- "--art=$A" "--shot=${P}$RUNNER_OS-$id-gl.png,$N" --size=960x540 --gfx=1 "$J" > /dev/null 2>&1 & K=$!; until_ "^saved" shot2.log 420 || echo "$id picture" >> ../failed; sleep 3; kill $K 2>/dev/null; grep "^saved\|Using Device\|SHADER ERROR" shot2.log | head -5 | cut -c1-240; fi
  case $id in rubber*) S='"start","war"'; Q='"info"';; thaw*) S='"start","coop",0'; Q='"info"';; *) S=;; esac
  if [ -n "$S" ]; then
    echo "[[2,\"name\",\"Ann\"],[3,\"host\"],[8,\"code\"],[14,\"code\"],[20,\"code\"],[30,\"code\"],[40,\"code\"],[70,$S],[82,$Q],[90,\"quit\"]]" > h.json; ./game --headless --max-fps 60 --log-file h.log -- "--art=$A" --save=h.sav "--do=${P}h.json" > /dev/null 2>&1 & K=$!
    C=; for i in $(seq 60); do sleep 1; C=$(grep -o '^js "[A-Z]\{5\}"' h.log 2>/dev/null | tail -1 | cut -d'"' -f2); [ -n "$C" ] && break; done; echo "room $C"; [ -z "$C" ] && tail -20 h.log | cut -c1-240; echo "[[2,\"name\",\"Bob\"],[3,\"join\",\"$C\"],[20,\"players\"],[62,$Q],[70,$Q],[71,\"quit\"]]" > j.json; ./game --headless --max-fps 60 --log-file j.log -- "--art=$A" --save=j.sav "--do=${P}j.json" > /dev/null 2>&1; grep "^js" j.log | cut -c1-260; tail -3 j.log | cut -c1-200; grep -q '"Ann","Bob"' j.log || echo "$id online" >> ../failed; kill $K 2>/dev/null
  fi
  cp *.png .. 2>/dev/null; cd ../..
done; ls t; if [ -f t/failed ]; then cat t/failed; exit 1; fi
