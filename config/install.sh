#!/bin/sh
# Installs what the editor workshop needs (in place by default): sh install.sh [folder]
set -e
SRC=$(cd "$(dirname "$0")" && pwd)
DEST=${1:-$SRC}
mkdir -p "$DEST"
DEST=$(cd "$DEST" && pwd)
[ "$SRC" = "$DEST" ] || cp -R "$SRC"/. "$DEST"/
cd "$DEST"
chmod +x install.sh run_tests.sh tools/*.sh tools/app_template/*.command tools/app_template/*.sh tools/app_template/server.py
echo "Atelier EdgeTX Switcher Config $(cat VERSION) -> $DEST"

command -v node >/dev/null 2>&1 || { echo "node est necessaire (18 ou plus)"; exit 1; }
NODEV=$(node -p "process.versions.node.split('.')[0]")
[ "$NODEV" -ge 18 ] || { echo "node $NODEV : 18 ou plus est necessaire"; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "python3 est necessaire"; exit 1; }

pipi() { python3 -m pip install -q "$@" 2>/dev/null || python3 -m pip install -q --break-system-packages "$@" 2>/dev/null; }
for m in lupa:lupa PIL:pillow lz4:lz4 playwright:playwright; do
  mod=${m%%:*}; pkg=${m#*:}
  python3 -c "import $mod" 2>/dev/null || { echo "installation de $pkg..."; pipi "$pkg" || echo "  $pkg non installe : les essais qui en ont besoin seront ignores"; }
done
# a browser for the interface tests: Chrome of the machine, else the Chromium of Playwright
if ! command -v google-chrome >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1 && [ -z "$CHROME" ]; then
  python3 -m playwright install chromium >/dev/null 2>&1 || echo "  aucun navigateur : essais d'interface ignores"
fi
sh tools/make_app.sh >/dev/null
echo "Installation terminee. Essais : sh $DEST/run_tests.sh"
