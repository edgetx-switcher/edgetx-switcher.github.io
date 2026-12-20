# 0.11.0: the settings changed one by one, with the user's real files (his radio's model1.yml with ELRS and 10 telemetry
# sensors, the radio.yml written by his radio):
#  - Model page, "Timers, settings, modules, telemetry": a timer set (5:00 countdown, switch, name), a model setting
#    (no throttle warning), the internal module (failsafe at chosen positions, CH3 at -100 %, ELRS arming by a switch),
#    a sensor renamed, another deleted; impossible values refused (time "abc", channels beyond CH32);
#  - "Radio settings": no announcement at start-up, inactivity alert, announcement language, the radio trainer;
#  - the waiting bar counts every change; "See the changes" shows each one before / after in words;
#  - Save writes everything with the set: the model holds each value, radio.yml its values with a valid checksum
#    (CRC16 recomputed), nothing else of the files changed; reopened: everything read back;
#  - a radio.yml written another way (line ends) with the same settings: "same settings", not written (the phantom
#    difference of 16/12);
#  - English labels; phone: the forms fit the screen; no page error.
import asyncio, re, base64
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paths import FIXT, ROOT, launch_args, NO_TOUR, serve_dist
from fakefs import FAKE_TREES, BUSY_AUTO

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

U = FIXT / 'user_20261215'
rd = lambda p: open(p, encoding='utf-8', newline='').read()
R_MODEL, TXT, RADIO = rd(U / 'radio_model1.yml'), rd(U / 'TinyWhoop.txt'), rd(FIXT / 'radio_20261213.yml')
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l

def crc16(b):
    c = 0xFFFF
    for x in b:
        c ^= x << 8
        for _ in range(8): c = ((c << 1) ^ 0x1021) & 0xFFFF if c & 0x8000 else (c << 1) & 0xFFFF
    return c
def sum_ok(t):
    m = re.match(r'checksum: (\d+)\r\n', t)
    return bool(m) and int(m.group(1)) == crc16(t[m.end():].encode('utf-8'))

def struct_files(radio=RADIO):
    return {'edgetx.sdcard.version': '2.12\n', 'RADIO/radio.yml': radio, 'MODELS/model1.yml': R_MODEL, 'SCRIPTS/SWPAGE/TinyWhoop.txt': TXT}

async def T(pg, name, p): return await pg.evaluate('([n, p]) => __txt(__trees[n], p)', [name, p])
async def mk(pg, name, files): await pg.evaluate('([n, f]) => { __tree(n, f); }', [name, files])
async def pick(pg, name): await pg.evaluate('(n) => { window.__pick = __trees[n]; }', name)
async def dlg(pg):
    try: await pg.wait_for_selector('#modal.open .dlg', timeout=6000); await pg.wait_for_function('() => !document.getElementById("busy") || !document.getElementById("busy").classList.contains("open")', timeout=6000)
    except Exception: return ''
    return await pg.locator('#modal .dlg').inner_text()
async def btn(pg, label):
    await pg.locator('#modal footer button', has_text=label).click(); await pg.wait_for_timeout(500)
async def open_place(pg, name):
    await pick(pg, name); await pg.click('#wPlace'); await pg.wait_for_timeout(300); await pg.click('#wsPickDir'); await pg.wait_for_timeout(1200)
async def sec(pg, k): await pg.click('.mvtab[data-sec=%s]' % k); await pg.wait_for_timeout(200)
async def ok_form(pg): await pg.click('#mvFormOk'); await pg.wait_for_timeout(300)
async def body(pg): return await pg.locator('#mvBody').inner_text()

async def main():
    url, srv = serve_dist()
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        ctx = await b.new_context(viewport={'width':1400, 'height':950}, accept_downloads=True)
        for s in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('fr')): await ctx.add_init_script(s)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(500)
        await mk(pg, 'STRUCT', struct_files())
        await open_place(pg, 'STRUCT')
        await pg.click('#bModel'); await pg.wait_for_timeout(400)

        # ---------- read mode: the new parts are shown in words ----------
        await sec(pg, 'more')
        t = await body(pg)
        check('Minuteur 1' in t and 'non utilisé' in t and 'Réglages du modèle' in t and 'Écolage (modèle)' in t and 'Module interne' in t and 'CRSF / ELRS' in t, 'read: timers, model settings, trainer, internal module (CRSF / ELRS) shown in words')
        check('par la voie 5 (CH5)' in t and 'T4' in t and 'RSNR' in t and await pg.locator('[data-sedit]').count() == 0, 'read: ELRS arming by CH5, the 10 sensors; no edit button in read mode')
        await sec(pg, 'radio')
        t = await body(pg)
        check('Réglages généraux de la radio' in t and 'Son' in t and 'Langue des annonces : français' in t and 'thème « Air75V2 »' in t and 'manches en mode 2' in t, 'read: the radio settings in words (language, theme, stick mode)')

        # ---------- edit: a timer ----------
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(200)
        check(await pg.locator('.mvtab.on').get_attribute('data-sec') == 'radio', 'Edit mode keeps the section shown')
        await sec(pg, 'more')
        await pg.click('[data-sedit=tmr0]'); await pg.wait_for_timeout(200)
        await pg.fill('#sf_start', 'abc'); await pg.locator('#sf_start').dispatch_event('change'); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvFormOk').is_disabled() and 'Durée' in await pg.locator('#mvProbs').inner_text(), 'a duration that cannot be read is refused, by name')
        await pg.fill('#sf_start', '5:00'); await pg.locator('#sf_start').dispatch_event('change'); await pg.wait_for_timeout(150)
        await pg.select_option('#sf_mode', 'THR'); await pg.wait_for_timeout(100)
        await pg.select_option('#sf_swtch', 'SF2'); await pg.wait_for_timeout(100)
        await pg.fill('#sf_name', 'Vol'); await pg.locator('#sf_name').dispatch_event('change'); await pg.wait_for_timeout(100)
        await pg.select_option('#sf_countdownBeep', '2'); await pg.wait_for_timeout(100)
        await ok_form(pg)
        row = await pg.locator('[data-key="tmr:0"]').inner_text()
        check('Vol' in row and '5:00' in row and 'gaz' in row and 'modifié' in row, 'timer 1 set: 5:00, throttle mode, name, shown as changed')
        # ---------- a model setting ----------
        await pg.click('[data-sedit=set0]'); await pg.wait_for_timeout(200)
        await pg.check('#sf_disableThrottleWarning'); await pg.wait_for_timeout(100); await ok_form(pg)
        check('Pas d’alerte des gaz au démarrage : oui' in await pg.locator('[data-key="set:0"]').inner_text(), 'model setting changed: no throttle warning')
        # ---------- the internal module: failsafe and ELRS arming ----------
        await pg.click('[data-sedit=mod0]'); await pg.wait_for_timeout(200)
        await pg.fill('#sf_channelsStart', '30'); await pg.locator('#sf_channelsStart').dispatch_event('change'); await pg.wait_for_timeout(150)
        check(await pg.locator('#mvFormOk').is_disabled() and 'CH32' in await pg.locator('#mvProbs').inner_text(), 'channels beyond CH32 refused')
        await pg.fill('#sf_channelsStart', '1'); await pg.locator('#sf_channelsStart').dispatch_event('change'); await pg.wait_for_timeout(150)
        await pg.select_option('#sf_failsafeMode', 'CUSTOM'); await pg.wait_for_timeout(150)
        check(await pg.locator('[data-fsk]').count() == 16, 'failsafe at chosen positions: one line per channel of the module (16)')
        await pg.fill('[data-fsv="2"]', '-100'); await pg.locator('[data-fsv="2"]').dispatch_event('change'); await pg.wait_for_timeout(150)
        await pg.select_option('[data-fsk="4"]', 'hold'); await pg.wait_for_timeout(150)
        check('hélices retirées' in await pg.locator('#mvGForm').inner_text(), 'ELRS arming: the ground check is recalled')
        await pg.select_option('#sf_crsfArmingMode', '1'); await pg.wait_for_timeout(150)
        await pg.select_option('#sf_crsfArmingTrigger', 'SF2'); await pg.wait_for_timeout(150)
        await ok_form(pg)
        row = await pg.locator('[data-key="mod:0"]').inner_text()
        check('positions choisies' in row and 'par un interrupteur' in row and 'modifié' in row, 'module changed: failsafe chosen, arming by a switch')
        # ---------- sensors ----------
        await pg.click('[data-sedit=sen3]'); await pg.wait_for_timeout(200)
        await pg.fill('#sf_label', 'SNR'); await pg.locator('#sf_label').dispatch_event('change'); await pg.wait_for_timeout(100); await ok_form(pg)
        await pg.click('[data-sdel=sen5]'); await pg.wait_for_timeout(200)
        check('SNR' in await pg.locator('[data-key="tele:3"]').inner_text() and 'supprimé' in await pg.locator('[data-key="tele:5"]').inner_text(), 'sensor T4 renamed SNR, T6 shown as deleted')

        # ---------- radio settings ----------
        await sec(pg, 'radio')
        await pg.click('[data-redit="0"]'); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvGForm .mvct').count() >= 7, 'radio settings form: grouped (sound, vibration, start-up, screen, alerts, other)')
        await pg.check('#sf_dontPlayHello') if not await pg.locator('#sf_dontPlayHello').is_checked() else await pg.uncheck('#sf_dontPlayHello')
        hello_now = '1' if await pg.locator('#sf_dontPlayHello').is_checked() else '0'
        await pg.fill('#sf_inactivityTimer', '20'); await pg.locator('#sf_inactivityTimer').dispatch_event('change'); await pg.wait_for_timeout(100)
        await pg.select_option('#sf_ttsLanguage', 'en'); await pg.wait_for_timeout(100)
        await pg.fill('#sf_vBatWarn', '6.6'); await pg.locator('#sf_vBatWarn').dispatch_event('change'); await pg.wait_for_timeout(100)
        await ok_form(pg)
        t = await pg.locator('[data-key="rad:0"]').inner_text()
        check('Langue des annonces : anglais' in t and '20 min' in t and '6.6 V' in t and 'modifié' in t, 'radio settings changed: language, inactivity 20 min, battery alert 6.6 V')
        await pg.click('[data-redit="1"]'); await pg.wait_for_timeout(200)
        await pg.select_option('[data-rtrf="1:mode"]' if await pg.locator('[data-rtrf="1:mode"]').count() else '#rtr_1_mode', 'ADD'); await pg.wait_for_timeout(100)
        await pg.fill('#rtr_1_studWeight', '-50'); await pg.locator('#rtr_1_studWeight').dispatch_event('change'); await pg.wait_for_timeout(100)
        await ok_form(pg)
        check('ajoute · -50 %' in await pg.locator('[data-key="rad:1"]').inner_text(), 'radio trainer: Ele adds student CH2 at -50 %')

        # ---------- the changes, before / after ----------
        pend = await pg.locator('#mvPending').inner_text()
        check(pend.startswith('7 '), 'the waiting bar counts every change (timer, setting, module, 2 sensors, radio, radio trainer): ' + pend.split('\n')[0])
        await pg.click('#mvSeeAll'); await pg.wait_for_timeout(300)
        d = await dlg(pg)
        check('Minuteur 1' in d and 'Durée : 5:00' in d and 'Module interne' in d and 'CH3' in d and 'Capteur T6' in d and 'Réglages généraux de la radio' in d and 'Langue des annonces : français' in d and 'anglais' in d, 'See the changes: each one before / after, in words (timer, module and failsafe, sensor deleted, radio language)')
        await btn(pg, 'OK')

        # ---------- Save: everything written with the set ----------
        await pg.click('#mvSaveSet'); await pg.wait_for_timeout(1500)
        d = await dlg(pg)
        check('remplacé' in await pg.locator('#wsList [data-ws=radio]').inner_text() and await pg.locator('#wsRadDiff').count() == 0, 'Save: radio.yml replaced (the change is the editor\'s own, no question)')
        await btn(pg, 'Écrire dans « STRUCT »')
        m = await T(pg, 'STRUCT', 'MODELS/model1.yml'); r = await T(pg, 'STRUCT', 'RADIO/radio.yml')
        check(re.search(r'timers: \r\n   0:\r\n      start: 300\r\n      swtch: "SF2"\r\n', m) and 'name: "Vol"' in m and 'mode: THR\r\n' in m, 'the model holds timer 1 as the radio writes it')
        check('disableThrottleWarning: 1\r\n' in m and 'failsafeMode: CUSTOM' in m and 'crsfArmingMode: 1' in m and 'crsfArmingTrigger: "SF2"' in m, 'the model holds the setting, the failsafe mode and the ELRS arming')
        check(re.search(r'failsafeChannels: \r\n   2:\r\n      val: -1024\r\n   4:\r\n      val: 2000\r\n', m) is not None, 'failsafe positions written (CH3 -1024 = -100 %, CH5 hold)')
        check('label: "SNR"' in m and re.search(r'telemetrySensors: [\s\S]*?\r\n   5:', m) is None, 'sensor renamed; the deleted one is gone')
        diff = [l for l in m.split('\r\n') if l not in R_MODEL.split('\r\n')]
        check(len(diff) < 45, 'nothing else of the model changed (%d new lines)' % len(diff))
        check(sum_ok(r) and 'ttsLanguage: "en"' in r and 'inactivityTimer: 20\r\n' in r and 'vBatWarn: 66\r\n' in r and ('dontPlayHello: %s\r\n' % hello_now) in r, 'radio.yml: the values written, the checksum recomputed (the radio accepts the file)')
        check('mode: ADD' in r and 'studWeight: -50' in r, 'radio.yml: the trainer of the radio written')
        check(len([l for l in r.split('\r\n') if l not in RADIO.split('\r\n')]) <= 8, 'nothing else of radio.yml changed')
        check(not await pg.locator('#dirty').is_visible() and await pg.locator('#mvPending').count() == 0, 'after saving: nothing waits, nothing to save')
        await sec(pg, 'more')
        check('Vol' in await pg.locator('[data-key="tmr:0"]').inner_text() and 'modifié' not in await body(pg), 'the saved values are the new start: shown, nothing marked changed')

        # ---------- the phantom difference: same settings, written another way ----------
        await mk(pg, 'TX15', {'edgetx.sdcard.version': '2.12\n', 'RADIO/radio.yml': r.replace('\r\n', '\n'), 'MODELS': None})
        await pick(pg, 'TX15')
        await pg.click('#bSave'); await pg.wait_for_timeout(200); await pg.click('#xCopy'); await pg.wait_for_timeout(300); await pg.click('#wsPickDir'); await pg.wait_for_timeout(1500)
        await dlg(pg)
        rr = await pg.locator('#wsList [data-ws=radio]').inner_text()
        check('mêmes réglages' in rr and await pg.locator('#wsRadDiff').count() == 0, 'radio.yml with the same settings written another way: "same settings", nothing to choose')
        await btn(pg, 'Écrire dans « TX15 »')
        check(await T(pg, 'TX15', 'RADIO/radio.yml') == r.replace('\r\n', '\n'), 'that radio.yml is not rewritten')
        check(not errs, 'no page error (computer, French)' + ((' : ' + errs[0]) if errs else ''))
        await ctx.close()

        # ---------- English, phone ----------
        ctx = await b.new_context(viewport={'width':390, 'height':844}, is_mobile=True, has_touch=True)
        for s in (NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG('en')): await ctx.add_init_script(s)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(url); await pg.wait_for_timeout(500)
        await mk(pg, 'STRUCT', struct_files())
        await open_place(pg, 'STRUCT')
        await pg.click('#bModel'); await pg.wait_for_timeout(400)
        await pg.click('[data-mode=edit]'); await pg.wait_for_timeout(200)
        await sec(pg, 'more')
        check('Timer 1' in await body(pg) and 'Internal module' in await body(pg), 'English: timers and modules')
        await pg.click('[data-sedit=mod0]'); await pg.wait_for_timeout(200)
        ov = await pg.evaluate('() => document.documentElement.scrollWidth - document.documentElement.clientWidth')
        check(ov <= 1 and 'props off' in await pg.locator('#mvGForm').inner_text(), 'phone: the module form fits the screen, ground check recalled in English')
        await pg.click('#mvFormCancel'); await sec(pg, 'radio')
        await pg.click('[data-redit="0"]'); await pg.wait_for_timeout(200)
        ov = await pg.evaluate('() => document.documentElement.scrollWidth - document.documentElement.clientWidth')
        check(ov <= 1 and 'Announcement language' in await pg.locator('#mvGForm').inner_text(), 'phone: the radio settings form fits the screen, in English')
        check(not errs, 'no page error (phone, English)' + ((' : ' + errs[0]) if errs else ''))
        await b.close()
    srv.shutdown()

asyncio.run(main())
