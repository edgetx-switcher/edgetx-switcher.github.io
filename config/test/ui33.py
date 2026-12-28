# 0.12.0: the pass on safety, clarity and the Model page:
#  - one Read / Write button in the top bar (whole word, capital on a phone, framed red E in Write), the check button
#    with its panel, no header in the page any more; leaving Write with a form open is asked;
#  - live test: SF and the 8 trim buttons, held or locked by a padlock, several at once; a trim turns the pages;
#  - themes: chosen among those of the place, made from a photo, written with the set;
#  - writings: calibration / selected model of the destination kept, a file changed meanwhile never overwritten, a
#    writing cut in the middle found again and put right, older EdgeTX acknowledged, flight settings pointed out,
#    missing files listed, automatic copies put back, unsaved model changes kept if the app is closed.
import asyncio, base64, re, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.async_api import async_playwright
from paths import SHOTS, TINY, FIXT, ROOT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, place_with, panel, histories, msg

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l
rd = lambda n: open(FIXT / n, encoding='latin1', newline='').read()
MODEL, RADIO, TXT = rd('tinywhoop_20261213.yml'), rd('radio_20261213.yml'), open(TINY, encoding='utf-8').read()
THEME = '---\r\nsummary: \r\n   name: "Air75V2"\r\n   author: "me"\r\n   info: "x"\r\ncolors: \r\n   PRIMARY1: 0x000000\r\n   SECONDARY1: 0x7A1020\r\n'
MARK = 'SCRIPTS/SWPAGE/BACKUP/INTERRUPTED.json'
def card(model=MODEL, radio=RADIO, **more):
    f = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':model, 'SCRIPTS/SWPAGE/TinyWhoop.txt':TXT, 'THEMES/Air75V2/theme.yml':THEME}
    if radio: f['RADIO/radio.yml'] = radio
    f.update(more); return f
async def T(pg, tree, p): return await pg.evaluate('([t, p]) => __txt(__trees[t], p)', [tree, p])
async def ls(pg, tree, p): return await pg.evaluate('([t, p]) => __ls(__trees[t], p)', [tree, p])
async def modal(pg): return await pg.locator('#modal').inner_text()
async def pri(pg, w=600): await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(w)
async def settle(pg):
    await pg.wait_for_function("() => { const b = document.getElementById('busy'); return !b || !b.classList.contains('open'); }", timeout=20000); await pg.wait_for_timeout(250)
async def page(b, errs, lang='fr', **o):
    ctx = await b.new_context(**(o or dict(viewport={'width':1400, 'height':900})))
    for s_ in ('window.__etxTest = {};', NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG(lang)): await ctx.add_init_script(s_)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    return ctx, pg
async def edit_ls(pg, n, val):
    await pg.click('.mvtab[data-sec=ls]'); await pg.click('[data-edit="%d"]' % n); await pg.wait_for_timeout(150)
    await pg.fill('#mvB', str(val)); await pg.press('#mvB', 'Tab'); await pg.wait_for_timeout(120); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
async def save(pg, wait=True):
    await pg.click('#mvSaveSet'); await pg.wait_for_selector('#wsList, #wsStop', timeout=20000); await pg.wait_for_timeout(200)
async def copy_to(pg, files, name='DEST'):
    await pg.evaluate('([n, f]) => { window.__pick = __tree(n, f); }', [name, files])
    await pg.click('#bSave'); await pg.wait_for_timeout(250); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('#wsPickDir')
    await pg.wait_for_selector('#wsList, #wsStop', timeout=20000); await pg.wait_for_timeout(250)

async def main():
    url, srv = serve_dist(); errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        # ================= the header =================
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(400)
        await place_with(pg, 'SD', card())
        check(await pg.locator('#bHist').count() == 0 and await pg.locator('#bWrite, #bRead').count() == 0, 'buttons page: no History button, no Read / Write button')
        await pg.click('#bModel'); await pg.wait_for_timeout(400)
        check(await pg.locator('#modelview h1, #modelview .mvro, #modelview .mvsum, #modelview .mvseg').count() == 0, 'Model page: no title, no frame at the top any more')
        y = await pg.evaluate("document.querySelector('.mvgt').getBoundingClientRect().top - document.querySelector('.top').getBoundingClientRect().bottom")
        check(y < 24, 'the page starts right under the top bar (%d px)' % y)
        check((await pg.inner_text('#bWrite')).strip() == 'ÉCRITURE' and (await pg.inner_text('#bRead')).strip() == 'L' and await pg.evaluate("getComputedStyle(document.querySelector('#bRead .mf')).backgroundColor") == 'rgb(0, 255, 0)' and 'model1.yml' in await pg.evaluate("document.querySelector('#mvName').textContent"), 'Read: ÉCRITURE | L, the L in green; the model named in the top bar')
        await pg.click('#bRead'); await pg.wait_for_timeout(100); check(await pg.get_attribute('#bRead', 'aria-pressed') == 'true', 'a click on the mode already on changes nothing')
        x0 = (await pg.locator('#bCheck').bounding_box())['x']
        xo = (await pg.locator('#bOpen').bounding_box())['x']
        await pg.click('#bWrite'); await pg.wait_for_timeout(200)
        st = await pg.evaluate("() => { const e = document.querySelector('#bWrite .mf'), c = getComputedStyle(e); return [e.innerText, c.borderTopColor, c.animationName, e.offsetWidth > 0]; }")
        check(st == ['E', 'rgb(225, 20, 20)', 'modeblink', True] and (await pg.inner_text('#bRead')).strip() == 'LECTURE', 'Write: E | LECTURE, the E framed, red, blinking: %r' % st)
        check(abs((await pg.locator('#bCheck').bounding_box())['x'] - x0) < 1 and abs((await pg.locator('#bOpen').bounding_box())['x'] - xo) < 1, 'the other buttons do not move when the mode changes')
        await pg.click('.mvtab[data-sec=ls]'); await pg.click('[data-edit="16"]'); await pg.wait_for_timeout(150)
        await pg.click('#bRead'); await pg.wait_for_timeout(200)
        check('L16' in await pg.inner_text('#mvNag') and await pg.locator('#mvFormOk').count() == 1 and await pg.get_attribute('#bWrite', 'aria-pressed') == 'true', 'back to Read with a change being typed: refused, and said; still in Write')
        await pg.click('#mvNagCancel'); await pg.wait_for_timeout(150); await pg.click('#bRead'); await pg.wait_for_timeout(200)
        check(await pg.locator('[data-edit]').count() == 0 and await pg.locator('#mvNag').count() == 0, 'cancelled: Read, nothing can be changed')
        t = await pg.get_attribute('#bCheck', 'title')
        check('Prêt pour la radio' in t and 'TinyWhoop' in t and 'détail' in t, 'check button: the tip sums up')
        pn = await panel(pg)
        check(all(x in pn for x in ('mode 2', 'CH3', 'ARM', 'L9', 'CRSF / ELRS', 'réglé dans le récepteur', '13 / 64')), 'panel: sticks, throttle, arming, module, failsafe, room used')
        await pg.click('.mvtab[data-sec=sw]'); await pg.wait_for_timeout(150)
        check('T4 sur la radio' in await pg.inner_text('[data-key="trim:0"]') and 'T1 sur la radio' in await pg.inner_text('[data-key="trim:3"]'), 'trims named by their place on the radio: Rud = T4, Ail = T1 (mode 2)')
        await pg.click('#bCheck'); await pg.wait_for_timeout(150); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(100)
        check(not await pg.locator('#drawer.open').count() and await pg.is_visible('#modelview'), 'Escape closes the panel first, not the model')
        await ctx.close()
        # something wrong: the button says it
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card(MODEL.replace('swtch: "L9"', 'swtch: "L40"'))); await pg.click('#bModel'); await pg.wait_for_timeout(400)
        check('warn' in await pg.get_attribute('#bCheck', 'class') and (await pg.inner_text('#bCheck .cnt')) == '1' and 'L40' in await panel(pg), 'arming line driven by a logical switch that does not exist: orange, 1 point, named')
        await ctx.close()

        # ================= live test: locks and trims =================
        on = lambda s: re.sub(r'(trim: \r\n(?:.*\r\n)*?)', r'\1', s)
        TR = re.sub(r"mode: 31\r\n", "mode: 0\r\n", MODEL).replace("carryTrim: 1", "carryTrim: 0").replace("trimSource: 1", "trimSource: 0")
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card(TR)); await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('.mvtab[data-sec=test]'); await pg.wait_for_timeout(400)
        S = lambda: pg.evaluate("() => { const s = __etxTest.T.sim; return {sf:s.state().hw[s.model.swNames.indexOf('SF')], tr:[0, 1, 2, 3].map(i => [s.trimKey(i, false), s.trimKey(i, true)]), v:[0, 1, 2, 3].map(i => s.trimState(i)), out:s.state().out.slice(0, 4)}; }")
        sf = await pg.evaluate("__etxTest.T.sim.model.swNames.indexOf('SF')")
        check(await pg.locator('#mvTrimsLive .mvtr').count() == 4 and await pg.locator('[data-trk]').count() == 8 and await pg.locator('#mvTrimsLive .mvtr b').all_inner_texts() == ['T3 (Thr)', 'T2 (Ele)', 'T4 (Rud)', 'T1 (Ail)'], 'the 4 trims at their place on the radio, 2 momentary buttons each, named as on the radio (T1 = Ail in mode 2)')
        bb = await pg.locator('[data-swb="%d:2"]' % sf).bounding_box(); await pg.mouse.move(bb['x'] + 5, bb['y'] + 5); await pg.mouse.down(); await pg.wait_for_timeout(120)
        a = (await S())['sf']; await pg.mouse.up(); await pg.wait_for_timeout(120)
        check(a == 2 and (await S())['sf'] == 0, 'SF held: active; released: off')
        await pg.click('[data-lk="sw:%d"]' % sf); await pg.wait_for_timeout(120); await pg.click('[data-lk="tr:0:1"]'); await pg.wait_for_timeout(900); r1 = (await S())['v'][0]; await pg.click('[data-lk="tr:3:0"]'); await pg.wait_for_timeout(400)
        s1 = await S()   # two trims held: the radio repeats the last one only
        check(s1['sf'] == 2 and s1['tr'][0] == [False, True] and s1['tr'][3] == [True, False], 'SF, Rud + and Ail - locked together: all three stay pressed')
        check(r1['v'] > 4 and r1['mode'] == 'trim' and s1['out'][3] != 0, 'the trim held moves its value, repeated as on the radio, and the output: %r' % r1)
        await pg.click('[data-swb="%d:2"]' % sf); await pg.wait_for_timeout(100)
        check((await S())['sf'] == 2, 'a touch on a locked button does not release it')
        await pg.click('.mvtab[data-sec=ls]'); await pg.click('.mvtab[data-sec=test]'); await pg.wait_for_timeout(200)
        check((await S())['sf'] == 2 and 'on' in await pg.get_attribute('[data-lk="sw:%d"]' % sf, 'class'), 'another section and back: the locks are still there, and shown')
        await pg.click('#mvUnlockAll'); await pg.wait_for_timeout(150); s2 = await S()
        check(s2['sf'] == 0 and not any(x for r in s2['tr'] for x in r) and await pg.is_disabled('#mvUnlockAll'), 'Release all: everything released')
        pg0 = await pg.inner_text('#mvSwPage')
        await pg.click('[data-lk="tr:3:1"]'); await pg.wait_for_timeout(200); pg1 = await pg.inner_text('#mvSwPage'); await pg.wait_for_timeout(300)
        check(pg0.startswith('Page 5') and pg1.startswith('Page 1') and await pg.inner_text('#mvSwPage') == pg1, 'T1 + (PAGE_NEXT of the file) turns the page once, even held (the Ail - before had turned it back): %r %r' % (pg0, pg1))
        await pg.click('[data-lk="tr:3:0"]'); await pg.click('#mvRestart'); await pg.wait_for_timeout(250); s3 = await S()
        check(not any(x for r in s3['tr'] for x in r) and await pg.locator('.mvlk.on').count() == 0, 'Restart: every lock released')
        await ctx.close()

        # ================= themes =================
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card()); await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('#bWrite'); await pg.click('.mvtab[data-sec=radio]'); await pg.wait_for_timeout(200)
        check(await pg.inner_text('#mvThNow') == 'Air75V2', 'the theme of the radio is shown')
        await pg.click('[data-redit="2"]'); await pg.wait_for_selector('[data-th]')
        check([await x.get_attribute('data-th') for x in await pg.locator('[data-th]').all()] == ['EdgeTX Default', 'Air75V2'], 'the built-in theme and those of the working place are offered')
        await pg.click('#mvThNew'); await pg.wait_for_timeout(250)
        check(await pg.locator('#modal footer .pri').is_disabled(), 'no photo yet: nothing to make')
        await pg.set_input_files('#mvThFile', str(ROOT / 'tools' / 'fond_whoop.png')); await pg.wait_for_timeout(500)
        await pg.fill('#mvThName', 'Air75V2'); taken = await pg.inner_text('#mvThWhy'); await pg.fill('#mvThName', 'Été'); bad = await pg.inner_text('#mvThWhy')
        check('déjà pris' in taken and 'accent' in bad and await pg.locator('#modal footer .pri').is_disabled(), 'a name already taken or with accents is refused')
        await pg.fill('#mvThName', 'Mon Whoop'); await pri(pg, 700); await pg.click('#mvFormOk'); await pg.wait_for_timeout(300)
        check('Mon Whoop' == await pg.inner_text('#mvThNow') and await pg.evaluate('__writes.length') == 0, 'theme made and chosen; nothing written yet')
        await save(pg); await pri(pg); await settle(pg)
        r = await T(pg, 'SD', 'RADIO/radio.yml'); y = await T(pg, 'SD', 'THEMES/Mon_Whoop/theme.yml')
        size = await pg.evaluate("async () => { const b = await createImageBitmap(new Blob([__get(__trees.SD, 'THEMES/Mon_Whoop/background.png').data])); return [b.width, b.height]; }")
        check('selectedTheme: "Mon Whoop"\r\n' in r and 'name: "Mon Whoop"' in y and 'SECONDARY1: 0x7A1020' in y and size == [480, 320], 'saved: radio.yml names the theme, its folder holds the colours taken and a 480 × 320 background')
        check(await pg.evaluate("(r) => ETXYAML.declaredChecksum(r) === ETXYAML.checksum(r)", r) and len([l for l in r.split('\r\n') if l not in RADIO.split('\r\n')]) == 2, 'radio.yml: only the theme and the checksum changed, checksum right')
        check(await ls(pg, 'SD', 'SCRIPTS/SWPAGE/BACKUP') is not None and await T(pg, 'SD', MARK) is None, 'no trace of a writing under way once it is over')
        await ctx.close()

        # ================= writings =================
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card()); await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('#bWrite')
        # 1. another radio: its calibration and its selected model stay
        other = RADIO.replace('mid: 1067', 'mid: 1501').replace('currModelFilename: "model1.yml"', 'currModelFilename: "model7.yml"').replace('txVoltageCalibration: -20', 'txVoltageCalibration: 5').replace('speakerVolume: 20', 'speakerVolume: 4')
        await copy_to(pg, card(radio=other)); m = await modal(pg)
        check('Étalonnage des manches' in m and 'Volume général' in m and 'calib' not in m and 'model7' not in m, 'export: the calibration is said to be kept, only the real differences are asked')
        check('introuvable(s)' in m and '.wav' in await pg.inner_text('#wsMissing'), 'export: the files used and not found are listed')
        await pg.check('#wsRadReplace'); await pri(pg); await settle(pg); r = await T(pg, 'DEST', 'RADIO/radio.yml')
        check(all(x in r for x in ('mid: 1501', 'model7.yml', 'txVoltageCalibration: 5', 'speakerVolume: 20')) and await pg.evaluate("(r) => ETXYAML.declaredChecksum(r) === ETXYAML.checksum(r)", r), 'replaced: the settings of the editor, but the calibration, the battery and the selected model of that radio')
        check('mid: 1067' in await T(pg, 'SD', 'RADIO/radio.yml'), 'the working place keeps its own calibration')
        # only those differ: no question
        await copy_to(pg, card(radio=RADIO.replace('mid: 1067', 'mid: 1501')), 'D2')
        check(await pg.locator('#wsRadDiff').count() == 0, 'a radio that differs only by its calibration: no question'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        # 2. older EdgeTX
        await copy_to(pg, card(radio=RADIO.replace('semver: 2.12.5', 'semver: 2.11.3')), 'OLD')
        check('2.11.3' in await pg.inner_text('#wsOldEtx') and await pg.locator('#modal footer .pri').is_disabled(), 'older EdgeTX there: nothing can be written before the box is ticked')
        await pg.check('#wsOldEtxOk'); check(await pg.locator('#modal footer .pri').is_disabled() == (await pg.locator('#wsRadDiff').count() > 0), 'ticked: only a choice on the radio settings may remain'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        # 3. a flight setting changes: pointed out
        await edit_ls(pg, 16, -90); await save(pg)
        check(await pg.locator('[data-crit=arm]').count() == 1 and await pg.locator('[data-crit]').count() == 1, 'L16 drives the arming: "Arming" is pointed out, and nothing else')
        # 4. the file changed on the card while the list was shown
        w0 = await pg.evaluate('__writes.length'); await pg.evaluate("__set(__trees.SD, 'MODELS/model1.yml', __txt(__trees.SD, 'MODELS/model1.yml').replace('trimInc: 0', 'trimInc: 1'))")
        await msg(pg); await pri(pg); await settle(pg); t = await msg(pg)
        check('Rien n’a été écrit' in t and await pg.evaluate('__writes.length') == w0 and 'trimInc: 1' in await T(pg, 'SD', 'MODELS/model1.yml'), 'changed meanwhile by another tool: nothing written, its change is not lost')
        check('1 modification' in await pg.inner_text('#mvPending'), 'the change still waits in the editor')
        await pg.evaluate("__set(__trees.SD, 'MODELS/model1.yml', __txt(__trees.SD, 'MODELS/model1.yml').replace('trimInc: 1', 'trimInc: 0'))")
        # 5. one file refused, the card still there: everything put back
        before = await T(pg, 'SD', 'MODELS/model1.yml'); await pg.evaluate("window.__failOn = 'model1.yml'")
        await save(pg); await pri(pg); await settle(pg); t = await msg(pg)
        check('remis comme avant' in t and await T(pg, 'SD', 'MODELS/model1.yml') == before and await T(pg, 'SD', MARK) is None, 'a file that does not read back: everything put back, no mark left')
        # 6. the cable is pulled out in the middle
        await pg.evaluate("window.__dieAfter = __writes.length + 3"); await save(pg); await pri(pg); await settle(pg); t = await msg(pg)
        check('n’ont PAS pu' in t and 'Ne volez pas' in t and await T(pg, 'SD', MARK) is not None, 'cable pulled out: said plainly, with the files concerned; the mark stays on the card')
        half = {k: await T(pg, 'SD', k) for k in ('SCRIPTS/SWPAGE/swlib.lua', 'SCRIPTS/FUNCTIONS/swpage.lua')}
        await pg.evaluate("window.__dieAfter = null; window.__pick = __trees.SD")
        await pg.click('#bOpen'); await pg.wait_for_timeout(250); await pg.click('#oPlace'); await pg.wait_for_timeout(300)
        if 'sauvegard' in await modal(pg) and not await pg.locator('#wsPlaces').count(): await pri(pg, 300)
        await pg.click('#wsPickDir'); await pg.wait_for_selector('#intText', timeout=8000)
        check('ne s’est pas terminée' in await modal(pg), 'opened again: the unfinished writing is found')
        await pri(pg, 800); await settle(pg)
        check(await T(pg, 'SD', MARK) is None and await T(pg, 'SD', 'MODELS/model1.yml') == before and await T(pg, 'SD', 'SCRIPTS/FUNCTIONS/swpage.lua') is None, 'put back as before: the model as it was, the files added are gone')
        await ctx.close()

        # ================= histories, automatic copies, app closed =================
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card()); await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('#bWrite'); await edit_ls(pg, 16, -90)
        await save(pg); await pri(pg); await settle(pg)
        check('Thr,-90' in await T(pg, 'SD', 'MODELS/model1.yml'), 'L16 saved at -90')
        await histories(pg, 'hAuto'); check(await pg.locator('#rbList .omodel').count() == 1, 'Automatic copies: the one made before the writing')
        await pg.click('#rbList .omodel'); await pg.wait_for_selector('#rbAsk'); m = await modal(pg)
        check('/MODELS/model1.yml' in m and await pg.locator('[data-crit=arm]').count() == 1, 'its files are listed first, the flight settings pointed out')
        await pri(pg, 800); await settle(pg); await pg.wait_for_timeout(500)
        check('Thr,-95' in await T(pg, 'SD', 'MODELS/model1.yml') and 'Thr,-95' in await pg.evaluate('__etxTest.MV.getSet().text'), 'put back: on the card and in the editor')
        await histories(pg, 'hModel'); n = await pg.locator('[data-hld]').count(); check(n == 2, 'history of the model: 2 versions')
        await pg.click('[data-hld="0"]'); await pg.wait_for_timeout(300)
        if await pg.locator('#mvHistAsk').count(): await pri(pg, 300)
        check('Thr,-90' in await pg.evaluate('__etxTest.MV.getSet().text') and 'Thr,-95' in await T(pg, 'SD', 'MODELS/model1.yml') and await pg.evaluate("document.body.classList.contains('isdirty')"), 'taken back: in the editor only, to be saved')
        await pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); await pg.wait_for_timeout(900)
        await ctx.close()
        # model changes not saved, the app killed
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card()); await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('#bWrite'); await edit_ls(pg, 16, -88); await pg.wait_for_timeout(1000)
        pg2 = await ctx.new_page(); pg2.on('pageerror', lambda e: errs.append(str(e))); await pg2.goto(url); await pg2.wait_for_timeout(700)
        check('TinyWhoop.txt' in await pg2.inner_text('#welcome'), 'opened again: the work not saved is offered')
        await pg2.locator('#welcome .card', has_text='pas été').locator('button.pri').first.click() if await pg2.locator('#welcome .card', has_text='pas été').count() else await pg2.evaluate("[...document.querySelectorAll('#welcome .card')].filter(c => !c.classList.contains('resume'))[0].querySelector('button.pri').click()")
        await pg2.wait_for_timeout(700)
        check('Thr,-88' in await pg2.evaluate("(__etxTest.MV.getSet() || {}).text || ''") and await pg2.evaluate("document.body.classList.contains('isdirty')"), 'the change of the model is there too, still to be saved')
        await ctx.close()

        # ================= a module whose failsafe the radio sends =================
        fs = re.sub(r'type: TYPE_CROSSFIRE\r\n([\s\S]*?failsafeMode: NOT_SET\r\n)      mod: \r\n         crsf: \r\n(?:            .*\r\n)+', r'type: TYPE_FLYSKY_AFHDS2A\r\n\1', MODEL, count=1)
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card(fs)); await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('#bWrite'); await pg.click('.mvtab[data-sec=more]'); await pg.click('[data-sedit=mod0]'); await pg.wait_for_timeout(150)
        await pg.select_option('#sf_failsafeMode', 'CUSTOM'); await pg.wait_for_timeout(150)
        check(await pg.locator('[data-fsk]').count() == 16, 'FlySky module: failsafe offered, one line per channel')
        await pg.fill('[data-fsv="2"]', '-100'); await pg.locator('[data-fsv="2"]').dispatch_event('change'); await pg.wait_for_timeout(100); await pg.select_option('[data-fsk="4"]', 'hold'); await pg.wait_for_timeout(100); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        await save(pg); await pri(pg); await settle(pg); m = await T(pg, 'SD', 'MODELS/model1.yml')
        check('failsafeMode: CUSTOM' in m and re.search(r'failsafeChannels: \r\n   2:\r\n      val: -1024\r\n   4:\r\n      val: 2000\r\n', m) is not None, 'failsafe positions written (CH3 -100 %, CH5 hold)')
        await ctx.close()

        # ================= phone, both languages =================
        for lang, E, L in (('fr', 'E', 'L'), ('en', 'W', 'R')):
            ctx, pg = await page(b, errs, lang, viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2)
            await pg.goto(url); await pg.wait_for_timeout(400); await place_with(pg, 'SD', card()); await pg.tap('#bModel'); await pg.wait_for_timeout(400)
            two = lambda: pg.evaluate("[...document.querySelectorAll('#bMode button')].map(b => b.innerText.trim() + (b.getAttribute('aria-pressed') === 'true' ? '*' : '')).join(' ')")
            a = await two(); await pg.tap('#bWrite'); await pg.wait_for_timeout(150); c = await two()
            check((a, c) == ('%s %s*' % (E, L), '%s* %s' % (E, L)), 'phone %s: the two capitals only, %s then %s' % (lang, a, c))
            for s_ in ('radio', 'test', 'channels'):
                await pg.locator('.mvtab[data-sec=%s]' % s_).tap(); await pg.wait_for_timeout(250)
                r = await pg.evaluate("() => { const t = document.querySelector('.mvtab.on').getBoundingClientRect(); return [t.left >= -1 && t.right <= innerWidth + 1, document.documentElement.scrollWidth <= innerWidth, [...document.querySelectorAll('#modelview .mvcard, .mvtr, .mvlcol')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).length]; }")
                check(r == [True, True, 0], 'phone %s, %s: its tab in sight, nothing wider than the screen' % (lang, s_))
            await pg.evaluate("document.querySelector('#modelview').scrollTop = 1e6"); await pg.wait_for_timeout(200)
            check(await pg.is_visible('#bMode') and await pg.is_visible('#bCheck') and (await pg.locator('#bMode').bounding_box())['y'] >= 0, 'phone %s: at the bottom of the page, the mode and the check stay visible' % lang)
            await pg.tap('#bCheck'); await pg.wait_for_timeout(200)
            und = await pg.evaluate("document.body.innerText.match(/\\b(mv|ws|hs|rb|int|crit_?)[A-Z]\\w+/g)")
            check(not und and await pg.is_visible('#mvFlight'), 'phone %s: panel shown, no text missing' % lang)
            await ctx.close()
        check(not errs, 'no page error: %r' % errs[:3])
        await b.close()
    srv.shutdown()

asyncio.run(main())
