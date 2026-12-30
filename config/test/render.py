# Screen preview, picture for picture: every page of TinyWhoop, of 14 shipped examples and of the test files, in
# EDITION and in TEST (title bar left out in TEST: it shows the mode name), and the Footer menu, are compared with
# the fingerprints kept in render_golden.json (made from the editor 0.7.6, identical up to 0.8.0; 0.8.1: the 6 pictures
# of touch_ok.txt in EDITION show "MODE EDITION" in the virtual top bar; 0.8.2: mode badge E / T in the top-left corner
# of the bar instead of the mode label, everything under the bar checked identical to 0.8.1).
# A difference means the drawing of the radio screen changed: on purpose → python3 test/render.py --update
import asyncio, glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.async_api import async_playwright
from paths import ROOT, TINY, launch_args, NO_TOUR, serve_dist

GOLD = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'render_golden.json')
FILES = [TINY] + sorted(glob.glob(str(ROOT / 'reference/swpage/SCRIPTS/SWPAGE/LANG/*/MODEL_EXAMPLE.txt'))) + sorted(glob.glob(str(ROOT / 'test/fixtures/*.txt')))
FREEZE = '''(() => { const t0 = 1000000000000, D = Date; class F extends D { constructor(...a){ if (a.length) super(...a); else super(t0); } static now(){ return t0; } } window.Date = F; })()'''
GRAB = '''(mask) => { const c = document.querySelector('#scr'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  const tb = mask ? Math.round(c.height * 0.2) : 0; let h = 2166136261 >>> 0;
  for (let i = tb * c.width * 4; i < d.length; i++){ h ^= d[i]; h = Math.imul(h, 16777619) >>> 0; } return c.width + 'x' + c.height + ':' + h.toString(16); }'''

async def main():
    URL, srv = serve_dist(); out = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for f in FILES:
            # fixed time zone: the clock of the touch-mode top bar shows the local hour (GitHub machines are in UTC)
            ctx = await b.new_context(locale='fr-FR', timezone_id='Europe/Paris', viewport={'width': 1400, 'height': 900})
            await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FREEZE)
            await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
            pg = await ctx.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
            async with pg.expect_file_chooser() as fc:
                await pg.click('#wMore'); await pg.click('#wOpen')
            await (await fc.value).set_files(f); await pg.wait_for_timeout(700)
            if await pg.locator('#modal.open').count(): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
            key = os.path.relpath(f, ROOT)
            for i in range(await pg.locator('#navlist .navitem.page').count()):
                await pg.locator('#navlist .navitem.page >> nth=%d' % i).click(); await pg.wait_for_timeout(120)
                for m in (0, 1):
                    await pg.locator('#bMode button >> nth=%d' % m).click(); await pg.wait_for_timeout(150)
                    out['%s p%d %s' % (key, i + 1, 'edit' if m == 0 else 'test')] = await pg.evaluate(GRAB, m == 1)
            if await pg.locator('.mchip[data-view=footer]').count():
                await pg.locator('.mchip[data-view=footer]').click(); await pg.wait_for_timeout(150)
                await pg.locator('#bEdit').click(); await pg.wait_for_timeout(150)
                sw = pg.locator('#stagebar label:has([data-tt=foot])')   # the Footer switch alone shows the menu
                if await sw.count(): await sw.click(); await pg.wait_for_timeout(150)
                out['%s footer edit' % key] = await pg.evaluate(GRAB, False)
            await ctx.close()
        await b.close()
    srv.shutdown()
    if '--update' in sys.argv:
        json.dump(out, open(GOLD, 'w'), indent=0, sort_keys=True); print('render golden written:', len(out), 'pictures'); return
    gold = json.load(open(GOLD))
    diff = [k for k in gold if out.get(k) != gold[k]] + [k for k in out if k not in gold]
    if diff:
        for k in diff[:15]: print('DIFF', k, gold.get(k), out.get(k))
        raise SystemExit('render: %d of %d pictures differ from the reference' % (len(diff), len(gold)))
    print('render OK: %d pictures identical to the reference' % len(gold))

asyncio.run(main())
