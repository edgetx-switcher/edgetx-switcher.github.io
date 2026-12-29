# Announcements: state of the sound file, conversion to what the radio reads, adding a sound from the computer,
# copy of the announcements with "Save a copy as".
import asyncio, base64, io, math, re, struct, wave
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, TINY, FIXT, SHOTS, launch_args, NO_TOUR
from fakefs import FAKE_TREES, BUSY_AUTO, msg

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

def wav(rate, ch, bits=16, secs=0.4, fmt=1):
    """a short tone"""
    n = int(rate * secs); bps = bits // 8
    data = bytearray()
    for i in range(n):
        x = math.sin(2 * math.pi * 440 * i / rate) * 0.5
        for _ in range(ch):
            data += struct.pack('<f', x) if fmt == 3 else struct.pack('<h', int(x * 32767))
    hdr = struct.pack('<4sI4s4sIHHIIHH4sI', b'RIFF', 36 + len(data), b'WAVE', b'fmt ', 16, fmt, ch, rate, rate * ch * bps, ch * bps, bits, b'data', len(data))
    return hdr + bytes(data)

def info(b):
    fmt, ch, rate = struct.unpack('<HHI', b[20:28]); bits = struct.unpack('<H', b[34:36])[0]
    return fmt, ch, rate, bits

async def main():
    tiny = open(TINY, encoding='utf-8').read()
    b64 = lambda b: {'b64': base64.b64encode(b).decode()}
    sd = {'/edgetx.sdcard.version': '2.12', '/MODELS/model1.yml': open(FIXT / 'model1.yml', encoding='utf-8').read(), '/RADIO/radio.yml': 'stickMode: 1\n',
          '/SCRIPTS/SWPAGE/TinyWhoop.txt': tiny, '/SCRIPTS/SWPAGE/Other.txt': tiny, '/SOUNDS/fr/pcent_1.wav': b64(wav(16000, 1)), '/SOUNDS/fr/led_on.wav': b64(wav(44100, 2))}
    radio = {'/edgetx.sdcard.version': '2.12', '/MODELS/model1.yml': open(FIXT / 'model1.yml', encoding='utf-8').read(), '/RADIO/radio.yml': 'stickMode: 1\n', '/SOUNDS/fr/pcent_1.wav': b64(wav(16000, 1))}
    newsnd = '/tmp/Mon Son é.wav'; open(newsnd, 'wb').write(wav(44100, 2, 32, fmt=3))
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 1000})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(BUSY_AUTO)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        await pg.evaluate('([a, r]) => { window.__sd = __tree("SD", a); window.__radio = __tree("TX15", r); __pick = __sd; }', [sd, radio])
        modal = lambda: pg.locator('#modal').inner_text()
        # structure folder, then the model file from it
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
        await pg.click('#modal >> text=Choisir le lieu de travail…'); await pg.wait_for_timeout(400)
        await pg.click('#wsPickDir'); await pg.wait_for_selector('#wsPick'); await pg.wait_for_timeout(300)
        await pg.click('#modal .omodel >> nth=0'); await pg.wait_for_timeout(900)
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)

        # ---- 1. state of the sound under the field ----
        await pg.click('.key >> nth=0'); await pg.wait_for_timeout(600)
        st = await pg.locator('#insp .help.ok').first.inner_text()
        check('✓ WAV mono, PCM 16 bits, 16 kHz' in st, 'sound read by the radio: shown as such [%s]' % st)
        await pg.click('.navitem.page >> nth=1'); await pg.wait_for_timeout(300)
        await pg.click('.key >> nth=0'); await pg.wait_for_timeout(600)
        st = await pg.locator('#insp .help.warn').first.inner_text()
        check('format non lu par la radio : WAV stéréo, PCM 16 bits, 44,1 kHz' in st, 'stereo 44.1 kHz: not read by the radio, said')
        await pg.screenshot(path=f'{SHOTS}/90_sound_state.png')

        # ---- 2. convert it where it is ----
        await pg.click('#insp >> text=Convertir…'); await pg.wait_for_timeout(800)
        m = await modal()
        check('Convertir l’annonce' in m and 'converti en WAV mono 16 bits, 32 kHz' in m, 'conversion offered')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(800)
        out = base64.b64decode(await pg.evaluate('__b64(__sd, "/SOUNDS/fr/led_on.wav")'))
        check(info(out) == (1, 1, 32000, 16), 'converted: WAV mono PCM 16 bits 32 kHz %r' % (info(out),))
        check(abs(len(out) - 44 - 32000 * 2 * 0.4) < 200, 'converted: same length (0.4 s)')
        await pg.wait_for_timeout(300)
        check('✓ WAV mono' in await pg.locator('#insp .help.ok').first.inner_text(), 'state updated after the conversion')

        # ---- 3. a new sound from the computer: converted, name cleaned, copied ----
        async with pg.expect_file_chooser() as fc:
            await pg.click('#sndPick')
        await (await fc.value).set_files(newsnd); await pg.wait_for_timeout(900)
        m = await modal()
        check('Ajouter une annonce' in m and 'Mon Son é.wav' in m and 'virgule flottante' in m and 'sera converti' in m, 'new sound: format described, conversion said')
        check(await pg.locator('#modal input.in').input_value() == 'Mon_Son_e', 'new sound: name cleaned (no space, no accent)')
        check('/SOUNDS/fr/Mon_Son_e.wav (24 caractères, 42 au plus)' in m, 'new sound: path and length shown')
        await pg.screenshot(path=f'{SHOTS}/91_sound_add.png')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(800)
        out = base64.b64decode(await pg.evaluate('__b64(__sd, "/SOUNDS/fr/Mon_Son_e.wav")'))
        check(info(out) == (1, 1, 32000, 16), 'new sound written in the structure, as the radio reads it')
        check(await pg.locator('#insp input.mono').first.input_value() == 'Mon_Son_e', 'button announcement set to the new sound')
        # same name again: replacing asks first
        async with pg.expect_file_chooser() as fc:
            await pg.click('#sndPick')
        await (await fc.value).set_files(newsnd); await pg.wait_for_timeout(900)
        check('existe déjà' in await modal(), 'same name: said before')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(400)
        check('Le remplacer ?' in await modal(), 'same name: replacing is confirmed')
        await pg.click('#modal >> text=Annuler'); await pg.wait_for_timeout(300)

        # ---- 4. Export a copy: the announcements used that the radio lacks go with the set ----
        await pg.evaluate('() => { __pick = __radio; }')
        await pg.keyboard.press('Control+Shift+s'); await pg.wait_for_timeout(300)
        await pg.click('#wsPickDir'); await pg.wait_for_selector('#wsList'); await pg.wait_for_timeout(300)
        used = await pg.locator('#wsList [data-ws=used]').inner_text()
        check('/SOUNDS/fr/Mon_Son_e.wav' in used and 'led_on' not in used, 'copy: the announcement used that the radio lacks is in the set [%s]' % used.replace('\n', ' | '))
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(1500)
        check(await pg.evaluate('!!__get(__radio, "/SOUNDS/fr/Mon_Son_e.wav") && !__get(__radio, "/SOUNDS/fr/led_on.wav")'), 'copy: the used announcement written on the radio, the unused one not')

        # ---- 5. Import: from the radio (recent), the working place stays the structure ----
        await pg.evaluate('() => { __set(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt", __txt(__radio, "/SCRIPTS/SWPAGE/TinyWhoop.txt") + "# changed on the radio\\n"); }')
        await pg.click('#bOpen'); await pg.wait_for_timeout(300)
        m = await modal()
        check('Relire SD' in m and 'Importer depuis' in m and 'SD' in await pg.locator('#wsPlaceNow').inner_text(), 'import menu: the working place, read again, import from')
        await pg.screenshot(path=f'{SHOTS}/92_import_menu.png')
        await pg.click('#iFrom'); await pg.wait_for_timeout(300)
        await pg.click('#wsPlaces .xdest >> text=TX15'); await pg.wait_for_selector('#wsImpList'); await pg.wait_for_timeout(300)
        m = await modal()
        check('modifié : 1 ligne' in await pg.locator('#wsImpList [data-ws=txt]').inner_text() and 'écrit tout de suite dans SD' in m, 'import from the radio: difference said, and that it is written at once into the working place')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(1500)
        check('# changed on the radio' in await pg.evaluate('__txt(__sd, "/SCRIPTS/SWPAGE/TinyWhoop.txt")') and not await pg.locator('#dirty').is_visible(), 'imported: the radio version is now in the structure, nothing left to save (0.11.0)')
        # nothing on the other tree
        await pg.evaluate('() => { window.__empty = __tree("EMPTY", {"/MODELS": null, "/SCRIPTS": null}); __pick = __empty; }')
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#iFrom'); await pg.wait_for_timeout(300); await pg.click('#wsPickDir'); await pg.wait_for_timeout(900)
        check('EMPTY ne contient ni modèle EdgeTX ni fichier de boutons' in await modal(), 'import from a tree without the file: said')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)

        # ---- 6. ready-made profile: questions, outputs that avoid the model, file created in the structure ----
        await pg.click('#bOpen'); await pg.wait_for_timeout(300); await pg.click('#oNew'); await pg.wait_for_timeout(300)
        if 'pas sauvegardées' in (await modal()):
            await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(400)
        await pg.click('#modal footer >> text=Partir d’un profil…'); await pg.wait_for_timeout(400)
        check(await pg.locator('.pfcard').count() == 15, 'profiles: 15 offered')
        await pg.screenshot(path=f'{SHOTS}/93_profiles.png')
        await pg.click('.pfcard[data-pf=quad]'); await pg.wait_for_timeout(400)
        check(await pg.locator('#pfArm').input_value() == 'CH5', 'quad: arming channel CH5 proposed')
        await pg.select_option('#modal select[aria-label="Modèle de la carte"]', 'TinyWhoop'); await pg.wait_for_timeout(100)
        check(await pg.locator('#modal input.in').input_value() == 'TinyWhoop', 'profile: name taken from the model of the card')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(900)
        m = await modal()
        lsn = [int(x) for x in re.findall(r'\bL(\d+)\b', m)]
        check('TinyWhoop.txt : sorties à relier' in m and 'GV' in m and lsn, 'profile: outputs listed')
        hand = [int(k) + 1 for k in re.findall(r'(?m)^   (\d+):\r?\n      func:', sd['/MODELS/model1.yml'])]
        check(not set(lsn) & set(hand), 'profile: logical switches avoid those of the model %r / %r' % (lsn, hand))
        check('existe déjà dans la structure' in m and 'rien prendre au modèle « TinyWhoop »' in m, 'profile: existing file and model said')
        await pg.click('#modal footer >> text=Pas maintenant'); await pg.wait_for_timeout(300)
        await pg.keyboard.press('Control+s'); await pg.wait_for_selector('#wsList', timeout=20000); await pg.wait_for_timeout(300)
        m = await modal()
        check('/SCRIPTS/SWPAGE/TinyWhoop.txt' in m and 'modifié' in m, 'profile: Save replaces the file, after confirmation')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(1500)
        q = await pg.evaluate('__txt(__sd, "/SCRIPTS/SWPAGE/TinyWhoop.txt")')
        check(q and re.search(r'(?m)^LOCK_ARMED\s*=\s*CH5 > 50', q) and 'NAME   = MODES' in q, 'profile: file written with the lock and the pages')

        # ---- 7. pages of another configuration: picked, added at the end, outputs renumbered ----
        n0 = await pg.locator('#navlist .navitem.page').count()
        await pg.click('#bReuse'); await pg.wait_for_timeout(500)
        check('Other.txt' in await modal(), 'reuse: files of the structure offered')
        await pg.click('#modal .recent button >> text=Other.txt'); await pg.wait_for_timeout(500)
        m = await modal()
        check('1. GAZ+PID' in m and '5. TEST' in m, 'reuse: pages of the other file listed')
        boxes = pg.locator('#modal .reuselist input[type=checkbox]')
        for i in range(await boxes.count()):
            if i != 0 and await boxes.nth(i).is_checked(): await boxes.nth(i).uncheck()
        await pg.screenshot(path=f'{SHOTS}/94_reuse.png')
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(600)
        m = await modal()
        check('1 page(s) de Other.txt ajoutée(s) à la fin' in m and 'GV1 → GV' in m and 'L10 → L' in m, 'reuse: outputs renumbered, said [%s]' % m[:200])
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(300)
        check(await pg.locator('#navlist .navitem.page').count() == n0 + 1 and (await pg.locator('#navlist .navitem.page .ptitle').last.inner_text()) == 'GAZ+PID', 'reuse: page added at the end')
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300)
        check(await pg.locator('#navlist .navitem.page').count() == n0, 'reuse: undone in one step')

        # ---- 8. keys like those of the radio ----
        check('gap3' in (await pg.locator('#strip').get_attribute('class')) and 'shape-round' in (await pg.locator('#strip').get_attribute('class')), 'TX15: round keys, space between SW3 and SW4')
        await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD)
        check(await pg.locator('#modal .shapepick button').count() == 6 and await pg.locator('#modal .shapepick button[data-shape=arrow] svg').count() == 1, 'tool: the shapes drawn, one drawing per choice')
        await pg.click('#modal .shapepick button[data-shape=arrow]'); await pg.wait_for_timeout(300)
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
        cls = await pg.locator('#strip').get_attribute('class')
        check('shape-arrow' in cls and await pg.locator('#strip .key.c1.pl').count() == 1 and await pg.locator('#strip .key.c6.pr').count() == 1, 'arrows: keys 1-3 point left, 4-6 right')
        # cut-out keys: the ring of the long press, the frames of the group and the check are whole (seen on the screen)
        for shape in ('arrow', 'fork', 'rect'):
            await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD); await pg.click('#modal .shapepick button[data-shape=%s]' % shape); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
            box = lambda i: pg.locator('#strip .key.c%d .cap' % i).bounding_box()
            async def frame(i, colour):   # pixels of that colour above and below the key, outside its box, over its whole width
                c = await box(i); from PIL import Image; import io
                im = Image.open(io.BytesIO(await pg.screenshot(clip={'x':c['x'], 'y':c['y'] - 9, 'width':c['width'], 'height':c['height'] + 18}))).convert('RGB'); w, h = im.size
                hit = lambda y0, y1: sum(any(sum(abs(a - b) for a, b in zip(im.getpixel((x, y)), colour)) < 90 for y in range(y0, y1)) for x in range(4, w - 4)) / (w - 8)
                return min(hit(0, 9), hit(h - 9, h))
            c = await box(2); await pg.mouse.move(c['x'] + c['width'] / 2, c['y'] + c['height'] / 2); await pg.mouse.down(); await pg.wait_for_timeout(520)
            ring = await pg.evaluate("() => { const k = document.querySelector('#strip .key.lping .cap'); if (!k) return null; const a = getComputedStyle(k, '::after'); return [getComputedStyle(k).clipPath, a.top, a.content]; }")
            await pg.wait_for_timeout(700); await pg.mouse.up(); await pg.mouse.move(5, 5); await pg.wait_for_timeout(300)
            check(ring and ring[0] == 'none' and ring[1] == '-7px', '%s: the ring of the long press is not cut %r' % (shape, ring))
            cl = await pg.evaluate("() => [...document.querySelectorAll('#strip .key')].map(k => k.classList.contains('gpin') ? 'in' : k.classList.contains('gpcand') ? 'near' : '')")
            f = [round(await frame(i + 1, (255, 176, 32)), 2) for i, v in enumerate(cl) if v == 'in']; n = [round(await frame(i + 1, (20, 98, 184)), 2) for i, v in enumerate(cl) if v == 'near']
            check(f and n and min(f) > .9 and min(n) > .4, '%s: a frame around each key of the group, dashes around its neighbours %r %r %r' % (shape, cl, f, n))
            g = await pg.locator('#strip .key.c2 .gpok').bounding_box(); check(abs(g['width'] - g['height']) < 1.5, '%s: the green check is round %r' % (shape, g))
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
        check(not errs, 'no page error %r' % errs)
        await b.close()
    os.remove(newsnd)
    print('ui9 OK')

asyncio.run(main())
