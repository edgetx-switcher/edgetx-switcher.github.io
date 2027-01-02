# 0.14.0: the two pages as one tool:
#  - tabs of the Model page: short names by theme, a pictogram each, the one shown obvious; on a phone, pictograms only;
#  - a change being typed blocks every way out, and says why;
#  - one test: armed state, channels, Footer, sound cut, pages, announcements, whichever page acts;
#  - a button changed is seen in the model at once, and the other way round;
#  - one Undo / Redo for the two pages, also after a Save.
import asyncio, re, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.async_api import async_playwright
from paths import SHOTS, FIXT, launch_args, NO_TOUR, serve_dist
from paths import TINY
from lone import open_txt
from fakefs import FAKE_TREES, BUSY_AUTO, place_with, mv_save

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)
LANG = lambda l: "try { localStorage.setItem('etxm.lang', JSON.stringify('%s')); } catch (e) {}" % l
rd = lambda n: open(FIXT / n, encoding='latin1', newline='').read()
OWN, RADIO, TXT = rd('user_20261215/radio_model1.yml'), rd('radio_20261213.yml'), open(FIXT / 'user_20261215/TinyWhoop.txt', encoding='utf-8', newline='').read()
def card(model=OWN, txt=TXT, radio=RADIO):
    return {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':model, 'RADIO/radio.yml':radio, 'SCRIPTS/SWPAGE/TinyWhoop.txt':txt}
SAID = "window.__said = []; __etxTest.Snd.play = (x) => { window.__said.push(x.path ? x.path.split('/').pop().replace('.wav', '') : String(x.num)); }; 0"
async def page(b, errs, lang='fr', **o):
    ctx = await b.new_context(**(o or dict(viewport={'width':1400, 'height':900})))
    for s_ in ('window.__etxTest = {};', NO_TOUR, FAKE_TREES, BUSY_AUTO, LANG(lang)): await ctx.add_init_script(s_)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    return ctx, pg
async def start(pg, url, files=None):
    await pg.goto(url); await pg.wait_for_selector('#wNew'); await pg.wait_for_timeout(400); await place_with(pg, 'SD', files or card()); await pg.evaluate(SAID)
async def said(pg, w=600): await pg.wait_for_timeout(w); return await pg.evaluate("() => { const x = window.__said; window.__said = []; return x; }")
async def model(pg, sec=None):
    if not await pg.evaluate("__etxTest.MV.on"): await pg.click('#bModel'); await pg.wait_for_timeout(300)
    if sec: await pg.click('.mvtab[data-sec=%s]' % sec); await pg.wait_for_timeout(200)
async def buttons(pg):
    if await pg.evaluate("__etxTest.MV.on"): await pg.click('#bModel'); await pg.wait_for_timeout(300)
hw = lambda pg, s: pg.evaluate("s => { const q = __etxTest.T.sim; return q.state().hw[q.model.swNames.indexOf(s)]; }", s)
sw = lambda pg, s, p: pg.evaluate("([s, p]) => document.querySelector('[data-swb=\"' + __etxTest.T.sim.model.swNames.indexOf(s) + ':' + p + '\"]').click()", [s, p])
ch = lambda pg, n: pg.evaluate("n => Math.round(__etxTest.T.pct(n - 1))", n)
sld = lambda pg, k: pg.evaluate("k => { const e = document.querySelector('#simbar input[data-st=\"' + k + '\"]'); return [+e.value, e.parentElement.querySelector('b').innerText]; }", k)
async def slide(pg, k, v): await pg.evaluate("([k, v]) => { const e = document.querySelector('#simbar input[data-st=\"' + k + '\"]'); e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); }", [k, v]); await pg.wait_for_timeout(250); await pg.evaluate("k => document.querySelector('#simbar input[data-st=\"' + k + '\"]').dispatchEvent(new Event('change', {bubbles:true}))", k); await pg.wait_for_timeout(120)
tog = lambda pg, k, box='#stagebar': pg.evaluate("([k, b]) => document.querySelector(b + ' [data-tt=' + k + ']').checked", [k, box])
async def flip(pg, k, box='#stagebar', w=250): await pg.click('%s label:has([data-tt=%s])' % (box, k)); await pg.wait_for_timeout(w)

async def main():
    url, srv = serve_dist(); errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        # ================= tabs =================
        for lang, names in (('fr', 'TEST|Contrôle au sol|Relier|Boutons et voies|Contrôleur de vol|Inters physiques|Inters logiques|Entrées|Voies|Sorties|Phases de vol|Variables (GV)|Fonctions (SF)|Écrans|Annonces|Réglages modèle|Réglages radio|Tout le fichier|Vérification'),
                            ('en', 'TEST|Ground check|Connect|Buttons and channels|Flight controller|Physical switches|Logical switches|Inputs|Channels|Outputs|Flight modes|Variables (GV)|Functions (SF)|Screens|Announcements|Model settings|Radio settings|Whole file|File check')):
            ctx, pg = await page(b, errs, lang); await start(pg, url); await model(pg)
            t = await pg.evaluate("[...document.querySelectorAll('.mvtab')].map(e => [e.innerText.trim(), e.querySelectorAll('.mvti svg path').length, e.offsetHeight, e.scrollWidth <= e.clientWidth, e.title.length > e.innerText.trim().length || /^(TEST)$/.test(e.innerText.trim())])")
            check('|'.join(x[0] for x in t) == names and all(x[1] and x[3] and x[2] < 45 and x[4] for x in t), '%s: 19 short tabs on one line each, a pictogram and a tip on each' % lang)
            check(await pg.locator('.mvgrp').count() == 6 and all([await pg.locator('.mvgt').nth(i).is_visible() for i in range(6)]), '%s: six themes named' % lang)
            check(await pg.evaluate("document.querySelector('.mvnav').offsetWidth < 240 && document.querySelector('.mvnav').scrollHeight <= document.querySelector('.mvnav').clientHeight + 1"), '%s: a narrow column, all the tabs in sight at 900 px' % lang)
            on = await pg.evaluate("() => { const e = document.querySelector('.mvtab.on'), c = getComputedStyle(e); const q = getComputedStyle(document.querySelector('.mvtab:not(.on)')); return [c.backgroundColor, c.fontWeight, q.backgroundColor]; }")
            check(on == ['rgb(245, 158, 11)', '700', 'rgba(0, 0, 0, 0)'], '%s: the tab shown in amber, as the page chosen in the Buttons page: %r' % (lang, on))
            for k in ('ls', 'radio', 'check', 'test'):
                await pg.click('.mvtab[data-sec=%s]' % k); await pg.wait_for_timeout(120); check(await pg.locator('.mvtab.on').count() == 1 and await pg.get_attribute('.mvtab.on', 'data-sec') == k and (await pg.inner_text('#mvBody h2')).strip() == (await pg.inner_text('.mvtab.on')).strip(), '%s, %s: one tab on, the same name as the title' % (lang, k))
            await ctx.close()
        # a laptop: every tab in sight, also with changes waiting; a lower window scrolls the tabs and keeps the one shown in sight
        for hh, all_, wait in ((720, True, True), (620, True, False), (420, False, True)):
            ctx, pg = await page(b, errs, 'fr', viewport={'width':1366, 'height':hh}); await start(pg, url); await model(pg, 'ls'); await pg.click('#bWrite')
            if wait: await pg.click('[data-edit="16"]'); await pg.fill('#mvB', '-90'); await pg.press('#mvB', 'Tab'); await pg.click('#mvFormOk'); await pg.wait_for_timeout(150)
            NAV = "() => { const n = document.querySelector('.mvnav'), r = n.getBoundingClientRect(), p = (document.querySelector('#mvPending') || document.querySelector('header')).getBoundingClientRect(), o = document.querySelector('.mvtab.on').getBoundingClientRect(); return [n.scrollHeight <= n.clientHeight + 1, r.top >= p.bottom - 1, r.bottom <= innerHeight + 1, o.top >= r.top && o.bottom <= r.bottom, document.querySelector('.mvtab').offsetHeight]; }"
            for k in ('all', 'test', 'check'):
                await pg.evaluate("k => document.querySelector('.mvtab[data-sec=' + k + ']').scrollIntoView({block:'nearest'})", k); await pg.click('.mvtab[data-sec=%s]' % k); await pg.wait_for_timeout(120); await pg.evaluate("document.querySelector('#modelview').scrollTop = 200"); await pg.wait_for_timeout(80); q = await pg.evaluate(NAV); check(q[:4] == [all_, True, True, True] and q[4] >= 25, '1366 x %d, %s: the tabs %s, the one shown in sight%s %r' % (hh, k, 'under the bar of the changes' if wait else 'under the top bar', ', all of them' if all_ else '', q))
            await ctx.close()
        for lang, w, big in (('fr', 360, False), ('en', 412, False), ('fr', 390, True)):
            ctx, pg = await page(b, errs, lang, viewport={'width':w, 'height':800}, is_mobile=True, has_touch=True, device_scale_factor=2)
            if big: await ctx.add_init_script("try { const p = JSON.parse(localStorage.getItem('etxm.prefs') || '{}'); p.big = true; localStorage.setItem('etxm.prefs', JSON.stringify(p)); } catch (e) {}")
            await start(pg, url); await pg.tap('#bModel'); await pg.wait_for_timeout(300); L = '%s %d%s' % (lang, w, ' large text' if big else '')
            top = await pg.evaluate("() => { const v = [...document.querySelectorAll('.acts > *')].filter(e => e.offsetParent); return [document.documentElement.scrollWidth <= innerWidth, v.every(e => { const r = e.getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1 && e.scrollWidth <= e.clientWidth + 1; }), v.every((e, i) => !i || e.getBoundingClientRect().left >= v[i - 1].getBoundingClientRect().right - 1), v.length]; }")
            check(top[:3] == [True, True, True], '%s: the top bar holds on the screen, nothing cut (%d buttons)' % (L, top[3]))
            for k in ('sw', 'radio', 'check', 'test'):
                await pg.evaluate("k => document.querySelector('.mvtab[data-sec=' + k + ']').scrollIntoView({inline:'center', block:'nearest'})", k); await pg.tap('.mvtab[data-sec=%s]' % k); await pg.wait_for_timeout(200)
                q = await pg.evaluate("() => { const all = [...document.querySelectorAll('.mvtab')], on = document.querySelector('.mvtab.on'), r = on.getBoundingClientRect(); return [all.filter(e => e.querySelector('.mvtl').offsetParent).length, on.innerText.trim().length > 0, r.left >= 0 && r.right <= innerWidth, all.every(e => e.offsetWidth >= 40 && e.offsetHeight >= 40), all.every(e => e.getAttribute('aria-label')), document.querySelector('#mvBody h2').offsetParent === null, document.querySelector('#modelview').scrollTop]; }")
                check(q == [1, True, True, True, True, True, 0], '%s, %s: pictograms only, the name of the one shown, in sight, page at its top %r' % (L, k, q))
            await pg.screenshot(path=str(SHOTS / ('ui35_phone_%s_%d.png' % (lang, w)))); await ctx.close()

        # ================= Read / Write: both states written, the one in force marked =================
        LOOK = "() => { const q = (s) => { const b = document.querySelector(s), v = [...b.querySelectorAll('span')].filter(e => e.offsetParent).map(e => e.innerText).join(''), i = [...b.querySelectorAll('span')].find(e => e.offsetParent), c = getComputedStyle(i); return [v, b.classList.contains('on'), b.getAttribute('aria-pressed'), c.backgroundColor, c.animationName]; }; return [q('#bWrite'), q('#bRead'), document.querySelector('#bMode').offsetWidth]; }"
        for lang, wide, one in (('fr', ('ÉCRITURE', 'LECTURE'), ('É', 'L')), ('en', ('WRITE', 'READ'), ('W', 'R'))):
            ctx, pg = await page(b, errs, lang); await start(pg, url); check(await pg.locator('#bWrite, #bRead').count() == 0, '%s: Edition / Test on the Buttons page, not Read / Write' % lang); await model(pg); a = await pg.evaluate(LOOK); await pg.screenshot(path=str(SHOTS / ('ui35_read_%s.png' % lang)), clip={'x':0, 'y':0, 'width':1400, 'height':120})
            check([x.replace('E', 'É', 1) if lang == 'fr' and x[0] == 'E' else x for x in (a[0][0], a[1][0])] == [wide[0], one[1]] and a[0][1:3] == [False, 'false'] and a[1][1:3] == [True, 'true'] and a[1][3] == 'rgb(0, 255, 0)' and a[1][4] == 'none', '%s, reading: “%s | %s”, the letter in green %r' % (lang, a[0][0], a[1][0], a))
            await pg.click('#bRead'); check(not await pg.evaluate("__etxTest.MV.state.edit"), '%s: a click on the state in force changes nothing' % lang)
            await pg.click('#bWrite'); await pg.wait_for_timeout(100); c = await pg.evaluate(LOOK); check(await pg.evaluate("__etxTest.MV.state.edit") and c[1][0] == wide[1] and len(c[0][0]) == 1 and c[0][1:3] == [True, 'true'] and c[0][3] == 'rgb(225, 20, 20)' and c[0][4] == 'modeblink' and c[2] == a[2], '%s, writing: “%s | %s”, the letter blinks in red, same width %r' % (lang, c[0][0], c[1][0], c))
            await pg.set_viewport_size({'width':390, 'height':800}); await pg.wait_for_timeout(150); d = await pg.evaluate(LOOK); check([len(d[0][0]), len(d[1][0])] == [1, 1] and d[0][4] == 'modeblink' and d[2] < 90, '%s, phone: the two letters only %r' % (lang, d)); await ctx.close()

        # ================= a change being typed =================
        ctx, pg = await page(b, errs); await start(pg, url); await model(pg, 'radio'); await pg.click('#bWrite'); await pg.click('[data-redit="2"]'); await pg.wait_for_timeout(300)
        check(await pg.locator('#mvNag').count() == 0 and await pg.evaluate("[...document.querySelectorAll('.mvtab:not(.on)')].every(e => e.getAttribute('aria-disabled') === 'true' && +getComputedStyle(e).opacity < .6)"), 'theme being chosen: the other tabs are dimmed')
        async def still(what):
            await pg.wait_for_timeout(150)
            check(await pg.get_attribute('.mvtab.on', 'data-sec') == 'radio' and await pg.locator('#mvFormOk').count() == 1 and await pg.locator('#modal.open').count() == 0 and await pg.evaluate("__etxTest.MV.on && __etxTest.MV.state.edit") and 'Thème de l’écran' in await pg.inner_text('#mvNag') and 'Validez ou annulez' in await pg.inner_text('#mvNag') and await pg.evaluate("(() => { const r = document.querySelector('#mvNag').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })()"), 'refused and explained, in sight: ' + what)
            await pg.evaluate("document.querySelector('#mvNag').remove()")
        for what, do in (('another tab', lambda: pg.locator('.mvtab[data-sec=more]').click(force=True)), ('Read', lambda: pg.click('#bRead')), ('the Buttons page', lambda: pg.click('#bModel')), ('Open · Import', lambda: pg.click('#bOpen')), ('Save · Export', lambda: pg.click('#bSave')),
                         ('Ctrl+S', lambda: pg.keyboard.press('Control+s')), ('Escape', lambda: pg.keyboard.press('Escape')), ('another Edit button', lambda: pg.locator('[data-redit="0"]').click(force=True)), ('the same, by keyboard', lambda: pg.evaluate("(() => { const e = document.querySelector('[data-redit=\"0\"]'); e.focus(); e.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter', bubbles:true, cancelable:true})); })()"))):
            await do(); await still(what)
        await pg.click('.mvtab[data-sec=ls]', force=True); await pg.click('#mvNagOk'); await pg.wait_for_timeout(200)
        check(await pg.locator('#mvFormOk').count() == 0 and await pg.locator('#mvNag').count() == 0, 'Confirm, in the message, confirms the form'); await pg.click('.mvtab[data-sec=ls]'); check(await pg.get_attribute('.mvtab.on', 'data-sec') == 'ls', 'then the tabs answer again')
        await pg.click('[data-edit="16"]'); await pg.fill('#mvB', '999'); await pg.press('#mvB', 'Tab'); await pg.wait_for_timeout(150); await pg.click('.mvtab[data-sec=test]', force=True); await pg.wait_for_timeout(150)
        check(await pg.is_disabled('#mvNagOk') and 'corrigez' in await pg.inner_text('#mvNag') and 'L16' in await pg.inner_text('#mvNag'), 'a wrong value: said, Confirm waits'); await pg.click('#mvNagCancel'); await pg.wait_for_timeout(150)
        check(await pg.locator('#mvFormOk').count() == 0 and await pg.locator('#mvPending').count() == 0, 'Cancel, in the message: nothing changed')
        await pg.click('.mvtab[data-sec=channels]'); await pg.click('[data-gedit="mix:0:0"]'); await pg.wait_for_timeout(100); await pg.locator('.mvref.link').last.click(); await pg.wait_for_timeout(100); check(await pg.get_attribute('.mvtab.on', 'data-sec') == 'channels' and await pg.locator('#mvNag').count() == 1, 'a link to another part waits too'); await pg.click('#mvFormCancel')
        await ctx.close()

        # the check panel, over the Model page: its lines lead to the page they are about, and wait for the form too
        BAD = TXT.replace('SW4 = Roll_Led, ROLL_LED, -,', 'SW4 = Roll_Led, ROLL_LED, L99,') + '\r\n[PAGE]\r\nNAME = SEULS\r\nSW1 = airmode, AIRMODE, L33, GREEN\r\n'
        ctx, pg = await page(b, errs); await start(pg, url, card(txt=BAD)); await model(pg, 'channels'); await pg.click('#bWrite'); await pg.click('[data-gedit="mix:5:0"]'); await pg.fill('#mfW', '42'); await pg.press('#mfW', 'Tab')
        panel = lambda: pg.evaluate("document.querySelector('#drawer').classList.contains('open')")
        for q in ('#ptsButtons', '#drawer .iss[data-iss=link]', '[data-fl]', '#mvPanelGround', '#mvPanelCheck', '#bQuit'):
            if q != '#bQuit': await pg.click('#bCheck'); await pg.wait_for_timeout(150)
            await pg.locator(q).first.click(); await pg.wait_for_timeout(200); check(await pg.locator('#mvNag').count() == 1 and not await panel() and await pg.input_value('#mfW') == '42' and await pg.get_attribute('.mvtab.on', 'data-sec') == 'channels' and await pg.locator('#modal.open').count() == 0, 'form open, %s: refused and said, what was typed is still there' % q); await pg.evaluate("document.querySelector('#mvNag').remove()")
        await pg.click('#mvFormCancel'); badge = lambda: pg.evaluate("[document.querySelector('#bCheck').className, document.querySelector('#bCheck').innerText.trim(), document.querySelector('#bSave').classList.contains('blocked'), document.querySelector('#bCheck').getAttribute('aria-label')]")
        k = await badge(); check(k[0] == 'check err' and k[1] == '2' and k[2], 'an error in the file of the buttons counts on the Model page: %r' % k); await pg.keyboard.press('Control+s'); await pg.wait_for_timeout(500); await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(300); check(not await pg.evaluate("__etxTest.MV.on") and await panel() and await pg.locator('#drawer .iss.error').count() == 2, 'Save refused, “see the errors”: the Buttons page, its panel open')
        await pg.wait_for_timeout(400); check(await badge() == k and await pg.locator('#ptsModel').count() == 0, 'the same count on the Buttons page'); await pg.locator('#drawer .iss').first.click(); await pg.wait_for_timeout(200); check(await pg.evaluate("__etxTest.S.sel && __etxTest.S.sel.n + ':' + __etxTest.S.page") == '4:1', 'the line leads to the button'); await model(pg); await pg.click('#bCheck'); await pg.click('#ptsButtons'); await pg.wait_for_timeout(200); check(not await pg.evaluate("__etxTest.MV.on") and await panel(), 'from the panel of the Model page, its line leads there too'); await ctx.close()
        MISS = OWN.replace('customFn: \r\n', 'customFn: \r\n   20:\r\n      swtch: "L45"\r\n      func: PLAY_TRACK\r\n      def: "hello,1,1x"\r\n', 1)
        ctx, pg = await page(b, errs); await start(pg, url, card(MISS)); await pg.wait_for_timeout(500); k = await badge(); check(k[0] == 'check warn' and k[1] == '1' and not k[2], 'something to check in the model counts on the Buttons page: %r' % k); await pg.click('#bCheck'); await pg.click('#ptsModel'); await pg.wait_for_timeout(300); check(await pg.evaluate("__etxTest.MV.on") and await panel() and 'L45' in await pg.inner_text('#drawer') and await badge() == k, 'its line opens the Model page and its panel, the same count'); await ctx.close()

        # ================= one test for the two pages =================
        # the announcements of the model (Play track); the names written in the status table are texts, which the radio never says (0.21.0)
        SAYS = OWN.replace('customFn: \r\n', 'customFn: \r\n' + ''.join('   %d:\r\n      swtch: "%s"\r\n      func: PLAY_TRACK\r\n      def: "%s,1,!1x"\r\n' % (20 + i, w, f) for i, (w, f) in enumerate((('L60', 'armed'), ('!L60', 'disarm'), ('SA1', 'mdv_horz'), ('SA2', 'mdv_acro')))), 1); assert SAYS != OWN
        ctx, pg = await page(b, errs); await start(pg, url); await model(pg); await flip(pg, 'arm', '#mvTestBar'); check(await tog(pg, 'arm', '#mvTestBar') and not await said(pg), 'armed: the model has no announcement for it, and nothing is said, as on the radio'); await ctx.close()
        ctx, pg = await page(b, errs); await start(pg, url, card(SAYS)); check(not await said(pg), 'opening says nothing')
        check(await sld(pg, 1) == [0, 'DISARMED'] and await sld(pg, 4) == [-100, 'ANGLE'], 'Buttons page: the ranges show the channels of the model')
        await model(pg); await sw(pg, 'SE', 2); await pg.wait_for_timeout(100); check(not await tog(pg, 'arm', '#mvTestBar') and await ch(pg, 5) == 0, 'Model page: SE alone does not arm')
        await pg.evaluate("(() => { const e = document.querySelector('input[data-stick=Thr]'); e.value = -100; e.dispatchEvent(new Event('input')); })()"); await pg.wait_for_timeout(200)
        m = pg.locator('[data-swb="5:2"]'); bx = await m.bounding_box(); await pg.mouse.move(bx['x'] + 9, bx['y'] + 9); await pg.mouse.down(); await pg.wait_for_timeout(250); await pg.mouse.up(); await pg.wait_for_timeout(200)
        check(await ch(pg, 5) == 100 and await tog(pg, 'arm', '#mvTestBar') and await pg.locator('#mvSwLock').count() == 1 and await pg.locator('.mvlsc.on[data-lsl="60"]').count() == 1, 'armed by the switches: CH5 at 100 %, “Armed” on, locked, L60 on')
        check(await said(pg) == ['armed'], 'announced on the Model page, once')
        await buttons(pg); check(await tog(pg, 'arm') and await sld(pg, 1) == [100, 'ARMED'] and await pg.evaluate("__etxTest.S.armed"), 'Buttons page: “Armé” on, the range of CH5 at 100, ARMED')
        await pg.screenshot(path=str(SHOTS / 'ui35_armed.png'))
        await flip(pg, 'arm'); check(await said(pg) == ['disarm'] and await sld(pg, 1) == [0, 'DISARMED'] and await hw(pg, 'SE') == 0, 'disarmed there: announced, SE is up in the model')
        await flip(pg, 'arm'); check(await said(pg) == ['armed'] and await hw(pg, 'SE') == 2 and await hw(pg, 'SF') == 0, 'armed there: SE down, SF let go'); await model(pg, 'test'); await pg.wait_for_timeout(150)
        check(await pg.evaluate("document.querySelector('[data-swb=\"4:2\"]').classList.contains('on')") and await tog(pg, 'arm', '#mvTestBar') and 'on' in (await pg.get_attribute('.mvoutrow[data-ch="4"] .mvbar i', 'style') or '') + 'on', 'Model page: SE shown down, “Armed” on')
        await flip(pg, 'arm', '#mvTestBar'); check(await said(pg) == ['disarm'] and not await tog(pg, 'arm', '#mvTestBar') and await ch(pg, 5) == 0, 'the same switch on the Model page')
        # flight mode by SA, both ways
        await sw(pg, 'SA', 1); check(await said(pg) == ['mdv_horz'], 'SA in the middle: HORIZON announced'); await buttons(pg); check(await sld(pg, 4) == [0, 'HORIZON'], 'and shown on the Buttons page')
        await slide(pg, 4, 96); check(await sld(pg, 4) == [100, 'ACRO'] and await hw(pg, 'SA') == 2 and await said(pg) == ['mdv_acro'], 'range moved to ACRO: SA goes down')
        await slide(pg, 4, 10); check(await sld(pg, 4) == [0, 'HORIZON'] and await hw(pg, 'SA') == 1, 'let go near a value: the range rests on it'); await said(pg)
        await pg.focus('#simbar input[data-st="4"]'); await pg.keyboard.press('ArrowLeft'); await pg.wait_for_timeout(300); check(await sld(pg, 4) == [-100, 'ANGLE'] and await hw(pg, 'SA') == 0 and await pg.evaluate('__etxTest.S.page') == 0, 'arrow key: the value before, the page does not turn'); await said(pg)
        await slide(pg, 2, 100); check(await sld(pg, 2) == [100, 'TORTUE'] and await hw(pg, 'SB') == 2 and await hw(pg, 'SF') == 2 and await tog(pg, 'foot'), 'turtle: SB down and SF held; SF also shows the Footer menu, as on the radio')
        await slide(pg, 2, 0); check(await hw(pg, 'SF') == 0 and not await tog(pg, 'foot'), 'turtle off: SF let go, the Footer menu goes'); await said(pg)
        # a channel nothing moves
        await slide(pg, 6, 100); t = await pg.inner_text('#toast'); check(await sld(pg, 6) == [100, 'PIT_ON'] and 'CH12' in t and 'imposée' in t and 'imposée' in await pg.inner_text('.simcell.forced'), 'a channel no control moves: forced, and said'); await said(pg)
        await model(pg, 'test'); check(await pg.locator('.mvoutrow.forced[data-ch="11"]').count() == 1 and '100.0 %' in await pg.inner_text('.mvoutrow[data-ch="11"] .mvval'), 'marked on the Model page too')
        await pg.click('#mvRestart'); await pg.wait_for_timeout(300); check(await pg.locator('.mvoutrow.forced').count() == 0 and await ch(pg, 12) == 0 and await hw(pg, 'SB') == 0, 'reset on one page'); await buttons(pg); check(await sld(pg, 6) == [0, '25MW'] and await sld(pg, 4) == [-100, 'ANGLE'], 'resets the other'); check(not await said(pg), 'a reset says nothing')
        # Footer, sound cut, pages
        await flip(pg, 'foot'); check(await hw(pg, 'SF') == 2 and await tog(pg, 'foot'), 'Footer shown: SF is held'); await model(pg, 'test'); await pg.wait_for_timeout(150); check(await tog(pg, 'foot', '#mvTestBar') and 'on' in await pg.get_attribute('[data-lk="sw:5"]', 'class'), 'Model page: its padlock is closed')
        await pg.click('[data-lk="sw:5"]'); await pg.wait_for_timeout(200); check(not await tog(pg, 'foot', '#mvTestBar'), 'padlock opened there'); await buttons(pg); check(not await tog(pg, 'foot') and not await pg.evaluate("__etxTest.S.footerShow"), 'the Footer menu goes on the Buttons page')
        await flip(pg, 'audio'); check(await hw(pg, 'SC') == 1, 'Audio off: SC goes to its “no announcement” position'); await pg.click('#strip .key.c2'); check(not await said(pg, 900), 'nothing is said'); await model(pg, 'test'); await sw(pg, 'SC', 0); await pg.wait_for_timeout(150); check(await tog(pg, 'audio', '#mvTestBar'), 'SC up on the Model page: Audio on')
        await said(pg); await pg.click('.mvswk[data-swk="6"]'); check(await said(pg, 900) == ['fm-3'] and await ch(pg, 9) == 100, 'a button pressed on the Model page: announced, CH9 follows'); await buttons(pg); check(await pg.evaluate("__etxTest.S.sim.secs.p0.act[6] === 1"), 'and it is on, on the Buttons page')
        await pg.evaluate("__etxTest.T.setOn('Ail+', true)"); await pg.wait_for_timeout(200); await pg.evaluate("__etxTest.T.setOn('Ail+', false)"); await pg.wait_for_timeout(300); check(await pg.evaluate("__etxTest.S.page") == 1 and await said(pg) == ['0002'], 'the trim that turns the pages turns them on both pages')
        # EDIT: one Footer switch for the two modes and the two pages (0.21.4)
        await pg.click('.m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(150); await flip(pg, 'foot'); check(await hw(pg, 'SF') == 2 and not await said(pg), 'EDIT: the same Footer switch as in TEST, SF held; nothing is said'); await pg.click('.m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(200); check(await tog(pg, 'foot') and await hw(pg, 'SF') == 2, 'TEST: the menu stays shown, SF held'); await flip(pg, 'foot')
        await pg.screenshot(path=str(SHOTS / 'ui35_buttons.png'))

        # ================= a setting changed on one page is seen on the other =================
        await pg.click('.m-edit:visible, #bEdit:visible'); await pg.evaluate("(() => { const {S, change} = __etxTest; S.view = 'page'; S.page = 1; change(c => { c.pages[1].btn[1].outs = ['L30']; }); })()"); await pg.wait_for_timeout(200)
        await model(pg, 'ls'); c30 = await pg.inner_text('[data-key="ls:30"]'); check('EdgeTX Switcher' in c30 and 'L30' in await pg.inner_text('[data-auto-note]'), 'a button now drives L30: the model shows it, added at the next Save')
        await pg.click('#bWrite'); await pg.wait_for_timeout(100); check(await pg.locator('[data-del="30"]').count() == 0 and await pg.locator('[data-del="16"]').count() == 1 and await pg.locator('#mvPending').count() == 0, 'it is not a change of the pilot: no Delete, nothing waiting'); await pg.click('#bRead')
        await pg.click('.mvtab[data-sec=test]'); await pg.wait_for_timeout(150); await pg.click('.mvswk[data-swk="1"]'); await pg.wait_for_timeout(250); check(await pg.locator('.mvlsc.on[data-lsl="30"]').count() == 1, 'TEST: the button lights L30')
        await pg.click('#bUndo'); await pg.wait_for_timeout(300); check(not await pg.evaluate("__etxTest.MV.on") and 'page Boutons' in await pg.inner_text('#toast') and await pg.evaluate("__etxTest.S.cfg.pages[1].btn[1].outs.join()") != 'L30', 'Undo from the Model page: goes back to the Buttons page, where the change was'); await model(pg, 'ls'); check(await pg.locator('[data-key="ls:30"]').count() == 0, 'L30 is gone from the model')
        await buttons(pg); await pg.click('#bRedo'); await pg.wait_for_timeout(200); await model(pg, 'ls'); check(await pg.locator('[data-key="ls:30"]').count() == 1, 'Redo: back')
        # the other way: a mix changed in the model moves the range of the Buttons page, the test goes on
        await buttons(pg); await pg.click('.m-sim:visible, #bTest:visible'); await slide(pg, 4, 100); await flip(pg, 'arm'); await said(pg); await model(pg, 'channels'); await pg.click('#bWrite'); n5 = await pg.locator('[data-gedit^="mix:5:"]').count(); await pg.click('[data-gedit="mix:5:0"]'); w = await pg.locator('#mvGForm input[id]').evaluate_all("e => e.map(x => x.id)"); await pg.click('#mvFormCancel')
        wid = next(x for x in w if 'eight' in x.lower() or x.lower().endswith('w')); await pg.click('[data-gedit="mix:5:0"]'); await pg.fill('#' + wid, '-100'); await pg.press('#' + wid, 'Tab'); await pg.click('#mvFormOk'); await pg.wait_for_timeout(300)
        check(await pg.locator('#mvPending').count() == 1 and await ch(pg, 6) == -100 and await ch(pg, 5) == 100 and await hw(pg, 'SA') == 2, 'CH6 reversed in the model: its value changes at once, still armed, SA where it was'); await buttons(pg); check(await sld(pg, 4) == [-100, 'ANGLE'] and await tog(pg, 'arm'), 'the Buttons page follows'); check(not await said(pg), 'a setting changed is not announced')

        # ================= one Undo / Redo =================
        t = await pg.get_attribute('#bUndo', 'title'); check('CH6' in t and 'Modèle' in t, 'the tip says what Undo will undo: ' + t)
        await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(300); check(await pg.evaluate("__etxTest.MV.on") and await pg.get_attribute('.mvtab.on', 'data-sec') == 'channels' and await pg.locator('#mvPending').count() == 0 and await ch(pg, 6) == 100 and 'CH6' in await pg.inner_text('#toast'), 'Ctrl+Z from the Buttons page: the Model page opens on what is undone')
        await pg.keyboard.press('Control+y'); await pg.wait_for_timeout(300); check(await pg.locator('#mvPending').count() == 1 and await ch(pg, 6) == -100, 'Ctrl+Y: done again'); await pg.click('#bUndo'); await pg.wait_for_timeout(200)
        # several kinds, then back to the start one by one, then forward
        await pg.click('.mvtab[data-sec=ls]'); await pg.click('[data-del="19"]'); await pg.wait_for_timeout(150); await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(200)
        await pg.click('.mvtab[data-sec=radio]'); await pg.click('[data-redit="0"]'); await pg.wait_for_timeout(100); r0 = await pg.evaluate("__etxTest.MV.state.radioText.length"); s1 = pg.locator('#mvGForm select, .mvform select').first; o = await s1.evaluate("e => [...e.options].map(x => x.value).find(v => v !== e.value)"); await s1.select_option(o); await pg.click('#mvFormOk'); await pg.wait_for_timeout(200)
        await pg.click('.mvtab[data-sec=sw]'); q = pg.locator('[data-sww="SA"]'); await q.select_option('down'); await pg.wait_for_timeout(200)
        A = await pg.evaluate("[__etxTest.MV.state.text, __etxTest.MV.state.radioText]"); check(await pg.locator('#mvPending').count() == 1 and '3 ' in await pg.inner_text('#mvPending b'), 'three changes waiting: a logical switch, the radio, a start-up position')
        seen = []
        for _ in range(3): await pg.click('#bUndo'); await pg.wait_for_timeout(200); seen.append(await pg.get_attribute('.mvtab.on', 'data-sec'))
        check(seen == ['sw', 'radio', 'ls'] and await pg.locator('#mvPending').count() == 0 and await pg.evaluate("__etxTest.MV.state.text === __etxTest.MV.state.orig && __etxTest.MV.state.radioText === __etxTest.MV.state.radioOrig"), 'undone one by one, each part shown; the files are as they were')
        for _ in range(3): await pg.click('#bRedo'); await pg.wait_for_timeout(200)
        check(await pg.evaluate("[__etxTest.MV.state.text, __etxTest.MV.state.radioText]") == A, 'redone: exactly the same files')
        # after a Save
        await mv_save(pg); await pg.wait_for_timeout(300); W = await pg.evaluate("[__txt(__trees.SD, 'MODELS/model1.yml'), __txt(__trees.SD, 'RADIO/radio.yml')]"); check(await pg.locator('#mvPending').count() == 0 and 'L30' in str(await pg.evaluate("Object.keys(ETXYAML.obj(ETXYAML.parse(__txt(__trees.SD, 'MODELS/model1.yml')).root).logicalSw).map(x => 'L' + (+x + 1)).join(' ')")), 'saved, L30 written with the rest')
        await pg.click('#bUndo'); await pg.wait_for_timeout(300); check(await pg.locator('#mvPending').count() == 1 and '1 ' in await pg.inner_text('#mvPending b') and await pg.get_attribute('.mvtab.on', 'data-sec') == 'sw', 'Undo after the Save: one change waiting again')
        await pg.click('#bUndo'); await pg.wait_for_timeout(300); await pg.click('#bUndo'); await pg.wait_for_timeout(300); check('3 ' in await pg.inner_text('#mvPending b') and await pg.locator('[data-key="ls:19"]').count() == 1 and await pg.evaluate("(() => { const o = (t) => ETXYAML.obj(ETXYAML.parse(t).root), a = o(__etxTest.MV.state.orig), b = o(__etxTest.MV.state.full); delete a.logicalSw[18]; const l = b.logicalSw[18]; delete b.logicalSw[18]; a.switchWarning = b.switchWarning; return !!l && JSON.stringify(a) === JSON.stringify(b); })()"), 'three steps back: L19 is there again, nothing else moved')
        for _ in range(3): await pg.click('#bRedo'); await pg.wait_for_timeout(300)
        check(await pg.locator('#mvPending').count() == 0 and await pg.evaluate("JSON.stringify(ETXYAML.obj(ETXYAML.parse(__etxTest.MV.state.full).root)) === JSON.stringify(ETXYAML.obj(ETXYAML.parse(__txt(__trees.SD, 'MODELS/model1.yml')).root))"), 'forward again: what was saved, nothing waiting')
        # everything dropped, then taken back; the other model opened forgets
        await pg.click('.mvtab[data-sec=ls]'); await pg.click('[data-del="16"]'); await pg.wait_for_timeout(150); await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(200); D = await pg.evaluate("__etxTest.MV.state.text")
        await pg.click('#mvDropAll'); await pg.wait_for_timeout(200); check(await pg.locator('#mvPending').count() == 0 and await pg.locator('[data-key="ls:16"]').count() == 1, 'everything dropped'); await pg.click('#bUndo'); await pg.wait_for_timeout(200); check(await pg.evaluate("__etxTest.MV.state.text") == D and await pg.locator('#mvPending').count() == 1, 'and taken back by Undo'); await pg.click('#mvDropAll'); await pg.wait_for_timeout(200)
        await pg.click('[data-edit="17"]'); await pg.wait_for_timeout(100); u0 = await pg.evaluate("__etxTest.S.undo.length"); await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(150); check(await pg.evaluate("__etxTest.S.undo.length") == u0 and await pg.locator('#mvNag').count() == 1 and await pg.locator('#mvFormOk').count() == 1, 'Undo waits too while a form is open'); await pg.click('#mvNagCancel')
        n_ = await pg.evaluate("[__etxTest.S.undo.length, __etxTest.S.undo.filter(x => typeof x === 'string').length]"); check(n_[0] > n_[1], 'before another model is put: %d steps, %d of the buttons' % tuple(n_)); await pg.evaluate("t => __etxTest.MV.loadSet(t, __etxTest.MV.state.radioOrig, 'MODELS/model1.yml')", OWN); await pg.wait_for_timeout(200); check(await pg.evaluate("[__etxTest.S.undo.length, __etxTest.S.undo.every(x => typeof x === 'string')]") == [n_[1], True], 'another model put in the set: the steps of the first one are forgotten, those of the buttons stay')
        # a link made on the Buttons page is undone there
        await pg.click('#bUndo'); await pg.wait_for_timeout(200)
        while await pg.is_enabled('#bUndo'): await pg.click('#bUndo'); await pg.wait_for_timeout(150)
        check(not errs, 'no page error: %r' % errs[:2]); await ctx.close()

        LONE = TXT + '\r\n[PAGE]\r\nNAME = SEULS\r\nSW1 = airmode, AIRMODE, L30, GREEN\r\n'
        ctx, pg = await page(b, errs); await start(pg, url, card(txt=LONE)); await pg.click('.m-edit:visible, #bEdit:visible'); await pg.locator('.navitem.page').nth(2).click(); await pg.evaluate("(() => { const {S, change, refresh} = __etxTest; change(c => { c.pages[2].btn[1].outs = ['L31']; }); S.sel = {kind:'btn', n:1}; refresh('all'); })()"); await pg.wait_for_selector('#lkRowBtn')
        await pg.click('#lkRowBtn'); await pg.wait_for_selector('#lkChan'); c0 = 'CH%d' % (int(await pg.input_value('#lkChan')) + 1); await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(400); check(c0 in await pg.inner_text('#lkRow') and await pg.evaluate("__etxTest.MV.dirty"), 'a button linked to %s from the Buttons page' % c0)
        await pg.click('.m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(150); await pg.click('#strip .key.c1'); await pg.wait_for_timeout(300); check(await ch(pg, int(c0[2:])) == 100, 'tested at once: %s at 100 %%' % c0); await pg.click('.m-edit:visible, #bEdit:visible'); await pg.keyboard.press('1'); await pg.wait_for_selector('#lkRow'); await pg.click('#bUndo'); await pg.wait_for_timeout(400)
        check(not await pg.evaluate("__etxTest.MV.on") and c0 not in await pg.inner_text('#lkRow') and not await pg.evaluate("__etxTest.MV.dirty") and await pg.evaluate("__etxTest.S.cfg.pages[2].btn[1].outs.join()") == 'L31', 'undone there: the page stays, only the link is gone'); await pg.click('#bUndo'); await pg.wait_for_timeout(200); check(await pg.evaluate("__etxTest.S.cfg.pages[2].btn[1].outs.join()") == 'L30', 'then the button itself'); await ctx.close()

        # a range of a channel driven by the buttons of a page: the button is pressed, seen from the other page
        BYBTN = re.sub(r'S5 = CH11.*', 'S5 = CH9', TXT).replace('S5 = -100, airmoff,  AIRM_OFF, FRAME, GREEN', 'S5 = -100, airmoff, PID_MIN, FRAME, GREEN\r\nS5 = 0, pidmid, PID_MID, FRAME, AMBER')
        ctx, pg = await page(b, errs); await start(pg, url, card(txt=BYBTN)); check(await sld(pg, 5) == [-100, 'PID_MIN'], 'CH9, driven by SW4 to SW6 of page 1'); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(1000); check(await pg.evaluate('__etxTest.S.page') == 1, 'page 2 shown'); await said(pg)
        await slide(pg, 5, 0); x = await said(pg, 900); check(await sld(pg, 5) == [0, 'PID_MID'] and await pg.evaluate("__etxTest.S.sim.secs.p0.act[5] === 1 && !__etxTest.S.sim.secs.p0.act[4] && __etxTest.S.page === 1") and 'fm-2' in x and 'PID2' in await pg.inner_text('#toast'), 'the range moved from page 2: SW5 of page 1 is pressed, announced and said %r' % x); await model(pg, 'test'); check('0.0 %' in await pg.inner_text('.mvoutrow[data-ch="8"] .mvval') and await pg.locator('.mvoutrow.forced').count() == 0, 'CH9 follows on the Model page, nothing imposed')
        await buttons(pg); await flip(pg, 'arm'); await slide(pg, 5, 100); check(await sld(pg, 5) == [0, 'PID_MID'] and await pg.evaluate("__etxTest.S.sim.secs.p0.act[5] === 1"), 'armed: the buttons are locked, the range comes back'); await ctx.close()

        # the model plays the same announcement by a special function: heard once; another file is played by the model alone
        PLAY = OWN.replace('customFn: \r\n', 'customFn: \r\n   20:\r\n      swtch: "L60"\r\n      func: PLAY_TRACK\r\n      def: "armed,1,1x"\r\n   21:\r\n      swtch: "SD2"\r\n      func: PLAY_TRACK\r\n      def: "hello,1,1x"\r\n', 1); assert PLAY != OWN
        ctx, pg = await page(b, errs); await start(pg, url, card(PLAY))
        # the same name is written in the status table: at every moment of the press it is heard once, said by the special function
        FROM0 = "k => { document.querySelector('#simbar .simtop .btn.small').click(); if (__etxTest.S.armed) return null; __etxTest.T.step(k); document.querySelector('#stagebar [data-tt=arm]').click(); return __etxTest.S.armed; }"
        for k in range(0, 10, 3): r = await pg.evaluate(FROM0, k); check(r, 'started again, %d ms, armed' % (10 * k)); x = await said(pg, 1600); check(x == ['armed'], 'armed, %d ms: heard once %r' % (10 * k, x))
        await flip(pg, 'arm'); check(not await said(pg, 900), 'disarmed: only written in the status table, not said'); await flip(pg, 'arm', w=350); await flip(pg, 'arm', w=350); await flip(pg, 'arm', w=0); x = await said(pg, 700); check(x == ['armed', 'armed'], 'armed, disarmed, armed again at once: each one heard, once %r' % x)
        await model(pg, 'test'); await sw(pg, 'SD', 2); check(await said(pg) == ['hello'], 'SD down on the Model page: the track of the special function'); await ctx.close()

        # ================= touch mode: top bar and trims drawn by the widget follow the model =================
        tt = TXT.replace('[GENERAL]', '[GENERAL]\r\nTOUCH = ON\r\nTRIMS = ON', 1) + '\r\n[TOPBAR]\r\nZONE = PAGE, 1\r\nZONE = VALUE, 2, CH5, ARM\r\nZONE = SWITCH, 2, SA^, SA_UP, GREEN, SA_DN, RED\r\n'
        own = re.sub(r'(trim: \r\n(?:         \d:\r\n            value: -?\d+\r\n            mode: \d+\r\n)+)', lambda m: m.group(1).replace('mode: 31', 'mode: 0'), OWN)
        ctx, pg = await page(b, errs); await start(pg, url, card(own, tt)); v = lambda: pg.evaluate("(({sim}) => [sim.vals.ch5, !!sim.zoneOff[2], sim.trims.join()])(__etxTest.S)"); check(await v() == ['0%', False, '0,0,0,0'], 'touch mode: the zones show the model')
        await flip(pg, 'arm'); await pg.evaluate("__etxTest.zone(2)"); await pg.wait_for_timeout(200); q = await v(); check(q[:2] == ['100%', True] and await hw(pg, 'SA') == 2, 'armed, switch zone touched: CH5 at 100 %%, SA moved %r' % q)
        await model(pg, 'test'); m = pg.locator('[data-trk="0:1"]'); await m.scroll_into_view_if_needed(); bx = await m.bounding_box(); await pg.mouse.move(bx['x'] + 9, bx['y'] + 9); await pg.mouse.down(); await pg.wait_for_timeout(500); await pg.mouse.up(); await pg.wait_for_timeout(200); q = await v(); check(q[2] != '0,0,0,0', 'a trim moved on the Model page: drawn by the widget %s' % q[2]); await ctx.close()

        # ================= the touch mode, asked from the Screens part: one setting for both pages =================
        ctx, pg = await page(b, errs); await start(pg, url); await model(pg, 'scr'); check(await pg.locator('[data-scrtouch], [data-scrapp]').count() == 0, 'reading: no button to change the screen'); await pg.click('#bWrite'); check('mode tactile' in await pg.inner_text('[data-scrtouch="0"]') and await pg.is_disabled('[data-scro="0:1"]') and await pg.is_enabled('[data-scro="1:1"]'), 'screen of the widget: the touch mode offered, its room not to be undone; screen 2 free')
        await pg.click('[data-scrtouch="0"]'); await pg.wait_for_timeout(250); check('App mode' in await pg.inner_text('[data-key="scr:0"]') and 'Quitter' in await pg.inner_text('[data-scrtouch="0"]') and await pg.evaluate("[__etxTest.S.cfg.general.kv.TOUCH.v, !!__etxTest.S.cfg.topbar].join()") == 'ON,true', 'touch mode on: App mode here, TOUCH and a top bar in the file of the buttons')
        await buttons(pg); check(await pg.evaluate("__etxTest.S.cfg.general.kv.TOUCH.v") == 'ON', 'the Buttons page is in touch mode'); await model(pg, 'scr'); await pg.click('[data-scrtouch="0"]'); await pg.wait_for_timeout(250); check('1 x 1' in await pg.inner_text('[data-key="scr:0"]') and 'App mode' not in (await pg.inner_text('[data-key="scr:0"] .mvct')) and not await pg.evaluate("__etxTest.S.cfg.general.kv.TOUCH"), 'left: 1 x 1 again, TOUCH gone')
        await pg.click('#bUndo'); await pg.wait_for_timeout(250); await model(pg, 'scr'); check('App mode' in await pg.inner_text('[data-key="scr:0"] .mvct'), 'undone: touch mode again'); await ctx.close()

        # ================= without a model, the buttons keep their own test =================
        ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_selector('#wNew'); await open_txt(pg, str(TINY)); await pg.wait_for_timeout(500); await pg.evaluate(SAID); await flip(pg, 'arm'); check(await tog(pg, 'arm') and await sld(pg, 1) == [100, 'ARMED'] and not await said(pg) and await pg.evaluate("!__etxTest.T.sim"), 'no model: Armed and the ranges still answer'); await slide(pg, 1, 0); check(not await tog(pg, 'arm'), 'and agree'); await ctx.close()
        check(not errs, 'no page error: %r' % errs[:3]); await b.close()
    srv.shutdown(); print('one tool, two pages OK')
asyncio.run(main())
