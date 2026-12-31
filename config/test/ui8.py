# 0.10.0 Save · Export: the project saved (0.24.0: always a whole set); Export a copy to (another EdgeTX tree) with the whole set,
# tree checks, confirmation, zipped backups (5 kept), safe writing (read back, put back on a failure), install / update
# of the script; the working place (structure) saved with its set; the model of a destination completed when the
# editor has none; models of a place with and without buttons file; pages; journal.
import asyncio, base64, io, re, zipfile
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, TINY, FIXT, SHOTS, REF, launch_args, NO_TOUR
VER = re.search(r'M\.VERSION\s*=\s*"([^"]+)"', open(REF / 'SCRIPTS' / 'SWPAGE' / 'swlib.lua', encoding='utf-8').read()).group(1)

import lone
from fakefs import FAKE_TREES, BUSY_AUTO, msg, place_with, pick_dir

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def main():
    tiny = open(TINY, encoding='utf-8').read()
    yml = open(FIXT / 'model1.yml', encoding='utf-8').read()
    radio = {'/edgetx.sdcard.version': '2.12\n', '/MODELS/model1.yml': yml, '/RADIO/radio.yml': 'semver: 2.12.5\n', '/SOUNDS': None,
             '/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny.replace('\n', '\n# old copy on the radio\n', 1), '/SCRIPTS/SWPAGE/swlib.lua': 'M.VERSION = "0.6.9"\n',
             '/SCRIPTS/SWPAGE/BACKUP/TinyWhoop_20200101-000000.zip': 'x', '/SCRIPTS/SWPAGE/BACKUP/TinyWhoop_20200102-000000.zip': 'x',
             '/SCRIPTS/SWPAGE/BACKUP/TinyWhoop_20200103-000000.zip': 'x', '/SCRIPTS/SWPAGE/BACKUP/TinyWhoop_20200104-000000.zip': 'x',
             '/SCRIPTS/SWPAGE/BACKUP/TinyWhoop_20200105-000000.zip': 'x', '/SCRIPTS/SWPAGE/BACKUP/Other_20200101-000000.zip': 'x'}
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(BUSY_AUTO)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate('(r) => { window.__radio = __tree("TX15", r); window.__usb = __tree("USB", {}); __usb.c.set("TX15", __radio); }', radio)
        modal = lambda: pg.locator('#modal').inner_text()
        async def ready():
            await pg.wait_for_selector('#wsList, #wsAllSame, #wsStop', timeout=20000); await pg.wait_for_timeout(200)
        async def edit_label(v):
            await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(150)
            await pg.click('.key >> nth=0'); await pg.wait_for_timeout(150)
            inp = pg.locator('#insp input.in').first; await inp.fill(v); await pg.wait_for_timeout(250)

        # ---- 1. a project of the computer: Save ----
        await place_with(pg, 'PC', {'/edgetx.sdcard.version': '2.12\n', '/MODELS/model1.yml': yml, '/RADIO/radio.yml': 'semver: 2.12.5\n', '/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny})
        await pg.click('#bSave'); await pg.wait_for_timeout(300)
        m = await modal()
        check('Sauvegarder' in m and 'Exporter une copie sous' in m and 'Sauvegarde complète' in m, 'export menu: three choices')
        await pg.screenshot(path=f'{SHOTS}/80_export_menu.png'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        async def save(): await pg.keyboard.press('Control+s'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300); await pg.click('#modal button.pri'); await pg.wait_for_timeout(1000)
        await edit_label('ARMX'); await save()
        pc = await pg.evaluate('__txt(__pc, "/SCRIPTS/SWPAGE/TinyWhoop.txt")')
        check('ARMX' in pc and 'Sauvegardé' in await msg(pg), 'Save: written in the project, read back')
        await pg.keyboard.press('Control+s'); await ready(); check('déjà identique' in await modal(), 'Save: unchanged, nothing written'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 2. Export a copy: wrong folders first ----
        await pg.evaluate('() => { __pick = __get(__radio, "/SCRIPTS"); }')
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(300)   # no recent place yet: the window of the system at once
        m = await modal()
        check('Dossier non reconnu' in m and 'sous-dossier « SCRIPTS »' in m, 'copy: a subfolder is refused, with the reason')
        await pg.screenshot(path=f'{SHOTS}/81_tree_sub.png')
        await pg.evaluate('() => { __pick = __usb; }')
        await pg.click('#modal >> text=Choisir un autre dossier'); await pg.wait_for_timeout(500)
        check('« TX15 »' in await modal() and 'choisissez celui-ci' in await modal(), 'copy: the folder above is refused, the right one named')
        await pg.evaluate('() => { __pick = __radio; }')
        await pg.click('#modal >> text=Choisir un autre dossier'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        m = await modal()
        check('Exporter une copie dans « TX15 »' in m, 'copy: confirmation for the destination')
        check('EdgeTX 2.12' in m, 'copy: EdgeTX version of the destination')
        check('remplacé' in await pg.locator('#wsList [data-ws=txt]').inner_text(), 'copy: settings file listed as replaced')
        check('0.6.9 → ' + VER in await pg.locator('#wsList [data-ws=pkg]').inner_text(), 'copy: script updated 0.6.9 → ' + VER)
        check('/MODELS/model1.yml' in m, 'copy: the model listed')
        check('BACKUP' in m, 'copy: backup announced')
        await pg.screenshot(path=f'{SHOTS}/82_copy_confirm.png')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(1200)
        r = await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")')
        check(r == pc, 'copy: radio file = saved file')
        check(re.search(r'M\.VERSION\s*=\s*"' + re.escape(VER) + '"', await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/swlib.lua")')), 'copy: script updated')
        check(await pg.evaluate('!!__get(__radio, "/WIDGETS/SwPage/main.lua") && !!__get(__radio, "/SCRIPTS/FUNCTIONS/swpage.lua") && !!__get(__radio, "/SCRIPTS/SWPAGE/LANG/FR/messages.txt")'), 'copy: widget, engine and languages installed')
        check(not await pg.evaluate('!!__get(__radio, "/SCRIPTS/FUNCTIONS/annonc.lua")'), 'copy: no model-specific script invented')
        bk = await pg.evaluate('__ls(__radio, "/SCRIPTS/SWPAGE/BACKUP")')
        mine = [n for n in bk if n.startswith('TinyWhoop_')]
        check(len(mine) == 5 and 'tinywhoop_20200101-000000.zip' not in [x.lower() for x in mine] and 'Other_20200101-000000.zip' in bk, 'backups: 5 kept, the oldest removed, others untouched: %r' % bk)
        new = sorted(mine)[-1]
        z = zipfile.ZipFile(io.BytesIO(base64.b64decode(await pg.evaluate('(n) => __b64(__radio, "/SCRIPTS/SWPAGE/BACKUP/" + n)', new))))
        check(z.testzip() is None and sorted(z.namelist()) == ['SCRIPTS/SWPAGE/TinyWhoop.txt', 'SCRIPTS/SWPAGE/swlib.lua'], 'backup zip valid with the replaced files: %r' % z.namelist())
        check('# old copy on the radio' in z.read('SCRIPTS/SWPAGE/TinyWhoop.txt').decode(), 'backup zip holds the old content')
        check('Copie enregistrée' in await msg(pg), 'copy: done')
        await edit_label('ARMY'); await save()
        check('ARMY' in await pg.evaluate('__txt(__pc, "/SCRIPTS/SWPAGE/TinyWhoop.txt")') and 'ARMY' not in await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")'), 'after the copy, Save still writes the project only')

        # ---- 3. recent place ----
        await pg.evaluate('() => { __pick = null; }')
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
        check(await pg.locator('#wsPlaces .xdest').count() == 1 and 'TX15' in await pg.locator('.xdest').inner_text() and 'EdgeTX 2.12' in await pg.locator('.xdest').inner_text(), 'recent place listed')
        await pg.screenshot(path=f'{SHOTS}/83_export_recent.png')
        await pg.click('.xdest'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        check('déjà en version ' + VER in await pg.locator('#wsList [data-ws=pkg]').inner_text(), 'copy: script already up to date, said')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(900)
        check('ARMY' in await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")'), 'copy to the recent place written')

        # ---- 4. nothing to write ----
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('.xdest'); await ready()
        check('déjà identique' in await modal(), 'copy: everything already the same, nothing written')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 5. a write that fails: everything put back ----
        before = await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")')
        await edit_label('ARMZ')
        await pg.evaluate('() => { __failOn = "TinyWhoop.txt"; }')
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('.xdest'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(900)
        check('Écriture interrompue' in await msg(pg), 'failed write reported')
        check(await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")') == before, 'failed write: the file put back as it was')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 6. a tree without this model: said; cancel writes nothing ----
        await pg.evaluate('() => { window.__other = __tree("OTHER", {"/MODELS/model2.yml": "semver: 2.12.5\\nheader: \\n   name: \\"Plane\\"\\n", "/RADIO/radio.yml": "x"}); __pick = __other; }')
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300); await pick_dir(pg); await pg.wait_for_selector('#xnAsk'); check(await pg.locator('#xnAdd').count() == 1 and await pg.locator('#xnRepl').count() == 1, 'copy: the radio has not this model: added, or in the place of another one: asked'); await pg.click('#xnAdd'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        m = await modal()
        check('installé en version ' + VER in await pg.locator('#wsList [data-ws=pkg]').inner_text() and 'Version d’EdgeTX inconnue' in m, 'copy: install said, unknown EdgeTX version said')
        await pg.click('#modal >> text=Annuler'); await pg.wait_for_timeout(300)
        check(await pg.evaluate('__ls(__other, "/")') == ['MODELS', 'RADIO'], 'cancel: nothing written on the other tree')

        # ---- 7. forget a place ----
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
        n0 = await pg.locator('.xdest').count()
        await pg.locator('.xforget[title="Oublier cette destination"]').first.click(); await pg.wait_for_timeout(300)
        check(await pg.locator('.xdest').count() == n0 - 1, 'place forgotten')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 8. structure as working place: chosen in the tool settings, Save writes the set there ----
        await pg.evaluate('([t, y]) => { window.__struct = __tree("SD-PC", {"/edgetx.sdcard.version": "2.12", "/MODELS/model1.yml": y, "/RADIO/radio.yml": "x", "/SCRIPTS/SWPAGE/TinyWhoop.txt": t}); __pick = __get(__struct, "/MODELS"); }', [tiny, yml])
        await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
        await pg.click('#setChange'); await pg.wait_for_timeout(500)
        if await pg.locator('#modal footer button', has_text='Continuer').count(): await pg.click('#modal footer button >> text=Continuer'); await pg.wait_for_timeout(600)
        check('sous-dossier « MODELS »' in await modal(), 'project: a subfolder is refused too')
        await pg.evaluate('() => { __pick = __struct; }')
        await pg.click('#modal >> text=Choisir un autre dossier'); await pg.wait_for_timeout(1200)
        check(await pg.locator('#fname').input_value() == 'TinyWhoop' and not await pg.locator('#dirty').is_visible(), 'project chosen, its only set opened, nothing to save')
        await edit_label('ARMS')
        await pg.click('#bSave'); await pg.wait_for_timeout(300)
        check('SD-PC' in await pg.locator('#wsPlaceNow').inner_text(), 'Save: the project shown')
        await pg.click('#xSave'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        check('Sauvegarder dans « SD-PC »' in await modal() and 'BACKUP' in await modal(), 'Save: confirmation, backup announced')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(1200)
        check('ARMS' in await pg.evaluate('__txt(__struct, "/SCRIPTS/SWPAGE/TinyWhoop.txt")'), 'Save in the working place written')
        bk = await pg.evaluate('__ls(__struct, "/SCRIPTS/SWPAGE/BACKUP")')
        check(bk and len(bk) == 1, 'Save: the replaced buttons file zipped in the working place')
        check(await pg.evaluate('!!__get(__struct, "/SCRIPTS/SWPAGE/swlib.lua")'), 'Save: EdgeTX Switcher installed in the working place too')

        # ---- 8b. root of a USB drive ("\\" on Windows), other EdgeTX version, renamed place ----
        await pg.evaluate('([n, f]) => { window.__drv = __tree(n, f); __pick = __drv; }', ['\\', {'/edgetx.sdcard.version': '2.11', '/MODELS/model1.yml': 'header: \n   name: "TinyWhoop"\n', '/RADIO/radio.yml': 'x'}])
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300); await pick_dir(pg); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        m = await modal()
        check('Exporter une copie dans « Lecteur USB (racine) »' in m, 'drive root shown as a USB drive')
        check('votre structure (« SD-PC ») indique EdgeTX 2.12, la destination (« Lecteur USB (racine) ») EdgeTX 2.11' in m, 'version difference names both places')
        await pg.click('#modal >> text=Annuler'); await pg.wait_for_timeout(300)
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
        await pg.locator('.xdrow', has_text='Lecteur USB').first.locator('.xforget[title="Renommer cette destination"]').click(); await pg.wait_for_timeout(300)
        await pg.fill('#modal input.in', 'TX15'); await pg.click('#modal button.pri'); await pg.wait_for_timeout(400)
        check('TX15' in await pg.locator('.xdest b').all_inner_texts(), 'place renamed')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 9. folders that are not recognised: used anyway on request; SWPAGE folder refused; structure without RADIO ----
        await pg.evaluate('() => { window.__plain = __tree("Sauvegardes", {"/notes.txt": "x"}); __pick = __plain; }')
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300); await pick_dir(pg); await pg.wait_for_timeout(600)
        m = await modal()
        check('ne ressemble pas' in m and 'Utiliser quand même' in m, 'plain folder: warned, can be used anyway')
        await pg.click('#modal footer button >> text=Utiliser quand même'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        check('utilisé comme racine' in await modal() and '/SCRIPTS/SWPAGE/TinyWhoop.txt' in await modal(), 'plain folder used as root: path shown')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(1200)
        check(await pg.evaluate('!!__get(__plain, "/SCRIPTS/SWPAGE/TinyWhoop.txt") && !!__get(__plain, "/MODELS/model1.yml") && !!__get(__plain, "/WIDGETS/SwPage/main.lua")'), 'plain folder: the whole set written, laid out as on a card')
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('.xdest >> text=Sauvegardes'); await ready()
        check('utilisé comme racine' in await modal() or 'déjà identique' in await modal(), 'remembered as used anyway: no question again')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await pg.evaluate('() => { window.__sw = __tree("SWPAGE", {}); __pick = __sw; }')
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300); await pick_dir(pg); await pg.wait_for_timeout(600)
        check('sous-dossier « SWPAGE »' in await modal(), 'SWPAGE folder: refused like a subfolder (the whole set needs the root)')
        await pg.click('#modal >> text=Annuler'); await pg.wait_for_timeout(300)
        await pg.evaluate('() => { window.__cmp = __tree("Companion", {"/MODELS/m.yml": "x", "/SCRIPTS": null, "/SOUNDS": null, "/THEMES": null}); __pick = __cmp; }')
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300); await pick_dir(pg); await ready()
        check('Exporter une copie dans « Companion »' in await modal(), 'structure without RADIO nor version file: recognised')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 10. pages: swap, move, duplicate (Ctrl), always confirmed ----
        names = lambda: pg.locator('#navlist .navitem.page .ptitle').all_inner_texts()
        n0 = await names()
        await pg.evaluate('__drag(0, 2, false, "over")'); await pg.wait_for_timeout(150)
        check(await pg.locator('.navitem.page.dragsrc').count() == 1 and await pg.locator('.navitem.page.droptgt').count() == 1, 'drag: dragged and target pages framed')
        check(await pg.locator('#pdov .pdbadge').inner_text() == '⇄' and await pg.locator('#pdov svg > path').count() == 2, 'drag: swap sign between the two pages')
        await pg.screenshot(path=f'{SHOTS}/84_page_swap.png')
        await pg.evaluate('__drag(0, 2, false, "drop")'); await pg.wait_for_timeout(300)
        m = await modal()
        check('Que faire de la page 1 « %s », déposée sur la page 3 « %s »' % (n0[0], n0[2]) in m, 'drop: choice asked [%s]' % m[:120])
        check('Dupliquer après la page 3' in m and 'Seulement déplacer en position 3' in m and 'Intervertir' in m, 'drop: move, duplicate and swap offered')
        check(await pg.locator('#pdov .pdbadge').count() == 0, 'drop: signs removed')
        await pg.click('#modal >> text=Annuler'); await pg.wait_for_timeout(300)
        check(await names() == n0, 'cancel: pages unchanged')
        await pg.evaluate('__drag(0, 2)'); await pg.wait_for_timeout(300); await pg.click('#modal button.pri'); await pg.wait_for_timeout(400)
        n1 = await names()
        check(n1[0] == n0[2] and n1[2] == n0[0] and n1[1] == n0[1], 'swap done: %r' % n1)
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        check(await names() == n0, 'swap undone')
        await pg.evaluate('__drag(0, 2)'); await pg.wait_for_timeout(300); await pg.click('#modal >> text=Seulement déplacer en position 3'); await pg.wait_for_timeout(400)
        check(await names() == [n0[1], n0[2], n0[0]] + n0[3:], 'move only: page inserted at position 3')
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        await pg.evaluate('__drag(1, 3, true, "over")'); await pg.wait_for_timeout(150)
        check(await pg.locator('#pdov .pdbadge').inner_text() == '+' and await pg.locator('.navitem.page.dropcopy').count() == 1, 'Ctrl-drag: "+" sign')
        await pg.screenshot(path=f'{SHOTS}/85_page_dup.png')
        await pg.evaluate('__drag(1, 3, true, "drop")'); await pg.wait_for_timeout(300)
        check('Dupliquer la page 2 « %s » et placer la copie après la page 4' % n0[1] in await modal(), 'Ctrl-drop: duplicate asked')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(400)
        n2 = await names()
        check(len(n2) == len(n0) + 1 and n2[4] == n0[1] + ' 2', 'duplicate placed after page 4: %r' % n2)
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        # without Ctrl: "Duplicate after page 3" offered on release
        await pg.evaluate('__drag(0, 2)'); await pg.wait_for_timeout(300); await pg.click('#modal >> text=Dupliquer après la page 3'); await pg.wait_for_timeout(400)
        n3 = await names()
        check(len(n3) == len(n0) + 1 and n3[3] == n0[0] + ' 2' and n3[:3] == n0[:3], 'release: duplicate after page 3: %r' % n3)
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        # onto "Add a page": duplicated at the end at once, no question (the button is brought into view first, as a finger would see it)
        await pg.evaluate("() => { const a = document.querySelector('#navlist .navitem.addpage:not(.reuse)'); a.scrollIntoView({block:'center'}); }"); await pg.wait_for_timeout(100)
        await pg.evaluate('''(stage) => { const it = document.querySelectorAll('#navlist .navitem.page'), add = document.querySelector('#navlist .navitem.addpage:not(.reuse)'), dt = new DataTransfer();
          const ev = (el, type) => { const r = el.getBoundingClientRect(); el.dispatchEvent(new DragEvent(type, {bubbles:true, cancelable:true, dataTransfer:dt, clientX:r.left + r.width / 2, clientY:r.top + r.height / 2})); };
          if (stage !== 'drop'){ ev(it[0], 'dragstart'); ev(add, 'dragenter'); ev(add, 'dragover'); }
          if (stage !== 'over'){ ev(add, 'drop'); ev(it[0], 'dragend'); } }''', 'over'); await pg.wait_for_timeout(150)
        check(await pg.locator('#navlist .navitem.addpage.droptgt').count() == 1 and await pg.locator('#pdov .pdbadge').inner_text() == '+' and 'Dupliquer à la fin' in await pg.locator('#pdov').inner_text(), 'onto "Add a page": "+" sign and "Duplicate at the end"')
        await pg.screenshot(path=f'{SHOTS}/85b_page_dup_end.png')
        await pg.evaluate('''() => { const it = document.querySelectorAll('#navlist .navitem.page'), add = document.querySelector('#navlist .navitem.addpage:not(.reuse)'), dt = new DataTransfer();
          add.dispatchEvent(new DragEvent('drop', {bubbles:true, cancelable:true, dataTransfer:dt})); it[0].dispatchEvent(new DragEvent('dragend', {bubbles:true, dataTransfer:dt})); }'''); await pg.wait_for_timeout(400)
        check(await pg.locator('#modal').count() == 0 or not await pg.locator('#modal').is_visible(), 'onto "Add a page": no question')
        n4 = await names()
        check(len(n4) == len(n0) + 1 and n4[-1] == n0[0] + ' 2' and n4[:-1] == n0, 'onto "Add a page": copy at the end: %r' % n4)
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        check(await names() == n0, 'duplicate at the end undone')
        await pg.evaluate('__drag(1, 3, true)'); await pg.wait_for_timeout(300); await pg.click('#modal button.pri'); await pg.wait_for_timeout(400)
        check(await names() == n2, 'Ctrl duplicate again (state of the next steps)')

        # ---- 11. the EdgeTX model of the destination: completed, listed, verified ----
        bare = 'semver: 2.12.5\nheader: \n   name: "TinyWhoop"\n   labels: ""\nlogicalSw: \n   9:\n      func: FUNC_AND\n      def: "SA0,SB0"\n      andsw: "NONE"\n      lsPersist: 0\n      lsState: 0\n      delay: 0\n      duration: 0\nflightModeData: \n   0:\n      trim: \n         3:\n            value: 0\n            mode: 0\n      name: ""\nview: 0\n'
        radio_yml = open(FIXT / 'radio.yml', encoding='utf-8').read()
        await pg.evaluate('([b, r]) => { window.__m = __tree("TX15B", {"/edgetx.sdcard.version": "2.12", "/MODELS/model3.yml": b, "/MODELS/other.yml": "semver: 2.12.5\\nheader: \\n   name: \\"Plane\\"\\n", "/RADIO/radio.yml": r}); __pick = __m; }', [bare, radio_yml])
        async def reread():
            await pg.click('#bClose'); await pg.wait_for_timeout(300); await pg.click('#modal footer .pri'); await pg.wait_for_timeout(500); await pg.click('#wResume'); await pg.wait_for_timeout(1300)
        # the model of the working place cannot be checked (no EdgeTX version): it is never written anywhere
        await pg.evaluate('() => __set(__struct, "/MODELS/model1.yml", "header: \\n   name: \\"TinyWhoop\\"\\n")')
        await reread()
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300); await pick_dir(pg); await ready()
        check(await pg.locator('#wsStop').count() == 1 and 'ne passe pas les contrôles' in await modal() and await pg.evaluate('__txt(__m, "/MODELS/model3.yml")') == bare, 'a model of the working place that cannot be checked: not written, nothing written')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        # without a model in the set, the buttons file is copied and the model of the destination that uses it is completed
        await pg.evaluate('() => __etxTest.MV.clearSet()')
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('.xdest >> text=TX15B'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        m = await modal()
        check('/MODELS/model3.yml' in m and 'à compléter' in m and 'other.yml' not in m, 'model: only the model using this file is listed')
        check('SW1, SW2, SW3, SW4, SW5, SW6 : créé(s) en 2POS' in m and 'L11 : créé (Bistable, persistant)' in m and 'L60 : créé (Bistable, non persistant)' in m, 'model: switches and logical switches listed')
        check('lancer le script swpage' in m and 'couper l’écran tactile quand L60' in m and 'Trim des ailerons : désactivé' in m, 'model: special functions and page trim listed')
        # a logical switch set by hand cannot be driven by a button: said first, and the copy waits
        check('L10 est réglé à la main (AND)' in m and await pg.locator('#wsFix li').count() == 1 and await pg.locator('#modal button.pri').is_disabled(), 'model: hand-made L10 reported, left alone, nothing can be written')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200); check(await pg.evaluate('__txt(__m, "/MODELS/model3.yml")') == bare, 'model: nothing written')
        bare = bare.replace('   9:\n', '   19:\n'); await pg.evaluate('(b) => __set(__m, "/MODELS/model3.yml", b)', bare)
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('.xdest >> text=TX15B'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        check('réglé à la main' not in await modal() and not await pg.locator('#wsFix').count(), 'model: L20 is no business of the buttons')
        await pg.locator('.dlg').screenshot(path=f'{SHOTS}/86_model_plan.png')
        if await pg.locator('#wsRadKeep').count(): await pg.click('#wsRadKeep')   # 0.11.0: radio settings that differ: keep those of the destination
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(1200)
        y = await pg.evaluate('__txt(__m, "/MODELS/model3.yml")')
        check('func: FUNC_AND' in y and 'def: "SA0,SB0"' in y, 'model: hand-made L20 unchanged')
        check(re.search(r'   10:\n      func: FUNC_STICKY\n      def: "NONE,NONE"', y) and re.search(r'   59:\n      func: FUNC_STICKY', y), 'model: L11 and L60 written')
        check('func: PLAY_SCRIPT' in y and 'def: "swpage,1,On"' in y and 'func: DISABLE_TOUCH' in y, 'model: special functions written')
        check(re.search(r'         3:\n            value: 0\n            mode: 31', y) and 'customSwitches:' in y, 'model: aileron trim off, switches set')
        check(y.startswith('semver: 2.12.5\nheader: \n   name: "TinyWhoop"\n   labels: ""\n'), 'model: the rest untouched')
        bk = await pg.evaluate('__ls(__m, "/SCRIPTS/SWPAGE/BACKUP")')
        z = zipfile.ZipFile(io.BytesIO(base64.b64decode(await pg.evaluate('(n) => __b64(__m, "/SCRIPTS/SWPAGE/BACKUP/" + n)', bk[0]))))
        check('MODELS/model3.yml' in z.namelist() and z.read('MODELS/model3.yml').decode() == bare, 'model: old model file in the backup zip')
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('.xdest >> text=TX15B'); await ready()
        m = await modal()
        check('créé' not in m, 'model: nothing created twice')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 12. a working place with models: choose the model, new configuration for a model, model checks ----
        hand = open(FIXT / 'model1.yml', encoding='utf-8').read().replace('\r\n', '\n')
        hand = re.sub(r'   9:\n      func: FUNC_STICKY\n      def: "NONE,NONE"', '   9:\n      func: FUNC_AND\n      def: "SA0,SB0"', hand)
        plane = 'semver: 2.12.5\nheader: \n   name: "Plane"\n   labels: ""\nview: 0\n'
        await pg.evaluate('([t, a, b, r]) => { window.__s2 = __tree("SD2", {"/edgetx.sdcard.version": "2.12", "/MODELS/model1.yml": a, "/MODELS/model2.yml": b, "/RADIO/radio.yml": r, "/SCRIPTS/SWPAGE/TinyWhoop.txt": t, "/SCRIPTS/SWPAGE/Other.txt": t}); __pick = __s2; }', [tiny, hand, plane, radio_yml])
        async def cont(): 
            await pg.wait_for_timeout(300)
            if await pg.locator('#modal footer button', has_text='Continuer').count(): await pg.click('#modal footer button >> text=Continuer'); await pg.wait_for_timeout(300)
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#oPlace'); await cont(); await pg.click('#pjPick') if await pg.locator('#pjPick').count() else None; await pg.wait_for_timeout(1500); check(await pg.locator('#fname').input_value() == 'TinyWhoop', 'the model chosen on the radio is open')
        async def open_dialog():
            await pg.keyboard.press('Control+o'); await pg.wait_for_selector('#modal.open'); await pg.wait_for_timeout(250); await pg.click('#oModel'); await cont(); await pg.wait_for_selector('#pjModels'); await pg.wait_for_timeout(250)
        await open_dialog(); m = await modal()
        check('TinyWhoop' in m and 'model1.yml' in m and 'Plane' in m and 'model2.yml' in m and 'Other' not in m, 'open: the models of the project and no lone file')
        await pg.screenshot(path=f'{SHOTS}/87_open_models.png')
        await pg.click('#modal .omodel >> nth=0'); await pg.wait_for_timeout(600)
        await pg.click('#bCheck'); await pg.wait_for_timeout(500)
        d = await pg.locator('#drawer').inner_text()
        check('Modèle EdgeTX « TinyWhoop » (/MODELS/model1.yml)' in d, 'check panel: model found')
        check('Modèle EdgeTX : Page 1' in d and 'SW4' in d and 'L10 est réglé à la main (AND)' in d, 'check panel: hand-made L10 shown on the button that uses it')
        await pg.screenshot(path=f'{SHOTS}/88_check_model.png')
        check('Ressources du modèle : inters logiques' in d, 'check panel: resources counted')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('.key >> nth=0'); await pg.wait_for_timeout(200)
        await pg.click('#outAdv summary'); await pg.click('#insp >> text=Inter logique'); await pg.wait_for_timeout(300)
        nl = int(await pg.locator('#insp .outrow input[type=number]').last.input_value())
        used_model = [int(k) + 1 for k in re.findall(r'(?m)^   (\d+):\n      func:', hand)]
        check(nl not in used_model and nl not in (10, 11, 12, 60), 'new logical switch output avoids the model (L%d)' % nl)
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        await open_dialog()
        await pg.click('#modal .omodel >> text=Plane'); await pg.wait_for_selector('#pjNoTxt'); await pg.click('#modal footer .btn >> nth=1'); await pg.wait_for_timeout(1300)
        check('Plane' in await pg.locator('#fname').input_value(), 'new configuration for the model Plane')
        check(await pg.evaluate('!!__get(__s2, "/SCRIPTS/SWPAGE/Plane.txt")'), 'its settings file is made at once')
        await pg.keyboard.press('Control+s'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        m = await modal()
        check('/SCRIPTS/SWPAGE/Plane.txt' in m and '/MODELS/model2.yml' in m and 'créé' in await pg.locator('#wsList [data-ws=model]').inner_text(), 'Save: the file and its model, with what EdgeTX Switcher adds there')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(1200)
        check(await pg.evaluate('!!__get(__s2, "/SCRIPTS/SWPAGE/Plane.txt")') and 'PLAY_SCRIPT' in await pg.evaluate('__txt(__s2, "/MODELS/model2.yml")'), 'Save: file created, model completed')
        await pg.keyboard.press('Control+s'); await ready()
        check('déjà identique' in await modal(), 'Save again: everything already the same')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await pg.click('#bCheck'); await pg.wait_for_timeout(500)
        dr = await pg.locator('#drawer').inner_text()
        check('« Plane » (/MODELS/model2.yml) : prêt pour ce paramétrage' in dr.replace('\u00a0', ' ') and 'n’affiche les boutons' not in dr and 'à compléter' not in dr,
              'check panel: model completed; 0.25.0: the screen of the buttons was added with the rest, nothing more is said')

        # ---- 13. journal: dated, read only, opened from a discreet button ----
        await pg.click('#bTool'); await pg.wait_for_timeout(300)
        for _ in range(20): await pg.evaluate("document.querySelector('#hubLog').scrollTop = 0"); await pg.wait_for_timeout(40)
        lg = await pg.locator('#hub .logbox').inner_text()
        check(re.search(r'\d{4}-\d\d-\d\d \d\d:\d\d:\d\d  ', lg), 'journal: dated lines')
        check('Copie enregistrée dans' in lg and 'Exporter une copie dans' in lg and '→ Écrire dans' in lg, 'journal: messages, questions and answers kept')
        check('Écriture interrompue' in lg and await pg.locator('#hub .logbox .le').count() >= 1, 'journal: failure kept and marked')
        check('Ouvert : SD2/SCRIPTS/SWPAGE/TinyWhoop.txt' in lg, 'journal: opened files')
        check(await pg.evaluate("(() => { const r = document.querySelector('#hub').getBoundingClientRect(); return r.left === 0 && r.top === 0 && r.width === innerWidth && r.height === innerHeight; })()"), 'journal: over the whole page')
        await pg.screenshot(path=f'{SHOTS}/89_journal.png')
        await pg.click('#hubClear'); await pg.wait_for_timeout(300)
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(400)
        check('Journal vide' in await pg.locator('#hub .logbox').inner_text() or (await pg.locator('#hub .logbox').inner_text()).count('\n') <= 1, 'journal: cleared after confirmation')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        check(not errs, 'no page error %r' % errs)
        await b.close()
    print('ui8 OK')

asyncio.run(main())
