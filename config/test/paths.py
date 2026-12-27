"""Paths and browser settings of the workshop, wherever it is installed."""
import os, shutil
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
REF = Path(os.environ.get('SWPAGE_REF') or ROOT / 'reference' / 'swpage')
FIXT = ROOT / 'test' / 'fixtures'
URL = (ROOT / 'dist' / 'index.html').as_uri()
SHOTS = ROOT / 'shots'
SHOTS.mkdir(exist_ok=True)
TINY = str(REF / 'SCRIPTS' / 'SWPAGE' / 'TinyWhoop.txt')
FAKESD = str(FIXT / 'fakesd' / 'SD')
def launch_args(extra=None):
    """Chrome installed on the machine if present (CHROME overrides), else the Chromium of Playwright."""
    exe = os.environ.get('CHROME') or shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
    kw = {'args': ['--no-sandbox'] + (extra or [])}
    if exe: kw['executable_path'] = exe
    return kw

# the guided tour opens once, on the first visit: essays that do not test it skip it
NO_TOUR = "try { localStorage.setItem('etxm.tourDone', 'true'); } catch (e) {}"

def serve_dist():
    """The built editor over http://127.0.0.1 (a free port), for essays that reload the page: Chromium can lose
    localStorage for a moment after a reload of a file:// page, so what the tool remembers is not always seen."""
    import http.server, threading, functools
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT / 'dist')))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{srv.server_address[1]}/index.html', srv

# the settings page is folded by themes: open them all, now and each time the page is drawn again
UNFOLD = '''() => { const f = () => document.querySelectorAll('#modal details.tset').forEach(d => { if (!d.open) d.open = true; }); f(); if (!window.__unfold){ window.__unfold = 1; new MutationObserver(f).observe(document.body, {childList:true, subtree:true}); } }'''
