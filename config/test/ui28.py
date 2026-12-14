# 0.9.4: editing the mixes, inputs, outputs and curves of an EdgeTX model (Model view, Edit mode), computer and phone:
#  - a mix line changed in plain words (weight), the live test uses it at once (CH1 at 80 % of Ail);
#  - a mix added on a free channel, lines moved up / down, a line deleted, a channel restored;
#  - an input: lines and name; an output: maximum, inverted, PPM centre; a curve: added (straight line), made free,
#    its points shown on a drawing; values outside the radio's ranges refused ("To complete");
#  - review: each channel / input / output / curve before and after; saved to the structure, read back as asked;
#  - saving to a radio whose model changed meanwhile: only what does not touch the same things is written;
#    a change on the same channel there: refused, said, nothing written;
#  - an EdgeTX 2.11 model: these parts stay read only (said); phone: the forms fit the screen; no page error.
import asyncio, tempfile
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

NO_PICK = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;'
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

async def live_ch1(pg, ail):
    await sec(pg, 'test')
    await pg.evaluate("(v) => { const s = document.querySelector('[data-stick=Ail]'); s.value = v; s.dispatchEvent(new Event('input', {bubbles:true})); }", ail)
    await pg.wait_for_timeout(400)
    return await pg.evaluate("() => document.querySelector('.mvoutrow[data-ch=\"0\"] .mvval').textContent")

async def open_sd(pg, url, files, radio=None):
    await pg.goto(url); await pg.wait_for_timeout(300)
    await pg.evaluate('([f, r]) => { window.__sd = __tree("SD", f); if (r) window.__radio = __tree("TX15", r); __pick = __sd; }', [files, radio])
    await pg.click('#wModel'); await pg.wait_for_timeout(150)
    await pg.click('#mvSd'); await pg.wait_for_timeout(900)
    for _ in range(10):
        if await pg.locator('#mvStatus').count(): break
        await pg.wait_for_timeout(200)

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(viewport={'width':1400, 'height':900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        files = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'RADIO/radio.yml':RTXT}
        RADIO_MODEL = TW.replace('   name: "TinyWhoop"', '   name: "TinyWhoop R"', 1)
        await open_sd(pg, url, files, {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':RADIO_MODEL, 'RADIO/radio.yml':RTXT})
        before = await live_ch1(pg, 50)
        check(before.startswith('50.0'), 'live test before: Ail at 50 %, CH1 at 50 % (' + before + ')')
        await pg.click('[data-mode=edit]'); await sec(pg, 'channels')
        check(await pg.locator('[data-gedit]').count() >= 16 and await pg.locator('[data-gadd="mix:0"]').count() == 1, 'Edit mode: each mix line has Edit / Delete / ↑ / ↓; each channel “+ Add a mix”')
        # CH1 weight 100 -> 80
        await pg.click('[data-gedit="mix:0:0"]'); await pg.wait_for_timeout(150)
        check(await pg.locator('#mfW').input_value() == '100' and await pg.locator('#mfOp').input_value() == 'ADD', 'the form shows the line as it is: weight 100 %, Add')
        await fill(pg, '#mfW', 600)
        check(await pg.locator('#mvFormOk').is_disabled() and 'poids' in await text(pg, '#mvProbs'), 'weight 600 %: outside the radio range (±500 %), “To complete: weight”, Confirm disabled')
        await fill(pg, '#mfW', 80)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check('1 modification(s)' in await text(pg, '#mvPending') and await pg.locator('[data-key="ch:0"] .mvst.mod').count() == 1, 'confirmed: CH1 marked changed, 1 change waiting')
        after = await live_ch1(pg, 50)
        check(after.startswith('40.0'), 'live test uses it: Ail at 50 %, CH1 at 40 % (' + after + ')')
        # add a mix on CH20 (free), then a second, move it up, delete one
        await sec(pg, 'channels')
        await pg.click('#mvAddMixTop'); await pg.wait_for_timeout(150)
        await pg.select_option('#mfCh', '19'); await pg.wait_for_timeout(100)
        await pg.select_option('#mfSrc', 'SA'); await pg.wait_for_timeout(100)
        await fill(pg, '#mfW', 50)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check(await pg.locator('[data-key="ch:19"]').count() == 1 and 'SA' in await text(pg, '[data-key="ch:19"]'), 'mix added on CH20: SA × 50 %')
        await pg.click('[data-gadd="mix:19"]'); await pg.wait_for_timeout(150)
        await pg.select_option('#mfSrc', 'SB'); await pg.select_option('#mfOp', 'MUL'); await pg.wait_for_timeout(100)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        await pg.click('[data-gup="mix:19:1"]'); await pg.wait_for_timeout(250)
        lines = await pg.evaluate("() => [...document.querySelectorAll('[data-key=\"ch:19\"] .mvsrc')].map(e => e.textContent)")
        check(lines[0].startswith('SB') and lines[1].startswith('SA'), 'second line moved up: SB then SA ' + str(lines))
        await pg.click('[data-gdel="mix:19:0"]'); await pg.wait_for_timeout(250)
        lines = await pg.evaluate("() => [...document.querySelectorAll('[data-key=\"ch:19\"] .mvsrc')].map(e => e.textContent)")
        check(len(lines) == 1 and lines[0].startswith('SA'), 'first line deleted: SA left')
        # input I4: name and side
        await sec(pg, 'inputs')
        await pg.click('[data-gedit="inp:3:0"]'); await pg.wait_for_timeout(150)
        await pg.fill('#mfInName', 'Roll'); await pg.select_option('#mfSide', '2'); await pg.wait_for_timeout(100)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check('Roll' in await text(pg, '[data-key="in:3"]') and await pg.locator('[data-key="in:3"] .mvst.mod').count() == 1, 'input I4 renamed Roll, positive side only: marked changed')
        # output CH5: max 90 %, inverted, PPM 1520
        await sec(pg, 'out')
        await pg.click('[data-oedit="4"]'); await pg.wait_for_timeout(150)
        await fill(pg, '#ofMax', 160)
        check(await pg.locator('#mvFormOk').is_disabled(), 'output maximum 160 % (extended limits 150 %): refused')
        await fill(pg, '#ofMax', 90); await fill(pg, '#ofPpm', 1520); await pg.check('#ofRev'); await pg.wait_for_timeout(100)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        row = await text(pg, '[data-key="out:5"]')
        check('90.0' in row and '1520' in row and '✓' in row, 'output CH5: max 90.0 %, PPM 1520 µs, inverted: ' + row.replace('\n', ' '))
        # curve: new one, free points
        await sec(pg, 'more')
        await pg.click('#mvAddCv'); await pg.wait_for_timeout(150)
        ys = await pg.evaluate("() => [...document.querySelectorAll('[data-cy]')].map(e => e.value)")
        check(ys == ['-100', '-50', '0', '50', '100'] and await pg.locator('.mvcvsvg circle').count() == 5, 'new curve: a straight line of 5 points, drawn')
        await pg.select_option('#cfType', '1'); await pg.wait_for_timeout(120)
        await fill(pg, '[data-cx="2"]', -60)
        check(await pg.locator('#mvFormOk').is_disabled() and 'positions' in await text(pg, '#mvProbs'), 'free points not increasing (−50 then −60): refused')
        await fill(pg, '[data-cx="2"]', 10)
        await pg.fill('#cfName', 'Thr'); await pg.wait_for_timeout(50)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check('CV1' in await text(pg, '.mvcvrow') and 'Points libres' in await text(pg, '.mvcvrow'), 'CV1 Thr: free points, listed')
        n = await text(pg, '#mvPending')
        check('5 modification(s)' in n, 'pending: CH1, CH20, I4, CH5 output, CV1 = 5 changes (' + n.split('\n')[0] + ')')
        # review and save to the structure
        await pg.click('#mvReview'); await pg.wait_for_timeout(300)
        rv = await text(pg, '#modal')
        check(all(x in rv for x in ('Mixages de CH1', 'Mixages de CH20', 'Entrée I4', 'Sortie CH5', 'Courbe CV1', '× 80%', 'Avant', 'Après')), 'review: each channel, input, output and curve, before / after')
        await pg.locator('#modal button', has_text='Enregistrer dans').click(); await pg.wait_for_timeout(1500)
        o = await pg.evaluate("() => { const t = __txt(__sd, 'MODELS/model1.yml'); const o = MODELREAD.build(t, null); const c = ETXYAML.obj(ETXYAML.parse(t).root); return {w:o.mixes.filter(x => x.ch === 0).map(x => x.weight.t), ch12:o.mixes.filter(x => x.ch === 19).map(x => x.src.t + ' ' + x.weight.t), in4:o.ctx.inputs[3], side:o.inputs.filter(x => x.input === 3).map(x => x.side), out5:[o.outputs[4].max, o.outputs[4].ppmCenter, o.outputs[4].revert], cv:o.curves.map(x => x.n + x.name + x.type + x.points), name:o.name, cvp:MODELEDIT.curvesFrom(c)[0]}; }")
        check(o['w'] == ['80%'] and o['ch12'] == ['SA 50%'] and o['in4'] == 'Roll' and o['side'] == [2] and o['out5'] == ['90.0', 1520, True] and o['cv'] == ['1Thrcustom5'] and o['cvp']['x'] == [-50, 10, 50] and o['name'] == 'TinyWhoop',
              'saved to the structure, read back as asked: ' + str(o))
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        # export to the radio after saving in the structure, nothing waiting (a radio whose model differs: named on the radio):
        # every change made since the model was opened is carried over, on the radio's own version
        await pg.evaluate("() => { __pick = __radio; }")
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpPick'); await pg.wait_for_timeout(900)
        m = await text(pg, '#modal')
        items = await text(pg, '#mvItems')
        check('n’est pas la version' in m and all(x in items for x in ('Mixages de CH1', 'Mixages de CH20', 'Entrée I4', 'Sortie CH5', 'Courbe CV1')) and 'modifié depuis l’ouverture' in items
              and await pg.locator('#mvItems input:checked').count() == 5 and await pg.locator('#mvItems input').count() == 5 and 'TinyWhoop R' not in items and 'header' in await text(pg, '#mvKeep'),
              'saved first, then exported to the radio: the 5 changes since opening listed, ticked; the name set on the radio is kept (not offered)')
        await pg.locator('#modal button', has_text='Écrire dans').click(); await pg.wait_for_timeout(1200)
        RQ = "() => { const t = __txt(__radio, 'MODELS/model1.yml'); const o = MODELREAD.build(t, null); return [o.name, o.mixes.filter(x => x.ch === 0).map(x => x.weight.t), o.mixes.filter(x => x.ch === 1).map(x => x.weight.t), o.mixes.filter(x => x.ch === 19).map(x => x.src.t + ' ' + x.weight.t), o.ctx.inputs[3], o.outputs[4].max, o.curves.map(x => x.n + x.name)]; }"
        r = await pg.evaluate(RQ)
        check(r == ['TinyWhoop R', ['80%'], ['100%'], ['SA 50%'], 'Roll', '90.0', ['1Thr']], 'radio: its own name kept, CH1 80 %, CH20, I4 Roll, CH5 max 90 %, CV1: ' + str(r))
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        # a new change, exported again: what the radio already has is not a conflict
        await sec(pg, 'channels')
        await pg.click('[data-gedit="mix:1:0"]'); await pg.wait_for_timeout(150); await fill(pg, '#mfW', 90); await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpD0'); await pg.wait_for_timeout(900)
        await pg.locator('#modal button', has_text='Écrire dans').click(); await pg.wait_for_timeout(1200)
        r = await pg.evaluate(RQ)
        check(r == ['TinyWhoop R', ['80%'], ['90%'], ['SA 50%'], 'Roll', '90.0', ['1Thr']], 'exported again with CH2 at 90 %: added, the rest unchanged: ' + str(r))
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        # conflict: the radio changed CH2 to something else since opening -> offered, unticked, nothing written by default
        await pg.evaluate("() => __set(__radio, 'MODELS/model1.yml', __txt(__radio, 'MODELS/model1.yml').replace('   weight: 90', '   weight: 70'))")
        w0 = await pg.evaluate("window.__writes.length")
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpD0'); await pg.wait_for_timeout(900)
        items = await text(pg, '#mvItems')
        check('Mixages de CH2' in items and 'aussi changé' in items and await pg.locator('#mvItems input').count() == 1 and await pg.locator('#mvItems input:checked').count() == 0 and 'Rien n’est coché' in await text(pg, '#modal'),
              'the radio changed CH2 to something else: offered, unticked, said')
        await pg.locator('#modal button', has_text='Écrire dans').click(); await pg.wait_for_timeout(600)
        check('rien n’est écrit' in await text(pg, '#modal') and await pg.evaluate("window.__writes.length") == w0, 'written with nothing ticked: nothing written, said')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        # the user's case: the change was saved in the structure in an earlier session; the model just opened,
        # nothing changed since: the difference with the radio is offered, ticked, and written
        await pg.click('#mvSrc'); await pg.wait_for_timeout(250)
        await pg.locator('#modal button', has_text='Abandonner').click(); await pg.wait_for_timeout(300)   # the CH2 change waiting is dropped first
        await pg.click('#mvSrcS'); await pg.wait_for_timeout(1200)
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpD0'); await pg.wait_for_timeout(900)
        items = await text(pg, '#mvItems')
        check('Mixages de CH2' in items and 'différent sur' in items and await pg.locator('#mvItems input:checked').count() == 1, 'model just opened, the radio differs on CH2: offered as “different on the radio”, ticked')
        await pg.locator('#modal button', has_text='Écrire dans').click(); await pg.wait_for_timeout(1200)
        r = await pg.evaluate(RQ)
        check(r == ['TinyWhoop R', ['80%'], ['100%'], ['SA 50%'], 'Roll', '90.0', ['1Thr']] and await pg.evaluate("window.__writes.length") > w0, 'radio: CH2 back to 100 % as in the structure, its own name and everything else kept: ' + str(r))
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        # once the same: nothing to write, said
        w1 = await pg.evaluate("window.__writes.length")
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpD0'); await pg.wait_for_timeout(900)
        check(await pg.locator('#mvEqual').count() == 1 and await pg.evaluate("window.__writes.length") == w1, 'exported again: already the same, nothing written, said')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        # untick everything / tick everything
        await pg.click('[data-gedit="mix:0:0"]'); await pg.wait_for_timeout(150); await fill(pg, '#mfW', 1); await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpD0'); await pg.wait_for_timeout(900)
        await pg.click('#mvAllOff'); await pg.wait_for_timeout(100)
        c0 = await pg.locator('#mvItems input:checked').count()
        await pg.click('#mvAllOn'); await pg.wait_for_timeout(100)
        check(c0 == 0 and await pg.locator('#mvItems input:checked').count() == 1, 'Untick all / Tick all')
        await pg.locator('#modal button', has_text='Écrire dans').click(); await pg.wait_for_timeout(1200)
        r = await pg.evaluate(RQ)
        check(r[1] == ['1%'], 'a weight of 1 % exported to the radio: ' + str(r))
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- EdgeTX 2.11: read only for these parts ----------
        ctx = await b.new_context(viewport={'width':1280, 'height':860})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(300); await pg.click('#wModel'); await pg.wait_for_timeout(150)
        p211 = os.path.join(tempfile.mkdtemp(), 'model_211.yml'); open(p211, 'w', encoding='latin1', newline='').write(TW.replace('semver: 2.12.5', 'semver: 2.11.9', 1))
        async with pg.expect_file_chooser() as fc:
            await pg.click('#mvOpen')
        await (await fc.value).set_files([p211, RADIO]); await pg.wait_for_timeout(500)
        await pg.click('[data-mode=edit]'); await sec(pg, 'channels')
        check('EdgeTX 2.12' in await text(pg, '#mvBody') and await pg.locator('[data-gedit]').count() == 0, 'EdgeTX 2.11 model: mixes read only in Edit mode, said')
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- phone ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2.6)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK); await ctx.add_init_script(LANG('en'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(300); await pg.click('#wModel'); await pg.wait_for_timeout(150)
        async with pg.expect_file_chooser() as fc:
            await pg.click('#mvOpen')
        await (await fc.value).set_files([MODEL, RADIO]); await pg.wait_for_timeout(500)
        await pg.tap('[data-mode=edit]'); await sec(pg, 'channels')
        await pg.tap('[data-gedit="mix:0:0"]'); await pg.wait_for_timeout(200)
        ov = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        small = await pg.evaluate("() => [...document.querySelectorAll('#mvGForm select, #mvGForm input[type=number], #mvGForm input[type=text], #mvGForm button')].filter(e => e.getBoundingClientRect().height < 40).length")
        check(ov <= 0 and small == 0 and 'Weight' in await text(pg, '#mvGForm'), 'phone: the mix form fits (overflow %d px), controls at least 40 px high, in English' % ov)
        await pg.tap('#mvFormCancel'); await pg.wait_for_timeout(150)
        await sec(pg, 'more'); await pg.tap('#mvAddCv'); await pg.wait_for_timeout(200)
        ov = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(ov <= 0 and await pg.locator('.mvcvsvg').count() >= 1, 'phone: the curve form fits, with its drawing')
        check(not errs, 'phone: no page error')
        await ctx.close()
        await b.close()
    srv.shutdown()

asyncio.run(main())
