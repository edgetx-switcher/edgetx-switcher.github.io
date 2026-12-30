# Privacy: the page works with no network at all and never tries to reach anything outside itself
# (no fonts, scripts, statistics or any other online service), on a desktop and on a phone
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, SHOTS, TINY, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def run(b, phone):
    tried, errs = [], []
    kw = dict(locale='fr-FR', viewport={'width': 412, 'height': 860}, is_mobile=True, has_touch=True) if phone else dict(locale='fr-FR', viewport={'width': 1280, 'height': 800})
    ctx = await b.new_context(**kw)
    await ctx.add_init_script(NO_TOUR); await ctx.add_init_script('delete window.showOpenFilePicker;')
    async def guard(route):
        u = route.request.url
        if u.startswith(('file:', 'data:', 'blob:', 'about:')):
            await route.continue_()
        else:
            tried.append(u); await route.abort()
    await ctx.route('**/*', guard)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(500)
    async with pg.expect_file_chooser() as fc:
        await pg.click('#wMore'); await pg.click('#wOpen')
    await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
    for sel in ('#bTool',):
        if await pg.locator(sel).is_visible():
            await pg.click(sel); await pg.wait_for_timeout(250); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
    await pg.wait_for_timeout(500)
    fonts = await pg.evaluate("""async () => { await document.fonts.ready;
      const out = {}; for (const f of document.fonts) out[f.family + ' ' + f.weight + ' ' + f.unicodeRange.slice(0, 8)] = f.status;
      return {n: document.fonts.size, loaded: [...document.fonts].filter(f => f.status === 'loaded').length, body: getComputedStyle(document.body).fontFamily}; }""")
    where = 'phone' if phone else 'desktop'
    check(not tried, '%s: no request outside the page (%s)' % (where, ', '.join(tried[:3]) or 'none'))
    check(fonts['n'] >= 8, '%s: the fonts are inside the page (%d faces)' % (where, fonts['n']))
    check(fonts['loaded'] >= 1, '%s: embedded fonts load with no network' % where)
    check(not errs, '%s: no script error offline: %s' % (where, errs[:2]))
    await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        await run(b, False); await run(b, True)
        await b.close()
    print('ui16 OK')
asyncio.run(main())
