"""Step A of the editor: EdgeTX Switcher Config name, compact status + Import / Export, export guard (file changed
elsewhere), help behind "?", large text, keyboard shortcuts, guided tour, group handles (narrow layout) and the
long-press grouping gesture."""
import sys as _s, os as _o; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__)))
from fakefs import BUSY_AUTO, msg
import asyncio, re
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, TINY, SHOTS, launch_args, NO_TOUR

# an in-memory file handle (File System Access), so that Import / Export can be checked without a real disk
FAKE_FS = r'''
window.__fs = {text: '', name: 'TinyWhoop.txt', writes: 0};
const __mk = () => ({kind:'file', get name(){ return __fs.name; }, queryPermission: async () => 'granted', requestPermission: async () => 'granted',
  getFile: async () => new File([__fs.text], __fs.name, {type:'text/plain'}),
  createWritable: async () => { let buf = ''; return {write: async (b) => { buf = typeof b === 'string' ? b : await b.text(); }, close: async () => { __fs.text = buf; __fs.writes++; }}; }});
window.showOpenFilePicker = async () => [__mk()];
delete window.showSaveFilePicker; delete window.showDirectoryPicker;
'''

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def main():
    tiny = open(TINY, encoding='utf-8').read()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []

        # ---- 1. name, guided tour (first visit only), compact status ----
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 900})
        await ctx.add_init_script(FAKE_FS); await ctx.add_init_script(BUSY_AUTO)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        check(await pg.title() == 'EdgeTX Switcher Config', 'page title')
        check((await pg.locator('#brandName').inner_text()).strip() == 'EdgeTX Switcher Config', 'brand name')
        await pg.evaluate('(t) => { __fs.text = t; }', tiny)
        await pg.click('text=Ouvrir mon fichier'); await pg.wait_for_timeout(1200)
        check(await pg.locator('.tour').count() == 1, 'tour shown on first visit')
        check('Étape 1 sur 3' in await pg.locator('.tbub').inner_text(), 'tour step 1')
        await pg.screenshot(path=f'{SHOTS}/60_tour1.png')
        await pg.click('.tbub >> text=Suivant'); await pg.wait_for_timeout(350)
        await pg.screenshot(path=f'{SHOTS}/61_tour2.png')
        await pg.click('.tbub >> text=Suivant'); await pg.wait_for_timeout(350)
        check('Étape 3 sur 3' in await pg.locator('.tbub').inner_text(), 'tour step 3')
        await pg.screenshot(path=f'{SHOTS}/62_tour3.png')
        await pg.click('.tbub >> text=Terminer'); await pg.wait_for_timeout(200)
        check(await pg.locator('.tour').count() == 0, 'tour closed')
        await pg.reload(); await pg.wait_for_timeout(1500)
        check(await pg.locator('.tour').count() == 0, 'tour not shown again')
        if not await pg.locator('#app').is_visible():
            await pg.evaluate('(t) => { __fs.text = t; }', tiny)
            await pg.click('text=Ouvrir mon fichier'); await pg.wait_for_timeout(800)
        check(await pg.locator('#bCheck').get_attribute('aria-label') == 'Prêt pour la radio', 'status: ready (aria-label)')
        check((await pg.locator('#bCheck').inner_text()).strip() == '', 'status: compact, no long label')
        check((await pg.locator('#bSave .lbl').inner_text()).strip() == 'Sauvegarder · Exporter', 'Save · Export button')
        check((await pg.locator('#bOpen').inner_text()).strip() == 'Ouvrir · Importer', 'one button for Open and Import')
        await pg.click('#bOpen'); await pg.wait_for_timeout(300)
        m = await pg.locator('#modal').inner_text()
        check('Change le fichier de travail' in m and 'Garde le fichier de travail' in m and await pg.locator('#modal .oicard.open #oOpen').count() == 1 and await pg.locator('#modal .oicard.imp #iHere').count() == 1, 'open and import: two separate cards, each with its effect')
        await pg.screenshot(path=f'{SHOTS}/63b_open_import.png')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f'{SHOTS}/63_bar.png', clip={'x': 700, 'y': 0, 'width': 740, 'height': 70})

        # ---- 2. Import: same file, then a file changed on the card ----
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#iHere'); await pg.wait_for_timeout(400)
        check('identique' in await msg(pg), 'import: identical file')
        await pg.evaluate("() => { __fs.text = __fs.text.replace(/\\n$/, '') + '\\n# added on the radio\\n'; }")
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#iHere'); await pg.wait_for_timeout(400)
        txt = await pg.locator('#modal').inner_text()
        check('diffère' in txt and re.search(r'\d ligne', txt), 'import: difference shown (%s)' % re.sub(r'\s+', ' ', txt)[:90])
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(600)
        check('Importé' in await msg(pg), 'import: done')
        await pg.keyboard.press('h'); await pg.wait_for_timeout(500)
        hist = await pg.locator('#modal').inner_text()
        check('Importé' in hist and 'Ouvert' in hist, 'history: opened version kept, imported version added')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 3. Export guard: the file changed elsewhere since the last exchange ----
        await pg.click('#stagebar .seg >> text=EDITION'); await pg.wait_for_timeout(200)
        await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { __fs.text = __fs.text + '\\n# changed by another tool\\n'; }")
        await pg.keyboard.press('Control+s'); await pg.wait_for_timeout(500)
        mt = await pg.locator('#modal').inner_text(); check('modifié ailleurs' in mt, 'export: changed elsewhere detected [%s]' % mt[:200])
        await pg.screenshot(path=f'{SHOTS}/64_changed.png')
        w0 = await pg.evaluate('__fs.writes')
        await pg.click('#modal >> text=Exporter quand même'); await pg.wait_for_timeout(700)
        if await pg.locator('#modal.open').count(): await pg.click('#modal button.pri'); await pg.wait_for_timeout(200)
        check(await pg.evaluate('__fs.writes') == w0 + 1, 'export anyway: written once')
        check('changed by another tool' not in await pg.evaluate('__fs.text'), 'export anyway: file replaced')
        await pg.keyboard.press('h'); await pg.wait_for_timeout(500)
        check('Remplacé par un export' in await pg.locator('#modal').inner_text(), 'history: replaced content kept')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        w1 = await pg.evaluate('__fs.writes')
        await pg.keyboard.press('Control+s'); await pg.wait_for_timeout(600)
        check(not await pg.locator('#modal.open').count(), 'export: no warning after our own export')
        check(await pg.evaluate('__fs.writes') == w1 and 'déjà à jour' in await msg(pg), 'second save: already up to date, nothing written')

        # ---- 4. help behind "?", help always visible, large text ----
        nq = await pg.locator('#insp .qbtn').count()
        check(nq >= 5, 'general settings: %d help buttons' % nq)
        hb = pg.locator('#insp .hbox').first
        check(await hb.is_hidden(), 'help hidden by default')
        await pg.locator('#insp .qbtn').first.click(); await pg.wait_for_timeout(150)
        check(await hb.is_visible() and 'Voir : Manuel' in await hb.inner_text(), 'help opened, with manual part')
        await pg.screenshot(path=f'{SHOTS}/65_help.png')
        fs0 = await pg.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)")
        await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(400)
        await pg.click('.dlg >> text=Grands caractères'); await pg.wait_for_timeout(150)
        await pg.click('.dlg >> text=Aides toujours visibles'); await pg.wait_for_timeout(250)
        await pg.screenshot(path=f'{SHOTS}/66_tool.png')
        await pg.click('.dlg footer >> text=Fermer'); await pg.wait_for_timeout(500)
        fs1 = await pg.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)")
        check(await pg.evaluate("document.documentElement.hasAttribute('data-big')") and fs1 > fs0 * 1.15, 'large text (%.1f -> %.1f px)' % (fs0, fs1))
        check(await pg.locator('#insp .hbox').count() >= 5 and await pg.locator('#insp .hbox').first.is_visible(), 'help always visible')
        await pg.screenshot(path=f'{SHOTS}/67_big.png')
        await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(400)
        await pg.click('.dlg >> text=Grands caractères'); await pg.wait_for_timeout(150)
        await pg.click('.dlg >> text=Aides toujours visibles'); await pg.wait_for_timeout(150)
        await pg.click('.dlg footer >> text=Fermer'); await pg.wait_for_timeout(400)

        # ---- 5. keyboard shortcuts ----
        await pg.keyboard.press('?'); await pg.wait_for_timeout(300)
        check('Raccourcis clavier' in await pg.locator('#modal').inner_text(), 'shortcut list (?)')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await pg.keyboard.press('s'); await pg.wait_for_timeout(200)
        check(await pg.locator('#stagebar .seg button.on').inner_text() == 'SIMULATION', 'S: simulation')
        await pg.keyboard.press('e'); await pg.wait_for_timeout(200)
        check(await pg.locator('#stagebar .seg button.on').inner_text() == 'EDITION', 'E: edition')
        await pg.keyboard.press('PageDown'); await pg.wait_for_timeout(250)
        check(await pg.locator('.navitem.page.on').get_attribute('aria-label') == 'Page 2', 'PageDown: page 2')
        await pg.keyboard.press('3'); await pg.wait_for_timeout(250)
        check('SW3' in await pg.locator('#insp').inner_text(), 'digit: button selected')
        await pg.keyboard.press('Escape'); await pg.keyboard.press('PageUp'); await pg.wait_for_timeout(250)
        check(await pg.locator('.navitem.page.on').get_attribute('aria-label') == 'Page 1', 'PageUp: page 1')

        # ---- 6. tour again from the tool settings ----
        await pg.click('#bTool'); await pg.wait_for_timeout(300)
        await pg.click('.dlg >> text=Revoir la visite guidée'); await pg.wait_for_timeout(500)
        check(await pg.locator('.tour').count() == 1, 'tour again')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        check(await pg.locator('.tour').count() == 0, 'tour closed with Esc')
        await ctx.close()

        # ---- 7. long-press grouping on a new file, then handles ----
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_FS); await ctx.add_init_script(BUSY_AUTO)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.click('text=Nouveau fichier'); await pg.wait_for_timeout(300)
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(600)
        async def spans():
            return await pg.evaluate("[...document.querySelectorAll('#strip .bub.grp')].map(e => e.style.gridColumn.replace(/\\s/g, ''))")
        check(await spans() == [], 'new file: no group')
        key = pg.locator('#strip .key').nth(0); bb = await key.bounding_box()
        await pg.mouse.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2); await pg.mouse.down(); await pg.wait_for_timeout(900); await pg.mouse.up()
        await pg.wait_for_timeout(300)
        check('gp' in (await pg.get_attribute('#strip', 'class')).split(), 'long press: grouping started')
        check('Coche verte' in await pg.locator('#striphelp').inner_text() and 'Échap' in await pg.locator('#striphelp').inner_text(), 'grouping help')
        check(await pg.locator('#strip .key').nth(0).locator('.gpok').count() == 1 and await pg.locator('#strip .gpok').count() == 1, 'green check inside the starting key only')
        await pg.locator('#strip .key').nth(1).click(); await pg.wait_for_timeout(250)
        check(await spans() == ['1/span2'], 'SW2 added: %s' % await spans())
        await pg.locator('#strip .key').nth(2).click(); await pg.wait_for_timeout(250)
        check(await spans() == ['1/span3'], 'SW3 added')
        await pg.screenshot(path=f'{SHOTS}/68_longpress.png')
        await pg.locator('#strip .key').nth(4).click(); await pg.wait_for_timeout(250)
        check('voisine' in await msg(pg) and await spans() == ['1/span3'], 'far key refused')
        await pg.locator('#strip .key').nth(2).click(); await pg.wait_for_timeout(250)
        check(await spans() == ['1/span2'], 'edge key taken out')
        await pg.locator('#strip .key').nth(0).click(); await pg.wait_for_timeout(250)
        check('gp' not in (await pg.get_attribute('#strip', 'class')).split(), 'starting key ends grouping')
        check(await pg.locator('#strip .gpok').count() == 0, 'check gone once confirmed')
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(200)
        check(await spans() == [], 'undo: the whole grouping is one step')
        # Esc cancels the grouping not yet confirmed; Enter confirms it
        async def longpress(i):
            bb = await pg.locator('#strip .key').nth(i).bounding_box()
            await pg.mouse.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2); await pg.mouse.down(); await pg.wait_for_timeout(900); await pg.mouse.up()
            await pg.wait_for_timeout(300)
        await longpress(0)
        await pg.locator('#strip .key').nth(1).click(); await pg.wait_for_timeout(1700)
        await pg.locator('#strip .key').nth(2).click(); await pg.wait_for_timeout(250)
        check(await spans() == ['1/span3'], 'grouping in progress')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
        check(await spans() == [] and 'gp' not in (await pg.get_attribute('#strip', 'class')).split(), 'Esc cancels the whole grouping')
        await longpress(0)
        await pg.locator('#strip .key').nth(1).click(); await pg.wait_for_timeout(250)
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(250)
        check(await spans() == ['1/span2'] and 'gp' not in (await pg.get_attribute('#strip', 'class')).split(), 'Enter confirms the grouping')
        await pg.locator('#strip .key').nth(2).click(); await pg.wait_for_timeout(200)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        check(await spans() == ['1/span2'], 'Esc after confirming changes nothing')
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(200)
        await longpress(0)
        await pg.locator('#strip .key').nth(1).click(); await pg.wait_for_timeout(250)
        await pg.locator('#strip .key').nth(2).click(); await pg.wait_for_timeout(1600)
        await pg.locator('#strip .key').nth(0).click(); await pg.wait_for_timeout(250)
        check(await spans() == ['1/span3'] and 'gp' not in (await pg.get_attribute('#strip', 'class')).split(), 'back to SW1-SW3 for the handle checks')
        print('DBG', await pg.evaluate("document.querySelector('#strip').className + ' | ' + [...document.querySelectorAll('#strip .bub')].map(e=>e.className+':'+e.children.length).join(' ; ')"))
        # handles: hidden until hover / selection
        await pg.keyboard.press('Escape'); await pg.mouse.move(5, 300); await pg.wait_for_timeout(300)
        hd = pg.locator('#strip .bub.grp .hd.r')
        check(await hd.evaluate('e => getComputedStyle(e).opacity') == '0', 'handle hidden at rest')
        kb = await pg.locator('#strip .key').nth(3).bounding_box(); await pg.mouse.move(kb['x'] + kb['width'] / 2, kb['y'] + kb['height'] / 2); await pg.wait_for_timeout(300)
        check(float(await hd.evaluate('e => getComputedStyle(e).opacity')) > 0.5, 'handles shown when hovering the row')
        hb = await hd.bounding_box(); check(hb['width'] >= 36, 'wide grip (%d px)' % hb['width'])
        gb = await pg.locator('#strip .grid').bounding_box(); col = gb['width'] / 6
        await pg.mouse.move(hb['x'] + hb['width'] / 2, hb['y'] + hb['height'] / 2); await pg.mouse.down()
        await pg.mouse.move(gb['x'] + col * 4.5, hb['y'] + hb['height'] / 2, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(300)
        check(await spans() == ['1/span5'], 'handle drag to SW5: %s' % await spans())
        await ctx.close()

        # ---- 8. phone: narrow columns put the handles under the row ----
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_FS); await ctx.add_init_script(BUSY_AUTO)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate('(t) => { __fs.text = t; }', tiny)
        await pg.click('text=Ouvrir mon fichier'); await pg.wait_for_timeout(900)
        await pg.click('#stagebar .seg >> text=EDITION'); await pg.wait_for_timeout(300)
        check('narrow' in (await pg.get_attribute('#strip', 'class')).split(), 'phone: narrow layout')
        g = pg.locator('#strip .bub.grp').first
        if await g.count():
            col = int((await g.evaluate('e => e.style.gridColumn')).split('/')[0])
            await pg.locator('#strip .key').nth(col - 1).tap(); await pg.wait_for_timeout(300)
            hd = pg.locator('#strip .bub.on .hd').first
            if await hd.count():
                hb = await hd.bounding_box(); kb = await pg.locator('#strip .key').first.bounding_box()
                check(hb['y'] > kb['y'] + kb['height'] * 0.6, 'phone: handle under the keys')
        await pg.screenshot(path=f'{SHOTS}/69_phone.png')
        await ctx.close()
        await b.close()
        check(not errs, 'no page error %s' % errs)
    print('ui6 OK')

asyncio.run(main())
