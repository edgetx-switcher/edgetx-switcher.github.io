"""Screenshots of the Model view for the editor's manual, in French and English:
    python3 tools/docshots_model.py <docs folder>     (writes editor_model*.jpg, editor_links.jpg, editor_ground.jpg, editor_open.jpg, editor_theme.jpg, editor_leds.jpg, editor_usb.jpg, editor_wire.jpg, editor_fc.jpg, editor_wire_print.jpg in <docs>/FR/img and EN/img)"""
import asyncio, base64, os, re, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test'))
from playwright.async_api import async_playwright
from paths import TINY, FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, place_with, new_if_asked
from docshots import shoot, BG

async def run(docs, lang, url, b):
    out = os.path.join(docs, lang.upper(), 'img'); P = lambda n: os.path.join(out, n)
    rd = lambda n: open(FIXT / n, encoding='latin1', newline='').read()
    files = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':rd('tinywhoop_20261213.yml'), 'RADIO/radio.yml':rd('radio_20261213.yml'), 'SCRIPTS/SWPAGE/TinyWhoop.txt':open(TINY, encoding='utf-8').read(),
             'THEMES/Air75V2/theme.yml':'---\r\nsummary: \r\n   name: "Air75V2"\r\n   author: ""\r\n   info: ""\r\ncolors: \r\n   SECONDARY1: 0x7A1020\r\n', 'THEMES/Air75V2/background.png':{'b64':base64.b64encode(open(BG, 'rb').read()).decode()},
             'THEMES/Dark/theme.yml':'---\r\nsummary: \r\n   name: "EdgeTX Dark"\r\n   author: ""\r\n   info: ""\r\ncolors: \r\n   SECONDARY1: 0x222222\r\n   SECONDARY3: 0x3A3A3A\r\n'}
    ctx = await b.new_context(viewport={'width':1280, 'height':860})
    for s in (NO_TOUR, FAKE_TREES, BUSY_AUTO, "localStorage.setItem('etxm.lang', JSON.stringify('%s'))" % lang): await ctx.add_init_script(s)
    pg = await ctx.new_page(); await pg.goto(url); await pg.wait_for_timeout(400); await place_with(pg, 'SD', files)
    await pg.click('#bModel'); await pg.click('.mvtab[data-sec=channels]'); await pg.wait_for_timeout(500)
    await pg.evaluate("document.querySelector('[data-key=\"ch:4\"]').scrollIntoView({block:'center'})"); await pg.click('#bCheck'); await pg.wait_for_timeout(300)
    await shoot(pg, P('editor_model.jpg')); await pg.click('#drawerClose')
    await pg.click('.mvtab[data-sec=test]'); await pg.wait_for_timeout(300)
    async def slide(n, v): await pg.evaluate("([n, v]) => { const e = document.querySelector('[data-stick=\"' + n + '\"]'); e.value = v; e.dispatchEvent(new Event('input')); }", [n, v])
    sw = pg.locator('.mvsw')
    await slide('Thr', -100); await pg.wait_for_timeout(200)
    await sw.filter(has_text='SE').locator('button').last.click(); await pg.wait_for_timeout(100)
    await sw.filter(has_text='SF').locator('.mvlk').click(); await pg.wait_for_timeout(500); await slide('Thr', -40); await slide('Ail', 25); await pg.wait_for_timeout(400)
    await pg.evaluate("() => { const m = document.querySelector('#modelview'), r = document.querySelector('.mvgims').getBoundingClientRect(); m.scrollTop += r.bottom - innerHeight + 14; }"); await pg.wait_for_timeout(400)
    await shoot(pg, P('editor_model_test.jpg'))
    for sec, name in (('link', 'editor_links.jpg'), ('ground', 'editor_ground.jpg')):
        await pg.click('.mvtab[data-sec=%s]' % sec); await pg.wait_for_function("() => /µs/.test(document.querySelector('#mvBody').innerText)"); await pg.wait_for_timeout(600)
        if sec == 'ground':
            for k in ('props', 'st:Thr', 'st:Ail', 'st:Ele'): await pg.locator('[data-gr="%s"]' % k).check()
        await pg.evaluate("window.scrollTo(0, 0); document.querySelector('#modelview').scrollTop = 0"); await shoot(pg, P(name))
    await pg.click('#bWrite'); await pg.click('.mvtab[data-sec=ls]'); await pg.click('[data-edit="16"]'); await pg.fill('#mvB', '-90'); await pg.press('#mvB', 'Tab'); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
    await pg.click('[data-edit="9"]'); await pg.wait_for_timeout(700); await pg.evaluate("document.querySelector('[data-key=\"ls:9\"]').scrollIntoView({block:'center'})"); await shoot(pg, P('editor_model_edit.jpg'))
    await pg.click('#mvFormCancel'); await pg.click('.mvtab[data-sec=channels]'); await pg.wait_for_timeout(200)
    await pg.locator('[data-key="ch:0"] button').first.click(); await pg.wait_for_timeout(300); await shoot(pg, P('editor_model_mix.jpg')); await pg.click('#mvFormCancel')
    await pg.click('.mvtab[data-sec=radio]'); await pg.click('[data-redit="2"]'); await pg.wait_for_timeout(700); await shoot(pg, P('editor_theme.jpg'))
    await pg.locator('.mvtab[data-sec=more]').click(force=True); await pg.mouse.move(640, 700); await pg.wait_for_timeout(700); await shoot(pg, P('editor_model_wait.jpg')); await pg.click('#mvNagCancel')
    await pg.set_viewport_size({'width':1280, 'height':1180}); await pg.click('#bOpen'); await pg.wait_for_timeout(400)
    bx = await pg.locator('#modal .dlg').bounding_box(); await shoot(pg, P('editor_open.jpg'), {'x':bx['x'] - 10, 'y':bx['y'] - 10, 'width':bx['width'] + 20, 'height':min(1180 - bx['y'] + 10, bx['height'] + 20)})
    await ctx.close()
    # a new drone, a few needs linked
    here = os.path.dirname(os.path.abspath(__file__)); bare = subprocess.run(['node', '-e', "process.stdout.write(Buffer.from(require('./wirecases.js').bare.replace('name: \"TinyWhoop\"', 'name: \"5 inch\"'), 'latin1'))"], cwd=os.path.join(here, '..', 'test'), capture_output=True, check=True).stdout.decode('latin1'); assert '5 inch' in bare
    ctx = await b.new_context(viewport={'width':1280, 'height':1240})
    for s in ('window.__etxTest = {};', NO_TOUR, FAKE_TREES, BUSY_AUTO, "localStorage.setItem('etxm.lang', JSON.stringify('%s'))" % lang): await ctx.add_init_script(s)
    pg = await ctx.new_page(); await pg.goto(url); await pg.wait_for_timeout(400); await place_with(pg, 'SD', {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':bare, 'RADIO/radio.yml':rd('radio_20261213.yml')}); await new_if_asked(pg)
    await pg.click('#bModel'); await pg.click('.mvtab[data-sec=wire]'); await pg.click('[data-veh=quad]'); await pg.click('#bWrite'); await pg.wait_for_timeout(400)
    for n, c in (('mode', 'SA'), ('turtle', 'SB'), ('beep', 'SC'), ('rth', 'SD'), ('pit', 'P1'), ('light', 'TrimRudRight'), ('arm', 'SE')):
        await pg.click('#wrMore'); await pg.click('.wrall [data-need="%s"]' % n); await pg.wait_for_timeout(200); await pg.click('#wr g[data-c="%s"] .hit' % c); await pg.wait_for_timeout(300)
    await pg.check('#wrC_hold'); await pg.wait_for_timeout(200); await pg.evaluate("document.querySelector('#modelview').scrollTop = 0"); await pg.mouse.move(5, 5); await pg.wait_for_timeout(4500); await shoot(pg, P('editor_wire.jpg'))
    await pg.click('.mvtab[data-sec=fc]'); await pg.wait_for_timeout(900); await pg.mouse.move(5, 5); await pg.evaluate("document.querySelector('#modelview').scrollTop = 0"); await shoot(pg, P('editor_fc.jpg')); await pg.click('.mvtab[data-sec=wire]'); await pg.wait_for_timeout(900)
    cdp = await ctx.new_cdp_session(pg); await cdp.send('Emulation.setDeviceMetricsOverride', {'width':1280, 'height':1240, 'deviceScaleFactor':1.4, 'mobile':False}); await pg.wait_for_timeout(300); await pg.click('#wrPrint'); await pg.wait_for_timeout(900)
    import io; from PIL import Image; d = await pg.evaluate("document.querySelector('.wpsheet').toDataURL('image/png')"); Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').save(P('editor_wire_print.jpg'), quality=86); await ctx.close()
    # the sticks and their LEDs, under the screen of the Buttons page: a rainbow
    ctx = await b.new_context(viewport={'width':1280, 'height':1000})
    for s in (NO_TOUR, FAKE_TREES, BUSY_AUTO, "localStorage.setItem('etxm.lang', JSON.stringify('%s'))" % lang): await ctx.add_init_script(s)
    files['MODELS/model1.yml'] = re.sub(r'(?m)^customFn:[^\n]*\n(?:[ \t]+[^\n]*\n)*', 'customFn: \r\n   0:\r\n      swtch: "ON"\r\n      func: RGB_LED\r\n      def: "rainbw,1,On"\r\n', files['MODELS/model1.yml'])
    pg = await ctx.new_page(); await pg.goto(url); await pg.wait_for_timeout(400); await place_with(pg, 'SD', files); await pg.keyboard.press('t'); await pg.wait_for_timeout(600)
    c = pg.locator('#simbar .gim[data-gim=r]'); await c.scroll_into_view_if_needed(); await pg.evaluate("document.querySelector('.stcap').scrollIntoView({block:'center'})"); await pg.wait_for_timeout(200); bx = await c.bounding_box(); x, y = bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2
    await pg.mouse.move(x, y); await pg.mouse.down(); await pg.mouse.move(x + 14, y - 18, steps=4); await pg.mouse.up(); await pg.mouse.move(5, 5); await pg.wait_for_timeout(700)
    s_, z = await pg.locator('#radio').bounding_box(), await pg.locator('#simbar').bounding_box(); top = z['y'] - 190
    await shoot(pg, P('editor_leds.jpg'), {'x':s_['x'] - 16, 'y':top, 'width':s_['width'] + 32, 'height':min(1000 - top, z['height'] + 200)})
    await ctx.close()
    # the real radio drives: armed on the radio, a stick moved (its report is made here, test/usbpad.js)
    ctx = await b.new_context(viewport={'width':1280, 'height':1000})
    for s in ('window.__etxTest = {};', NO_TOUR, FAKE_TREES, BUSY_AUTO, "localStorage.setItem('etxm.lang', JSON.stringify('%s'))" % lang): await ctx.add_init_script(s)
    pg = await ctx.new_page(); await pg.goto(url); await pg.wait_for_timeout(400); await place_with(pg, 'SD', files); await pg.keyboard.press('t'); await pg.wait_for_timeout(600)
    lib = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test', 'usbpad.js'), encoding='utf-8').read()
    await pg.evaluate("() => { " + lib + "; const d = USBPAD.windows(), o = __etxTest.T.sim.state().out; window.__send = (e) => { for (const [c, v] of Object.entries(e)) o[c - 1] = v; d.send(USBPAD.encode(o)); }; window.__send({3:-1024}); navigator.getGamepads = () => [d.pad()]; dispatchEvent(new Event('gamepadconnected')); }"); await pg.wait_for_timeout(700)
    await pg.evaluate("window.__send({6:0, 1:450, 2:350})"); await pg.wait_for_timeout(900); await pg.evaluate("window.__send({5:1024})"); await pg.wait_for_timeout(4200)
    s_, z = await pg.locator('#stagebar').bounding_box(), await pg.locator('#radio').bounding_box(); await shoot(pg, P('editor_usb.jpg'), {'x':z['x'] - 16, 'y':s_['y'] - 10, 'width':z['width'] + 32, 'height':z['y'] + z['height'] - s_['y'] + 22}); await ctx.close()

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for lang in ('fr', 'en'): await run(sys.argv[1], lang, url, b); print(lang, 'ok')
        await b.close()
    srv.shutdown()
asyncio.run(main())
