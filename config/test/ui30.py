# 0.9.9: the user's remarks of 14/12 and step 7, computer and phone, with the user's own files
# (structure model of TinyWhoop, radio file; buttons file: the French example of the widget, the same pages as TinyWhoop):
#  - pots shown with the radio's labels (S1 / S2, not P1 / P2), in the Switches part with the trims;
#  - Screens part: the screen of the EdgeTX Switcher widget with the sliders shown is said not to fit; "Give the widget
#    its room" turns off flight mode, sliders and trims; saved, the file holds exactly that;
#  - live test with the buttons file open: SW1-SW6 are pressed through the EdgeTX Switcher pages (no free toggles),
#    a button of page 1 switches its logical switch, the page arrows turn the pages;
#  - special functions (step 7): the ones EdgeTX Switcher keeps cannot be changed here; a new function checked before it
#    can be confirmed (file name, trigger); a global variable adjusted (+5 on SA down); one disabled, one deleted;
#    review, save, read back as asked;
#  - phone, in English: the special function form fits the screen; no page error.
import asyncio, shutil
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

TW = open(FIXT / 'tinywhoop_struct_20261214.yml', encoding='latin1', newline='').read()
RTXT = open(FIXT / 'radio_20261213.yml', encoding='latin1', newline='').read()
BTN = str(FIXT.parent.parent / 'reference/swpage/SCRIPTS/SWPAGE/LANG/FR/MODEL_EXAMPLE.txt')   # the French example of the widget: the same pages as TinyWhoop
TXT = open(BTN, encoding='utf-8').read()
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l
FILES = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'RADIO/radio.yml':RTXT, 'SCRIPTS/SWPAGE/TinyWhoop.txt':TXT}

async def text(pg, sel):
    return await pg.locator(sel).inner_text()

async def sec(pg, name):
    await pg.click('.mvtab[data-sec=%s]' % name); await pg.wait_for_timeout(200)

async def fill(pg, sel, v):
    await pg.fill(sel, str(v)); await pg.press(sel, 'Tab'); await pg.wait_for_timeout(120)

async def start(pg, url, label):
    await pg.goto(url); await pg.wait_for_timeout(400)
    shutil.copy(BTN, '/tmp/TinyWhoop.txt')
    async with pg.expect_file_chooser() as fc:
        await pg.click('text=' + label)
    await (await fc.value).set_files('/tmp/TinyWhoop.txt'); await pg.wait_for_timeout(900)
    await pg.evaluate('(f) => { window.__sd = __tree("SD", f); __pick = __sd; }', FILES)
    await pg.click('#bModel'); await pg.wait_for_timeout(400)
    await pg.click('#mvSd'); await pg.wait_for_timeout(1200)
    for _ in range(10):
        if await pg.locator('#mvStatus').count(): break
        await pg.wait_for_timeout(200)

async def save(pg):
    await pg.click('#mvReview'); await pg.wait_for_timeout(300)
    rv = await text(pg, '#modal')
    await pg.locator('#modal button', has_text='Enregistrer dans').click(); await pg.wait_for_timeout(1500)
    await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
    return rv

READ = """() => { const t = __txt(__sd, 'MODELS/model1.yml'), R = ETXYAML.read(t, {kind:'model', board:'tx15'}), m = ETXYAML.obj(R.doc.root);
  const s0 = m.screenData[0], op = s0.layoutData.options;
  return {rt:R.roundTrip, issues:R.issues.length, layout:s0.LayoutId, opts:[0, 1, 2, 3, 4].map(k => op[k] && op[k].value ? op[k].value.boolValue : null),
    cf:Object.fromEntries(Object.entries(m.customFn || {}).map(([k, v]) => [k, [v.swtch, v.func, v.def]]))}; }"""

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(viewport={'width':1400, 'height':900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await start(pg, url, 'Ouvrir mon fichier')
        before = await pg.evaluate("() => ETXYAML.obj(ETXYAML.parse(__txt(__sd, 'MODELS/model1.yml')).root).customFn")

        # ---------- pots and trims ----------
        await sec(pg, 'sw')
        sw = await text(pg, '#mvBody')
        check('potentiomètres, trims' in (await text(pg, '.mvtab[data-sec=sw]')).lower(), 'the Switches tab is now “Interrupteurs, potentiomètres, trims”')
        check('S1 (P1)' in sw and 'S2 (P2)' in sw and 'cran central' in sw and 'Utilisé par L19' in sw, 'pots shown as S1 / S2 (the TX15 labels), their type, and what uses them')
        check(await pg.locator('[data-key^="trim:"]').count() == 4 and 'Trim Rud' in sw, 'the four trims shown in the same part')
        await sec(pg, 'ls')
        check('S1' in await text(pg, '[data-key="ls:19"]') and 'P1' not in await text(pg, '[data-key="ls:19"]'), 'L19 reads “S1”, not “P1”')

        # ---------- live test: EdgeTX Switcher pages ----------
        await sec(pg, 'test')
        check(await pg.locator('#mvSwitcher').count() == 1 and 'TinyWhoop.txt' in await text(pg, '#mvSwitcher'), 'live test: the EdgeTX Switcher panel of TinyWhoop.txt')
        free = await pg.evaluate("() => [...document.querySelectorAll('[data-swb]')].filter(b => /^SW[1-6]\\b/.test((b.closest('.mvsw, div').parentElement || {}).innerText || '')).length")
        rows = await pg.evaluate("() => [...new Set([...document.querySelectorAll('[data-swb]')].map(b => b.dataset.swb.split(':')[0]))].length")
        check(await pg.locator('#mvNoSwitcher').count() == 0 and free == 0 and rows == 6, 'SW1–SW6 have no free toggle (only SA–SF have, %d switches): they act through the pages' % rows)
        check('setGyro' in await text(pg, '#mvBody') and 'swpage' not in (await text(pg, '#mvBody')).lower().split('non simulé')[1][:200], 'the Lua scripts not simulated are named (setGyro, annonc), not the Switcher script')
        p1 = await text(pg, '#mvSwPage')
        lsOn = lambda n: pg.evaluate("(n) => { const e = document.querySelector('[data-lsl=\"' + n + '\"]'); return e ? e.classList.contains('on') : null; }", n)
        st0 = [await lsOn(10), await lsOn(11)]
        gv1 = await pg.evaluate("() => { const e = document.querySelector('[data-gvl=\"0\"]'); return e ? e.textContent : null; }")
        check(gv1 is not None and gv1.split()[0] == '60', 'page 1, SW1 active at start (first of its RADIO group): GV1 = 60 written by the simulated script (%s)' % gv1)
        await pg.click('.mvswk[data-swk="5"]'); await pg.wait_for_timeout(500)
        st1 = [await lsOn(10), await lsOn(11)]
        check(st0 == [True, False] and st1 == [False, True], 'page 1, group SW4–SW6 (RADIO): L10 on at start (first of the group); SW5 pressed: L11 on and L10 off, as the script does (%s -> %s)' % (st0, st1))
        await pg.click('.mvswk[data-swk="4"]'); await pg.wait_for_timeout(500)
        check([await lsOn(10), await lsOn(11)] == [True, False], 'SW4 pressed: back to L10')
        await pg.click('#mvSwNext'); await pg.wait_for_timeout(300)
        check(p1 != await text(pg, '#mvSwPage') and '2' in await text(pg, '#mvSwPage'), 'next page arrow: %s -> %s' % (p1, await text(pg, '#mvSwPage')))

        # ---------- screens ----------
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(150)
        await sec(pg, 'scr')
        check(await pg.locator('[data-scrfit].mvwarn').count() == 1 and 'S1 / S2' in await text(pg, '#mvBody'), 'screen 1 (SwPage) with flight mode and sliders S1 / S2 shown: said not to fit')
        check(await pg.is_checked('[data-scro="0:2"]') and await pg.is_checked('[data-scro="0:1"]'), 'its options shown: flight mode and sliders on')
        await pg.click('[data-scrfix]'); await pg.wait_for_timeout(300)
        check(await pg.locator('[data-scrfit].mvok').count() == 1 and not await pg.is_checked('[data-scro="0:2"]') and await pg.is_checked('[data-scro="0:0"]'), '“Give the widget its room”: top bar only, the widget fits')

        # ---------- special functions ----------
        await sec(pg, 'sf')
        check(await pg.locator('[data-sfown]').count() == 2 and await pg.locator('[data-sfedit="6"]').count() == 0 and await pg.locator('[data-sfedit="7"]').count() == 0 and await pg.locator('[data-sfedit="5"]').count() == 1,
              'SF7 (swpage script) and SF8 (touch lock) are kept by EdgeTX Switcher: no Edit / Delete here; SF6 (annonc script) can be changed')
        await pg.click('#mvAddSf'); await pg.wait_for_timeout(200)
        check('SF9' in await text(pg, '#mvGForm'), 'a new function takes the first free number (SF9)')
        await pg.select_option('#sfFunc', 'PLAY_TRACK'); await pg.wait_for_timeout(150)
        await pg.fill('#sfP0', 'mon son'); await pg.press('#sfP0', 'Tab'); await pg.wait_for_timeout(150)
        check(await pg.locator('#mvFormOk').is_disabled() and 'nom de fichier' in await text(pg, '#mvProbs') and await pg.get_attribute('#sfP0', 'maxlength') == '8', 'a file name with a space: refused (letters, digits, _ or - only; 8 at most, the field takes no more)')
        await pg.select_option('#sfFunc', 'ADJUST_GVAR'); await pg.wait_for_timeout(150)
        await pg.select_option('#sfP0', '2'); await pg.select_option('#sfP1', 'IncDec'); await pg.wait_for_timeout(150)
        await fill(pg, '#sfP2', 5)
        await pg.select_option('#sfSw', 'SA2'); await pg.wait_for_timeout(150)
        check(await pg.locator('#sfRep').count() == 0 and not await pg.locator('#mvFormOk').is_disabled(), 'Adjust GV3, +5, on SA down: no repeat for this type, can be confirmed')
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        c = await text(pg, '[data-key="sf:9"]')
        check('Adjust GV' in c and 'SA' in c and 'augmenter' in c and '+5' in c and 'nouveau' in c.lower(), 'SF9 shown: Adjust GV, SA, GV3, IncDec +5, new: ' + c.replace('\n', ' | '))
        await pg.click('[data-sfedit="0"]'); await pg.wait_for_timeout(150)
        check(await pg.input_value('#sfP0') == 'rainbw' and await pg.input_value('#sfRep') == 'On', 'SF1 form shows it as it is: RGB leds “rainbw”, repeat continuously')
        await pg.uncheck('#sfActive'); await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check('désactivée' in await text(pg, '[data-key="sf:1"]'), 'SF1 disabled')
        await pg.click('[data-sfdel="1"]'); await pg.wait_for_timeout(250)
        check(await pg.locator('[data-sfundo="1"]').count() == 1, 'SF2 deleted, with Restore')
        rv = await save(pg)
        check('SF1' in rv and 'SF2' in rv and 'SF9' in rv and 'Écran 1' in rv and 'Après : 1 x 1 · Barre du haut\n' in rv + '\n' and 'désactivée' in rv and 'SF9 nouveau' in rv and 'SF2 supprimé' in rv, 'review: SF1, SF2, SF9 and screen 1, each before / after')
        r = await pg.evaluate(READ)
        check(r['rt'] and r['issues'] == 0 and r['layout'] == 'Layout1x1' and r['opts'][:4] == ['1', '0', '0', '0'], 'saved: screen 1 in 1 x 1 with the top bar only; the file reads back clean: ' + str(r['opts']))
        cf = r['cf']
        check(cf.get('8') == ['SA2', 'ADJUST_GVAR', '2,IncDec,5,1'] and cf['0'][2] == 'rainbw,0,On' and '1' not in cf, 'saved: SF9 = “2,IncDec,5,1” on SA2, SF1 disabled, SF2 gone: ' + str({k: cf.get(k) for k in ('0', '1', '8')}))
        same = {k: v for k, v in before.items() if k not in ('0', '1')}
        check(all(cf[k][2] == same[k]['def'] and cf[k][1] == same[k]['func'] for k in same), 'the other special functions are unchanged (SF3–SF8)')
        # the new function acts in the live test: SA down adds 5 to GV3 once
        await sec(pg, 'test')
        gv3 = lambda: pg.evaluate("() => { const e = document.querySelector('[data-gvl=\"2\"]'); return e ? e.textContent : null; }")
        g0 = await gv3()
        await pg.click('[data-swb="0:2"]'); await pg.wait_for_timeout(400)
        g1 = await gv3()
        check(g0 is not None and g1 is not None and float(g1.split()[0]) - float(g0.split()[0]) == 5, 'live test: SA down, GV3 %s -> %s (+5, once)' % (g0, g1))
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- phone, in English ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('en'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await start(pg, url, 'Open my file')
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(150)
        await sec(pg, 'sf'); await pg.click('#mvAddSf'); await pg.wait_for_timeout(250)
        for func in ('ADJUST_GVAR', 'PLAY_SOUND', 'PUSH_CUST_SWITCH'):
            await pg.select_option('#sfFunc', func); await pg.wait_for_timeout(200)
            ov = await pg.evaluate("() => { const f = document.querySelector('#mvGForm'); return f.scrollWidth - f.clientWidth; }")
            small = await pg.evaluate("() => [...document.querySelectorAll('#mvGForm select, #mvGForm input[type=number], #mvGForm input[type=text], #mvGForm button')].filter(e => e.getBoundingClientRect().height < 40).length")
            check(ov <= 1 and small == 0 and 'Trigger' in await text(pg, '#mvGForm'), 'phone: the %s form fits (overflow %d px), controls at least 40 px high, in English' % (func, ov))
        await pg.click('#mvFormCancel'); await pg.wait_for_timeout(150)
        await sec(pg, 'scr')
        ov = await pg.evaluate("() => { const f = document.querySelector('#mvBody'); return f.scrollWidth - f.clientWidth; }")
        check(ov <= 1 and 'Give the widget its room' in await text(pg, '#mvBody'), 'phone: the Screens part fits (overflow %d px), in English' % ov)
        check(not errs, 'phone: no page error')
        await ctx.close()
        await b.close()
    srv.shutdown()

if __name__ == "__main__": asyncio.run(main())
