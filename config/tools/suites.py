#!/usr/bin/env python3
"""The list of the test suites (test/suites.txt) and its shares.
  suites.py            every suite, one a line: name <tab> command
  suites.py 3/10       the third share of ten: the shares take about the same time, and together they are the whole list
  suites.py check      nothing left out: every test file is used, every part of a divided suite is listed, the shares make the whole. Exit code 1 otherwise."""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
# files of test/ that are not suites: read by the suites
HELPERS = {'paths.js', 'paths.py', 'fakefs.py', 'lone.py', 'linkcases.js', 'usbcases.js', 'usbpad.js', 'wirecases.js'}

def suites():
    out = []
    for l in (ROOT / 'test/suites.txt').read_text(encoding='utf-8').splitlines():
        if l.strip() and not l.startswith('#'): n, s, c = l.split(None, 2); out.append((n, int(s), c.strip()))
    return out
def share(k, n):   # the longest first, each to the share that has the least to do; always the same answer for the same list
    if not 1 <= k <= n: raise SystemExit('share %d of %d ?' % (k, n))
    bins = [[0, i, []] for i in range(n)]
    for q in sorted(suites(), key=lambda q: (-q[1], q[0])): b = min(bins); b[0] += q[1]; b[2].append(q[0])
    mine = set(bins[k - 1][2]); return [q for q in suites() if q[0] in mine]
def problems():
    l, bad = suites(), []; names = [n for n, _, _ in l]; bad += ['%s is listed twice' % n for n in sorted({n for n in names if names.count(n) > 1})]
    used = {}
    for n, _, c in l:
        m = re.search(r'test/([\w.]+)((?: \S+)*)$', c)
        if not m or not (ROOT / 'test' / m.group(1)).is_file(): bad.append('%s: no such test file (%s)' % (n, c)); continue
        used.setdefault(m.group(1), []).append(m.group(2).split())
    for f in sorted(p.name for p in (ROOT / 'test').iterdir() if p.suffix in ('.js', '.py')):
        if f not in used and f not in HELPERS: bad.append('test/%s is run by no suite: add it to test/suites.txt' % f)
        if f in used and f in HELPERS: bad.append('test/%s is a helper and a suite' % f)
    for f, args in used.items():
        if [] in args and len(args) > 1: bad.append('test/%s: listed whole and by parts' % f)
        if [] in args: continue
        t = (ROOT / 'test' / f).read_text(encoding='utf-8'); m = re.search(r'^PARTS = dict\((.*)\)$', t, re.M); has = re.findall(r'(\w+)=', m.group(1)) if m else re.findall(r"\('(\w+)', \w+\)", (re.search(r'^ +for n, f in \((.*)\):$', t, re.M) or [None, ''])[1])
        said = [a for q in args for a in q]
        if not has: bad.append('test/%s: its parts were not found' % f)
        bad += ['test/%s: the part %s is run by no suite' % (f, a) for a in has if a not in said] + ['test/%s has no part %s' % (f, a) for a in said if a not in has]
    for n in (1, 7, 10, 12):
        q = [x[0] for k in range(1, n + 1) for x in share(k, n)]
        if sorted(q) != sorted(names): bad.append('%d shares do not make the whole list' % n)
    return bad
if __name__ == '__main__':
    a = sys.argv[1:]
    if a == ['check']:
        b = problems(); print('\n'.join(b) or 'OK %d suites, none left out' % len(suites())); sys.exit(1 if b else 0)
    for n, _, c in share(*map(int, a[0].split('/'))) if a else suites(): print(n + '\t' + c)
