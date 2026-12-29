#!/bin/bash
# rebuilds the games' JavaScript after a change in games-js/ :  js.sh cross|cinder|rubber|thaw|speedway|all
cd /home/claude/godot; for g in ${1/all/cross cinder rubber thaw speedway}; do if [ $g = speedway ]; then node games-js/build.mjs speedway; else python3 games-js/$g/build.py; fi || exit 1; done
