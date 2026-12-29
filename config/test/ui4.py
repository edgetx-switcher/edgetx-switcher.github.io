import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import TINY, FAKESD, SHOTS, launch_args, NO_TOUR, serve_dist
async def main():
  URL, srv = serve_dist()
  async with async_playwright() as p:
    b=await p.chromium.launch(**launch_args())
    ctx=await b.new_context(locale='fr-FR', viewport={'width':2560,'height':1300})
    await ctx.add_init_script(NO_TOUR)
    await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
    pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(300)
    async with pg.expect_file_chooser() as fc:
      await pg.click('text=Ouvrir mon fichier')
    await (await fc.value).set_files(TINY); await pg.wait_for_timeout(800)
    await pg.screenshot(path=f'{SHOTS}/50_wide.png')
    # 4 buttons
    await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
    await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(300)
    await pg.click('button:has-text("4 boutons")'); await pg.wait_for_timeout(300)
    print('dialog:', await pg.locator('#modal').inner_text())
    await pg.screenshot(path=f'{SHOTS}/51_drop.png')
    await pg.click('#modal button.pri'); await pg.wait_for_timeout(500)
    print('check:', await pg.locator('#bCheck').inner_text())
    await pg.click('#bCheck'); await pg.wait_for_timeout(400)
    print('issues:', (await pg.locator('#modal').inner_text())[:1500] if await pg.locator('#modal.open').count() else await pg.locator('.inspIssues').all_inner_texts())
    await pg.screenshot(path=f'{SHOTS}/52_after4.png')
    if await pg.locator('#modal.open').count(): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
    # close -> welcome
    await pg.click('#bClose'); await pg.wait_for_timeout(400)
    if await pg.locator('#modal.open').count(): await pg.click('#modal button.pri'); await pg.wait_for_timeout(300)
    print('welcome resume:', await pg.locator('.card.resume').inner_text())
    await pg.reload(); await pg.wait_for_timeout(600)
    print('after reload welcome:', await pg.locator('#welcome').is_visible())
    await pg.click('#bTool'); await pg.select_option('#uiLang', 'en'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200); await pg.reload(); await pg.wait_for_timeout(500)
    print('lang after reload:', await pg.locator('#uiLang').input_value())
    await pg.click('#bTool'); await pg.select_option('#uiLang', 'fr'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    # the welcome page is rebuilt after the language change: wait for it, and retry once if it was rebuilt under the click
    for attempt in range(3):
        if await pg.locator('#app').is_visible(): break
        try:
            await pg.wait_for_selector('.card.resume button.pri', timeout=8000); await pg.click('.card.resume button.pri', timeout=8000); break
        except Exception:
            if attempt == 2: raise
            await pg.reload(); await pg.wait_for_timeout(1000); await pg.click('#bTool'); await pg.select_option('#uiLang', 'fr'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(800)
    await pg.wait_for_timeout(600)
    print('resumed file:', await pg.locator('#fname').input_value(), 'mode', await pg.locator('#bMode button.on').get_attribute('aria-label'))
    await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
    await pg.click('.mchip[data-view=status]'); await pg.wait_for_timeout(300)
    await pg.click('.cellgrid button >> nth=3') if await pg.locator('.cellgrid button').count() else None
    await pg.wait_for_timeout(300)
    if await pg.locator('.in.swname').count():
        await pg.fill('.in.swname','sa'); await pg.wait_for_timeout(200)
    await pg.screenshot(path=f'{SHOTS}/54_status_edit.png')
    await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(300)
    labs = await pg.locator('.stsrc').all_inner_texts(); print('sim labels', labs)
    assert 'SA - CH6' in labs, labs
    await pg.screenshot(path=f'{SHOTS}/55_try.png')
    print('errs', errs)
    assert not errs, errs
    print('ui4 OK')
    await b.close()
asyncio.run(main())
