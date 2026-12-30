# 0.9.3, rewritten for 0.10.0: editing the logical switches of an EdgeTX model, on a computer and a phone, French / English:
#  - Read / Edit; in Read mode nothing can be changed; in Edit mode each logical switch has Edit / Delete;
#  - a change made in plain words (type, source, comparison, value, "and only if", delay, duration), the sentence shown
#    as it is typed, "Confirm" only once complete; the change waits (badge, count), the views and the live test use it;
#  - Restore, Delete (with what uses it), Add, Cancel all; LS driven by EdgeTX Switcher (Sticky without trigger) flagged;
#  - See the changes: before / after in sentences, with their users; Escape closes it only;
#  - saved with the set into the working place: exactly the checked text of the editor, the original in a zip of
#    /SCRIPTS/SWPAGE/BACKUP; another model opened with changes waiting: asked first;
#  - copied with the set to the radio: refused when the file there is another model; replaced whole (with what changes
#    there and the changes not saved yet) when it is an older version; the working place untouched; History: 4 versions;
#  - phone: the form fits the screen (no horizontal overflow), buttons large enough to touch; no page error anywhere.
import asyncio, io, zipfile, base64
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, model_place, mv_review, mv_save, panel, histories, pick_dir

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

NO_PICK = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;'
MODEL, RADIO = str(FIXT / 'tinywhoop_20261213.yml'), str(FIXT / 'radio_20261213.yml')
TW = open(MODEL, encoding='latin1', newline='').read()
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l

async def text(pg, sel):
    return await pg.locator(sel).inner_text()

async def l16_live(pg):
    """Live test: throttle at -93 %: L16 'Thr < -95' is off, 'Thr < -90' is on."""
    await pg.click('.mvtab[data-sec=test]'); await pg.wait_for_timeout(150)
    await pg.evaluate("() => { const s = document.querySelector('[data-stick=Thr]'); s.value = -93; s.dispatchEvent(new Event('input', {bubbles:true})); }")
    await pg.wait_for_timeout(400)
    on = await pg.evaluate("() => { const c = document.querySelector('[data-lsl=\"16\"]'); return !!c && c.classList.contains('on'); }")
    await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(150)
    return on

async def edit_l16(pg, value):
    await pg.click('[data-edit="16"]'); await pg.wait_for_timeout(150)
    check(await pg.locator('#mvFam').input_value() == 'ofs' and await pg.locator('#mvOp').input_value() == 'FUNC_VNEG' and await pg.locator('#mvB').input_value() == '-95', 'form opened with L16 as it is: threshold type, "is less than", -95')
    await pg.fill('#mvB', str(value)); await pg.press('#mvB', 'Tab'); await pg.wait_for_timeout(150)

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        RTXT = open(RADIO, encoding='latin1', newline='').read()
        files = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'MODELS/labels.yml':'Labels:\n', 'RADIO/radio.yml':RTXT}
        # ---------- computer, French, the model of the working place ----------
        ctx = await b.new_context(viewport={'width':1400, 'height':900})
        for s_ in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('fr')): await ctx.add_init_script(s_)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(400)
        await model_place(pg, files)
        await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(150)
        check(await pg.locator('[data-edit]').count() == 0 and await pg.get_attribute('#bWrite', 'aria-pressed') == 'false', 'Read mode: nothing can be changed')
        check('relâché' not in await text(pg, '#mvBody'), 'no Edge in this model (display checked in the unit tests)')
        check(not await l16_live(pg), 'live test, original model: throttle at -93 %, L16 (Thr < -95) off')
        await pg.click('#bWrite'); await pg.wait_for_timeout(150)
        check(await pg.locator('[data-edit]').count() == 13 and await pg.locator('[data-del]').count() == 13 and 'attendent dans l’éditeur' in await panel(pg), 'Edit mode: Edit / Delete on each of the 13 logical switches; nothing written until saved')
        check(await pg.locator('[data-key="ls:10"] .mvst.lua').count() == 1 and await pg.locator('[data-key="ls:16"] .mvst.lua').count() == 0, 'L10 (Sticky without trigger, driven by EdgeTX Switcher): flagged "Lua"')
        await edit_l16(pg, -90)
        check('L16 = Thr < -90' in (await text(pg, '.mvpreview')).replace('\n', ' '), 'the sentence follows what is typed: L16 = Thr < -90')
        await pg.fill('#mvB', ''); await pg.press('#mvB', 'Tab'); await pg.wait_for_timeout(150)
        check(await pg.locator('#mvFormOk').is_disabled() and await pg.locator('#mvProbs').count() == 1, 'an empty value: "To complete" shown, Confirm disabled')
        await pg.fill('#mvB', '-90'); await pg.press('#mvB', 'Tab'); await pg.wait_for_timeout(150)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check('1 modification(s) en attente' in await text(pg, '#mvPending') and await pg.locator('[data-key="ls:16"] .mvst.mod').count() == 1 and 'Thr < -90' in (await text(pg, '[data-key="ls:16"]')).replace('\n', ' '), 'confirmed: 1 change waiting, L16 marked "modifié", shown with -90')
        check(await l16_live(pg), 'the live test uses the change: throttle at -93 %, L16 (Thr < -90) on')
        ch5 = await text(pg, '.mvtab[data-sec=channels]'); await pg.click('.mvtab[data-sec=channels]'); await pg.wait_for_timeout(150)
        check('-90' in await text(pg, '[data-key="ch:4"]'), 'the channels view uses the change too (CH5 ARM chain shows -90)')
        await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(150)
        await pg.click('[data-undo="16"]'); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvPending').count() == 0 and not await l16_live(pg), 'Restore: no change waiting, L16 back to -95 (off at -93 %)')
        # same value again = no change
        await edit_l16(pg, -95); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvPending').count() == 0, 'confirmed with the same values: no change counted')
        await edit_l16(pg, -90); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        # delete L7: used by L21
        await pg.click('[data-del="7"]'); await pg.wait_for_timeout(200)
        dlg = await text(pg, '#modal')
        check('L21' in dlg and 'Supprimer quand même' in dlg, 'Delete L7: its user L21 named, "Delete anyway"')
        await pg.locator('#modal button', has_text='Annuler').click(); await pg.wait_for_timeout(150)
        check(await pg.locator('[data-key="ls:7"] [data-edit="7"]').count() == 1, 'Cancel: L7 kept')
        await pg.click('[data-del="7"]'); await pg.wait_for_timeout(150)
        await pg.locator('#modal button', has_text='Supprimer quand même').click(); await pg.wait_for_timeout(250)
        check('2 modification(s)' in await text(pg, '#mvPending') and 'Supprimé' in await text(pg, '[data-key="ls:7"]'), 'L7 deleted: shown as deleted, 2 changes waiting')
        # add a Timer on L30
        await pg.click('#mvAdd'); await pg.wait_for_timeout(150)
        await pg.select_option('#mvNum', '30'); await pg.wait_for_timeout(100)
        await pg.select_option('#mvFam', 'timer'); await pg.wait_for_timeout(100)
        await pg.select_option('#mvA', '5'); await pg.select_option('#mvB', '15'); await pg.wait_for_timeout(100)
        await pg.select_option('#mvAnd', 'SE2'); await pg.wait_for_timeout(100)
        pv = (await text(pg, '.mvpreview')).replace('\n', ' ')
        check('L30' in pv and '0.5 s' in pv and '1.5 s' in pv and 'SE' in pv, 'Add L30 Blinker 0.5 s on, 1.5 s off, only if SE down: ' + pv)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(250)
        check('3 modification(s)' in await text(pg, '#mvPending') and await pg.locator('[data-key="ls:30"] .mvst.new').count() == 1, 'L30 added: marked "nouveau", 3 changes waiting')
        # the changes, before / after
        rv = await mv_review(pg)
        check(all(x in rv for x in ('L7', 'L16', 'L30', 'Avant', 'Après', 'Thr < -95', 'Thr < -90', 'Utilisé par L8', 'Sauvegarder')), 'See the changes: before / after of L7, L16, L30 in sentences, users, how to save')
        await pg.click('#mvSeeAll'); await pg.wait_for_timeout(250); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        check(not await pg.is_visible('#modal .dbody') and await pg.is_visible('#modelview') and '3 modification(s)' in await text(pg, '#mvPending'), 'Escape: the list closes, the model view and the changes stay')
        # another model opened with changes waiting: asked
        await pg.click('#bOpen'); await pg.wait_for_timeout(250); await pg.click('#oPlace'); await pg.wait_for_timeout(300)
        check('pas sauvegardées' in await text(pg, '#modal'), 'opening another project with changes waiting: asked first')
        await pg.locator('#modal button', has_text='Annuler').click(); await pg.wait_for_timeout(150)
        check('3 modification(s)' in await text(pg, '#mvPending'), 'Cancel: the changes stay')
        # saved with the set: exactly the checked text of the editor, the original zipped
        sv = await mv_save(pg)
        check('Sauvegarder dans « SD »' in sv and 'remplacé' in sv and 'hélices retirées' in sv, 'Save: into the working place, the model replaced, ground check reminder')
        got = await pg.evaluate("() => __txt(__sd, 'MODELS/model1.yml')")
        exp = await pg.evaluate("(t) => MODELEDIT.apply(t, [{n:16, ls:{func:'FUNC_VNEG', a:'Thr', b:'-90'}}, {n:7, ls:null}, {n:30, ls:{func:'FUNC_TIMER', a:'5', b:'15', andsw:'SE2'}}], {board:'tx15'}).text", TW)
        check(got == exp and '\r\n' in got, 'saved: exactly the checked text of the editor (CRLF)')
        bk = await pg.evaluate("() => __ls(__sd, 'SCRIPTS/SWPAGE/BACKUP') || []")
        z = zipfile.ZipFile(io.BytesIO(base64.b64decode(await pg.evaluate("(n) => __b64(__sd, 'SCRIPTS/SWPAGE/BACKUP/' + n)", bk[0]))))
        check(len(bk) == 1 and z.read('MODELS/model1.yml').decode('latin1') == TW, 'the zip holds the model that was replaced, byte for byte')
        check(await pg.locator('#mvPending').count() == 0, 'after saving: nothing waiting')
        # a new change, then Export a copy to the radio, whose model1.yml is another model: nothing written
        RADIO_OTHER = TW.replace('   name: "TinyWhoop"', '   name: "TinyWhoop R"', 1)
        await pg.evaluate('(r) => { window.__radio = __tree("TX15", r); __pick = __radio; }', {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':RADIO_OTHER, 'RADIO/radio.yml':RTXT})
        await pg.click('[data-edit="19"]'); await pg.wait_for_timeout(150)
        await pg.fill('#mvB', '-80'); await pg.press('#mvB', 'Tab'); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        sd_before = await pg.evaluate("() => __txt(__sd, 'MODELS/model1.yml')")
        wb = await pg.evaluate('window.__writes.length')
        await pg.click('#bSave'); await pg.wait_for_timeout(250); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pick_dir(pg); await pg.wait_for_selector('#wsStop, #wsList', timeout=20000); await pg.wait_for_timeout(200)
        check(await pg.locator('#wsStop').count() == 1 and 'autre modèle' in await text(pg, '#wsStop') and 'TinyWhoop R' in await text(pg, '#wsStop') and await pg.evaluate('window.__writes.length') == wb,
              'the file of that name on the radio is another model: said, nothing written')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        # the radio holds an older version of this model (same name, L16 -95, another screen layout): replaced whole
        RADIO_OLD = TW.replace('LayoutId: Layout1x1AM', 'LayoutId: Layout2x1', 1)
        await pg.evaluate("(t) => __set(__radio, 'MODELS/model1.yml', t)", RADIO_OLD)
        await pg.click('#bSave'); await pg.wait_for_timeout(250); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
        await pg.locator('#wsPlaces .xdest', has_text='TX15').click(); await pg.wait_for_selector('#wsList', timeout=20000); await pg.wait_for_timeout(300)
        what = await text(pg, '#wsList [data-ws=model]')
        check('L16' in what and 'L19' in what and 'écrans' in what and await pg.locator('#wsCopyDirty').count() == 1,
              'confirmation: what changes on the radio (L16, L19, screens), and that the change not yet saved is included: ' + what.replace('\n', ' | '))
        await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(1500)
        rnow = await pg.evaluate("() => __txt(__radio, 'MODELS/model1.yml')")
        here = await pg.evaluate("() => MODELEDIT.apply(__txt(__sd, 'MODELS/model1.yml'), [{n:19, ls:{func:'FUNC_VNEG', a:'P1', b:'-80'}}], {board:'tx15'}).text")
        rtxt = await pg.evaluate("() => __txt(__radio, 'SCRIPTS/SWPAGE/TinyWhoop.txt')")
        check(rnow == here and 'Layout2x1' not in rnow and rtxt == await pg.evaluate("() => __txt(__sd, 'SCRIPTS/SWPAGE/TinyWhoop.txt')") and await pg.evaluate("() => __txt(__sd, 'MODELS/model1.yml')") == sd_before,
              'radio: the model is now exactly the one shown here (L16 -90, L19 -80, the screens of the working place), the buttons file copied with it, the working place untouched')
        check('1 modification(s)' in await text(pg, '#mvPending'), 'still working on the structure, the change still waiting there')
        # copied again: nothing to write
        w0 = await pg.evaluate('window.__writes.length')
        await pg.click('#bSave'); await pg.wait_for_timeout(250); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
        await pg.locator('#wsPlaces .xdest', has_text='TX15').click(); await pg.wait_for_selector('#wsAllSame', timeout=20000)
        check(await pg.evaluate('window.__writes.length') == w0, 'copied again with nothing different: nothing written')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        await histories(pg, 'hModel')
        check(await pg.locator('#mvHistList [data-hdl]').count() == 4, 'History: 4 versions kept (before / after each of the two writings)')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        await pg.click('#mvDropAll'); await pg.wait_for_timeout(150)
        check(await pg.locator('#mvPending').count() == 0, 'every change dropped')
        await pg.click('#bUndo'); await pg.wait_for_timeout(200); check(await pg.locator('#mvPending').count() == 1, 'Undo brings them back')
        await pg.click('#bRedo'); await pg.wait_for_timeout(200); check(await pg.locator('#mvPending').count() == 0, 'Redo drops them again')
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- phone, English ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2.6)
        for s_ in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('en')): await ctx.add_init_script(s_)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(400)
        await model_place(pg, files)
        await pg.tap('#bWrite'); await pg.wait_for_timeout(200)
        await pg.tap('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(200)   # 0.11.0: Edit mode keeps the section shown
        await pg.tap('[data-edit="9"]'); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvFam').input_value() == 'sticky' and 'turned on by' in await text(pg, '[data-key="ls:9"]'), 'phone: L9 Sticky opens as a latch, in English')
        await pg.check('#mvPersist'); await pg.wait_for_timeout(150)
        check('Persistent' in await text(pg, '.mvpreview'), 'phone: Persistent ticked, shown in the sentence')
        ov = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        small = await pg.evaluate("() => [...document.querySelectorAll('[data-key=\"ls:9\"] select, [data-key=\"ls:9\"] input[type=number], [data-key=\"ls:9\"] button')].filter(e => e.getBoundingClientRect().height < 40).length")
        check(ov <= 0 and small == 0, 'phone: the form fits the screen (overflow %d px), every control at least 40 px high' % ov)
        await pg.tap('#mvFormOk'); await pg.wait_for_timeout(250)
        check('1 change(s) waiting' in await text(pg, '#mvPending'), 'phone: 1 change waiting')
        rv = await mv_review(pg)
        check('Before' in rv and 'After' in rv and 'Persistent' in rv and 'Save' in rv, 'phone: the changes in English')
        check(not errs, 'phone: no page error')
        await ctx.close()
        await b.close()
    srv.shutdown()

asyncio.run(main())
