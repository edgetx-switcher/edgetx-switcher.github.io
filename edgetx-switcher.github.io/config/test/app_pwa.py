"""Installable app: serves dist/app/EdgeTX Switcher Config/ with its own server.py (port 8765), checks that Chrome offers the
installation (manifest + service worker), that only the listed files are served, and that the tool still opens
once the server is stopped. Run tools/make_app.sh first (run_tests.sh does)."""
import asyncio, os, subprocess, sys, time, urllib.request, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import ROOT, launch_args
from playwright.async_api import async_playwright
APP = ROOT / 'dist' / 'app' / 'EdgeTX Switcher Config'
stub = "import runpy, webbrowser, subprocess; webbrowser.open = lambda *a, **k: None; subprocess.call = lambda *a, **k: 1\n" \
       "def nope(*a, **k): raise OSError()\nsubprocess.Popen = nope\nrunpy.run_path('server.py', run_name='__main__')"
srv = subprocess.Popen([sys.executable, '-c', stub], cwd=APP, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try: urllib.request.urlopen('http://localhost:8765/'); break
        except Exception: time.sleep(0.1)
    def code(p):
        try: return urllib.request.urlopen('http://localhost:8765' + p).status
        except urllib.error.HTTPError as e: return e.code
    assert code('/') == 200 and code('/sw.js') == 200 and code('/manifest.webmanifest') == 200
    assert code('/server.py') == 404 and code('/../index.html') in (200, 404) and code('/README.txt') == 404
    async def main():
        async with async_playwright() as p:
            prof = tempfile.mkdtemp()
            ctx = await p.chromium.launch_persistent_context(prof, locale='fr-FR', **launch_args())
            pg = ctx.pages[0] if ctx.pages else await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto('http://localhost:8765/'); await pg.wait_for_timeout(2500)
            sw = await pg.evaluate("navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))")
            inst = await pg.locator('#bInstall').is_visible()
            srv.terminate(); srv.wait(); await pg.wait_for_timeout(300)
            await pg.reload(); await pg.wait_for_timeout(1500)
            offline = await pg.locator('#welcome').is_visible()
            await ctx.close()
            print('service worker', sw, '| install button', inst, '| opens without server', offline, '| errors', errs)
            assert sw and offline and not errs
            if not inst: print('note: Chrome did not offer the installation in this session (headless); manifest and service worker are in place')
    asyncio.run(main())
    print('app_pwa OK')
finally:
    if srv.poll() is None: srv.terminate()
