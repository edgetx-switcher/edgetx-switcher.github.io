# Phone layout: one compact top bar with every action visible, a full-screen button, the top bar always
# there, the bar of the menus only when the page is right at the top (hidden a few pixels down, not back when scrolling up mid-page, no blinking),
# the unsaved marker on the Export button
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, SHOTS, TINY, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script('delete window.showOpenFilePicker;')
        await ctx.add_init_script("localStorage.setItem('etxm.radio', JSON.stringify('TX15'))")
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        async with pg.expect_file_chooser() as fc:
            await pg.click('#wMore'); await pg.click('#wOpen')
        await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
        top = await pg.locator('header.top').bounding_box()
        check(top['height'] <= 56, 'one compact bar: %d px' % top['height'])
        for sel in ('#bOpen', '#bUndo', '#bRedo', '#bCheck', '#bSave', '#bClose', '#bFull', '#bTool'):
            bb = await pg.locator(sel).bounding_box()
            check(bb and bb['x'] >= 0 and bb['x'] + bb['width'] <= 412 + 0.5 and bb['height'] >= 34, '%s visible and large enough to touch' % sel)
        check(await pg.locator('#bFull').get_attribute('title') == 'Plein écran (sans la barre d’adresse)', 'full-screen button offered on a touch screen')
        await pg.screenshot(path=f'{SHOTS}/150_phone_top.png')
        app = pg.locator('#app')
        bars = lambda: pg.evaluate("() => [document.querySelector('header.top').offsetParent !== null, document.getElementById('menus').offsetParent !== null]")
        await app.evaluate('(e) => e.scrollTo(0, 2)'); await pg.wait_for_timeout(120)
        check(await bars() == [True, True], 'a slight bounce at the top (2 px): both bars stay')
        await app.evaluate('(e) => e.scrollTo(0, 8)'); await pg.wait_for_timeout(120)
        check(await bars() == [True, False], 'a few pixels down: the bar of the menus hides, the top bar stays')
        y8 = await app.evaluate('(e) => e.scrollTop')
        await pg.wait_for_timeout(300)
        check(await bars() == [True, False] and await app.evaluate('(e) => e.scrollTop') == y8, 'no blinking: the menus stay hidden, the page does not jump back to the top (%d)' % y8)
        for y in (150, 300, 450, 600):
            await app.evaluate('(e, y) => e.scrollTo(0, y)', y); await pg.wait_for_timeout(80)
        check(await pg.locator('header.top').is_visible() and (await pg.locator('#bMode').bounding_box())['y'] >= 0 and not await pg.locator('#menus').is_visible(), 'scrolling down: the menus stay away, the top bar and E / T stay')
        scr = await pg.locator('#scr').bounding_box()
        await pg.screenshot(path=f'{SHOTS}/151_phone_scrolled.png')
        for y in (560, 300, 40, 6):
            await app.evaluate('(e, y) => e.scrollTo(0, y)', y); await pg.wait_for_timeout(80)
        check(await bars() == [True, False], 'scrolling up mid-page: still hidden')
        await app.evaluate('(e) => e.scrollTo(0, 0)'); await pg.wait_for_timeout(120)
        check(await bars() == [True, True], 'right at the top: both bars come back')
        # unsaved marker on the Export button
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(300)
        await pg.locator('#insp input.in').first.fill('ZZ'); await pg.wait_for_timeout(300)
        mark = await pg.evaluate("() => getComputedStyle(document.getElementById('bSave'), '::after').content")
        check(mark not in ('none', 'normal', ''), 'unsaved change: marker on the Export button (%s)' % mark)
        # desktop: no full-screen button, bar unchanged
        ctx2 = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 900})
        await ctx2.add_init_script(NO_TOUR)
        pg2 = await ctx2.new_page(); await pg2.goto(URL); await pg2.wait_for_timeout(300)
        check(await pg2.locator('#bFull').is_hidden(), 'desktop with a mouse: no full-screen button')
        check(not errs, 'no page error %r' % errs)
        await b.close()
    print('ui15 OK')

asyncio.run(main())
