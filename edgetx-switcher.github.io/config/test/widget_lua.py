"""Cross-check with the real widget: runs swlib.lua (Lua, through lupa) on TinyWhoop, the 14 examples and
test/fixtures/*.txt, phases 1 to 3 (reading, linking, outputs; phase 4 needs a real radio), and compares
the verdict with the editor's JavaScript port (src/radio.js, run by node)."""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import ROOT, REF, FIXT
from lupa import LuaRuntime

def lua_verdict(text):
    lua = LuaRuntime(unpack_returned_tuples=True)
    files = {}
    def lopen(path, mode='r'):
        if path == '/SCRIPTS/SWPAGE/Test.txt': files['CFG'] = [text, 0]; return 'CFG'
        p = REF / path.lstrip('/')
        if not p.is_file(): return None
        files[str(p)] = [p.read_text(encoding='utf-8'), 0]; return str(p)
    def lread(h, n):
        t = files[h]; s = t[0][t[1]:t[1] + n]; t[1] += n; return s
    lua.globals().pyopen = lopen; lua.globals().pyread = lread
    lua.execute('''io = { open = function(p, m) return pyopen(p, m) end, read = function(f, n) return pyread(f, n) end, close = function() end }
                   model = { getInfo = function() return { name = "Test" } end }''')
    M = lua.execute((REF / 'SCRIPTS/SWPAGE/swlib.lua').read_text(encoding='utf-8'))
    st = M.begin()
    for _ in range(100000):
        if st.err: return st.err.split(' - ', 1)[-1]
        if st.phase in (0, 4): return None
        M.step(st, 1000, 100000)
    return 'TIMEOUT'

files = [REF / 'SCRIPTS/SWPAGE/TinyWhoop.txt'] + sorted((REF / 'SCRIPTS/SWPAGE/LANG').glob('*/MODEL_EXAMPLE.txt')) + sorted(FIXT.glob('*.txt'))
js = r'''
const fs = require('fs');
global.ETX_DATA = eval(fs.readFileSync('src/etxdata.js','utf8').replace('const ETX_DATA = ','(').replace(/;\s*$/,')'));
const R = require('./src/radio.js');
const out = {};
for (const f of JSON.parse(process.argv[1])){ const r = R.load(fs.readFileSync(f, 'utf8'), {gv:15}, '480x320'); out[f] = r.err ? r.err.msg : null; }
console.log(JSON.stringify(out));'''
port = json.loads(subprocess.check_output(['node', '-e', js, json.dumps([str(f) for f in files])], cwd=ROOT))
bad = 0
for f in files:
    lv = lua_verdict(f.read_text(encoding='utf-8'))
    jv = port[str(f)]
    name = os.path.relpath(f, REF) if str(f).startswith(str(REF)) else f.name
    # the port goes further (phase 4 and layout): it may refuse what phases 1-3 accept, never the reverse
    ok = (lv is None) or (jv is not None and lv.split(' : ', 1)[-1] in jv)
    if not ok: bad += 1
    print(('ok  ' if ok else 'BAD ') + name, '| widget:', lv or 'accepted', '| editor:', jv or 'accepted')
print('widget_lua', 'OK' if not bad else str(bad) + ' DIFFERENCE(S)')
sys.exit(1 if bad else 0)
