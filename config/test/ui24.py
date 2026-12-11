# 0.8.1, from the feedback on 0.8.0 (installed app on a computer, file in touch mode):
#  - touch mode: the preview shows the virtual top bar and "MODE EDITION" was never drawn there; it now blinks in
#    red in the middle of that bar in EDITION (computer and phone); nothing over the zones in TEST;
#  - Ctrl+Shift+I is left to the browser (developer tools), Ctrl+I still opens the Open · Import menu;
#  - errors of the page are written to the journal (so "Copy the information" carries them), once per message.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import SHOTS, ROOT, launch_args, NO_TOUR, serve_dist

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

NO_PICK = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;'
TOUCH = str(ROOT / 'test/fixtures/touch_ok.txt')
RED = '''() => { const c = document.querySelector('#scr'), h = Math.round(c.height * 0.13), d = c.getContext('2d').getImageData(0, 0, c.width, h).data; let n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 1] < 60 && d[i + 2] < 60) n++; return n; }'''

async def series(pg, secs=3.0):
    v = []
    for _ in range(int(secs / 0.1)):
        v.append(await pg.evaluate(RED)); await pg.wait_for_timeout(100)
    on = [x > 150 for x in v]
    return on, sum(1 for a, b in zip(on, on[1:]) if a != b)

async def main():
    URL, srv = serve_dist(); errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for name, kw in (('computer', dict(viewport={'width': 2560, 'height': 1300})),
                         ('phone', dict(viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True))):
            ctx = await b.new_context(locale='fr-FR', **kw)
            await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK)
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(300)
            async with pg.expect_file_chooser() as fc:
                await pg.click('text=Ouvrir mon fichier')
            await (await fc.value).set_files(TOUCH); await pg.wait_for_timeout(900)
            await pg.locator('#stagebar .seg button >> nth=1').click(); await pg.wait_for_timeout(300)
            on, ch = await series(pg, 1.5)
            check(not any(on), '%s, touch mode, TEST: nothing drawn over the virtual top bar' % name)
            await pg.locator('#stagebar .seg button >> nth=0').click(); await pg.wait_for_timeout(300)
            on, ch = await series(pg)
            check(any(on) and not all(on) and ch >= 4, '%s, touch mode, EDITION: "MODE EDITION" blinks in red in the top bar (%d changes)' % (name, ch))
            for _ in range(20):
                if await pg.evaluate(RED) > 150: break
                await pg.wait_for_timeout(60)
            await pg.locator('#scr').screenshot(path=f'{SHOTS}/240_touch_edit_{name}.png')
            if name == 'computer':
                # ---- Ctrl+Shift+I left to the browser; Ctrl+I opens the menu ----
                await pg.mouse.click(5, 900); await pg.keyboard.press('Control+Shift+I'); await pg.wait_for_timeout(300)
                check(not await pg.locator('#modal.open').count(), 'Ctrl+Shift+I: the editor does not open its import menu')
                await pg.keyboard.press('Control+i'); await pg.wait_for_timeout(300)
                check(await pg.locator('#modal.open').count() == 1, 'Ctrl+I: Open · Import menu')
                await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
                # ---- errors in the journal, once per message ----
                for _ in range(3): await pg.evaluate("() => setTimeout(() => { throw new Error('XERR-TEST') }, 0)")
                await pg.evaluate("() => { Promise.reject(new Error('XREJ-TEST')); }"); await pg.wait_for_timeout(400)
                log = await pg.evaluate("() => JSON.stringify(JSON.parse(localStorage.getItem('etxm.log') || '[]'))")
                check(log.count('XERR-TEST') == 1 and 'XREJ-TEST' in log, 'page errors written once each to the journal')
                errs[:] = [e for e in errs if 'XERR-TEST' not in e and 'XREJ-TEST' not in e]
            await ctx.close()
        await b.close()
    srv.shutdown()
    check(not errs, 'no page error %r' % errs)

asyncio.run(main())
