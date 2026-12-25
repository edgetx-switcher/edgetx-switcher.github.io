# 0.13.0: buttons linked to channels, ground check, trims never taken, more settings:
#  - trims: a model with its four trims active keeps them with the example, a new file, every profile; a trim named in
#    the file is announced in orange; a second page brings the arrows of the Footer menu;
#  - links: a profile linked in one go, each link shown at the button, changed, undone, written, read back;
#  - ground check: ticks kept, a changed function to check again, ranges for the flight controller, printing;
#  - switches at start-up, names, model picture, model duplicated for another craft;
#  - page miniatures: drawn again when what they show changes, never otherwise.
import asyncio, base64, re, subprocess, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.async_api import async_playwright
from paths import SHOTS, TINY, FIXT, ROOT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, place_with, panel, msg

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l
rd = lambda n: open(FIXT / n, encoding='latin1', newline='').read()
MODEL, RADIO, TXT = rd('tinywhoop_20261213.yml'), rd('radio_20261213.yml'), open(TINY, encoding='utf-8').read()
TRIMS = re.sub(r'(trim: \r\n(?:         \d:\r\n            value: -?\d+\r\n            mode: \d+\r\n)+)', lambda m: m.group(1).replace('mode: 31', 'mode: 0'), MODEL)
EXAMPLE = open(ROOT / 'reference/swpage/SCRIPTS/SWPAGE/LANG/FR/MODEL_EXAMPLE.txt', encoding='utf-8', newline='').read()
PHONE = dict(viewport={'width':412, 'height':915}, has_touch=True, is_mobile=True, device_scale_factor=2)
def card(model=MODEL, radio=RADIO, txt=TXT, **more):
    f = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':model, 'RADIO/radio.yml':radio}
    if txt is not None: f['SCRIPTS/SWPAGE/TinyWhoop.txt'] = txt
    f.update(more); return f
trims = lambda t: re.findall(r'value: (-?\d+)\r\n +mode: (\d+)', re.search(r'flightModeData:.*?(?=\r\n[a-z])', t, re.S).group(0)) if 'flightModeData' in t else []
async def T(pg, p, tree='SD'): return await pg.evaluate('([t, p]) => __txt(__trees[t], p)', [tree, p])
async def modal(pg): return await pg.locator('#modal').inner_text()
async def pri(pg, w=500): await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(w)
async def page(b, errs, lang='fr', **o):
    ctx = await b.new_context(**(o or dict(viewport={'width':1400, 'height':900})))
    for s_ in ('window.__etxTest = {};', NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG(lang)): await ctx.add_init_script(s_)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    return ctx, pg
async def start(pg, url): await pg.goto(url); await pg.wait_for_selector('#wPlace'); await pg.wait_for_timeout(500)
async def save_dlg(pg):
    await pg.evaluate("document.querySelector('#bSave').click()"); await pg.wait_for_selector('#xSave'); await pg.click('#xSave'); await pg.wait_for_selector('#wsList, #wsStop, #wsAllSame', timeout=20000); await pg.wait_for_timeout(250)
async def save(pg):
    await save_dlg(pg); t = await modal(pg); await pri(pg, 300); await pg.wait_for_function("() => { const b = document.getElementById('busy'); return !b || !b.classList.contains('open'); }", timeout=20000); await pg.wait_for_timeout(400); return t
async def key(pg, k, w=250): await pg.evaluate("k => document.dispatchEvent(new KeyboardEvent('keydown', {key:k, bubbles:true}))", k); await pg.wait_for_timeout(w)
async def sec(pg, s):
    if not await pg.evaluate("__etxTest.MV.on"): await pg.evaluate("document.querySelector('#bModel').click()"); await pg.wait_for_timeout(400)
    await pg.evaluate("s => document.querySelector('.mvtab[data-sec=' + s + ']').click()", s)
    if s in ('link', 'ground'): await pg.wait_for_function("() => /µs/.test(document.querySelector('#mvBody').innerText) && !/Calcul…|Computing…/.test(document.querySelector('#mvBody').innerText)", timeout=15000)
    await pg.wait_for_timeout(150)
async def edition(pg):
    if await pg.evaluate("__etxTest.S.mode !== 'edit'"): await key(pg, 'e')
async def buttons(pg):
    if await pg.evaluate("__etxTest.MV.on"): await pg.evaluate("document.querySelector('#bModel').click()"); await pg.wait_for_timeout(400)

async def main():
    url, srv = serve_dist(); errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        # ================= trims =================
        check(trims(TRIMS)[:4] and all(m == '0' for _, m in trims(TRIMS)[:4]), 'a model with its trims active')
        ctx, pg = await page(b, errs); await start(pg, url)
        await place_with(pg, 'SD', card(TRIMS, txt=EXAMPLE)); t = await save(pg)
        check('Trim' not in t and trims(await T(pg, 'MODELS/model1.yml')) == trims(TRIMS), 'example file (no page control): saving touches no trim')
        await ctx.close()
        ctx, pg = await page(b, errs); await start(pg, url)
        await place_with(pg, 'SD', card(TRIMS, txt='[GENERAL]\r\nPAGE_PREV = Ail-, L25\r\nPAGE_NEXT = Ail+, L26\r\n\r\n[PAGE]\r\nNAME = A\r\nSW1 = a, A, L30, RED\r\n\r\n[PAGE]\r\nNAME = B\r\nSW1 = b, B, L31, RED\r\n')); await save_dlg(pg)
        t = await modal(pg)
        check(await pg.locator('.trimwarn').count() == 1 and 'ailerons' in await pg.inner_text('.trimwarn') and await pg.locator('[data-crit=trims]').count() == 1, 'a trim named in the file: said in orange, and in the flight settings changed')
        await pri(pg, 1200); a, z = trims(TRIMS), trims(await T(pg, 'MODELS/model1.yml'))
        d = [i for i in range(len(a)) if a[i] != z[i]]; check(d == [3] and z[3][1] == '31', 'only that trim is switched off (list with a comma) %s' % d)
        await ctx.close()
        # ================= a second page: the arrows, no trim =================
        ctx, pg = await page(b, errs); await start(pg, url)
        await place_with(pg, 'SD', card(TRIMS, txt=None)); await pg.wait_for_timeout(500)
        gen = lambda: pg.evaluate("__etxTest.S.cfg.general.kv")
        check(await pg.evaluate("!!__etxTest.S.cfg") and 'PAGE_PREV' not in await gen(), 'a new file takes no trim to turn the pages')
        await pg.click('.addpage:not(.reuse)'); await pg.wait_for_timeout(300)
        f = await pg.evaluate("(() => { const f = __etxTest.S.cfg.footer; return f && [f.kv.SWITCH.v, f.btn[1].outs, f.btn[6].outs, f.groups.map(g => g.type)]; })()")
        check(f == ['SF_', ['PAGE_PREV'], ['PAGE_NEXT'], ['MOMENTARY', 'MOMENTARY']] and 'SF' in (await pg.inner_text('#toast')), 'second page: the Footer menu with its two arrows is added, and said (%s)' % f)
        check(await pg.evaluate("__etxTest.S.issues.filter(i => i.sev === 'error' || i.code === 'noNav').length") == 0, 'the file is valid')
        await pg.click('#bUndo'); await pg.wait_for_timeout(200); check(await pg.evaluate("__etxTest.S.cfg.pages.length + ':' + !!__etxTest.S.cfg.footer") == '1:false', 'undone together')
        await pg.click('.addpage:not(.reuse)'); await pg.wait_for_timeout(200); await save(pg)
        check(trims(await T(pg, 'MODELS/model1.yml')) == trims(TRIMS), 'saved: the four trims are as they were')
        await ctx.close()
        # ================= a profile, linked in one go (computer, French) =================
        BARE = subprocess.run(['node', '-e', "process.stdout.write(Buffer.from(require('./test/linkcases.js').BARE, 'latin1'))"], cwd=ROOT, capture_output=True, check=True).stdout.decode('latin1')
        ctx, pg = await page(b, errs); await start(pg, url)
        await place_with(pg, 'SD', card(BARE, txt=None)); await pg.wait_for_timeout(300)
        await pg.click('#bOpen'); await pg.click('#oNew'); await pg.wait_for_timeout(300); await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(300)
        await pg.locator('#modal footer button', has_text='profil').click(); await pg.wait_for_timeout(300); await pg.click('[data-pf=whoop]'); await pg.wait_for_timeout(400)
        await pg.select_option('#modal select[aria-label]', 'TinyWhoop'); await pri(pg, 1500); m = await modal(pg)
        check('GV3' in m and 'Relier automatiquement' in m, 'profile made for the model: the links are offered at once')
        await pri(pg); n = await pg.locator('#lkAutoList .mvpc').count(); chans = await pg.evaluate("[...document.querySelectorAll('#lkAutoList select')].map(s => s.value)")
        check(n == 6 and chans == ['5', '6', '7', '8', '9', '10'], 'six controls, CH6 to CH11 proposed: neither the sticks nor CH5 (%s)' % chans)
        await pg.locator('#lkAutoList select').nth(4).select_option('12'); await pg.locator('#lkAutoList select').nth(5).select_option(''); await pri(pg, 600)
        check(await pg.evaluate("__etxTest.MV.unlinked().length") == 1 and await pg.evaluate("__etxTest.MV.dirty"), 'linked, one moved to CH13 and one left out: waiting in the editor')
        lines = await pg.evaluate("__etxTest.MV.getSet().text.split(/\\r\\n(?= -)/).filter(x => /destCh: (5|8|12)\\b/.test(x)).map(x => x.replace(/\\s+/g, ' '))")
        check(any('srcRaw: "MAX"' in x and 'weight: "gv(2)"' in x and 'destCh: 5' in x for x in lines), 'a choice: MAX weighted by its global variable (%s)' % len(lines))
        # the row of the button
        await edition(pg); await pg.locator('.navitem.page').nth(0).click(); await key(pg, '2')
        r = await pg.inner_text('#lkRow'); check('CH6' in r and '1500' in r, 'the button HORIZON says CH6, 1500 µs: ' + r.replace('\n', ' '))
        await pg.locator('.navitem.page').nth(1).click(); await key(pg, '4'); r = await pg.inner_text('#lkRow'); check('CH9' in r and 'éteint 988' in r and 'allumé 2012' in r, 'BEEPER on CH9: ' + r.replace('\n', ' '))
        await key(pg, '6'); check('N’agit sur rien' in await pg.inner_text('#lkRow') and await pg.locator('#lkRow.none').count() == 1, 'AIRMODE, left out: acts on nothing, said in orange')
        await pg.click('#bCheck'); await pg.wait_for_timeout(200); check('1 commande' in await pg.inner_text('#lkTodo'), 'the check button says so too'); await pg.keyboard.press('Escape'); await pg.evaluate("document.querySelector('#drawer').classList.remove('open')")
        await pg.click('#lkRowBtn'); await pg.wait_for_timeout(300)
        opts = await pg.evaluate("[...document.querySelectorAll('#lkChan option')].map(o => o.textContent + (o.disabled ? ' X' : ''))")
        check('voie de l’armement' in opts[0] or opts[0].endswith('X'), 'CH5: ' + opts[0]); check(opts[1].endswith('X') and 'CH10' in opts[5] and 'libre' in opts[5], 'used channels cannot be chosen: ' + opts[1])
        await pg.fill('[data-lkv^="AIRMODE"] >> nth=-1', '60'); await pg.press('[data-lkv^="AIRMODE"] >> nth=-1', 'Tab'); await pg.fill('#lkName', 'Air'); await pri(pg, 500)
        r = await pg.inner_text('#lkRow'); check('CH10' in r and '1807' in r, 'linked from the button, 60 % when on: ' + r.replace('\n', ' '))
        check(await pg.evaluate("__etxTest.MV.unlinked().length") == 0, 'every control acts on something')
        # written, and read back
        t = await save(pg); check('CH6' in t or 'Voies' in t or 'Parties qui changent' in t, 'saved with the set')
        y = await T(pg, 'MODELS/model1.yml'); check(len(re.findall(r'destCh: 9\r', y)) == 1 and 'weight: 80' in y and 'offset: -20' in y and 'name: "Air"' in y, 'one line for on / off values: weight 80, offset -20')
        check(re.search(r'destCh: 4\r', y) and trims(y) == trims(MODEL), 'arming and trims untouched')
        # ================= the Model page =================
        await sec(pg, 'link'); t = await pg.inner_text('#mvBody')
        check('ANGLE' in t and 'AUX2' in t and '900 – 1250' in t and '1250 – 1750' in t and '1750 – 2100' in t, 'Buttons and channels: ranges for the flight controller')
        check(await pg.locator('[data-lkedit]').count() == 0, 'Read: nothing to change there')
        await pg.click('#bWrite'); await pg.wait_for_timeout(300); check(await pg.locator('[data-lkedit]').count() == 6, 'Edit: each link can be changed')
        await pg.locator('[data-unit="p0:4-5-6"] [data-lkedit]').click(); await pg.wait_for_timeout(200); await pg.locator('#modal footer button', has_text='Délier').click(); await pg.wait_for_timeout(500)
        check(await pg.evaluate("__etxTest.MV.unlinked().length") == 1 and not re.search(r'destCh: 6\r', await pg.evaluate("__etxTest.MV.getSet().text")), 'unlinked: its line is gone')
        check(await pg.locator('#lkAuto').count() == 1, 'and it can be linked again in one press'); await pg.click('#lkAuto'); await pg.wait_for_timeout(200); await pri(pg, 500)
        check(await pg.evaluate("__etxTest.MV.unlinked().length") == 0 and not await pg.evaluate("__etxTest.MV.dirty"), 'linked again on the same channel: exactly as saved, nothing waiting')
        # ================= ground check =================
        await sec(pg, 'ground'); t = await pg.inner_text('#mvBody')
        check('SE ↓ + SF ↓' in t and 'Reste armé quand SF est relâché' in t and 'Désarmer : SE ↑' in t and 'la radio n’arme pas' in t, 'arming described: how, what disarms, throttle up refused')
        check('BEEPER' in t and 'CH9 BEEPER : éteint 988 · allumé 2012 µs' in t and 'Radio éteinte' in t, 'each control with its values, the loss of signal')
        n = await pg.locator('.grc').count(); check('0 / %d' % n in await pg.inner_text('#grProg'), '%d lines, none ticked' % n)
        for k in ('props', 'arm', 'u:p1:4', 'u:p0:1-2-3'): await pg.locator('[data-gr="%s"]' % k).check()
        check('4 / %d' % n in await pg.inner_text('#grProg'), 'ticked: 4')
        await sec(pg, 'link'); await sec(pg, 'ground'); check('4 / %d' % n in await pg.inner_text('#grProg'), 'kept')
        await sec(pg, 'link'); await pg.locator('[data-unit="p1:4"] [data-lkedit]').click(); await pg.wait_for_timeout(200); await pg.fill('[data-lkv^="BEEPER"] >> nth=-1', '40'); await pg.press('[data-lkv^="BEEPER"] >> nth=-1', 'Tab'); await pri(pg)
        await sec(pg, 'ground'); check('3 / %d' % n in await pg.inner_text('#grProg') and '1 à revérifier' in await pg.inner_text('#grOldN') and await pg.locator('.gri.old [data-gr="u:p1:4"]').count() == 1, 'the value of BEEPER changed: this line alone to check again')
        check(await pg.locator('#grUnsaved').count() == 1, 'not saved yet: said')
        await pg.evaluate("window.print = () => { window.__printed = document.body.classList.contains('groundp'); }"); await pg.click('#grPrint'); check(await pg.evaluate("__printed"), 'printed as a sheet')
        await pg.emulate_media(media='print'); check(not await pg.is_visible('.mvnav') and not await pg.is_visible('.top') and await pg.is_visible('[data-gr=arm]'), 'the sheet alone is printed'); await pg.emulate_media(media='screen'); await pg.evaluate("window.dispatchEvent(new Event('afterprint'))")
        check(not await pg.evaluate("document.body.classList.contains('groundp')"), 'back to the screen')
        if SHOTS: await pg.screenshot(path=str(SHOTS / 'v34_ground.png'))
        pa = await panel(pg); check('Contrôle au sol' in pa and '3 / %d' % n in await pg.inner_text('#mvGround'), 'the check panel gives the progress')
        await ctx.close()
        # ================= switches, names, picture, another craft (phone, English) =================
        ctx, pg = await page(b, errs, 'en', **PHONE); await start(pg, url)
        PNG = base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==')
        await place_with(pg, 'SD', card(**{'MODELS/model2.yml':MODEL.replace('name: "TinyWhoop"', 'name: "Other"')}), wait=900)
        if await pg.locator('#wsPick button').count(): await pg.locator('#wsPick button', has_text='TinyWhoop').first.click(); await pg.wait_for_timeout(700)
        await sec(pg, 'sw'); check(await pg.locator('[data-sww]').count() == 0 and await pg.locator('[data-hwname]').count() == 0, 'Read: nothing to change')
        await pg.click('#bWrite'); await pg.wait_for_timeout(300)
        k = await pg.evaluate("[...document.querySelectorAll('[data-sww]')].map(x => x.dataset.sww + x.options.length)"); check(k == ['SA4', 'SB4', 'SC4', 'SD4', 'SE3'], 'start-up position of each switch but the momentary one; the middle for the 3-position ones only (%s)' % k)
        await pg.select_option('[data-sww=SA]', 'mid'); await pg.wait_for_timeout(150); await pg.select_option('[data-sww=SE]', 'none'); await pg.wait_for_timeout(150)
        await pg.fill('[data-hwname=SA]', 'MOD'); await pg.press('[data-hwname=SA]', 'Tab'); await pg.wait_for_timeout(200); await pg.fill('[data-hwname=P1]', 'V1'); await pg.press('[data-hwname=P1]', 'Tab'); await pg.wait_for_timeout(200)
        await pg.fill('[data-hwname=SB]', 'é'); await pg.press('[data-hwname=SB]', 'Tab'); await pg.wait_for_timeout(200); check('3 characters' in await pg.inner_text('#toast') and await pg.input_value('[data-hwname=SB]') == '', 'a name the radio cannot show is refused')
        await sec(pg, 'more'); check('Air75_V2.png' in await pg.inner_text('#mvPicNow'), 'the picture of the model named')
        await pg.click('#mvPicNew'); await pg.wait_for_timeout(300); await pg.set_input_files('#mvThFile', files=[{'name':'Mon Drone été 2026.png', 'mimeType':'image/png', 'buffer':PNG}]); await pg.wait_for_timeout(400)
        check(await pg.input_value('#mvPicName') == 'Mon Drone', 'its name from the photo, short enough: ' + await pg.input_value('#mvPicName')); await pg.fill('#mvPicName', 'Whoop_1'); await pri(pg, 400)
        check('Whoop_1.png' in await pg.inner_text('#mvPicNow'), 'a picture made from a photo')
        await pg.click('#bCheck'); await pg.wait_for_timeout(200); await pg.evaluate("document.querySelector('#drawer').classList.remove('open')")
        await pg.click('#mvSeeAll'); await pg.wait_for_selector('#mvChanges'); t = await modal(pg); check('SA' in t and 'MOD' in t and 'Whoop_1.png' in t and 'Air75_V2.png' in t, 'before / after of each'); await pri(pg, 300)
        t = await save(pg); y, r = await T(pg, 'MODELS/model1.yml'), await T(pg, 'RADIO/radio.yml')
        check('SA:\r\n      pos: mid' in y and 'SE:\r\n      pos' not in re.search(r'switchWarning:.*?(?=\r\n[a-z])', y, re.S).group(0) and 'bitmap: "Whoop_1.png"' in y, 'model written: start-up positions, picture')
        check(re.search(r'SA:\r\n +name: "MOD"', r) and re.search(r'P1:\r\n +type: with_detent\r\n +inv: 0\r\n +name: "V1"', r), 'radio.yml written: names')
        sz = await pg.evaluate("(async () => { const w = async (d, n) => { for await (const [k, x] of d.entries()) if (k.toLowerCase() === n) return x; }; const f = await (await w(await w(__trees.SD, 'images'), 'whoop_1.png')).getFile(); const b = await createImageBitmap(f); return b.width + 'x' + b.height; })()"); check(sz == '192x114', 'the picture is on the card, 192 x 114')
        check('Start-up warnings' in t or 'start-up' in t.lower(), 'the start-up warnings are among the flight settings to check')
        # another craft
        await pg.evaluate("document.querySelector('#bSave').click()"); await pg.wait_for_selector('#xDup'); await pg.click('#xDup'); await pg.wait_for_selector('#dupName'); await pg.wait_for_timeout(200)
        b0 = lambda: pg.evaluate("document.querySelector('#modal footer .btn.pri').disabled")
        check(await b0(), 'a name is needed'); await pg.fill('#dupName', 'Other'); check(await b0() and 'already' in await pg.inner_text('#dupWhy'), 'a name already used is refused'); await pg.fill('#dupName', 'Whoop 2'); check(not await b0() and 'model3.yml' in await modal(pg), 'free name, next file number'); await pri(pg, 1500)
        check('Whoop 2' in await modal(pg), 'open it now?'); await pri(pg, 1500)
        y3 = await T(pg, 'MODELS/model3.yml'); check(y3 == y.replace('name: "TinyWhoop"', 'name: "Whoop 2"', 1) and await T(pg, 'SCRIPTS/SWPAGE/Whoop_2.txt') == await T(pg, 'SCRIPTS/SWPAGE/TinyWhoop.txt') and await T(pg, 'MODELS/model1.yml') == y, 'the copy: same model under another name, its buttons file, the first one untouched')
        check(await pg.evaluate("__etxTest.S.file") == 'Whoop_2.txt' and await pg.evaluate("__etxTest.MV.getSet().path") == '/MODELS/model3.yml', 'and opened')
        # links on a phone
        await buttons(pg); await edition(pg); await key(pg, '5'); r = await pg.inner_text('#lkRow'); check('CH9' in r and '1500' in r, 'the row of the button on a phone: ' + r.replace('\n', ' '))
        x = await pg.evaluate("(() => { const a = document.querySelector('#lkRow').getBoundingClientRect(); return a.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; })()"); check(x, 'nothing beyond the edge')
        for q in ('link', 'ground'):
            await sec(pg, q); check(await pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), q + ': fits the width of a phone')
            if SHOTS: await pg.screenshot(path=str(SHOTS / ('v34_tel_%s.png' % q)))
        await ctx.close()
        # ================= a plane: CH5 is not an arming channel =================
        PLANE = MODEL.replace('type: TYPE_CROSSFIRE', 'type: TYPE_MULTIMODULE', 1); PLANE = re.sub(r'(destCh: 4\r\n(?:   .*\r\n)*?   name: )"[^"]*"', r'\1"Volets"', PLANE); PLANE = re.sub(r'(limitData: \r\n(?:.*\r\n)*?   4:\r\n(?:      .*\r\n)*?      name: )"[^"]*"', r'\1""', PLANE)
        ctx, pg = await page(b, errs); await start(pg, url); await place_with(pg, 'SD', card(PLANE, txt=re.sub(r'(?m)^LOCK_\w+ *=.*\r?\n', '', TXT))); await sec(pg, 'ground'); t = await pg.inner_text('#mvBody')
        check('Armer' not in t and 'Armement' not in t and 'CH5' in t, 'a model without arming: CH5 is a channel like the others')
        await ctx.close()
        # ================= page miniatures =================
        ctx, pg = await page(b, errs); await start(pg, url); await place_with(pg, 'SD', card()); await pg.wait_for_timeout(500)
        TH = "[...document.querySelectorAll('#navlist canvas.thumb')].map(c => c.toDataURL())"
        async def fresh(what):
            a = await pg.evaluate(TH); await pg.set_viewport_size({'width':1180, 'height':900}); await pg.wait_for_timeout(350); await pg.evaluate("dispatchEvent(new Event('resize'))"); await pg.evaluate("document.querySelector('#bUndo') && __etxTest.S && 0"); await pg.set_viewport_size({'width':1400, 'height':900}); await pg.wait_for_timeout(350)
            await pg.evaluate("__etxTest.redraw()"); await pg.wait_for_timeout(150); z = await pg.evaluate(TH); check(a == z and len(a) > 1, 'miniatures up to date after ' + what)
        await fresh('opening'); K = "document.querySelectorAll('#strip .key')"
        await pg.evaluate(K + "[1].click()"); await pg.wait_for_timeout(200); await fresh('a press'); await key(pg, 'ArrowRight'); await fresh('another page')
        await edition(pg); await key(pg, '2'); await pg.evaluate("(() => { const i = document.querySelector('#insp input.in'); i.value = 'ZOO'; i.dispatchEvent(new Event('input', {bubbles:true})); })()"); await pg.wait_for_timeout(300); await fresh('a letter typed')
        a = await pg.evaluate(TH); await pg.click('#bUndo'); await pg.wait_for_timeout(200); await fresh('an undo'); check(a != await pg.evaluate(TH), 'the text went back in the miniature')
        n0 = await pg.evaluate("__etxTest.drawn"); await key(pg, '3'); await key(pg, '4'); check(await pg.evaluate("__etxTest.drawn") == n0, 'choosing buttons draws no miniature again')
        await ctx.close()
        await b.close()
    srv.shutdown(); check(not errs, 'no page error ' + '; '.join(errs)); print('0.13.0: links, ground check, trims and settings all good')
asyncio.run(main())
