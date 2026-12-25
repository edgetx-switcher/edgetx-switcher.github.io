# Build src/etxdata.js: firmware fonts, SwPage messages (14 languages), ink/bearing tables, pictogram shapes
import json, re, os
import os, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
REF = str(pathlib.Path(os.environ.get('SWPAGE_REF') or ROOT / 'reference' / 'swpage')) + '/'
os.chdir(ROOT)
PKG = REF
lib = open(PKG + 'SCRIPTS/SWPAGE/swlib.lua', encoding='utf-8').read()
wid = open(PKG + 'WIDGETS/SwPage/main.lua', encoding='utf-8').read()
def luastr(s): return s.encode('latin1', 'backslashreplace').decode('unicode_escape') if '\\' in s else s
def tables(src, name):
    blk = re.search(r'local ' + name + r' = \{(.*?)\n\}', src, re.S).group(1)
    return [[int(a), int(b), luastr(c), luastr(d)] for a, b, c, d in re.findall(r'\{ (\d+), (\d+), "(.*?)",\s*"(.*?)" \}', blk, re.S)]
ink = {k: tables(lib, 'INK_' + k) for k in ['XL', 'DBL', 'MID', 'BOLD', 'SML']}
bear = {k: tables(wid, 'BEAR_' + k) for k in ['H', 'D', 'L', 'B', 'S', 'X']}
blk = re.search(r'local PICDEF = \{(.*?)\n\}', wid, re.S).group(1)
pic = {}
for m in re.finditer(r'(\w+)\s*=\s*((?:"[^"]*"\s*(?:\.\.\s*)?)+),', blk):
    pic[m.group(1)] = ''.join(re.findall(r'"([^"]*)"', m.group(2)))
msgs = {}
for lang in sorted(os.listdir(PKG + 'SCRIPTS/SWPAGE/LANG')):
    t = {}
    for line in open(PKG + 'SCRIPTS/SWPAGE/LANG/' + lang + '/messages.txt', encoding='utf-8').read().split('\n'):
        line = line.rstrip('\r')
        m = re.match(r'^\s*([A-Z0-9_]+)\s*=\s?(.*)$', line)
        if m: t[m.group(1)] = m.group(2)
    msgs[lang] = t
fonts = json.load(open('tools/fonts.json'))
out = 'const ETX_DATA = ' + json.dumps({'fonts': fonts, 'ink': ink, 'bear': bear, 'pic': pic, 'msgs': msgs}, ensure_ascii=False, separators=(',', ':')) + ';\n'
out = out.replace('</', '<\\/')
open('src/etxdata.js', 'w', encoding='utf-8').write(out)
print(len(out), 'bytes; pics', len(pic), 'langs', len(msgs), 'keys EN', len(msgs['EN']))
