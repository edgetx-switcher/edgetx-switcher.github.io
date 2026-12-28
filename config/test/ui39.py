# 0.17: the real radio, plugged in "USB Joystick (HID)" mode, drives the test of the two pages.
# Two editors: the first one plays the radio (its test is driven by hand, its channels are encoded as the firmware encodes them, test/usbpad.js),
# the second one receives them as a gamepad, as Chrome gives it on Windows or on Android.
import asyncio, os, re, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui38.py'), encoding='utf-8').read().split('\nasync def main():')[0], 'ui38.py', 'exec'))
LIB = '() => { ' + open(os.path.join(HERE, 'usbpad.js'), encoding='utf-8').read() + '; window.USBPAD = USBPAD; }'
FAKE = """([kind, late]) => { const d = kind === 'win' ? USBPAD.windows() : USBPAD.android(late, kind === 'and162'); const p = window.__pad = {on:false, d, over:null};
  navigator.getGamepads = () => { if (!p.on) return [null, null, null, null]; const g = d.pad(); return [null, Object.assign(g, {index:1}, p.over || {}), null, null]; }; }"""
HEX = "() => USBPAD.encode(__etxTest.T.sim.state().out)"
STATE = """() => { const { S, T, Usb } = __etxTest, a = {}; for (const [k, x] of Object.entries(S.sim.secs)) a[k] = Object.keys(x.act).filter(n => x.act[n]).join(''); const e = [...document.querySelectorAll('[data-usb]')].filter(x => x.getBoundingClientRect().width).pop();
  return {page:S.page, act:a, armed:S.armed, st:Object.values(S.sim.st).map(v => Math.round(v)), hw:T.sim.state().hw.join(''), out:T.outs(), ana:T.sim.state().ana.slice(0, 4), usb:Usb.state, line:e ? e.innerText.replace(/\\s+/g, ' ') : '', forced:[...T.forced.keys()].filter(T.imposed).map(c => c + 1)}; }"""
JOURNAL = "() => JSON.parse(localStorage.getItem('etxm.log') || '[]').filter(l => l[1] === 'err' && !/ResizeObserver loop/.test(l[2])).map(l => l[2])"   # that one is a notice of the browser (drawn again at the next image), not an error
class Duo:
    async def open(s, b, url, errs, kind='win', late=False, files=None, afiles=None, **o):
        s.ca, s.A = await page(b, errs, **o); s.cb, s.B = await page(b, errs, **o)
        for pg, f in ((s.A, afiles or files), (s.B, files)): await start(pg, url, f or card()); await test_mode(pg); await ev(pg, LIB)
        await ev(s.B, FAKE, [kind, late]); s.run = True; s.task = asyncio.create_task(s.relay()); return s
    async def relay(s):
        while s.run:
            try: await s.B.evaluate('h => window.__pad.d.send(h)', await s.A.evaluate(HEX))
            except Exception: return
            await asyncio.sleep(0.015)
    async def plug(s, on=True): await ev(s.B, "on => { window.__pad.on = on; dispatchEvent(new Event(on ? 'gamepadconnected' : 'gamepaddisconnected')); }", on); await s.B.wait_for_timeout(500)
    async def both(s, ms=700):
        await s.B.wait_for_timeout(ms); a, b = await ev(s.A, STATE), await ev(s.B, STATE)
        for _ in range(9):   # a busy computer: a little more time, never when the two already agree
            if same(a, b): break
            await s.B.wait_for_timeout(200); a, b = await ev(s.A, STATE), await ev(s.B, STATE)
        return a, b
    async def set(s, js): await ev(s.A, "() => { const T = __etxTest.T; %s; __etxTest.run(); }" % js)
    async def close(s, broken=False):
        # an error during the test does not stop it any more: it is in the journal, which must hold none
        for pg in (s.A, s.B): j = await ev(pg, JOURNAL); check(broken or not j, 'the journal holds an error: %r' % j[:2]) if j else None
        s.run = False; await s.task; await s.ca.close(); await s.cb.close()
def same(a, b, tol=14):
    c = lambda v: max(-1024, min(1023, v)); return a['armed'] == b['armed'] and a['st'] == b['st'] and all(abs(c(x) - c(y)) <= tol for x, y in zip(a['out'][:8], b['out'][:8])) and all((x > 0) == (y > 0) for x, y in zip(a['out'][8:], b['out'][8:]))
KEY = lambda pg, n: ev(pg, "n => document.querySelectorAll('#strip .key')[n - 1].click()", n)
STAGE = '#stagebar'; TB = '#mvTestBar'

async def follow(b, url, errs):
    # on a computer: everything the radio sends is seen here, on the two pages, with the right controls
    d = await Duo().open(b, url, errs); await d.plug(); a, c = await d.both(); check(c['usb'] == 'live' and await tog(d.B, 'usb') and 'RadioMaster TX15 commande le test' in c['line'] and 'détectée' in await d.B.inner_text('#toast'), 'plugged in: seen at once, nothing to press (%s)' % c['line'][:60]); check(same(a, c), 'the same state at first')
    for js, hw, w in (("T.sim.setStick('Ail', 700); T.sim.setStick('Ele', -300); T.sim.setStick('Rud', 120)", None, ''), ("T.sim.setSwitch(0, 1)", '1', 'SA− (CH6)'), ("T.sim.setSwitch(0, 2)", '2', 'SA↓ (CH6)'), ("T.sim.setSwitch(2, 2)", None, 'SC↓ (CH8)'), ("T.sim.setSwitch(2, 0)", None, 'SC↑ (CH8)')):
        await d.set(js); a, c = await d.both(); check(same(a, c) and (hw is None or c['hw'][0] == hw) and w in c['line'] and all(abs(x - y) <= 14 for x, y in zip(a['ana'], c['ana'])), '%s → %s' % (js[:44], c['line'][:90]))
    await flip(d.A, 'arm'); a, c = await d.both(900); check(a['armed'] and same(a, c) and 'SE↓ + SF (CH5)' in c['line'] and await tog(d.B, 'arm') and c['hw'][4] == '2' and c['hw'][5] == '0', 'armed on the radio: throttle low, SE down, SF pressed then let go (%s)' % c['line'][:80])
    await d.set("T.sim.setStick('Thr', 900)"); a, c = await d.both(); check(same(a, c) and c['armed'], 'armed, throttle up'); await flip(d.A, 'arm'); a, c = await d.both(); check(not a['armed'] and same(a, c) and 'SE↑ (CH5)' in c['line'], 'disarmed')
    # a button and the arming almost together: the button is found first, the pages answer only while disarmed
    await KEY(d.A, 6); await flip(d.A, 'arm', w=30); a, c = await d.both(1400); check(a['armed'] and same(a, c) and a['act']['p0'] == c['act']['p0'] == '16' and not c['forced'], 'PID3 then armed at once: both found (%s)' % c['line'][:80]); await flip(d.A, 'arm'); await KEY(d.A, 4); a, c = await d.both(1000); check(same(a, c) and not c['armed'] and c['out'][8] <= 0, 'disarmed, PID1')
    # turtle mode: two switches together, one of them held
    await d.set("T.sim.setStick('Thr', -1024); T.sim.setSwitch(1, 2); T.sim.setSwitch(5, 2)"); a, c = await d.both(2200); check(same(a, c) and a['out'][6] == 1024 and c['hw'][1] + c['hw'][5] == '22', 'turtle: SB and SF held (%s)' % c['line'][:80]); await d.set("T.sim.setSwitch(5, 0); T.sim.setSwitch(1, 0)"); a, c = await d.both(); check(same(a, c) and c['out'][6] == 0, 'turtle off')
    # a button of the pages, found by its channel: the page of the radio is shown
    await ev(d.B, "() => { const S = __etxTest.S; S.page = 1; __etxTest.refresh('all'); }"); await KEY(d.A, 6); a, c = await d.both(); check(a['act']['p0'] == c['act']['p0'] == '16' and c['page'] == 0 and 'PID3 (page 1) (CH9)' in c['line'].replace('Page', 'page'), 'SW6 pressed on the radio: PID3, and its page shown (%s)' % c['line'][:90])
    await model(d.B, 'test'); await d.set("T.sim.setSwitch(0, 1); T.sim.setStick('Ail', -640)"); a, c = await d.both(); r = await ev(d.B, "() => { const q = s => document.querySelector(s); return {ail:+q('#mvLive input[data-key=Ail]').value, sa:[0, 1, 2].filter(p => q('[data-swb=\"0:' + p + '\"]').classList.contains('on')), ch:q('#mvLive [data-ch=\"0\"] .mvval').textContent, tg:q('#mvTestBar [data-tt=usb]').checked, n:document.querySelectorAll('#mvTestBar [data-usb]').length}; }")
    check(same(a, c) and abs(r['ail'] + 62) <= 2 and r['sa'] == [1] and r['ch'].startswith('-6') and r['tg'] and r['n'] == 1 and 'commande le test' in c['line'], 'Model page: sticks, switches and channels follow %r' % r); await d.close()

async def phone(b, url, errs):
    # Chrome on Android: plugged in before the page: the channels not heard of are named, then come one by one
    for kind in ('and', 'and162'):
        d = await Duo().open(b, url, errs, kind=kind, late=True, viewport={'width':360, 'height':780}); await ev(d.B, "() => { window.__pad.on = true; dispatchEvent(new Event('gamepadconnected')); }"); await d.B.wait_for_timeout(400); c = await ev(d.B, STATE); check(c['usb'] == 'still' and 'Bougez un manche' in c['line'], '%s: plugged in, nothing received yet: said (%s)' % (kind, c['line'][:70]))
        await d.set("T.sim.setStick('Ail', 500)"); a, c = await d.both(); check(c['usb'] == 'live' and 'Pas encore reçues : CH2, CH3, CH4, CH5, CH6, CH7, CH8' in c['line'].replace('\u00a0', ' ') and abs(c['out'][0] - a['out'][0]) <= 14, 'one stick moved: the rest is named (%s)' % c['line'][-150:])
        await d.set("for (const n of ['Rud', 'Ele', 'Thr']) T.sim.setStick(n, 600); T.sim.setSwitch(0, 2); T.sim.setSwitch(2, 2); T.sim.setSwitch(3, 2)"); await d.B.wait_for_timeout(500); await d.set("for (const n of ['Rud', 'Ele']) T.sim.setStick(n, 0); T.sim.setStick('Thr', -1024); T.sim.setSwitch(2, 0)"); await d.B.wait_for_timeout(300); await flip(d.A, 'arm'); a, c = await d.both(); check(same(a, c) and a['armed'] and c['armed'], 'then sticks, switches and arming follow'); check('CH7' in c['line'] and 'CH5' not in c['line'].split('reçues')[-1], 'only CH7 is left (%s)' % c['line'][-110:])
        await flip(d.A, 'arm'); await d.B.wait_for_timeout(400); await d.set("T.sim.setSwitch(1, 2); T.sim.setSwitch(5, 2)"); await d.B.wait_for_timeout(500); await d.set("T.sim.setSwitch(5, 0); T.sim.setSwitch(1, 0)"); a, c = await d.both(); check(same(a, c) and 'reçues' not in c['line'], 'every channel received: no more warning')
        await d.B.click('[data-usb] .linkbtn'); x = await d.B.inner_text('.dlg'); check(('CH11' in x and 'ne transmet pas' in x) == (kind == 'and') and 'CH24–CH32' in x, '%s: what this phone cannot give is told' % kind); await d.B.keyboard.press('Escape'); w = await ev(d.B, "document.documentElement.scrollWidth <= innerWidth"); check(w, 'nothing wider than the phone'); await d.close()

async def hand(b, url, errs):
    # what the radio drives cannot be moved here; what it does not send can
    d = await Duo().open(b, url, errs); await d.plug(); await d.B.wait_for_timeout(400); m = await ev(d.B, "() => [...document.querySelectorAll('.kn.nousb')].map(e => e.textContent)"); check(m == ['SW1', 'SW2', 'SW3', 'SW4', 'SW5'] and 'Numéro en pointillés' in (await ev(d.B, STATE))['line'], 'the buttons the radio does not report are marked %r' % m)
    for what, act in (('Armed', lambda: flip(d.B, 'arm')), ('the slider of CH6', lambda: ev(d.B, "() => { const e = document.querySelector('#simbar input[data-st=\"4\"]'); e.value = 100; e.dispatchEvent(new Event('input', {bubbles:true})); }")), ('PID3', lambda: KEY(d.B, 6))):
        await ev(d.B, "() => { document.querySelector('#toast').textContent = ''; }"); await d.B.wait_for_timeout(4100); await act(); a, c = await d.both(500); check(same(a, c) and a['act'] == c['act'] and a['hw'][0] == c['hw'][0] and 'bougez la commande sur la radio' in await d.B.inner_text('#toast'), '%s: refused, and said' % what)
    now = await ev(d.B, "() => { document.querySelectorAll('#strip .key')[5].click(); return [__etxTest.S.sim.secs.p0.act[6] || 0, __etxTest.T.sim.state().out[8] > 0]; }"); check(now == [0, False], 'refused at once: never shown, not even for a moment %r' % now)
    bx = await ev(d.B, "() => { const r = document.querySelector('#simbar canvas[data-gim=r]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"); await d.B.mouse.move(*bx); await d.B.mouse.down(); await d.B.mouse.move(bx[0] + 25, bx[1]); await d.B.mouse.up(); a, c = await d.both(400); check(same(a, c) and abs(c['ana'][3]) <= 14, 'a stick dragged here goes back where the radio has it')
    await KEY(d.B, 2); a, c = await d.both(400); check(c['act']['p0'] == '24' and a['act']['p0'] == '14' and same(a, c), 'PWR2, that the radio does not report: pressed here'); 
    await d.B.click('#simbar .pgarrow:last-child'); a, c = await d.both(400); check(c['page'] == 1 and same(a, c), 'the page is turned here'); await flip(d.B, 'foot'); a, c = await d.both(400); check(same(a, c) and await ev(d.B, '__etxTest.S.footerShow'), 'the Footer menu is opened here'); await flip(d.B, 'foot'); await d.B.click('#simbar .simtop .btn.small'); a, c = await d.both(); check(same(a, c) and c['usb'] == 'live', 'Reset: the radio puts everything back')
    await model(d.B, 'test')
    p0 = (await ev(d.B, STATE))['page']
    for k, pg in (('3:1', 1 - p0), ('3:0', p0)): await d.B.dispatch_event('[data-trk="%s"]' % k, 'pointerdown'); await d.B.wait_for_timeout(150); await d.B.dispatch_event('[data-trk="%s"]' % k, 'pointerup'); a, c = await d.both(400); check(c['page'] == pg and same(a, c), 'the trim T1 pressed here turns the pages, as the file says (%d → %d)' % (p0, c['page']))
    await buttons(d.B)
    await flip(d.B, 'usb'); await flip(d.B, 'arm'); a, c = await d.both(400); check(c['usb'] == 'off' and c['armed'] and not a['armed'] and c['line'] == '' and not await ev(d.B, "document.querySelectorAll('.kn.nousb').length"), 'Radio turned off: the test is ours again'); await d.plug(False); await d.plug(); check(not await tog(d.B, 'usb'), 'turned off by hand: it stays off'); await flip(d.B, 'usb'); a, c = await d.both(900); check(c['usb'] == 'live' and same(a, c), 'turned on: it follows again'); await d.close()

async def marks_(b, url, errs):
    # a button alone whose output leads to no channel the radio sends: marked; in the Model page too
    t2 = TXT.replace('LED_ON,   -,', 'LED_ON,   L40,'); assert t2 != TXT; f = card(); f['SCRIPTS/SWPAGE/TinyWhoop.txt'] = t2; d = await Duo().open(b, url, errs, files=f); await d.plug(); await d.B.click('#simbar .pgarrow:last-child'); await d.B.wait_for_timeout(500)
    m = await ev(d.B, "() => [...document.querySelectorAll('.kn.nousb')].map(e => e.textContent)"); u = await ev(d.B, "() => [...document.querySelectorAll('.kn')].length"); check(m == ['SW1', 'SW2', 'SW3', 'SW4', 'SW5', 'SW6'] and u == 6, 'page 2: no button reaches a channel %r' % m); await d.B.click('#simbar .pgarrow:first-child'); await model(d.B, 'test'); await d.B.wait_for_timeout(500); m = await ev(d.B, "() => [...document.querySelectorAll('#mvSwitcher .mvswk.nousb')].map(e => e.dataset.swk)"); check(m[:5] == ['1', '2', '3', '4', '5'] and '6' not in m, 'Model page: the same buttons %r' % m); await d.close()

async def power(b, url, errs):
    # power buttons that write global variables read by the throttle line: known only when the stick goes where another button cannot
    d = await Duo().open(b, url, errs, files=card(model=rd('tinywhoop_20261213.yml'))); await d.plug(); await d.set("T.sim.setStick('Thr', -1024)"); await KEY(d.A, 3); a, c = await d.both(); check(same(a, c) and a['act']['p0'] == '34' and c['act']['p0'] == '14', 'PWR3 on the radio, throttle low: nothing tells it')
    await d.set("T.sim.setStick('Thr', 1024)"); a, c = await d.both(1200); check(same(a, c) and c['act']['p0'] == '34' and abs(c['ana'][a['ana'].index(1024)] - 1024) <= 14, 'full throttle: PWR3 is found (%s)' % c['line'][:80])
    await KEY(d.B, 1); a, c = await d.both(400); check(c['act']['p0'] == '34' and 'bougez la commande' in await d.B.inner_text('#toast'), 'PWR1 here: refused, the stick could not give this value'); await d.set("T.sim.setStick('Thr', -400)"); await d.B.wait_for_timeout(500); await KEY(d.B, 2); a, c = await d.both(500); check(same(a, c) and c['act']['p0'] == '24', 'throttle lower: PWR2 can be pressed here, the stick moves so that the channel stays'); await d.close()

HEAR = """() => { const w = window.__heard = [], S = __etxTest.Snd, b = S.buffer.bind(S), n = S.tone.bind(S); S.buffer = p => { w.push(p.split('/').pop()); return b(p); }; S.tone = pl => { if (!__etxTest.Usb.silent()) w.push('bip' + pl.list.length); return n(pl); }; }"""
async def sound(b, url, errs):
    # the editor plays what the radio plays, once each, whatever has been moved before it was plugged in; it may be told not to
    m = sfb(OWN, ('SA2', 'PLAY_SOUND', 'Bp2,1,1x'), ('SA1', 'PLAY_TRACK', 'piste,1,1x'), ('SB2', 'PLAY_TRACK', 'autre,1,1x'), ('L60', 'PLAY_TRACK', 'armed,1,!1x'), ('!L60', 'PLAY_TRACK', 'disarm,1,!1x'), ('SA2', 'PLAY_TRACK', 'mdv_acro,1,!1x')); m = re.sub(r'(?m)^beepANACenter: .*?(\r?)$', r'beepANACenter: 2\1', m); assert 'beepANACenter: 2' in m; d = await Duo().open(b, url, errs, files=card(model=m))
    for pg in (d.A, d.B): await pg.mouse.click(5, 400); await ev(pg, HEAR)
    heard = lambda pg: ev(pg, "() => window.__heard.splice(0)")
    await d.set("T.sim.setSwitch(0, 1); T.sim.setSwitch(1, 2); T.sim.setStick('Thr', -1024)"); await KEY(d.A, 6); await flip(d.A, 'arm'); await d.A.wait_for_timeout(1200); a = await heard(d.A); check(len(a) >= 4 and 'piste.wav' in a and 'autre.wav' in a, 'played by the radio before it is plugged in %r' % a)
    await d.plug(); a, c = await d.both(2500); h2 = await heard(d.B); check(same(a, c) and a['armed'] and c['act']['p0'][-1] == '6' and c['page'] == 0 and not h2, 'plugged in with switches, a button and the arming already moved: found without a sound %r' % h2)
    for what, act, must in (('disarmed', lambda: flip(d.A, 'arm'), True), ('SB up', lambda: d.set("T.sim.setSwitch(1, 0)"), False), ('PID1', lambda: KEY(d.A, 4), True), ('PID3', lambda: KEY(d.A, 6), True), ('SA down: a beep and a track', lambda: d.set("T.sim.setSwitch(0, 2)"), True), ('SA middle: a track', lambda: d.set("T.sim.setSwitch(0, 1)"), True), ('SB down: a track, but no channel tells it', lambda: d.set("T.sim.setSwitch(1, 2)"), None), ('SB up again', lambda: d.set("T.sim.setSwitch(1, 0)"), False), ('elevator', lambda: d.set("T.sim.setStick('Ele', 500)"), False), ('elevator at its centre: a beep', lambda: d.set("T.sim.setStick('Ele', 0)"), True), ('armed', lambda: flip(d.A, 'arm'), True), ('throttle', lambda: d.set("T.sim.setStick('Thr', 300)"), False), ('disarmed again', lambda: flip(d.A, 'arm'), True)):
        await act(); a, c = await d.both(1900); x, y = await heard(d.A), await heard(d.B); check(same(a, c) and ((sorted(x) == sorted(y) and bool(x) == must) if must is not None else (x and not y)), '%s: the same sounds on the radio and here %r %r' % (what, x, y))
    await d.B.click('#simbar .simtop .btn.small'); a, c = await d.both(2000); h2 = await heard(d.B); check(same(a, c) and c['act']['p0'][-1] == '6' and not h2, 'Reset: what the radio holds is found again without a sound %r' % h2)
    await d.plug(False); await d.set("T.sim.setSwitch(0, 0)"); await d.B.wait_for_timeout(400); await d.plug(); await d.B.wait_for_timeout(1500); await d.plug(False); await d.set("T.sim.setSwitch(0, 1)"); await d.B.wait_for_timeout(400); await d.plug(); a, c = await d.both(1500); h2 = await heard(d.B); check(same(a, c) and c['hw'][0] == '1' and not h2, 'one switch moved while it was unplugged: found without a sound %r' % h2); await d.set("T.sim.setSwitch(0, 2)"); await d.both(1200); check(sorted(await heard(d.B)) == ['bip1', 'mdv_acro.wav'], 'then heard as before'); await heard(d.A)
    # turned off in Details: silent, the loudspeaker still flashes and tells why
    await d.set("T.sim.setSwitch(0, 0)"); await d.both(700); await d.B.click('[data-usb] .linkbtn'); on = await ev(d.B, "document.querySelector('.dlg input.tog').checked"); await d.B.click('.dlg input.tog'); await d.B.keyboard.press('Escape'); await heard(d.B)
    r = await beeps(d.B, lambda: d.set("T.sim.setSwitch(0, 2)"), 1000); check(on and r['n'] == 1 and r['osc'] == 0 and not await heard(d.B) and 'SF1 · Play sound Bp2' in await tip(d.B), 'told not to: silent, the loudspeaker flashes %r' % r)
    await d.set("T.sim.setStick('Ele', 500)"); await d.B.wait_for_timeout(400); r = await beeps(d.B, lambda: d.set("T.sim.setStick('Ele', 0)"), 700); check(r['n'] == 1 and r['osc'] == 0 and 'Ele au centre' in (await tip(d.B)), 'a stick back at its centre: flash only %r' % r); check(await ev(d.B, "JSON.parse(localStorage.getItem('etxm.prefs')).usbSound") is False, 'the choice is kept'); await d.close()

async def plug(b, url, errs):
    # waiting, unplugged, other browsers, another model on the radio, EDITION, no model
    d = await Duo().open(b, url, errs); check(not await tog(d.B, 'usb') and (await ev(d.B, STATE))['line'] == '', 'no radio: nothing is said'); await flip(d.B, 'usb'); c = await ev(d.B, STATE); check(c['usb'] == 'wait' and 'Joystick USB (HID)' in c['line'], 'turned on without a radio: what to do (%s)' % c['line'][:80]); await flip(d.B, 'arm'); check((await ev(d.B, STATE))['armed'], 'meanwhile the test goes on by hand'); await d.plug(); a, c = await d.both(); check(c['usb'] == 'live' and same(a, c) and not c['armed'], 'plugged in: the radio takes over')
    await d.plug(False); c = await ev(d.B, STATE); check(c['usb'] == 'wait' and not c['forced'], 'unplugged: waits again'); await d.plug()
    for over, st, word in (({'axes':[0.1] * 4, 'buttons':[{'pressed':False, 'value':0}] * 17}, 'few', 'version 156'), ({'axes':[0.1] * 9}, 'other', 'Classique'), ({'id':'Xbox Controller (Vendor: 045e Product: 02fd)'}, 'wait', 'En attente')):
        await ev(d.B, 'o => { window.__pad.over = o; }', over); await d.B.wait_for_timeout(300); c = await ev(d.B, STATE); check(c['usb'] == st and word in c['line'], '%s: %s' % (st, c['line'][:90]))
    await ev(d.B, '() => { window.__pad.over = null; }'); await d.B.wait_for_timeout(400)
    await ev(d.B, "() => { __etxTest.S.mode = 'edit'; __etxTest.refresh('all'); }"); await d.B.wait_for_timeout(300); g = await ev(d.B, "() => { const e = document.querySelector('#stagebar [data-tt=usb]'); return [getComputedStyle(e).visibility, document.querySelectorAll('#stagebar [data-usb]').length]; }"); check(g == ['hidden', 0], 'EDITION: its place is kept, empty %r' % g); await d.set("T.sim.setSwitch(0, 2)"); await d.B.wait_for_timeout(300); await test_mode(d.B); a, c = await d.both(); check(same(a, c) and c['usb'] == 'live', 'back in TEST: it follows'); await d.close()
    # the radio flies another version of the model: the values are right all the same, and it is said
    m2 = re.sub(r'srcRaw: "?SA"?', 'srcRaw: "MIN"', sfb(OWN, ('L60', 'PLAY_TRACK', 'armed,1,!1x')), count=1); assert m2.count('"MIN"') > OWN.count('"MIN"'); d = await Duo().open(b, url, errs, files=card(model=m2), afiles=card()); await ev(d.B, HEAR); await d.B.mouse.click(5, 400); await d.plug(); await d.set("T.sim.setSwitch(0, 2)"); await d.B.wait_for_timeout(600); a, c = await d.both(900); lab = await ev(d.B, "() => { const e = document.querySelector('#simbar input[data-st=\"4\"]').parentElement; return [e.classList.contains('forced'), e.querySelector('b').textContent]; }"); check(c['forced'] == [6] and 'CH6' in c['line'] and '« TinyWhoop »' in c['line'].replace('\u00a0', ' ') and lab[0] and a['st'] == c['st'], 'another model on the radio: shown as received, and said (%s) %r' % (c['line'][-170:], lab)); await d.B.wait_for_timeout(900); await ev(d.B, '() => { window.__heard.length = 0; }'); await flip(d.A, 'arm'); await d.both(1200); check('armed.wav' in await ev(d.B, 'window.__heard'), 'and the announcements are heard all the same'); await d.close()

async def alone(b, url, errs):
    # a page that may not read a gamepad; a buttons file without its EdgeTX model; a report ready to be copied
    ctx, pg = await page(b, errs); await start(pg, url); await test_mode(pg); await ev(pg, "() => { navigator.getGamepads = () => { throw new DOMException('blocked', 'SecurityError'); }; }"); await flip(pg, 'usb'); await pg.wait_for_timeout(300); c = await ev(pg, STATE); check(c['usb'] == 'denied' and 'edgetx-switcher.github.io' in c['line'], 'a page without the right to read a gamepad: where to go (%s)' % c['line'][:120]); await ctx.close()
    ctx, pg = await page(b, errs); await pg.goto(url); await pg.wait_for_selector('#wPlace'); await pg.click('.choice:has-text("exemple")'); await pg.wait_for_selector('#bMode:not([hidden])'); await pg.wait_for_timeout(300); await test_mode(pg); await flip(pg, 'usb'); await pg.wait_for_timeout(300); e = await ev(pg, "() => [__etxTest.Usb.state, document.querySelector('[data-usb]').innerText]"); check(e[0] == 'nomodel' and 'modèle EdgeTX' in e[1], 'no EdgeTX model: said (%s)' % e[1][:80].replace('\n', ' ')); await ctx.close()
    d = await Duo().open(b, url, errs); await d.plug(); await d.B.click('[data-usb] .linkbtn'); x = (await d.B.inner_text('.dlg')).replace(' ', ' '); check('8 axes · 24 buttons' in x and 'Page 1 : PWR1, PWR2, PWR3, PID1, PID2' in x and 'hélices' in x and 'ne transmet pas' not in x, 'Details: how to, what is sent, what is not'); await d.B.keyboard.press('Escape'); a = await ev(d.B, '__etxTest.Usb.about()'); check('live · RadioMaster TX15 Joystick (Vendor: 1209 Product: 4f54) · 8 axes · 24 buttons · CH 1,2,3' in a, 'in the problem report: %s' % a[:90]); await d.close()

async def layout(b, url, errs):
    # 12 widths, two languages, large text: the switch stays in line on the two pages, nothing is cut or wider than the window
    BOX = "(id) => { const bar = document.querySelector(id), r = e => e.getBoundingClientRect(), l = [...bar.children].filter(e => r(e).width).map(e => [e.className.slice(0, 18), Math.round(r(e).left), Math.round(r(e).right), Math.round(r(e).top), Math.round(r(e).bottom)]), B = r(bar), hit = []; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (l[i][1] < l[j][2] - 1 && l[j][1] < l[i][2] - 1 && l[i][3] < l[j][4] - 1 && l[j][3] < l[i][4] - 1) hit.push([l[i][0], l[j][0]]); const m = bar.querySelector('.usbmain'); return {hit, out:l.filter(x => x[2] > B.right + 1), wide:document.documentElement.scrollWidth > innerWidth, cut:[...m.children].some(e => r(e).right > r(m).right + 1), rows:new Set([...bar.children].filter(e => r(e).width && !e.dataset.usb && !e.classList.contains('sp')).map(e => Math.round((r(e).top + r(e).height / 2) / 14))).size}; }"
    for loc in ('fr', 'en'):
        for big in (False, True):
            d = Duo(); d.ca, d.A = await page(b, errs, loc, viewport={'width':1300, 'height':850}); d.cb, d.B = await page(b, errs, loc, viewport={'width':1300, 'height':850}); await d.cb.add_init_script(PREF(big=big))
            for pg in (d.A, d.B): await start(pg, url); await test_mode(pg); await ev(pg, LIB)
            await ev(d.B, FAKE, ['win', False]); d.run = True; d.task = asyncio.create_task(d.relay()); await d.plug(); await d.set("T.sim.setSwitch(0, 1)"); await d.B.wait_for_timeout(500); bad = []
            for w in (1920, 1500, 1366, 1100, 900, 780, 640, 412, 390, 360, 320):
                await d.B.set_viewport_size({'width':w, 'height':850}); await buttons(d.B); await d.B.wait_for_timeout(200); x = await ev(d.B, BOX, STAGE); await model(d.B, 'test'); await d.B.wait_for_timeout(200); y = await ev(d.B, BOX, TB)
                for n, o in (('Boutons', x), ('Modèle', y)):
                    if o['hit'] or o['out'] or (o['wide'] and w > 320) or o['cut'] or (o['rows'] > 1 and w >= 390 and not big): bad.append((w, n, o))
            tx = (await ev(d.B, STATE))['line']; check(not bad and ('drives the test' in tx if loc == 'en' else 'commande le test' in tx), '%s%s: 11 widths, nothing overlaps, one row from 390 %r' % (loc, ', large text' if big else '', bad[:2])); await d.close()

async def main():
    url, srv = serve_dist(); errs = []; todo = sys.argv[1:] or ['follow', 'phone', 'hand', 'marks_', 'power', 'sound', 'plug', 'alone', 'layout']
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n in todo: await globals()[n](b, url, errs)
        check(not errs, 'no page error: %r' % errs[:3]); await b.close()
    srv.shutdown(); print('0.17.1 OK')
if __name__ == '__main__': asyncio.run(main())
