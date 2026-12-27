# 0.17.2: every control of the radio, one by one, seen on the screen; nothing ever stops the test nor the reading of the radio.
#  every: each switch in each position, SB / SE with SF, each pot over its travel, each stick, each button of each page, the Footer menu; on the two pages,
#         on a computer and on Android: the same channels here, the control where the radio holds it, or what the radio does not tell said in words;
#  other: the same with models whose pots and switches drive channels (wing, glider, helicopter);
#  alive: an error thrown in each part of the test is written in the journal and said once, the radio is still followed;
#  link:  the buttons file no longer goes with the model: said, and followed again as soon as it does;
#  gone:  a page is taken away while one of its buttons is being looked for;
#  luck:  clicks at random in the editor while the radio is flown at random, plugged and unplugged: no error, never stopped, the channels received are shown.
import asyncio, json, os, random, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui39.py'), encoding='utf-8').read().split('\nasync def main():')[0], 'ui39.py', 'exec'))
BEAT = "() => { const f = navigator.getGamepads; window.__polls = 0; navigator.getGamepads = () => { window.__polls++; return f(); }; }"
SEEN = """() => { const { T, Usb, MV } = __etxTest, st = T.sim.state(), m = T.sim.model, say = {}; for (const e of document.querySelectorAll('#mvLive [data-say]')) say[e.dataset.say] = e.hidden ? '' : e.innerText;
  return {hw:Object.fromEntries(m.swNames.map((n, i) => [n, st.hw[i]])), pots:Object.fromEntries(m.pots.map((n, i) => [n, Math.round(st.ana[4 + i] / 10.24)])), ctl:Object.fromEntries((Usb.F.controls || []).map(x => [x.k === 'sw' ? m.swNames[x.i] : x.k === 'pot' ? m.pots[x.i] : 'stick' + x.i, x])), say, slider:Object.fromEntries([...document.querySelectorAll('#mvLive input[data-pot]')].map(r => [r.dataset.key, +r.value])), polls:window.__polls, state:Usb.state, known:Usb.F.want.map(w => w !== null)}; }"""
# the channels this browser gives: Chrome on Android leaves a few out
far = lambda a, c, s: [i + 1 for i, k in enumerate(s['known']) if k and (abs(max(-1024, min(1023, a['out'][i])) - max(-1024, min(1023, c['out'][i]))) > 14 if i < 8 else (a['out'][i] > 0) != (c['out'][i] > 0))]
async def alive(d, errs, what):
    n = await ev(d.B, 'window.__polls'); await d.B.wait_for_timeout(250); j = await ev(d.B, JOURNAL); check(await ev(d.B, 'window.__polls') > n and not errs and not j, '%s: still reading the radio, no error %r' % (what, (errs + j)[:2]))
NAMES = ['↑', '−', '↓']
async def every_control(d, errs, tag, own=True):
    # one after the other, what is moved on the radio is found here
    names = await ev(d.A, "() => __etxTest.T.sim.model.swNames.map((n, i) => [n, i, __etxTest.T.sim.model.swType[i], !!__etxTest.T.sim.model.isFs[i]])"); pots = await ev(d.A, "() => __etxTest.T.sim.model.pots"); done = 0
    async def one(js, what, name=None, p=None, wait=650):
        nonlocal done; done += 1; await d.set(js); a, c = await d.both(wait); s = await ev(d.B, SEEN); a2 = await ev(d.A, SEEN)
        for _ in range(20):   # a busy machine: the controls are known a little later
            if not name or name in s['ctl']: break
            a, c = await d.both(300); s = await ev(d.B, SEEN); a2 = await ev(d.A, SEEN)
        for _ in range(0 if own else 10):   # a slow flap: both go on moving
            if not far(a, c, s) and not c['forced']: break
            a, c = await d.both(300); s = await ev(d.B, SEEN); a2 = await ev(d.A, SEEN)
        same_ch = not far(a, c, s)
        if not (same_ch and not c['forced'] and s['state'] == 'live' and not errs): check(False, '%s %s: same channels, by the controls of the model %r %r %r %r' % (tag, what, c['forced'], [(i + 1, x, y) for i, (x, y) in enumerate(zip(a['out'], c['out'])) if i + 1 in far(a, c, s)], c['line'][:120], errs[:2]))
        if name and own:   # another model: a pot may give the same channel as a switch, and the radio does not say which
            x, here, there = s['ctl'][name], s['hw'].get(name), a2['hw'].get(name)
            if x['how'] == 'all': check(here == there, '%s %s: %s is where the radio holds it (%s)' % (tag, what, name, NAMES[here]))
            elif x['how'] == 'part': check(NAMES[here] == NAMES[there] or any(NAMES[here] in g and NAMES[there] in g for g in x['same']), '%s %s: %s is at %s, or at the position the radio does not tell apart' % (tag, what, name, NAMES[there]))
        return a, c, s
    for n, i, ty, fs in names:
        if fs or ty == 'NONE': continue
        for p in ((0, 1, 2, 0) if ty == '3POS' else (2, 0)): await one('T.sim.setSwitch(%d, %d)' % (i, p), '%s%s' % (n, NAMES[p]), n, p)
    ix = {n: i for n, i, _, _ in names}
    if own:
        for js, what in (('T.sim.setSwitch(%d, 1); T.sim.setSwitch(%d, 2)' % (ix['SB'], ix['SF']), 'SB− with SF'), ('T.sim.setSwitch(%d, 0)' % ix['SF'], 'SF let go'), ('T.sim.setSwitch(%d, 0)' % ix['SB'], 'SB↑'), ('T.sim.setSwitch(%d, 2); T.sim.setSwitch(%d, 2)' % (ix['SB'], ix['SF']), 'SB↓ with SF: turtle'), ('T.sim.setSwitch(%d, 0); T.sim.setSwitch(%d, 0)' % (ix['SF'], ix['SB']), 'let go'),
                         ("T.sim.setStick('Thr', -1024)", 'throttle low'), ('T.sim.setSwitch(%d, 2); T.sim.setSwitch(%d, 2)' % (ix['SE'], ix['SF']), 'SE↓ with SF: armed'), ('T.sim.setSwitch(%d, 0)' % ix['SF'], 'SF let go')): await one(js, what, wait=900)
        a, c, _ = await one('T.sim.setSwitch(%d, 0)' % ix['SE'], 'SE↑: disarmed'); check(not c['armed'], tag + ': disarmed')
    for i, n in enumerate(pots):
        for v in (-1024, -960, -900, 0, 500, 1024, 0, -1024, 0):
            a, c, s = await one('T.sim.setAnalog(%d, %d)' % (4 + i, v), '%s at %d' % (n, v)); x = s['ctl'][n]
            if x['how'] == 'all' and own: check(abs(s['pots'][n] - v / 10.24) <= 6, '%s: pot %s followed (%d %%)' % (tag, n, s['pots'][n]))
            elif x['how'] == 'step' and own: check(all((s['pots'][n] < q) == (v / 10.24 < q) for q in x['cut']), '%s: pot %s at %d %%, on the same side of %r as on the radio' % (tag, n, s['pots'][n], x['cut']))
            if s['slider']: check(abs(s['slider'][n] - s['pots'][n]) <= 1, '%s: the slider of %s shows it' % (tag, n))
    for st in ('Ail', 'Ele', 'Thr', 'Rud'):
        for v in (-1024, 1024, 300, 0): await one("T.sim.setStick('%s', %d)" % (st, v), '%s %d' % (st, v), wait=450)
    await alive(d, errs, tag); return done

async def every(b, url, errs):
    m = re.sub(r'(?m)^beepANACenter: .*?(\r?)$', r'beepANACenter: 48\1', OWN); assert 'beepANACenter: 48' in m
    for kind, pg in (('win', 'buttons'), ('win', 'model'), ('and', 'buttons')):
        d = await Duo().open(b, url, errs, kind=kind, files=card(model=m)); await ev(d.B, BEAT); await d.plug(); await d.both(1500); tag = kind + ', ' + pg
        if kind == 'and': await d.set("T.sim.setSwitch(0, 1); T.sim.setSwitch(2, 2); T.sim.setSwitch(3, 2); T.sim.setAnalog(4, -1024)"); await d.set("['Ail', 'Ele', 'Thr', 'Rud'].forEach(s => T.sim.setStick(s, 300))"); await d.both(600); await d.set("T.sim.setSwitch(0, 0); T.sim.setSwitch(2, 0); T.sim.setSwitch(3, 0); T.sim.setAnalog(4, 0); ['Ail', 'Ele', 'Thr', 'Rud'].forEach(s => T.sim.setStick(s, 0))"); await d.both(900)
        if pg == 'model': await model(d.B, 'test'); await d.B.wait_for_timeout(400)
        n = await every_control(d, errs, tag); print('ok - %s: %d gestures' % (tag, n))
        if pg == 'model':
            s = (await ev(d.B, SEEN))['say']; ix = {n: i for i, n in enumerate(await ev(d.B, "() => __etxTest.T.sim.model.swNames"))}
            check(s['pot:0'] == 'signalé seulement au passage de −90 % (CH12)' and s['pot:1'] == 'non signalé par la radio' and s['sw:%d' % ix['SA']] == '' and s['sw:%d' % ix['SB']] == 'signalé seulement avec SF' and s['sw:%d' % ix['SC']] == '↑ et − confondus' and 'trims' in s['trims'], 'what the radio does not tell is written under each control %r' % s)
            await d.set("T.sim.setAnalog(4, -1024)"); a, c = await d.both(700); check('S1 ↓ (CH12)' in c['line'], 'S1 low: named as on the radio (%s)' % c['line'][:80]); await d.set("T.sim.setAnalog(4, 0)"); await d.both(500)
            bad = []
            for w in (320, 360, 412, 768, 1024, 1400):
                await d.B.set_viewport_size({'width':w, 'height':900}); await d.B.wait_for_timeout(180); r = await ev(d.B, """() => { const W = innerWidth, l = [...document.querySelectorAll('#mvLive [data-say]')].filter(e => !e.hidden); return {over:document.documentElement.scrollWidth - W, out:l.filter(e => { const b = e.getBoundingClientRect(), p = e.closest('.mvlcol').getBoundingClientRect(); return b.right > p.right + 1 || b.left < p.left || e.scrollWidth > e.clientWidth + 1; }).map(e => e.innerText), hit:l.filter(e => { const b = e.getBoundingClientRect(); return [...document.querySelectorAll('#mvLive .mvswb, #mvLive input[type=range]')].some(x => { const c = x.getBoundingClientRect(); return c.width && Math.min(b.right, c.right) - Math.max(b.left, c.left) > 1 && Math.min(b.bottom, c.bottom) - Math.max(b.top, c.top) > (x.type === 'range' ? 14 : 1); }); }).map(e => e.innerText), n:l.length}; }""")
                if r['over'] > 0 or r['out'] or r['hit'] or r['n'] < 7: bad.append((w, r))
            check(not bad, 'from 320 to 1400 pixels, what is written stays in its place, over nothing %r' % bad[:2]); await d.B.set_viewport_size({'width':1400, 'height':900})
        # the centre of a pot beeps, with its name
        await ev(d.A, "() => { const T = __etxTest.T; T.sim.setAnalog(5, 600); __etxTest.run(); }"); await d.A.wait_for_timeout(400); await ev(d.A, "() => { const T = __etxTest.T; T.sim.setAnalog(5, 0); __etxTest.run(); }"); await d.A.wait_for_timeout(400); check('S2 au centre' in await tip(d.A) and not errs, 'S2 at its centre: a beep, and its name')
        if pg == 'buttons':
            # the buttons of the pages: pressed on the radio, found here, or marked as not told
            await ev(d.A, "() => __etxTest.T.sim.setStick('Thr', 700)"); await d.both(600)
            for q in range(2):
                await ev(d.A, "q => { __etxTest.S.page = q; __etxTest.refresh('all'); }", q); await ev(d.B, "q => { __etxTest.S.page = q; __etxTest.refresh('all'); }", q); await d.B.wait_for_timeout(500)
                for n in range(1, 7):
                    dot = await ev(d.B, "k => { const e = document.querySelector('[data-kn=\"' + k + '\"]'); return !!e && e.classList.contains('nousb'); }", 'p%d:%d' % (q, n)); await KEY(d.A, n); a, c = await d.both(800); act = 'p%d' % q; s = await ev(d.B, SEEN)
                    check(not far(a, c, s) and not errs and (dot or str(n) not in a['act'][act] or str(n) in c['act'][act]), '%s: page %d SW%d, %s' % (tag, q + 1, n, 'dotted: not told' if dot else 'pressed here too'))
            await d.B.click('[data-usb] .linkbtn'); t = await d.B.inner_text('.usbinfo'); await d.B.keyboard.press('Escape')
            check(all(w in t for w in ('Suivis : Rud, Thr, Ele, Ail, SA', 'S1 : signalé seulement au passage de −90 % (CH12)', 'Jamais signalés : S2, trims', 'Menu Footer : non suivi (SF, T3-, T3+, T2-, T2+)', 'Footer : ◀, PARAM, UNLOCK, ▶')), 'Details: the controls of this model, one by one')
        await d.close()
    # a Footer menu opened by a switch that the radio tells: it opens here too
    f = card(); k = next(x for x in f if x.endswith('TinyWhoop.txt')); f[k] = re.sub(r'(?m)^SWITCH( *)= SF_, T3-.*?(\r?)$', r'SWITCH\1= SD_\2', f[k]); assert 'SD_' in f[k]
    d = await Duo().open(b, url, errs, files=f); await d.plug(); await d.both(1500); await d.set("T.sim.setSwitch(3, 2)"); a, c = await d.both(700); foot = "() => [__etxTest.S.footerShow, document.querySelector('#stagebar [data-tt=foot]').checked]"
    check(await ev(d.A, foot) == [True, True] == await ev(d.B, foot), 'Footer on SD: opened on the radio, opened here'); await d.B.click('[data-usb] .linkbtn'); t = await d.B.inner_text('.usbinfo'); await d.B.keyboard.press('Escape'); check('Menu Footer : suivi avec SD. Ses boutons ◀ ▶ ne sont pas signalés.' in t, 'and said so'); await d.set("T.sim.setSwitch(3, 0)"); await d.both(700); check(await ev(d.B, foot) == [False, False], 'closed too'); await d.close()

async def other(b, url, errs):
    import subprocess
    M = json.loads(subprocess.run(['node', '-e', "const C = require('./usbcases.js'); console.log(JSON.stringify(C.MODELS))"], cwd=HERE, capture_output=True, text=True, check=True).stdout)
    for nm in ('wing', 'glider', 'heli'):
        d = await Duo().open(b, url, errs, files=card(model=M[nm])); await ev(d.B, BEAT)
        for pg in (d.A, d.B): await model(pg, 'test')
        await d.plug(); await d.B.wait_for_function('() => !!__etxTest.Usb.F.controls', timeout=20000); n = await every_control(d, errs, nm, own=False); print('ok - %s: %d gestures' % (nm, n)); await d.close()

async def alive_(b, url, errs):
    # each part of the test may fail: the others go on
    d = await Duo().open(b, url, errs); await ev(d.B, BEAT); await ev(d.B, '() => { __etxTest.soft = true; }'); await d.plug(); await d.both(1200); k = 0
    BREAK = """([o, f, n]) => { const E = __etxTest, x = o === 'F' ? E.Usb.F : o === 'T' ? E.T : E.Snd, g = x[f]; let k = 0; x[f] = function (...a){ if (n === 0 || k++ < n) throw new Error('broken ' + f); return g.apply(this, a); }; window.__fix = () => { x[f] = g; }; }"""
    for o, f, n in (('F', 'run', 3), ('F', 'learn', 3), ('F', 'mute', 1), ('F', 'status', 5), ('T', 'step', 3), ('T', 'tracks', 0), ('T', 'beeps', 4), ('T', 'isOn', 3)):
        await ev(d.B, "() => { document.querySelector('#toast').textContent = ''; }"); await ev(d.B, BREAK, [o, f, n]); k += 1
        if f == 'mute': await KEY(d.A, 6); await d.B.wait_for_timeout(500)
        await d.B.wait_for_timeout(500); tst = await d.B.inner_text('#toast'); v = (-1) ** k * (300 + 40 * k)
        await d.set("T.sim.setStick('Ail', %d); T.sim.setSwitch(0, %d)" % (v, k % 3)); a, c = await d.both(900); await ev(d.B, '() => window.__fix()'); log = await ev(d.B, "() => JSON.stringify(JSON.parse(localStorage.getItem('etxm.log') || '[]').slice(-12))")
        check(abs(c['out'][0] - v) <= 14 and c['hw'][0] == str(k % 3) and 'broken ' + f in log and not errs, 'an error in %s: the radio is still followed, the error is in the journal' % f)
        check('Le test continue' in tst or f == 'mute', '  and it is said (%s)' % tst[:60])
    # an error in the middle of a search made on the model under test: the model is found back as it was, at once
    await d.set("T.sim.setStick('Ail', 500)"); await d.both(700)
    await ev(d.B, "() => { const { T, Usb } = __etxTest, F = Usb.F, m = F.mute, w = T.write; let on = false, k = 0; window.__low = 9999; window.__threw = 0; F.mute = (...a) => { on = true; try { return m(...a); } finally { on = false; } }; T.write = (...a) => { if (on && ++k === 3){ window.__threw++; throw new Error('broken write'); } return w(...a); }; const i = T.sim.stickIndex('Ail'), h = setInterval(() => { window.__low = Math.min(window.__low, T.sim.analog(i)); }, 1); window.__fix = () => { clearInterval(h); F.mute = m; T.write = w; }; }")
    await KEY(d.A, 4); await d.both(700); await KEY(d.A, 6); await d.both(900); await ev(d.B, '() => window.__fix()'); lo, n = await ev(d.B, '() => [window.__low, window.__threw]'); check(n == 1 and lo > 470, 'an error in the middle of a try: the model is as it was (%d, %d)' % (n, lo))
    await ev(d.B, "() => { document.querySelector('#toast').textContent = ''; }"); await ev(d.B, BREAK, ['T', 'tracks', 0]); await d.B.wait_for_timeout(600); first = await d.B.inner_text('#toast'); await ev(d.B, "() => { document.querySelector('#toast').textContent = ''; }"); await d.B.wait_for_timeout(900); check('Le test continue' in first and 'Le test continue' not in await d.B.inner_text('#toast'), 'the same error again and again: said once'); await ev(d.B, '() => window.__fix()')
    await d.plug(False); a, c = await d.both(400); check(c['usb'] == 'wait' and 'En attente' in c['line'], 'unplugged: seen'); await d.plug(); await d.set("T.sim.setStick('Ail', 150)"); a, c = await d.both(); check(same(a, c), 'and plugged in again: followed'); await d.close(broken=True)

async def link(b, url, errs):
    d = await Duo().open(b, url, errs); await ev(d.B, BEAT); await d.plug(); await d.both(1200)
    name = "v => { const e = document.querySelector('#fname'); e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); e.dispatchEvent(new Event('change', {bubbles:true})); }"; keep = await ev(d.B, "() => document.querySelector('#fname').value")
    await ev(d.B, name, 'Autre'); a, c = await d.both(900); check(c['usb'] == 'nomodel' and 'Ouvrez aussi le modèle' in c['line'], 'the buttons file no longer goes with the model: said (%s)' % c['line'][:70]); await alive(d, errs, 'not linked')
    await d.plug(False); await d.plug(); a, c = await d.both(500); check(c['usb'] == 'nomodel', 'plugged in meanwhile: the same'); await ev(d.B, name, keep); await d.set("T.sim.setStick('Ail', -420)"); a, c = await d.both(1500); check(c['usb'] == 'live' and same(a, c), 'the name given back: followed again'); await d.close()

async def gone(b, url, errs):
    # a button is being looked for when its page is taken away: nothing breaks, the search starts again with the pages left
    f = card(); k = next(x for x in f if x.endswith('TinyWhoop.txt')); cut = re.split(r'(?m)^(?=\[(?:PAGE|STATUS)\])', f[k]); assert len(cut) == 4; f[k] = cut[0] + cut[2] + cut[1] + cut[3]
    d = await Duo().open(b, url, errs, files=f); await ev(d.B, BEAT); await d.plug(); await d.both(1500); hit = 0
    for w in range(6):
        await ev(d.A, "() => { __etxTest.S.page = 1; __etxTest.refresh('all'); }"); await ev(d.B, "() => { __etxTest.S.page = 0; __etxTest.refresh('all'); }"); await d.B.wait_for_timeout(200)
        # a slow device: the search lasts several looks; the page goes at the first, the second… of them
        await ev(d.B, """w => { const E = __etxTest, sim = E.T.sim, st = sim.step; let k = 0; window.__late = false; sim.step = (...a) => { if (E.Usb.F.searching){ const t = performance.now() + 4; while (performance.now() < t); } return st.apply(sim, a); };
          const h = setInterval(() => { if (!E.Usb.F.searching || k++ < w) return; clearInterval(h); window.__late = E.S.cfg.pages.length === 2 && E.S.page === 0; E.change(c => { c.pages.splice(1, 1); }, {resetSim:true}); }, 1); window.__fix = () => { clearInterval(h); sim.step = st; }; }""", w)
        await KEY(d.A, 6 if (await ev(d.A, "() => Math.round(__etxTest.T.outs()[8])")) <= 0 else 4); await d.B.wait_for_timeout(1300); hit += await ev(d.B, '() => window.__late'); s = await ev(d.B, "() => { window.__fix(); return [__etxTest.S.page, __etxTest.S.cfg.pages.length]; }"); j = errs + await ev(d.B, JOURNAL)
        if j or s[0] >= s[1]: check(False, 'page removed at look %d of the search: %r %r' % (w, s, j[:2]))
        await ev(d.B, "() => document.querySelector('#bUndo').click()"); await d.both(700)
    a, c = await d.both(900); check(hit >= 3 and c['usb'] == 'live' and same(a, c), 'a page taken away while its button was looked for: %d times, nothing broken, still followed' % hit); await alive(d, errs, 'after that'); await d.close()

PICK = """(r) => { const vis = e => { const b = e.getBoundingClientRect(); return b.width > 3 && b.height > 3 && !e.disabled && !e.closest('[inert]') && getComputedStyle(e).visibility !== 'hidden'; }, top = [...document.querySelectorAll('.dlg')].filter(vis).pop() || document;
  const l = [...top.querySelectorAll('button, input, select, .key, summary')].filter(vis).filter(e => !/Ouvrir|Importer|Sauvegard|Export|Installer|Télécharg|Effacer|Oublier|Mettre à jour|Signaler|Supprimer le mod|Quitter/i.test((e.innerText || '') + (e.title || '')) && !e.closest('a') && e.type !== 'file' && e.id !== 'fname' && !e.matches('[data-tt=usb]')); if (!l.length) return ''; const e = l[Math.floor(r * l.length)]; window.__e = e; return (e.tagName + '#' + e.id + ' ' + (e.title || e.getAttribute('aria-label') || e.innerText || '')).replace(/\\s+/g, ' ').slice(0, 60); }"""
DO = """(r) => { const e = window.__e, fire = (...n) => n.forEach(x => e.dispatchEvent(new Event(x, {bubbles:true}))); if (e.tagName === 'SELECT'){ e.selectedIndex = Math.floor(r * e.options.length); fire('input', 'change'); } else if (['range', 'number'].includes(e.type)){ const a = +e.min || 0, b = +e.max || 100; e.value = Math.round(a + r * (b - a)); fire('input', 'change'); }
  else if (e.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'color'].includes(e.type)){ e.value = String(Math.round(r * 99)); fire('input', 'change'); } else { for (const x of ['pointerdown', 'pointerup']) e.dispatchEvent(new PointerEvent(x, {bubbles:true, button:0, pointerId:1})); e.click(); } }"""
HIDE = "v => { Object.defineProperty(document, 'visibilityState', {value:v, configurable:true}); document.dispatchEvent(new Event('visibilitychange')); }"
WHERE = "() => { const { S, MV, Usb, T } = __etxTest; return {test:!!T.sim && (MV.on ? (MV.state || {}).sec === 'test' : !!S.cfg && !document.querySelector('#app').hidden && S.mode === 'test'), on:Usb.on, state:Usb.state, polls:window.__polls}; }"
async def luck(b, url, errs):
    seeds = [int(x) for x in os.environ['LUCK'].split(',')] if os.environ.get('LUCK') else [11, 12, 13]; steps = int(os.environ.get('STEPS', '170'))
    for seed in seeds:
        R = random.Random(seed); phone = seed % 2; o = dict(viewport={'width':412, 'height':915}, is_mobile=True, has_touch=True) if phone else {}; d = await Duo().open(b, url, errs, kind='and' if seed % 3 == 0 else 'win', **o); d.B.on('pageerror', lambda e: print('    ', (e.stack or '')[:900])); await ev(d.B, BEAT); await d.plug(); await d.both(900); log = []; seen = 0
        for i in range(steps):
            k = R.random(); w = ''
            if k < .45:
                w = await ev(d.B, PICK, R.random())
                if w: await ev(d.B, DO, R.random())
            elif k < .52: await d.B.keyboard.press('Escape'); w = 'Esc'
            elif k < .55: await d.plug(False); await d.B.wait_for_timeout(R.choice([20, 400])); await d.plug(); w = 'replug'
            elif k < .58: await ev(d.B, HIDE, 'hidden'); await d.B.wait_for_timeout(R.choice([30, 300, 900])); await ev(d.B, HIDE, 'visible'); w = 'hidden, shown'
            elif k < .72: w = R.choice(["T.sim.setStick('Ail', %d)", "T.sim.setStick('Ele', %d)", "T.sim.setStick('Thr', %d)", "T.sim.setStick('Rud', %d)", 'T.sim.setAnalog(4, %d)', 'T.sim.setAnalog(5, %d)']) % R.choice([-1024, 1024, R.randint(-1024, 1024)]); await d.set(w)
            elif k < .9: w = 'T.sim.setSwitch(%d, %d)' % (R.randint(0, 5), R.randint(0, 2)); await d.set(w)
            else: await KEY(d.A, R.randint(1, 6)); w = 'KEY'
            log.append(w); await d.B.wait_for_timeout(R.choice([20, 60, 200])); j = errs + await ev(d.B, JOURNAL); check(not j, 'seed %d step %d: no error %r %r' % (seed, i, j[:2], log[-8:])) if j else None
            if i % 12 == 11:
                for _ in range(3): await d.B.keyboard.press('Escape'); await d.B.wait_for_timeout(40)
                await ev(d.B, "() => { const { S, MV } = __etxTest, m = document.querySelector('.mvtab[data-sec=test]'); if (MV.on){ if (m) m.click(); } else if (S.cfg && !document.querySelector('#app').hidden){ S.mode = 'test'; S.view = 'page'; __etxTest.refresh('all'); } }")
                p0 = await ev(d.B, WHERE); a, c = await d.both(1500) if p0['test'] else (None, None); p1 = await ev(d.B, WHERE)
                if p0['test'] and p1['test'] and p1['on']:
                    seen += 1; known = await ev(d.B, "() => __etxTest.Usb.F.want.map(w => w !== null)"); far = [q + 1 for q in range(32) if known[q] and p1['state'] == 'live' and (abs(max(-1024, min(1023, a['out'][q])) - max(-1024, min(1023, c['out'][q]))) > 14 if q < 8 else (a['out'][q] > 0) != (c['out'][q] > 0))]
                    if not (p1['polls'] > p0['polls'] + 3 and p1['state'] in ('live', 'nomodel') and not far): check(False, 'seed %d step %d: %r, channels %r differ, after %r' % (seed, i, p1, far, log[-14:]))
        check(seen > 3 and not errs, 'seed %d%s: %d gestures and clicks at random, looked at %d times: never stopped, the channels received are shown' % (seed, ' (phone)' if phone else '', steps, seen)); await d.close()

PARTS = dict(every=every, other=other, alive=alive_, link=link, gone=gone, luck=luck)
async def main():
    url, srv = serve_dist(); errs = []; want = sys.argv[1:] or list(PARTS)
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for k in want: await PARTS[k](b, url, errs)
        check(not errs, 'no page error: %r' % errs[:3]); await b.close()
    srv.shutdown(); print('0.17.2 OK')
if __name__ == '__main__': asyncio.run(main())
