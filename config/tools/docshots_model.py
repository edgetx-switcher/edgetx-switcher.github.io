"""Screenshots of the Model view for the editor's manual, in French and English:
    python3 tools/docshots_model.py <docs folder>     (writes editor_model*.jpg, editor_links.jpg, editor_ground.jpg, editor_open.jpg, editor_theme.jpg in <docs>/FR/img and EN/img)"""
import asyncio, base64, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test'))
from playwright.async_api import async_playwright
from paths import TINY, FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, place_with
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

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for lang in ('fr', 'en'): await run(sys.argv[1], lang, url, b); print(lang, 'ok')
        await b.close()
    srv.shutdown()
asyncio.run(main())
