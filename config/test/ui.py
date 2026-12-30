import asyncio, sys
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, TINY, FAKESD, SHOTS, launch_args, NO_TOUR
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(viewport={'width':1440,'height':900}, accept_downloads=True, locale='fr-FR')
        await ctx.add_init_script(NO_TOUR)
        await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
        pg.on('console', lambda m: errs.append('CONSOLE '+m.text) if m.type=='error' else None)
        await pg.goto(URL); await pg.wait_for_timeout(800)
        await pg.screenshot(path=f'{SHOTS}/01_welcome.png')
        async with pg.expect_file_chooser() as fc:
            await pg.click('#wMore'); await pg.click('#wOpen')
        await (await fc.value).set_files(TINY); await pg.wait_for_timeout(800)
        await pg.screenshot(path=f'{SHOTS}/02_sample.png')
        assert await pg.locator('#bMode button.on').get_attribute('aria-label') == 'TEST', 'must start in try mode'
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(300)
        # click first button cell on canvas
        box = await pg.locator('#scr').bounding_box()
        await pg.mouse.click(box['x']+box['width']*0.3, box['y']+box['height']*0.25); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{SHOTS}/03_select.png')
        # page 4 volume, then drag handle
        await pg.click('.navitem.page >> nth=1'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{SHOTS}/04_test_page.png')
        hd = pg.locator('.hd.r').first
        hb = await hd.bounding_box()
        await pg.mouse.move(hb['x']+hb['width']/2, hb['y']+hb['height']/2); await pg.mouse.down()
        g = await pg.locator('#strip .grid').bounding_box()
        await pg.mouse.move(g['x']+g['width']*0.45, hb['y']+10, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{SHOTS}/05_dragged.png')
        # general view
        await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{SHOTS}/06_general.png', full_page=False)
        await pg.click('.mchip[data-view=status]'); await pg.wait_for_timeout(300)
        await pg.mouse.click(box['x']+box['width']*0.2, box['y']+box['height']*0.85); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{SHOTS}/07_status.png')
        await pg.click('.mchip[data-view=footer]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'{SHOTS}/08_footer.png')
        # try mode
        await pg.click('.navitem.page >> nth=0'); await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(200)
        await pg.keyboard.press('2'); await pg.keyboard.press('5'); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f'{SHOTS}/09_try.png')
        # save
        try:
            await pg.click('#bSave'); await pg.wait_for_timeout(300)
            async with pg.expect_download(timeout=6000) as d:
                await pg.click('#xCopy')
            dl = await d.value; await dl.save_as(f'{SHOTS}/saved2.txt')
        except Exception as e:
            print('NO DOWNLOAD'); await pg.screenshot(path=f'{SHOTS}/10b_nodl.png'); print(await pg.evaluate("document.querySelector('#modal').innerText"))
        await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{SHOTS}/10_saved.png')
        await pg.keyboard.press('Escape')
        await pg.click('#bOpen'); await pg.wait_for_timeout(250); await pg.click('#hTxt'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'{SHOTS}/11_history.png')
        await pg.keyboard.press('Escape')
        # mobile
        m = await b.new_context(viewport={'width':390,'height':844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='fr-FR')
        await m.add_init_script(NO_TOUR); await m.add_init_script('window.__etxTest = {};')
        mp = await m.new_page(); mp.on('pageerror', lambda e: errs.append('M PAGEERR '+str(e)))
        await mp.goto(URL); await mp.wait_for_timeout(500)
        await mp.screenshot(path=f'{SHOTS}/12_m_welcome.png')
        await mp.evaluate('__etxTest.example()'); await mp.wait_for_timeout(600)
        await mp.screenshot(path=f'{SHOTS}/13_m_sample.png')
        await mp.screenshot(path=f'{SHOTS}/14_m_full.png', full_page=True)
        # 4K
        k = await b.new_context(viewport={'width':3840,'height':2160}, locale='fr-FR')
        await k.add_init_script(NO_TOUR); await k.add_init_script('window.__etxTest = {};')
        kp = await k.new_page(); kp.on('pageerror', lambda e: errs.append('K PAGEERR '+str(e)))
        await kp.goto(URL); await kp.wait_for_timeout(300); await kp.evaluate('__etxTest.example()'); await kp.wait_for_timeout(600)
        await kp.screenshot(path=f'{SHOTS}/15_4k.png')
        print('\n'.join(errs) or 'no errors')
        real = [e for e in errs if 'net::' not in e and 'Failed to load resource' not in e]
        assert not real, real
        print('ui OK')
        await b.close()
asyncio.run(main())
