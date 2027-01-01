# Installing: when the browser offers it (Chrome, Edge), one button on the start page and one in the top bar once a file is open;
# elsewhere (iPhone, Mac, Firefox) a link to the manual of the editor, which says how. Opened inside another app (Facebook…), the page says how to get out of it.
# Nothing reaches the network.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import serve_dist, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)
OFFER = "() => { const e = new Event('beforeinstallprompt', {cancelable:true}); e.prompt = () => { window.__asked = (window.__asked || 0) + 1; }; e.userChoice = Promise.resolve({outcome:'accepted'}); window.dispatchEvent(e); return e.defaultPrevented; }"

async def run(b, URL, lang, w, h, **o):
    tried, errs = [], []; at = '%s %d' % (lang, w)
    ctx = await b.new_context(locale=lang, viewport={'width': w, 'height': h}, **o); await ctx.add_init_script(NO_TOUR); await ctx.add_init_script('window.__etxTest = {};')
    async def guard(route):
        u = route.request.url
        if u.startswith((URL.split('/index')[0], 'data:', 'blob:', 'about:')): await route.continue_()
        else: tried.append(u); await route.abort()
    await ctx.route('**/*', guard)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(700); t = await pg.inner_text('#welcome')
    check(not await pg.locator('#wInstall').count() and not any(x in t for x in ('Firefox', 'Safari', 'Dock', '⋮')) and not await pg.locator('#wInApp').count(), at + ': not offered by the browser: no button, nothing of another app')
    await pg.wait_for_selector('#wHow', timeout=8000); check((await pg.get_attribute('#wHow', 'href')).endswith('/docs/%s/editor.html#installing-the-editor' % lang[:2]), at + ': then a link to the manual')
    check(await pg.evaluate(OFFER), at + ': offered: the button of the editor takes the place of the one of the browser'); await pg.wait_for_timeout(300)
    check(await pg.locator('#wInstall').is_visible() and not await pg.locator('#bInstall').is_visible(), at + ': one button on the start page, none in the bar'); check(not await pg.locator('#wHow').count(), at + ': no link beside the button')
    await pg.evaluate('__etxTest.example()'); await pg.wait_for_timeout(500); check(await pg.locator('#bInstall').is_visible(), at + ': in the bar once a file is open')
    await pg.click('#bClose'); await pg.wait_for_timeout(200); await pg.click('#modal footer .pri'); await pg.wait_for_timeout(300)
    await pg.click('#wInstall'); await pg.wait_for_timeout(300); check(await pg.evaluate('window.__asked') == 1, at + ': pressed: the browser asks')
    check(not tried, at + ': nothing reached the network'); check(not errs, at + ': no script error: %s' % errs[:2]); await ctx.close()

FB = ('Mozilla/5.0 (Linux; Android 16; 25010PN30G Build/BP2A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/159.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/540.0.0.0;]', True)
WV = ('Mozilla/5.0 (Linux; Android 16; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/159.0.0.0 Mobile Safari/537.36', True)
IP = ('Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/540.0.0.0;]', False)
NO = ('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36', 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Mobile/15E148 Safari/604.1')
async def inapp(b, URL, lang, ua, andr, w=393, big=False):
    errs = []; at = 'in an app, %s %d %s%s' % (lang, w, 'Android' if andr else 'iPhone', ' large' if big else '')
    ctx = await b.new_context(locale=lang, viewport={'width': w, 'height': 800}, has_touch=True, is_mobile=True, user_agent=ua, permissions=['clipboard-read', 'clipboard-write']); await ctx.add_init_script(NO_TOUR); await ctx.add_init_script('window.__etxTest = {};')
    if big: await ctx.add_init_script("document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.fontSize = '150%'; })")
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); await pg.goto(URL); await pg.wait_for_selector('#wInApp', timeout=8000); await pg.wait_for_timeout(300)
    how = await pg.inner_text('#inHow'); check(('⋮' in how) == andr and ('Safari' in how) != andr, at + ': the way out, for this device'); check(await pg.locator('#inChrome').count() == int(andr), at + ': Chrome on Android only')
    check(await pg.evaluate("document.querySelector('#welcome .welcome').firstElementChild.id === 'wInApp' && !document.querySelector('#wNew').classList.contains('pri') && document.querySelectorAll('#welcome h1').length === 1"), at + ': first on the page, one title, the project comes after')
    check(await pg.evaluate("[...document.querySelectorAll('#wInApp, #wInApp *')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && e.scrollWidth <= e.clientWidth + 1 || e.tagName === 'INPUT' || getComputedStyle(e).display === 'inline' || e.closest('svg'); })"), at + ': nothing cut')
    await pg.click('#inCopy'); await pg.wait_for_timeout(200); got = await pg.evaluate('navigator.clipboard.readText()'); check(got == URL.split('#')[0].split('?')[0], at + ': the address is copied %r' % got)
    if andr:
        await pg.evaluate("() => { window.__src = []; new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => n.tagName === 'IFRAME' && window.__src.push(n.getAttribute('src'))))).observe(document.body, {childList:true}); }")
        await pg.click('#inChrome'); await pg.wait_for_timeout(500); src = await pg.evaluate('window.__src'); check(len(src) == 1 and src[0].startswith('intent://') and 'scheme=https;package=com.android.chrome;end' in src[0], at + ': Chrome asked %r' % src); check(await pg.locator('#wInApp').is_visible(), at + ': refused by the app, the page stays')
    await pg.screenshot(path='/tmp/inapp_%s_%d_%s%s.png' % (lang[:2], w, andr, big)) if os.environ.get('INAPP_SHOTS') else None
    await pg.wait_for_timeout(2600); check(not await pg.locator('#wHow').count(), at + ': no link to the manual as well'); check(not errs, at + ': no script error %s' % errs[:2]); await ctx.close()
async def outside(b, URL, ua):
    ctx = await b.new_context(locale='fr-FR', user_agent=ua, viewport={'width':393, 'height':800}); await ctx.add_init_script(NO_TOUR); pg = await ctx.new_page(); await pg.goto(URL); await pg.wait_for_timeout(1200); check(not await pg.locator('#wInApp').count(), 'a real browser: no such message: ' + ua[13:40]); await ctx.close()

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        await run(b, url, 'fr-FR', 1100, 900); await run(b, url, 'en-US', 1100, 900); await run(b, url, 'fr-FR', 390, 844, has_touch=True, is_mobile=True)
        for l in ('fr-FR', 'en-US', 'de-DE', 'es-ES', 'it-IT', 'pt-PT', 'nl-NL', 'pl-PL', 'id-ID', 'ru-RU', 'ja-JP', 'ko-KR', 'zh-CN', 'ar'): await inapp(b, url, l, *FB)
        await inapp(b, url, 'fr-FR', *WV); await inapp(b, url, 'fr-FR', *IP); await inapp(b, url, 'de-DE', *IP, 320); await inapp(b, url, 'ru-RU', *FB, 320, True)
        for u in NO: await outside(b, url, u)
        await b.close()
    print('uiinstall OK')
asyncio.run(main())
