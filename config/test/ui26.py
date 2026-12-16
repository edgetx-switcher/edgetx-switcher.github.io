# 0.9.2: live test of the Model view (the radio's mixer computed in the page, src/modelsim.js), computer and phone:
#  - TinyWhoop: gas down, SE down, SF held -> L16, L8, L9 Sticky lit, CH5 ARM at 100.0 % / 2012 us; SE up -> disarmed;
#  - sticks and pots sliders, 3-position and 2-position switches, momentary SF (hold), function switches SW1-SW6;
#  - "All centred" and "Restart"; values shown are those of the engine, which is checked against the firmware by modelsim;
#  - on a phone: a finger on the sliders or the switches still scrolls the page; nothing wider than the screen;
#  - no NaN / undefined, no page error; leaving the section stops the computing.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import SHOTS, FIXT, launch_args, NO_TOUR, serve_dist

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

NO_PICK = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;'
MODEL, RADIO = str(FIXT / 'tinywhoop_20261213.yml'), str(FIXT / 'radio_20261213.yml')
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l

def backup():
    """a complete backup holding only the model and the radio settings (no buttons file for this model)"""
    import tarfile, io, gzip
    from paths import SHOTS
    raw = io.BytesIO()
    with tarfile.open(fileobj=raw, mode='w') as tf:
        for name, path in (('MODELS/model1.yml', MODEL), ('RADIO/radio.yml', RADIO)):
            data = open(path, 'rb').read(); ti = tarfile.TarInfo(name); ti.size = len(data); tf.addfile(ti, io.BytesIO(data))
    p = str(SHOTS / 'ui26_backup.tar.gz'); open(p, 'wb').write(gzip.compress(raw.getvalue())); return p

async def open_test(pg, url):
    """0.10.0: the example open (no buttons file of this model: SW1-SW6 are free switches), the model and radio.yml imported"""
    await pg.goto(url); await pg.wait_for_timeout(400)
    await pg.locator('.choice', has_text='exemple').or_(pg.locator('.choice', has_text='example')).first.click(); await pg.wait_for_timeout(500)
    await pg.click('#bOpen'); await pg.wait_for_timeout(250)
    async with pg.expect_file_chooser() as fc: await pg.click('#iArch')
    await (await fc.value).set_files(backup()); await pg.wait_for_timeout(1200)
    await pg.click('#wsPick .omodel >> nth=0'); await pg.wait_for_timeout(1200)
    await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(600)
    await pg.click('#bModel'); await pg.wait_for_timeout(400)
    await pg.locator('.mvtab[data-sec=test]').click(); await pg.wait_for_timeout(300)

async def stick(pg, name, v):
    await pg.evaluate("([n, v]) => { const r = document.querySelector('[data-stick=' + n + ']'); r.value = v; r.dispatchEvent(new Event('input')); }", [name, v])

async def val(pg, ch):
    return await pg.locator('[data-ch="%d"] .mvval' % ch).inner_text()

async def lit(pg, n):
    return 'on' in (await pg.get_attribute('[data-lsl="%d"]' % n, 'class') or '')

async def hold(pg, sel, ms, touch=False):
    box = await pg.locator(sel).bounding_box()
    x, y = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
    await pg.mouse.move(x, y); await pg.mouse.down(); await pg.wait_for_timeout(ms); await pg.mouse.up()

async def arming(pg, label):
    await stick(pg, 'Thr', -100); await pg.wait_for_timeout(200)
    check(await lit(pg, 16) and not await lit(pg, 9) and (await val(pg, 4)).startswith('0.0 %'), label + ': gas down -> L16 lit, CH5 still 0')
    await pg.click('[data-swb="4:2"]'); await pg.wait_for_timeout(150)
    await hold(pg, '[data-swb="5:2"]', 400)
    await pg.wait_for_timeout(400)
    check(await lit(pg, 9) and (await val(pg, 4)) == '100.0 % · 2012 µs', label + ': SE down + SF held -> L9 Sticky lit, CH5 ARM 100.0 % · 2012 µs')
    check(not await lit(pg, 8), label + ': SF released -> L8 off, L9 stays (Sticky)')
    await stick(pg, 'Thr', 0); await pg.click('[data-swb="4:0"]'); await pg.wait_for_timeout(400)
    check(not await lit(pg, 9) and (await val(pg, 4)).startswith('0.0 %'), label + ': SE up -> disarmed')

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        # ---------- computer ----------
        ctx = await b.new_context(viewport={'width':1400, 'height':900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await open_test(pg, url)
        check(await pg.locator('[data-stick]').count() == 6 and await pg.locator('.mvsw').count() == 12, 'computer: 4 sticks + 2 pots, 12 switches (SA…SF, SW1…SW6)')
        check(await pg.locator('.mvoutrow').count() == 12, 'channels CH1…CH12 of the model shown')
        await arming(pg, 'computer')
        await stick(pg, 'Ail', 50); await pg.wait_for_timeout(250)
        check((await val(pg, 0)).startswith('50.0 %'), 'Ail at 50: CH1 50.0 %')
        await pg.click('[data-swb="2:2"]'); await pg.wait_for_timeout(250)
        check((await val(pg, 7)).startswith('100.0 %'), 'SC down: CH8 BUZZER 100 %')
        on0 = 'on' in (await pg.get_attribute('[data-swb="6:2"]', 'class') or '')
        await pg.click('[data-swb="6:2"]'); await pg.wait_for_timeout(250)
        on1 = 'on' in (await pg.get_attribute('[data-swb="6:2"]', 'class') or '')
        check(on0 and not on1, 'function switch SW1: starts ON (saved state, START_PREVIOUS), ON / OFF toggles it')
        await pg.click('#mvCenter'); await pg.wait_for_timeout(250)
        check((await val(pg, 0)).startswith('0.0 %') and await pg.input_value('[data-stick=Thr]') == '0', 'All centred: sticks back to 0')
        await pg.click('#mvRestart'); await pg.wait_for_timeout(300)
        check(not await lit(pg, 9) and 'on' in (await pg.get_attribute('[data-swb="0:0"]', 'class') or ''), 'Restart: as at power on (switches up, Sticky not persistent off)')
        body = await pg.locator('#mvBody').inner_text()
        check(not any(w in body for w in ('NaN', 'undefined', '[object')) and not errs, 'no NaN / undefined, no page error')
        await pg.screenshot(path=str(SHOTS / 'ui26_pc.png'))
        await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(200)
        await pg.click('#bModel'); await pg.wait_for_timeout(300)
        check(not errs, 'leaving the live test: no error')
        await ctx.close()

        # ---------- phone ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2.6)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK); await ctx.add_init_script(LANG('en'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await open_test(pg, url)
        await arming(pg, 'phone')
        sw, iw = await pg.evaluate('[document.documentElement.scrollWidth, innerWidth]')
        wide = await pg.evaluate("[...document.querySelectorAll('#mvLive *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).length")
        check(sw <= iw and wide == 0, 'phone: nothing wider than the screen')
        cdp = await ctx.new_cdp_session(pg)
        async def swipe(sel, dy):
            await pg.evaluate("(s) => { document.querySelector('#modelview').scrollTop = 0; const e = document.querySelector(s); const r = e.getBoundingClientRect(); document.querySelector('#modelview').scrollTop = Math.max(0, r.top - innerHeight / 2); }", sel); await pg.wait_for_timeout(150)
            box = await pg.locator(sel).first.bounding_box()
            before = await pg.evaluate("() => document.querySelector('#modelview').scrollTop")
            x, y = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
            for k in range(1, 15):
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y + dy * k / 14}]}); await pg.wait_for_timeout(16)
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await pg.wait_for_timeout(450)
            return await pg.evaluate("() => document.querySelector('#modelview').scrollTop") - before
        for sel, what in (('[data-stick=Ele]', 'a slider'), ('[data-swb="1:1"]', 'a switch button')):
            d = await swipe(sel, -300)
            check(d > 80, 'phone: a finger on %s scrolls the page (%d px)' % (what, d))
        check(not errs, 'phone: no page error')
        await pg.screenshot(path=str(SHOTS / 'ui26_phone.png'))
        await ctx.close()
        await b.close()
    srv.shutdown()

asyncio.run(main())
print('live test OK')
