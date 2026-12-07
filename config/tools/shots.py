import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'test'))
from paths import URL, TINY, SHOTS, launch_args, NO_TOUR
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**launch_args())
    ctx=await b.new_context(locale='fr-FR', viewport={'width':1440,'height':1000})
    await ctx.add_init_script(NO_TOUR)
    await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker;')
    pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(300)
    async with pg.expect_file_chooser() as fc: await pg.click('text=Ouvrir mon fichier')
    await (await fc.value).set_files(TINY); await pg.wait_for_timeout(600)
    await pg.click('.seg >> text=SIMULATION')
    await pg.keyboard.press('2'); await pg.keyboard.press('5'); await pg.wait_for_timeout(150)
    await pg.locator('#radio').screenshot(path=f'{SHOTS}/r1.png')
    await pg.click('.togrow >> text=Footer'); await pg.wait_for_timeout(200)
    await pg.locator('#radio').screenshot(path=f'{SHOTS}/r2_footer.png')
    await pg.click('.togrow >> text=Footer'); await pg.click('.togrow >> text=Armé'); await pg.wait_for_timeout(200)
    await pg.locator('#radio').screenshot(path=f'{SHOTS}/r3_lock.png')
    await pg.click('.togrow >> text=Armé')
    await pg.click('.navitem.page >> nth=2'); await pg.wait_for_timeout(200)
    await pg.locator('#radio').screenshot(path=f'{SHOTS}/r4_leds2.png')
    await pg.click('button:has-text("Toutes les tailles")'); await pg.wait_for_timeout(400)
    await pg.locator('#compare').screenshot(path=f'{SHOTS}/r5_compare.png')
    print(errs)
    await b.close()
asyncio.run(main())
