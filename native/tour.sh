#!/bin/bash
# tour.sh game "beach:300,jungle:400" WxH [args]: pictures land in /tmp/t_*.png
/home/claude/godot/view.sh $1 "tour:$2" "" ${3:-1280x720} ${@:4}
