# Installing: when the browser offers it (Chrome, Edge), one button on the start page and one in the top bar once a file is open;
# elsewhere (iPhone, Mac, Firefox) nothing on the start page: the manual of the editor says how. Nothing reaches the network.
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
    check(not await pg.locator('#wInstall').count() and not any(x in t for x in ('Firefox', 'Safari', 'Dock', '⋮')), at + ': not offered by the browser: no button, no instructions')
    check(await pg.evaluate(OFFER), at + ': offered: the button of the editor takes the place of the one of the browser'); await pg.wait_for_timeout(300)
    check(await pg.locator('#wInstall').is_visible() and not await pg.locator('#bInstall').is_visible(), at + ': one button on the start page, none in the bar')
    await pg.evaluate('__etxTest.example()'); await pg.wait_for_timeout(500); check(await pg.locator('#bInstall').is_visible(), at + ': in the bar once a file is open')
    await pg.click('#bClose'); await pg.wait_for_timeout(200); await pg.click('#modal footer .pri'); await pg.wait_for_timeout(300)
    await pg.click('#wInstall'); await pg.wait_for_timeout(300); check(await pg.evaluate('window.__asked') == 1, at + ': pressed: the browser asks')
    check(not tried, at + ': nothing reached the network'); check(not errs, at + ': no script error: %s' % errs[:2]); await ctx.close()

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        await run(b, url, 'fr-FR', 1100, 900); await run(b, url, 'en-US', 1100, 900); await run(b, url, 'fr-FR', 390, 844, has_touch=True, is_mobile=True)
        await b.close()
    print('uiinstall OK')
asyncio.run(main())
