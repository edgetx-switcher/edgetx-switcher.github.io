#!/bin/sh
# Take a new version of the widget as reference: sh tools/sync_widget.sh SwPage_EdgeTX_vX.Y.Z.zip
# Replaces reference/swpage/ (SCRIPTS, WIDGETS), then regenerates src/etxdata.js (messages of the 14 languages,
# ink and bearing tables, pictograms) and src/sample.js (FR / EN examples). The editor code itself
# (src/core.js, src/radio.js) must then be brought in line by hand: see README_ATELIER.md.
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd)
ZIP=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
[ -f "$ZIP" ] || { echo "usage: sh tools/sync_widget.sh SwPage_EdgeTX_vX.Y.Z.zip"; exit 1; }
TMP=$(mktemp -d)
unzip -q "$ZIP" -d "$TMP"
[ -f "$TMP/SCRIPTS/SWPAGE/swlib.lua" ] || { echo "no SCRIPTS/SWPAGE/swlib.lua in $ZIP"; exit 1; }
cd "$ROOT"
OLD=$(sed -n 's/^M\.VERSION *= *"\(.*\)".*/\1/p' reference/swpage/SCRIPTS/SWPAGE/swlib.lua 2>/dev/null || true)
rm -rf reference/swpage && mkdir -p reference/swpage
cp -R "$TMP/SCRIPTS" "$TMP/WIDGETS" reference/swpage/
rm -rf "$TMP"
NEW=$(sed -n 's/^M\.VERSION *= *"\(.*\)".*/\1/p' reference/swpage/SCRIPTS/SWPAGE/swlib.lua)
python3 tools/data.py
python3 tools/make_samples.py
python3 tools/make_pkg.py
echo "Widget reference: ${OLD:-?} -> $NEW"
grep -q "FORMAT = '$NEW'" src/core.js || echo "To do: FORMAT in src/core.js and the header of src/radio.js still name another version than $NEW."
echo "Then: report the changes of swlib.lua / main.lua in src/radio.js (and src/core.js), and run sh run_tests.sh"
