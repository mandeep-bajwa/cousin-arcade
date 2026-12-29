#!/bin/bash
# plays a game from the workshop with its published art.  try.sh <project> monkey [1-3] | rules | shot out.png frames 1366x768 [game arguments]
cd /home/claude/godot; g=$1; m=$2; shift 2; declare -A I=([cross]=cousin-crossfire [cinder]=cinderwake [rubber]=rubber-regime [thaw]=thawbreakers [speedway]=sukhu-speedway); id=${I[$g]}-next; A=/home/claude/arcade-art/$id
node -e "const c=JSON.parse(require('fs').readFileSync('/home/claude/cousin-arcade/catalog.json')),g=c.games.find(g=>g.id==='$id');console.log(g.packs.filter(p=>!p.startsWith('godot')).map(p=>c.packs[p].path).join('\n'))" | while read f; do d=$A/$(basename $f .zip); [ -d $d ] || { mkdir -p $d; python3 -c "import zipfile,sys; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])" /home/claude/cousin-arcade/$f $d; }; done
P=$(ls $A/*/*.zip | paste -sd'|' -)
case $m in
monkey) timeout ${T:-300} bin/godot --headless --path $g -- "--art=$P" --laps --slow=1 --ticks=15000 --save=/tmp/try-$g-$RANDOM.sav --do=/home/claude/godot/tools/mk${1:-1}.json 2>&1 | grep -v "^do \|^aim\|^js null\|^$" | sort | uniq -c | sort -rn | cut -c1-420 | head -14;;
rules) case $g in speedway) J='--js="quick",{"track":"jungle","laps":1},true';; rubber) J='--js="war",1';; cross) J='--js="solo",8,"crater",{},"eeeeeeee"';; cinder) J='--js="battle",{"pick":{"layout":2},"sky":{"tod":0,"wx":0}}';; *) J='--js="demo"';; esac; timeout ${T:-300} bin/godot --headless --path $g -- "--art=$P" --laps "$J" 2>&1 | grep "^finished\|^tick\|ERROR" | sort | uniq -c | head -12;;
shot) export VK_ICD_FILENAMES=$(ls /usr/share/vulkan/icd.d/lvp*.json | head -1); O=$1; N=$2; S=${3:-1366x768}; shift 3; timeout ${T:-400} xvfb-run -a -s "-screen 0 3840x2160x24" bin/godot --path $g --windowed --resolution $S -- "--art=$P" "--shot=$O,$N" --size=$S --gfx=0 "$@" 2>&1 | grep "saved\|ERROR\|^js" | sort | uniq -c | head -12;;
esac
