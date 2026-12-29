# 0.9.6: information window of a button (POPUP=, POPUP_TIME): set in EDITION, written in the file,
# shown over the screen in SIMULATION for POPUP_TIME seconds; version numbers shown in the tool settings
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, SHOTS, FIXT, TINY, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

POPBG = (24, 28, 36)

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
        await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
        check(await pg.locator('#bCheck').get_attribute('aria-label') == 'Prêt pour la radio', 'TinyWhoop (gear with POPUP=) accepted')
        # versions
        ver = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'VERSION')).read().strip().lstrip('v')
        tip = await pg.locator('.brand').get_attribute('title')
        check(('EdgeTX Switcher Config ' + ver) in tip and 'installe EdgeTX Switcher ' in tip, 'versions on the name of the tool: %r' % tip)
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
        check(('EdgeTX Switcher Config ' + ver) in await pg.locator('#aboutVer').inner_text(), 'versions in the tool settings')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        # EDITION: the field of a page button
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('#strip .key >> nth=1'); await pg.wait_for_timeout(300)
        await pg.fill('#inPopup', 'Moteur, coupe'); await pg.wait_for_timeout(300)
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD); await pg.click('text=Afficher le texte du fichier'); await pg.wait_for_timeout(300)
        txt = await pg.input_value('#textview textarea')
        check('POPUP=Moteur  coupe' in txt or 'POPUP=Moteur coupe' in txt, 'written in the file, comma left out')
        check(sum(1 for l in txt.splitlines() if l.startswith('SW') and 'POPUP=' in l) == 2, 'gear of the Footer keeps its window')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        # general setting
        await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(300)
        check(await pg.locator('#insp >> text=Durée des fenêtres d’information').count() == 1, 'general setting: duration of the windows')
        # SIMULATION: pressing the button shows the window over the screen, then it goes
        await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(200)
        await pg.click('#navlist .navitem.page >> nth=0'); await pg.wait_for_timeout(200)
        px = lambda: pg.evaluate('() => { const c = document.getElementById("scr"); const x = c.getContext("2d"); const d = x.getImageData(Math.floor(c.width * 0.2), Math.floor(c.height / 2), 1, 1).data; return [d[0], d[1], d[2]]; }')
        before = await px()
        await pg.click('#strip .key >> nth=1'); await pg.wait_for_timeout(400)
        on = await px()
        check(all(abs(a - b2) <= 8 for a, b2 in zip(on, POPBG)), 'window shown over the screen: %r (before %r)' % (on, before))
        await pg.screenshot(path=f'{SHOTS}/140_popup.png')
        await pg.wait_for_timeout(3300)
        off = await px()
        check(not all(abs(a - b2) <= 8 for a, b2 in zip(off, POPBG)), 'gone after 3 s: %r' % off)
        check(not errs, 'no page error %r' % errs)
        await b.close()
    print('ui14 OK')

asyncio.run(main())
