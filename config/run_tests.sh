#!/bin/sh
# Runs every test of the editor workshop. Exit code 0 only if no suite fails.
# run_tests.sh 3/10 runs the third share of ten (GitHub runs the shares side by side); run_tests.sh alone runs them all.
ROOT=$(cd "$(dirname "$0")" && pwd)
cd "$ROOT" || exit 1
PART=${1:-}
# same time zone as the GitHub machines: a test that depends on the local hour fails here first
export TZ=UTC
pass=0; fail=0; skip=0; failed=""
run() {
  name=$1; shift
  printf '%-15s ' "$name"; t0=$(date +%s)
  if out=$("$@" 2>&1 < /dev/null); then
    echo "OK $(printf '%4ds' $(($(date +%s) - t0)))  $(printf '%s\n' "$out" | grep -v '^\s*$' | tail -n 1)"; pass=$((pass + 1))
  else
    echo "ECHEC $(($(date +%s) - t0))s"; printf '%s\n' "$out" | tail -n 20 | sed 's/^/    /'; fail=$((fail + 1)); failed="$failed $name"
  fi
}
skipped() { printf '%-15s ignore  (%s)\n' "$1" "$2"; skip=$((skip + 1)); }

[ -z "$PART" ] || echo "Part $PART"
echo "Atelier EdgeTX Switcher Config $(cat VERSION) - widget de reference $(sed -n 's/^M\.VERSION *= *"\(.*\)".*/\1/p' reference/swpage/SCRIPTS/SWPAGE/swlib.lua)"
run build sh tools/make_app.sh
# what this machine can run
if python3 -c "import lupa" 2>/dev/null; then LUPA=1; else LUPA=; fi
if python3 - <<'PY' 2>/dev/null
import sys; sys.path.insert(0, 'test')
from paths import launch_args
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch(**launch_args()).close()
PY
then WEB=1; else WEB=; fi
# the suites of test/suites.txt, all of them or one share (see tools/suites.py)
LIST=$(mktemp) || exit 1
python3 tools/suites.py $PART > "$LIST" || { rm -f "$LIST"; exit 1; }
while IFS="$(printf '\t')" read -r name cmd; do
  case $cmd in
    *test/widget_lua.py) [ -n "$LUPA" ] || { skipped "$name" "module lupa absent : sh install.sh"; continue; } ;;
    python3*) [ -n "$WEB" ] || { skipped "$name" "Playwright ou navigateur absent : sh install.sh"; continue; } ;;
  esac
  run "$name" $cmd
done < "$LIST"
rm -f "$LIST"
echo "-----"
echo "$pass suite(s) OK, $fail echec(s), $skip ignoree(s)${failed:+ - echecs :$failed}"
echo "Resultats : dist/index.html, dist/EdgeTX-Switcher-Config-App.zip ; copies d'ecran des essais : shots/"
# on GitHub (CI set), a skipped suite counts as a failure: nothing may pass untested
if [ -n "$CI" ] && [ "$skip" -gt 0 ]; then echo "CI: $skip suite(s) skipped = failure"; exit 1; fi
[ "$fail" -eq 0 ]
