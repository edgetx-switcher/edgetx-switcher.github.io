# Embed the EdgeTX Switcher script (reference/swpage) in the editor, so it can install it on an SD card:
# src/pkg.js = {version, files:[paths], gz:base64(gzip(JSON {path:text or {b64:sound}}))}.
# Not embedded: the user's own files (TinyWhoop.txt and other model files) and annonc.lua (model-specific).
import base64, gzip, json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
REF = ROOT / 'reference' / 'swpage'
files = {}
for p in sorted(REF.rglob('*')):
    if not p.is_file(): continue
    rel = '/' + p.relative_to(REF).as_posix()
    if rel.endswith('/annonc.lua'): continue
    if re.match(r'^/SCRIPTS/SWPAGE/[^/]+\.txt$', rel): continue
    # a sound is kept as base64 (pkg.js holds one JSON of texts)
    files[rel] = {'b64': base64.b64encode(p.read_bytes()).decode()} if rel.endswith('.wav') else p.read_text(encoding='utf-8')
ver = re.search(r'M\.VERSION\s*=\s*"([^"]+)"', files['/SCRIPTS/SWPAGE/swlib.lua']).group(1)
gz = base64.b64encode(gzip.compress(json.dumps(files, ensure_ascii=False, separators=(',', ':')).encode('utf-8'), 9, mtime=0)).decode()
out = 'const SWPKG = ' + json.dumps({'version': ver, 'files': list(files), 'gz': gz}, separators=(',', ':')) + ';\n'
(ROOT / 'src' / 'pkg.js').write_text(out, encoding='utf-8')
print('src/pkg.js: EdgeTX Switcher', ver, len(files), 'files,', len(out), 'bytes')
