# Distribution routes, simulated:
#  1. iPhone / iPad Safari: no folder access, no full-screen API, no install prompt (WebKit cannot run here:
#     Chromium with the Safari limits and an iPhone screen); open a file, edit, export = download, no error
#  2. the official https page (dist/site/ served over https on a non-local name): manifest and service worker
#     found, iPhone home-screen tags present, then the page still opens with the network cut (offline promise)
import asyncio, os, ssl, subprocess, sys, tempfile, threading, http.server, functools
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import ROOT, URL, SHOTS, TINY, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

SAFARI = """
delete window.showOpenFilePicker; delete window.showDirectoryPicker; delete window.showSaveFilePicker;
delete window.FileSystemHandle; delete window.FileSystemDirectoryHandle; delete window.FileSystemFileHandle;
Object.defineProperty(Document.prototype, 'fullscreenEnabled', {get: () => undefined});
Element.prototype.requestFullscreen = undefined;
"""
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'

async def iphone(b, lang):
    errs = []
    ctx = await b.new_context(locale=lang, viewport={'width': 390, 'height': 844}, device_scale_factor=3, is_mobile=True, has_touch=True, user_agent=UA, accept_downloads=True)
    await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(SAFARI)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(500)
    fr = lang.startswith('fr')
    check(await pg.locator('#welcomePrivacy').is_visible(), '%s iPhone: privacy promise on the home screen' % lang)
    async with pg.expect_file_chooser() as fc:
        await pg.click('text=' + ('Ouvrir mon fichier' if fr else 'Open my file'))
    await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
    check(await pg.locator('#bFull').is_hidden(), '%s iPhone: no full-screen button where Safari has none' % lang)
    check(await pg.locator('#bInstall').is_hidden(), '%s iPhone: no install button (Safari: Share > Add to Home Screen)' % lang)
    await pg.click('#stagebar .seg >> text=' + ('EDITION' if fr else 'EDIT')); await pg.wait_for_timeout(200)
    await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(200)
    sel = pg.locator('#insp select').first; v0 = await sel.input_value()
    await sel.select_option('DE' if v0 != 'DE' else 'EN'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'{SHOTS}/170_iphone_{lang[:2]}.png')
    await pg.locator('#app').evaluate('e => e.scrollTo(0, 0)'); await pg.wait_for_timeout(200)
    await pg.click('#bSave'); await pg.wait_for_timeout(300)
    async with pg.expect_download() as dl:
        await pg.click('#xCopy')
    d = await dl.value; p = await d.path(); txt = open(p, encoding='utf-8', errors='replace').read()
    orig = open(TINY, encoding='utf-8', errors='replace').read()
    check(d.suggested_filename.endswith('.txt') and txt != orig and len(txt) > 1000 and 'LANGUAGE' in txt, '%s iPhone: export = the .txt file downloaded (%s)' % (lang, d.suggested_filename))
    check(not errs, '%s iPhone: no script error: %s' % (lang, errs[:2]))
    await ctx.close()

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

async def site(p):
    tmp = tempfile.mkdtemp(); crt, key = os.path.join(tmp, 'c.pem'), os.path.join(tmp, 'k.pem')
    subprocess.run(['openssl', 'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', crt, '-days', '1', '-subj', '/CN=switcher.test'], check=True, capture_output=True)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT / 'dist' / 'site')))
    sc = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); sc.load_cert_chain(crt, key); srv.socket = sc.wrap_socket(srv.socket, server_side=True)
    port = srv.server_address[1]; threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f'https://switcher.test:{port}/'
    prof = tempfile.mkdtemp(); errs = []
    ctx = await p.chromium.launch_persistent_context(prof, locale='en-US', ignore_https_errors=True,
        **launch_args(['--host-resolver-rules=MAP switcher.test 127.0.0.1', '--ignore-certificate-errors', '--no-proxy-server']))
    await ctx.add_init_script(NO_TOUR)
    pg = ctx.pages[0] if ctx.pages else await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(url); await pg.wait_for_timeout(2500)
    check(await pg.evaluate("!!document.querySelector('link[rel=manifest]')"), 'https page: manifest found beside index.html')
    check(await pg.evaluate("!!document.querySelector('link[rel=apple-touch-icon]') && !!document.querySelector('meta[name=apple-mobile-web-app-capable]')"), 'https page: iPhone / iPad home-screen icon and full-screen tags')
    sw = await pg.evaluate("navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))")
    check(sw, 'https page: offline copy kept by the service worker')
    await pg.reload(); await pg.wait_for_timeout(800)
    srv.shutdown(); srv.server_close(); await ctx.set_offline(True)
    await pg.reload(); await pg.wait_for_timeout(1500)
    check(await pg.locator('#welcomePrivacy').is_visible(), 'https page: opens again with the network cut and the server gone')
    await pg.screenshot(path=f'{SHOTS}/171_site_offline.png')
    check(not errs, 'https page: no script error: %s' % errs[:2])
    await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        await iphone(b, 'fr-FR'); await iphone(b, 'en-US')
        await b.close()
        await site(p)
    print('ui17 OK')
asyncio.run(main())
