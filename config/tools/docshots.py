"""Screenshots of the editor for its manual, in French and English:
    python3 tools/docshots.py <docs folder>     (writes <docs>/FR/img and <docs>/EN/img)"""
import asyncio, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test'))
from playwright.async_api import async_playwright
import paths
from paths import URL, TINY, FIXT, launch_args, NO_TOUR
from fakefs import FAKE_TREES
from PIL import Image

BG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fond_whoop.png')


async def set_bg(pg):
    """Preview background: tool settings > background > Image... (tools/fond_whoop.png, the TinyWhoop photo)."""
    await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(400); await pg.evaluate(paths.UNFOLD)
    async with pg.expect_file_chooser() as fc:
        await pg.click('#modal .seg button >> text=Image…')
    await (await fc.value).set_files(BG); await pg.wait_for_timeout(700)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)

T = {'fr': {'my': 'Ma radio', 'edit': 'EDITION', 'sim': 'TEST', 'gen': 'Réglages généraux', 'dir': 'Choisir le répertoire…'},
     'en': {'my': 'My radio', 'edit': 'EDIT', 'sim': 'TEST', 'gen': 'General settings', 'dir': 'Choose the folder…'}}


async def shoot(pg, path, clip=None):
    for _ in range(50):                                   # no passing message on the pictures
        if not await pg.locator('#toast.show').count(): break
        await pg.wait_for_timeout(100)
    tmp = path + '.png'
    await pg.screenshot(path=tmp, clip=clip)
    Image.open(tmp).convert('RGB').save(path, quality=86); os.remove(tmp)


async def run(docs, lang):
    out = os.path.join(docs, lang.upper(), 'img'); os.makedirs(out, exist_ok=True)
    t = T[lang]
    tiny = open(TINY, encoding='utf-8').read()
    yml = open(FIXT / 'tinywhoop_20261213.yml', encoding='latin1', newline='').read(); rad = open(FIXT / 'radio_20261213.yml', encoding='latin1', newline='').read()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(locale='fr-FR' if lang == 'fr' else 'en-US', viewport={'width': 1440, 'height': 900}, device_scale_factor=1)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES)
        await ctx.add_init_script("localStorage.setItem('etxm.lang', JSON.stringify('%s'))" % lang)
        pg = await ctx.new_page()
        await pg.goto(URL); await pg.wait_for_timeout(400)
        if await pg.locator('#uiLang').input_value() != lang:
            await pg.click('#bTool'); await pg.select_option('#uiLang', lang); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
        sd = {'/edgetx.sdcard.version': '2.12', '/MODELS/model1.yml': yml, '/RADIO/radio.yml': rad, '/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny, '/SOUNDS/fr': None}
        radio = {'/edgetx.sdcard.version': '2.12', '/MODELS/model1.yml': yml, '/RADIO/radio.yml': rad, '/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny.replace('\n', '\n# radio\n', 1), '/SCRIPTS/SWPAGE/swlib.lua': 'M.VERSION = "0.6.9"\n'}
        await pg.evaluate('([a, r, n]) => { window.__sd = __tree(n, a); window.__radio = __tree("TX15", r); __pick = __sd; }', [sd, radio, t['my']])
        await shoot(pg, os.path.join(out, 'editor_home.jpg'), {'x': 0, 'y': 0, 'width': 1440, 'height': 900})
        # the working place: its only set opens at once
        # the copy from the radio: the three steps, the radio recognised
        await pg.click('#wUsb'); await pg.wait_for_timeout(300); await pg.evaluate('() => { __pick = __radio; }'); await pg.click('#rcSrc'); await pg.wait_for_selector('.rstep.done'); await pg.wait_for_timeout(500)
        box = await pg.locator('#modal .dlg').bounding_box(); await shoot(pg, os.path.join(out, 'editor_steps.jpg'), {'x': box['x'] - 4, 'y': box['y'] - 4, 'width': box['width'] + 8, 'height': box['height'] + 8})
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200); await pg.evaluate('() => { __pick = __sd; }')
        await pg.click('#wPlace'); await pg.wait_for_timeout(1800)
        await pg.click('#bClose'); await pg.wait_for_timeout(300); await pg.click('#modal footer .pri'); await pg.wait_for_timeout(600)
        await shoot(pg, os.path.join(out, 'editor_resume.jpg'), {'x': 0, 'y': 0, 'width': 1440, 'height': 700}); await pg.click('#wResume'); await pg.wait_for_timeout(1500)
        await set_bg(pg)
        await shoot(pg, os.path.join(out, 'editor_simulation.jpg'))
        await pg.click('#bEdit'); await pg.wait_for_timeout(200)
        await pg.click('.key >> nth=1'); await pg.wait_for_timeout(500)
        await shoot(pg, os.path.join(out, 'editor_edit.jpg'))
        # confirmation by telemetry: Status tab
        await pg.set_viewport_size({'width': 1440, 'height': 1180}); await pg.click('#menus button >> nth=2'); await pg.wait_for_timeout(300)
        await pg.click('#teCard label.togrow'); await pg.wait_for_timeout(200); await pg.click('[data-teopen="5"]'); await pg.wait_for_timeout(400)
        await pg.evaluate("document.querySelector('#insp').scrollTop = 1e4; document.querySelector('#teCard').scrollIntoView({block:'end'})"); await pg.mouse.move(700, 1150); await pg.wait_for_timeout(300)
        await shoot(pg, os.path.join(out, 'editor_telemetry.jpg'))
        await pg.click('#bUndo'); await pg.set_viewport_size({'width': 1440, 'height': 900}); await pg.click('#navlist .navitem.page >> nth=0'); await pg.click('.key >> nth=1'); await pg.wait_for_timeout(400)
        # export menu and copy to the radio
        await pg.click('#bSave'); await pg.wait_for_timeout(400)
        bx = await pg.locator('#modal .dlg').bounding_box(); await shoot(pg, os.path.join(out, 'editor_export.jpg'), {'x': 300, 'y': max(0, bx['y'] - 30), 'width': 840, 'height': bx['height'] + 60})
        await pg.evaluate('() => { __pick = __radio; }')
        await pg.click('#xCopy'); await pg.wait_for_timeout(400); await pg.click('#wsPickDir'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(400)
        box = await pg.locator('#modal .dlg').bounding_box()
        await shoot(pg, os.path.join(out, 'editor_copy.jpg'), {'x': box['x'] - 10, 'y': box['y'] - 10, 'width': box['width'] + 20, 'height': min(box['height'] + 20, 900 - box['y'] + 10)})
        await pg.evaluate('() => { __slow = 350; }')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(1300)
        box = await pg.locator('#busy .bzbox').bounding_box()
        await shoot(pg, os.path.join(out, 'editor_busy.jpg'), {'x': box['x'] - 40, 'y': box['y'] - 30, 'width': box['width'] + 80, 'height': box['height'] + 60})
        await pg.evaluate('() => { __slow = 0; }')
        await pg.wait_for_selector('#busyOk', timeout=60000); await pg.click('#busyOk'); await pg.wait_for_timeout(300)
        # history, journal, profiles
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#hTxt'); await pg.wait_for_timeout(500)
        await shoot(pg, os.path.join(out, 'editor_history.jpg'))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await pg.click('#bTool'); await pg.wait_for_timeout(500)
        await shoot(pg, os.path.join(out, 'editor_journal.jpg'))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#oNew'); await pg.wait_for_timeout(300)
        if await pg.locator('#modal footer button.pri').count() and ('export' in (await pg.locator('#modal').inner_text()).lower()):
            await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(300)
        await pg.click('#modal footer button >> nth=1'); await pg.wait_for_timeout(500)
        await shoot(pg, os.path.join(out, 'editor_profiles.jpg'))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        await ctx.close()
        # phone
        m = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='fr-FR' if lang == 'fr' else 'en-US')
        await m.add_init_script(NO_TOUR); await m.add_init_script(FAKE_TREES)
        await m.add_init_script("localStorage.setItem('etxm.lang', JSON.stringify('%s'))" % lang)
        pm = await m.new_page(); await pm.goto(URL); await pm.wait_for_timeout(400)
        if await pm.locator('#uiLang').input_value() != lang:
            await pm.click('#bTool'); await pm.select_option('#uiLang', lang); await pm.keyboard.press('Escape'); await pm.wait_for_timeout(500)
        await pm.evaluate('([a, n]) => { __pick = __tree(n, a); }', [sd, t['my']]); await pm.click('#wPlace'); await pm.wait_for_timeout(1800)
        await set_bg(pm)
        tmp = os.path.join(out, 'editor_phone.png'); await pm.screenshot(path=tmp)
        im = Image.open(tmp).convert('RGB'); im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS); im.save(os.path.join(out, 'editor_phone.jpg'), quality=86); os.remove(tmp)
        await b.close()


if __name__ == '__main__':
    for lang in ('fr', 'en'):
        asyncio.run(run(sys.argv[1], lang)); print(lang, 'ok')
