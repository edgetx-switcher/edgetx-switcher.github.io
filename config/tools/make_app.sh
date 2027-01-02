#!/bin/sh
# Build dist/index.html, then dist/app/EdgeTX Switcher Config/ and dist/EdgeTX-Switcher-Config-App.zip (editor + local launchers)
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT"
${TRIAL:+env TRIAL=1} python3 build.py
APP="dist/app/EdgeTX Switcher Config"
rm -rf dist/app dist/EdgeTX-Switcher-App.zip dist/EdgeTX-Switcher-Config-App.zip
mkdir -p "$APP"
cp tools/app_template/* "$APP/"
cp dist/index.html "$APP/index.html"
# voice/: the thread of the page « Announcements », ONNX Runtime Web and the free voices; read by the editor only when that page needs them
VOICE="src/voice/worker.js src/voice/free-*.wav third_party/onnxruntime-web/ort*"
mkdir -p "$APP/voice" && cp $VOICE "$APP/voice/"
chmod +x "$APP/Start EdgeTX Switcher Config (Mac).command" "$APP/start-linux.sh" "$APP/server.py"
# Windows PowerShell 5.1 reads a script without BOM as ANSI: server.ps1 must keep its UTF-8 BOM
head -c 3 "$APP/server.ps1" | od -An -tx1 | grep -q "ef bb bf" || { echo "server.ps1 has lost its UTF-8 BOM"; exit 1; }
(cd dist/app && python3 -c "
import zipfile, os, sys
z = zipfile.ZipFile('../EdgeTX-Switcher-Config-App.zip', 'w', zipfile.ZIP_DEFLATED)
for d, _, fs in os.walk('EdgeTX Switcher Config'):
    for f in sorted(fs):
        p = os.path.join(d, f); zi = zipfile.ZipInfo.from_file(p)
        if f.endswith(('.command', '.sh', '.py')): zi.external_attr = 0o100755 << 16
        z.writestr(zi, open(p, 'rb').read(), zipfile.ZIP_DEFLATED)
z.close()")
# dist/site/: the same tool as a web page to publish (official https page): index.html, manifest, service worker, icons
rm -rf dist/site && mkdir -p dist/site
mkdir -p dist/site/voice && cp $VOICE dist/site/voice/
cp dist/index.html tools/app_template/manifest.webmanifest tools/app_template/sw.js tools/app_template/icon-*.png dist/site/
# docs/: the manuals as pages, in every language (the links of the editor to its documentation lead there)
python3 tools/make_docs.py dist/site/docs
# version.json: read by the tool only when its user asks for an update ("Check for an update")
printf '{"editor":"%s"}\n' "$(cat VERSION | sed 's/^v//')" > dist/site/version.json
echo "dist/EdgeTX-Switcher-Config-App.zip ready ($(ls "$APP" | wc -l) files)"
