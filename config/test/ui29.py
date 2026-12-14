# 0.9.8 (step 6): editing the flight modes and the global variables of an EdgeTX model (Model view, Edit mode),
# computer and phone:
#  - a flight mode added (name, switch, fades, a trim of its own with a value), checked before it can be confirmed
#    (a name the radio cannot store is refused); FM0 has no switch;
#  - a global variable set (name, unit, precision 0.1, range, popup) with its value in FM0 and an own value in FM1;
#    a value outside the range refused; a value taken from another mode ("= FM0");
#  - review: each flight mode and global variable before / after; saved to the structure and read back as asked;
#  - a flight mode deleted: its name, switch, trims and global variable values gone from the file;
#  - phone, in English: the forms fit the screen; no page error.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

MODEL, RADIO = str(FIXT / 'tinywhoop_20261213.yml'), str(FIXT / 'radio_20261213.yml')
TW = open(MODEL, encoding='latin1', newline='').read()
RTXT = open(RADIO, encoding='latin1', newline='').read()
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l

async def text(pg, sel):
    return await pg.locator(sel).inner_text()

async def sec(pg, name):
    await pg.click('.mvtab[data-sec=%s]' % name); await pg.wait_for_timeout(150)

async def fill(pg, sel, v):
    await pg.fill(sel, str(v)); await pg.press(sel, 'Tab'); await pg.wait_for_timeout(120)

async def open_sd(pg, url, files):
    await pg.goto(url); await pg.wait_for_timeout(300)
    await pg.evaluate('(f) => { window.__sd = __tree("SD", f); __pick = __sd; }', files)
    await pg.click('#wModel'); await pg.wait_for_timeout(150)
    await pg.click('#mvSd'); await pg.wait_for_timeout(900)
    for _ in range(10):
        if await pg.locator('#mvStatus').count(): break
        await pg.wait_for_timeout(200)

READ = """() => { const t = __txt(__sd, 'MODELS/model1.yml'); const o = MODELREAD.build(t, null), m = ETXYAML.obj(ETXYAML.parse(t).root);
  const f1 = o.fms.find(f => f.n === 1), g = o.gvars[1];
  return {rt:ETXYAML.read(t, {kind:'model', board:'tx15'}).roundTrip, issues:ETXYAML.read(t, {kind:'model', board:'tx15'}).issues.length,
    f1:f1 ? [f1.name, f1.sw.t, f1.fadeIn, f1.fadeOut, f1.trims[0].kind, f1.trims[0].value, f1.trims[1].kind, f1.trims[1].fm] : null,
    gv:[g.name, g.min, g.max, g.prec, g.unit, g.popup, g.vals[0].v, g.vals[1].v, g.vals[1].link == null ? null : g.vals[1].link],
    fm1raw:!!(m.flightModeData && m.flightModeData[1])}; }"""

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(viewport={'width':1400, 'height':900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await open_sd(pg, url, {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'RADIO/radio.yml':RTXT})
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(150)

        # ---------- flight modes ----------
        await sec(pg, 'fm')
        check(await pg.locator('[data-fmedit="0"]').count() == 1 and await pg.locator('[data-fmdel="0"]').count() == 0 and await pg.locator('#mvAddFm').count() == 1, 'flight modes: FM0 can be changed, not deleted; Add a flight mode')
        await pg.click('[data-fmedit="0"]'); await pg.wait_for_timeout(150)
        check(await pg.locator('#ffSw').count() == 0 and 'phase par défaut' in await text(pg, '#mvGForm'), 'FM0: no switch (the default mode)')
        await pg.click('#mvFormCancel'); await pg.wait_for_timeout(120)
        await pg.click('#mvAddFm'); await pg.wait_for_timeout(150)
        check('FM1' in await text(pg, '#mvGForm') and await pg.locator('#ffSw').count() == 1 and await pg.locator('#ffNoSw').count() == 1, 'a new flight mode FM1: a switch to choose, said that without one it is never active')
        await pg.fill('#ffName', 'Lent@'); await pg.press('#ffName', 'Tab'); await pg.select_option('#ffSw', 'SA0'); await pg.wait_for_timeout(150)
        check(await pg.locator('#mvFormOk').is_disabled() and 'nom' in await text(pg, '#mvProbs'), 'a name the radio cannot store: refused (“To complete: name”)')
        await pg.fill('#ffName', 'Lent'); await pg.press('#ffName', 'Tab'); await pg.wait_for_timeout(100)
        await fill(pg, '#fffadeIn', 1.5)
        await pg.select_option('#ffT0', '2'); await pg.wait_for_timeout(120)   # Rud: own trim of FM1
        await fill(pg, '#ffV0', 999)
        check(await pg.locator('#mvFormOk').is_disabled() and 'trim' in await text(pg, '#mvProbs'), 'a trim value beyond the radio\'s range (±128): refused')
        await fill(pg, '#ffV0', 20)
        check(await pg.locator('#ffV1').count() == 0, 'Ele: the trim of FM0 (default of a new mode): no value of its own')
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        c = await text(pg, '[data-key="fm:1"]')
        check('Lent' in c and 'SA' in c and 'propre = 20' in c and 'modifié' in c.lower(), 'FM1 Lent shown: SA, Rud own trim = 20, marked changed: ' + c.replace('\n', ' | '))

        # ---------- global variables ----------
        await sec(pg, 'gv')
        await pg.select_option('#mvGvPick', '1'); await pg.wait_for_timeout(200)
        check('GV2' in await text(pg, '#mvGForm') and await pg.locator('#gfV0').count() == 1 and await pg.locator('#gfL1').count() == 1, 'GV2 form: a value for FM0, and FM1 (the new mode) with a choice “own value / = FMn”')
        await pg.fill('#gfName', 'Vit'); await pg.press('#gfName', 'Tab')
        await pg.select_option('#gfUnit', '1'); await pg.wait_for_timeout(100); await pg.select_option('#gfPrec', value='1'); await pg.wait_for_timeout(120)
        await fill(pg, '#gfMin', -100); await fill(pg, '#gfMax', 100)
        await pg.check('#gfPopup')
        await fill(pg, '#gfV0', 150)
        check(await pg.locator('#mvFormOk').is_disabled() and 'hors de la plage' in await text(pg, '#mvProbs'), 'a value of 150 with a range of -100 to 100: refused')
        await fill(pg, '#gfV0', 50)
        await pg.select_option('#gfL1', 'own'); await pg.wait_for_timeout(120)
        await fill(pg, '#gfV1', -20)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        c = await text(pg, '[data-key="gv:1"]')
        check('Vit' in c and 'FM0 50.0 %' in c and 'FM1 -20.0 %' in c, 'GV2 Vit: FM0 50.0 %, FM1 -20.0 %: ' + c.replace('\n', ' | '))
        check('2 modification(s)' in await text(pg, '#mvPending'), 'pending: FM1 and GV2')

        # ---------- review and save ----------
        await pg.click('#mvReview'); await pg.wait_for_timeout(300)
        rv = await text(pg, '#modal')
        check('FM1' in rv and 'GV2' in rv and 'Lent' in rv and 'Vit' in rv and 'Avant' in rv and 'Après' in rv, 'review: FM1 and GV2, before and after')
        await pg.locator('#modal button', has_text='Enregistrer dans').click(); await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        r = await pg.evaluate(READ)
        check(r['rt'] and r['issues'] == 0 and r['f1'] == ['Lent', 'SA↑', 15, 0, 'own', 20, 'from', 0], 'saved: FM1 Lent, SA up, fade in 1.5 s, Rud own trim 20, Ele = FM0\'s trim; the file reads back clean: ' + str(r['f1']))
        check(r['gv'] == ['Vit', -1000, 1000, True, 1, True, 500, -200, None], 'saved: GV2 Vit, -100.0 to 100.0 %, popup, FM0 50.0, FM1 -20.0: ' + str(r['gv']))

        # ---------- a value from another mode, then FM1 deleted ----------
        await pg.click('[data-gvedit="1"]'); await pg.wait_for_timeout(150)
        await pg.select_option('#gfL1', '0'); await pg.wait_for_timeout(120)
        check(await pg.locator('#gfV1').count() == 0, '“= FM0”: no value of its own')
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check('FM1 = FM0' in await text(pg, '[data-key="gv:1"]'), 'GV2 in FM1: = FM0')
        await sec(pg, 'fm')
        await pg.click('[data-fmdel="1"]'); await pg.wait_for_timeout(200)
        check('FM1' in await text(pg, '#modal'), 'delete FM1: asked first')
        await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(250)
        check(await pg.locator('[data-fmundo="1"]').count() == 1 and 'supprim' in (await text(pg, '[data-key="fm:1"]')).lower(), 'FM1 shown as deleted, with Restore')
        await pg.click('#mvReview'); await pg.wait_for_timeout(300)
        await pg.locator('#modal button', has_text='Enregistrer dans').click(); await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        r = await pg.evaluate(READ)
        check(r['rt'] and r['f1'] is None and not r['fm1raw'], 'FM1 deleted: gone from the file, with its values of the global variables: ' + str(r))
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- phone, in English ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('en'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await open_sd(pg, url, {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'RADIO/radio.yml':RTXT})
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(150)
        for name, opener in (('flight mode', "#mvAddFm"), ('global variable', None)):
            if opener: await sec(pg, 'fm'); await pg.click(opener)
            else: await sec(pg, 'gv'); await pg.select_option('#mvGvPick', '0')
            await pg.wait_for_timeout(250)
            ov = await pg.evaluate("() => { const f = document.querySelector('#mvGForm'); return f.scrollWidth - f.clientWidth; }")
            small = await pg.evaluate("() => [...document.querySelectorAll('#mvGForm select, #mvGForm input[type=number], #mvGForm input[type=text], #mvGForm button')].filter(e => e.getBoundingClientRect().height < 40).length")
            txt = await text(pg, '#mvGForm')
            check(ov <= 1 and small == 0 and ('Fade in' in txt or 'Precision' in txt), 'phone: the %s form fits (overflow %d px), controls at least 40 px high, in English' % (name, ov))
            await pg.click('#mvFormCancel'); await pg.wait_for_timeout(150)
        check(not errs, 'phone: no page error')
        await ctx.close()
        await b.close()
    srv.shutdown()

asyncio.run(main())
