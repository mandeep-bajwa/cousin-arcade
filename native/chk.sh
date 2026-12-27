#!/bin/bash
# every script must compile
cd /home/claude/godot; timeout 200 bin/godot --headless --path $1 --import 2>&1 | grep -A2 "SCRIPT ERROR\|Parse" | head -${2:-40}
