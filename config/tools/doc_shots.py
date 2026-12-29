"""Screenshots of the editor for its user manual: python3 tools/doc_shots.py <output folder> [FR|EN]
The model file is the reference TinyWhoop.txt, with the language lines of the chosen language."""
import asyncio, os, sys
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test'))
import paths
from paths import URL, TINY, launch_args, NO_TOUR

OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/edshots'
LANG = (sys.argv[2] if len(sys.argv) > 2 else 'FR').upper()
UI = {'FR': {'open': 'Ouvrir mon fichier', 'general': 'Réglages généraux', 'edit': 'EDITION', 'locale': 'fr-FR'},
      'EN': {'open': 'Open my file', 'general': 'General settings', 'edit': 'EDIT', 'locale': 'en-US'}}[LANG]
SUBST = {'EN': {'LANGUAGE     = FR': 'LANGUAGE     = EN', 'LOCK_TEXT    = VERROUILLE': 'LOCK_TEXT    = LOCKED',
                'EMPTY_TEXT   = VIDE': 'EMPTY_TEXT   = EMPTY', 'SOUND_DIR     = /SOUNDS/fr/': 'SOUND_DIR     = /SOUNDS/en/'}}.get(LANG, {})
MODEL = TINY
if SUBST:
    import tempfile
    txt = open(TINY, encoding='utf-8').read()
    for a, b in SUBST.items():
        assert a in txt, a
        txt = txt.replace(a, b)
    MODEL = os.path.join(tempfile.mkdtemp(), 'TinyWhoop.txt')
    open(MODEL, 'w', encoding='utf-8').write(txt)
INIT = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker; ' \
       'try { localStorage.setItem("etxm.lang", JSON.stringify("%s")); } catch (e) {}' % LANG.lower()
os.makedirs(OUT, exist_ok=True)


async def open_file(pg):
    async with pg.expect_file_chooser() as fc:
        await pg.click('text=' + UI['open'])
    await (await fc.value).set_files(MODEL); await pg.wait_for_timeout(900)


BG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fond_whoop.png')


async def set_bg(pg):
    """Preview background: tool settings > Fond d'ecran de l'apercu > Image... (tools/fond_whoop.png)."""
    await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(500); await pg.evaluate(paths.UNFOLD)
    async with pg.expect_file_chooser() as fc:
        await pg.click('.seg button >> text=Image…')
    await (await fc.value).set_files(BG); await pg.wait_for_timeout(600)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        # desktop
        ctx = await b.new_context(locale=UI['locale'], viewport={'width': 1600, 'height': 960}, device_scale_factor=1, color_scheme='light')
        await ctx.add_init_script(NO_TOUR)
        await ctx.add_init_script(INIT)
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(500)
        await pg.screenshot(path=f'{OUT}/ed_accueil.png')
        await open_file(pg)
        await set_bg(pg)
        await pg.screenshot(path=f'{OUT}/ed_simulation.png')
        await pg.click('#bEdit'); await pg.wait_for_timeout(300)
        await pg.click('#strip .key >> nth=1'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{OUT}/ed_edition.png')
        await pg.click('.mchip >> text=' + UI['general']); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{OUT}/ed_reglages.png')
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#hTxt'); await pg.wait_for_timeout(500)
        await pg.screenshot(path=f'{OUT}/ed_historique.png')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(500); await pg.evaluate(paths.UNFOLD)
        await pg.screenshot(path=f'{OUT}/ed_outil.png')
        await ctx.close()
        # phone
        ctx = await b.new_context(locale=UI['locale'], viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, color_scheme='light')
        await ctx.add_init_script(NO_TOUR)
        await ctx.add_init_script(INIT)
        pg = await ctx.new_page()
        await pg.goto(URL); await pg.wait_for_timeout(500)
        await open_file(pg)
        await set_bg(pg)
        await pg.screenshot(path=f'{OUT}/ed_mobile.png')
        await ctx.close()
        print('errs', errs)
        await b.close()
asyncio.run(main())
