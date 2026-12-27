# 0.20.0: the "Connect" part says exactly what a model does, scripts included.
#  facts:  the values are those of the mixer (a line that only counts at one position of its switch), the words those of the controller or of the status table;
#          what cuts the announcements and the beeps; the role of each position of a control;
#  lua:    the scripts of the model: read, tried in the background, on the cards, on the controls, on the sheets; heard; one that is missing, one that fails, one that
#          never ends; kept from one opening to the next; read again when it changes; a mix script;
#  test:   the same scripts play in TEST, once the position is steady, and stay silent where they say so;
#  as:     a name that fits several functions: three values, a choice; two, the user is asked; the answer is kept;
#  copy:   the scripts, the sounds they name and the files they open go with the model;
#  phone:  all of it with a finger, in French and in English.
import base64, gzip, json, os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui41.py'), encoding='utf-8').read().split('\nasync def main():')[0], 'ui41.py', 'exec'))
VOICE = open(FIXT / 'lua' / 'voice.lua', encoding='utf-8').read()
B64 = lambda s: {'b64': base64.b64encode(s).decode()}
def his(voice=VOICE, m=OWNM, **more):
    f = files(m, OWNR, OWNT)
    if voice is not None: f['SCRIPTS/FUNCTIONS/annonc.lua'] = voice
    f.update(more); return f
WU = '__etxTest.MV.wire'
async def known(pg, n=400):   # the scripts have been tried
    for _ in range(n):
        if await ev(pg, "(%s.ctx.scr || []).every(s => s.state !== 'wait')" % WU): await settle(pg, 300); return
        await pg.wait_for_timeout(100)
    raise AssertionError('the scripts are still being read')
async def values(pg, k): return await ev(pg, "k => { const w = %s; return w.values(w.ctx.items.find(x => x.key === k)); }" % WU, k)
card = lambda pg, k: pg.inner_text('#wr [data-n="%s"]' % k)
txt = lambda s: ' '.join(s.replace('\u00a0', ' ').split())
async def facts(pg): return [txt(x) for x in await pg.locator('#wrFacts tr').all_inner_texts()]
async def roles(pg, c):
    await ev(pg, "c => { const w = %s; w.state.sel = ''; w.state.ctl = c; __etxTest.MV.render(); }" % WU, c); await settle(pg, 250); return [txt(x) for x in await pg.locator('#wrRoles tr').all_inner_texts()]
SOUNDS = "() => { window.__said = []; const S = __etxTest.Snd; S.play = (x) => { window.__said.push(x.path ? x.path.split('/').pop().replace('.wav', '') : x.plan ? 'beep' : '?'); }; }"
async def said(pg): return await ev(pg, "() => window.__said.splice(0)")

async def f_facts(b, url, errs):
    ctx, pg = await fresh(b, url, errs, his(None)); await known(pg)
    v = await values(pg, 'h7'); check(v[:4] == ['↑ Silence · 1500 µs', '− Silence · 1500 µs', '↓ Sonne · 2012 µs', '1 bip : SC↓'], 'a line that counts at SC down only: 1500 µs elsewhere %r' % v)
    await need(pg, 'h7'); f = await facts(pg); check(f[0].startswith('↑ Silence 1500 µs BUZZ_OFF') and f[2].startswith('↓ Sonne 2012 µs BUZZER ▶ buzact tableau d’état, sauf SC−'), 'the table: value, word, cell of the screen, announcement and what mutes it %r' % f)
    x = txt(await pg.inner_text('#wrSet')); check('↑ 1500 µs · − 1500 µs · ↓ 2012 µs' in x, 'the same values beside the line'); await press(pg, 'SC2'); check((await out(pg)).startswith('Sonne') and '2012' in await out(pg), 'tried: the same')
    v = await values(pg, 'h9'); check(v[:3] == ['↑ Profil 1 · 988 µs', '− Profil 2 · 1500 µs', '↓ Profil 3 · 2012 µs'] and 'Profil d’OSD' in await card(pg, 'h9'), 'three values on OSD: the profile of each position %r' % v)
    # every value written is the one the radio under test sends, position by position
    r = await ev(pg, """async () => { const w = %s, T = __etxTest.T, bad = [], us = (c) => Math.round(1500 + T.outs()[c] / 2); let n = 0;
      for (const x of w.ctx.items.filter(q => q.kind === 'hand')) for (const c of new Set(x.ends.map(e => e.c))){ const k = w.ctlOf(c); if (!k || k.unit || k.t === 'p' || k.trim !== undefined) continue; const s = w.sweep(x.h.ch, c);
        for (let i = 0; i < k.pos.length; i++){ T.reset(); T.sim.setStick('Thr', -1024); T.sim.step(60); T.sim.setSwitch(T.sim.model.swNames.indexOf(k.id), +k.pos[i].tok.slice(-1)); T.sim.step(150); n++; if (us(x.h.ch) !== Math.round(1500 + s[i] / 2)) bad.push([x.key, c, i, us(x.h.ch), s[i]]); } } T.reset(); return [n, bad]; }""" % WU); check(r[0] > 25 and not r[1], 'the values written are those of the radio under test (%d) %r' % (r[0], r[1][:3]))
    # what cuts what
    check(txt(await card(pg, 'sys:mute')) == 'Couper les annonces SC− permises' and '· bips, sauf SC−' in txt(await card(pg, 'h6')) and '· bips, sauf SC−' in txt(await card(pg, 'h11')), 'the card that mutes the announcements, and the beeps that SC in the middle cuts')
    w = await wired(pg); await need(pg, 'sys:mute'); check(any(q[0] == 'sys:mute|SC' for q in await wired(pg)) and 'EdgeTX Switcher ne dit plus rien' in await pg.inner_text('#wrMuteH'), 'its wire, and what it does'); await press(pg, 'SC1'); check((await out(pg)).startswith('coupées') and 'coupées' in await card(pg, 'sys:mute') and await ev(pg, '__etxTest.S.muted'), 'SC in the middle: muted, on the card and in the test'); await press(pg, 'SC0')
    r = await roles(pg, 'SC'); check(len(r) == 3 and r[0] == '↑ Faire sonner : Silence · 1500 µs Couper les annonces : permises' and r[1] == '− Faire sonner : Silence · 1500 µs Couper les annonces : coupées Bips : coupés pour mode tortue et couper la vidéo (PIT)' and r[2] == '↓ Faire sonner : Sonne · 2012 µs Couper les annonces : permises', 'the role of each position of SC %r' % r)
    r = await roles(pg, 'SE'); check(r == ['↑ Armer : Désarmé · 1500 µs', '↓ Armer : Armé · 2012 µs, avec SE↓ + SF↓ + gaz ↓'], 'the arming switch: what disarms, what arms, with what %r' % r); r = await roles(pg, 'SB'); check(r[0] == '↑ Airmode : Airmode actif · 2012 µs' and r[1] == '− Airmode : Airmode coupé · 988 µs, avec SB− + SF↓' and r[2].startswith('↓ Mode tortue : Retournement prêt'), 'a switch shared by two settings %r' % r)
    r = await roles(pg, 'u:p0:4-5-6'); check(r[0] == 'PID1 Profil de réglages (PID) : 988 µs annonce du bouton : ▶ fm-1 sauf SC−', 'buttons: the value and the announcement of each %r' % r)
    check(txt(await pg.inner_text('#wrSet')).count('annonc') and 'Script Lua absent de la carte SD ouverte : /SCRIPTS/FUNCTIONS/annonc.lua' in txt(await pg.inner_text('#wrSet')), 'the script of the model is not on the card: said'); await shot(pg, 'f0', True)
    # an output with its own limits and direction: the values are those that leave the radio
    await ctx.close(); m = OWNM.replace('\r\n', '\n').replace('mixData:\n', 'limitData: \n  9: \n    min: 500\n    max: -500\n    ppmCenter: 0\n    offset: 0\n    symetrical: 0\n    revert: 1\n    curve: 0\n    name: ""\nmixData:\n', 1); ctx, pg = await fresh(b, url, errs, his(None, m)); await known(pg)
    v = await values(pg, 'h9'); u = await ev(pg, "async () => { const T = __etxTest.T, o = []; for (const p of [0, 1, 2]){ T.sim.setSwitch(T.sim.model.swNames.indexOf('SD'), p); T.sim.step(50); o.push(Math.round(1500 + T.outs()[9] / 2)); } return o; }"); w = [int(re.search(r'(\d+) µs', q).group(1)) for q in v[:3]]; check(w == u and u != [988, 1500, 2012] and u[0] > u[2], 'an output reversed, with limits: the values that leave the radio %r' % [v[:3], u]); await ctx.close()

    # a group of buttons as a source, in a model that does not use EdgeTX Switcher: a value for each button, and with all of them off when the group allows it
    m = json.loads(gzip.decompress((FIXT / 'luaapi_reference.json.gz').read_bytes()))['buttons']['model'].replace('\n', '\r\n'); ctx, pg = await fresh(b, url, errs, files(m, OWNR)); await ev(pg, "() => { __etxTest.S.file = 'Other.txt'; __etxTest.MV.render(); }"); await settle(pg, 600)
    await need(pg, 'h20'); f1 = await facts(pg); await need(pg, 'h21'); f2 = await facts(pg); check(f1 == ['○ 988 µs', 'SW1 1329 µs', 'SW2 1670 µs', 'SW3 2011 µs'] and f2 == ['SW4 988 µs', 'SW5 1500 µs', 'SW6 2012 µs'], 'a channel that follows a group: a value per button %r' % [f1, f2])
    r1, r4 = await roles(pg, 'SW1'), await roles(pg, 'SW4'); check(r1 == ['OFF Voie 21 : 988 µs quand tous les boutons du groupe sont éteints', 'ON Voie 21 : 1329 µs'] and r4 == ['ON Voie 22 : 988 µs'], 'and on the button %r' % [r1, r4]); await ev(pg, "() => { %s.state.ctl = ''; %s.state.sel = 'h20'; __etxTest.MV.render(); }" % (WU, WU)); await settle(pg, 400); w = await wired(pg); check(all(any(q[0] == 'h20|SW%d' % i for q in w) for i in (1, 2, 3)), 'a wire to each button %r' % w)
    await press(pg, 'SW32'); check('2011' in await out(pg), 'pressed: the channel follows, the other buttons go off %r' % await out(pg)); await ctx.close()

async def f_lua(b, url, errs):
    ctx, pg = await fresh(b, url, errs, his()); await settle(pg, 200); s = await ev(pg, "%s.ctx.scr.map(x => [x.name, x.state])" % WU); check([x[0] for x in s] == ['annonc'], 'the script of the model, without the engine of EdgeTX Switcher %r' % s); await known(pg)
    c = {k: txt(await card(pg, k)) for k in ('h4', 'h5', 'h6', 'h7', 'h9', 'h10', 'h11')}
    check(c['h9'].endswith('annonc : ↑ osd1 · − osd2 · ↓ osd3, sauf SC−') and c['h5'].endswith('annonc : ↑ mdv_angl · − mdv_horz · ↓ mdv_acro, sauf SC−') and c['h7'].endswith('annonc : ↓ buzact'), 'on the cards, position by position %r' % c)
    check(c['h6'].endswith('annonc : Retournement prêt → tortue_a · Vol normal → tortue_d, sauf SC−') and c['h10'].endswith('annonc : Airmode coupé → airmoff · Airmode actif → airmon, sauf SC−') and c['h11'].endswith('annonc : Vidéo coupée → pitmodon · Vidéo en marche → pitmodof, sauf SC−'), 'through the logical switches of the model')
    check(c['h4'].endswith('annonc : Armé → armed · Désarmé → disarm · SE↓ + SF↓ → thralert (sauf armé, gaz ↓), sauf SC−'), 'two switches together, and what stops it: %s' % c['h4'])
    await need(pg, 'h9'); f = await facts(pg); check(f[1] == '− Profil 2 1500 µs ▶ osd2 script annonc, sauf SC−', 'in the table %r' % f); await ev(pg, "() => { window.__p = []; const f = __etxTest.Snd.play; __etxTest.Snd.play = (x) => window.__p.push(x.path); }"); await pg.click('#wrFacts [data-hearp$="osd2.wav"]'); await settle(pg); check(await ev(pg, 'window.__p') == ['/SOUNDS/fr/osd2.wav'], 'and heard')
    r = await roles(pg, 'SC'); check('script annonc : ne dit pas' in r[1] and all(w in r[1] for w in ('tortue_a', 'armed', 'osd3', 'thralert', 'airmon')) and 'buzact' not in r[1] and r[2].endswith('script annonc : ▶ buzact'), 'SC: what the script says there, what it no longer says %r' % r); r = await roles(pg, 'SD'); check(r[0].endswith('script annonc : ▶ osd1'), 'SD %r' % r)
    r = await roles(pg, 'SE'); check('script annonc : avec SF↓ : ▶ thralert' in r[1] and '▶ armed' in r[1] and '▶ disarm' in r[0], 'SE %r' % r); await shot(pg, 'l0', True)
    v = await values(pg, 'h9'); check('annonc : ↑ osd1 · − osd2 · ↓ osd3, sauf SC−' in [txt(q) for q in v], 'on the sheets to print')
    # nothing selected: the scripts of the model
    await ev(pg, "() => { const w = %s; w.state.sel = w.state.ctl = ''; __etxTest.MV.render(); }" % WU); await settle(pg); x = txt(await pg.inner_text('#wrScrP')); check('Scripts Lua du modèle' in x and 'annonc SF' in x and '16 annonces ou actions' in x, 'the list of the scripts: ' + x)
    # kept: opened again, nothing is tried again
    n = await ev(pg, "() => JSON.parse(localStorage.getItem('etxm.lua')).length"); await pg.reload(); await pg.wait_for_timeout(700); await place_with(pg, 'SD', his()); await sec(pg, 'wire'); await pg.wait_for_function("() => %s.ctx && %s.ctx.scr && %s.ctx.scr.length" % (WU, WU, WU), timeout=9000); await settle(pg, 700); s = await ev(pg, "%s.ctx.scr.map(x => x.state)" % WU); check(n == 1 and s == ['ok'], 'known at once the next time %r' % s); await ctx.close()
    for tag, code, st, word in (('fails', 'return { run = function() local x = nil; x.y = 1 end }', 'fault', 'il s’arrête sur une erreur, ligne 1'), ('never ends', 'return { run = function() while true do end end }', 'fault', 'il ne se termine pas'), ('says nothing', 'local v = 0 return { run = function() v = getValue("sd") end }', 'ok', 'Aucune annonce trouvée')):
        ctx, pg = await fresh(b, url, errs, his(code)); await known(pg); s = await ev(pg, "%s.ctx.scr.map(x => x.state)" % WU); x = txt(await pg.inner_text('#wrScrP')); check(s == [st] and word in x and not await pg.locator('.wrscr').count(), 'a script that %s: %s' % (tag, x))
        if st == 'ok': r = await roles(pg, 'SD'); x = txt(await pg.inner_text('#wrScripts')); check('Ce script lit cette commande' in x, 'the control says that a script reads it: ' + x)
        await ctx.close()
    # a script whose words depend on the model: what was found for one model is not kept for another
    code = 'local w return { run = function() local v = getValue("sd") if w and w ~= v and v > 0 then playFile("n" .. model.getInfo().bitmap .. ".wav") end w = v end }'; m2 = re.sub(r'(\n\s+bitmap: )[^\r\n]*', r'\1other', OWNM, count=1); check(m2 != OWNM, 'the same model with another picture')
    ctx, pg = await fresh(b, url, errs, his(code)); await known(pg); r = await roles(pg, 'SD'); check('script annonc : ▶ n' in r[2] and 'nother' not in r[2], 'first model: %s' % r[2])
    await pg.reload(); await pg.wait_for_timeout(700); await place_with(pg, 'SD', his(code, m2)); await sec(pg, 'wire'); await pg.wait_for_function("() => %s.ctx && %s.ctx.scr && %s.ctx.scr.length" % (WU, WU, WU), timeout=9000); await known(pg); r = await roles(pg, 'SD'); check('▶ nother' in r[2], 'another model: read again: %s' % r[2]); await ctx.close()
    # a mix script: what it says and the channel it drives
    MIX = 'scriptsData: \n  0: \n    file: "vary"\n    name: "Vary"\n    inputs: \n      0: \n        u: \n          source: "SD"\n'; ln = OWNM.replace('\r\n', '\n'); line = 'mixData:\n  - \n    destCh: 13\n    srcRaw: "lua(0,0)"\n    carryTrim: 0\n    mixWarn: 0\n    mltpx: ADD\n    delayPrec: 0\n    speedPrec: 0\n    flightModes: 000000000\n    weight: 100\n    offset: 0\n    swtch: "NONE"\n    delayUp: 0\n    delayDown: 0\n    speedUp: 0\n    speedDown: 0\n    name: "VARY"\n'; m = ln.replace('mixData:\n', MIX + line, 1); check(m != ln, 'a model with a mix script')
    ctx, pg = await fresh(b, url, errs, his(None, m, **{'SCRIPTS/MIXES/vary.lua': 'local w return { input = {{"in", SOURCE}}, output = {"out"}, run = function(a) if w and a ~= w and a > 0 then playFile("full.wav") end w = a return a / 2 end }'})); await known(pg)
    s = await ev(pg, "%s.ctx.scr.map(x => [x.name, x.kind, x.state])" % WU); check(sorted(s) == [['annonc', 'sf', 'absent'], ['vary', 'mix', 'ok']], 'read too %r' % s); await ev(pg, "() => { const T = __etxTest.T; T.sim.setSwitch(T.sim.model.swNames.indexOf('SD'), 2); }"); await settle(pg, 700); check(await ch(pg, 14) == 50, 'the channel follows the script: %s' % await ch(pg, 14)); r = await roles(pg, 'SD'); check('script vary : ▶ full' in r[2], 'and its announcement is on SD %r' % r); await ctx.close()

async def f_test(b, url, errs):
    ctx, pg = await fresh(b, url, errs, his()); await sec(pg, 'test'); await settle(pg, 900); check('Scripts Lua joués ici comme sur la radio : annonc.' in txt(await pg.inner_text('#mvLive')) and 'non simulé' not in txt(await pg.inner_text('#mvLive')).lower().split('annonc')[0][-60:], 'TEST: the script is played, and said'); await ev(pg, SOUNDS); await said(pg)
    sw = lambda n, p: ev(pg, "([n, p]) => { const T = __etxTest.T; T.sim.setSwitch(T.sim.model.swNames.indexOf(n), p); __etxTest.run(); }", [n, p])
    await sw('SD', 1); await settle(pg, 1200); s = await said(pg); check(s.count('osd2') == 1, 'SD in the middle: said once %r' % s); await sw('SA', 2); await settle(pg, 1200); s = await said(pg); check('mdv_acro' in s, 'flight mode %r' % s)
    await sw('SC', 1); await settle(pg, 300); await said(pg); await sw('SD', 2); await settle(pg, 1300); s = await said(pg); check(not s, 'SC in the middle: silent %r' % s); await sw('SC', 0); await settle(pg, 900); check('osd3' not in await said(pg), 'and not said later')
    await sw('SF', 2); await sw('SB', 2); await settle(pg, 600); s = await said(pg); check('tortue_a' in s, 'through a logical switch %r' % s); await ctx.close()
    ctx, pg = await fresh(b, url, errs, his('return { run = function() error("oh") end }')); await sec(pg, 'test'); await settle(pg, 900); check('Script Lua annonc.lua : il s’arrête sur une erreur' in txt(await pg.inner_text('#mvLive')), 'a script that fails: said in the test'); await ctx.close()

async def f_as(b, url, errs):
    two = re.sub(r'(\bSD:\s*\n\s*type: )3POS', r'\g<1>2POS', OWNR)
    check(two != OWNR, 'a radio whose SD has two positions'); f = files(OWNM, two, OWNT); ctx, pg = await fresh(b, url, errs, f); c = txt(await card(pg, 'h9')); check(c.startswith('OSD SD ↑ ↓') and 'Masquer' not in c and 'Profil' not in c, 'two positions, a channel named OSD: its name, nothing guessed: ' + c)
    await need(pg, 'h9'); q = txt(await pg.inner_text('#wrAsQ')); check('n’envoie que deux valeurs' in q and 'Profil d’OSD' in q and 'Masquer l’OSD' in q, 'the user is asked: ' + q); await shot(pg, 'a0', True)
    await pg.click('[data-as=osd]'); await settle(pg); c = txt(await card(pg, 'h9')); f_ = await facts(pg); check(c.startswith('Masquer l’OSD') and 'OSD affiché' in f_[0] and 'OSD masqué' in f_[1] and not await pg.locator('#wrAsQ').count(), 'the answer is taken %r' % f_)
    await pg.select_option('#wrAs', 'osdp'); await settle(pg); f_ = await facts(pg); check(txt(await card(pg, 'h9')).startswith('Profil d’OSD') and 'Profil 1' in f_[0] and 'Profil 3' in f_[1], 'and can be changed: the profile Betaflight takes for these values %r' % f_)
    await sec(pg, 'channels'); await sec(pg, 'wire'); await settle(pg); check(txt(await card(pg, 'h9')).startswith('Profil d’OSD'), 'kept'); await need(pg, 'h9'); await pg.select_option('#wrAs', ''); await settle(pg); check(txt(await card(pg, 'h9')).startswith('OSD SD'), 'back to its name')
    n = await ev(pg, "() => __etxTest.MV.dirty"); check(not n, 'nothing of this is a change of the model')
    # INAV: the three OSD layouts, with the modes to set
    await ctx.close(); ctx, pg = await fresh(b, url, errs, files(BARE, RADIO)); await pg.click('[data-veh=quad]'); await settle(pg, 400); await write(pg); await pg.click('#wrKind'); await settle(pg); await pg.select_option('#wrFcSel', 'inav'); await pri(pg); await settle(pg); await tie(pg, 'osda', 'SD'); l = await link(pg, 'osda'); fc = txt(await pg.inner_text('#wrFc')); check(l and l['v'] == ['l0', 'l1', 'l2'] and 'OSD ALT 1 sur AUX' in fc and 'OSD ALT 2 sur AUX' in fc and 'ALT 3' not in fc, 'INAV: a layout per position, and the modes to set: ' + fc)
    await ctx.close(); ctx, pg = await fresh(b, url, errs, files(BARE, RADIO)); await pg.click('[data-veh=quad]'); await settle(pg, 400); await write(pg); await tie(pg, 'ledp', 'SD'); fc = txt(await pg.inner_text('#wrFc')); f_ = await facts(pg); check('onglet Adjustments : profil des LEDs' in fc and 'Course' in f_[0] and 'Balise' in f_[1] and 'État' in f_[2], 'Betaflight: the LED profile of each position %r %s' % (f_, fc))
    await tie(pg, 'osd', 'SB'); l = await link(pg, 'osd'); check(l and not await pg.locator('#wrAsQ').count() and txt(await card(pg, 'ch%d' % l['ch'])).startswith('Masquer l’OSD'), 'made here: its name leaves no doubt'); await ctx.close()

async def f_copy(b, url, errs):
    extra = {'SOUNDS/fr/osd1.wav': B64(b'RIFF1'), 'SOUNDS/fr/mdv_acro.wav': B64(b'RIFF2'), 'SOUNDS/fr/other.wav': B64(b'RIFF3'), 'SCRIPTS/FUNCTIONS/lib.lua': 'return function() playFile("fromlib.wav") end', 'SOUNDS/fr/fromlib.wav': B64(b'RIFF4'), 'SOUNDS/fr/unused.wav': B64(b'RIFF5')}
    ctx, pg = await fresh(b, url, errs, his(VOICE + '\n-- loadScript("/SCRIPTS/FUNCTIONS/lib.lua")\n', **extra)); r = await ev(pg, "async () => [...__etxTest.W.extra.keys()].sort()"); u = await ev(pg, "async () => __etxTest.used ? [...(await __etxTest.used()).keys()].sort() : null")
    want = ['/scripts/functions/annonc.lua', '/scripts/functions/lib.lua', '/sounds/fr/osd1.wav', '/sounds/fr/mdv_acro.wav', '/sounds/fr/fromlib.wav']; check(u is not None and all(w in u for w in want) and '/sounds/fr/unused.wav' not in u and '/sounds/fr/other.wav' not in u, 'what goes with the model: the script, what it opens, the sounds they name %r' % u); await ctx.close()

async def f_phone(b, url, errs):
    for lang in ('fr', 'en'):
        ctx, pg = await fresh(b, url, errs, his(), lang, viewport={'width':390, 'height':844}, has_touch=True, is_mobile=True, device_scale_factor=2); await known(pg); await fit(pg, 'phone ' + lang)
        for k in ('h9', 'h4', 'h7'):
            await need(pg, k, True); await settle(pg, 300); await fit(pg, 'phone %s %s' % (lang, k)); w = await ev(pg, "() => { const t = document.querySelector('#wrFacts table'); return [t.scrollWidth, t.clientWidth, t.getBoundingClientRect().right <= innerWidth]; }"); check(w[0] <= w[1] + 1 and w[2], 'the table fits %r' % w); await shot(pg, 'p_%s_%s' % (lang, k), True); await need(pg, k, True)
        r = await roles(pg, 'SC'); check(len(r) == 3 and ('muted' in r[1] if lang == 'en' else 'coupées' in r[1]), 'the roles, %s %r' % (lang, r)); await fit(pg, 'phone roles ' + lang); await shot(pg, 'p_%s_SC' % lang, True); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('facts', f_facts), ('lua', f_lua), ('test', f_test), ('as', f_as), ('copy', f_copy), ('phone', f_phone)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui44')
if __name__ == '__main__': asyncio.run(main())
