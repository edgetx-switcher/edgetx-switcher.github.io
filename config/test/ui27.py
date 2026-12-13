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
        await pg.click('#mvBack'); await pg.wait_for_timeout(200)
        check(not errs, 'no page error')
        await ctx.close()

        # ---------- SD card folder: saved on the card with a copy of the original ----------
        ctx = await b.new_context(viewport={'width':1280, 'height':860})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(LANG('fr'))
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(300)
        files = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':TW, 'MODELS/labels.yml':'Labels:\n', 'RADIO/radio.yml':open(RADIO, encoding='latin1', newline='').read()}
        await pg.evaluate('(f) => { window.__sd = __tree("SD", f); __pick = __sd; }', files)
        await pg.click('#wModel'); await pg.wait_for_timeout(150)
        await pg.click('#mvSd'); await pg.wait_for_timeout(900)
        for _ in range(10):
            if await pg.locator('#mvStatus').count(): break
            await pg.wait_for_timeout(200)
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(150)
        check(await pg.locator('.mvtab[data-sec=ls].on').count() == 1, 'Edit mode opens the logical switches')
        await edit_l16(pg, -96); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        # changed on the card meanwhile: refused
        await pg.evaluate("() => __set(__sd, 'MODELS/model1.yml', __txt(__sd, 'MODELS/model1.yml').replace('TinyWhoop', 'TinyWhoq'))")
        await pg.click('#mvReview'); await pg.wait_for_timeout(300)
        check('remplacé' in await text(pg, '#modal') and 'BACKUP' in await text(pg, '#modal'), 'review: the card file will be replaced, the original copied first into BACKUP')
        await pg.locator('#modal button', has_text='Enregistrer sur la carte').click(); await pg.wait_for_timeout(900)
        body = await pg.evaluate("document.body.innerText")
        check('a changé sur la carte' in body and await pg.evaluate('window.__writes.length') == 0, 'model changed on the card since it was opened: nothing written, said plainly')
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        await pg.evaluate("(t) => __set(__sd, 'MODELS/model1.yml', t)", TW)
        await pg.click('#mvReview'); await pg.wait_for_timeout(300)
        await pg.locator('#modal button', has_text='Enregistrer sur la carte').click(); await pg.wait_for_timeout(1200)
        body = await pg.evaluate("document.body.innerText")
        now = await pg.evaluate("() => __txt(__sd, 'MODELS/model1.yml')")
        exp = await pg.evaluate("(t) => MODELEDIT.apply(t, [{n:16, ls:{func:'FUNC_VNEG', a:'Thr', b:'-96'}}], {board:'tx15'}).text", TW)
        bk = await pg.evaluate("() => __ls(__sd, 'SCRIPTS/SWPAGE/BACKUP') || []")
        check(now == exp and 'relu identique' in body and len(bk) == 1 and bk[0].endswith('.zip'), 'saved on the card: the checked text, read back identical, one zip copy in BACKUP: ' + ', '.join(bk))
        z = zipfile.ZipFile(io.BytesIO(base64.b64decode(await pg.evaluate("(n) => __b64(__sd, 'SCRIPTS/SWPAGE/BACKUP/' + n)", bk[0]))))
        names = z.namelist(); orig = z.read(names[0]).decode('latin1')
        check(len(names) == 1 and names[0].lower().endswith('models/model1.yml') and orig == TW, 'the zip holds the original model, byte for byte')
        await pg.evaluate("() => { for (const b of document.querySelectorAll('#busy button, .busy button')) b.click(); }"); await pg.wait_for_timeout(300)
        check(await pg.locator('#mvPending').count() == 0 and 'Thr < -96' in (await text(pg, '[data-key="ls:16"]')).replace('\n', ' '), 'after saving: nothing waiting, the saved model is the one shown')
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
