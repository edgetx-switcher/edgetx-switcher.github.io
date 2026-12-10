# Phone (0.7.7): names of the stage-bar switches just above them, keys and bubbles also under the general settings
# and the status table, long help behind a short title and a "?", top bar that fits in large text (gear and quit
# included), "New file" in the open menu, quit with confirmation, tool settings (help behind "?", screen sizes drawn
# only on demand, update check), and a preview that no longer rebuilds its letters at every drawing
import asyncio, json
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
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
        rows = await pg.evaluate("() => [...document.querySelectorAll('#stagebar .togrow')].map(l => { const s = l.querySelector('span').getBoundingClientRect(), i = l.querySelector('input').getBoundingClientRect(); return [l.textContent, s.bottom, i.top, Math.abs((s.left + s.right) / 2 - (i.left + i.right) / 2)]; })")
        check(len(rows) == 3, 'three switches in simulation: Footer, Audio, Armé (%r)' % [r[0] for r in rows])
        check(all(0 <= r[2] - r[1] <= 3 and r[3] < 6 for r in rows), 'each name sits right above its switch, centred (%r)' % rows)
        await pg.screenshot(path=f'{SHOTS}/200_toggles.png')

        # ---- 2. help: a short title and a "?" ----
        cap = pg.locator('#caption')
        check((await cap.inner_text()).strip().startswith('Simulation'), 'simulation: short title under the screen')
        check(not await cap.locator('.hbox').is_visible(), 'its long help stays hidden')
        await cap.locator('.qbtn').click(); await pg.wait_for_timeout(150)
        check(await cap.locator('.hbox').is_visible() and 'touches 1 à 6' in (await cap.locator('.hbox').inner_text()).lower(), 'the "?" opens the long help')
        await pg.click('#stagebar .seg >> text=EDITION'); await pg.wait_for_timeout(250)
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

        # ---- 5. quit: confirmation, draft kept, the page asks to close ----
        await pg.evaluate("() => { window.__closed = 0; window.close = () => { window.__closed++; }; }")
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(200)
        await pg.locator('#insp input.in').first.fill('QUITX'); await pg.wait_for_timeout(200)
        top = lambda: pg.locator('#app').evaluate('(e) => e.scrollTo(0, 0)')
        await top(); await pg.wait_for_timeout(150)
        await pg.click('#bQuit'); await pg.wait_for_timeout(300)
        txt = await pg.locator('#modal').inner_text()
        check('Quitter EdgeTX Switcher Config' in txt and 'brouillon' in txt, 'quit asks first, and says the changes are kept as a draft')
        await pg.click('#modal footer >> text=Annuler'); await pg.wait_for_timeout(200)
        check(await pg.evaluate('window.__closed') == 0, 'cancel: nothing closes')
        await top(); await pg.wait_for_timeout(150)
        await pg.click('#bQuit'); await pg.wait_for_timeout(300); await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(700)
        draft = json.loads(await pg.evaluate("localStorage.getItem('etxm.draft')") or 'null')
        check(await pg.evaluate('window.__closed') == 1 and draft and 'QUITX' in draft['text'], 'confirmed: the draft is saved, then the page asks to close')
        check('ne laisse pas la page se fermer' in await pg.locator('#toast').inner_text(), 'a page that cannot close says what to do')

        # ---- 6. tool settings: help behind "?", screen sizes on demand, update check ----
        await top(); await pg.wait_for_timeout(150)
        await pg.click('#bTool'); await pg.wait_for_timeout(400)
        m = pg.locator('#modal')
        check(await m.locator('h2.qh .qbtn').count() >= 6, 'sections: their long help is behind a "?" next to the title')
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
        await pg.click('#bTool'); await pg.wait_for_timeout(400)
        await m.locator('#bUpd').click(); await pg.wait_for_timeout(500)
        check(len(seen) == 1 and '9.9.9' in await m.locator('.updout').inner_text() and await m.locator('#bUpdGo').count() == 1, 'a newer version: said, with "Mettre à jour maintenant"')
        app_ver = await pg.evaluate("document.querySelector('#aboutVer').textContent.match(/Config (\\d+\\.\\d+\\.\\d+)/)[1]")
        ver['v'] = app_ver
        await m.locator('#bUpd').click(); await pg.wait_for_timeout(500)
        check('dernière version' in await m.locator('.updout').inner_text(), 'same version: "Vous avez la dernière version"')
        check(len(seen) == 2, 'one request per press, none otherwise (%d)' % len(seen))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 7. the preview keeps its letters: no canvas created while it animates ----
        await pg.click('#stagebar .seg >> text=SIMULATION'); await pg.wait_for_timeout(600)
        n = await pg.evaluate("""async () => { let n = 0; const ce = document.createElement.bind(document);
            document.createElement = (t, o) => { if (String(t).toLowerCase() === 'canvas') n++; return ce(t, o); };
            await new Promise(r => setTimeout(r, 1500)); document.createElement = ce; return n; }""")
        check(n <= 2, 'simulation running 1.5 s: letters drawn once and kept (%d canvas created)' % n)
        await pg.close()

        # ---- 8. large text: the whole top bar fits, gear and quit included ----
        ctx2 = await b.new_context(locale='fr-FR', viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx2.add_init_script(NO_TOUR)
        await ctx2.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
        await ctx2.add_init_script("localStorage.setItem('etxm.prefs', JSON.stringify({big:true}))")
        pg = await opened(ctx2, URL, errs)
        for sel in ('#bOpen', '#bHist', '#bUndo', '#bRedo', '#bCheck', '#bSave', '#bClose', '#bTool', '#bQuit'):
            bb = await pg.locator(sel).bounding_box()
            check(bb and bb['x'] >= 0 and bb['x'] + bb['width'] <= 412.5 and bb['width'] >= 30, 'large text: %s inside the screen (%r)' % (sel, bb and round(bb['x'] + bb['width'])))
        await pg.screenshot(path=f'{SHOTS}/203_big_top.png')
        check(not errs, 'no page error %r' % errs)
        await b.close()

asyncio.run(main())
print('ui20 OK')
