# 0.25.0: the flight controller: what to enter in Betaflight, INAV, ArduPilot, Rotorflight, or for another one.
#  mine:   the model of the user, line by line, as its settings are;
#  every:  every flight controller of every craft, on models made here from the profiles: each value the radio sends falls in the range written for it and in no other one of the same
#          channel, limits every 25 µs, the profile and the slot recomputed with the rules of each firmware, nothing without a word;
#  paper:  one flight controller at a time, its name in full, no way to print them all; every line of the page is on paper, boxes to tick, colour or grey, PDF;
#  look:   computer, small screens, phones, large letters, French and English: nothing cut, nothing changed in the model.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui50.py'), encoding='utf-8').read().split('\nasync def f_first')[0], 'ui50.py', 'exec'))
import json
exec('def read_pdf' + open(os.path.join(HERE, 'ui43.py'), encoding='utf-8').read().split('\ndef read_pdf')[1].split('\nasync def saved_pdf')[0])   # the PDF read here, no program needed
TEL = lambda w=393, h=850: dict({k: v for k, v in PHONE.items() if k != 'viewport'}, viewport={'width':w, 'height':h})
DATA = "() => { const E = __etxTest.MV; return E.fcData(); }"
async def openfc(pg, files, name='P', w=900):
    await place_with(pg, name, files); await pg.click('#bModel'); await settle(pg, w); await pg.click('[data-sec=fc]'); await settle(pg, 700)
rows = lambda d, k: next((s['rows'] for s in d['secs'] if s['id'] == k), [])
async def kind(pg, veh, fc):
    await pg.click('#fcKind' if await pg.locator('#fcKind').count() else '[data-veh=%s]' % veh); await settle(pg, 250)
    if await pg.locator('#wrVeh').count(): await pg.select_option('#wrVeh', veh); await pg.select_option('#wrFcSel', fc); await pg.click('#modal footer .pri'); await settle(pg, 500)
    elif fc: return await kind(pg, veh, fc)

async def f_mine(b, url, errs):
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); f = his(); await openfc(pg, f); before = await leaves(pg, '__p'); d = await ev(pg, DATA); check(await pg.inner_text('#fcName') == 'Betaflight' and d['fc'] == 'bf', 'its flight controller'); m = [(r['a'], r['aux'], r['lo'], r['hi'], r['by']) for r in rows(d, 'modes')]
    want = [('ARM', 1, 1750, 2100, 'SE↓ + SF↓ + gaz ↓'), ('ANGLE', 2, 900, 1250, 'SA ↑'), ('HORIZON', 2, 1250, 1750, 'SA −'), ('Acro', 2, 1750, 2100, 'SA ↓'), ('FLIP OVER AFTER CRASH', 3, 1750, 2100, 'SB↓ + SF↓'), ('BEEPER', 4, 1750, 2100, 'SC ↓'), ('AIR MODE', 7, 1500, 2100, 'SB↑'), ('VTX PIT MODE', 8, 1750, 2100, 'S1 < −90 %')]
    check(m == want, 'the modes, their channel, their range and what turns them on %r' % m); a = rows(d, 'adj'); check([(r['a'], r['aux'], [(p['by'], p['us'], p['n']) for p in r['pos']]) for r in a] == [('Sélection des profils de Rate', 5, [('PID1', 988, 1), ('PID2', 1500, 2), ('PID3', 2012, 3)]), ('Sélection du profil OSD', 6, [('SD ↑', 988, 1), ('SD −', 1500, 2), ('SD ↓', 2012, 3)])], 'the profiles, in the words of Betaflight %r' % a)
    check([(r['ch'] + 1, r['rg'], [p['rg'] for p in r['pos']]) for r in a] == [(9, '900 – 2100', ['900 – 1300', '1300 – 1700', '1700 – 2100']), (10, '900 – 2100', ['900 – 1300', '1300 – 1700', '1700 – 2100'])], 'CH9 and CH10: what to enter, and the part of each position %r' % a)
    check(all(r['cuts'] == [1300, 1700] for r in a) and await ev(pg, "[...document.querySelectorAll('[data-fc=adj] .fcrow')].map(e => e.querySelectorAll('.fcz').length)") == [3, 3], 'the bar shows the three parts')
    x = {r['data']:r['t'] for r in await ev(pg, "() => [...document.querySelectorAll('.fcsec [data-aux]')].map(e => ({data:e.dataset.aux, t:[...e.querySelector('.fca').children, e.querySelector('.fcr')].map(z => z.textContent).join(' ')}))")}; check(set(x) == {str(i) for i in range(1, 9)} and all(re.search(r'CH%d AUX %s(?!\d)' % (int(k) + 4, k), v) and re.search(r'\d{3,4} – \d{4}', v) for k, v in x.items()), 'AUX 1 to 8: each with its CH and its range %r' % x); check('CH1 Roulis · CH2 Tangage · CH3 Gaz · CH4 Lacet' in await pg.inner_text('[data-fc=rx]'), 'the four sticks, by their channel')
    check([(r['a'], r['b']) for r in rows(d, 'names')] == [('profil 1', 'PIDMIN'), ('profil 2', 'PIDMID'), ('profil 3', 'PIDMAX')], 'the names to give them: those of the model'); check([(r['a'], r['b']) for r in rows(d, 'rx')] == [('Type de récepteur série', 'CRSF'), ('Ordre des voies', 'AETR1234')], 'the receiver %r' % rows(d, 'rx')); check('Limiter les gaz' in rows(d, 'radio')[0]['t'], 'what needs nothing there')
    t = await pg.inner_text('#modelview'); check(all(x[0] in t and '%d – %d' % x[2:4] in t for x in want), 'all of it on the page'); check(await leaves(pg, '__p') == before and not await ev(pg, "__etxTest.MV.dirty || __etxTest.S.dirty"), 'nothing changed'); await ctx.close()
    # INAV: no rate profile chosen by a channel; the video power goes by steps, said in Connect as well
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); check(await ev(pg, "['bf', 'inav', 'rf'].map(f => WIRES.fits(WIRES.need('ratep'), f === 'rf' ? 'heli' : 'quad', f))") == [True, False, True], 'the rate profile: not proposed for INAV'); await ctx.close()
    # the channels in another order; two controls for the same mode; a channel nobody knows
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); y = f['MODELS/model1.yml']; g = re.sub(r'(srcRaw: "?)Ail\b', r'\1@@', y); g = re.sub(r'(srcRaw: "?)Thr\b', r'\1Ail', g, count=1).replace('@@', 'Thr'); await openfc(pg, dict(f, **{'MODELS/model1.yml':g})); d = await ev(pg, DATA); check(rows(d, 'rx')[1]['b'] == 'TEAR1234', 'the channel map follows the inputs %r' % rows(d, 'rx')); await ctx.close()

    # ArduPilot: a level too low, an option that works the other way round, one that the craft has not
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); g = re.sub(r'name: "?AIRM\w*"?', 'name: TRAIN', y); check(g != y, 'a gear on channel 11'); await openfc(pg, dict(f, **{'MODELS/model1.yml':g})); await kind(pg, 'plane', 'ap'); d = await ev(pg, DATA); w = ' | '.join(x['t'] for x in rows(d, 'warn')); o = {r['a']:r['b'] for r in rows(d, 'opt')}
    check('AUX' not in await pg.inner_text('.fcsecs') and 'CH11' in await pg.inner_text('[data-fc=opt]') and 'actif > 1800' in await pg.inner_text('[data-fc=opt]'), 'ArduPilot: CH only; an option is on above 1800'); check(o.get('RC11_OPTION') == '29 (Landing Gear)' and o.get('RC5_OPTION') == '153 (ArmDisarm)' and o.get('RC8_OPTION') == '30 (Lost Plane Sound)', 'the options, by number and name %r' % o); check('CH11\u00a0: train sorti au-dessous de 1200' in w and 'CH5\u00a0: l’option ne se coupe qu’au-dessous de 1200 µs' in w and '1500 µs' in w, 'what ArduPilot does otherwise: said %r' % w)
    await kind(pg, 'quad', 'ap'); d = await ev(pg, DATA); w = ' | '.join(x['t'] for x in rows(d, 'warn')); check('CH7' not in w and {r['a']:r['b'] for r in rows(d, 'opt')}.get('RC7_OPTION') == '151 (TURTLE Mode)', 'a flight mode goes off in the middle: nothing to say %r' % w); await ctx.close()

def said(pf, fc, d):   # buttons that go through a variable: named as well, as the profiles make them
    m = [(r['a'], r['aux'], r['lo'], r['hi'], r['by']) for r in rows(d, 'modes')]; w = [x['t'] for x in rows(d, 'warn')]; ch = {r['a']:r['sub'] for r in rows(d, 'ch')}
    if (pf, fc) == ('quad', 'bf'): check(m[:3] == [('ANGLE', 2, 900, 1250, 'ANGLE'), ('HORIZON', 2, 1250, 1750, 'HORIZON'), ('Acro', 2, 1750, 2100, 'ACRO')] and [r['a'] for r in rows(d, 'adj')] == ['Sélection des profils de Rate', 'Niveau de puissance vidéo'] and [r['b'] for r in rows(d, 'names')] == ['RATE_1', 'RATE_2', 'RATE_3'] and any('n’arme' in x for x in w) and 'ch' not in [s['id'] for s in d['secs']], 'quad, Betaflight: all of it known %r %r' % (m, w))
    if (pf, fc) == ('quad', 'inav'): check([p['w'] for p in rows(d, 'adj')[0]['pos']] == ['−1', '=', '+1'] and 'Profil de taux (rates)' in ch and 'INAV' in ch['Profil de taux (rates)'], 'quad, INAV: the video power goes by steps; no rate profile by a channel %r' % ch)
    if (pf, fc) == ('ardu', 'ap'): check([(r['a'], r['b'], r.get('by')) for r in rows(d, 'fly')] == [('FLTMODE_CH', '6', None), ('FLTMODE1', '0 (Stabilize)', 'STAB'), ('FLTMODE2', '2 (AltHold)', 'ALT_HOLD'), ('FLTMODE3', '5 (Loiter)', 'LOITER'), ('FLTMODE4', '16 (PosHold)', 'POSHOLD'), ('FLTMODE5', '6 (RTL)', 'RTL'), ('FLTMODE6', '9 (Land)', 'LAND')], 'ArduPilot: six modes, six slots %r' % rows(d, 'fly'))
    if (pf, fc) == ('inavplane', 'inav'): check([x[0] for x in m] == ['MANUAL', 'ANGLE', 'HORIZON', 'NAV RTH', 'NAV POSHOLD', 'NAV CRUISE', 'NAV LAUNCH', 'BEEPER'], 'INAV plane %r' % m)
    if (pf, fc) == ('car', 'ap'): check('ArduPilot' in ch['Bruiteur moteur'], 'a function that ArduPilot has not: said')

SLOT = [1230, 1360, 1490, 1620, 1749]
async def f_every(b, url, errs):
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await openfc(pg, his()); n = 0
    PF = await ev(pg, "() => PROFILES.LIST.map(p => p.id)"); kinds = await ev(pg, "() => Object.entries(WIRES.FC_OF)")
    async def sound(tag, d):
        nonlocal n
        by = {}
        for r in rows(d, 'modes'):
            check(r['lo'] % 25 == 0 and r['hi'] % 25 == 0 and 900 <= r['lo'] < r['hi'] <= 2100 and r['lo'] <= r['now'] <= r['hi'] and r['by'], '%s: %s: its value is in its range %r' % (tag, r['a'], r)); by.setdefault(r['ch'], []).append(r); n += 1
        for ch, l in by.items():
            zs = {(r['lo'], r['hi']): r['now'] for r in l}; z = sorted(zs); check(all(a[1] <= c[0] for a, c in zip(z, z[1:])), '%s: CH%d: the ranges do not overlap %r' % (tag, ch + 1, z)); check(all(sum(a[0] < u < a[1] for a in z) <= 1 for u in l[0]['lv']), '%s: CH%d: each value in one range' % (tag, ch + 1))
        for r in rows(d, 'adj'):
            check(r['cuts'] == sorted(r['cuts']) and all(r['lo'] < c < r['hi'] for c in r['cuts']) and (len(r['lv']) < 2 or len(r['pos']) == len(r['lv'])), '%s: %s: its parts %r' % (tag, r['a'], r)); n += 1
            for p in r['pos']:
                if p['us']: A, B = map(int, p['rg'].split(' – ')); check(A <= p['us'] <= B and A < B, '%s: %s: %d is in its own part %r' % (tag, r['a'], p['us'], p))
                if 'n' in p and d['fc'] == 'bf': check(p['n'] == min(2, (min(2099, max(900, p['us'])) - 900) // 400) + 1, '%s: %s: the profile that Betaflight takes at %d' % (tag, r['a'], p['us'])); n += 1
                check(p['by'] and (p['w'] or p.get('rg')), '%s: %s: each position says what it does %r' % (tag, r['a'], p))
        for r in rows(d, 'fly'):
            if r['k'] == 'sel1': A, B = map(int, r['rg'].split(' – ')); check(A <= r['us'] <= B and next((i + 1 for i, x in enumerate(SLOT) if B <= x), 6) == next((i + 1 for i, x in enumerate(SLOT) if A <= x), 6), '%s: %s: its range %r' % (tag, r['a'], r)); check(int(re.sub(r'\D', '', r['a'])) == next((i + 1 for i, x in enumerate(SLOT) if r['us'] <= x), 6), '%s: %s at %d' % (tag, r['a'], r['us'])); n += 1
        for r in rows(d, 'opt'): check(re.match(r'RC\d+_OPTION$', r['a']) and re.match(r'\d+ \(', r['b']), '%s: %r' % (tag, r)); n += 1
        for s in d['secs']:
            for r in s['rows']: check(s['id'] in ('rx', 'names', 'radio', 'warn') or r['k'] == 'sel1' or (r['ch'] == r['aux'] + 3 and (r['k'] != 'range' or r['hi'])), '%s: every line has its channel %r' % (tag, r)); check(not re.search(r'undefined|NaN|\{\w+\}|null', json.dumps(r, ensure_ascii=False)), '%s: words only %r' % (tag, r))
    for veh, fcs in kinds:
        for fc in fcs: await kind(pg, veh, fc); d = await ev(pg, DATA); check(d['fc'] == fc and d['veh'] == veh and await pg.inner_text('#fcName') == d['name'], '%s, %s: shown' % (veh, fc)); await sound('his, %s, %s' % (veh, fc), d)
    await ctx.close()
    fit = {'quad':('quad', ['bf', 'inav', 'ap', 'none']), 'whoop':('quad', ['bf']), 'inavplane':('plane', ['inav', 'ap']), 'inavwing':('plane', ['inav']), 'ardu':('quad', ['ap']), 'glider':('glider', ['inav', 'ap', 'none']), 'heli':('heli', ['rf', 'ap']), 'car':('car', ['ap', 'none']), 'boat':('boat', ['ap', 'none'])}
    for pf, (veh, fcs) in fit.items():
        if pf not in PF: continue
        ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await place_with(pg, 'P', his()); await pg.click('#bOpen'); await settle(pg, 300); await pg.click('#oNewModel'); await settle(pg, 600); await pg.fill('#nmName', 'Essai'); await pg.click('#nm_profile'); await settle(pg, 400); await pg.click('.pfcard[data-pf=%s]' % pf); await settle(pg, 300); await go(pg, 400); await go(pg, 2000); await go(pg, 700)
        if await up(pg): await go(pg, 900)
        if await up(pg): await esc(pg)
        await pg.click('#bModel'); await settle(pg, 700); await pg.click('[data-sec=fc]'); await settle(pg, 700)
        for fc in fcs: await kind(pg, veh, fc); d = await ev(pg, DATA); await sound('%s, %s, %s' % (pf, veh, fc), d); check(not d['nothing'] or 'reliez' in await pg.inner_text('#fcEmpty'), pf + ', ' + fc + ': something to set, or said'); said(pf, fc, d)
        await ctx.close()
    print('ok -', n, 'lines checked')

async def f_paper(b, url, errs):
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await openfc(pg, his()); await ev(pg, "() => { window.print = () => { window.__asked2 = 1; }; }"); await pg.click('#fcPrint'); await settle(pg, 900); check(await pg.inner_text('#fpName') == 'Betaflight' and not re.search('INAV|ArduPilot|tous', await modal(pg)), 'one flight controller, its name first; no other one offered'); check(await pg.locator('#modal .wpsheet').count() == 1 and await pg.inner_text('#fpN') == '1 planche(s)', 'one page, seen before printing')
    async with pg.expect_download() as dl: await pg.click('#fpSave')
    f = Path(tempfile.mkdtemp()) / 'a.pdf'; await (await dl.value).save_as(str(f)); check('TinyWhoop' in (await dl.value).suggested_filename and 'Betaflight' in (await dl.value).suggested_filename, 'the name of the file says both')
    t = '\n'.join('\n'.join(q) for q in read_pdf(f.read_bytes())['pages']); d = await ev(pg, DATA); w = lambda s: all(q in t for q in s.split()); check(all('CH%d' % (r['ch'] + 1) in t and p['rg'] in t for r in rows(d, 'adj') for p in r['pos']), 'the ranges of each profile too'); check(all(w(r['a']) and '%d – %d' % (r['lo'], r['hi']) in t for r in rows(d, 'modes')) and all(w(r['a']) for r in rows(d, 'adj')) and all(r['b'] in t for r in rows(d, 'names') + rows(d, 'rx')), 'every line is on paper')
    px = lambda: ev(pg, "() => { const c = document.querySelector('#modal .wpsheet'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i+1], d[i+2]) - Math.min(d[i], d[i+1], d[i+2]) > 40) n++; return n; }"); c0 = await px(); await pg.click('#fpGrey'); await settle(pg, 300); check(c0 > 500 and await px() == 0, 'in shades of grey: no colour left'); await pg.click('#fpColor')
    await pg.click('[data-fp=adj]'); await settle(pg, 200); await pg.click('[data-fp=names]'); await settle(pg, 200); check(await pg.locator('#modal .wpsheet').count() == 1, 'parts left out'); 
    for k in ('rx', 'modes', 'warn', 'radio'): await pg.click('[data-fp=%s]' % k)
    await settle(pg, 200); check(await pg.locator('#fpGo').is_disabled() and 'Rien' in await modal(pg), 'nothing chosen: nothing to print')
    for k in ('rx', 'modes', 'warn', 'radio', 'adj', 'names'): await pg.click('[data-fp=%s]' % k)
    await settle(pg, 200); await pg.click('#fpGo'); await settle(pg, 1500); check(await ev(pg, "window.__asked2 === 1 && document.querySelectorAll('#wrPaper.fcs img').length === 1 && window.__printed === 1"), 'printed: this one only'); await ctx.close()
    # a long list: several pages, nothing lost nor twice
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await openfc(pg, his()); r = await ev(pg, "() => { const D = __etxTest.MV.fcData(); D.secs = D.secs.map(s => ({...s, rows:[1, 2, 3, 4, 5].flatMap(() => s.rows)})); const P = WIREPRINT.painter(document.createElement('canvas').getContext('2d'), false, 'sans-serif'), L = FCSHEET.layout(P, D, new Set(), 104); return [L.length, L.flat().filter(q => q.k === 'r').length, D.secs.reduce((s, x) => s + x.rows.length, 0), Math.max(...L.flat().filter(q => q.k === 'r').map(q => q.y + q.hh)), L.every(p => p[p.length - 1].k === 'r')]; }"); check(r[0] >= 2 and r[1] == r[2] and r[3] <= 1122 - 40 and r[4], 'a long list: %r' % r); await ctx.close()

RECT = "s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round); }"
FRAME = """() => { const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round); }, d = document.querySelector('#modal .dlg.full'), q = s => [...d.querySelectorAll(s)], b = d.querySelector('.dbody');
  return {x:R(d.querySelector('.dlgx')), dlg:R(d), foot:R(d.querySelector('footer')), btn:q('footer .btn').map(R), sheets:q('.wpsheet').map(R), seg:q('.wpside .seg button').map(R), side:q('.wpside .seg button').map(b => { const r=document.createRange(); r.selectNodeContents(b); const x=r.getBoundingClientRect(), y=b.getBoundingClientRect(); return [x.left-y.left, y.right-x.right]; }), bar:b.offsetWidth - b.clientWidth, cut:b.scrollWidth > b.clientWidth + 1 || q('.wropt span, .fcwho b, .seg button').some(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline')}; }"""
CUT = "() => { const root = document.querySelector('#modelview'), out = []; for (const e of root.querySelectorAll('.fctop, .fcsec, .fclist li, .fcn, .fcr, .fcby b, .fcby small, .fcw')){ const r = e.getBoundingClientRect(); if (!r.width) continue; if (r.right > innerWidth + 1 || r.left < -1 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') out.push([e.className, e.textContent.slice(0, 30), Math.round(r.left), Math.round(r.right)]); } if (document.documentElement.scrollWidth > innerWidth + 1) out.push('page'); return out; }"
async def f_look(b, url, errs):
    for w, h, o in ((1920, 1000, None), (1366, 768, None), (1000, 760, None), (760, 900, None), (412, 900, 1), (360, 740, 1), (320, 640, 1), (850, 393, 1)):
        for lang in ('fr', 'en'):
            for big in (False, True):
                ctx, pg = await page(b, errs, lang, **(TEL(w, h) if o else {'viewport':{'width':w, 'height':h}})); await start(pg, url)
                if big: await ev(pg, BIG); await settle(pg, 150)
                await openfc(pg, his(), w=700)
                for fc in ('bf', 'ap') if not big else ('bf',):
                    await kind(pg, 'quad', fc); q = await ev(pg, CUT); check(not q, '%dx%d, %s%s, %s: nothing cut %r' % (w, h, lang, ' large' if big else '', fc, q[:4]))
                who = '%dx%d, %s%s' % (w, h, lang, ' large' if big else ''); await kind(pg, 'quad', 'bf'); gear = await ev(pg, RECT, '#bTool'); F = {}
                for name, sec, btn in (('flight controller', 'fc', '#fcPrint'), ('links', 'wire', '#wrPrint')):
                    if name == 'links': await esc(pg); await pg.click('[data-sec=wire]'); await settle(pg, 500)
                    await pg.click(btn); await pg.wait_for_selector('#modal .wpsheet', timeout=20000); await settle(pg, 400); f = F[name] = await ev(pg, FRAME); near = lambda a, b: all(abs(p - q) <= 1 for p, q in zip(a, b))
                    check(near(f['x'], gear), '%s, %s: the cross exactly where the gear is %r %r' % (who, name, f['x'], gear)); check(f['dlg'][:3] == [0, 0, w] and f['foot'][1] + f['foot'][3] <= h + 1 and all(b[1] + b[3] <= h + 1 and b[0] >= 0 and b[0] + b[2] <= w for b in f['btn']), '%s, %s: the whole window, its buttons in sight %r' % (who, name, f))
                    check(min(s[0] for s in f['sheets']) <= (1 if w <= 700 else 380 * (1.4 if big else 1)) and max(s[0] + s[2] for s in f['sheets']) >= w - (1 if w <= 700 else 40) - f['bar'] and not f['cut'], '%s, %s: the sheets go to the edges %r' % (who, name, f))
                for name, f in F.items(): c, g = f['seg']; check((c[1] + c[3] <= g[1] + 1 and c[0] == g[0]) if w >= 1100 else (c[0] + c[2] <= g[0] + 1 and c[1] == g[1]), '%s, %s: colours above grey in the column, side by side on a line %r' % (who, name, f['seg'])); check(w < 1100 or min(s[0] for s in f['sheets']) <= 200 * (1.4 if big else 1), '%s, %s: a narrow column %r' % (who, name, f['sheets'][:1])); check(w < 1100 or (min(min(s) for s in f['side']) >= 4 and min(max(s) for s in f['side']) <= 16 * (1.4 if big else 1)), '%s, %s: the longest word is close to the sides of its button, and inside %r' % (who, name, f['side']))
                check(all(near(F['links'][k], F['flight controller'][k]) for k in ('x', 'dlg')) and F['links']['btn'][0][3] == F['flight controller']['btn'][0][3], who + ': the same page for both')
                await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('mine', f_mine), ('every', f_every), ('paper', f_paper), ('look', f_look)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui52')
if __name__ == '__main__': asyncio.run(main())
