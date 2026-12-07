#!/bin/sh
# Fabrique le paquet distribue : sh make_package.sh 0.7.1 [dossier]  ->  <dossier, /tmp par defaut>/EdgeTX-Switcher_v0.7.1.zip
# (version : la meme que M.VERSION de sd/SCRIPTS/SWPAGE/swlib.lua ; README racine : paquet/README.md ;
#  documentation de toutes les langues : docs/ -> DOCS/ ; images regenerees par test/docfigs.py docs)
set -e
V="$1"; [ -n "$V" ] || { echo "usage : sh make_package.sh <version>"; exit 1; }
OUT=$(mkdir -p "${2:-/tmp}" && cd "${2:-/tmp}" && pwd)
cd "$(dirname "$0")"
grep -q "M.VERSION   = \"$V\"" sd/SCRIPTS/SWPAGE/swlib.lua || { echo "M.VERSION de swlib.lua differente de $V"; exit 1; }
grep -q "^# EdgeTX Switcher $V\$" paquet/README.md || { echo "titre de paquet/README.md different de $V"; exit 1; }
T=$(mktemp -d)
cp -r sd/SCRIPTS sd/WIDGETS paquet/README.md "$T/"
[ ! -e "$OUT/EdgeTX-Switcher_v$V.zip" ] || { echo "$OUT/EdgeTX-Switcher_v$V.zip existe deja : rien n est ecrase"; exit 1; }
cp -r docs "$T/DOCS"
find "$T" -name __pycache__ -prune -exec rm -rf {} +
(cd "$T" && zip -qr "$OUT/EdgeTX-Switcher_v$V.zip" .)
rm -rf "$T"
echo "$OUT/EdgeTX-Switcher_v$V.zip"
