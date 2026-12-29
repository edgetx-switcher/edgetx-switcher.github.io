import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, TINY, FAKESD, SHOTS, launch_args, NO_TOUR
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**launch_args())
    ctx=await b.new_context(viewport={'width':1440,'height':900},locale='fr-FR',accept_downloads=True)
    await ctx.add_init_script(NO_TOUR)
    await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker;')
    pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(400)
    await pg.click('text=Nouveau fichier'); await pg.fill('.dlg input','Quad5'); await pg.click('.dlg >> text=Créer'); await pg.wait_for_timeout(300)
    # select SW1 key, type text
    await pg.click('.key >> nth=0'); await pg.wait_for_timeout(200)
    inp=pg.locator('#insp input.in').first
    await inp.fill(''); await inp.type('ARM')
    await pg.wait_for_timeout(200)
    # add logical switch output
    await pg.click('#insp >> text=Inter logique'); await pg.wait_for_timeout(200)
    # color ON red
    await pg.click('#insp .sw button[title^="Rouge"] >> nth=0'); await pg.wait_for_timeout(200)
    # 6 columns then type long text to test blocking
    await pg.click('.key >> nth=1'); await pg.wait_for_timeout(200)
    # stretch SW2 to SW4 via keyboard handle
    hd=pg.locator('.bub >> nth=1').locator('.hd.r'); await hd.focus(); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(300)
    await pg.click('#insp >> text=Exclusif'); await pg.wait_for_timeout(200)
    # add GV to SW3 (in exclusive group)
    await pg.click('.key >> nth=2'); await pg.wait_for_timeout(200)
    await pg.click('#insp >> text=Variable globale'); await pg.wait_for_timeout(200)
    # pictogram on SW6
    await pg.click('.key >> nth=5'); await pg.click('#insp >> text=Pictogramme…'); await pg.click('.pickgrid button[aria-label="BOLT"]'); await pg.wait_for_timeout(200)
    # add page, set 6 columns
    await pg.click('text=Ajouter une page'); await pg.wait_for_timeout(200)
    await pg.click('#insp .seg >> text=6'); await pg.wait_for_timeout(200)
    # footer enable
    # 0.13.0: the second page brought the Footer menu, arrows on SW1 and SW6; another arrow on SW2
    await pg.click('.mchip[data-view=footer]'); await pg.wait_for_timeout(200); assert await pg.locator('#insp input.tog').first.is_checked(), 'Footer menu added with the second page'
    await pg.click('.key >> nth=1'); await pg.click('#insp >> text=Utilisé'); await pg.wait_for_timeout(100)
    await pg.click('#insp >> text=Temporaire'); await pg.click('#insp >> text=Page précédente'); await pg.wait_for_timeout(200)
    # status
    await pg.click('.mchip[data-view=status]'); await pg.click('#insp >> text=Afficher le tableau d’état'); await pg.wait_for_timeout(300)
    await pg.screenshot(path=f'{SHOTS}/20_new.png')
    txt=await pg.evaluate("document.querySelector('#bCheck').textContent")
    print('check:',txt)
    await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD); await pg.click('text=Afficher le texte du fichier'); await pg.wait_for_timeout(300)
    t=await pg.input_value('#textview textarea'); print(t)
    # inject an error via text
    await pg.fill('#textview textarea', t.replace('SW1 = ','SW1 = bad name, ',1)); await pg.click('text=Appliquer ce texte'); await pg.wait_for_timeout(300)
    print('check2:', await pg.evaluate("document.querySelector('#bCheck').textContent"))
    await pg.click('#bSave'); await pg.wait_for_timeout(300); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{SHOTS}/21_blocked.png')
    await pg.click('.dlg >> text=Voir les erreurs'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{SHOTS}/22_issues.png')
    await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
    print('after undo:', await pg.evaluate("document.querySelector('#bCheck').textContent"))
    print('ERRORS', errs)
    assert not errs, errs
    print('ui2 OK')
    await b.close()
asyncio.run(main())
