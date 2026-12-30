# 0.10.0: one working place, one whole set. The user's real files (14/12): his Companion structure (.etx backup: radio.yml,
# model1.yml with the throttle on GV1/GV2), the model then on his radio (three throttle lines on L1..L3), his buttons file.
#  - Open: the working place is chosen (structure), its set is read at once: buttons, model, radio settings;
#  - the two menus of the top bar are the same on the buttons page and on the model page; the model page has no
#    loading / saving block of its own any more;
#  - Export a copy to the radio: EdgeTX Switcher updated (0.7.0 → current), buttons file, model, radio.yml and the
#    files used (model picture, scripts, sounds) all written; replaced files zipped first; the working place untouched;
#    a second copy finds everything the same (nothing half copied);
#  - Import from the radio: the set of the radio replaces that of the editor (shown first) and is written at once into
#    the working place (0.11.0): nothing is left to save; both places then hold the same set;
#  - complete backup (.tar.gz): the whole set in the layout of the SD card; imported into an empty place then saved;
#  - Companion .etx imported: model and radio settings taken, the buttons file kept;
#  - a radio of another type: its radio.yml is not replaced;
#  - a change made in the model page is saved with the set (button of the waiting bar, Ctrl+S);
#  - the editor version is checked before writing: a newer one is installed first and the work comes back as it was;
#  - live test: the Switcher panel shows no "null" / "[object …]" after a press, a page turn or the Footer;
#  - English labels; phone: the menus fit the screen; no page error anywhere.
import asyncio, io, gzip, tarfile, zipfile, json, base64, re
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import FIXT, ROOT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO, msg, panel

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

U = FIXT / 'user_20261215'
rd = lambda p: open(p, encoding='utf-8', newline='').read()
C_MODEL, C_RADIO, R_MODEL, TXT = rd(U / 'companion_model1.yml'), rd(U / 'companion_radio.yml'), rd(U / 'radio_model1.yml'), rd(U / 'TinyWhoop.txt')
ETX = str(U / 'companion_20261214.etx')
PKGV = re.search(r'"version":"([^"]+)"', open(ROOT / 'src' / 'pkg.js', encoding='utf-8').read()).group(1)
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l
B64 = lambda s: {'b64': base64.b64encode(s).decode()}
OLD_SW = 'local M = {}\nM.VERSION = "0.7.0"\nreturn M\n'

def struct_files():
    return {'edgetx.sdcard.version': '2.12\n', 'RADIO/radio.yml': C_RADIO, 'MODELS/model1.yml': C_MODEL, 'SCRIPTS/SWPAGE/TinyWhoop.txt': TXT,
            'IMAGES/Air75_V2.png': B64(b'\x89PNG struct picture'), 'SCRIPTS/FUNCTIONS/annonc.lua': '-- annonc\n',
            'SOUNDS/fr/pcent_1.wav': B64(b'RIFF pcent1'), 'SOUNDS/fr/fm-1.wav': B64(b'RIFF fm1'), 'WIDGETS/AudioSC/main.lua': '-- audio widget\n',
            'LOGS/x.csv': 'log\n'}
def radio_files():
    return {'edgetx.sdcard.version': '2.12\n', 'RADIO/radio.yml': C_RADIO.replace('vBatWarn: 70', 'vBatWarn: 66'), 'MODELS/model1.yml': R_MODEL,
            'SCRIPTS/SWPAGE/TinyWhoop.txt': TXT.replace('ANNOUNCE_DELAY = 0.6', 'ANNOUNCE_DELAY = 0.9'), 'SCRIPTS/SWPAGE/swlib.lua': OLD_SW,
            'WIDGETS/SwPage/main.lua': '-- old widget\n', 'SCRIPTS/FUNCTIONS/annonc.lua': '-- annonc\n', 'SOUNDS/fr/pcent_1.wav': B64(b'RIFF pcent1')}

async def T(pg, name, p): return await pg.evaluate('([n, p]) => __txt(__trees[n], p)', [name, p])
def patient(pg):   # a wait ends when no reading or writing is under way any more, however slow the computer
    calm = pg.wait_for_timeout
    async def wait(ms): await calm(ms); await pg.wait_for_function("() => { const b = document.getElementById('busy'); return !b || !b.classList.contains('open'); }", timeout=20000)
    pg.wait_for_timeout = wait
async def same(pg, a, b, p):   # the two places hold the same file; a write still under way on a busy computer gets a few seconds
    for _ in range(40):
        x = await T(pg, a, p)
        if x is not None and x == await T(pg, b, p): return True
        await pg.wait_for_timeout(200)
    return False
async def LS(pg, name, p): return await pg.evaluate('([n, p]) => __ls(__trees[n], p)', [name, p])
async def mk(pg, name, files): await pg.evaluate('([n, f]) => { __tree(n, f); }', [name, files])
async def pick(pg, name): await pg.evaluate('(n) => { window.__pick = __trees[n]; }', name)
async def dlg(pg):
    try: await pg.wait_for_selector('#modal.open .dlg', timeout=6000); await pg.wait_for_function('() => !document.getElementById("busy") || !document.getElementById("busy").classList.contains("open")', timeout=6000)
    except Exception: return ''
    return await pg.locator('#modal .dlg').inner_text()
async def btn(pg, label):
    await pg.locator('#modal footer button', has_text=label).click(); await pg.wait_for_timeout(500)
async def no_error(pg, errs, where):
    check(not errs, 'no page error (%s)%s' % (where, (' : ' + errs[0]) if errs else ''))

async def open_place(pg, name, first=False):
    await pick(pg, name)
    if first: await pg.click('#wPlace'); await pg.wait_for_timeout(1500); return
    await pg.click('#bOpen'); await pg.wait_for_timeout(200); await pg.click('#oPlace'); await pg.wait_for_timeout(300)
    await pg.click('#wsPickDir'); await pg.wait_for_timeout(1200)

async def copy_to(pg, name, recent=False):
    await pick(pg, name)
    await pg.click('#bSave'); await pg.wait_for_timeout(200); await pg.click('#xCopy'); await pg.wait_for_timeout(300)
    if recent: await pg.locator('#wsPlaces .xdest', has_text=name).click()
    else: await pg.click('#wsPickDir')
    await pg.wait_for_timeout(1500)

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(viewport={'width':1400, 'height':950}, accept_downloads=True)
        for s in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('fr')): await ctx.add_init_script(s)
        pg = await ctx.new_page(); errs = []
        patient(pg)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(500)
        await mk(pg, 'STRUCT', struct_files()); await mk(pg, 'TX15', radio_files())

        # ---------- open the working place: everything read together ----------
        await open_place(pg, 'STRUCT', first=True)
        check(await pg.locator('#fname').input_value() == 'TinyWhoop.txt' and not await pg.locator('#dirty').is_visible(), 'Open: the structure becomes the working place, its only set opens at once (TinyWhoop.txt), nothing to save')
        await pg.click('#bOpen'); await pg.wait_for_timeout(250)
        pl = await pg.locator('#wsPlaceNow').inner_text()
        check('STRUCT' in pl and 'MODELS/model1.yml' in pl and 'tout est sauvegardé' in pl, 'the menu shows the working place, the buttons file and its model, and that everything is saved')
        menu_buttons = await pg.locator('#wsOpenMenu .xopt b').all_inner_texts()
        await btn(pg, 'Annuler')
        await pg.click('#bModel'); await pg.wait_for_timeout(500)
        check(await pg.locator('#mvSrcBox, #mvSrc, #mvSave, #mvExport, #mvOpen').count() == 0, 'model page: no loading / saving block of its own any more')
        where = await panel(pg)
        check('model1.yml' in where and 'lieu de travail : STRUCT' in where and 'TinyWhoop' in where, 'model page: the model of the set (TinyWhoop, model1.yml) and the working place are shown')
        await pg.click('#bOpen'); await pg.wait_for_timeout(250)
        check(await pg.locator('#wsOpenMenu .xopt b').all_inner_texts() == menu_buttons, 'the menu Open · Import of the model page is the very same as on the buttons page')
        await btn(pg, 'Annuler')
        await pg.click('#bSave'); await pg.wait_for_timeout(250)
        check(await pg.locator('#wsSaveMenu #xSave').count() == 1 and await pg.locator('#wsSaveMenu #xCopy').count() == 1 and await pg.locator('#wsSaveMenu #xArch').count() == 1, 'the menu Save · Export of the model page: Save, Export a copy, Complete backup')
        await btn(pg, 'Annuler')
        # CH3 of the Companion model: one line, weight GV1, offset GV2
        await pg.click('.mvtab[data-sec=channels]'); await pg.wait_for_timeout(200)
        ch3 = await pg.locator('[data-key="ch:2"]').inner_text()
        check('GV1' in ch3 or 'GzR' in ch3, 'the model read is the one of the structure: CH3 weight from GV1 (no L1..L3 lines)')
        # live test: the Switcher panel after a press, a page turn, the Footer
        await pg.click('.mvtab[data-sec=test]'); await pg.wait_for_timeout(400)
        await pg.click('#mvSwNext'); await pg.wait_for_timeout(200)
        await pg.locator('[data-swk="5"]').click(); await pg.wait_for_timeout(300)
        sw = await pg.locator('#mvSwitcher').inner_text()
        check('null' not in sw and '[object' not in sw and 'FASTM_ON' in sw and 'Page 2' in sw, 'live test, page 2 after a press: no "null", no "[object HTMLDivElement]", the keys are shown')
        check(await pg.locator('#mvSwitcher [data-swk^=f]').count() >= 3, 'the keys of the Footer menu are real keys after a repaint')
        await pg.click('#bModel'); await pg.wait_for_timeout(300)

        # ---------- export a copy to the radio: the whole set, the working place untouched ----------
        before = {k: await T(pg, 'STRUCT', k) for k in ['MODELS/model1.yml', 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'RADIO/radio.yml']}
        await copy_to(pg, 'TX15')
        d = await dlg(pg)
        check('Exporter une copie dans « TX15 »' in d and 'Le lieu de travail reste STRUCT' in d, 'Export a copy: the destination and the working place that stays are said')
        rows = {k: await pg.locator('#wsList [data-ws=%s]' % k).inner_text() for k in ['pkg', 'txt', 'model', 'radio', 'used']}
        check('0.7.0 → ' + PKGV in rows['pkg'], 'EdgeTX Switcher of the radio (0.7.0) updated to ' + PKGV)
        check('remplacé' in rows['txt'] and 'remplacé' in rows['model'] and 'remplacé' in rows['radio'], 'buttons file, model and radio settings of the radio replaced')
        check('Parties qui changent' in rows['model'] and ('Mixages' in rows['model'] or 'Inters logiques' in rows['model']), 'the parts of the model that change are named')
        print('   used:', rows['used'].replace('\n', ' | '))
        check('Air75_V2.png' in rows['used'] and '3 nouveau' in rows['used'] and 'fm-1.wav' in rows['used'] and 'AudioSC' in rows['used'], 'the files used that the radio lacks are written: the model picture (not lost any more), a sound, the Lua widget of the top bar')
        check('Éditeur v' in d and 'non vérifiée' in d, 'the version of the editor is said (copy outside the official site: not checked)')
        rl = await pg.locator('#wsRadList').inner_text() if await pg.locator('#wsRadList').count() else ''
        check('Alerte de batterie : 66 → 70' in rl, 'the radio settings of the radio differ from the editor: listed one by one, in words (battery alert 66 on the radio → 70)')
        check(await pg.locator('#modal footer .btn.pri').is_disabled(), 'nothing preselected for the radio settings: the writing waits for the choice')
        await pg.click('#wsRadReplace')
        check(not await pg.locator('#modal footer .btn.pri').is_disabled(), 'replace chosen: the writing can go on')
        await btn(pg, 'Écrire dans « TX15 »')
        for k in ['MODELS/model1.yml', 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'RADIO/radio.yml']:
            check(await same(pg, 'TX15', 'STRUCT', k), 'the radio now holds the same %s as the working place' % k)
        check('name: "mid"' not in await T(pg, 'TX15', 'MODELS/model1.yml'), 'the old throttle lines (mid / low on L2 / L1) are gone from the radio')
        check(re.search(r'M\.VERSION\s*=\s*"%s"' % re.escape(PKGV), await T(pg, 'TX15', 'SCRIPTS/SWPAGE/swlib.lua')) and '-- old widget' not in await T(pg, 'TX15', 'WIDGETS/SwPage/main.lua'), 'EdgeTX Switcher scripts and widget of the radio updated')
        check(await T(pg, 'TX15', 'IMAGES/Air75_V2.png') is not None and await T(pg, 'TX15', 'WIDGETS/AudioSC/main.lua') == '-- audio widget\n', 'files used copied: the model picture and the Lua widget of the top bar')
        check(await T(pg, 'TX15', 'LOGS/x.csv') is None, 'nothing else of the structure is copied (logs)')
        bk = await LS(pg, 'TX15', 'SCRIPTS/SWPAGE/BACKUP')
        check(bk and len(bk) == 1 and bk[0].startswith('TinyWhoop_') and bk[0].endswith('.zip'), 'the replaced files of the radio were first zipped in /SCRIPTS/SWPAGE/BACKUP')
        zb = base64.b64decode(await pg.evaluate('(n) => __b64(__trees.TX15, "SCRIPTS/SWPAGE/BACKUP/" + n)', bk[0]))
        with zipfile.ZipFile(io.BytesIO(zb)) as z:
            check(z.read('MODELS/model1.yml').decode() == R_MODEL, 'the zip holds the model the radio had before (three throttle lines)')
        check(all([await T(pg, 'STRUCT', k) == v for k, v in before.items()]), 'the working place is untouched by the copy')
        await copy_to(pg, 'TX15', recent=True)
        check('Tout est déjà identique dans TX15' in await dlg(pg), 'a second copy (recent place): everything already the same, nothing half copied')
        await btn(pg, 'OK')

        # ---------- import from the radio, then save into the working place ----------
        await pg.evaluate('() => { const r = __trees.TX15; __set(r, "RADIO/radio.yml", __txt(r, "RADIO/radio.yml").replace("vBatWarn: 70", "vBatWarn: 64")); __set(r, "SCRIPTS/SWPAGE/TinyWhoop.txt", __txt(r, "SCRIPTS/SWPAGE/TinyWhoop.txt").replace("ANNOUNCE_DELAY = 0.6", "ANNOUNCE_DELAY = 0.8")); __get(r, "IMAGES/Air75_V2.png").data = new TextEncoder().encode("PNG changed on the radio"); }')
        await pick(pg, 'TX15')
        await pg.click('#bOpen'); await pg.wait_for_timeout(200); await pg.click('#iFrom'); await pg.wait_for_timeout(300)
        await pg.locator('#wsPlaces .xdest', has_text='TX15').click(); await pg.wait_for_timeout(1200)
        d = await dlg(pg)
        rows = {k: await pg.locator('#wsImpList [data-ws=%s]' % k).inner_text() for k in ['txt', 'model', 'radio', 'used']}
        check('Importer depuis « TX15 »' in d and 'remplacé' in rows['txt'] and 'remplacé' in rows['radio'] and 'identique' in rows['model'], 'Import from the radio: what changes is shown first (buttons and radio settings changed, model the same)')
        check('Air75_V2.png' in rows['used'] and 'écrit tout de suite dans STRUCT' in d, 'the picture changed on the radio is taken too; the import is said to be written at once into the working place')
        check('Alerte de batterie : 70 → 64' in await pg.locator('#wsImpRad').inner_text(), 'the radio settings that change are listed in words before importing (70 → 64)')
        check(await pg.locator('#modal footer .btn.pri').inner_text() == 'Importer et écrire dans STRUCT', 'the button says what it does: import and write into the working place')
        await btn(pg, 'Importer et écrire')
        await pg.wait_for_timeout(800)
        for k in ['MODELS/model1.yml', 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'RADIO/radio.yml', 'IMAGES/Air75_V2.png']:
            check(await same(pg, 'STRUCT', 'TX15', k), 'imported: the working place holds the set of the radio at once (%s)' % k)
        check(not await pg.locator('#dirty').is_visible(), 'after importing: nothing left to save (no orange dot)')
        bk2 = await LS(pg, 'STRUCT', 'SCRIPTS/SWPAGE/BACKUP')
        check(bk2 and len(bk2) == 1, 'what the import replaced in the working place was zipped first')
        await copy_to(pg, 'TX15', recent=True)
        check('Tout est déjà identique dans TX15' in await dlg(pg), 'radio and working place hold the same set')
        await btn(pg, 'OK')

        # ---------- a change made in the model page, saved with the set ----------
        await pg.click('#bModel'); await pg.wait_for_timeout(400)
        await pg.click('#bWrite'); await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(200)
        await pg.click('[data-edit="16"]'); await pg.wait_for_timeout(200)
        await pg.fill('#mvB', '-90'); await pg.press('#mvB', 'Tab'); await pg.wait_for_timeout(150)
        await pg.click('#mvFormOk'); await pg.wait_for_timeout(300)
        check('pas encore sauvegardée' in await pg.locator('#mvPending').inner_text() and await pg.locator('#dirty').count() == 1, 'model page: the change waits, said "not saved yet"')
        await pg.click('#mvSeeAll'); await pg.wait_for_timeout(250)
        check('L16' in await dlg(pg) and 'Sauvegarder' in await dlg(pg), 'See the changes: L16 before / after, and how to save')
        await btn(pg, 'OK')
        await pg.click('#mvSaveSet'); await pg.wait_for_timeout(1500)
        check('Thr,-90' in await pg.locator('#wsList [data-ws=model]').inner_text() or 'remplacé' in await pg.locator('#wsList [data-ws=model]').inner_text(), 'Save from the waiting bar: the model is written with the set')
        await btn(pg, 'Écrire dans « STRUCT »')
        check('Thr,-90' in await T(pg, 'STRUCT', 'MODELS/model1.yml') and await pg.locator('#mvPending').count() == 0, 'the change is in the model of the working place; nothing waits any more')
        await pg.click('#bModel'); await pg.wait_for_timeout(300)

        # ---------- complete backup, imported into an empty place, saved there ----------
        await pg.click('#bSave'); await pg.wait_for_timeout(200); await pg.click('#xArch'); await pg.wait_for_timeout(800)
        check('rangé comme sur la carte SD' in await dlg(pg) and await pg.locator('#wsArchAll').count() == 1, 'complete backup: the content is listed; the whole card is offered as an option')
        await btn(pg, 'Créer le fichier'); await pg.wait_for_timeout(1500)
        dl = await pg.evaluate('() => { const d = window.__lastDownload; if (!d) return null; let s = ""; for (let i = 0; i < d.bytes.length; i += 8192) s += String.fromCharCode.apply(null, d.bytes.subarray(i, i + 8192)); return {name:d.name, b64:btoa(s)}; }')
        check(dl and re.match(r'TinyWhoop_sauvegarde_\d{8}-\d{4}\.tar\.gz$', dl['name']), 'backup file named after the model and the date: ' + (dl or {}).get('name', '?'))
        tb = gzip.decompress(base64.b64decode(dl['b64']))
        with tarfile.open(fileobj=io.BytesIO(tb)) as tf:
            names = set(tf.getnames())
            check({'SCRIPTS/SWPAGE/TinyWhoop.txt', 'MODELS/model1.yml', 'RADIO/radio.yml', 'SCRIPTS/SWPAGE/swlib.lua', 'WIDGETS/SwPage/main.lua', 'IMAGES/Air75_V2.png'} <= names, 'the backup holds the whole set in the layout of the card (tar.gz readable by standard tools)')
            check(tf.extractfile('MODELS/model1.yml').read().decode() == await T(pg, 'STRUCT', 'MODELS/model1.yml'), 'the model in the backup is the one saved')
            check(not any(n.startswith('LOGS/') for n in names), 'no logs in a backup of the set')
        tmp = ROOT / 'shots' / dl['name']; tmp.write_bytes(base64.b64decode(dl['b64']))
        await mk(pg, 'EMPTY', {'edgetx.sdcard.version': '2.12\n', 'MODELS': None, 'RADIO': None, 'SCRIPTS': None})
        await open_place(pg, 'EMPTY')
        check('ne contient ni modèle' in await dlg(pg), 'an empty card as working place: said plainly')
        await btn(pg, 'OK')
        await pg.click('#bOpen'); await pg.wait_for_timeout(200)
        async with pg.expect_file_chooser() as fc: await pg.click('#iArch')
        await (await fc.value).set_files(str(tmp)); await pg.wait_for_timeout(1500)
        d = await dlg(pg)
        check('Importer depuis « TinyWhoop_sauvegarde' in d and 'écrit tout de suite dans EMPTY' in d, 'the backup imported: written at once into the working place (the empty card)')
        await btn(pg, 'Importer et écrire'); await pg.wait_for_timeout(800)
        check(not await pg.locator('#dirty').is_visible(), 'backup imported into the empty card: nothing left to save')
        for k in ['MODELS/model1.yml', 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'RADIO/radio.yml', 'IMAGES/Air75_V2.png', 'SCRIPTS/SWPAGE/swlib.lua']:
            check(await same(pg, 'EMPTY', 'STRUCT', k), 'backup → empty card: %s identical to the structure' % k)

        # ---------- Companion .etx: model and radio settings, the buttons file kept ----------
        await open_place(pg, 'STRUCT')
        await pg.click('#bOpen'); await pg.wait_for_timeout(200)
        async with pg.expect_file_chooser() as fc: await pg.click('#iArch')
        await (await fc.value).set_files(ETX); await pg.wait_for_timeout(1500)
        rows = {k: await pg.locator('#wsImpList [data-ws=%s]' % k).inner_text() for k in ['txt', 'model', 'radio']}
        check('gardé' in rows['txt'] and 'remplacé' in rows['model'] and 'remplacé' in rows['radio'], 'Companion .etx: model and radio settings taken, the buttons file kept (not in a Companion backup)')
        await btn(pg, 'Importer et écrire'); await pg.wait_for_timeout(800)
        await pg.click('#bModel'); await pg.wait_for_timeout(300); await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(200)
        check('-95' in await pg.locator('[data-key="ls:16"]').inner_text(), 'the model of the .etx is the one shown (L16 at -95 again)')
        await pg.click('#bModel'); await pg.wait_for_timeout(300)
        check('-95' in await T(pg, 'STRUCT', 'MODELS/model1.yml') and await T(pg, 'STRUCT', 'SCRIPTS/SWPAGE/TinyWhoop.txt') is not None and not await pg.locator('#dirty').is_visible(), 'Companion .etx: written at once into the working place (model with L16 at -95), the buttons file kept, nothing left to save')
        await pg.evaluate('() => { const r = __trees.STRUCT; __set(r, "RADIO/radio.yml", __txt(r, "RADIO/radio.yml").replace(/vBatWarn: \\d+/, "vBatWarn: 61")); }')
        await pg.click('#bOpen'); await pg.wait_for_timeout(200); await pg.click('#iHere'); await pg.wait_for_timeout(1200)
        check(await dlg(pg) == '' and not await pg.locator('#dirty').is_visible(), 'Read the working place again with nothing unsaved: no question asked')

        # ---------- a radio of another type: its settings are not replaced ----------
        await mk(pg, 'T16', {'edgetx.sdcard.version': '2.12\n', 'RADIO/radio.yml': C_RADIO.replace('board: tx15', 'board: tx16s'), 'MODELS': None})
        await copy_to(pg, 'T16')
        check('radio tx15' in await pg.locator('#wsList [data-ws=radio]').inner_text() and 'tx16s' in await pg.locator('#wsList [data-ws=radio]').inner_text(), 'another radio type: its radio.yml is not written, said why')
        await btn(pg, 'Écrire dans « T16 »')
        check('board: tx16s' in await T(pg, 'T16', 'RADIO/radio.yml') and await T(pg, 'T16', 'MODELS/model1.yml') is not None, 'the radio.yml of the other radio is kept; the model is written')

        # ---------- copy to the working place itself: Save is offered ----------
        await copy_to(pg, 'STRUCT')
        check('utilisez « Sauvegarder »' in await dlg(pg), 'Export a copy to the working place itself: "use Save" is said')
        await btn(pg, 'Annuler')
        await no_error(pg, errs, 'computer, French')

        # ---------- the editor version: a newer one is installed first, the work comes back ----------
        await pg.evaluate("() => localStorage.setItem('etxm.updTest', 'true')")
        newer = {'v': '0.0.1'}
        await pg.route('**/version.json*', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps({'editor': newer['v']})))
        await pg.keyboard.press('Control+s'); await pg.wait_for_timeout(1200)
        d = await dlg(pg)
        check('dernière version' in d and 'Sauvegarder dans « STRUCT »' in d, 'the editor is the latest (checked on the Internet): the saving goes on, "latest version" said')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        newer['v'] = '99.0.0'
        await pg.click('#bOpen'); await pg.wait_for_timeout(200)
        async with pg.expect_file_chooser() as fc: await pg.click('#iArch')
        await (await fc.value).set_files(ETX); await pg.wait_for_timeout(1500); await btn(pg, 'Importer et écrire'); await pg.wait_for_timeout(1200)
        check('99.0.0' in await dlg(pg) and 'gardé' in await dlg(pg), 'a newer editor (99.0.0): asked to update before the import is written, the work kept')
        await btn(pg, 'Mettre à jour'); await pg.wait_for_timeout(2500)
        check('travail est revenu' in await pg.locator('#toast').inner_text() and await pg.locator('#dirty').is_visible(), 'after the update (page reloaded): the work is back, still not saved')
        await pg.click('#bModel'); await pg.wait_for_timeout(400); await pg.click('.mvtab[data-sec=ls]'); await pg.wait_for_timeout(200)
        check('-95' in await pg.locator('[data-key="ls:16"]').inner_text(), 'the imported model came back with the work (L16 at -95)')
        await pg.click('#bModel'); await pg.wait_for_timeout(300)
        await no_error(pg, errs, 'update and work kept')
        await ctx.close()

        # ---------- English, phone: the menus fit ----------
        ctx = await b.new_context(viewport={'width':390, 'height':844}, is_mobile=True, has_touch=True)
        for s in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('en')): await ctx.add_init_script(s)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(500)
        await mk(pg, 'STRUCT', struct_files())
        await open_place(pg, 'STRUCT', first=True)
        await pg.click('#bOpen'); await pg.wait_for_timeout(250)
        t = await dlg(pg)
        check('Open a working place' in t and 'Import from' in t and 'Import a complete backup' in t and 'Working place:' in t, 'English: the Open · Import menu')
        ov = await pg.evaluate('() => { const d = document.querySelector("#modal .dlg"); return d.scrollWidth - d.clientWidth; }')
        check(ov <= 1, 'phone: the Open · Import menu fits the width of the screen')
        await btn(pg, 'Cancel')
        await pg.click('#bSave'); await pg.wait_for_timeout(250)
        t = await dlg(pg)
        ov = await pg.evaluate('() => { const d = document.querySelector("#modal .dlg"); return d.scrollWidth - d.clientWidth; }')
        check('Complete backup' in t and 'Export a copy' in t and ov <= 1, 'English: the Save · Export menu, fits the phone screen')
        await btn(pg, 'Cancel')
        await no_error(pg, errs, 'phone, English')
        await b.close()
    srv.shutdown()

asyncio.run(main())
