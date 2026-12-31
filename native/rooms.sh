# on.sh hostdir hostdo  then clientdir:clientdo ...
cd /home/claude/godot; pgrep -f arcade/broker.mjs >/dev/null || (cd /home/claude/arcade; nohup node broker.mjs >/tmp/broker.log 2>&1 &); sleep 2; D=/tmp/on; mkdir -p $D; rm -f $D/*; HD=$1; echo "$2" > $D/h.json; shift 2
run() { timeout 100 bin/godot --headless --path $1 -- --broker=wss://127.0.0.1:9443 --save=$D/$2.sav --do=$D/$2.json > $D/$2.log 2>&1; }
run $HD h & for i in $(seq 60); do C=$(grep -o '^js "[A-Z]\{4,5\}"' $D/h.log 2>/dev/null | tail -1 | cut -d'"' -f2); [ -n "$C" ] && break; sleep .5; done; echo code $C; n=1
while [ -n "$1" ]; do n=$((n+1)); echo "$2" | sed "s/CODE/$C/;s/NAME/P$n/" > $D/p$n.json; run $1 p$n & shift 2; sleep .4; done; wait; for f in $D/*.log; do echo "-- $(basename $f)"; grep "^js\|JS ERR\|    at .*game" $f | grep -v '^js null\|^js true' | cut -c1-330; done
