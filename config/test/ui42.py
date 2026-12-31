# 0.19.0, outside the "Connect" part: the background of the preview is the one of the radio, by itself.
#  bg:  the picture of the theme named in radio.yml, found as the firmware does (the size of the screen first), kept when
#       the model or the theme changes, none for the default theme; the choice made in the settings is respected.
import asyncio, base64, io, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.async_api import async_playwright
import paths
from paths import launch_args, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, place_with
from paths import TINY, FIXT, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)
rd = lambda n: open(FIXT / n, encoding='latin1', newline='').read()
MODEL, RADIO, TXT = rd('tinywhoop_20261213.yml'), rd('radio_20261213.yml'), open(TINY, encoding='utf-8').read()
THEME = '---\r\nsummary: \r\n   name: "Air75V2"\r\n   author: "me"\r\n   info: "x"\r\ncolors: \r\n   PRIMARY1: 0x000000\r\n   SECONDARY1: 0x7A1020\r\n'
def card(model=MODEL, radio=RADIO, **more):
    f = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':model, 'SCRIPTS/SWPAGE/TinyWhoop.txt':TXT, 'THEMES/Air75V2/theme.yml':THEME, 'RADIO/radio.yml':radio}; f.update(more); return f
async def page(b, errs):
    ctx = await b.new_context(viewport={'width':1400, 'height':900})
    for s_ in ('window.__etxTest = {};', NO_TOUR, FAKE_TREES, BUSY_AUTO, "localStorage.setItem('etxm.lang', JSON.stringify('fr'));"): await ctx.add_init_script(s_)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); return ctx, pg

def png(c):
    from PIL import Image
    b = io.BytesIO(); Image.new('RGB', (48, 32), c).save(b, 'PNG'); return {'b64':base64.b64encode(b.getvalue()).decode()}
RED, BLUE, GREEN = png((200, 20, 20)), png((20, 20, 200)), png((20, 160, 20))
T2 = THEME.replace('"Air75V2"', '"Ciel"')
async def bg(pg):
    await pg.wait_for_timeout(500)
    return await pg.evaluate("() => { const i = __etxTest.S.bg; if (!i || !i.naturalWidth) return null; const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v > 100 ? 1 : 0).join(''); }")

async def main():
    url, srv = serve_dist(); errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args()); ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(400)
        two = {'THEMES/Air75V2/background.png':RED, 'THEMES/Ciel/theme.yml':T2, 'THEMES/Ciel/background.png':BLUE, 'THEMES/Ciel/background_480x320.png':GREEN, 'THEMES/Ciel/background_800x480.png':RED}
        await place_with(pg, 'SD', card(**two)); check(await bg(pg) == '100', 'the folder of the radio is opened: its picture is behind the cells, nothing to choose')
        # another card, another theme: the size of the screen of the radio first
        await ctx.close(); ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300); await place_with(pg, 'SD2', card(radio=RADIO.replace('selectedTheme: "Air75V2"', 'selectedTheme: "Ciel"'), **two)); check(await bg(pg) == '010', 'another card: its own theme, the picture made for this screen first')
        await ctx.close(); ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300); await place_with(pg, 'SD3', card(radio=RADIO.replace('selectedTheme: "Air75V2"', 'selectedTheme: "EdgeTX Default"'), **two)); check(await bg(pg) is None, 'the default theme of EdgeTX, whose folder is not there: no picture')
        await ctx.close(); ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300); await place_with(pg, 'SD4', card(**{k:v for k, v in two.items() if 'Air75' not in k})); check(await bg(pg) is None, 'a theme without a picture: none')
        # 0.25.0: found as the firmware does (theme_manager.cpp, mainwindow.cpp): the default theme has its folder; no theme of that name, or without a picture: the same one
        ETX = {'THEMES/EdgeTX/background.png':BLUE}; sel = lambda n: RADIO.replace('selectedTheme: "Air75V2"', n); LONG = 'Un nom de theme vraiment tres long'
        async def one(name, c, want, say, what):
            nonlocal ctx, pg
            await ctx.close(); ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300); await place_with(pg, 'SD', c); r = await bg(pg); w = await pg.evaluate("(() => { document.querySelector('#bTool').click(); document.querySelector('#bSet').click(); return new Promise(ok => setTimeout(() => { const e = document.querySelector('#bgWhat'); ok(e ? e.textContent : null); }, 400)); })()"); check(r == want and w is not None and say in w, '%s: %r %r' % (what, r, w))
        await one('def', card(radio=sel('selectedTheme: "EdgeTX Default"'), **ETX), '001', 'THEMES/EdgeTX/background.png', 'the default theme: its own folder')
        await one('gone', card(radio=sel('selectedTheme: "Parti"'), **two, **ETX), '001', 'Parti', 'a theme that is not on the card: the default one, as on the radio, and it is said')
        await one('bare', card(**{k:v for k, v in two.items() if 'Air75' not in k}, **ETX), '001', 'Air75V2', 'a theme without a picture: the one of EdgeTX')
        await one('long', card(radio=sel('selectedTheme: "%s"' % LONG[:26]), **{'THEMES/Long/theme.yml':THEME.replace('"Air75V2"', '"%s"' % LONG), 'THEMES/Long/background.png':RED}, **ETX), '100', LONG[:26], 'the radio keeps 26 characters of the name')
        await one('old', card(radio=sel(''), **{'THEMES/selectedtheme.txt':'/THEMES/Ciel/theme.yml'}, **two, **ETX), '010', 'Ciel', 'no name in radio.yml: the file of the older versions')
        await one('none', card(radio=sel('selectedTheme: "Parti"')), None, 'Aucune image', 'nothing at all: it is said, and what is missing')
        # a card that does not answer at once: read again; a picture chosen by hand in another project: not kept
        await ctx.close(); ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300); await pg.evaluate("f => { window.__sd = __tree('SD', f); const g = __get(__sd, 'THEMES'), e = g.entries; let n = 0; g.entries = function (){ if (n++ < 3) throw new DOMException('busy', 'NotReadableError'); return e.call(g); }; }", card(**two))
        await pg.evaluate("() => { window.__pick = __sd; }"); await pg.click('#wChange' if await pg.locator('#wChange').count() else '#wOpen'); await pg.wait_for_timeout(6500); check(await bg(pg) == '100', 'the folder did not answer at first: read again by itself')
        await pg.evaluate("() => { __etxTest.prefs.bgMode = 'struct'; __etxTest.prefs.bgPath = '/themes/ciel/background.png'; }"); await pg.evaluate("f => { window.__autre = __tree('Autre', f); window.__pick = __autre; }", card(**two)); await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#oPlace'); await pg.wait_for_timeout(400); await pg.click('#pjPick') if await pg.locator('#pjPick').count() else None; await pg.wait_for_timeout(1800); check(await pg.evaluate("[__etxTest.Struct.name, __etxTest.prefs.bgMode]") == ['Autre', 'radio'] and await bg(pg) == '100', 'another project: the background of its own radio')
        # the theme changed in the Model page: the preview follows
        await ctx.close(); ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300); await place_with(pg, 'SD', card(**two)); check(await bg(pg) == '100', 'back to the first one'); await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('#bWrite'); await pg.wait_for_timeout(200)
        await pg.click('.mvtab[data-sec=radio]'); await pg.wait_for_timeout(200); await pg.click('[data-edit="rad:2"], [data-gedit="rad:2"], #mvThNow >> xpath=ancestor::*[contains(@class,"mvcard")]//button'); await pg.wait_for_timeout(600)
        await pg.locator('[data-th="Ciel"], .mvthc:has-text("Ciel")').first.click(); await pg.wait_for_timeout(200); await pg.click('#mvFormOk'); await pg.wait_for_timeout(300); check(await bg(pg) == '010', 'another theme chosen in the Model page: its picture')
        await pg.click('#bUndo'); await pg.wait_for_timeout(300); check(await bg(pg) == '100', 'undone: the first picture'); await pg.click('#bModel'); await pg.wait_for_timeout(300)
        # the choice of the pilot
        await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD); s = pg.locator('.bgseg button'); check(await s.first.get_attribute('aria-checked') == 'true' or 'on' in (await s.first.get_attribute('class') or ''), 'settings: « that of the radio » is the one chosen'); await s.nth(1).click(); check(await bg(pg) is None, 'none, if one prefers')
        await pg.reload(); await pg.wait_for_timeout(1500); check(await pg.evaluate("JSON.parse(localStorage.getItem('etxm.prefs')).bgMode") == 'none', 'and it stays so'); await ctx.close()
        # who had chosen nothing before: the radio's own; who had chosen a picture: untouched
        for was, now in (({'bgMode':'none', 'bgPath':''}, 'radio'), ({'bgMode':'struct', 'bgPath':'/images/x.png'}, 'struct'), ({'bgMode':'file'}, 'file')):
            import json; ctx, pg = await page(b, errs); await ctx.add_init_script("if (!localStorage.getItem('etxm.prefs')) localStorage.setItem('etxm.prefs', '%s');" % json.dumps(was)); await pg.goto(url); await pg.wait_for_timeout(400); await place_with(pg, 'SD', card(**two)); await pg.wait_for_timeout(300)
            r = await bg(pg); check(r == '100', 'from an older version, %s, whose picture is not there: the one of the radio, never a dark screen: %s' % (was['bgMode'], r)); await ctx.close()
        await b.close()
    srv.shutdown() if hasattr(srv, 'shutdown') else None
    if errs: raise SystemExit('page errors: %s' % errs)
    print('OK ui42')
if __name__ == '__main__': asyncio.run(main())
