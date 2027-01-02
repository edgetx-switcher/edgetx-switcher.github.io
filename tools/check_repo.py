#!/usr/bin/env python3
"""Repository checks, quick (no browser, no radio simulation). Run from anywhere: python3 tools/check_repo.py
- version numbers agree everywhere (radio script, editor, manuals, package README);
- the copy of the radio script embedded in the editor is the one of widget/sd;
- official addresses agree (editor, manuals, READMEs, issue forms);
- the editor source never loads anything from the Internet;
- every manual link to a local file or heading exists;
- a docs folder exists for each of the 14 radio languages.
Exit code 0 only if everything is right."""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://edgetx-switcher.github.io/'
REPO = 'https://github.com/edgetx-switcher/edgetx-switcher.github.io'
errors = []
def err(m): errors.append(m)
def read(p): return (ROOT / p).read_text(encoding='utf-8')

# the folder of the archive copied inside the repository, instead of its content over it
for d in sorted(ROOT.iterdir()):
    if d.is_dir() and (d / 'tools/check_repo.py').is_file() and (d / 'config/VERSION').is_file():
        print('FAIL  the folder "%s" holds a second copy of the whole repository: move its content to the top folder (replace the files), then delete it' % d.name); print('1 problem(s)'); sys.exit(1)

# --- versions
w = re.search(r'M\.VERSION\s*=\s*"([^"]+)"', read('widget/sd/SCRIPTS/SWPAGE/swlib.lua')).group(1)
e = read('config/VERSION').strip().lstrip('v')
if not re.match(r'^# EdgeTX Switcher %s$' % re.escape(w), read('widget/paquet/README.md').splitlines()[0]): err('widget/paquet/README.md: title is not "EdgeTX Switcher %s"' % w)
if "const FORMAT = '%s';" % w not in read('config/src/core.js'): err('config/src/core.js: FORMAT is not %s' % w)
if 'port of SwPage %s ' % w not in read('config/src/radio.js').splitlines()[0]: err('config/src/radio.js: header does not name %s' % w)
for lang in ('EN', 'FR'):
    m, d = read('widget/docs/%s/MANUAL.md' % lang), read('widget/docs/%s/EDITOR.md' % lang)
    if '\nVersion %s\n' % w not in m: err('%s/MANUAL.md: "Version %s" missing' % (lang, w))
    if '\nVersion %s\n' % e not in d: err('%s/EDITOR.md: "Version %s" missing' % (lang, e))
    if not re.search(r'^\| %s \|' % re.escape(w), m, re.M): err('%s/MANUAL.md: version history has no line for %s' % (lang, w))
    if not re.search(r'^\| %s \|' % re.escape(e), d, re.M): err('%s/EDITOR.md: version history has no line for %s' % (lang, e))

# --- embedded copy of the radio script
ref = ROOT / 'config/reference/swpage'
src = ROOT / 'widget/sd'
def files(base):
    return {p.relative_to(base).as_posix(): p.read_bytes() for p in base.rglob('*') if p.is_file() and '__pycache__' not in p.parts}
a, b = files(src), files(ref)
for k in sorted(set(a) | set(b)):
    if a.get(k) != b.get(k): err('config/reference/swpage/%s differs from widget/sd (run config/tools/sync_widget.sh)' % k)
pkg = read('config/src/pkg.js')
mv = re.search(r'"version":"([^"]+)"', pkg)
if not mv or mv.group(1) != w: err('config/src/pkg.js embeds EdgeTX Switcher %s, not %s' % (mv.group(1) if mv else '?', w))

# --- addresses
app = read('config/src/app.js')
if "const PROJECT_SITE = '%s';" % SITE not in app or "const PROJECT_REPO = '%s';" % REPO not in app: err('config/src/app.js: PROJECT_SITE / PROJECT_REPO differ from %s / %s' % (SITE, REPO))
for p in ['README.md', 'README.fr.md', 'widget/paquet/README.md', 'widget/docs/EN/EDITOR.md', 'widget/docs/FR/EDITOR.md']:
    if SITE not in read(p): err('%s: official address %s missing' % (p, SITE))
for p in ['README.md', 'README.fr.md', 'CONTRIBUTING.md', 'CONTRIBUTING.fr.md', 'widget/docs/EN/MANUAL.md', 'widget/docs/FR/MANUAL.md']:
    if REPO not in read(p): err('%s: repository address %s missing' % (p, REPO))
for p in (ROOT / '.github').rglob('*'):
    if p.is_file():
        for u in re.findall(r'https://[^\s)"\'>]+', p.read_text(encoding='utf-8')):
            if 'edgetx-switcher' in u and not (u.startswith(REPO) or u.startswith(SITE)): err('%s: unexpected address %s' % (p.relative_to(ROOT), u))

# --- privacy: the editor loads nothing from outside, but the voice engine of the page « Announcements », once, when its user asks for it: two addresses, files checked one by one (sha256)
VOICE = {'Duf-1/pocket-tts-sherpa-onnx', 'haex-space/pocket-tts-sherpa-onnx'}
allowed = {SITE, REPO, REPO + '/issues/new/choose', 'http://www.w3.org/2000/svg', 'http://www.w3.org/1999/xlink'}
for p in sorted((ROOT / 'config/src').glob('*.*')) + sorted((ROOT / 'config/src/voice').glob('*.js')):
    if p.suffix not in ('.js', '.html', '.css'): continue
    t = p.read_text(encoding='utf-8')
    for u in re.findall(r'''https?://[^\s'"`)<>\\]+''', t):
        if u.rstrip('/.,;') + ('/' if u.endswith('/') else '') in allowed or u in allowed or u.startswith('http://www.w3.org/'): continue
        if p.name == 'app.js' and u.startswith(('http://127.0.0.1', 'http://localhost')): continue
        if p.name == 'voxtext.js' and u == 'https://huggingface.co/': continue
        err('config/src/%s: Internet address in the editor: %s' % (p.name, u))
    for bad in ('<script src=', "<link rel='stylesheet' href='http", '<link rel="stylesheet" href="http', '@import url(http', 'navigator.sendBeacon', 'new WebSocket', 'EventSource('):
        if bad in t: err('config/src/%s: forbidden network use: %s' % (p.name, bad))
if re.search(r'''fetch\(\s*['"`]https?:''', app): err('config/src/app.js: fetch() of an Internet address')

vox, work = read('config/src/voxtext.js'), read('config/src/voice/worker.js')
if set(re.findall(r"HF \+ '([^']+)/resolve/main/", vox)) != VOICE or vox.count('HF +') != 2: err('config/src/voxtext.js: the voice engine comes from elsewhere')
if work.count('fetch(') != 1 or re.search(r'method\s*:|body\s*:|XMLHttpRequest|sendBeacon|WebSocket', work): err('config/src/voice/worker.js: more than one plain download')

# --- local links of the Markdown files
def anchors(md):
    out = set()
    for line in md.splitlines():
        m = re.match(r'^#{1,6}\s+(.*)', line)
        if not m: continue
        s = m.group(1).strip().lower()
        s = re.sub(r'[^\w\- ]', '', s, flags=re.UNICODE).replace(' ', '-')
        base, n = s, 1
        while s in out: s = '%s-%d' % (base, n); n += 1
        out.add(s)
    return out
mds = [p for p in ROOT.rglob('*.md') if 'third_party' not in p.parts and 'dist' not in p.parts and 'node_modules' not in p.parts]
cache = {}
for p in mds:
    t = p.read_text(encoding='utf-8')
    t = re.sub(r'```.*?```', '', t, flags=re.S)
    for target in re.findall(r'\]\(([^)\s]+)\)', t):
        if re.match(r'^[a-z]+:', target): continue
        path, _, frag = target.partition('#')
        if p == ROOT / 'widget/paquet/README.md' and path.startswith('DOCS/'): path = '../docs/' + path[5:]  # package root: DOCS = docs
        q = (p.parent / path).resolve() if path else p
        if not q.exists(): err('%s: broken link %s' % (p.relative_to(ROOT), target)); continue
        if frag and q.suffix == '.md':
            if q not in cache: cache[q] = anchors(q.read_text(encoding='utf-8'))
            if frag not in cache[q]: err('%s: link to a missing heading %s' % (p.relative_to(ROOT), target))

# --- documentation folders of the 14 languages
langs = re.search(r"const LANGS = \[([^\]]+)\]", read('config/src/core.js')).group(1)
for code in re.findall(r"'([A-Z]{2})'", langs):
    if not (ROOT / 'widget/docs' / code).is_dir(): err('widget/docs/%s/ missing' % code)

if errors:
    print('\n'.join('FAIL  ' + m for m in errors)); print('%d problem(s)' % len(errors)); sys.exit(1)
print('check_repo OK: EdgeTX Switcher %s, EdgeTX Switcher Config %s, %d Markdown files checked' % (w, e, len(mds)))
