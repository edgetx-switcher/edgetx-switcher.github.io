# Phone (0.7.7): names of the stage-bar switches just above them, keys and bubbles also under the general settings
# and the status table, long help behind a short title and a "?", top bar that fits in large text (gear and quit
# included), "New file" in the open menu, no quit on a phone, tool settings (help behind "?", screen sizes drawn
# only on demand, update check), and a preview that no longer rebuilds its letters at every drawing
import asyncio, json
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import SHOTS, TINY, launch_args, NO_TOUR, serve_dist

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def opened(ctx, URL, errs):
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(300)
    async with pg.expect_file_chooser() as fc:
        await pg.click('text=Ouvrir mon fichier')
    await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
    return pg

async def main():
    URL, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx.add_init_script(NO_TOUR)
        await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
        await ctx.add_init_script("localStorage.setItem('etxm.radio', JSON.stringify('TX15'))")
        pg = await opened(ctx, URL, errs)

        # ---- 1. stage bar: each switch has its name just above it ----
        rows = await pg.evaluate("() => [...document.querySelectorAll('#stagebar .togrow')].map(l => { const s = l.querySelector('span').getBoundingClientRect(), i = l.querySelector('input, .bip').getBoundingClientRect(); return [l.textContent, s.bottom, i.top, Math.abs((s.left + s.right) / 2 - (i.left + i.right) / 2)]; })")
        check([r[0] for r in rows] == ['Footer', 'Audio', 'Armé', 'Bips', 'Radio'], 'in simulation: Footer, Audio, Armé, the loudspeaker, Radio (%r)' % [r[0] for r in rows])
        check(all(0 <= r[2] - r[1] <= 3 and r[3] < 6 for r in rows), 'each name sits right above its switch, centred (%r)' % rows)
        await pg.screenshot(path=f'{SHOTS}/200_toggles.png')

        # ---- 2. help: a short title and a "?" ----
        cap = pg.locator('#caption')
        check((await cap.inner_text()).strip().startswith('Test'), 'test mode: short title under the screen')
        check(not await cap.locator('.hbox').is_visible(), 'its long help stays hidden')
        await cap.locator('.qbtn').click(); await pg.wait_for_timeout(150)
        check(await cap.locator('.hbox').is_visible() and 'touches 1 à 6' in (await cap.locator('.hbox').inner_text()).lower(), 'the "?" opens the long help')
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(250)
        sh = pg.locator('#striphelp')
        check((await sh.inner_text()).strip().startswith('Touches et groupes') and not await sh.locator('.hbox').is_visible(), 'edit: "Touches et groupes (?)" under the keys')
        await sh.locator('.qbtn').click(); await pg.wait_for_timeout(150)
        check('poignées' in await sh.locator('.hbox').inner_text(), 'its "?" explains the handles')

        # ---- 3. keys and bubbles under the general settings and the status table ----
        for chip, name in (('general', 'Réglages généraux'), ('status', 'Tableau d’état')):
            await pg.click('.mchip[data-view=%s]' % chip); await pg.wait_for_timeout(300)
            check(await pg.locator('#strip .key').count() == 6 and await pg.locator('#strip .bub.grp').count() >= 1, '%s: the keys of page 1 and their bubbles are shown' % name)
            check(await pg.locator('#strip .hd').count() == 0, '%s: no handle there (groups are changed on the page)' % name)
            check('Touches de la page 1' in await sh.inner_text(), '%s: short title "Touches de la page 1"' % name)
        await pg.screenshot(path=f'{SHOTS}/201_status_keys.png')
        await pg.click('#strip .key >> nth=3'); await pg.wait_for_timeout(300)
        check(await pg.locator('#strip .key.c4.on').count() == 1 and await pg.locator('#strip .hd').count() > 0, 'a key touched there opens page 1 with SW4 chosen')

        # ---- 4. "New file" sits in the open menu (no "+" in the bar) ----
        check(await pg.locator('#bNew').count() == 0, 'no separate "+" button in the bar')
        await pg.click('#bOpen'); await pg.wait_for_timeout(300)
        check(await pg.locator('#oNew').is_visible(), 'open menu: "Nouveau fichier" offered')
        await pg.click('#oNew'); await pg.wait_for_timeout(300)
        check('Partir d’un profil' in await pg.locator('#modal').inner_text(), '"Nouveau fichier" leads to the new-file questions')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 5. quit: not on a phone (Android keeps the app in memory); tested on a computer in ui21 ----
        top = lambda: pg.locator('#app').evaluate('(e) => e.scrollTo(0, 0)')
        check(not await pg.locator('#bQuit').is_visible(), 'phone: no Quit button')

        # ---- 6. tool settings: help behind "?", screen sizes on demand, update check ----
        await top(); await pg.wait_for_timeout(150)
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(400); await pg.evaluate(paths.UNFOLD)
        m = pg.locator('#modal')
        check(await m.locator('details.tset .lab .qbtn').count() >= 6, 'settings: their long help is behind a "?" next to the title')
        check(await m.locator('.hbox:visible').count() == 0, 'no long help shown at first')
        check(await m.locator('#compare canvas').count() == 0 and not await m.locator('details.cmpdet').get_attribute('open'), 'screen sizes: not drawn until asked')
        await m.locator('details.cmpdet summary').click(); await pg.wait_for_timeout(400)
        check(await m.locator('#compare canvas').count() == 4, 'opened: the four screen sizes are drawn')
        await m.locator('#bUpd').click(); await pg.wait_for_timeout(300)
        check('ne vient pas de la page officielle' in await m.locator('.updout').inner_text() and await m.locator('.updout a[href$="/releases/latest"]').count() == 1, 'a copy not from the official page: the download page is offered, nothing is fetched')
        await pg.screenshot(path=f'{SHOTS}/202_tool.png')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # update check on the official page (simulated): newer version, then same version
        await pg.evaluate("localStorage.setItem('etxm.updTest', 'true')")
        seen = []
        ver = {'v': '9.9.9'}
        async def fake(route):
            seen.append(route.request.url); await route.fulfill(status=200, content_type='application/json', body=json.dumps({'editor': ver['v']}))
        await pg.route('**/version.json*', fake)
        await top(); await pg.wait_for_timeout(150)
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(400); await pg.evaluate(paths.UNFOLD)
        await m.locator('#bUpd').click(); await pg.wait_for_timeout(500)
        check(len(seen) == 1 and '9.9.9' in await m.locator('.updout').inner_text() and await m.locator('#bUpdGo').count() == 1, 'a newer version: said, with "Mettre à jour maintenant"')
        app_ver = await pg.evaluate("document.querySelector('#aboutVer').textContent.match(/Config (\\d+\\.\\d+\\.\\d+)/)[1]")
        ver['v'] = app_ver
        await m.locator('#bUpd').click(); await pg.wait_for_timeout(500)
        check('dernière version' in await m.locator('.updout').inner_text(), 'same version: "Vous avez la dernière version"')
        check(len(seen) == 2, 'one request per press, none otherwise (%d)' % len(seen))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 7. the preview keeps its letters: no canvas created while it animates ----
        await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(600)
        n = await pg.evaluate("""async () => { let n = 0; const ce = document.createElement.bind(document);
            document.createElement = (t, o) => { if (String(t).toLowerCase() === 'canvas') n++; return ce(t, o); };
            await new Promise(r => setTimeout(r, 1500)); document.createElement = ce; return n; }""")
        check(n <= 2, 'simulation running 1.5 s: letters drawn once and kept (%d canvas created)' % n)
        await pg.close()

        # ---- 8. large text: the whole top bar fits, gear included ----
        ctx2 = await b.new_context(locale='fr-FR', viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx2.add_init_script(NO_TOUR)
        await ctx2.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
        await ctx2.add_init_script("localStorage.setItem('etxm.prefs', JSON.stringify({big:true}))")
        pg = await opened(ctx2, URL, errs)
        for sel in ('#bOpen', '#bUndo', '#bRedo', '#bCheck', '#bSave', '#bClose', '#bTool'):
            bb = await pg.locator(sel).bounding_box()
            check(bb and bb['x'] >= 0 and bb['x'] + bb['width'] <= 412.5 and bb['width'] >= 30, 'large text: %s inside the screen (%r)' % (sel, bb and round(bb['x'] + bb['width'])))
        rows = await pg.evaluate("() => [...document.querySelectorAll('#stagebar .seg, #stagebar .togrow')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.top + r.height / 2), Math.round(r.right)]; })")
        check(len(rows) == 5 and max(r[0] for r in rows) - min(r[0] for r in rows) <= 12 and max(r[1] for r in rows) <= 412, 'large text (EDIT / TEST is in the top bar): the four switches and the loudspeaker on one line (%r)' % rows)
        await pg.screenshot(path=f'{SHOTS}/203_big_top.png')
        check(not errs, 'no page error %r' % errs)
        await b.close()

asyncio.run(main())
print('ui20 OK')
