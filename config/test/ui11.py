# 0.9.1: linked buttons (same outputs) in SIMULATION, trims ignored when locked, key shapes and gap, pointers
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, SHOTS, FIXT, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 950})
        await ctx.add_init_script(NO_TOUR)
        await ctx.add_init_script('delete window.showOpenFilePicker;')
        await ctx.add_init_script("localStorage.setItem('etxm.radio', JSON.stringify('TX15'))")
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        async with pg.expect_file_chooser() as fc:
            await pg.click('text=Ouvrir mon fichier')
        await (await fc.value).set_files(str(FIXT / 'link_sim.txt')); await pg.wait_for_timeout(900)
        check(await pg.locator('#bCheck').get_attribute('aria-label') == 'Prêt pour la radio', 'linked buttons (page 5 SW1 and Footer SW2, L30): accepted')
        # pointers: pencil in EDIT, hand in SIMULATION
        cur = await pg.locator('#scr').evaluate('e => getComputedStyle(e).cursor')
        check(cur == 'pointer', 'SIMULATION: hand pointer (%s)' % cur)
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        cur = await pg.locator('#scr').evaluate('e => getComputedStyle(e).cursor')
        kc = await pg.locator('#strip .key >> nth=0').evaluate('e => getComputedStyle(e).cursor')
        check('url(' in cur and 'url(' in kc, 'EDIT: pencil pointer on the screen and the keys')
        await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(200)
        # linked buttons: pressing the page button lights the Footer button too
        await pg.keyboard.press('PageUp'); await pg.wait_for_timeout(300)      # page 5
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(300)
        await pg.keyboard.press('f'); await pg.wait_for_timeout(300)
        on = await pg.evaluate("(() => { const s = JSON.parse(JSON.stringify(window.__simState ? window.__simState() : null)); return s; })()")
        led = await pg.locator('#strip .key.c2 .led').get_attribute('style') or ''
        check('--led' in led, 'Footer SW2 (linked) is on too: %r' % led)
        await pg.click('#strip .key >> nth=1'); await pg.wait_for_timeout(300)
        await pg.keyboard.press('f'); await pg.wait_for_timeout(300)
        led = await pg.locator('#strip .key.c1 .led').get_attribute('style') or ''
        check('--led' not in led or 'BLACK' in led.upper() or '#000' in led, 'Footer SW2 off: the page button follows: %r' % led)
        # locked (armed, padlock closed): the trims (PAGE_NEXT = Ail+) no longer turn the pages
        await pg.locator('#armTog').click(); await pg.wait_for_timeout(300)
        t0 = await pg.locator('#navlist .navitem.page.on .ptitle').inner_text()
        await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(300)
        check('trims' in await pg.locator('#toast').inner_text(), 'locked: message about the trims')
        check(await pg.locator('#navlist .navitem.page.on .ptitle').inner_text() == t0, 'locked: page unchanged')
        await pg.locator('#armTog').click(); await pg.wait_for_timeout(300)
        await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(300)
        check(await pg.locator('#navlist .navitem.page.on .ptitle').inner_text() != t0, 'disarmed: the arrow turns the page')
        # shapes and the space in the middle (any shape)
        cls = await pg.locator('#strip').get_attribute('class')
        check('gap3' in cls and 'shape-round' in cls, 'default: round keys, space between SW3 and SW4')
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
        check('Comme la radio' not in await pg.locator('#modal').inner_text(), 'no more "like the radio"')
        check('gap3' in (await pg.locator('#shapeDemo').get_attribute('class')), 'settings example: space shown')
        await pg.click('#modal .shapepick button[data-shape=square]'); await pg.wait_for_timeout(300)
        d = await pg.locator('#shapeDemo').get_attribute('class')
        check('shape-square' in d and 'gap3' in d and 'gap3' in (await pg.locator('#strip').get_attribute('class')), 'square keys keep the space in the middle')
        await pg.locator('#modal label.togrow:has-text("Espace au centre") input').click(); await pg.wait_for_timeout(300)
        check('gap3' not in (await pg.locator('#shapeDemo').get_attribute('class')) and 'gap3' not in (await pg.locator('#strip').get_attribute('class')), 'space off: evenly spaced keys')
        await pg.screenshot(path=f'{SHOTS}/96_shapes.png')
        await pg.locator('#modal label.togrow:has-text("Espace au centre") input').click(); await pg.wait_for_timeout(200)
        await pg.click('#modal .shapepick button[data-shape=round]'); await pg.wait_for_timeout(200)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        check(not errs, 'no page error %r' % errs)
        await b.close()
    print('ui11 OK')

asyncio.run(main())
