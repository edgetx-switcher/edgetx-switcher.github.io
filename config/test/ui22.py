# Computer and phone (0.7.9), from the feedback on 0.7.8:
#  - computer: the menus Global, Footer, État, Barre at the top of the right column (the column they act on), same
#    pictograms, short names; on a phone and in a narrow window they stay above the pages;
#  - "Sauvegarder · Exporter" (like "Ouvrir · Importer"), "Exporter une copie sous…" in its menu;
#  - orange dot on Save · Export when there is something to save, on a computer too, gone once saved;
#  - quit without changes: closes at once, no question;
#  - top bar always fits (1024 to 1600 px, normal and large text): nothing overlaps, every button inside;
#  - round and square keys stay round and square (they were oval in large text), in the row and in the example.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import SHOTS, TINY, launch_args, NO_TOUR, serve_dist

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

NO_PICK = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;'

async def open_tiny(pg, URL):
    await pg.goto(URL); await pg.wait_for_timeout(300)
    async with pg.expect_file_chooser() as fc:
        await pg.click('text=Ouvrir mon fichier')
    await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)

TOP_OK = '''() => { const top = document.querySelector('.top'), R = e => e.getBoundingClientRect(), out = [];
  const vis = [...document.querySelectorAll('.top .brand, .top .fname, .top>#bMode, .top .acts>*')].filter(e => e.offsetParent && R(e).width > 0);
  for (const e of vis){ const r = R(e); if (r.left < -1 || r.right > innerWidth + 1) out.push((e.id || e.className) + ' outside');
    if (e.scrollWidth > e.clientWidth + 1 && e.tagName === 'BUTTON') out.push(e.id + ' text cut'); }
  const br = document.querySelector('.top .brand'); if (br.offsetParent && br.scrollWidth > br.clientWidth + 1) out.push('name of the tool cut'); if (innerWidth > 700 && Math.max(...vis.map(e => R(e).right)) > innerWidth - 3) out.push('against the edge');
  for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++){ const a = R(vis[i]), b = R(vis[j]);
    if (vis[i].contains(vis[j]) || vis[j].contains(vis[i])) continue;
    if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.push((vis[i].id || vis[i].className) + ' over ' + (vis[j].id || vis[j].className)); }
  return out; }'''

KEYS_SHAPE = '''(sel) => [...document.querySelectorAll(sel + ' .key .cap')].map(e => { const r = e.getBoundingClientRect(); return Math.round(r.width / r.height * 100) / 100; })'''

async def main():
    URL, srv = serve_dist()
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1400, 'height': 900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await open_tiny(pg, URL)

        # ---- 1. menus at the top of the right column ----
        names = await pg.evaluate("() => [...document.querySelectorAll('#insp > .menus .mchip')].map(e => e.innerText.trim())")
        check(names == ['Global', 'Footer', 'État', 'Barre'], 'computer: menus at the top of the right column, short names (Barre always there since 0.8.2) %r' % names)
        check(await pg.evaluate("() => document.querySelector('#insp').firstElementChild.classList.contains('menus') && document.querySelectorAll('#insp .mchip svg').length === 4"), 'first in the column, with their pictograms')
        check(await pg.evaluate("() => !document.querySelector('#nav .menus')"), 'no more menus above the pages')
        await pg.click('#insp .mchip[data-view=status]'); await pg.wait_for_timeout(300)
        check(await pg.evaluate("() => document.querySelector('#insp .mchip[data-view=status]').classList.contains('on') && document.querySelector('#insp').innerText.includes('Case')") , 'État opens the status table in the column, its tab marked')
        await pg.click('#insp .mchip[data-view=general]'); await pg.wait_for_timeout(300)
        await pg.click('#insp >> text=Mode tactile (TOUCH)'); await pg.wait_for_timeout(500)
        names = await pg.evaluate("() => [...document.querySelectorAll('#insp > .menus .mchip')].map(e => e.innerText.trim())")
        check(names == ['Global', 'Footer', 'État', 'Barre'], 'touch mode on: fourth menu Barre %r' % names)
        fits = await pg.evaluate("() => { const m = document.querySelector('#insp > .menus'); return [...m.children].every(c => c.getBoundingClientRect().right <= m.getBoundingClientRect().right + 1 && c.scrollWidth <= c.clientWidth + 1); }")
        check(fits, 'the four menus fit on one line')
        await pg.screenshot(path=f'{SHOTS}/220_pc_menus.png')
        await pg.click('#insp >> text=Mode tactile (TOUCH)'); await pg.wait_for_timeout(400)
        await pg.click('#navlist .navitem.page >> nth=0'); await pg.wait_for_timeout(300)
        # narrow window: back above the pages
        await pg.set_viewport_size({'width': 900, 'height': 900}); await pg.wait_for_timeout(400)
        check(await pg.evaluate("() => !!document.querySelector('#nav > .menus') && !document.querySelector('#insp > .menus')"), 'narrow window: menus back above the pages')
        await pg.set_viewport_size({'width': 1400, 'height': 900}); await pg.wait_for_timeout(400)
        check(await pg.evaluate("() => !!document.querySelector('#insp > .menus')"), 'wide again: menus back in the right column')

        # ---- 2. names of Save · Export and its menu ----
        check((await pg.locator('#bSave .lbl').inner_text()).strip() == 'Sauvegarder · Exporter' and (await pg.locator('#bOpen .lbl').inner_text()).strip() == 'Ouvrir · Importer', 'buttons "Ouvrir · Importer" and "Sauvegarder · Exporter"')
        await pg.click('#bSave'); await pg.wait_for_timeout(300)
        m = await pg.locator('#modal').inner_text()
        check('Exporter une copie sous' in m and 'Sauvegarder une copie' not in m, 'menu: "Exporter une copie sous…"')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 3. orange dot when something is to save (file opened again: the touch mode test above changed it) ----
        await pg.evaluate("() => { localStorage.removeItem('etxm.draft'); }")
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); await open_tiny(pg, URL)
        if await pg.locator('#modal.open').count(): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        dot = "() => getComputedStyle(document.querySelector('#bSave'), '::after').content !== 'none' && getComputedStyle(document.querySelector('#bSave'), '::after').content !== 'normal' && getComputedStyle(document.querySelector('#bSave'), '::after').backgroundColor"
        check(not await pg.evaluate(dot), 'nothing changed: no dot on Save · Export')
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(200)
        await pg.locator('#insp input.in').first.fill('DOTX'); await pg.wait_for_timeout(1200)
        check(await pg.evaluate(dot) == 'rgb(245, 158, 11)', 'a change: orange dot on Save · Export, on a computer')
        await pg.locator('#bSave').screenshot(path=f'{SHOTS}/221_pc_dirty.png')
        async with pg.expect_download() as dl:
            await pg.click('#bSave'); await pg.wait_for_timeout(300)
            await pg.click('#modal #xSave')
            await pg.wait_for_timeout(400)
            if await pg.locator('#modal.open footer button.pri').count(): await pg.click('#modal footer button.pri')
        await dl.value; await pg.wait_for_timeout(500)
        check(not await pg.evaluate(dot), 'saved: the dot goes')

        # ---- 4. quit without changes: confirmed all the same (0.21.0) ----
        await pg.evaluate("() => { window.__closed = 0; window.close = () => { window.__closed++; }; }")
        await pg.click('#bQuit'); await pg.wait_for_timeout(300)
        check(await pg.evaluate('window.__closed') == 0 and 'Tout est sauvegardé' in await pg.locator('#modal').inner_text(), 'nothing to save: Quit asks all the same, and says so')
        await pg.click('#modal footer >> text="Quitter"'); await pg.wait_for_timeout(300)
        check(await pg.evaluate('window.__closed') == 1, 'confirmed: the page closes')
        await pg.wait_for_timeout(600)

        # ---- 5. top bar fits ----
        for big in (False, True):
            await pg.evaluate("(b) => { const p = JSON.parse(localStorage.getItem('etxm.prefs') || '{}'); p.big = b; localStorage.setItem('etxm.prefs', JSON.stringify(p)); }", big)
            for w in (1024, 1100, 1280, 1440, 1600):
                await pg.set_viewport_size({'width': w, 'height': 900}); await pg.reload(); await pg.wait_for_timeout(700)
                if await pg.locator('.card.resume button.pri').count():
                    await pg.click('.card.resume button.pri'); await pg.wait_for_timeout(800)
                r = await pg.evaluate(TOP_OK)
                vis = await pg.evaluate("() => ['#bOpen', '#bSave', '#bTool', '#bQuit', '#bCheck', '#bClose'].every(s => document.querySelector(s).offsetParent)")
                check(not r and vis, '%d px%s: top bar fits, nothing overlaps %s' % (w, ', large text' if big else '', r or ''))
                if w in (1100, 1600): await pg.locator('.top').screenshot(path=f'{SHOTS}/222_top_{w}{"_big" if big else ""}.png')
            full = await pg.evaluate("() => getComputedStyle(document.querySelector('#bSave .lbl')).display !== 'none'")
            short = await pg.evaluate("() => getComputedStyle(document.querySelector('#bSave .lbs')).display !== 'none'")
            check(full if not big else (full or short), '1600 px%s: %s' % (', large text' if big else '', 'full names shown' if not big else 'names shown (full or short)'))

        # ---- 6. round and square keys keep their shape ----
        for big in (True, False):
            await pg.evaluate("(b) => { const p = JSON.parse(localStorage.getItem('etxm.prefs') || '{}'); p.big = b; localStorage.setItem('etxm.prefs', JSON.stringify(p)); }", big)
            for w in (1024, 1400):
                await pg.set_viewport_size({'width': w, 'height': 900}); await pg.reload(); await pg.wait_for_timeout(700)
                if await pg.locator('.card.resume button.pri').count():
                    await pg.click('.card.resume button.pri'); await pg.wait_for_timeout(800)
                for shape in ('round', 'square'):
                    await pg.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
                    await pg.locator('.shapepick [data-shape=%s]' % shape).click(); await pg.wait_for_timeout(150)
                    demo = await pg.evaluate(KEYS_SHAPE, '#shapeDemo')
                    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
                    row = await pg.evaluate(KEYS_SHAPE, '#strip')
                    check(all(0.97 <= x <= 1.03 for x in demo + row), 'computer %d px%s, %s: keys stay %s (%r %r)' % (w, ', large text' if big else '', shape, 'round' if shape == 'round' else 'square', row, demo))
        await ctx.close()

        # phone: same check, normal and large text, and the menus stay above the pages
        for big in (False, True):
            ctx = await b.new_context(locale='fr-FR', viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True)
            await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK)
            if big: await ctx.add_init_script("localStorage.setItem('etxm.prefs', JSON.stringify({big:true}))")
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await open_tiny(pg, URL)
            check(await pg.evaluate("() => !!document.querySelector('#nav > .menus') && !document.querySelector('#insp > .menus')"), 'phone%s: menus above the pages, as before' % (', large text' if big else ''))
            for shape in ('round', 'square'):
                await pg.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
                await pg.locator('.shapepick [data-shape=%s]' % shape).click(); await pg.wait_for_timeout(150)
                demo = await pg.evaluate(KEYS_SHAPE, '#shapeDemo')
                await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
                row = await pg.evaluate(KEYS_SHAPE, '#strip')
                check(all(0.97 <= x <= 1.03 for x in demo + row), 'phone%s, %s: keys stay %s (%r %r)' % (', large text' if big else '', shape, shape, row, demo))
            if big: await pg.screenshot(path=f'{SHOTS}/223_phone_big_round.png')
            await ctx.close()
        await b.close()
    srv.shutdown()
    check(not errs, 'no page error %r' % errs)

asyncio.run(main())
