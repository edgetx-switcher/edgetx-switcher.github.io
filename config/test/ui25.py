# 0.9.0: the EdgeTX model view (read only), on a computer and a phone, in French and English:
#  - opened from the welcome screen and from the top bar; the button configuration is hidden, then comes back as it was;
#  - 0.10.0: the model of the set of the working place (with its RADIO/radio.yml); a lone .yml or a bad file imported;
#  - status: format checked (910 settings of the TinyWhoop, EdgeTX 2.12.5, TX15), file rewritten identical;
#  - channels with their chains (CH5 ARM <- L9 <- L8 <- L16), a reference opens its item, every section shows;
#  - the editing shortcuts do nothing in this view, Escape leaves it; nothing is ever written (no write, no download);
#  - unreadable file and unknown EdgeTX version: said plainly; no page error; no horizontal overflow on a phone.
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import SHOTS, TINY, FIXT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, place_with, panel

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

NO_PICK = 'delete window.showSaveFilePicker; delete window.showOpenFilePicker; delete window.showDirectoryPicker;'
MODEL, RADIO = str(FIXT / 'tinywhoop_20261213.yml'), str(FIXT / 'radio_20261213.yml')
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l
NO_WRITE = "window.__dl = 0; const _c = URL.createObjectURL; URL.createObjectURL = (b) => { window.__dl++; return _c(b); };"

TINYTXT = open(TINY, encoding='utf-8').read()
def card(with_txt=True):
    f = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':open(MODEL, encoding='latin1', newline='').read(), 'MODELS/labels.yml':'Labels:\n', 'RADIO/radio.yml':open(RADIO, encoding='latin1', newline='').read()}
    if with_txt: f['SCRIPTS/SWPAGE/TinyWhoop.txt'] = TINYTXT
    return f

async def import_file(pg, path):
    """a lone file imported from the menu Open · Import (Import a complete backup… also takes a .yml)"""
    await pg.click('#bOpen'); await pg.wait_for_timeout(250)
    async with pg.expect_file_chooser() as fc: await pg.click('#iArch')
    await (await fc.value).set_files(path); await pg.wait_for_timeout(1200)
    if await pg.locator('#wsPick').count(): await pg.click('#wsPick .omodel >> nth=0'); await pg.wait_for_timeout(1200)
    if await pg.locator('#wsImpList').count(): await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(600)
    # 0.11.0: an import is written at once; a model that does not pass the checks is never written (said in a window)
    for _ in range(3):
        if await pg.locator('#modal.open').count(): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)

async def text(pg, sel):
    return await pg.locator(sel).inner_text()

async def sections(pg, errs):
    for sec in ['channels', 'ls', 'inputs', 'gv', 'fm', 'sf', 'sw', 'out', 'more', 'all', 'check']:
        await pg.click('.mvtab[data-sec=%s]' % sec); await pg.wait_for_timeout(80)
        n = await pg.evaluate("document.querySelector('#mvBody').innerText.length")
        body = await pg.evaluate("document.querySelector('#mvBody').innerText")
        check(n > 40 and not errs and not any(w in body for w in ('NaN', 'undefined', '[object')), 'section %s shown (%d characters), no NaN / undefined, no page error' % (sec, n))

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        # ---------- computer, French ----------
        ctx = await b.new_context(viewport={'width':1400, 'height':900})
        for s_ in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('fr'), NO_WRITE): await ctx.add_init_script(s_)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(400)
        await pg.click('#wMore'); await pg.click('#wNew'); await pg.wait_for_timeout(300); await pg.click('#modal footer .pri'); await pg.wait_for_timeout(500); await pg.click('#bModel'); await pg.wait_for_timeout(200)
        check(await pg.is_visible('#modelview') and not await pg.is_visible('#welcome') and not await pg.is_visible('#app'), 'a buttons file alone > Modèle: the model view replaces the page')
        check('Aucun modèle ouvert' in await text(pg, '#modelview') and 'lieu de travail' in await text(pg, '#mvEmpty') and await pg.locator('#mvOpenMenu').count() == 1, 'empty state explained, with the way to open a working place')
        check(await pg.get_attribute('#bModel', 'aria-label') == 'Boutons' and await pg.locator('#mvBack').count() == 0, 'top bar: the button now says where it goes, Boutons (no second back button in the page)')
        await pg.click('#mvOpenMenu'); await pg.wait_for_timeout(250)
        check(await pg.locator('#wsOpenMenu').count() == 1, 'the empty state opens the menu Open · Import')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        await pg.click('#bClose'); await pg.wait_for_timeout(200); await pg.click('#modal footer .pri'); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card())
        pages = await pg.locator('#navlist .pagegrid > *').count()
        await pg.click('#bModel'); await pg.wait_for_timeout(400)
        st = await panel(pg)
        check('Lecture : rien ne peut être changé' in st and await pg.get_attribute('#bRead', 'aria-pressed') == 'true' and 'Tout est en ordre' in st and 'ok' in await pg.get_attribute('#bCheck', 'class'), 'read only said; green check: everything in order')
        check('910' in st and 'tx15' in st and '2.12.5' in st, 'status: format checked, 910 settings, EdgeTX 2.12.5, TX15')
        check('avec RADIO/radio.yml' in st and 'lieu de travail : SD' in st, 'the model of the set, with the radio.yml of the working place')
        check(await pg.get_attribute('.mvtab.on', 'data-sec') == 'test', 'the Model page opens on TEST, as the Buttons page')
        await pg.click('.mvtab[data-sec=channels]'); await pg.wait_for_timeout(150)
        ch5 = await text(pg, '[data-key="ch:4"]')
        check('ARM' in ch5 and 'L9' in ch5 and 'L8' in ch5 and 'L16' in ch5 and 'Thr' in ch5 and 'SE' in ch5, 'CH5 ARM: chain L9 <- L8 <- L16, down to the switches')
        ch3 = await text(pg, '[data-key="ch:2"]')
        check('GV1 GzR' in ch3 and 'GV2 GzD' in ch3 and 'FM0 = 80' in ch3, 'CH3: weight GV1 GzR = 80, offset GV2 GzD')
        await pg.locator('[data-key="ch:4"] .mvref.link', has_text='L9').first.click(); await pg.wait_for_timeout(250)
        check(await pg.get_attribute('.mvtab.on', 'data-sec') == 'ls' and await pg.locator('[data-key="ls:9"].focus').count() == 1, 'clicking L9 opens it among the logical switches')
        l9 = await text(pg, '[data-key="ls:9"]')
        check('Sticky' in l9 and 'L8' in l9 and 'SE↑' in l9 and 'CH5' in l9, 'L9: Sticky, on by L8, off by SE↑, used by CH5')
        check(await pg.locator('.mvbody .mvcard').count() == 13, '13 logical switches (L7…L21, L60)')
        check('script Lua' in await text(pg, '[data-key="ls:10"]'), 'L10 without trigger: only a Lua script can switch it')
        await pg.click('.mvtab[data-sec=sf]'); await pg.wait_for_timeout(100)
        sf = await text(pg, '#mvBody')
        check('SF7' in sf and 'swpage' in sf and 'SF2' in sf and 'No touch' in sf and 'L60' in sf, 'special functions SF2…SF7 (swpage, No touch if L60)')
        await pg.click('.mvtab[data-sec=fm]'); await pg.wait_for_timeout(100)
        fm = await text(pg, '#mvBody')
        check('Trims' in fm and await pg.locator('.mvtrim').count() == 4 and fm.count('désactivé') >= 4, 'flight modes and trims: FM0 shows its 4 trims (off)')
        await pg.click('.mvtab[data-sec=sw]'); await pg.wait_for_timeout(100)
        check(await pg.locator('#mvBody .mvcard[data-key^="sw:"]').count() == 12 and await pg.locator('#mvBody .mvcard[data-key^="pot:"]').count() == 2 and await pg.locator('#mvBody .mvcard[data-key^="trim:"]').count() == 4 and 'NaN' not in await text(pg, '#mvBody'), 'switches: SA…SF and SW1…SW6, nothing else; then (0.9.9) the pots S1 / S2 and the 4 trims')
        await pg.click('.mvtab[data-sec=check]'); await pg.wait_for_timeout(100)
        ck = await text(pg, '#mvBody')
        check('identique à l’octet près' in ck and 'somme de contrôle correcte' in ck and 'L8 utilise L16' in ck, 'check: rewritten identical, radio.yml checksum, remark L8 -> L16')
        await pg.click('.mvtab[data-sec=all]'); await pg.wait_for_timeout(100)
        await pg.fill('.mvfilter', 'logicalSw'); await pg.wait_for_timeout(100)
        raw = await text(pg, '.mvraw')
        check('logicalSw' in raw and 'FUNC_STICKY' in raw and 'mixData' not in raw, 'whole file: filter keeps only what matches')
        await sections(pg, errs)
        await pg.screenshot(path=str(SHOTS / 'ui25_pc_check.png'))
        await pg.click('.mvtab[data-sec=channels]')
        check(not await pg.is_visible('#app') and await pg.is_visible('#bUndo') and await pg.is_visible('#bRedo') and await pg.is_visible('#bCheck') and await pg.is_visible('#bSave') and await pg.is_visible('#bOpen'), 'the model view hides the button configuration; Open, Undo, Redo, Save and the check stay')
        await pg.click('#bSave'); await pg.wait_for_timeout(250)
        check(await pg.locator('#wsSaveMenu').count() == 1 and 'SD' in await text(pg, '#wsPlaceNow'), 'Save · Export of the top bar: the same menu as on the buttons page, for the whole set')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
        # shortcuts do nothing, Escape leaves
        await pg.keyboard.press('t'); await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(100)
        check(await pg.is_visible('#modelview'), 'nothing to undo: Ctrl+Z does nothing; the keys of the buttons page are ignored')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        check(not await pg.is_visible('#modelview') and await pg.is_visible('#app') and await pg.get_attribute('#bModel', 'aria-label') == 'Modèle' and await pg.locator('#navlist .pagegrid > *').count() == pages, 'Escape: back to the buttons as they were (%d pages), the button says Modèle again' % pages)
        # language change keeps the view
        await pg.click('#bModel'); await pg.wait_for_timeout(150)
        await pg.click('#bTool'); await pg.select_option('#uiLang', 'en'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        check(await pg.is_visible('#modelview') and 'WRITE' in await text(pg, '#bWrite') and 'Channels' in await text(pg, '.mvnav'), 'language changed in the view: stays, in English, model kept')
        await pg.click('#bTool'); await pg.select_option('#uiLang', 'fr'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        # files imported alone: unreadable, older EdgeTX
        bad = str(SHOTS / 'ui25_bad.yml'); open(bad, 'w').write('semver: 2.12.5\n:::\nnot yaml\n')
        await import_file(pg, bad)
        check('n’est pas un modèle EdgeTX lisible' in await text(pg, '#modelview'), 'unreadable file: said, with its line')
        old = str(SHOTS / 'ui25_old.yml'); open(old, 'wb').write(open(MODEL, 'rb').read().replace(b'semver: 2.12.5', b'semver: 2.9.4'))
        await import_file(pg, old)
        check('non couverte (2.9.4)' in await panel(pg) and await pg.locator('.mvcard').count() > 5, 'EdgeTX 2.9: read without format check, content still shown')
        check(await pg.evaluate('window.__dl') == 0 and await pg.evaluate('window.__writes.length') == 0 and not errs, 'nothing downloaded, nothing written, no page error')
        await ctx.close()

        # ---------- a model of the working place without buttons file: opens with a new one ----------
        ctx = await b.new_context(viewport={'width':1280, 'height':860})
        for s_ in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('fr')): await ctx.add_init_script(s_)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(300)
        await place_with(pg, 'SD', card(False))
        await pg.click('#bModel'); await pg.wait_for_timeout(500)
        sm = await panel(pg)
        check('TinyWhoop' in sm and 'avec RADIO/radio.yml' in sm and '910' in sm, 'the only model opens by itself, with RADIO/radio.yml, and a new buttons file for it')
        check(await pg.evaluate('window.__writes.length') == 0 and not errs, 'nothing written on the card, no page error')
        await ctx.close()

        # ---------- phone, English ----------
        ctx = await b.new_context(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True, device_scale_factor=2.6)
        for s_ in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('en')): await ctx.add_init_script(s_)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(400)
        await place_with(pg, 'SD', card())
        await pg.click('#bModel'); await pg.wait_for_timeout(400)
        check('910' in await panel(pg), 'phone: model read, format checked')
        for sec in ['channels', 'ls', 'gv', 'sf', 'out', 'check']:
            await pg.locator('.mvtab[data-sec=%s]' % sec).scroll_into_view_if_needed(); await pg.locator('.mvtab[data-sec=%s]' % sec).tap(); await pg.wait_for_timeout(120)
            sw, iw = await pg.evaluate('[document.documentElement.scrollWidth, innerWidth]')
            ov = await pg.evaluate("[...document.querySelectorAll('#modelview .mvcard')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).length")
            check(sw <= iw and ov == 0 and await pg.get_attribute('.mvtab.on', 'data-sec') == sec, 'phone %s: tab touched, no card wider than the screen' % sec)
        await pg.screenshot(path=str(SHOTS / 'ui25_phone.png'))
        await pg.locator('#bModel').tap(); await pg.wait_for_timeout(200)
        check(await pg.is_visible('#app') and not errs, 'phone: Buttons brings the buttons page back, no page error')
        await ctx.close()
        await b.close()
    srv.shutdown()

asyncio.run(main())
print('model view OK')
