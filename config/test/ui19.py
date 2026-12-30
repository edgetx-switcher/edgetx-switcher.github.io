# Phone: the list of pages never jumps back to page 1 (rebuilt at each change, or when a button dragged to copy opens
# another page), it scrolls by itself near its ends while dragging (a button or a page), the group bubbles have a
# handle at each end (edges of the row included, to shrink a group) tied to the bubble by a dotted line, and the
# help under the keys speaks of touching, not of hovering
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import URL, SHOTS, TINY, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script('delete window.showOpenFilePicker;')
        await ctx.add_init_script("localStorage.setItem('etxm.radio', JSON.stringify('TX15'))")
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        async with pg.expect_file_chooser() as fc:
            await pg.click('#wMore'); await pg.click('#wOpen')
        await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        nav = pg.locator('#navlist')
        sl = lambda: nav.evaluate('(e) => e.scrollLeft')
        wide = await nav.evaluate('(e) => e.scrollWidth - e.clientWidth')
        check(wide > 200, 'the list of pages scrolls sideways (%d px hidden)' % wide)

        # ---- 1. the list keeps its place when the page is rebuilt ----
        await nav.evaluate('(e) => e.scrollTo(260, 0)'); await pg.wait_for_timeout(150)
        x0 = await sl()
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(250)
        await pg.locator('#insp input.in').first.fill('ZZ'); await pg.wait_for_timeout(300)
        check(abs(await sl() - x0) <= 2, 'a change: the list of pages keeps its place (%d -> %d)' % (x0, await sl()))
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)

        # ---- 2. a button dragged to another page: that page opens, the list does not move ----
        await nav.evaluate('(e) => e.scrollTo(0, 0)'); await pg.locator('#app').evaluate('(e) => e.scrollTo(0, 0)'); await pg.wait_for_timeout(200)
        k = await pg.locator('#strip .key.c2').bounding_box()
        await pg.mouse.move(k['x'] + k['width'] / 2, k['y'] + k['height'] / 2); await pg.mouse.down(); await pg.wait_for_timeout(900)
        await pg.mouse.move(k['x'] + 30, k['y'] - 30, steps=4)
        await nav.evaluate('(e) => e.scrollTo(200, 0)'); await pg.wait_for_timeout(120)
        x1 = await sl()
        t3 = await pg.locator('#navlist .navitem.page >> nth=2').bounding_box()
        await pg.mouse.move(t3['x'] + t3['width'] / 2, t3['y'] + t3['height'] / 2, steps=8); await pg.wait_for_timeout(1000)
        on = await pg.evaluate("() => [...document.querySelectorAll('#navlist .navitem.page')].findIndex(x => x.classList.contains('on'))")
        check(on == 2, 'held over page 3: page 3 opens (%d)' % (on + 1))
        check(abs(await sl() - x1) <= 2, 'page 3 opened: the list of pages stays where it was (%d -> %d), not back to page 1' % (x1, await sl()))
        await pg.screenshot(path=f'{SHOTS}/190_copy_other_page.png')

        # ---- 3. near the right end of the list, it scrolls by itself; away from the edge it stops ----
        bx = await nav.bounding_box()
        await pg.mouse.move(bx['x'] + bx['width'] - 6, bx['y'] + bx['height'] / 2, steps=6); await pg.wait_for_timeout(700)
        x2 = await sl()
        check(x2 > x1 + 40, 'finger near the right end: the list scrolls by itself (%d -> %d)' % (x1, x2))
        await pg.mouse.move(bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2, steps=4); await pg.wait_for_timeout(200)
        x3 = await sl(); await pg.wait_for_timeout(400)
        check(abs(await sl() - x3) <= 1, 'finger away from the edge: it stops')
        await pg.mouse.move(bx['x'] + 6, bx['y'] + bx['height'] / 2, steps=6); await pg.wait_for_timeout(500)
        check(await sl() < x3 - 40, 'near the left end: it scrolls back (%d -> %d)' % (x3, await sl()))
        await pg.keyboard.press('Escape'); await pg.mouse.up(); await pg.wait_for_timeout(300)
        x4 = await sl(); await pg.wait_for_timeout(300)
        check(abs(await sl() - x4) <= 1, 'drag cancelled: no more scrolling')

        # ---- 4. a page dragged: the list scrolls near its end too, and stops at the drop ----
        await nav.evaluate('(e) => e.scrollTo(0, 0)'); await pg.locator('#app').evaluate('(e) => e.scrollTo(0, 0)'); await pg.wait_for_timeout(200)
        await pg.evaluate('''() => { const it = document.querySelectorAll('#navlist .navitem.page'), n = document.getElementById('navlist').getBoundingClientRect(), dt = new DataTransfer();
          window.__dt = dt; it[0].dispatchEvent(new DragEvent('dragstart', {bubbles:true, cancelable:true, dataTransfer:dt}));
          window.__ov = setInterval(() => document.elementFromPoint(n.right - 6, n.top + n.height / 2).dispatchEvent(new DragEvent('dragover', {bubbles:true, cancelable:true, dataTransfer:dt, clientX:n.right - 6, clientY:n.top + n.height / 2})), 100); }''')
        await pg.wait_for_timeout(700)
        x5 = await sl()
        check(x5 > 40, 'a page dragged near the right end: the list scrolls (%d)' % x5)
        await pg.evaluate("() => { clearInterval(__ov); document.querySelectorAll('#navlist .navitem.page')[0].dispatchEvent(new DragEvent('dragend', {bubbles:true, dataTransfer:__dt})); }")
        x6 = await sl(); await pg.wait_for_timeout(300)
        check(abs(await sl() - x6) <= 1, 'drag ended: the list stops')

        # ---- 5. handles at both ends of a group, even at the edge of the row ----
        await pg.click('#navlist .navitem.page >> nth=0'); await pg.wait_for_timeout(300)
        await pg.click('#strip .key.c6'); await pg.wait_for_timeout(300)
        bub = pg.locator('#strip .bub.bs4.be6')
        check(await bub.locator('.hd.l').count() == 1 and await bub.locator('.hd.r').count() == 1, 'group SW4–SW6: a handle at each end, the right edge of the row included')
        check(await bub.locator('.hd.r').evaluate('(e) => getComputedStyle(e).opacity') == '1', 'selected group: its handles show')
        dash = await bub.locator('.hd.r').evaluate("(e) => { const s = getComputedStyle(e, '::after'); return [s.content, s.borderLeftStyle] }")
        check(dash[0] != 'none' and dash[1] == 'dashed', 'the handle is tied to the bubble by a dotted line (%r)' % dash)
        check(await pg.locator('#strip .bub.bs1.be3 .hd.l').count() == 1, 'group SW1–SW3: a handle at the left edge of the row too')
        await pg.screenshot(path=f'{SHOTS}/191_handles_both_ends.png')
        # pulled to the left: SW6 leaves the group
        h = await bub.locator('.hd.r').bounding_box(); k5 = await pg.locator('#strip .key.c5').bounding_box()
        await pg.mouse.move(h['x'] + h['width'] / 2, h['y'] + h['height'] / 2); await pg.mouse.down()
        await pg.mouse.move(k5['x'] + k5['width'] / 2, h['y'] + h['height'] / 2, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(400)
        check(await pg.locator('#strip .bub.bs4.be5').count() == 1 and await pg.locator('#strip .bub.bs6.be6').count() == 1, 'right handle pulled onto SW5: SW6 alone, group SW4–SW5')
        await pg.screenshot(path=f'{SHOTS}/192_handle_shrink.png')
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        check(await pg.locator('#strip .bub.bs4.be6').count() == 1, 'undone: group SW4–SW6 again')
        # a lone key at the edge: no handle where it cannot grow
        await pg.click('#navlist .navitem.page >> nth=4'); await pg.wait_for_timeout(300)
        lone = await pg.evaluate("() => [...document.querySelectorAll('#strip .bub')].filter(b => !b.classList.contains('grp')).map(b => [b.className.match(/bs(\\d)/)[1], b.querySelectorAll('.hd.l').length, b.querySelectorAll('.hd.r').length])")
        check(all((s != '1' or l == 0) and (s != '6' or r == 0) for s, l, r in lone), 'a lone key at the edge: no handle on the outer side (%r)' % lone)

        # ---- 6. help under the keys: touching, not hovering ----
        help_txt = await pg.locator('.striphelp').text_content()
        check('poignées placées sous sa bulle' in help_txt and 'survol' not in help_txt, 'touch screen: help speaks of touching (%s)' % help_txt[:90])
        check(not errs, 'no page error %r' % errs)
        await b.close()

asyncio.run(main())
print('ui19 OK')
