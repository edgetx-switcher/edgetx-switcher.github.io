# 0.8.0, from the feedback on 0.7.9:
#  - "MODE EDITION" keeps blinking in red, on a computer and on a phone, even when a drawing falls exactly on the
#    change of half second (the frame kept for one phase was sometimes drawn for the other one: the blink stopped
#    for good). The race is forced here with a clock that jumps between two phases at every reading;
#  - the mode is called TEST (button and "MODE TEST" in green on the screen);
#  - the orange dot goes when the changes are undone back to the file as opened, and comes back with Redo;
#  - Footer and Armé do not move when switching EDITION / TEST (phone);
#  - computer: one column of page thumbnails, a third bigger, and a wider right column.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import SHOTS, TINY, launch_args, NO_TOUR, serve_dist

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

NO_PICK = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;'
# red / green pixels in the title bar of the screen preview (the mode label)
LABEL = '''(rgb) => { const c = document.querySelector('#scr'), h = Math.round(c.height * 0.12), d = c.getContext('2d').getImageData(0, 0, c.width, h).data; let n = 0;
  for (let i = 0; i < d.length; i += 4){ const r = d[i], g = d[i + 1], b = d[i + 2];
    if (rgb === 'red' ? (r > 200 && g < 60 && b < 60) : (g > 200 && r < 60 && b < 60)) n++; } return n; }'''
DOT = "() => { const a = getComputedStyle(document.querySelector('#bSave'), '::after').content; return a !== 'none' && a !== 'normal'; }"

async def open_tiny(pg, URL):
    await pg.goto(URL); await pg.wait_for_timeout(300)
    async with pg.expect_file_chooser() as fc:
        await pg.click('#wMore'); await pg.click('#wOpen')
    await (await fc.value).set_files(str(TINY)); await pg.wait_for_timeout(900)

async def blinks(pg, what, secs=3.2):
    vals = []
    for _ in range(int(secs / 0.1)):
        vals.append(await pg.evaluate(LABEL, 'red')); await pg.wait_for_timeout(100)
    on = [v > 150 for v in vals]; changes = sum(1 for a, b in zip(on, on[1:]) if a != b)
    check(any(on) and not all(on) and changes >= 4, '%s: "MODE EDITION" blinks in red (%d changes in %.1f s)' % (what, changes, secs))

async def main():
    URL, srv = serve_dist()
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        devices = [('computer 1400 px', dict(viewport={'width': 1400, 'height': 900})),
                   ('computer 1920 px, scale 1.25', dict(viewport={'width': 1536, 'height': 860}, device_scale_factor=1.25)),
                   ('phone', dict(viewport={'width': 412, 'height': 860}, device_scale_factor=2, is_mobile=True, has_touch=True))]
        for name, kw in devices:
            ctx = await b.new_context(locale='fr-FR', **kw)
            await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK)
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await open_tiny(pg, URL)
            # ---- TEST: the button and the green label ----
            btns = await pg.evaluate("[...document.querySelectorAll('#bMode button')].map(b => b.getAttribute('aria-label'))")
            check(btns == ['EDITION', 'TEST'], '%s: buttons EDITION and TEST %r' % (name, btns))
            check(await pg.evaluate(LABEL, 'green') > 150, '%s: "MODE TEST" in green on the screen' % name)
            # ---- EDITION: blinks, also after the forced race ----
            await pg.locator('#stagebar .m-edit:visible, #bEdit:visible').click(); await pg.wait_for_timeout(200)
            await blinks(pg, name)
            # the race, exactly: the phase is read just before a half second, the picture is drawn just after it
            # (clock read inside paint()); the drawing is kept in the cache as the picture of the first phase
            await pg.evaluate('''() => { const real = Date.now.bind(Date); window.__realNow = Date.now;
                Date.now = () => { const base = Math.floor(real() / 1000) * 1000; return /\bpaint\b/.test(new Error().stack || '') ? base + 500 : base + 499; }; }''')
            await pg.locator('#navlist .navitem.page >> nth=1').click()
            await pg.evaluate('() => { Date.now = window.__realNow; }')
            await blinks(pg, name + ', after drawings at the edge of a half second')
            if name == 'phone':
                # ---- Footer and Armé stay in place between EDITION and TEST ----
                pos = []
                for m in (0, 1, 0):
                    await pg.locator(('#stagebar .m-edit:visible, #bEdit:visible', '#stagebar .m-sim:visible, #bTest:visible')[m]).click(); await pg.wait_for_timeout(250)
                    pos.append(await pg.evaluate("() => [...document.querySelectorAll('#stagebar .togrow')].filter(e => e.innerText.trim() === 'Footer' || e.innerText.trim() === 'Armé').map(e => Math.round(e.getBoundingClientRect().left))"))
                check(len(pos[0]) == 2 and pos[0] == pos[1] == pos[2], 'phone: Footer and Armé do not move between EDITION and TEST %r' % pos)
                await pg.locator('#stagebar').screenshot(path=f'{SHOTS}/230_phone_stagebar.png')
            await ctx.close()

        # ---- orange dot and Undo / Redo ----
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1400, 'height': 900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await open_tiny(pg, URL)
        check(not await pg.evaluate(DOT), 'file just opened: no orange dot')
        await pg.mouse.click(5, 600); await pg.keyboard.press('e'); await pg.wait_for_timeout(200)
        m1 = await pg.locator('#bMode button.on').get_attribute('aria-label')
        await pg.keyboard.press('t'); await pg.wait_for_timeout(200)
        m2 = await pg.locator('#bMode button.on').get_attribute('aria-label')
        check(m1 == 'EDITION' and m2 == 'TEST', 'keys E and T switch EDITION / TEST (%s, %s)' % (m1, m2))
        await pg.locator('#stagebar .m-edit:visible, #bEdit:visible').click(); await pg.wait_for_timeout(200)
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(200)
        inp = pg.locator('#insp input.in').first; orig = await inp.input_value()
        await inp.fill('UNDOX'); await pg.wait_for_timeout(1700)
        check(await pg.evaluate(DOT), 'a change: orange dot')
        await pg.keyboard.press('Escape'); await pg.click('#bUndo'); await pg.wait_for_timeout(400)
        check(not await pg.evaluate(DOT), 'Undo back to the file as opened: the dot goes')
        await pg.click('#bRedo'); await pg.wait_for_timeout(400)
        check(await pg.evaluate(DOT), 'Redo: the dot comes back')
        await pg.click('#bUndo'); await pg.wait_for_timeout(300)
        await pg.click('#strip .key >> nth=0'); await pg.wait_for_timeout(200)
        await pg.locator('#insp input.in').first.fill('ABC'); await pg.wait_for_timeout(1700)
        await pg.locator('#insp input.in').first.fill(orig); await pg.wait_for_timeout(1700)
        check(not await pg.evaluate(DOT), 'text typed back as it was: no dot')
        await pg.click('#navlist .navitem.page >> nth=0'); await pg.wait_for_timeout(200)
        await pg.click('#insp >> text=Dupliquer'); await pg.wait_for_timeout(400)
        check(await pg.evaluate(DOT), 'page duplicated: dot')
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(400)
        check(not await pg.evaluate(DOT), 'Ctrl+Z: dot gone')
        # ---- computer layout: one column of thumbnails, a third bigger; wider right column ----
        old_thumb = {1280: 0, 1600: 0}
        for w in (1100, 1280, 1400, 1600, 1920, 2560):
            await pg.set_viewport_size({'width': w, 'height': 950}); await pg.wait_for_timeout(400)
            r = await pg.evaluate('''() => { const t = [...document.querySelectorAll('#navlist .navitem.page')].map(e => e.getBoundingClientRect());
                const lefts = new Set(t.map(x => Math.round(x.left))), s = document.querySelector('#scr').getBoundingClientRect();
                return {cols: lefts.size, tw: Math.round(t[0].width), insp: Math.round(document.querySelector('#insp').getBoundingClientRect().width), scr: Math.round(s.width),
                  over: document.documentElement.scrollWidth > innerWidth + 1}; }''')
            ok = r['cols'] == 1 and r['tw'] >= (290 if w >= 1500 else 250 if w >= 1250 else 210) and r['insp'] >= (380 if w >= 1250 else 336) and r['scr'] >= 400 and not r['over']
            check(ok, '%d px: one column of thumbnails %d px wide, right column %d px, screen preview %d px' % (w, r['tw'], r['insp'], r['scr']))
            if w in (1400, 1920): await pg.screenshot(path=f'{SHOTS}/231_pc_{w}.png')
        await b.close()
    srv.shutdown()
    check(not errs, 'no page error %r' % errs)

asyncio.run(main())
