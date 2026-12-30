"""SIMULATION mode: the "Armed" switch and the arming channel (LOCK_ARMED) move together, with the
announcement of the new channel value; key labels follow their cell (TEXT_OFF while inactive);
EDITION / SIMULATION switch in red / green."""
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, TINY, SHOTS, launch_args, NO_TOUR



async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(**launch_args())
    ctx = await b.new_context(locale='fr-FR', viewport={'width': 1600, 'height': 1000})
    await ctx.add_init_script(NO_TOUR)
    await ctx.add_init_script('delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;')
    pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(300)
    async with pg.expect_file_chooser() as fc:
      await pg.click('#wMore'); await pg.click('#wOpen')
    await (await fc.value).set_files(TINY); await pg.wait_for_timeout(800)

    # mode switch: names and colours
    words = "[...document.querySelectorAll('#bMode button')].map(b => b.innerText.trim())"
    assert await pg.evaluate(words) == ['EDITION', 'T'], await pg.evaluate(words)   # as Write / Read: the mode you are in is its capital, the other a word
    on = pg.locator('#bMode button.on span:visible')
    bg = await on.evaluate('e => getComputedStyle(e).backgroundColor')
    assert bg == 'rgb(0, 255, 0)', bg
    await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
    assert await pg.evaluate(words) == ['E', 'TEST'], await pg.evaluate(words)
    bg = await on.evaluate('e => getComputedStyle(e).borderTopColor')   # the red blinks: its frame stays
    assert bg == 'rgb(225, 20, 20)', bg
    await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(300)

    st1 = 'input[aria-label^="ST1 "]'
    lab1 = '.stcell:has(input[aria-label^="ST1 "]) b'
    tog = '#armTog'
    assert not await pg.locator(tog).is_checked()
    assert await pg.locator(st1).input_value() == '0'
    # Armed switch -> channel at full travel, label of the armed value
    await pg.click('label:has(#armTog)'); await pg.wait_for_timeout(300)
    assert await pg.locator(tog).is_checked()
    assert await pg.locator(st1).input_value() == '100', await pg.locator(st1).input_value()
    assert await pg.locator(lab1).inner_text() == 'ARMED'
    await pg.screenshot(path=f'{SHOTS}/60_armed_switch.png')
    # channel -> Armed switch
    async def slide(v):
      await pg.locator(st1).evaluate('(el, v) => { el.value = v; el.dispatchEvent(new Event("input", {bubbles: true})); }', v)
      await pg.wait_for_timeout(200)
    await slide(0)
    assert not await pg.locator(tog).is_checked(), 'channel at 0: disarmed'
    await slide(100)
    assert await pg.locator(tog).is_checked(), 'channel at 100: armed'
    await slide(30)
    assert not await pg.locator(tog).is_checked(), 'channel at 30: disarmed (threshold 50)'
    await slide(60)
    assert await pg.locator(tog).is_checked(), 'channel at 60: armed'
    await pg.screenshot(path=f'{SHOTS}/61_armed_channel.png')
    # switch off -> back to the disarmed value
    await pg.click('label:has(#armTog)'); await pg.wait_for_timeout(300)
    assert not await pg.locator(tog).is_checked()
    assert await pg.locator(st1).input_value() == '0'
    assert await pg.locator(lab1).inner_text() == 'DISARMED'

    # key labels follow their cell: page 3, SW5 / SW6 with TEXT_OFF
    await pg.click('.pgarrow >> nth=1'); await pg.wait_for_timeout(200)
    await pg.click('.pgarrow >> nth=1'); await pg.wait_for_timeout(300)
    kt = lambda n: pg.locator('#strip .key >> nth=%d' % (n - 1)).locator('.kt')
    assert await kt(5).inner_text() == 'BIP_ON', await kt(5).inner_text()
    assert await kt(6).inner_text() == 'AUDIO_ON', await kt(6).inner_text()
    await pg.click('#strip .key >> nth=4'); await pg.wait_for_timeout(300)
    assert await kt(5).inner_text() == 'BIP_OF', await kt(5).inner_text()
    assert await kt(6).inner_text() == 'AUDIO_ON'
    await pg.screenshot(path=f'{SHOTS}/62_key_textoff.png')
    await pg.click('#strip .key >> nth=4'); await pg.wait_for_timeout(300)
    assert await kt(5).inner_text() == 'BIP_ON'
    # a key without TEXT_OFF keeps its text
    assert await kt(1).inner_text() == 'L2_ON', await kt(1).inner_text()

    assert not errs, errs
    print('ui5 OK')
    await b.close()
asyncio.run(main())
