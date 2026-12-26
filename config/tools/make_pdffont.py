# Write src/pdffont.js: the two weights of Atkinson Hyperlegible that the PDF of the sheets carries (Latin and Latin extended).
# A PDF takes a TrueType file compressed with zlib as it is, so the browser has nothing to unpack: the data are copied into the file.
import base64, json, pathlib, sys, tempfile, zlib, os
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
from fontTools import subset
ROOT = pathlib.Path(__file__).resolve().parent.parent; FD = ROOT / 'src' / 'fonts'
def one(w):
    tmp = tempfile.mkdtemp(); parts = []
    seen = set()
    for sub in ('latin', 'latin-ext'):
        f = TTFont(FD / f'atkinson-hyperlegible-{sub}-{w}-normal.woff2'); f.flavor = None
        keep = [c for c in f.getBestCmap() if c not in seen and c >= 32]; seen.update(keep)
        o = subset.Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True; o.drop_tables += ['GSUB', 'GPOS', 'GDEF', 'DSIG', 'gasp', 'STAT']; o.name_IDs = [1, 2, 13, 14]
        s = subset.Subsetter(o); s.populate(unicodes=keep); s.subset(f); p = os.path.join(tmp, sub + '.ttf'); f.save(p); parts.append(p)
    f = Merger().merge(parts); f['post'].formatType = 3.0
    order = f.getGlyphOrder(); gid = {n: i for i, n in enumerate(order)}; cm = f.getBestCmap(); wd = [f['hmtx'][n][0] for n in order]
    for t in ('GSUB', 'GPOS', 'GDEF'):
        if t in f: del f[t]
    p = os.path.join(tmp, 'o.ttf'); f.recalcTimestamp = False; f.save(p); raw = open(p, 'rb').read(); os2 = f['OS/2']; h = f['head']
    # code points and glyphs as runs: [first code point, first glyph, how many]
    runs = []
    for c in sorted(cm):
        g = gid[cm[c]]
        if runs and runs[-1][0] + runs[-1][2] == c and runs[-1][1] + runs[-1][2] == g: runs[-1][2] += 1
        else: runs.append([c, g, 1])
    em = h.unitsPerEm; k = 1000 / em
    return {'len': len(raw), 'map': [x for r in runs for x in r], 'w': [round(x * k) for x in wd], 'asc': round(f['hhea'].ascent * k), 'desc': round(f['hhea'].descent * k), 'cap': round(getattr(os2, 'sCapHeight', 700) * k), 'box': [round(v * k) for v in (h.xMin, h.yMin, h.xMax, h.yMax)], 'z': base64.b64encode(zlib.compress(raw, 9)).decode()}
out = '/* ===== PDFFONT: written by tools/make_pdffont.py from src/fonts (Atkinson Hyperlegible, see LICENSE-atkinson-hyperlegible.txt). Do not edit. ===== */\nconst PDFFONT = ' + json.dumps({'400': one(400), '700': one(700)}, separators=(',', ':')) + ";\nif (typeof module !== 'undefined') module.exports = PDFFONT;\n"
(ROOT / 'src' / 'pdffont.js').write_text(out, encoding='utf-8'); print('src/pdffont.js', len(out), 'bytes')
