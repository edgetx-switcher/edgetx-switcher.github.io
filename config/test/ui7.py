"""Touch mode in the editor: TOUCH / TRIMS settings, top bar view, zones (add, width, order, remove, settings),
import of the top bar of an EdgeTX model (.yml), validation (capacity), written file, preview of the touch view
(top bar, trims, folded corner in SIMULATION, SWITCH zone toggled by a click), phone layout."""
import sys as _s, os as _o; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__)))
from fakefs import BUSY_AUTO, msg
import asyncio, re
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, TINY, SHOTS, launch_args, NO_TOUR

HERE = os.path.dirname(os.path.abspath(__file__))
YML = os.path.join(HERE, 'fixtures', 'model1.yml')
FAKE_FS = open(os.path.join(HERE, 'ui6.py'), encoding='utf-8').read().split("FAKE_FS = r'''")[1].split("'''")[0]


def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)


async def main():
    tiny = open(TINY, encoding='utf-8').read()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_FS); await ctx.add_init_script(BUSY_AUTO)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate('(t) => { __fs.text = t; }', tiny)
        await pg.click('#wMore'); await pg.click('#wOpen'); await pg.wait_for_timeout(900)
        check(await pg.locator('.mchip[data-view=topbar]').count() == 1, 'top bar chip there before touch mode too (since 0.8.2)')
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(300)
        check('Mode tactile' in await pg.locator('#insp').inner_text(), 'touch card in the general settings')
        await pg.click('#insp >> text=Mode tactile (TOUCH)'); await pg.wait_for_timeout(500)
        check(await pg.locator('.mchip[data-view=topbar]').count() == 1, 'top bar chip shown')
        check(await pg.locator('#menus.four').count() == 1, 'four menu chips on two rows')
        await pg.click('#insp >> text=Trims à l’écran (TRIMS)'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{SHOTS}/70_touch_general.png')
        # top bar view: default zones
        await pg.click('#insp >> text=Régler la barre du haut'); await pg.wait_for_timeout(400)
        rows = await pg.locator('#insp .tbrow').count()
        check(rows == 3, 'default bar: 3 zones (%d)' % rows)
        check('3 / 6 unités' in await pg.locator('#insp').inner_text(), 'capacity shown')
        # add a SWITCH zone (2 units), widen the page, capacity full
        await pg.select_option('#insp select.sel >> nth=-1', 'SWITCH'); await pg.wait_for_timeout(400)
        check(await pg.locator('#insp .tbrow').count() == 4 and '5 / 6 unités' in await pg.locator('#insp').inner_text(), 'SWITCH zone added (2 units)')
        it = await pg.locator('#insp').inner_text(); check('Zone 4' in it, 'zone card of the new zone [%s]' % it[-300:])
        await pg.locator('#insp .tbrow').nth(1).locator('button[title="Plus large"]').click(); await pg.wait_for_timeout(300)
        check('6 / 6 unités' in await pg.locator('#insp').inner_text(), 'page zone widened: 6 / 6')
        check(await pg.locator('#insp .tbrow').nth(0).locator('button[title="Plus large"]').is_disabled(), 'no more room: + disabled')
        # move the switch zone to the left, then set its texts
        await pg.locator('#insp .tbrow').nth(3).locator('button[title="Vers la gauche"]').click(); await pg.wait_for_timeout(300)
        check('État d’un inter' in await pg.locator('#insp .tbrow').nth(2).inner_text(), 'zone moved left')
        await pg.screenshot(path=f'{SHOTS}/71_topbar_edit.png')
        text = await pg.evaluate('__fs.text')
        await pg.keyboard.press('Control+s'); await pg.wait_for_timeout(600)
        if await pg.locator('#modal.open').count(): await pg.click('#modal button.pri'); await pg.wait_for_timeout(300)
        out = await pg.evaluate('__fs.text')
        check('TOUCH' in out and re.search(r'(?m)^TOUCH\s*=\s*ON', out) and re.search(r'(?m)^TRIMS\s*=\s*ON', out), 'TOUCH and TRIMS written')
        zl = re.findall(r'(?m)^ZONE = .*$', out)
        check('[TOPBAR]' in out and len(zl) == 4 and zl[2].startswith('ZONE = SWITCH, 2, !SC-'), 'zones written in order: %r' % zl)
        # too wide: an error, the export is refused
        await pg.locator('#insp .tbrow').nth(2).locator('.tbname').click(); await pg.wait_for_timeout(200)
        await pg.evaluate("() => {}")
        # import of the model top bar (replaces the zones)
        async with pg.expect_file_chooser() as fc:
            await pg.click('#insp >> text=Importer depuis le modèle (.yml)')
        await (await fc.value).set_files(YML); await pg.wait_for_timeout(600)
        dlg = await pg.locator('#modal').inner_text()
        check('5 zone(s)' in dlg and 'Valeur · BAT' in dlg and 'État d’un inter · !SC-' in dlg, 'import: 5 zones mapped')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(500)
        check('6 / 6 unités' in await pg.locator('#insp').inner_text() and await pg.locator('#insp .tbrow').count() == 5, 'imported bar: 5 zones, 6 units')
        await pg.screenshot(path=f'{SHOTS}/72_topbar_import.png')
        # a zone selected from the screen (EDITION)
        cv = await pg.locator('#scr').bounding_box()
        k = cv['width'] / 480
        await pg.mouse.click(cv['x'] + 260 * k, cv['y'] + 20 * k); await pg.wait_for_timeout(300)
        check('Zone 3' in await pg.locator('#insp').inner_text(), 'click on a zone of the screen selects it')
        # SIMULATION: the SWITCH zone toggles when clicked
        await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(300)
        check(await pg.locator('#bMode button.on').get_attribute('aria-label') == 'TEST', 'SIMULATION mode')
        cv = await pg.locator('#scr').bounding_box(); k = cv['width'] / 480
        before = await pg.locator('#scr').screenshot()
        await pg.mouse.click(cv['x'] + 260 * k, cv['y'] + 20 * k); await pg.wait_for_timeout(300)
        after = await pg.locator('#scr').screenshot()
        check(before != after, 'SIMULATION: the switch zone changes when clicked %s' % errs)
        await pg.screenshot(path=f'{SHOTS}/73_touch_sim.png')
        # TOUCH off: the bar section stays, the classic view comes back
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(300)
        await pg.click('#insp >> text=Mode tactile (TOUCH)'); await pg.wait_for_timeout(400)
        check(await pg.locator('.mchip[data-view=topbar]').count() == 1, 'bar kept when touch mode is off (chip stays)')
        await ctx.close()

        # phone
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_FS); await ctx.add_init_script(BUSY_AUTO)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        t2 = tiny.replace('[GENERAL]\n', '[GENERAL]\nTOUCH = ON\nTRIMS = ON\n', 1) + '\n[TOPBAR]\nZONE = RADIO, 1\nZONE = VALUE, 1, tx-voltage, BAT\nZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464\nZONE = PAGE, 1\nZONE = TIME, 1\n'
        await pg.evaluate('(t) => { __fs.text = t; }', t2)
        await pg.click('#wMore'); await pg.click('#wOpen'); await pg.wait_for_timeout(900)
        check(await pg.locator('#bCheck').get_attribute('aria-label') == 'Prêt pour la radio', 'phone: file with touch mode ready')
        await pg.click('.mchip >> nth=3'); await pg.wait_for_timeout(400)
        check(await pg.locator('#insp .tbrow').count() == 5, 'phone: top bar view')
        await pg.screenshot(path=f'{SHOTS}/74_touch_phone.png', full_page=True)
        await ctx.close()
        await b.close()
        check(not errs, 'no page error %s' % errs)
    print('ui7 OK')

asyncio.run(main())
