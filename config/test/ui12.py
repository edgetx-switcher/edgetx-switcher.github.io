# 0.9.2: one button to open or import; copying a button or a status cell by long press and drag
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, SHOTS, FIXT, TINY, launch_args, NO_TOUR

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
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        texts = lambda: pg.locator('#strip .key .kt').all_inner_texts()
        async def center(loc):
            bb = await loc.bounding_box(); return bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2
        async def drag(src, dst=None, via=None, hold=900):
            x, y = await center(src)
            await pg.mouse.move(x, y); await pg.mouse.down(); await pg.wait_for_timeout(hold)
            await pg.mouse.move(x + 20, y + 20, steps=4)
            if via is not None:
                vx, vy = await center(via); await pg.mouse.move(vx, vy, steps=8); await pg.wait_for_timeout(900)
            if dst is not None:
                dx, dy = await center(dst() if callable(dst) else dst); await pg.mouse.move(dx, dy, steps=10); await pg.wait_for_timeout(200)
        # 1. same page: SW4 (L10, in a group) onto SW1 of the same group: refused until the outputs differ
        before = await texts()
        await drag(pg.locator('#strip .key').nth(3), pg.locator('#strip .key').nth(0))
        check(await pg.locator('#pdov .cpframe.src').count() == 1 and await pg.locator('#pdov .cpframe.tgt').count() == 1 and await pg.locator('#pdov .pdsvg').count() == 1, 'dragging: red frames on the source and the target, red arrow')
        await pg.screenshot(path=f'{SHOTS}/97_copy_drag.png')
        await pg.mouse.up(); await pg.wait_for_timeout(400)
        m = await pg.locator('#modal').inner_text()
        check('Copier le bouton' in m and 'SW4 de la page 1' in m and 'SW1 de la page 1' in m, 'release: confirmation with the source and the target')
        check(await pg.locator('#modal .cpouts .outrow').count() == 0 and 'Sorties du bouton copié : L10' in m, 'outputs left empty, those of the source shown')
        check(not any('£' in v or '=' in v for v in await pg.eval_on_selector_all('#modal input', 'l => l.map(x => x.value)')), 'nothing to type as code')
        await pg.click('#cpTake'); await pg.wait_for_timeout(200)
        check(await pg.locator('#modal .cpouts .outrow input').first.input_value() == '10', 'outputs of the copied button taken in one click')
        m = await pg.locator('#modal').inner_text()
        check(await pg.locator('#modal footer .btn.pri').is_disabled() and 'Impossible de valider' in m, 'a group with two identical outputs: Copy refused')
        await pg.screenshot(path=f'{SHOTS}/98_copy_dialog.png')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        check(await texts() == before, 'Esc: nothing changed')
        # again, with other outputs: accepted with Enter
        await drag(pg.locator('#strip .key').nth(3), pg.locator('#strip .key').nth(0)); await pg.mouse.up(); await pg.wait_for_timeout(400)
        await pg.click('#cpAddGV'); await pg.wait_for_timeout(150)
        g = pg.locator('#modal .cpouts .outrow input')
        check(await g.count() == 2, 'a global variable added (group RADIO: one value): %d fields' % await g.count())
        await g.nth(1).fill('90'); await g.nth(1).press('Tab'); await pg.wait_for_timeout(200)
        check(not await pg.locator('#modal footer .btn.pri').is_disabled(), 'valid outputs: Copy allowed')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        t1 = await texts()
        check(t1[0] == 'MODVOL_1' and t1[3] == 'MODVOL_1', 'Enter: SW1 takes the copied button: %r' % t1)
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        check(await texts() == before, 'one undo restores it')
        # 2. to another page: held over the thumbnail of page 3, the page opens
        await drag(pg.locator('#strip .key').nth(1), lambda: pg.locator('#strip .key').nth(5), via=pg.locator('#navlist .navitem.page').nth(2))
        check(await pg.locator('#navlist .navitem.page.on .ptitle').inner_text() == 'LEDS2', 'held over page 3: it opens during the drag')
        await pg.mouse.up(); await pg.wait_for_timeout(400)
        m = await pg.locator('#modal').inner_text()
        check('SW2 de la page 1' in m and 'SW6 de la page 3' in m and 'déjà' in m, 'other page: source, target, replaced settings said')
        check(not await pg.locator('#modal footer .btn.pri').is_disabled(), 'outputs left empty: accepted (the button drives nothing)')
        await pg.click('#modal footer .btn.pri'); await pg.wait_for_timeout(400)
        check((await texts())[5] == 'MOT_60%', 'copied to page 3')
        # 3. to the Footer menu: held over its chip
        await pg.click('#navlist .navitem.page >> nth=0'); await pg.wait_for_timeout(300)
        await drag(pg.locator('#strip .key').nth(2), lambda: pg.locator('#strip .key').nth(2), via=pg.locator('.mchip[data-view=footer]'))
        await pg.mouse.up(); await pg.wait_for_timeout(400)
        check('SW3 du menu Footer' in await pg.locator('#modal').inner_text(), 'to the Footer menu')
        await pg.click('#cpAddL'); await pg.wait_for_timeout(150); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        check(await pg.locator('.mchip[data-view=footer]').get_attribute('aria-pressed') == 'true' and (await texts())[2] == 'MOT_100%', 'copied into the Footer menu')
        # 4. a status cell on the screen: S1 onto S6
        await pg.click('#navlist .navitem.page >> nth=0'); await pg.wait_for_timeout(300)
        cv = pg.locator('#scr'); bb = await cv.bounding_box()
        # two rows of three cells at the bottom of the screen: S1 top left, S6 bottom right
        x1, y1 = bb['x'] + bb['width'] / 6, bb['y'] + bb['height'] * 0.74
        x6, y6 = bb['x'] + bb['width'] * 5 / 6, bb['y'] + bb['height'] * 0.91
        await pg.mouse.move(x1, y1); await pg.mouse.down(); await pg.wait_for_timeout(900)
        await pg.mouse.move(x6, y6, steps=12); await pg.wait_for_timeout(200); await pg.mouse.up(); await pg.wait_for_timeout(400)
        m = await pg.locator('#modal').inner_text()
        check('Copier la case' in m and 'case S1' in m and 'case S6' in m, 'status cell: confirmation')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        check('S6' in await pg.locator('#toast').inner_text(), 'cell copied: %r' % await pg.locator('#toast').inner_text())
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        # 5. the copy fits its target: the padlock moves, an option the target cannot take is left out
        ctx2 = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 950})
        await ctx2.add_init_script(NO_TOUR); await ctx2.add_init_script('delete window.showOpenFilePicker;')
        await ctx2.add_init_script("localStorage.setItem('etxm.radio', JSON.stringify('TX15'))")
        pg = await ctx2.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        async with pg.expect_file_chooser() as fc:
            await pg.click('text=Ouvrir mon fichier')
        await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('.mchip[data-view=footer]'); await pg.wait_for_timeout(300)
        await drag(pg.locator('#strip .key').nth(4), pg.locator('#strip .key').nth(2)); await pg.mouse.up(); await pg.wait_for_timeout(400)
        m = await pg.locator('#modal').inner_text()
        check('Le cadenas (LOCK) passe sur cette touche' in m and 'SW5 du menu Footer' in m and not await pg.locator('#modal footer .btn.pri').is_disabled(), 'padlock: moved from the source, copy allowed')
        # pictogram and colours: chosen, never typed
        vals = await pg.eval_on_selector_all('#modal input', 'l => l.map(x => x.value)')
        check(not any('£' in v for v in vals) and 'UNLOCK' in m and await pg.locator('#modal .cptxt .chip').count() == 1, 'pictogram shown as a chip, no £P£ code in a field')
        await pg.click('#modal .cptxt button:has(svg)'); await pg.wait_for_timeout(200)
        check(await pg.locator('#modal .cppick .pickgrid button').count() >= 20, 'pictogram picker opened in the copy window')
        await pg.screenshot(path=f'{SHOTS}/99b_copy_picto.png')
        await pg.click('#modal .cppick .pickgrid button[aria-label=ARROW_R]'); await pg.wait_for_timeout(200)
        check(await pg.locator('#modal.open').count() == 1 and 'ARROW_R' in await pg.locator('#modal .cptxt .chip').inner_text(), 'pictogram picked, copy window still open')
        await pg.locator('#modal .cpcol').nth(0).locator('button[title$="(GREEN)"]').click(); await pg.wait_for_timeout(200)
        check(await pg.locator('#modal .cpcol >> nth=0 >> button.on').count() == 1, 'colour picked in the palette')
        await pg.screenshot(path=f'{SHOTS}/99_copy_lock.png')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD); await pg.click('text=Afficher le texte du fichier'); await pg.wait_for_timeout(300)
        txt = await pg.input_value('#textview textarea'); ftr = txt.split('\n[FOOTER_MENU]')[-1]
        l3 = [l for l in ftr.splitlines() if l.startswith('SW3')]; l5 = [l for l in ftr.splitlines() if l.startswith('SW5')]
        check(l3 and l3[0].rstrip().endswith('LOCK') and l5 and 'LOCK,' not in l5[0] and not l5[0].rstrip().endswith('LOCK'), 'padlock now on SW3 only: %r %r' % (l3, l5))
        check('£P£ARROW_R£P£' in l3[0] and 'GREEN' in l3[0], 'picked pictogram and colour written: %r' % l3)
        check(await pg.locator('#bCheck.err, #bCheck .err').count() == 0, 'no error after the move')
        await pg.click('#navlist .navitem.page >> nth=2'); await pg.wait_for_timeout(300)
        await drag(pg.locator('#strip .key').nth(4), lambda: pg.locator('#strip .key').nth(3), via=pg.locator('.mchip[data-view=footer]')); await pg.mouse.up(); await pg.wait_for_timeout(400)
        m = await pg.locator('#modal').inner_text()
        check('devient un bouton normal (non temporaire)' in m and 'BLINK' not in m and not await pg.locator('#modal footer .btn.pri').is_disabled(), 'a normal button copied onto a temporary key: the key becomes normal, blinking kept: %r' % m[-300:])
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        # a temporary button copied onto a normal key of the Footer: the key becomes temporary
        await pg.click('.mchip[data-view=footer]'); await pg.wait_for_timeout(300)
        await drag(pg.locator('#strip .key').nth(0), pg.locator('#strip .key').nth(1)); await pg.mouse.up(); await pg.wait_for_timeout(400)
        m = await pg.locator('#modal').inner_text()
        check('devient temporaire (MOMENTARY)' in m and not await pg.locator('#modal footer .btn.pri').is_disabled(), 'a temporary button copied onto a normal key: the key becomes temporary')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD); await pg.click('text=Afficher le texte du fichier'); await pg.wait_for_timeout(300)
        txt = await pg.input_value('#textview textarea'); ftr = txt.split('\n[FOOTER_MENU]')[-1]
        g = [l.replace(' ', '') for l in ftr.splitlines() if l.startswith('GROUP')]
        check('GROUP=SW2:MOMENTARY' in g and 'GROUP=SW4:MOMENTARY' not in g and 'GROUP=SW1:MOMENTARY' in g, 'Footer types written: %r' % g)
        b5 = [l for l in ftr.splitlines() if l.startswith('SW4')]
        check(b5 and 'BLINK' in b5[0], 'blinking kept on the copy: %r' % b5)
        # a temporary button copied onto a page: a normal button there
        await pg.click('.mchip[data-view=footer]'); await pg.wait_for_timeout(300)
        await drag(pg.locator('#strip .key').nth(5), lambda: pg.locator('#strip .key').nth(1), via=pg.locator('#navlist .navitem.page >> nth=1')); await pg.mouse.up(); await pg.wait_for_timeout(400)
        m = await pg.locator('#modal').inner_text()
        check('Une page n’a pas de bouton temporaire' in m and not await pg.locator('#modal footer .btn.pri').is_disabled(), 'a temporary button copied onto a page: a normal button')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        check(not errs, 'no page error %r' % errs)
        await b.close()
    print('ui12 OK')

asyncio.run(main())
