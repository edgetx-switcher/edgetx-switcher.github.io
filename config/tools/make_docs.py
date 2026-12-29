#!/usr/bin/env python3
"""The manuals of widget/docs/ as pages of the site: dist/site/docs/<language>/{index,editor,manual}.html.
Python alone, nothing to install. The Markdown is that of the manuals, nothing more: headings, paragraphs, lists, tables, quotes, code, pictures, links.
Every heading has the same anchor in every language, the one of the English manual: the editor points to a part of a manual with it (docUrl, app.js)."""
import html, json, pathlib, re, shutil, struct, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT.parent / 'widget' / 'docs'
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist' / 'site' / 'docs'
PAGES = {'editor': 'EDITOR.md', 'manual': 'MANUAL.md'}
# language: its own name, "Open the editor", "Documentation", "Language", "Contents"
LANGS = {
    'en': ('English', 'Open the editor', 'Documentation', 'Language', 'Contents'),
    'fr': ('Français', 'Ouvrir l’éditeur', 'Documentation', 'Langue', 'Sommaire'),
    'es': ('Español', 'Abrir el editor', 'Documentación', 'Idioma', 'Contenido'),
    'de': ('Deutsch', 'Editor öffnen', 'Dokumentation', 'Sprache', 'Inhalt'),
    'it': ('Italiano', 'Apri l’editor', 'Documentazione', 'Lingua', 'Indice'),
    'pt': ('Português', 'Abrir o editor', 'Documentação', 'Idioma', 'Conteúdo'),
    'nl': ('Nederlands', 'Editor openen', 'Documentatie', 'Taal', 'Inhoud'),
    'pl': ('Polski', 'Otwórz edytor', 'Dokumentacja', 'Język', 'Spis treści'),
    'id': ('Bahasa Indonesia', 'Buka editor', 'Dokumentasi', 'Bahasa', 'Daftar isi'),
    'ru': ('Русский', 'Открыть редактор', 'Документация', 'Язык', 'Содержание'),
    'ja': ('日本語', 'エディターを開く', 'ドキュメント', '言語', '目次'),
    'ko': ('한국어', '편집기 열기', '문서', '언어', '목차'),
    'zh': ('中文', '打开编辑器', '文档', '语言', '目录'),
    'ar': ('العربية', 'فتح المحرر', 'الوثائق', 'اللغة', 'المحتويات'),
}
esc = lambda s: html.escape(s, quote=False)
att = lambda s: html.escape(s, quote=True)
plain = lambda s: re.sub(r'[*`]', '', re.sub(r'!?\[((?:[^\[\]]|\[[^\]]*\])*)\]\([^)]*\)', r'\1', s)).strip()
def slug(s):   # the anchor GitHub gives to a heading
    return re.sub(r'[^\w\- ]', '', plain(s).lower()).replace(' ', '-')
def headings(text):
    out, code, seen = [], False, {}
    for l in text.split('\n'):
        if l.startswith('```'): code = not code
        m = None if code else re.match(r'(#+) (.*)', l)
        if m:
            s = slug(m[2]); n = seen.get(s, 0); seen[s] = n + 1; out.append((len(m[1]), m[2].strip(), s + ('-%d' % n if n else '')))
    return out
def size(p):   # width and height of a picture, so that the text does not move while it loads
    b = p.read_bytes()
    if b[:8] == b'\x89PNG\r\n\x1a\n': return struct.unpack('>II', b[16:24])
    i = 2
    while i < len(b) - 9:
        if b[i] != 0xFF: i += 1; continue
        if 0xC0 <= b[i + 1] <= 0xCF and b[i + 1] not in (0xC4, 0xC8, 0xCC): h, w = struct.unpack('>HH', b[i + 5:i + 9]); return w, h
        i += 2 + struct.unpack('>H', b[i + 2:i + 4])[0]
    return None
class Page:
    def __init__(self, lang, name):
        self.lang, self.name, self.dir = lang, name, DOCS / lang.upper(); self.text = (self.dir / PAGES[name]).read_text(encoding='utf-8').replace('\r', '')
        en = headings((DOCS / 'EN' / PAGES[name]).read_text(encoding='utf-8').replace('\r', '')); me = headings(self.text)
        if [h[0] for h in en] != [h[0] for h in me]: raise SystemExit('%s/%s: its headings are not those of the English manual' % (lang.upper(), PAGES[name]))
        self.heads = [(a[0], b[1], a[2]) for a, b in zip(en, me)]; self.anchor = {b[2]: a[2] for a, b in zip(en, me)}; self.bad = []
    def link(self, url):
        if url.startswith('#'):
            if url[1:] not in self.anchor: self.bad.append(url)
            return '#' + self.anchor.get(url[1:], url[1:])
        m = re.fullmatch(r'(EDITOR|MANUAL)\.md(#.*)?', url)
        if m: o = SITE[self.lang]['editor' if m[1] == 'EDITOR' else 'manual']; return o.name + '.html' + (o.link(m[2]) if m[2] else '')
        if re.match(r'https?:|mailto:', url): return url
        p = (self.dir / url.split('#')[0]).resolve()   # another file of the repository: as GitHub shows it
        if not p.exists(): self.bad.append(url)
        return 'https://github.com/edgetx-switcher/edgetx-switcher.github.io/blob/main/' + p.relative_to(ROOT.parent).as_posix()
    def inline(self, s):
        out = []; pos = 0
        for m in re.finditer(r'`([^`]+)`|!\[([^\]]*)\]\(([^)\s]+)\)|\[((?:[^\[\]]|\[[^\]]*\])*)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|(?<![\w*])\*([^*\s][^*]*?)\*(?![\w*])|<(https?://[^>]+)>|(https?://[^\s<)]+[^\s<).,;:!?])', s):
            out.append(esc(s[pos:m.start()].replace('\\|', '|'))); pos = m.end()
            if m[1] is not None: out.append('<code dir="ltr">%s</code>' % esc(m[1].replace('\\|', '|')))
            elif m[3]: out.append(self.picture(m[2], m[3]))
            elif m[5]: u = self.link(m[5]); out.append('<a href="%s"%s>%s</a>' % (att(u), '' if not u.startswith('http') else ' target="_blank" rel="noopener"', self.inline(m[4])))
            elif m[6]: out.append('<strong>%s</strong>' % self.inline(m[6]))
            elif m[7]: out.append('<em>%s</em>' % self.inline(m[7]))
            else: u = m[8] or m[9]; out.append('<a href="%s" target="_blank" rel="noopener" dir="ltr">%s</a>' % (att(u), esc(u)))
        out.append(esc(s[pos:].replace('\\|', '|'))); return ''.join(out)
    def picture(self, alt, src):
        p = (self.dir / src).resolve()
        if not p.exists(): self.bad.append(src); return ''
        rel = p.relative_to(DOCS).as_posix().lower(); IMGS[rel] = p; wh = size(p)
        return '<img src="../img/%s" alt="%s" loading="lazy"%s>' % (att(rel), att(alt), ' width="%d" height="%d"' % wh if wh else '')
    def blocks(self, lines, top=False):
        out, i, n = [], 0, len(lines); it = iter(self.heads) if top else None
        while i < n:
            l = lines[i]
            if not l.strip(): i += 1; continue
            if l.startswith('```'):
                j = i + 1
                while j < n and not lines[j].startswith('```'): j += 1
                out.append('<pre dir="ltr"><code>%s</code></pre>' % esc('\n'.join(lines[i + 1:j]))); i = j + 1; continue
            m = re.match(r'(#+) ', l)
            if m and top:
                lv, txt, a = next(it); out.append('<h%d id="%s">%s%s</h%d>' % (lv, a, self.inline(txt), '' if lv == 1 else '<a class="anchor" href="#%s" aria-hidden="true" tabindex="-1">#</a>' % a, lv)); i += 1; continue
            if l.startswith('|'):
                j = i
                while j < n and lines[j].startswith('|'): j += 1
                rows = [[c.strip() for c in re.split(r'(?<!\\)\|', r.strip())[1:-1]] for r in lines[i:j]]; head = rows[0]; body = rows[2:]
                t = '' if not any(head) else '<thead><tr>%s</tr></thead>' % ''.join('<th>%s</th>' % self.inline(c) for c in head)
                out.append('<div class="table"><table>%s<tbody>%s</tbody></table></div>' % (t, ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % self.inline(c) for c in r) for r in body))); i = j; continue
            if l.startswith('>'):
                j = i
                while j < n and lines[j].startswith('>'): j += 1
                out.append('<blockquote>%s</blockquote>' % self.blocks([re.sub(r'^> ?', '', x) for x in lines[i:j]])); i = j; continue
            m = re.match(r'(- |\d+\. )', l)
            if m:
                ol = m[1][0].isdigit(); items = []; j = i; start = int(m[1].split('.')[0]) if ol else 1
                while j < n:
                    m = re.match(r'(- |\d+\. )(.*)', lines[j])
                    if m and m[1][0].isdigit() == ol: items.append([m[2]]); j += 1; continue
                    if items and re.match(r'\s{2,}\S', lines[j]): items[-1].append(re.sub(r'^\s{2,3}', '', lines[j])); j += 1; continue
                    if items and not lines[j].strip() and j + 1 < n and (re.match(r'\s{2,}\S', lines[j + 1]) or (re.match(r'(- |\d+\. )', lines[j + 1]) and lines[j + 1][0].isdigit() == ol)): items[-1].append(''); j += 1; continue
                    break
                li = []
                for q in items:
                    k = next((x for x, z in enumerate(q) if x and (not z.strip() or re.match(r'(- |\d+\. |```|\||>|!\[)', z))), len(q)); li.append('<li>%s%s</li>' % (self.inline(' '.join(q[:k])), self.blocks(q[k:]) if any(z.strip() for z in q[k:]) else ''))
                out.append('<%s%s>%s</%s>' % ('ol' if ol else 'ul', ' start="%d"' % start if ol and start != 1 else '', ''.join(li), 'ol' if ol else 'ul')); i = j; continue
            j = i
            while j < n and lines[j].strip() and not re.match(r'(```|#+ |\||>|- |\d+\. )', lines[j]): j += 1
            if j == i: j += 1
            s = ' '.join(x.rstrip() for x in lines[i:j]); m = re.fullmatch(r'!\[([^\]]*)\]\(([^)\s]+)\)', s)
            out.append('<figure>%s</figure>' % self.picture(m[1], m[2]) if m else '<p>%s</p>' % self.inline(s)); i = j
        return '\n'.join(out)
    def body(self):
        # the contents of the file become the list on the side
        t = re.sub(r'\n\*\*[^*\n]+\*\*\n\n(?:\d+\. \[(?:[^\[\]]|\[[^\]]*\])*\]\(#[^)]*\)\n)+', '\n', self.text, count=1)
        if t == self.text: raise SystemExit('%s/%s: its contents are not where they are expected' % (self.lang.upper(), PAGES[self.name]))
        return self.blocks(t.split('\n'), True)
    def toc(self):
        out, sub = [], False
        for lv, txt, a in self.heads:
            if lv == 1: continue
            if lv == 2:
                if out: out.append('</ul></li>' if sub else '</li>')
                sub = False; out.append('<li><a href="#%s">%s</a>' % (a, esc(plain(txt))))
            else:
                if not sub: out.append('<ul>'); sub = True
                out.append('<li><a href="#%s">%s</a></li>' % (a, esc(plain(txt))))
        out.append('</ul></li>' if sub else '</li>'); return ''.join(out)
LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h5v5H3zM9.500 5h5v5h-5zM16 5h5v5h-5zM3 14h18v5H3z"/></svg>'
JS = """(function(){var s=document.getElementById('lang');if(s)s.onchange=function(){var a=(document.querySelector('nav.toc a.on')||{}).hash||location.hash||'';try{localStorage.setItem('etxm.docs',s.value)}catch(e){}location.href='../'+s.value+'/'+PAGE+'.html'+a};
var t=[].slice.call(document.querySelectorAll('nav.toc a')),d=document.getElementById('toc');if(d&&matchMedia('(max-width:900px)').matches)d.open=false;t.forEach(function(a){a.addEventListener('click',function(){if(d&&matchMedia('(max-width:900px)').matches)d.open=false})});
if(!t.length)return;var h=t.map(function(a){return document.getElementById(decodeURIComponent(a.hash.slice(1)))}),q=0;function on(){q=0;var i=0;h.forEach(function(e,k){if(e&&e.getBoundingClientRect().top<120)i=k});t.forEach(function(a,k){var v=k===i;if(v!==a.classList.contains('on')){a.classList.toggle('on',v);if(v&&d&&d.open&&!matchMedia('(max-width:900px)').matches){var r=a.getBoundingClientRect(),n=a.closest('nav'),b=n.getBoundingClientRect();if(r.top<b.top+8||r.bottom>b.bottom-8)n.scrollTop+=r.top-b.top-b.height/2}}})}addEventListener('scroll',function(){if(!q)q=requestAnimationFrame(on)},{passive:true});on()})();"""
CSS = """:root{--bg:#f4f6f8;--panel:#fff;--ink:#16202a;--mute:#55626f;--line:#d5dce3;--pri:#1261b8;--code:#eaeef2;--quote:#eef4fb;color-scheme:light dark}
@media(prefers-color-scheme:dark){:root{--bg:#11161b;--panel:#1a2128;--ink:#e9eef3;--mute:#a3b0bc;--line:#333e49;--pri:#6db0f5;--code:#26303a;--quote:#1c2a38}}
*{box-sizing:border-box}html{scroll-padding-top:5rem}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.62 'Atkinson Hyperlegible',system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans',sans-serif;overflow-wrap:break-word}
header.bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:.4rem 1rem;flex-wrap:wrap;padding:.55rem max(1rem,calc(50vw - 41rem));background:var(--panel);border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:.6rem;font-weight:700;color:inherit;text-decoration:none}.brand svg{width:2rem;height:2rem;padding:.35rem;border-radius:.5rem;background:#1261b8;color:#fff}
.tabs{display:flex;gap:.3rem;flex-wrap:wrap}.tabs a{padding:.45rem .8rem;border-radius:.6rem;text-decoration:none;color:var(--ink)}.tabs a[aria-current]{background:var(--pri);color:var(--panel);font-weight:700}.tabs a:hover:not([aria-current]){background:var(--code)}
.end{margin-inline-start:auto;display:flex;gap:.6rem;align-items:center}select{font:inherit;color:inherit;background:var(--panel);border:1px solid var(--line);border-radius:.6rem;padding:.4rem .6rem;min-height:2.5rem;max-width:11rem}
.go{padding:.45rem .9rem;border-radius:.6rem;border:1.5px solid var(--pri);color:var(--pri);text-decoration:none;font-weight:700;white-space:nowrap}
.page{display:grid;grid-template-columns:19rem minmax(0,1fr);gap:2.2rem;max-width:84rem;margin:0 auto;padding:1.4rem 1rem 5rem}
details.toc{position:sticky;top:4.6rem;align-self:start}details.toc>summary{cursor:pointer;font-weight:700;padding:.4rem .6rem}nav.toc{max-height:calc(100vh - 8.5rem);overflow:auto;overscroll-behavior:contain;font-size:.93em;padding-inline-end:.4rem}
nav.toc ul{list-style:none;margin:0;padding:0}nav.toc ul ul{padding-inline-start:.9rem}nav.toc a{display:block;padding:.26rem .6rem;border-radius:.45rem;color:var(--mute);text-decoration:none;line-height:1.35}nav.toc a:hover{color:var(--ink);background:var(--code)}nav.toc a.on{color:var(--pri);font-weight:700;background:var(--code)}
main{background:var(--panel);border:1px solid var(--line);border-radius:1.1rem;padding:clamp(1.1rem,3vw,3rem);min-width:0}h1{font-size:2.1rem;line-height:1.2;margin:.2rem 0 1rem}h2{font-size:1.55rem;line-height:1.25;margin:3rem 0 .8rem;padding-top:1.2rem;border-top:1px solid var(--line)}h3{font-size:1.2rem;margin:2rem 0 .5rem}
.anchor{opacity:0;margin-inline-start:.45rem;text-decoration:none;color:var(--mute);font-weight:400}h2:hover .anchor,h3:hover .anchor,.anchor:focus{opacity:1}a{color:var(--pri)}p,ul,ol{margin:.75rem 0}li{margin:.28rem 0}
img{max-width:100%;height:auto;border-radius:.7rem;border:1px solid var(--line)}td img,p img,li img{vertical-align:middle}figure{margin:1.3rem 0;text-align:center}
code{font:.88em ui-monospace,Consolas,Menlo,monospace;background:var(--code);padding:.1em .35em;border-radius:.35em;unicode-bidi:isolate}pre{background:var(--code);padding:1rem;border-radius:.7rem;overflow:auto;line-height:1.5}pre code{background:none;padding:0}
.table{overflow-x:auto;margin:1.1rem 0;border:1px solid var(--line);border-radius:.7rem}table{border-collapse:collapse;width:100%}th,td{padding:.55rem .8rem;border-bottom:1px solid var(--line);text-align:start;vertical-align:top}tr:last-child>td{border-bottom:0}th{background:var(--code)}td:first-child{min-width:7.5rem}
blockquote{margin:1.1rem 0;padding:.35rem 1rem;background:var(--quote);border-inline-start:5px solid var(--pri);border-radius:.6rem}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:1rem;margin-top:1.4rem}.cards a{display:grid;gap:.5rem;padding:1.4rem;border:1px solid var(--line);border-radius:1rem;text-decoration:none;color:inherit;background:var(--bg)}.cards a:hover{border-color:var(--pri)}.cards b{font-size:1.2rem;color:var(--pri)}.cards span{color:var(--mute)}
.home{max-width:60rem;margin:0 auto;padding:1.4rem 1rem 4rem}.langs{display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:1.6rem 0 0;list-style:none}.langs a{display:block;padding:.35rem .8rem;border:1px solid var(--line);border-radius:2rem;text-decoration:none;color:var(--ink)}
@media(max-width:900px){.page{grid-template-columns:minmax(0,1fr);gap:.8rem;padding:.8rem .6rem 4rem}details.toc{position:static;background:var(--panel);border:1px solid var(--line);border-radius:.8rem}nav.toc{max-height:55vh;padding:0 .5rem .6rem}header.bar{position:static}body{font-size:16px}h1{font-size:1.65rem}h2{font-size:1.35rem}}
@media print{header.bar,details.toc,.anchor{display:none}body{background:#fff;font-size:11pt}.page{display:block;padding:0}main{border:0;padding:0}h2,h3{break-after:avoid}figure,tr{break-inside:avoid}}
"""
def shell(lang, title, name, inner):
    nm, go, docs, lg, _ = LANGS[lang]; t = SITE[lang]; tab = lambda k: '<a href="%s.html"%s>%s</a>' % (k, ' aria-current="page"' if k == name else '', esc(re.sub(r'^.* — ', '', t[k].heads[0][1])))
    alt = ''.join('<link rel="alternate" hreflang="%s" href="../%s/%s.html">' % (l, l, name) for l in LANGS)
    return ('<!DOCTYPE html>\n<html lang="%s" dir="%s">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>%s</title>\n<meta name="description" content="%s">\n<link rel="icon" href="../../icon-192.png">\n<link rel="stylesheet" href="../style.css">\n%s\n</head>\n<body>\n'
        '<header class="bar"><a class="brand" href="index.html">%s<span dir="ltr">EdgeTX Switcher</span></a><nav class="tabs">%s%s</nav><div class="end"><select id="lang" aria-label="%s">%s</select>%s</div></header>\n%s\n<script>var PAGE=%s;%s</script>\n</body>\n</html>\n') % (
        lang, 'rtl' if lang == 'ar' else 'ltr', esc(title), att(title), alt, LOGO, tab('editor'), tab('manual'), att(lg), ''.join('<option value="%s" lang="%s"%s>%s</option>' % (l, l, ' selected' if l == lang else '', esc(LANGS[l][0])) for l in LANGS), '' if name == 'index' else '<a class="go" href="../../">%s</a>' % esc(go), inner, json.dumps(name), JS)
IMGS = {}; SITE = {l: {k: Page(l, k) for k in PAGES} for l in LANGS}
def first(p):   # the paragraph under the title that says what it is
    for q in p.text.split('\n\n')[2:]:
        if q.startswith('**'): return plain(q)
    return ''
def main():
    if OUT.exists(): shutil.rmtree(OUT)
    OUT.mkdir(parents=True); fonts = ''; rng = json.loads((ROOT / 'src/fonts/ranges.json').read_text())
    for sub in ('latin', 'latin-ext'):
        for w in (400, 700):
            f = 'atkinson-hyperlegible-%s-%d-normal.woff2' % (sub, w); shutil.copy(ROOT / 'src/fonts' / f, OUT / f); fonts += "@font-face{font-family:'Atkinson Hyperlegible';font-weight:%d;font-display:swap;src:url(%s) format('woff2');unicode-range:%s}\n" % (w, f, rng['atkinson-hyperlegible-' + sub])
    (OUT / 'style.css').write_text(fonts + CSS, encoding='utf-8'); bad = []
    for l in LANGS:
        d = OUT / l; d.mkdir()
        for k, p in SITE[l].items():
            title = plain(p.heads[0][1]); b = p.body()
            (d / (k + '.html')).write_text(shell(l, title, k, '<div class="page"><details class="toc" id="toc" open><summary>%s</summary><nav class="toc"><ul>%s</ul></nav></details><main>%s</main></div>' % (esc(LANGS[l][4]), p.toc(), b)), encoding='utf-8'); bad += ['%s/%s %s' % (l, k, x) for x in p.bad]
        cards = ''.join('<a href="%s.html"><b>%s</b><span>%s</span></a>' % (k, esc(plain(p.heads[0][1])), esc(first(p))) for k, p in SITE[l].items())
        (d / 'index.html').write_text(shell(l, 'EdgeTX Switcher — ' + LANGS[l][2], 'index', '<div class="home"><main><h1>%s</h1><div class="cards">%s</div><ul class="langs">%s</ul></main></div>' % (esc(LANGS[l][2]), cards, ''.join('<li><a href="../%s/index.html" lang="%s">%s</a></li>' % (x, x, esc(LANGS[x][0])) for x in LANGS))), encoding='utf-8')
    for rel, p in IMGS.items(): q = OUT / 'img' / rel; q.parent.mkdir(parents=True, exist_ok=True); shutil.copy(p, q)
    # /docs/ alone: the language of the reader
    (OUT / 'index.html').write_text('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EdgeTX Switcher — Documentation</title><link rel="stylesheet" href="style.css"><script>(function(){var L=%s,w="";try{w=localStorage.getItem("etxm.docs")||JSON.parse(localStorage.getItem("etxm.lang")||"\\"\\"")}catch(e){}if(L.indexOf(w)<0){w="en";(navigator.languages||[navigator.language||"en"]).some(function(x){x=String(x).slice(0,2).toLowerCase();if(L.indexOf(x)>=0){w=x;return true}})}location.replace(w+"/index.html")})()</script></head><body><div class="home"><main><h1>EdgeTX Switcher</h1><ul class="langs">%s</ul></main></div></body></html>\n' % (json.dumps(list(LANGS)), ''.join('<li><a href="%s/index.html" lang="%s">%s</a></li>' % (x, x, esc(LANGS[x][0])) for x in LANGS)), encoding='utf-8')
    if bad: raise SystemExit('links or pictures that lead nowhere:\n' + '\n'.join(bad[:40]))
    print('docs: %d pages, %d pictures, %d languages' % (len(LANGS) * (len(PAGES) + 1) + 1, len(IMGS), len(LANGS)))
if __name__ == '__main__': main()
