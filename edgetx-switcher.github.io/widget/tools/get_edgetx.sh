#!/bin/sh
# Downloads the few EdgeTX 2.12.5 source folders the test bench needs (fonts, translations)
# into widget/third_party/edgetx (about 30 MB, not stored in this repository).
# EdgeTX is GPL-2.0 software: https://github.com/EdgeTX/edgetx
set -e
W=$(cd "$(dirname "$0")/.." && pwd)
D="$W/third_party/edgetx"
if [ -d "$D/radio/src/fonts/Roboto" ]; then echo "EdgeTX sources already present: $D"; exit 0; fi
rm -rf "$D"; mkdir -p "$W/third_party"
git -c advice.detachedHead=false clone -q --depth 1 --branch v2.12.5 --filter=blob:none --sparse https://github.com/EdgeTX/edgetx.git "$D"
cd "$D"
git sparse-checkout set radio/src/fonts/Roboto radio/src/fonts/lvgl radio/src/translations/i18n
echo "EdgeTX 2.12.5 sources ready: $D"
