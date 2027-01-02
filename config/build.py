# Assemble dist/index.html (the whole editor in one file) from src/
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent
src = ROOT / 'src'
import base64, json, os, re
trial = os.environ.get('TRIAL') == '1'
def font_css():
    fd = src/'fonts'
    rng = json.loads((fd/'ranges.json').read_text())
    fams = {'atkinson-hyperlegible': 'Atkinson Hyperlegible', 'roboto': 'Roboto'}
    out = []
    for key, name in fams.items():
        for sub in ('latin', 'latin-ext'):
            for w in (400, 700):
                b = base64.b64encode((fd/f'{key}-{sub}-{w}-normal.woff2').read_bytes()).decode()
                out.append("@font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}" % (name, w, b, rng[f'{key}-{sub}']))
    return '\n'.join(out)
shell = (src/'shell.html').read_text(encoding='utf-8')
css = font_css() + '\n' + (src/'style.css').read_text(encoding='utf-8')
js = '\n'.join((src/f).read_text(encoding='utf-8') for f in ['core.js','sample.js','demo.js','etxdata.js','radio.js','tele.js','draw.js','i18n.js','pkg.js','model.js','etxschema.js','etxyaml.js','modelread.js','modelsim.js','modeledit.js','links.js','wires.js','tester.js','follow.js','beep.js','leddata.js','luamdl.js','luafn.js','led.js','ring.js','radioart.js','pdffont.js','pdf.js','wireprint.js','wireui.js','fcsheet.js','modelui.js','profiles.js','newmodel.js','appfs.js','voxtext.js','voxui.js','app.js'])
ver = (ROOT/'VERSION').read_text(encoding='utf-8').strip().lstrip('v')
# the languages of the interface other than French and English (src/lang/, one file each): every text of keys.json, with the same {marks} as in English
def packs():
    keys = json.loads((src/'lang'/'keys.json').read_text(encoding='utf-8')); order = [(g, k) for g in ('ui', 'ph', 'msg', 'col') for k in keys[g]]; out = {}; bad = []
    marks = lambda x: sorted(re.findall(r'\{\w+\}', x))
    for f in sorted((src/'lang').glob('??.json')):
        d = json.loads(f.read_text(encoding='utf-8')); vals = []
        for g, k in order:
            v = d.get(g, {}).get(k, ''); vals.append('' if v == keys[g][k] else v)   # the same as in English: not said twice
            if not v and trial: continue   # TRIAL=1: a page to try, never to publish: what is not translated yet is in English
            if not v and keys[g][k]: bad.append('%s: %s %s is missing' % (f.stem, g, k))
            elif marks(v) != marks(keys[g][k]) and not trial: bad.append('%s: %s %s has not the marks of the English text: %s' % (f.stem, g, k, v))
        out[f.stem] = json.dumps(vals, ensure_ascii=False, separators=(',', ':'))
    if bad: raise SystemExit('src/lang: %d text(s) to correct\n%s' % (len(bad), '\n'.join(bad[:30])))
    names = {g: [k if g != 'ph' else '\u0001'.join(reversed(k.split(' | ', 1))) for k in keys[g]] for g in keys}
    return 'const LANG_KEYS = ' + json.dumps(names, ensure_ascii=False, separators=(',', ':')) + ';\nconst LANG_PACKS = {' + ',\n'.join('%s:%s' % (l, json.dumps(v, ensure_ascii=False)) for l, v in out.items()) + '};\n'
js = "const APP_VERSION = '" + ver + "';\n" + packs() + js
js = js.replace('</script', '<\\/script')
out = shell.replace('/*CSS*/', css).replace('/*JS*/', js)
(ROOT/'dist').mkdir(exist_ok=True)
(ROOT/'dist'/'index.html').write_text(out, encoding='utf-8')
print('dist/index.html', len(out), 'bytes')
