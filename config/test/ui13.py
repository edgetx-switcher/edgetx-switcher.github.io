# The window shown while files are read or written (open, import, save, save a copy, announcement copy):
# it stays on top until the copy is over, says not to unplug the radio, shows the file being written,
# blocks the page, then shows the result until the user closes it (OK, Enter).
import asyncio, re
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, TINY, FIXT, SHOTS, launch_args, NO_TOUR
from fakefs import FAKE_TREES, pick_dir

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def main():
    tiny = open(TINY, encoding='utf-8').read()
    yml = open(FIXT / 'model1.yml', encoding='utf-8').read()
    sd = {'/edgetx.sdcard.version': '2.12', '/MODELS/model2.yml': 'semver: 2.12.5\nheader: \n   name: "Plane"\n', '/MODELS/model1.yml': yml, '/RADIO/radio.yml': 'stickMode: 1\n', '/SOUNDS': None,
          '/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny, '/SCRIPTS/SWPAGE/Plane.txt': tiny}
    radio = {'/edgetx.sdcard.version': '2.12', '/MODELS/model1.yml': yml, '/RADIO/radio.yml': 'stickMode: 1\n', '/SOUNDS': None,
             '/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny.replace('\n', '\n# radio\n', 1)}
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1280, 'height': 860})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate('([a, r]) => { window.__sd = __tree("SD", a); window.__radio = __tree("TX15", r); __pick = __sd; }', [sd, radio])
        busy = pg.locator('#busy')
        cls = lambda: pg.evaluate('() => { const b = document.getElementById("busy"); return b ? b.className : ""; }')
        covered = lambda: pg.evaluate('() => { const e = document.elementFromPoint(innerWidth / 2, 20); return !!(e && e.closest("#busy")); }')

        # structure folder
        await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
        await pg.click('#setChange'); await pg.wait_for_selector('#pjModels'); await pg.click('#modal .omodel >> text=Plane'); await pg.wait_for_timeout(1500)

        # ---- 1. open from the structure: reading shown, nothing to answer ----
        await pg.evaluate('() => { __slowRead = 250; }')
        await pg.click('#bOpen'); await pg.wait_for_selector('#oModel', timeout=10000); await pg.click('#oModel'); await pg.wait_for_timeout(120)
        c = await cls(); t = await busy.inner_text()
        check('read' in c and 'Lecture de « SD »' in t and 'rien n’est écrit' in t, 'open: reading shown [%s]' % t.replace('\n', ' | '))
        check(await covered(), 'open: the page is covered while reading')
        await pg.screenshot(path=f'{SHOTS}/130_busy_read.png')
        await pg.wait_for_selector('#modal.open', timeout=10000)
        check('open' not in await cls(), 'open: reading window gone once the list is read')
        await pg.click('#modal .omodel >> text=TinyWhoop'); await pg.wait_for_timeout(100)
        check('Lecture' in await busy.inner_text(), 'open: the file being read is shown')
        await pg.wait_for_function('() => !document.getElementById("busy").classList.contains("open")', timeout=10000)
        await pg.evaluate('() => { __slowRead = 0; }')
        await pg.wait_for_timeout(300)
        check(await pg.locator('#stage').count() == 1, 'open: file opened')

        # ---- 2. save a copy to the radio, slowly: the window stays, warns, shows the files, blocks the page ----
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(150)
        await pg.click('.key >> nth=0'); await pg.wait_for_timeout(150)
        await pg.locator('#insp input.in').first.fill('ARMB'); await pg.wait_for_timeout(250)
        await pg.evaluate('() => { __pick = __radio; __slowRead = 15; }')
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300)
        await pick_dir(pg)
        for _ in range(60):
            if 'TX15' in (await busy.inner_text() if await busy.count() else ''): break
            await pg.wait_for_timeout(10)
        t = await busy.inner_text()
        check('Lecture de « TX15 »' in t, 'copy: reading of the destination shown first')
        await pg.wait_for_selector('#modal.open', timeout=20000); await pg.wait_for_timeout(200)
        check('Exporter une copie dans « TX15 »' in await pg.locator('#modal').inner_text(), 'copy: confirmation once read')
        await pg.evaluate('() => { __slowRead = 0; __slow = 120; }')
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(200)
        c = await cls(); t = await busy.inner_text()
        check('write' in c and 'Écriture sur « TX15 »' in t, 'copy: writing shown [%s]' % c)
        check('Ne débranchez pas la radio' in t, 'copy: warning not to unplug the radio')
        check(re.search(r'Fichier \d+ sur \d+ : ', t), 'copy: file number and name shown [%s]' % t.replace('\n', ' | '))
        check(await covered(), 'copy: the page is covered while writing')
        await pg.screenshot(path=f'{SHOTS}/131_busy_write.png')
        n0 = await pg.evaluate('document.querySelectorAll("#modal.open").length')
        await pg.keyboard.press('Control+s'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(100)
        check(await pg.evaluate('document.querySelectorAll("#modal.open").length') == n0 and 'write' in await cls(), 'copy: keys do nothing while writing')
        unload = await pg.evaluate('() => { const e = new Event("beforeunload", {cancelable:true}); window.dispatchEvent(e); return e.defaultPrevented; }')
        check(unload, 'copy: leaving the page is questioned while writing')
        seen = []
        for _ in range(200):
            c = await cls(); t = await busy.inner_text()
            m = re.search(r'Fichier (\d+) sur (\d+)', t)
            if m: seen.append(int(m.group(1)))
            if 'done' in c: break
            await pg.wait_for_timeout(60)
        check(len(set(seen)) >= 2 and seen == sorted(seen), 'copy: the file number goes up %r' % sorted(set(seen)))
        check('done' in c, 'copy: done')
        t = await busy.inner_text()
        check('Terminé' in t and 'Copie enregistrée dans « TX15 »' in t and 'éjectez-la avant de la débrancher' in t and 'BACKUP' in t, 'copy: result, backup and eject advice [%s]' % t.replace('\n', ' | '))
        await pg.screenshot(path=f'{SHOTS}/132_busy_done.png')
        await pg.wait_for_timeout(1500)
        check('done' in await cls(), 'copy: the result stays until closed')
        check('ARMB' in await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")'), 'copy: written')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(150)
        check('open' not in await cls(), 'copy: Enter closes the result')
        check(await pg.evaluate('document.querySelectorAll("#modal.open").length') == 0, 'copy: Enter did nothing else')

        # ---- 3. a failed write: said in the same window ----
        await pg.locator('#insp input.in').first.fill('ARMC'); await pg.wait_for_timeout(250)
        before = await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")')
        await pg.evaluate('() => { __slow = 0; __failOn = "TinyWhoop.txt"; }')
        await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
        await pg.locator('#wsPlaces .xdest', has_text='TX15').click(); await pg.wait_for_selector('#modal.open'); await pg.wait_for_timeout(300)
        await pg.click('#modal button.pri')
        await pg.wait_for_function('() => document.getElementById("busy").classList.contains("fail")', timeout=10000)
        t = await busy.inner_text()
        check('Écriture interrompue' in t and 'remis comme avant' in t and 'éjectez' not in t, 'failure: said, files put back [%s]' % t.replace('\n', ' | '))
        check(await pg.evaluate('__txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt")') == before, 'failure: radio file as before')
        await pg.screenshot(path=f'{SHOTS}/133_busy_fail.png')
        await pg.click('#busyOk'); await pg.wait_for_timeout(150)
        check('open' not in await cls(), 'failure: OK closes')

        # ---- 4. Save (the file of the structure): the window too ----
        await pg.evaluate('() => { __slow = 80; }')
        await pg.keyboard.press('Control+s'); await pg.wait_for_selector('#modal.open'); await pg.wait_for_timeout(300)
        await pg.click('#modal button.pri'); await pg.wait_for_timeout(60)
        check('write' in await cls() and 'Écriture sur « SD' in await busy.inner_text(), 'save: writing shown')
        await pg.wait_for_function('() => document.getElementById("busy").classList.contains("done")', timeout=10000)
        check('Sauvegardé' in await busy.inner_text(), 'save: result shown')
        await pg.click('#busyOk'); await pg.wait_for_timeout(150)
        check('ARMC' in await pg.evaluate('__txt(__sd, "/SCRIPTS/SWPAGE/TinyWhoop.txt")'), 'save: written')

        # ---- 5. Import from the radio: reading shown ----
        await pg.evaluate('() => { __slow = 0; __slowRead = 300; }')
        await pg.click('#bOpen'); await pg.wait_for_selector('#modal.open'); await pg.wait_for_timeout(200)
        await pg.click('#iFrom'); await pg.wait_for_timeout(300)
        await pg.locator('#wsPlaces .xdest', has_text='TX15').click(); await pg.wait_for_timeout(120)
        t = await busy.inner_text()
        check('read' in await cls() and 'Lecture de « TX15 »' in t and 'rien n’est écrit' in t, 'import: reading shown [%s]' % t.replace('\n', ' | '))
        await pg.wait_for_selector('#modal.open', timeout=10000)
        check('open' not in await cls(), 'import: reading window gone before the question')
        await pg.keyboard.press('Escape')

        check(not errs, 'no page error %r' % errs)
        await b.close()
    print('ui13 OK')

asyncio.run(main())
