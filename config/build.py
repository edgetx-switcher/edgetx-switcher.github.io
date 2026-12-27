# Assemble dist/index.html (the whole editor in one file) from src/
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent
src = ROOT / 'src'
import base64, json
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
js = '\n'.join((src/f).read_text(encoding='utf-8') for f in ['core.js','sample.js','etxdata.js','radio.js','tele.js','draw.js','i18n.js','pkg.js','model.js','etxschema.js','etxyaml.js','modelread.js','modelsim.js','modeledit.js','links.js','wires.js','tester.js','follow.js','beep.js','leddata.js','luamdl.js','luafn.js','led.js','ring.js','radioart.js','pdffont.js','pdf.js','wireprint.js','wireui.js','modelui.js','profiles.js','app.js'])
ver = (ROOT/'VERSION').read_text(encoding='utf-8').strip().lstrip('v')
js = "const APP_VERSION = '" + ver + "';\n" + js
js = js.replace('</script', '<\\/script')
out = shell.replace('/*CSS*/', css).replace('/*JS*/', js)
(ROOT/'dist').mkdir(exist_ok=True)
(ROOT/'dist'/'index.html').write_text(out, encoding='utf-8')
print('dist/index.html', len(out), 'bytes')
