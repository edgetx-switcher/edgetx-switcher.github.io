#!/bin/sh
# Runs the 13 suites in parallel; result of each suite in $TMPDIR/res_<suite>.txt. Exit code 0 only if all pass.
cd "$(dirname "$0")/test" || exit 1
R=${TMPDIR:-/tmp}
[ -d ../third_party/edgetx/radio/src/fonts/Roboto ] || [ -n "$EDGETX_SRC" ] || { echo "EdgeTX sources missing: sh tools/get_edgetx.sh"; exit 1; }
S="test_swpage test_robust test_radios test_layout080 test_footer test_lock test_i18n test_touch test_six test_link test_popup test_fault test_tele"
for t in $S; do
  (timeout 1800 python3 $t.py > "$R/res_$t.txt" 2>&1; echo "EXIT $?" >> "$R/res_$t.txt") &
done
wait
fail=0
for t in $S; do
  echo "== $t : $(tail -2 "$R/res_$t.txt" | tr '\n' ' ')"
  tail -1 "$R/res_$t.txt" | grep -q "^EXIT 0$" || { fail=$((fail + 1)); tail -25 "$R/res_$t.txt" | sed 's/^/    /'; }
done
echo "-----"
[ "$fail" -eq 0 ] && echo "13 suites OK" || { echo "$fail suite(s) failed"; exit 1; }
