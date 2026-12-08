# Install help on the welcome screen: shown on the official https page (here: forced with #install), not installed yet;
# the steps of the device in use come first and are highlighted; every device has its steps; nothing reaches the network
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, launch_args, NO_TOUR

UAS = {
 'ios': ('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1', True),
 'and': ('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36', True),
 'pc':  ('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36', False),
 'mac': ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15', False),
}

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def run(b, lang, k):
    fr = lang == 'fr'; ua, touch = UAS[k]; tried, errs = [], []
    ctx = await b.new_context(locale='fr-FR' if fr else 'en-US', user_agent=ua, has_touch=touch, viewport={'width': 1100, 'height': 900})
    await ctx.add_init_script(NO_TOUR)
    if not fr: await ctx.add_init_script("try{localStorage.setItem('etxm.prefs', JSON.stringify({lang:'EN'}))}catch(e){}")
    async def guard(route):
        u = route.request.url
        if u.startswith(('file:', 'data:', 'blob:', 'about:')): await route.continue_()
        else: tried.append(u); await route.abort()
    await ctx.route('**/*', guard)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL + '#install'); await pg.wait_for_timeout(700)
    card = pg.locator('#instCard')
    check(await card.count() == 1, '%s/%s: install help shown' % (lang, k))
    keys = await pg.evaluate("() => [...document.querySelectorAll('#instCard .inst')].map(e => e.dataset.k)")
    check(sorted(keys) == ['and', 'ios', 'mac', 'pc'], '%s/%s: steps for the four kinds of device' % (lang, k))
    check(keys[0] == k, '%s/%s: my device comes first (%s)' % (lang, k, keys[0]))
    check(await pg.locator('#instCard .inst.me').get_attribute('data-k') == k, '%s/%s: my device highlighted' % (lang, k))
    txt = await card.inner_text()
    check(('Partager' if fr else 'Share') in txt and ('Dock' in txt) and ('⋮' in txt), '%s/%s: Safari, Dock and Chrome menus described' % (lang, k))
    check(('Firefox' in txt), '%s/%s: Firefox case explained' % (lang, k))
    check(('carte SD' if fr else 'SD card') in txt, '%s/%s: Apple limit about the SD card said' % (lang, k))
    href = await card.locator('a').get_attribute('href')
    check(href.endswith('/releases/latest') and 'edgetx-switcher' in href, '%s/%s: download page link' % (lang, k))
    order = await pg.evaluate("() => { const p = document.getElementById('welcomePrivacy'), c = document.getElementById('instCard'); return !!(p && c && (p.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING)); }")
    check(order, '%s/%s: privacy promise shown before the install help' % (lang, k))
    check(not tried, '%s/%s: nothing reached the network' % (lang, k))
    check(not errs, '%s/%s: no script error: %s' % (lang, k, errs[:2]))
    # not on a plain file/local page
    await pg.goto(URL); await pg.reload(); await pg.wait_for_timeout(500)
    check(await pg.locator('#instCard').count() == 0, '%s/%s: hidden when not on the official https page' % (lang, k))
    await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for lang in ('fr', 'en'):
            for k in UAS: await run(b, lang, k)
        await b.close()
    print('uiinstall OK')
asyncio.run(main())
