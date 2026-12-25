# Diagnostic (not a test): compares the ink / bearing tables of swlib.lua and SwPage/main.lua with
# the glyphs of tools/fonts.json. Reference result for SwPage 0.9.1: 44 / 945 and 176 / 1134 differences.
import json, base64, re
import os, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
REF = str(pathlib.Path(os.environ.get('SWPAGE_REF') or ROOT / 'reference' / 'swpage')) + '/'
os.chdir(ROOT)
F = json.load(open('tools/fonts.json'))
lib = open(REF + 'SCRIPTS/SWPAGE/swlib.lua', encoding='utf-8').read()
wid = open(REF + 'WIDGETS/SwPage/main.lua', encoding='utf-8').read()
def tables(src, name):
    blk = re.search(r'local ' + name + r' = \{(.*?)\n\}', src, re.S).group(1)
    return [(int(a), int(b), c.encode('latin1').decode('unicode_escape'), d.encode('latin1').decode('unicode_escape')) for a, b, c, d in re.findall(r'\{ (\d+), (\d+), "(.*?)",\s*"(.*?)" \}', blk, re.S)]
def rows(g, lh, bl):
    adv, bw, bh, ox, oy, b64 = g
    if not bw or not bh: return None
    data = base64.b64decode(b64)
    px = lambda i: (data[i >> 1] >> (4 if i % 2 == 0 else 0)) & 15
    y0 = (lh - bl) - bh - oy
    inked = [r for r in range(bh) if any(px(r * bw + c) for c in range(bw))]
    cols = [c for c in range(bw) if any(px(r * bw + c) for r in range(bh))]
    return y0 + inked[0], y0 + inked[-1] + 1, ox + cols[0], (adv + 8 >> 4) - (ox + cols[-1] + 1)
names = {'INK_XL':'XL', 'INK_DBL':'DBL', 'INK_MID':'MID', 'INK_BOLD':'BOLD', 'INK_SML':'SML'}
dirs = ['std', 'sml', 'lrg']
bad = 0; tot = 0
for tn, fk in names.items():
    for di, (lh, sig, tops, bots) in enumerate(tables(lib, tn)):
        f = F[dirs[di] + '.' + fk]
        for c in range(33, 96):
            r = rows(f['g'][str(c)], f['lh'], f['bl'])
            if not r: continue
            tot += 1
            if (r[0], r[1]) != (ord(tops[c - 32]) - 48, ord(bots[c - 32]) - 48): bad += 1; print(tn, dirs[di], chr(c), r[:2], ord(tops[c-32])-48, ord(bots[c-32])-48) if bad < 8 else None
print('ink rows mismatches', bad, '/', tot)
bn = {'BEAR_H':'XL', 'BEAR_D':'DBL', 'BEAR_L':'MID', 'BEAR_B':'BOLD', 'BEAR_S':'STD', 'BEAR_X':'SML'}
bad = 0; tot = 0
for tn, fk in bn.items():
    for di, (lh, sig, ls, rs) in enumerate(tables(wid, tn)):
        f = F[dirs[di] + '.' + fk]
        for c in range(33, 96):
            r = rows(f['g'][str(c)], f['lh'], f['bl'])
            if not r: continue
            tot += 1
            if (r[2], r[3]) != (ord(ls[c - 32]) - 48, ord(rs[c - 32]) - 48): bad += 1; print(tn, dirs[di], chr(c), r[2:], ord(ls[c-32])-48, ord(rs[c-32])-48) if bad < 8 else None
print('bearing mismatches', bad, '/', tot)
