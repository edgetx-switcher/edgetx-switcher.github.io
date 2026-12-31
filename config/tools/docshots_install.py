"""The window of the installation (screen of the buttons, top bar), for the two manuals, in each language of the interface:
    python3 tools/docshots_install.py <docs folder> [language...]     (writes <docs>/<LANG>/img/install_editor.png)"""
import asyncio, io, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test'))
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test')
def part(name, a, b):   # the tools and the models of the tests
    t = open(os.path.join(HERE, name), encoding='utf-8').read(); return t[t.index(a) if a else 0:t.index(b)]
__file__ = os.path.join(HERE, 'ui51.py'); exec(compile(part('ui51.py', '', '\nasync def f_steps'), 'ui51.py', 'exec'))
exec(part('ui54.py', 'def cut(', 'async def opened')); exec(part('ui54.py', 'MINE = BARE', 'async def f_place'))
from PIL import Image

async def main(docs, langs):
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args()); errs = []
        for l in langs:
            ctx, pg = await page(b, errs, l, viewport={'width':1100, 'height':1000}, device_scale_factor=2); await start(pg, url); await place_with(pg, 'TX15MAX', dict(his(), **{'MODELS/model1.yml':MINE.replace('"Value"', '"Timer"')}))
            await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xSave'); await settle(pg, 1500)
            r = await ev(pg, "() => { const a = document.querySelector('#modal .dlg').getBoundingClientRect(), b = document.querySelector('#wsBar').getBoundingClientRect(); return [a.left, a.top, a.width, b.bottom - a.top + 10]; }")
            d = os.path.join(docs, l.upper(), 'img'); os.makedirs(d, exist_ok=True); im = await pg.screenshot(clip=dict(x=r[0], y=r[1], width=r[2], height=r[3])); await ctx.close()
            Image.open(io.BytesIO(im)).convert('RGB').quantize(256, dither=Image.Dither.NONE).save(os.path.join(d, 'install_editor.png'), optimize=True); print(l, 'ok')
        assert not errs, errs[:3]; await b.close()
asyncio.run(main(sys.argv[1], sys.argv[2:] or 'fr en de es it pt nl pl id ru ja ko zh ar'.split()))
