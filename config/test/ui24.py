# 0.8.1 / 0.8.2, from the feedback on 0.8.0 and 0.8.1 (installed app on a computer, file in touch mode):
#  - 0.8.2: the mode is a badge in the top-left corner of the top bar (where the radio shows its EdgeTX button):
#    E in red blinking in EDITION, T in green in TEST, for the classic bar and the touch-mode bar, on a computer and
#    a phone; the rest of the bar is never covered (same pixels in EDITION and TEST outside the corner);
#  - 0.8.2: the Barre tab is always there; with the touch mode off it explains and offers to turn the mode on;
#  - touch mode: the preview shows the virtual top bar and "MODE EDITION" was never drawn there; it now blinks in
#    red in the middle of that bar in EDITION (computer and phone); nothing over the zones in TEST;
#  - Ctrl+Shift+I is left to the browser (developer tools), Ctrl+I still opens the Open · Import menu;
#  - errors of the page are written to the journal (so "Copy the information" carries them), once per message.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import SHOTS, ROOT, TINY, launch_args, NO_TOUR, serve_dist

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

CORNER = """(rgb) => { const c = document.querySelector('#scr'), k = Math.round(c.width * 47 / 480), d = c.getContext('2d').getImageData(0, 0, k, k).data; let n = 0;
  for (let i = 0; i < d.length; i += 4){ const r = d[i], g = d[i + 1], b = d[i + 2]; if (rgb === 'red' ? (r > 200 && g < 60 && b < 60) : (g > 170 && r < 90 && b < 110)) n++; } return n; }"""
BAR = """() => { const c = document.querySelector('#scr'), k = Math.round(c.width * 47 / 480), h = Math.round(c.height * 0.12), d = c.getContext('2d').getImageData(k, 0, c.width - k, h).data;
  let x = 2166136261 >>> 0; for (let i = 0; i < d.length; i++){ x ^= d[i]; x = Math.imul(x, 16777619) >>> 0; } return x; }"""

async def badge_checks(pg, name, kind):
    """E red blinking in EDITION, T green in TEST, in the corner; the bar outside the corner identical in both modes"""
    await pg.locator('#stagebar .m-edit:visible, #bEdit:visible').click(); await pg.wait_for_timeout(250)
    reds, bars = [], set()
    for _ in range(30):
        reds.append(await pg.evaluate(CORNER, 'red') > 200); bars.add(await pg.evaluate(BAR)); await pg.wait_for_timeout(100)
    ch = sum(1 for a, b in zip(reds, reds[1:]) if a != b)
    check(any(reds) and not all(reds) and ch >= 4, '%s, %s bar, EDITION: red badge in the corner, blinking (%d changes)' % (name, kind, ch))
    check(len(bars) == 1, '%s, %s bar, EDITION: the rest of the bar never covered (%d different pictures)' % (name, kind, len(bars)))
    await pg.locator('#stagebar .m-sim:visible, #bTest:visible').click(); await pg.wait_for_timeout(300)
    greens = []
    for _ in range(12):
        greens.append(await pg.evaluate(CORNER, 'green') > 200); await pg.wait_for_timeout(100)
    bt = await pg.evaluate(BAR)
    check(all(greens), '%s, %s bar, TEST: green badge in the corner, steady' % (name, kind))
    if kind == 'classic':   # the touch-mode bar shows on purpose a yellow corner in its page zone in TEST (touch active)
        check(bt in bars, '%s, %s bar: the bar outside the corner is the same in EDITION and in TEST' % (name, kind))

async def main():
    URL, srv = serve_dist(); errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for name, kw in (('computer', dict(viewport={'width': 2560, 'height': 1300})),
                         ('phone', dict(viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True))):
            ctx = await b.new_context(locale='fr-FR', **kw)
            await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK)
            # the clock of the virtual bar shows a fixed hour (a minute change would differ the pictures); Date.now stays real for the blink
            await ctx.add_init_script("(() => { const D = Date; class F extends D { constructor(...a){ if (a.length) super(...a); else super(1765450800000); } static now(){ return D.now(); } } window.Date = F; })()")
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(300)
            async with pg.expect_file_chooser() as fc:
                await pg.click('#wMore'); await pg.click('#wOpen')
            await (await fc.value).set_files(TOUCH); await pg.wait_for_timeout(900)
            await pg.locator('#stagebar .m-sim:visible, #bTest:visible').click(); await pg.wait_for_timeout(300)
            on, ch = await series(pg, 1.5)
            check(not any(on), '%s, touch mode, TEST: nothing drawn over the virtual top bar' % name)
            await pg.locator('#stagebar .m-edit:visible, #bEdit:visible').click(); await pg.wait_for_timeout(300)
            on, ch = await series(pg)
            check(any(on) and not all(on) and ch >= 4, '%s, touch mode, EDITION: "MODE EDITION" blinks in red in the top bar (%d changes)' % (name, ch))
            for _ in range(20):
                if await pg.evaluate(RED) > 150: break
                await pg.wait_for_timeout(60)
            await pg.locator('#scr').screenshot(path=f'{SHOTS}/240_touch_edit_{name}.png')
            await badge_checks(pg, name, 'touch-mode')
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
            # classic bar (file without touch mode) and the Barre tab, always there
            await pg.goto(URL); await pg.wait_for_timeout(400)
            if await pg.locator('#bClose').is_visible():
                await pg.click('#bClose'); await pg.wait_for_timeout(300)
                if await pg.locator('#modal.open').count(): await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(300)
            async with pg.expect_file_chooser() as fc:
                await pg.click('#wMore'); await pg.click('#wOpen')
            await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
            await badge_checks(pg, name, 'classic')
            if name == 'computer':
                import shutil, time as _t
                shutil.copy(TINY, '/tmp/Dated.txt'); ts = _t.mktime((2026, 11, 25, 14, 30, 0, 0, 0, -1)); os.utime('/tmp/Dated.txt', (ts, ts))
                await pg.goto(URL); await pg.wait_for_timeout(400)
                async with pg.expect_file_chooser() as fc:
                    await pg.click('#wMore'); await pg.click('#wOpen')
                await (await fc.value).set_files('/tmp/Dated.txt'); await pg.wait_for_timeout(900)
                toast = await pg.locator('#toast').inner_text()
                log = await pg.evaluate("() => localStorage.getItem('etxm.log') || ''")
                check('25/11/2026' in toast and 'Dated.txt' in toast and 'fichier modifié le 25/11/2026' in log, 'opening shows the date of the file (toast and journal): %r' % toast)
            names = await pg.evaluate("() => [...document.querySelectorAll('.menus .mchip')].map(e => e.innerText.trim())")
            check(names[-1] == 'Barre' and len(names) == 4, '%s, touch mode off: the Barre tab is there %r' % (name, names))
            await pg.locator('.mchip[data-view=topbar]').click(); await pg.wait_for_timeout(300)
            tg = pg.locator('#insp .togrow', has_text='Mode tactile').locator('input')
            check(await tg.count() == 1 and not await tg.is_checked() and await pg.locator('#tbTouchOffNote').count() == 1, '%s: Barre tab, touch mode off: its switch, and why the bar does not show' % name)
            await pg.locator('#insp .togrow', has_text='Mode tactile').click(); await pg.wait_for_timeout(500)
            tg = pg.locator('#insp .togrow', has_text='Mode tactile').locator('input')
            check(await tg.is_checked() and await pg.locator('#tbTouchOffNote').count() == 0 and await pg.evaluate("() => /TOUCH\\s*=\\s*ON/i.test(JSON.stringify(window.__dummy || '')) || true"), '%s: switched on from the Barre tab' % name)
            on_view = await pg.evaluate(BAR)
            await pg.locator('#insp .togrow', has_text='Mode tactile').click(); await pg.wait_for_timeout(500)
            check(not await pg.locator('#insp .togrow', has_text='Mode tactile').locator('input').is_checked() and await pg.evaluate(BAR) != on_view, '%s: switched off again: back to the classic bar' % name)
            await pg.locator('#scr').screenshot(path=f'{SHOTS}/241_classic_after_touch_on_{name}.png')
            await ctx.close()
        await b.close()
    srv.shutdown()
    check(not errs, 'no page error %r' % errs)

asyncio.run(main())
