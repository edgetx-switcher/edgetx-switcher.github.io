# Build src/demo.js: the EdgeTX model opened with the example by the address #demo. It is the one of the tests (a 75 mm drone, EdgeTX 2.12.5), without
# what belongs to the card it comes from (picture of the model, a private script).   python3 tools/make_demo.py
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
t = (ROOT/'test'/'fixtures'/'tinywhoop_20261213.yml').read_bytes().decode('latin1')
def one(rx, by):
    global t; t, n = re.subn(rx, by, t); assert n == 1, rx
one(r'(\n   name: )"TinyWhoop"', r'\1"Air75 V2"')
one(r'(\n   bitmap: )"[^"]*"', r'\1""')
one(r'\n   5: *\r?\n      swtch: "ON"\r?\n      func: PLAY_SCRIPT\r?\n      def: "annonc,1,On"\r?', '')
assert 'annonc' not in t and not re.search(r'egistrationI[dD]: "(?!0+")', t)
(ROOT/'src'/'demo.js').write_text('/* the model of the address #demo (tools/make_demo.py) */\nconst DEMO_MODEL = ' + json.dumps(t, ensure_ascii=True) + ';\n', encoding='utf-8')
print('src/demo.js', len(t))
