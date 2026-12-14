# 0.9.3: editing the logical switches of an EdgeTX model, on a computer and a phone, in French and English:
#  - Read / Edit; in Read mode nothing can be changed; in Edit mode each logical switch has Edit / Delete;
#  - a change made in plain words (type, source, comparison, value, "and only if", delay, duration), the sentence shown
#    as it is typed, "Confirm" only once complete; the change waits (badge, count), the views and the live test use it;
#  - Restore, Delete (with what uses it), Add, Cancel all; LS driven by EdgeTX Switcher (Sticky without trigger) flagged;
#  - review: before / after in sentences, users, the lines of the file, the checks; Escape closes the review only;
#  - file opened from the computer: the changed file is downloaded, it is the editor's checked text (one line for L16);
#  - SD card folder: the model is replaced after a zip copy of the original in /SCRIPTS/SWPAGE/BACKUP, read back identical;
#    a model changed on the card meanwhile: nothing written; another model with changes waiting: asked first;
#  - phone: the form fits the screen (no horizontal overflow), buttons large enough to touch; no page error anywhere.
import asyncio, io, zipfile, base64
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
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l

async def load_files(pg, files):
    async with pg.expect_file_chooser() as fc:
        await pg.click('#mvOpen')
    await (await fc.value).set_files(files); await pg.wait_for_timeout(500)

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
        # ---------- computer, French, file opened from the computer ----------
        ctx = await b.new_context(viewport={'width':1400, 'height':900}, accept_downloads=True)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(400)
        await pg.click('#wModel'); await pg.wait_for_timeout(200)
        await load_files(pg, [MODEL, RADIO])
        await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(150)
        check(await pg.locator('[data-edit]').count() == 0 and await pg.locator('[data-mode=read]').get_attribute('aria-pressed') == 'true', 'Read mode: nothing can be changed')
        check('relâché' not in await text(pg, '#mvBody'), 'no Edge in this model (display checked in the unit tests)')
        check(not await l16_live(pg), 'live test, original model: throttle at -93 %, L16 (Thr < -95) off')
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(150)
        check(await pg.locator('[data-edit]').count() == 13 and await pg.locator('[data-del]').count() == 13 and 'rien n’est écrit tant que' in await text(pg, '.mvro'), 'Edit mode: Edit / Delete on each of the 13 logical switches; nothing written until saved')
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
        # review
        await pg.click('#mvReview'); await pg.wait_for_timeout(300)
        rv = await text(pg, '#modal')
        check(all(x in rv for x in ('L7', 'L16', 'L30', 'Avant', 'Après', 'Thr < -95', 'Thr < -90', 'Utilisé par L8', 'format EdgeTX 2.12.5', 'tx15', 'aucun autre réglage modifié', 'hélices retirées', 'Télécharger')), 'review: before / after of L7, L16, L30 in sentences, users, checks passed, ground check reminder, download offered')
        await pg.click('#mvRevLines summary'); await pg.wait_for_timeout(100)
        lines = await text(pg, '#mvRevLines pre')
        check('- ' in lines and '"Thr,-95"' in lines and '"Thr,-90"' in lines and 'FUNC_TIMER' in lines, 'review: the lines of the file, removed and added')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        check(not await pg.is_visible('#modal .dbody') and await pg.is_visible('#modelview') and '3 modification(s)' in await text(pg, '#mvPending'), 'Escape: the review closes, the model view and the changes stay')
        await pg.click('#mvReview'); await pg.wait_for_timeout(300)
        async with pg.expect_download() as dl:
            await pg.locator('#modal button', has_text='Télécharger').click()
        d = await dl.value; path = await d.path(); got = open(path, encoding='latin1', newline='').read()
        exp = await pg.evaluate("() => MODELEDIT.apply(document.__orig || '', [], {}).ok")  # warm
        exp = await pg.evaluate("(t) => MODELEDIT.apply(t, [{n:16, ls:{func:'FUNC_VNEG', a:'Thr', b:'-90'}}, {n:7, ls:null}, {n:30, ls:{func:'FUNC_TIMER', a:'5', b:'15', andsw:'SE2'}}], {board:'tx15'}).text", TW)
        check(d.suggested_filename == 'tinywhoop_20261213.yml' and got == exp and '\r\n' in got, 'downloaded: same file name, exactly the checked text of the editor (CRLF)')
        # another model with changes waiting: asked
        await pg.click('#mvOpen'); await pg.wait_for_timeout(200)
        check('ne sont pas enregistrées' in await text(pg, '#modal'), 'opening another model with changes waiting: asked first')
        await pg.locator('#modal button', has_text='Annuler').click(); await pg.wait_for_timeout(150)
        check('3 modification(s)' in await text(pg, '#mvPending'), 'Cancel: the changes stay')
        await pg.click('#mvDropAll'); await pg.wait_for_timeout(150)
        await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvPending').count() == 0 and await pg.locator('[data-key="ls:7"] [data-edit="7"]').count() == 1, 'Cancel all: every change dropped, L7 back')
        await pg.click('#bModel'); await pg.wait_for_timeout(200)
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- structure of the PC: saved in place; exported to the radio without touching the structure ----------
        ctx = await b.new_context(viewport={'width':1280, 'height':860})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(300)
        RTXT = open(RADIO, encoding='latin1', newline='').read()
        RADIO_MODEL = TW.replace('   name: "TinyWhoop"', '   name: "TinyWhoop R"', 1)   # the radio's model differs (named on the radio)
        files = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'MODELS/labels.yml':'Labels:\n', 'RADIO/radio.yml':RTXT, 'SCRIPTS/SWPAGE/TinyWhoq.txt':'[GENERAL]\n'}
        rfiles = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':RADIO_MODEL, 'RADIO/radio.yml':RTXT, 'SCRIPTS/SWPAGE/TinyWhoop.txt':'[GENERAL]\n'}
        await pg.evaluate('([f, r]) => { window.__sd = __tree("SD", f); window.__radio = __tree("TX15", r); __pick = __sd; }', [files, rfiles])
        await pg.click('#wModel'); await pg.wait_for_timeout(150)
        await pg.click('#mvSd'); await pg.wait_for_timeout(900)
        for _ in range(10):
            if await pg.locator('#mvStatus').count(): break
            await pg.wait_for_timeout(200)
        box = await text(pg, '#mvSrcBox')
        check('STRUCTURE' in box.upper() and ' PC' not in box and 'SD' in await text(pg, '#mvSrcName') and await pg.locator('#mvSrcBox.struct').count() == 1, 'place shown in its colour: STRUCTURE · SD (no word about a PC: the same on a phone or a Mac)')
        check(await pg.locator('#mvSave').is_disabled() and 'Enregistrer dans « SD »' in await text(pg, '#mvSave') and await pg.locator('#mvExport').count() == 1 and await pg.locator('#mvHist').count() == 1, 'Save to “SD” (disabled with nothing to save), Export a copy as…, History')
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(150)
        check(await pg.locator('.mvtab[data-sec=ls].on').count() == 1, 'Edit mode opens the logical switches')
        await edit_l16(pg, -96); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        # changed on the card meanwhile: only the changes are applied to that version
        await pg.evaluate("() => __set(__sd, 'MODELS/model1.yml', __txt(__sd, 'MODELS/model1.yml').replace('name: \"TinyWhoop\"', 'name: \"TinyWhoq\"'))")
        await pg.click('#mvSave'); await pg.wait_for_timeout(300)
        rv = await text(pg, '#modal')
        check('Écriture dans' in rv and 'STRUCTURE' in rv.upper() and 'DU PC' not in rv.upper() and '/MODELS/model1.yml' in rv and 'BACKUP' in rv, 'review: “Writing to: PC structure SD · /MODELS/model1.yml”, original copied into BACKUP')
        await pg.locator('#modal button', has_text='Enregistrer dans').click(); await pg.wait_for_timeout(500)
        m = await text(pg, '#modal')
        check('n’est pas la version que vous avez ouverte' in m and 'seules vos 1 modification(s)' in m and await pg.evaluate('window.__writes.length') == 0, 'model changed on the card since it was opened: said, only the change is offered on its version, nothing written yet')
        await pg.locator('#modal button', has_text='Écrire dans').click(); await pg.wait_for_timeout(1200)
        now = await pg.evaluate("() => __txt(__sd, 'MODELS/model1.yml')")
        exp = await pg.evaluate("(t) => MODELEDIT.apply(t.replace('name: \"TinyWhoop\"', 'name: \"TinyWhoq\"'), [{n:16, ls:{func:'FUNC_VNEG', a:'Thr', b:'-96'}}], {board:'tx15'}).text", TW)
        body = await pg.evaluate("document.body.innerText")
        bk = await pg.evaluate("() => __ls(__sd, 'SCRIPTS/SWPAGE/BACKUP') || []")
        check(now == exp and 'TinyWhoq' in now and 'relu identique' in body and len(bk) == 1, 'saved: the card\'s own version kept (TinyWhoq) with L16 -96 only, read back identical, one zip copy')
        z = zipfile.ZipFile(io.BytesIO(base64.b64decode(await pg.evaluate("(n) => __b64(__sd, 'SCRIPTS/SWPAGE/BACKUP/' + n)", bk[0]))))
        check(z.read(z.namelist()[0]).decode('latin1') == TW.replace('name: "TinyWhoop"', 'name: "TinyWhoq"'), 'the zip holds the version that was replaced, byte for byte')
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        check(await pg.locator('#mvPending').count() == 0 and await pg.locator('#mvSave').is_disabled(), 'after saving: nothing waiting')
        # a new change, then Export a copy as… to the radio: a whole copy of the model and of its buttons file
        await pg.click('[data-edit="19"]'); await pg.wait_for_timeout(150)
        await pg.fill('#mvB', '-80'); await pg.press('#mvB', 'Tab'); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        sd_before = await pg.evaluate("() => __txt(__sd, 'MODELS/model1.yml')")
        await pg.evaluate("() => { __pick = __radio; }")
        wb = await pg.evaluate('window.__writes.length')
        await pg.click('#mvExport'); await pg.wait_for_timeout(250)
        m = await text(pg, '#modal')
        check('ne change pas' in m and 'Copie complète' in m and await pg.locator('#mvExpS').is_disabled(), 'export: a whole copy (model and buttons file), the working place stays and cannot be chosen as the copy')
        await pg.click('#mvExpPick'); await pg.wait_for_timeout(900)
        # the radio's model1.yml is another model (TinyWhoop R) and no model of the radio uses TinyWhoq.txt: nothing written
        check(await pg.locator('#cpStop').count() == 1 and 'autre modèle' in await text(pg, '#cpStop') and 'TinyWhoop R' in await text(pg, '#cpStop') and await pg.evaluate('window.__writes.length') == wb,
              'the file of that name on the radio is another model: said, nothing written')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        # the radio holds an older version of this model (same name, L16 -95, another screen layout): replaced whole
        RADIO_OLD = TW.replace('name: "TinyWhoop"', 'name: "TinyWhoq"').replace('LayoutId: Layout1x1AM', 'LayoutId: Layout2x1', 1)
        await pg.evaluate("(t) => __set(__radio, 'MODELS/model1.yml', t)", RADIO_OLD)
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpD0'); await pg.wait_for_timeout(900)
        m = await text(pg, '#modal')
        what = await text(pg, '#cpWhat') if await pg.locator('#cpWhat').count() else ''
        check('Copie complète' in m and '/SCRIPTS/SWPAGE/TinyWhoq.txt' in m and '/MODELS/model1.yml' in m and 'L16' in what and 'L19' in what and 'écrans' in what and await pg.locator('#cpUnsaved').count() == 1,
              'confirmation: the buttons file and the model, what changes on the radio (L16, L19, screens), and that the change not yet saved is included: ' + what)
        await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(1500)
        rnow = await pg.evaluate("() => __txt(__radio, 'MODELS/model1.yml')")
        here = await pg.evaluate("() => MODELEDIT.apply(__txt(__sd, 'MODELS/model1.yml'), [{n:19, ls:{func:'FUNC_VNEG', a:'P1', b:'-80'}}], {board:'tx15'}).text")
        rtxt = await pg.evaluate("() => __txt(__radio, 'SCRIPTS/SWPAGE/TinyWhoq.txt')")
        bk = await pg.evaluate("() => __ls(__radio, 'SCRIPTS/SWPAGE/BACKUP') || []")
        check(rnow == here and 'Layout2x1' not in rnow and rtxt == '[GENERAL]\n' and len(bk) == 1 and await pg.evaluate("() => __txt(__sd, 'MODELS/model1.yml')") == sd_before,
              'radio: the model is now exactly the one shown here (L16 -96, L19 -80, the structure\'s screens), the buttons file copied with it, the replaced model kept in a zip, the structure untouched')
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        check('1 modification(s)' in await text(pg, '#mvPending') and await pg.locator('#mvSrcBox.struct').count() == 1, 'still working on the structure, the change still waiting there')
        # copied again: nothing to write
        w0 = await pg.evaluate('window.__writes.length')
        await pg.click('#mvExport'); await pg.wait_for_timeout(250); await pg.click('#mvExpD0'); await pg.wait_for_timeout(900)
        await pg.locator('#modal footer button.pri').click(); await pg.wait_for_timeout(600)
        check(await pg.evaluate('window.__writes.length') == w0, 'copied again with nothing different: nothing written')
        await pg.click('#mvHist'); await pg.wait_for_timeout(300)
        check(await pg.locator('#mvHistList [data-hdl]').count() == 4, 'History: 4 versions kept (before / after each of the two writings)')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- the place follows the file of the buttons; a switch is always said ----------
        ctx = await b.new_context(viewport={'width':1280, 'height':860})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(300)
        await pg.evaluate('([r]) => { window.__radio = __tree("TX15", r); __pick = __radio; }', [rfiles])
        await pg.click('#wModel'); await pg.wait_for_timeout(200)
        check('Aucun emplacement choisi' in await text(pg, '#mvSrcBox'), 'no structure, no file: “No place chosen”')
        await pg.click('#mvSrc'); await pg.wait_for_timeout(200)
        await pg.click('#mvSrcPick'); await pg.wait_for_timeout(1200)
        check(await pg.locator('#mvSrcBox.tree').count() == 1 and 'TX15' in await text(pg, '#mvSrcName') and 'TinyWhoop R' in await text(pg, '.mvsum') and 'Vous travaillez maintenant sur' in await pg.evaluate("document.body.innerText"), 'Change place > Choose a folder (radio): OTHER PLACE · TX15, its only model opened, the switch said')
        await load_files(pg, [MODEL])
        check(await pg.locator('#mvSrcBox.file').count() == 1, 'a lone .yml opened: LONE FILE shown')
        # the buttons file opened from the radio: the model view says the model comes from elsewhere
        await pg.click('#bModel'); await pg.wait_for_timeout(300)
        await pg.evaluate("() => { window.__open = __get(__radio, 'SCRIPTS/SWPAGE/TinyWhoop.txt'); }")
        if await pg.locator('text=Ouvrir mon fichier').count():
            await pg.click('text=Ouvrir mon fichier'); await pg.wait_for_timeout(800)
        await pg.click('#bModel'); await pg.wait_for_timeout(400)
        note = await text(pg, '#mvSrcNote') if await pg.locator('#mvSrcNote').count() else ''
        check('vient de « TX15 »' in note, 'buttons file from the radio, model from a lone file: warned, never switched by itself: ' + note)
        await pg.click('#mvSrcGo'); await pg.wait_for_timeout(1000)
        check(await pg.locator('#mvSrcBox.tree').count() == 1 and await pg.locator('#mvSrcNote').count() == 0, '“Switch to TX15”: working on the radio now')
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- phone, English ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2.6)
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(NO_PICK); await ctx.add_init_script(LANG('en'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(400)
        await pg.click('#wModel'); await pg.wait_for_timeout(200)
        await load_files(pg, [MODEL, RADIO])
        await pg.tap('[data-mode=edit]'); await pg.wait_for_timeout(200)
        await pg.tap('[data-edit="9"]'); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvFam').input_value() == 'sticky' and 'turned on by' in await text(pg, '[data-key="ls:9"]'), 'phone: L9 Sticky opens as a latch, in English')
        await pg.check('#mvPersist'); await pg.wait_for_timeout(150)
        check('Persistent' in await text(pg, '.mvpreview'), 'phone: Persistent ticked, shown in the sentence')
        ov = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        small = await pg.evaluate("() => [...document.querySelectorAll('[data-key=\"ls:9\"] select, [data-key=\"ls:9\"] input[type=number], [data-key=\"ls:9\"] button')].filter(e => e.getBoundingClientRect().height < 40).length")
        check(ov <= 0 and small == 0, 'phone: the form fits the screen (overflow %d px), every control at least 40 px high' % ov)
        await pg.tap('#mvFormOk'); await pg.wait_for_timeout(250)
        check('1 change(s) waiting' in await text(pg, '#mvPending'), 'phone: 1 change waiting')
        await pg.tap('#mvReview'); await pg.wait_for_timeout(300)
        rv = await text(pg, '#modal')
        check('Before' in rv and 'After' in rv and 'Persistent' in rv and 'Download' in rv, 'phone: review in English')
        check(not errs, 'phone: no page error')
        await ctx.close()
        await b.close()
    srv.shutdown()

asyncio.run(main())
