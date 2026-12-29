# Phone and computer (0.7.8), from the Android feedback on 0.7.7:
#  - start with the SD card folder remembered but not yet allowed (Android asks at each opening): the welcome screen
#    offers "Tout reprendre", nothing is opened half-way (no black screen), nothing is asked before a touch; one touch
#    allows the folder and brings back the file and the background;
#  - tool settings open at once even when the card is slow to read: the pictures are listed afterwards;
#  - Quit only on a computer;
#  - a finger that starts on the keys scrolls the page; a long press there still copies a key;
#  - example row of key shapes readable on phones and on a computer (no key or name over another).
import asyncio, base64, json, struct, time, zlib
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import SHOTS, TINY, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

def png(w, h, rgb):
    raw = b''.join(b'\x00' + bytes(rgb) * w for _ in range(h))
    ch = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    return base64.b64encode(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw)) + ch(b'IEND', b'')).decode()

# the remembered folder of the card, given back by IndexedDB as Chrome does, but not yet allowed
SD_PENDING = r'''
(() => {
  window.__asks = 0;
  const og = IDBObjectStore.prototype.get;
  IDBObjectStore.prototype.get = function (k){ const r = og.call(this, k);
    if (k === 'dir' && window.__sd){ const sd = window.__sd(); Object.defineProperty(r, 'result', {get:() => sd}); }
    return r; };
})();
'''

async def main():
    tiny = open(TINY, encoding='utf-8').read()
    red = png(32, 20, (230, 20, 20))
    files = {'/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny, '/IMAGES/fond.png': {'b64': red}}
    for i in range(8):
        for j in range(3): files['/THEMES/T%d/img%d.png' % (i, j)] = {'b64': red}
    URL, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        phone = dict(locale='fr-FR', viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True,
                     user_agent='Mozilla/5.0 (Linux; Android 15; 24129PN74G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36')
        ctx = await b.new_context(**phone)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(SD_PENDING)
        await ctx.add_init_script('''(() => { const f = %s; window.__sd = () => { if (window.__sdRoot) return window.__sdRoot;
            const r = __tree('TX15MAX', f); window.__granted = false;
            r.queryPermission = async () => window.__granted ? 'granted' : 'prompt';
            r.requestPermission = async () => { window.__asks++; window.__granted = true; return 'granted'; };
            return (window.__sdRoot = r); }; })()''' % __import__('json').dumps(files))
        await ctx.add_init_script("""localStorage.setItem('etxm.radio', JSON.stringify('TX15'));
            if (!localStorage.getItem('etxm.prefs')) localStorage.setItem('etxm.prefs', JSON.stringify({bgMode:'struct', bgPath:'/images/fond.png', structName:'TX15MAX', radio:'TX15', ts:1}));
            if (!localStorage.getItem('etxm.last')) localStorage.setItem('etxm.last', JSON.stringify({file:'TinyWhoop.txt', path:'/SCRIPTS/SWPAGE/TinyWhoop.txt', ts:Date.now() - 3600000}));""")
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(900)

        # ---- 1. start: the card is remembered but Android asks again: welcome screen, nothing half-open ----
        check(await pg.locator('#welcome').is_visible(), 'start without the card allowed: the welcome screen is shown')
        check(not await pg.locator('#stage').is_visible(), 'no model opened half-way (no black screen without its background)')
        check(await pg.evaluate('__asks') == 0, 'nothing is asked before a touch')
        check(await pg.locator('.card.resume button:text-is("Tout reprendre")').count() == 1, '"Tout reprendre" offered')
        await pg.screenshot(path=f'{SHOTS}/210_start_pending.png')
        await pg.tap('.card.resume button:text-is("Tout reprendre")'); await pg.wait_for_timeout(1500)
        check(await pg.evaluate('__asks') == 1, 'one touch: the folder is asked once')
        check(await pg.locator('#stage').is_visible() and await pg.locator('#strip .key', has_text='PWR1').count() == 1, 'the last file is opened from the card')
        red_share = await pg.evaluate('''() => { const c = document.querySelector('#scr'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0;
            for (let i = 0; i < d.length; i += 4) if (d[i] > 180 && d[i + 1] < 70 && d[i + 2] < 70) n++; return n / (d.length / 4); }''')
        check(red_share > 0.2, 'the background picture of the card is drawn (%.0f %% of the screen)' % (red_share * 100))
        await pg.screenshot(path=f'{SHOTS}/211_resumed.png')

        # ---- 2. tool settings: open at once, the pictures of a slow card come afterwards ----
        await pg.evaluate('() => { window.__slowList = 400; window.__lists = 0; }')
        ms = await pg.evaluate('''() => new Promise(res => { const t0 = performance.now(); document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}));
            const w = () => { const m = document.querySelector('#modal.open'); if (m && m.innerText.includes('Affichage')) res(performance.now() - t0); else requestAnimationFrame(w); }; w(); })''')
        check(ms < 400, 'tool settings shown in %d ms although the card takes 0.4 s per folder' % ms)
        opts = await pg.evaluate("() => [...document.querySelectorAll('#bgSel option')].map(o => o.textContent)")
        check(any('Lecture de la carte' in o for o in opts) and any('fond.png' in o for o in opts), 'while the card is read: the current picture and "Lecture de la carte SD…" (%r)' % opts)
        await pg.wait_for_function("() => document.querySelectorAll('#bgSel option').length >= 25", timeout=15000)
        opts = await pg.evaluate("() => [...document.querySelectorAll('#bgSel option')].map(o => [o.textContent, o.selected])")
        check(not any('Lecture' in o[0] for o in opts) and [o[0] for o in opts if o[1]] == ['IMAGES/fond.png'], 'then the list of pictures, the current one chosen')
        await pg.screenshot(path=f'{SHOTS}/212_tool_fast.png')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        n0 = await pg.evaluate('__lists')
        ms = await pg.evaluate('''() => new Promise(res => { const t0 = performance.now(); document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}));
            const w = () => { const m = document.querySelector('#modal.open'); if (m && document.querySelectorAll('#bgSel option').length >= 25) res(performance.now() - t0); else requestAnimationFrame(w); }; w(); })''')
        check(ms < 400 and await pg.evaluate('__lists') == n0, 'opened again: the pictures are not read again (%d ms)' % ms)
        await pg.keyboard.press('Escape'); await pg.evaluate('() => { window.__slowList = 0; }'); await pg.wait_for_timeout(200)

        # ---- 3. no Quit on a phone ----
        check(not await pg.locator('#bQuit').is_visible(), 'phone: no Quit button (Android keeps the app in memory anyway)')

        # ---- 4. a finger on the keys scrolls the page; a long press still copies ----
        cdp = await ctx.new_cdp_session(pg)
        scroller = "(() => { const a = document.querySelector('#app'); return a && a.scrollHeight > a.clientHeight + 5 && getComputedStyle(a).overflowY !== 'visible' ? a : document.scrollingElement; })()"
        async def swipe(sel, dy):
            await pg.evaluate(f'() => {{ {scroller}.scrollTop = 0; }}'); await pg.wait_for_timeout(150)
            box = await pg.locator(sel).first.bounding_box()
            before = await pg.evaluate(f'() => {scroller}.scrollTop')
            x, y = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
            # a real finger: touch events through the browser's input pipeline, so touch-action counts
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
            for k in range(1, 15):
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y + dy * k / 14}]}); await pg.wait_for_timeout(16)
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await pg.wait_for_timeout(450)
            return await pg.evaluate(f'() => {scroller}.scrollTop') - before
        for mode in ('EDITION', 'TEST'):
            await pg.evaluate(f'() => {{ {scroller}.scrollTop = 0; }}'); await pg.wait_for_timeout(300)
            await pg.tap('#stagebar .m-edit:visible, #bEdit:visible' if mode.startswith('ED') else '#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(300)
            for sel, what in (('#strip .key.c2', 'a key'), ('#strip .key.c2 .kt', 'a key name'), ('#strip .bub', 'a bubble'), ('#scr', 'the screen')):
                d = await swipe(sel, -250)
                check(d > 80, '%s: a finger on %s scrolls the page (%d px)' % (mode.lower(), what, d))
        await pg.evaluate(f'() => {{ {scroller}.scrollTop = 0; }}'); await pg.wait_for_timeout(300)
        await pg.tap('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(300)
        await pg.evaluate(f'() => {{ {scroller}.scrollTop = 0; }}'); await pg.wait_for_timeout(150)
        a = await pg.locator('#strip .key.c1').bounding_box(); c3 = await pg.locator('#strip .key.c3').bounding_box()
        x0, y0 = a['x'] + a['width'] / 2, a['y'] + a['height'] / 2
        st0 = await pg.evaluate(f'() => {scroller}.scrollTop')
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x0, 'y': y0}]})
        await pg.wait_for_timeout(900)
        x1, y1 = c3['x'] + c3['width'] / 2, c3['y'] + c3['height'] / 2 + 30
        for k in range(1, 13):
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x0 + (x1 - x0) * k / 12, 'y': y0 + (y1 - y0) * k / 12}]})
            await pg.wait_for_timeout(30)
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await pg.wait_for_timeout(500)
        m = await pg.locator('#modal').inner_text() if await pg.locator('#modal.open').count() else ''
        check('SW1' in m and 'SW3' in m, 'a long press on SW1 then a drag to SW3 still asks to copy the key')
        check(abs(await pg.evaluate(f'() => {scroller}.scrollTop') - st0) < 5, 'the page does not move during that drag')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 5. example row of the key shapes: readable on phones and on a computer ----
        async def demo_ok(label):
            bad = []
            for shape in ('round', 'square', 'rect', 'vrect', 'arrow', 'fork'):
                for gap in (True, False):
                    await pg.locator('.shapepick [data-shape=%s]' % shape).click()
                    tg = pg.locator('#modal .togrow', has_text='Espace au centre').locator('input')
                    if await tg.is_checked() != gap: await tg.click()
                    await pg.wait_for_timeout(60)
                    r = await pg.evaluate('''() => { const d = document.querySelector('#shapeDemo'), card = d.closest('.body').getBoundingClientRect();
                        const caps = [...d.querySelectorAll('.cap')].map(e => e.getBoundingClientRect()), kts = [...d.querySelectorAll('.kt')];
                        const kr = kts.map(e => e.getBoundingClientRect()), out = [];
                        for (let i = 0; i < 5; i++){ if (caps[i].right > caps[i + 1].left - 2) out.push('caps ' + (i + 1) + '-' + (i + 2) + ' touch');
                          if (kr[i].right > kr[i + 1].left - 2) out.push('names ' + (i + 1) + '-' + (i + 2) + ' touch'); }
                        kts.forEach((e, i) => { if (e.scrollWidth > e.clientWidth + 1) out.push('name ' + (i + 1) + ' cut'); });
                        const all = caps.concat(kr); if (Math.min(...all.map(x => x.left)) < card.left - 1 || Math.max(...all.map(x => x.right)) > card.right + 1) out.push('outside its frame');
                        return out; }''')
                    if r: bad.append('%s%s: %s' % (shape, ' gap' if gap else '', ', '.join(r)))
            check(not bad, '%s: example row readable for the 6 shapes, with and without the gap %s' % (label, bad or ''))
        async def strip_ok(label):
            r = await pg.evaluate('''() => { const caps = [...document.querySelectorAll('#strip .key .cap')].map(e => e.getBoundingClientRect()), kts = [...document.querySelectorAll('#strip .key .kt')], out = [];
                const kr = kts.map(e => e.getBoundingClientRect());
                for (let i = 0; i < caps.length - 1; i++){ if (caps[i].right > caps[i + 1].left - 2) out.push('caps ' + (i + 1) + '-' + (i + 2) + ' touch'); if (kr[i].right > kr[i + 1].left - 2) out.push('names ' + (i + 1) + '-' + (i + 2) + ' touch'); }
                const all = caps.concat(kr); if (Math.min(...all.map(x => x.left)) < 0 || Math.max(...all.map(x => x.right)) > innerWidth) out.push('outside the screen');
                return out; }''')
            check(not r, '%s: keys under the screen apart, names apart %s' % (label, r or ''))
        async def open_shapes():
            await pg.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await pg.wait_for_timeout(400); await pg.evaluate(paths.UNFOLD)
            await pg.locator('#shapeDemo').scroll_into_view_if_needed()
        for shape in ('round', 'square', 'rect', 'vrect', 'arrow', 'fork'):
            await pg.evaluate("(s) => { const p = JSON.parse(localStorage.getItem('etxm.prefs')); p.shape = s; localStorage.setItem('etxm.prefs', JSON.stringify(p)); }", shape)
            await pg.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
            await pg.locator('.shapepick [data-shape=%s]' % shape).click(); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            await strip_ok('phone 412 px, %s' % shape)
        await open_shapes(); await demo_ok('phone 412 px')
        await pg.locator('.shapepick [data-shape=rect]').click(); await pg.wait_for_timeout(80)
        await pg.locator('#shapeDemo').screenshot(path=f'{SHOTS}/213_demo_412.png')
        big = pg.locator('#modal .togrow', has_text='Grands caractères').locator('input')
        await big.click(); await pg.wait_for_timeout(200); await pg.locator('#shapeDemo').scroll_into_view_if_needed()
        await demo_ok('phone 412 px, large text')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        for shape in ('round', 'square', 'rect', 'vrect', 'arrow', 'fork'):
            await pg.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
            await pg.locator('.shapepick [data-shape=%s]' % shape).click(); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            await strip_ok('phone 412 px, large text, %s' % shape)
        await open_shapes()
        await pg.locator('.shapepick [data-shape=rect]').click(); await pg.wait_for_timeout(80)
        await pg.locator('#shapeDemo').screenshot(path=f'{SHOTS}/214_demo_412_big.png')
        await big.click(); await pg.wait_for_timeout(150)
        await pg.set_viewport_size({'width': 360, 'height': 780}); await pg.wait_for_timeout(300)
        await pg.locator('#shapeDemo').scroll_into_view_if_needed(); await demo_ok('phone 360 px')
        await pg.keyboard.press('Escape')
        await ctx.close()

        # ---- 6. computer: Quit is there, example row readable ----
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1280, 'height': 860})
        await ctx.add_init_script(NO_TOUR)
        await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        async with pg.expect_file_chooser() as fc:
            await pg.click('text=Ouvrir mon fichier')
        await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
        check(await pg.locator('#bQuit').is_visible(), 'computer: Quit button shown')
        # quit (0.7.9): changes not saved → one question, Stay by default; confirmed → changes given up, page closes
        await pg.evaluate("() => { window.__closed = 0; window.close = () => { window.__closed++; }; }")
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(200)
        await pg.locator('#insp input.in').first.fill('QUITX'); await pg.wait_for_timeout(1200)
        await pg.click('#bQuit'); await pg.wait_for_timeout(300)
        txt = await pg.locator('#modal').inner_text()
        check('Abandonner les modifications' in txt and 'seront perdues' in txt, 'quit with changes not saved: asks whether to give them up')
        check((await pg.locator('#modal footer button.pri').inner_text()).strip() == 'Rester', 'Stay is the default choice')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(300)
        check(await pg.evaluate('window.__closed') == 0 and await pg.locator('#insp input.in').first.input_value() == 'QUITX', 'Stay: nothing closes, the work is still there')
        await pg.click('#bQuit'); await pg.wait_for_timeout(300); await pg.click('#modal footer >> text=Quitter sans sauvegarder'); await pg.wait_for_timeout(200)
        check(await pg.evaluate('window.__closed') == 1 and await pg.evaluate("localStorage.getItem('etxm.draft')") is None, 'quit without saving: the page closes, no draft kept')
        await pg.wait_for_timeout(600)
        check('ne laisse pas la page se fermer' in await pg.locator('#modal').inner_text(), 'a page that cannot close says what to do'); await pg.click('#modal .dlgx'); await pg.wait_for_timeout(200)
        check(await pg.evaluate("document.body.classList.contains('isdirty')"), 'still open: the changes are still marked as not saved')
        # a narrow window on a computer, large text: the whole top bar fits, Quit included
        await pg.evaluate("() => { const p = JSON.parse(localStorage.getItem('etxm.prefs') || '{}'); p.big = true; localStorage.setItem('etxm.prefs', JSON.stringify(p)); }")
        await pg.set_viewport_size({'width': 412, 'height': 860}); await pg.reload(); await pg.wait_for_timeout(900)
        if await pg.locator('.card.resume button.pri').count():
            await pg.click('.card.resume button.pri'); await pg.wait_for_timeout(900)
        for sel in ('#bOpen', '#bUndo', '#bRedo', '#bCheck', '#bSave', '#bClose', '#bTool', '#bQuit'):
            bb = await pg.locator(sel).bounding_box()
            check(bb and bb['x'] >= 0 and bb['x'] + bb['width'] <= 412.5 and bb['width'] >= 28, 'narrow computer window, large text: %s inside (%r)' % (sel, bb and round(bb['x'] + bb['width'])))
        await pg.screenshot(path=f'{SHOTS}/216_pc_narrow_big.png')
        await pg.evaluate("() => { const p = JSON.parse(localStorage.getItem('etxm.prefs') || '{}'); p.big = false; localStorage.setItem('etxm.prefs', JSON.stringify(p)); }")
        await pg.set_viewport_size({'width': 1280, 'height': 860}); await pg.reload(); await pg.wait_for_timeout(900)
        for shape in ('round', 'square', 'rect', 'vrect', 'arrow', 'fork'):
            await pg.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
            await pg.locator('.shapepick [data-shape=%s]' % shape).click(); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            await strip_ok('computer 1280 px, %s' % shape)
        await open_shapes(); await demo_ok('computer 1280 px')
        await pg.locator('.shapepick [data-shape=rect]').click(); await pg.wait_for_timeout(80)
        await pg.locator('#shapeDemo').screenshot(path=f'{SHOTS}/215_demo_pc.png')
        await b.close()
    srv.shutdown()
    check(not errs, 'no page error %r' % errs)

asyncio.run(main())
