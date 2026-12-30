# 0.9.4: editing the mixes, inputs, outputs and curves of an EdgeTX model (Model view, Edit mode), computer and phone:
#  - a mix line changed in plain words (weight), the live test uses it at once (CH1 at 80 % of Ail);
#  - a mix added on a free channel, lines moved up / down, a line deleted, a channel restored;
#  - an input: lines and name; an output: maximum, inverted, PPM centre; a curve: added (straight line), made free,
#    its points shown on a drawing; values outside the radio's ranges refused ("To complete");
#  - review: each channel / input / output / curve before and after; saved with the set into the working place (0.10.0),
#    read back as asked; copied to the radio with the set: the radio holds the same model and buttons file;
#  - a radio whose model changed meanwhile: said replaced (with what changes there), the replaced model zipped;
#  - an EdgeTX 2.11 model: these parts stay read only (said); phone: the forms fit the screen; no page error.
import asyncio, tempfile
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, model_place, mv_review, mv_save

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
    if radio: await pg.evaluate('(r) => { window.__radio = __tree("TX15", r); }', radio)
    await model_place(pg, files)

async def import_yml(pg, path):
    """0.10.0: a lone model file imported (Open · Import > Import a complete backup…)"""
    home = await pg.locator('#wMore').is_visible(); await pg.click('#wMore' if home else '#bOpen'); await pg.wait_for_timeout(250)
    async with pg.expect_file_chooser() as fc: await pg.click('#wArch' if home else '#iArch')
    await (await fc.value).set_files(path); await pg.wait_for_timeout(1200)
    if await pg.locator('#wsPick').count(): await pg.click('#wsPick .omodel >> nth=0'); await pg.wait_for_timeout(1200)
    await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(600)
    await pg.click('#bModel'); await pg.wait_for_timeout(400)

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(viewport={'width':1400, 'height':900})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(BUSY_AUTO); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        files = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'RADIO/radio.yml':RTXT}
        RADIO_MODEL = TW.replace('def: "Thr,-95"', 'def: "Thr,-90"', 1)   # the radio's model differs (set on the radio)
        await open_sd(pg, url, files, {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':RADIO_MODEL, 'RADIO/radio.yml':RTXT})
        before = await live_ch1(pg, 50)
        check(before.startswith('50.0'), 'live test before: Ail at 50 %, CH1 at 50 % (' + before + ')')
        await pg.click('#bWrite'); await sec(pg, 'channels')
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
        rv = await mv_review(pg)
        check(all(x in rv for x in ('Mixages de CH1', 'Mixages de CH20', 'Entrée I4', 'Sortie CH5', 'Courbe CV1', '× 80%', 'Avant', 'Après')), 'review: each channel, input, output and curve, before / after')
        await mv_save(pg)
        o = await pg.evaluate("() => { const t = __txt(__sd, 'MODELS/model1.yml'); const o = MODELREAD.build(t, null); const c = ETXYAML.obj(ETXYAML.parse(t).root); return {w:o.mixes.filter(x => x.ch === 0).map(x => x.weight.t), ch12:o.mixes.filter(x => x.ch === 19).map(x => x.src.t + ' ' + x.weight.t), in4:o.ctx.inputs[3], side:o.inputs.filter(x => x.input === 3).map(x => x.side), out5:[o.outputs[4].max, o.outputs[4].ppmCenter, o.outputs[4].revert], cv:o.curves.map(x => x.n + x.name + x.type + x.points), name:o.name, cvp:MODELEDIT.curvesFrom(c)[0]}; }")
        check(o['w'] == ['80%'] and o['ch12'] == ['SA 50%'] and o['in4'] == 'Roll' and o['side'] == [2] and o['out5'] == ['90.0', 1520, True] and o['cv'] == ['1Thrcustom5'] and o['cvp']['x'] == [-50, 10, 50] and o['name'] == 'TinyWhoop',
              'saved to the structure, read back as asked: ' + str(o))
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        # Export a copy to the radio after saving in the structure: the model and its buttons file replace the radio's, whole
        await pg.evaluate("() => { __pick = __radio; }")
        await pg.click('#bSave'); await pg.wait_for_timeout(250); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('#wsPickDir'); await pg.wait_for_selector('#wsList', timeout=20000); await pg.wait_for_timeout(300)
        what = await text(pg, '#wsList [data-ws=model]')
        check(all(x in what for x in ('L16', 'Mixages de CH1', 'Mixages de CH20', 'Entrée I4', 'Sortie CH5', 'Courbe CV1')) and await pg.locator('#wsCopyDirty').count() == 0,
              'saved, then copied to the radio: what changes there is listed (its own L16 too, set on the radio): ' + what)
        await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(1500)
        RQ = "() => { const t = __txt(__radio, 'MODELS/model1.yml'); const o = MODELREAD.build(t, null); return [o.name, o.mixes.filter(x => x.ch === 0).map(x => x.weight.t), o.mixes.filter(x => x.ch === 1).map(x => x.weight.t), o.mixes.filter(x => x.ch === 19).map(x => x.src.t + ' ' + x.weight.t), o.ctx.inputs[3], o.outputs[4].max, o.curves.map(x => x.n + x.name)]; }"
        same = await pg.evaluate("() => __txt(__radio, 'MODELS/model1.yml') === __txt(__sd, 'MODELS/model1.yml') && __txt(__radio, 'SCRIPTS/SWPAGE/TinyWhoop.txt') === __txt(__sd, 'SCRIPTS/SWPAGE/TinyWhoop.txt')")
        r = await pg.evaluate(RQ)
        check(same and r == ['TinyWhoop', ['80%'], ['100%'], ['SA 50%'], 'Roll', '90.0', ['1Thr']], 'radio: model and buttons file now identical to the structure (CH1 80 %, CH20, I4 Roll, CH5 90 %, CV1): ' + str(r))
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        # the user's sequence (14/12/2026): weight 1 % saved and copied, then 100 % saved and copied: the radio follows each time
        async def save_here():
            await mv_save(pg)
        async def copy_radio():
            await pg.click('#bSave'); await pg.wait_for_timeout(250); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
            await pg.locator('#wsPlaces .xdest', has_text='TX15').click(); await pg.wait_for_selector('#wsList', timeout=20000); await pg.wait_for_timeout(300)
            await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(1500)
            await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        await sec(pg, 'channels')
        for w, exp in ((1, '1%'), (100, '100%')):
            await pg.click('[data-gedit="mix:1:0"]'); await pg.wait_for_timeout(150); await fill(pg, '#mfW', w); await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
            await save_here(); await copy_radio()
            r = await pg.evaluate(RQ)
            check(r[2] == [exp], 'CH2 set to %d %%, saved, copied: %s on the radio' % (w, r[2]))
        # changed on the radio meanwhile (CH2 70 %): the copy says the model is replaced, and keeps the replaced one in a zip
        await pg.evaluate("() => __set(__radio, 'MODELS/model1.yml', __txt(__radio, 'MODELS/model1.yml').replace('   weight: 100\\r\\n   offset: 0\\r\\n   swtch: \\\"NONE\\\"\\r\\n', '   weight: 70\\r\\n   offset: 0\\r\\n   swtch: \\\"NONE\\\"\\r\\n'))")
        n0 = len(await pg.evaluate("() => __ls(__radio, 'SCRIPTS/SWPAGE/BACKUP')") or [])
        await pg.click('#bSave'); await pg.wait_for_timeout(250); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
        await pg.locator('#wsPlaces .xdest', has_text='TX15').click(); await pg.wait_for_selector('#wsList', timeout=20000); await pg.wait_for_timeout(300)
        check('remplacé' in await text(pg, '#wsList [data-ws=model]') and 'Mixages de CH2' in await text(pg, '#wsList [data-ws=model]'), 'the radio\'s model changed meanwhile: said replaced, with what changes there')
        await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(1500)
        bk = await pg.evaluate("() => __ls(__radio, 'SCRIPTS/SWPAGE/BACKUP')")
        check(len(bk) == n0 + 1 or len(bk) == 5, 'the replaced model of the radio kept in a zip of /SCRIPTS/SWPAGE/BACKUP')
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- EdgeTX 2.11: read only for these parts ----------
        ctx = await b.new_context(viewport={'width':1280, 'height':860})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(300)
        p211 = os.path.join(tempfile.mkdtemp(), 'model_211.yml'); open(p211, 'w', encoding='latin1', newline='').write(TW.replace('semver: 2.12.5', 'semver: 2.11.9', 1))
        await import_yml(pg, p211)
        await pg.click('#bWrite'); await sec(pg, 'channels')
        check('EdgeTX 2.12' in await text(pg, '#mvBody') and await pg.locator('[data-gedit]').count() == 0, 'EdgeTX 2.11 model: mixes read only in Edit mode, said')
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- phone ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2.6)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(BUSY_AUTO); await ctx.add_init_script(LANG('en'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await open_sd(pg, url, {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'RADIO/radio.yml':RTXT})
        await pg.tap('#bWrite'); await sec(pg, 'channels')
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
