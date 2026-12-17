#!/usr/bin/env bash
# Full-page screenshot helper: src/shot.sh <page> <width> <height> <outfile>
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
"$CH" --headless=new --disable-gpu --hide-scrollbars --force-prefers-reduced-motion --no-first-run --user-data-dir="C:/Users/Ashutosh/AppData/Local/Temp/claude/s/088100649550/scratchpad/chrome-prof" --virtual-time-budget=6000 --window-size=$2,$3 --screenshot="$4" "http://localhost:8080/$1" 2>/dev/null
