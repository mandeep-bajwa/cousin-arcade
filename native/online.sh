#!/bin/bash
# online.sh game players: a room on a local broker, everybody headless
cd /home/claude/godot; G=$1; N=${2:-2}; pgrep -f arcade/broker.mjs >/dev/null || (cd /home/claude/arcade; nohup node broker.mjs >/tmp/broker.log 2>&1 &); sleep 2; D=/tmp/on; mkdir -p $D
if [ -n "$HOSTDO" ]; then echo "$HOSTDO" > $D/h.json; else cat > $D/h.json <<'J'
[[1,"host","Ann"],[22,"opt",{"track":"space","laps":1,"bots":2}],[24,"chat","hello"],[26,"start2"],[75,"quit"]]
J
fi
R="timeout ${T:-110} bin/godot --headless --path $G -- --broker=wss://127.0.0.1:9443"; $R --save=$D/h.sav --do=$D/h.json > $D/h.log 2>&1 &
for i in $(seq 40); do C=$(grep -o '"code":"[A-Z]*"' $D/h.log | tail -1 | cut -d'"' -f4); [ -n "$C" ] && break; sleep .5; done; echo code $C
for p in $(seq 2 $N); do echo "[[1,\"join\",\"P$p\",\"$C\"]${JOINDO},[${E:-68},\"quit\"]]" > $D/$p.json; $R --save=$D/$p.sav --do=$D/$p.json > $D/$p.log 2>&1 & done; wait
