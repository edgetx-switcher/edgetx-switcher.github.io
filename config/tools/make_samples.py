# Build src/sample.js: the FR and EN example files of the widget (LANG/<code>/MODEL_EXAMPLE.txt), used by "Nouveau"
import json, os, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
REF = pathlib.Path(os.environ.get('SWPAGE_REF') or ROOT / 'reference' / 'swpage')
L = REF / 'SCRIPTS' / 'SWPAGE' / 'LANG'
ver = re.search(r'M\.VERSION\s*=\s*"([^"]+)"', (REF / 'SCRIPTS/SWPAGE/swlib.lua').read_text(encoding='utf-8')).group(1)
s = {'fr': (L/'FR'/'MODEL_EXAMPLE.txt').read_text(encoding='utf-8'), 'en': (L/'EN'/'MODEL_EXAMPLE.txt').read_text(encoding='utf-8')}
out = '/* Example files shipped with SwPage ' + ver + ' (LANG/FR and LANG/EN/MODEL_EXAMPLE.txt) */\nconst SAMPLES = ' + json.dumps(s, ensure_ascii=False) + ';\n'
(ROOT/'src'/'sample.js').write_text(out.replace('</', '<\\/'), encoding='utf-8')
print('src/sample.js from SwPage', ver)
