# 0.16.1:
#  - the loudspeaker of the beeps, on both pages: one flash per beep, heard as on the radio, its reason told; voice files of the card; radio without sounds;
#  - the timers of the model run in the test (top bar);
#  - Model page: Read / Write beside the name of the model, the other buttons in the order of the Buttons page.
import asyncio, base64, re, struct, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ui37.py'), encoding='utf-8').read().split('\nasync def main():')[0]
exec(compile(src, 'ui37.py', 'exec'))
F = lambda i, sw, f, d: '   %d:\r\n      swtch: "%s"\r\n      func: %s\r\n      def: "%s"\r\n' % (i, sw, f, d)
def sfb(m, *l): return re.sub(CUT, lambda x: 'customFn: \r\n' + ''.join(F(i, *q) for i, q in enumerate(l)) + F(len(l), 'ON', 'PLAY_SCRIPT', 'swpage,1,On'), m)
def timers(m, **k):
    d = dict(start=0, swtch='"NONE"', value=0, mode='OFF', countdownBeep=0, minuteBeep=0, persistent=0, countdownStart=0, showElapsed=0, extraHaptic=0, name='""'); d.update(k)
    q = 'timers: \r\n   0:\r\n' + ''.join('      %s: %s\r\n' % (a, b) for a, b in d.items()); assert 'timers:' not in m; return re.sub(r'(?m)^telemetryProtocol:', lambda x: q + x.group(0), m, count=1)
# watched in the page: when the light goes on and off, and every oscillator started
SPY = """() => { const W = window.__bip = {on:[], off:[], osc:[]}; const e = document.querySelector('[data-bip]'); let was = e.classList.contains('lit');
  W.obs = new MutationObserver(() => { const b = document.querySelector('[data-bip]'), n = b && b.classList.contains('lit'); if (n !== was){ was = n; (n ? W.on : W.off).push(performance.now()); } }); W.obs.observe(document.body, {subtree:true, attributes:true, attributeFilter:['class']});
  if (!window.__oscSpy){ window.__oscSpy = 1; const s = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function(t){ window.__bip.osc.push([Math.round(this.context.currentTime * 1000), Math.round(t * 1000)]); return s.apply(this, arguments); }; } }"""
async def beeps(pg, act, ms=900):
    await ev(pg, SPY); await act(); await pg.wait_for_timeout(ms); return await ev(pg, "() => { const w = window.__bip; w.obs.disconnect(); const off = w.off.filter(x => x > (w.on[0] || 0)); return {n:w.on.length, long:off.map((x, i) => Math.round(x - w.on[i])), osc:w.osc.length, lit:document.querySelector('[data-bip]').classList.contains('lit')}; }")
sw = lambda pg, n, p: ev(pg, "([n, p]) => { const T = __etxTest.T; T.sim.setSwitch(T.sim.model.swNames.indexOf(n), p); __etxTest.run(); }", [n, p])
tip = lambda pg: ev(pg, "document.querySelector('[data-bip]').title")
SND = (('SA2', 'PLAY_SOUND', 'Bp2,1,1x'), ('SB2', 'PLAY_SOUND', 'Robt,1,1x'), ('SE2', 'PLAY_SOUND', 'Wrn1,1,1x'), ('SD2', 'PLAY_SOUND', 'Bp1,0,1x'), ('SB1', 'PLAY_TRACK', 'piste,1,1x'), ('ON', 'PLAY_SOUND', 'Tada,1,1x'))

WAV = {'b64':base64.b64encode(b'RIFF' + struct.pack('<I', 36 + 3200) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, 16000, 32000, 2, 16) + b'data' + struct.pack('<I', 3200) + b'\0' * 3200).decode()}
async def start(pg, url, files=None):   # as in ui35, but the sounds are really played
    await pg.goto(url); await pg.wait_for_selector('#wPlace'); await pg.wait_for_timeout(400); await place_with(pg, 'SD', files or card())

async def bips(b, url, errs):
    m = sfb(OWN, *SND); ctx, pg = await page(b, errs); await start(pg, url, card(model=m)); await ev(pg, "() => { __etxTest.S.mode = 'edit'; __etxTest.refresh('all'); }"); await pg.wait_for_timeout(200)
    pos = lambda: ev(pg, "() => { const r = e => e.getBoundingClientRect(), vis = s => [...document.querySelectorAll(s)].filter(x => x.getBoundingClientRect().width).pop(), a = r(vis('[data-tt=arm]')), e = vis('[data-bip]'), b = r(e); return [Math.round(a.right), Math.round(b.left), Math.round(Math.abs(a.top + a.height / 2 - b.top - b.height / 2)), getComputedStyle(e).visibility, e.parentElement.innerText.trim()]; }")
    p0 = await pos(); check(p0[3] == 'hidden', 'EDITION: its place is kept, empty'); await test_mode(pg); p = await pos(); check(p[3] == 'visible' and 0 < p[1] - p[0] < 24 and p[2] <= 1 and p[4] == 'Bips' and p[:2] == p0[:2], 'Buttons page: right of Armed, on its line %r' % p)
    await pg.mouse.click(5, 400)   # a first click: the browser allows the sound
    r = await beeps(pg, lambda: pg.wait_for_timeout(1)); check(r['n'] == 0 and not r['lit'] and 'Aucun bip' in await tip(pg), 'grey while nothing beeps; a sound of the start of the model is not played when the page opens')
    for where in ('Buttons', 'Model'):
        if where == 'Model': await model(pg, 'test'); p = await pos(); check(p[3] == 'visible' and 0 < p[1] - p[0] < 24 and p[2] <= 1, 'Model page: right of Armed too %r' % p)
        for s_, n, w in (('SA', 1, 'SF1 · Play sound Bp2 (1 bip)'), ('SE', 3, 'SF3 · Play sound Wrn1 (3 bips)'), ('SB', 6, 'SF2 · Play sound Robt (6 bips)')):
            r = await beeps(pg, lambda: sw(pg, s_, 2), 1700); f = r['n']; check(f == n and r['osc'] == n and not r['lit'] and min(r['long']) >= 60 and w in await tip(pg), '%s page, %s: %d beep(s) heard, %d flash(es) of %r ms, and why (%s)' % (where, s_, r['osc'], f, r['long'], (await tip(pg)).split('\n')[1]))
            r = await beeps(pg, lambda: sw(pg, s_, 0), 300); check(r['n'] == 0, '%s off: silent' % s_)
        r = await beeps(pg, lambda: sw(pg, 'SD', 2), 400); check(r['n'] == 0 and r['osc'] == 0, 'a function turned off: silent'); await sw(pg, 'SD', 0)
    await pg.click('#mvTestBar [data-bip]'); await pg.wait_for_timeout(150); check('6 bips' in await pg.inner_text('#toast'), 'touched: the last beep, in words')
    # the mix warnings of the user's model (0.16.1: the beeps he hears): the buzzer on SC, one beep every 4 s, the channel named
    r = await beeps(pg, lambda: sw(pg, 'SC', 2), 8600); check(r['n'] == r['osc'] and r['n'] in (2, 3) and 'avertissement de mixage, CH8 BUZZER (1 bip)' in await tip(pg), 'mix warning: one beep every 4 s while the buzzer is on (%d in 8.6 s, %s)' % (r['n'], (await tip(pg)).split('\n')[1])); await sw(pg, 'SC', 0)
    # the announcements switch of the pages (MUTE) does not cut the radio's own beeps; the sound setting of the editor cuts the sound, not the light
    await flip(pg, 'audio', '#mvTestBar'); await pg.wait_for_timeout(300); check(await ev(pg, '__etxTest.S.muted') and not await tog(pg, 'audio', '#mvTestBar'), 'Audio turned off'); await ev(pg, "() => { window.__play = []; const S = __etxTest.Snd, p = S.play.bind(S); S.play = (x) => { window.__play.push(x.path || 'tone'); return p(x); }; }"); await sw(pg, 'SB', 1); await pg.wait_for_timeout(250); pl = await ev(pg, 'window.__play'); check(len(pl) == 1 and pl[0].endswith('/piste.wav'), 'announcements cut: a Play track of the model stays, as on the radio %r' % pl); await sw(pg, 'SB', 0); r = await beeps(pg, lambda: sw(pg, 'SA', 2)); check(r['n'] == 1 and r['osc'] == 1, 'announcements cut: the beep stays, as on the radio'); await sw(pg, 'SA', 0)
    await pg.click('#mvRestart'); await pg.wait_for_timeout(300); check('Aucun bip' in await tip(pg), 'Reset: forgotten'); await ctx.close()
    ctx, pg = await page(b, errs); await ctx.add_init_script(PREF(sounds=False)); await start(pg, url, card(model=m)); await test_mode(pg); await pg.mouse.click(5, 400); r = await beeps(pg, lambda: sw(pg, 'SE', 2), 1000); check(r['n'] == 3 and r['osc'] == 0, 'sounds off in the editor: three flashes, no sound %r' % r); await ctx.close()
    # the radio set to be quiet: crossed out, and why
    for md, word in (('mode_quiet', 'ni bip, ni annonce'), ('mode_alarms', 'que les alertes')):
        q = re.sub(r'(?m)^beepMode: [^\r\n]*', 'beepMode: ' + md, RADIO); assert md in q; ctx, pg = await page(b, errs); await start(pg, url, card(model=m, radio=q)); await test_mode(pg); r = await beeps(pg, lambda: sw(pg, 'SE', 2), 600)
        check(r['n'] == 0 and r['osc'] == 0 and word in await tip(pg) and await ev(pg, "() => { const e = document.querySelector('[data-bip]'); return e.classList.contains('off') && getComputedStyle(e.querySelector('.no')).opacity === '1'; }"), '%s: crossed out, silent, and said' % md); await ctx.close()

async def trims_(b, url, errs):
    # trims: beeps, one flash at a time while the button is kept; the voice file of the card replaces the beep, as on the radio
    m = re.sub(r'(?m)^(\s+mode: )31(\r?)$', r'\g<1>0\2', OWN); assert m != OWN
    for voice in (False, True):
        f = card(model=m); 
        if voice: f['SOUNDS/fr/SYSTEM/midtrim.wav'] = WAV; f['SOUNDS/en/SYSTEM/midtrim.wav'] = WAV
        ctx, pg = await page(b, errs); await start(pg, url, f); await model(pg, 'test'); await pg.mouse.click(5, 400); await pg.wait_for_timeout(300)
        await ev(pg, "() => { window.__play = []; const S = __etxTest.Snd, p = S.play.bind(S); S.play = (x) => { window.__play.push(x.path || 'tone'); return p(x); }; }")
        key = lambda up, on: ev(pg, "([u, o]) => { __etxTest.T.sim.setTrimKey(0, u, o); __etxTest.run(); }", [up, on])
        async def tap(up): await key(up, True); await pg.wait_for_timeout(120); await key(up, False)
        r = await beeps(pg, lambda: tap(True), 400); check(r['n'] == 1 and r['osc'] == 1 and 'trim T4 (Rud) à ' in await tip(pg), 'a trim pressed: one beep (%s)' % (await tip(pg)).split('\n')[1])
        r = await beeps(pg, lambda: tap(False), 400); pl = await ev(pg, "window.__play")
        if voice: check(any('midtrim.wav' in x for x in pl) and 'à 0' in await tip(pg), 'back at its centre, voice file on the card: said, as on the radio %r' % pl)   # the beep of the step itself stays
        else: check(r['n'] == 1 and 'T4 (Rud) au centre' in await tip(pg) and not pl, 'back at its centre: one beep')
        async def hold(): await key(True, True); await pg.wait_for_timeout(1900); await key(True, False)
        await hold(); await pg.wait_for_timeout(230); x = await beeps(pg, lambda: pg.wait_for_timeout(1), 700); check(x['n'] == 0 and not x['lit'], 'let go: the light stops with the sound %r' % x); r = await beeps(pg, hold, 500); n1 = await ev(pg, "document.querySelectorAll('[data-bip].lit').length"); check(r['n'] >= 6 and not r['lit'] and not n1 and max(r['long']) <= 200, 'kept pressed: it blinks, never a steady light (%d flashes of %r ms)' % (r['n'], r['long']))
        await ctx.close()

async def clock(b, url, errs):
    # a timer: countdown, end, and its value in the top bar of the touch screen
    m = timers(OWN, start=6, mode='ON', countdownBeep=1, countdownStart=-2, name='"Vol"'); ctx, pg = await page(b, errs); await start(pg, url, card(model=m)); await test_mode(pg); await pg.mouse.click(5, 400)
    r = await beeps(pg, lambda: pg.click('#simbar .simtop .btn.small'), 7000); check(r['osc'] == 6 and r['n'] == 6 and 'Vol écoulé' in await tip(pg), 'timer of 6 s: five beeps, then a long one (%s) %r' % ((await tip(pg)).split('\n')[1], r['long'])); check(r['long'][-1] >= max(r['long'][:-1]) + 30, 'the last one is longer')
    z = await ev(pg, """() => { const S = __etxTest.S; __etxTest.change(c => { c.general.kv.TOUCH = {v:'ON', pre:[], cm:''}; c.topbar = c.topbar || {pre:[''], cm:'', kv:{}, zones:[], unknown:[]}; c.topbar.zones = [{f:['TIMER', '2', '1'], pre:[], cm:''}, {f:['PAGE', '1'], pre:[], cm:''}]; }); return 1; }"""); await pg.wait_for_timeout(1500)
    s_ = await ev(pg, "() => __etxTest.S.sim.tmr"); await pg.wait_for_timeout(1300); s2 = await ev(pg, "() => __etxTest.S.sim.tmr"); check(s_ and s_[0]['name'] == 'Vol' and s_[0]['v'] - s2[0]['v'] in (1, 2) and s2[0]['v'] < 0, 'the top bar shows the timer that runs: %r then %r' % (s_[0], s2[0]))
    await ctx.close()

async def head(b, url, errs):
    # Read / Write right after the name of the model; the same order of buttons on the two pages; nothing on top of anything else
    BOX = "() => Object.fromEntries(['.brand', '#mvName', '#fname', '#bMode', '#bOpen', '#bUndo', '#bRedo', '#bCheck', '#bSave', '#bFull', '#bModel', '#bDocs', '#bTool', '#bQuit', '#uiLang'].map(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(); if (s === '#mvName' && r.width){ const q = document.createRange(); let R = 0; for (const c of e.children){ q.selectNodeContents(c); R = Math.max(R, q.getBoundingClientRect().right); } return [s, [r.left, R]]; } if (s === '#fname' && r.width) return [s, [r.left, Math.max(r.right, document.querySelector('#radioName').getBoundingClientRect().right)]]; return [s, r.width ? [r.left, r.right] : null]; }).filter(x => x[1]).concat([['w', [document.querySelector('.top').scrollWidth, innerWidth]]]))"
    for loc in ('fr-FR', 'en-US'):
        for big in (False, True):
            ctx, pg = await page(b, errs, viewport={'width':1500, 'height':850}, locale=loc); await ctx.add_init_script(PREF(big=big)); await start(pg, url); bad = []; far = []
            for w in (1920, 1500, 1366, 1280, 1100, 1024, 900, 780, 720, 640, 412, 360):
                await pg.set_viewport_size({'width':w, 'height':850}); await buttons(pg); await pg.wait_for_timeout(200); x = await ev(pg, BOX); await model(pg, 'test'); await pg.wait_for_timeout(250); y = await ev(pg, BOX)
                for n, o in (('Boutons', x), ('Modèle', y)):
                    l = sorted([(v, k) for k, v in o.items() if k != 'w']); bad += [(w, n, p[1], q[1]) for p, q in zip(l, l[1:]) if p[0][1] > q[0][0] + 1]
                    if o['w'][0] > o['w'][1]: bad.append((w, n, 'wider than the window', o['w']))
                order = lambda o: [k for v, k in sorted((v, k) for k, v in o.items() if k in ('#bOpen', '#bUndo', '#bRedo', '#bCheck', '#bSave', '#bModel', '#bTool', '#bQuit'))]
                if order(x) != order(y) or '#bMode' not in x or '#bMode' not in y or (w <= 700 and abs(x['#bMode'][0] - y['#bMode'][0]) > 2): bad.append((w, 'order', order(x), order(y)))
                if y['#bMode'][1] > y['#bOpen'][0] or ('#mvName' in y and not 0 <= y['#bMode'][0] - y['#mvName'][1] <= 30) or (w <= 700 and y['#bMode'][0] > 12) or x['#bMode'][1] > x['#bOpen'][0] or ('#fname' in x and not 0 <= x['#bMode'][0] - x['#fname'][1] <= 30): far.append((w, y.get('#mvName'), y['#bMode'], y['#bOpen']))
            check(not bad and not far, '%s%s: 12 widths, Read / Write beside the name, same order on both pages (EDIT / TEST in the place of Read / Write), nothing overlaps %r %r' % (loc, ', large text' if big else '', bad[:4], far[:3])); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; todo = sys.argv[1:] or ['bips', 'trims_', 'clock', 'head']
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n in todo: await globals()[n](b, url, errs)
        check(not errs, 'no page error: %r' % errs[:3]); await b.close()
    srv.shutdown(); print('0.16.1 OK')
if __name__ == '__main__': asyncio.run(main())
