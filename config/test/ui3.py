import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, TINY, FAKESD, SHOTS, launch_args, NO_TOUR
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(**launch_args(['--autoplay-policy=no-user-gesture-required']))
    ctx=await b.new_context(locale='fr-FR', viewport={'width':1440,'height':1000})
    await ctx.add_init_script(NO_TOUR)
    await ctx.add_init_script('''delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;
      window.__played=[]; const st=AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start=function(...a){ window.__played.push(this.buffer && this.buffer.duration); return st.apply(this,a); };''')
    pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(300)
    await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
    await pg.screenshot(path=f'{SHOTS}/30_tool.png')
    await pg.set_input_files('.dlg input[webkitdirectory]', FAKESD); await pg.wait_for_timeout(500)
    await pg.click('.dlg >> text=Depuis la structure'); await pg.wait_for_timeout(400)
    await pg.select_option('.dlg select >> nth=0', index=1); await pg.wait_for_timeout(300)
    await pg.click('.dlg .shapepick button[data-shape=rect]'); await pg.wait_for_timeout(200)
    await pg.screenshot(path=f'{SHOTS}/31_tool2.png', full_page=False)
    await pg.click('.dlg footer >> text=Fermer')
    await pg.click('#bTool') if await pg.locator('#hub:not([hidden])').count() else None; await pg.wait_for_selector('#wResume'); await pg.click('#wResume'); await pg.wait_for_timeout(900)
    await pg.screenshot(path=f'{SHOTS}/32_openstruct.png')
    if await pg.locator('#modal .omodel').count(): await pg.click('#modal .omodel >> nth=0'); await pg.wait_for_timeout(600)
    await pg.screenshot(path=f'{SHOTS}/33_edit.png')
    assert await pg.locator('#bMode button.on').get_attribute('aria-label') == 'TEST'
    await pg.wait_for_timeout(500)
    labs = await pg.locator('.stsrc').all_inner_texts(); print('labels', labs, await pg.locator('.stn').all_inner_texts())
    assert 'SE - CH5' in labs and 'SB - CH7' in labs, labs
    n0 = len(await pg.evaluate('window.__played'))
    await pg.locator('.stcell input >> nth=0').fill('100'); await pg.wait_for_timeout(900)
    snd = (await pg.evaluate('window.__played'))[n0:]; print('status sound', snd)
    assert not snd, 'a cell of the status table was heard: the radio does not say them'
    await pg.screenshot(path=f'{SHOTS}/33b_status.png', full_page=True)
    # CH5 back to 0 (disarmed) before pressing the keys
    await pg.locator('.stcell input >> nth=0').fill('0'); await pg.wait_for_timeout(900)
    n1 = len(await pg.evaluate('window.__played'))
    await pg.locator('#scr').focus(); await pg.evaluate('document.activeElement.blur()')
    await pg.keyboard.press('2'); await pg.wait_for_timeout(100); await pg.keyboard.press('3'); await pg.wait_for_timeout(900)
    await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(700)
    pl = (await pg.evaluate('window.__played'))[n1:]; print('played', pl)
    assert len(pl) >= 2, 'key announcements not played'
    await pg.screenshot(path=f'{SHOTS}/34_sim.png')
    await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
    await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(200)
    await pg.locator('#insp input.in >> nth=0').fill('TinyWhoopX'); await pg.wait_for_timeout(300)
    await pg.click('#bSave'); await pg.wait_for_timeout(300)
    async with pg.expect_download() as dl:
        await pg.click('#xSave')
    await pg.wait_for_timeout(500)
    print('after save dialog:', await pg.locator('#modal').inner_text())
    print(errs)
    assert not errs, errs
    print('ui3 OK')
    await b.close()
asyncio.run(main())
