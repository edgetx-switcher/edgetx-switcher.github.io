#!/bin/sh
# Runs every test of the editor workshop. Exit code 0 only if no suite fails.
ROOT=$(cd "$(dirname "$0")" && pwd)
cd "$ROOT" || exit 1
# same time zone as the GitHub machines: a test that depends on the local hour fails here first
export TZ=UTC
pass=0; fail=0; skip=0; failed=""
run() {
  name=$1; shift
  printf '%-15s ' "$name"
  if out=$("$@" 2>&1); then
    echo "OK      $(printf '%s\n' "$out" | grep -v '^\s*$' | tail -n 1)"; pass=$((pass + 1))
  else
    echo "ECHEC"; printf '%s\n' "$out" | tail -n 20 | sed 's/^/    /'; fail=$((fail + 1)); failed="$failed $name"
  fi
}
skipped() { printf '%-15s ignore  (%s)\n' "$1" "$2"; skip=$((skip + 1)); }

echo "Atelier EdgeTX Switcher Config $(cat VERSION) - widget de reference $(sed -n 's/^M\.VERSION *= *"\(.*\)".*/\1/p' reference/swpage/SCRIPTS/SWPAGE/swlib.lua)"
run build sh tools/make_app.sh
run names node test/names.js
run unit node test/test.js
run roundtrip node test/roundtrip.js
run fuzz node test/fuzz.js
run loader node test/loader.js
run regroup node test/regroup.js
run global node test/global_removed.js
run model node test/model.js
run modelread node test/modelread.js
run modelsim node test/modelsim.js
run modeledit node test/modeledit.js
run settings node test/settings.js
run channels node test/channels.js
run wires node test/wires.js
run retouch node test/retouch.js
run radioart node test/radioart.js
run tester node test/tester.js
run led node test/led.js
run beep node test/beep.js
run follow node test/follow.js
run tele node test/tele.js
run profiles node test/profiles.js
if python3 -c "import lupa" 2>/dev/null; then run widget_lua python3 test/widget_lua.py
else skipped widget_lua "module lupa absent : sh install.sh"; fi
if python3 - <<'PY' 2>/dev/null
import sys; sys.path.insert(0, 'test')
from paths import launch_args
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch(**launch_args()).close()
PY
then
  run ui python3 test/ui.py
  run ui2 python3 test/ui2.py
  run ui3 python3 test/ui3.py
  run ui4 python3 test/ui4.py
  run ui5 python3 test/ui5.py
  run ui6 python3 test/ui6.py
  run ui7 python3 test/ui7.py
  run ui8 python3 test/ui8.py
  run ui9 python3 test/ui9.py
  run ui10 python3 test/ui10.py
  run ui11 python3 test/ui11.py
  run ui12 python3 test/ui12.py
  run ui13 python3 test/ui13.py
  run ui14 python3 test/ui14.py
  run ui15 python3 test/ui15.py
  run ui16 python3 test/ui16.py
  run ui17 python3 test/ui17.py
  run ui18 python3 test/ui18.py
  run ui19 python3 test/ui19.py
  run ui20 python3 test/ui20.py
  run ui21 python3 test/ui21.py
  run ui22 python3 test/ui22.py
  run ui23 python3 test/ui23.py
  run ui24 python3 test/ui24.py
  run ui25 python3 test/ui25.py
  run ui26 python3 test/ui26.py
  run ui27 python3 test/ui27.py
  run ui28 python3 test/ui28.py
  run ui29 python3 test/ui29.py
  run ui30 python3 test/ui30.py
  run ui31 python3 test/ui31.py
  run ui32 python3 test/ui32.py
  run ui33 python3 test/ui33.py
  run ui34 python3 test/ui34.py
  run ui35 python3 test/ui35.py
  run ui36 python3 test/ui36.py
  run ui37 python3 test/ui37.py
  run ui38 python3 test/ui38.py
  run ui39 python3 test/ui39.py
  run ui40 python3 test/ui40.py
  run ui41 python3 test/ui41.py
  run ui42 python3 test/ui42.py
  run ui43 python3 test/ui43.py
  run render python3 test/render.py
  run uiinstall python3 test/uiinstall.py
  run app_pwa python3 test/app_pwa.py
  run app_clean python3 test/app_clean.py
else
  for s in ui ui2 ui3 ui4 ui5 ui6 ui7 ui8 ui9 ui10 ui11 ui12 ui13 ui14 ui15 ui16 ui17 ui18 ui19 ui20 ui21 ui22 ui23 ui24 ui25 ui26 ui27 ui28 ui29 ui30 ui31 ui32 ui33 ui34 ui35 ui36 ui37 ui38 ui39 ui40 ui41 ui42 ui43 render uiinstall app_pwa app_clean; do skipped $s "Playwright ou navigateur absent : sh install.sh"; done
fi
echo "-----"
echo "$pass suite(s) OK, $fail echec(s), $skip ignoree(s)${failed:+ - echecs :$failed}"
echo "Resultats : dist/index.html, dist/EdgeTX-Switcher-Config-App.zip ; copies d'ecran des essais : shots/"
# on GitHub (CI set), a skipped suite counts as a failure: nothing may pass untested
if [ -n "$CI" ] && [ "$skip" -gt 0 ]; then echo "CI: $skip suite(s) skipped = failure"; exit 1; fi
[ "$fail" -eq 0 ]
