# 0.18.0, 0.19.0: "Connect", a control of the radio linked to a need, without handling logical switches.
#  drone: a bare model; the craft asked once; a need added then a control, a control then a need, drag; arming tried right and wrong, with the reason
#         of a refusal; conditions added and taken off; a control already used is never taken without asking; one step of Undo per link; saved, read again;
#  needs: every need of the list, with the different kinds of controls, for every craft and controller;
#  own:   a real model made by hand: every channel recognised with its positions, changed part by part, everything else to the byte; its arming corrected;
#  cond:  the conditions on a telemetry value and on another switch, set by hand, tried right and wrong;
#  wing:  a plane without controller on a radio with 13 controls and a 6-position selector; motor cut, flaps, rates, timer; then a car (neutral throttle);
#  pages: the pages of buttons: linked, tried, made on free keys, and seen on the Buttons page;
#  read:  nothing changes in Read mode; without the file of the radio nothing can be linked, and it is said;
#  phone: all of it with a finger, French and English, light and dark, nothing out of the screen, targets large enough.
import asyncio, os, re, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui34.py'), encoding='utf-8').read().split('\nasync def main():')[0], 'ui34.py', 'exec'))
import json, subprocess
from fakefs import new_if_asked
BARE = subprocess.run(['node', '-e', """const {objOf,arr,ED,BASE}=require('./test/linkcases.js'),o=objOf(BASE);const r=ED.apply(BASE,Object.keys(o.logicalSw||{}).map(k=>({n:+k+1,ls:null})),{sections:{mixData:arr(o.mixData).filter(x=>+x.destCh<4).map(x=>Object.assign({},x,{weight:'100',offset:'0'})),customFn:{},gvars:{}}});process.stdout.write(Buffer.from(r.text.replace('name: "TinyWhoop"','name: "Neuf"'),'latin1'))"""], cwd=ROOT, capture_output=True, check=True).stdout.decode('latin1')
OWN = FIXT / 'user_20261215'; lat = lambda f: open(f, encoding='latin1', newline='').read()
OWNM, OWNR, OWNT = lat(OWN / 'companion_model1.yml'), lat(OWN / 'companion_radio.yml'), open(OWN / 'TinyWhoop.txt', encoding='utf-8', newline='').read()
R16 = lat(FIXT / 'radio_16.yml'); SHOT = os.environ.get('WIRE_SHOTS', '')
async def shot(pg, n, full=False):
    if SHOT: await pg.screenshot(path='%s/%s.png' % (SHOT, n), full_page=full)
async def ev(pg, js, a=None): return await pg.evaluate(js, a)
LINKS = "() => __etxTest.MV.wire.ctx.links.map(l => { const x = Object.assign({}, l); delete x.own; delete x.key; return x; })"
async def links(pg): return await ev(pg, LINKS)
async def link(pg, need): return next((x for x in await links(pg) if x['need'] == need), None)
out = lambda pg: pg.inner_text('#wrOut')
ch = lambda pg, n: ev(pg, "n => Math.round(__etxTest.T.outs()[n - 1] / 10.24)", n)
async def settle(pg, w=260): await pg.wait_for_timeout(w)
async def tap(pg, c, touch=False):
    e = pg.locator('#wr g[data-c="%s"] .hit' % c).first if not await pg.locator('#wr .wroth [data-c="%s"]' % c).count() else pg.locator('#wr .wroth [data-c="%s"]' % c)
    await (e.tap() if touch else e.click()); await settle(pg, 170)
async def yes(pg):   # a control already used: both
    if await pg.locator('#wrUsed').count(): await pg.click('#modal footer .pri'); await settle(pg)
async def need(pg, k, touch=False):
    if await ev(pg, "__etxTest.MV.wire.state.sel") == k: return
    e = pg.locator('#wr [data-n="%s"]' % k); await (e.tap() if touch else e.click()); await settle(pg, 170)
async def add(pg, nd, touch=False):   # a need of the list, then waiting for its control
    await (pg.tap if touch else pg.click)('#wrMore'); await settle(pg, 120); await (pg.tap if touch else pg.click)('.wrall [data-need="%s"]' % nd); await settle(pg, 170)
async def tie(pg, nd, c, touch=False): await add(pg, nd, touch); await tap(pg, c, touch); await yes(pg)
async def slide(pg, sel, v): await pg.locator(sel).evaluate("(e, v) => { e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); }", v); await settle(pg, 120)
THR = '#wrSet input[data-key="Thr"]'
async def press(pg, tok, w=300): await pg.click('#wrSet [data-st="%s"]' % tok); await settle(pg, w)
async def write(pg):
    if not await ev(pg, '__etxTest.MV.state.edit'): await pg.click('#bWrite'); await settle(pg)
async def fresh(b, url, errs, files, lang='fr', **o):
    ctx, pg = await page(b, errs, lang, **o); await start(pg, url); await place_with(pg, 'SD', files); await new_if_asked(pg); await sec(pg, 'wire'); await settle(pg, 400); return ctx, pg
def files(model, radio, txt=None):
    f = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':model}
    if radio: f['RADIO/radio.yml'] = radio
    if txt: f['SCRIPTS/SWPAGE/TinyWhoop.txt'] = txt
    return f
async def fit(pg, tag):
    r = await ev(pg, """() => { const W = document.documentElement.clientWidth, bad = [], small = []; for (const e of document.querySelectorAll('#wr *')){ const b = e.getBoundingClientRect(); if (!b.width || e.closest('svg') || e.closest('.wrtabs') || e.closest('.wrclip')) continue; if (b.right > W + 1 || b.left < -1) bad.push(e.className + ' ' + Math.round(b.right)); if (e.matches('button,select,input[type=number],summary') && b.height < 35 && !e.matches('.linkbtn')) small.push((e.id || e.className) + ' ' + Math.round(b.height)); }
      return {over:document.documentElement.scrollWidth - W, bad:bad.slice(0, 4), small:small.slice(0, 6), cut:[...document.querySelectorAll('#wr .wrnm b, #wr .wrgist, #wr .wrst, #wr .wrb, #wr .wrar')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map(e => e.innerText).slice(0, 4)}; }""")
    check(r['over'] <= 0 and not r['bad'] and not r['small'] and not r['cut'], '%s: nothing out of the screen, nothing cut, targets large enough %r' % (tag, {k: v for k, v in r.items() if v}))
WIRED = "() => [...document.querySelectorAll('#wrWires g[data-w]')].map(g => [g.dataset.w, +g.getAttribute('opacity'), g.children[1].getAttribute('stroke'), g.children[1].getAttribute('stroke-dasharray') || '', +g.children[1].getAttribute('stroke-width')])"
async def wired(pg):   # the wires, once drawn and still (a busy machine draws them later)
    w = await ev(pg, WIRED)
    for _ in range(12):
        await pg.wait_for_timeout(90); n = await ev(pg, WIRED)
        if n and n == w: break
        w = n
    return w
async def wire(pg, c, k, tag):
    # the wire leaves the control and reaches the card of its need
    r = await ev(pg, """([c, k]) => { const g = document.querySelector('#wrWires g[data-w="' + k + '|' + c + '"]'); if (!g) return 'none'; const [a, z] = [...g.querySelectorAll('circle')].map(e => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }), near = (q, e, m) => { const b = e.getBoundingClientRect(); return q[0] > b.left - m && q[0] < b.right + m && q[1] > b.top - m && q[1] < b.bottom + m; };
      const h = document.querySelector('#wr g[data-c="' + c + '"] .hit'); return [near(a, h, 6), near(z, document.querySelector('#wr [data-n="' + k + '"]'), 6)]; }""", [c, k]); check(r == [True, True], '%s: the wire goes from %s to its need %r' % (tag, c, r))
undo_all = "async (n) => { for (let i = 0; i < n; i++){ document.querySelector('#bUndo').click(); await new Promise(r => setTimeout(r, 30)); } }"
gist = lambda pg, k: ev(pg, "k => { const e = document.querySelector('#wr [data-n=\"' + k + '\"] .wrgist'); return e ? e.innerText.trim() : ''; }", k)

async def drone(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(BARE, RADIO)); start0 = await T(pg, 'MODELS/model1.yml')
    check(await pg.locator('.wrvehs button').count() == 6 and not await pg.locator('#wrDesk').count(), 'a model that says nothing of itself: the craft is asked'); await shot(pg, 'd0'); await pg.click('[data-veh=quad]'); await settle(pg, 500)
    x = await pg.inner_text('#wr'); check('Drone · Betaflight' in x and not await pg.locator('.wrneed').count() and not re.search('libre|passez en écriture|Lecture :', x), 'drone: Betaflight proposed; nothing linked: no card, no message about reading or writing')
    await tap(pg, 'SE'); check(not await links(pg) and await pg.locator('.wrctl.sel').count() == 1 and not await pg.locator('#wrLinkTo').count() and 'Relié à rien' in await pg.inner_text('#wrSet'), 'Read mode: a control touched says what it does, and nothing can be changed'); await write(pg)
    text0 = await ev(pg, '__etxTest.MV.state.text')
    # a control, then what it must do
    check(await pg.locator('#wrLinkTo').count() == 1, 'Write mode: the same control can be linked'); await pg.click('#wrLinkTo'); await settle(pg); d = await pg.inner_text('#modal'); check('SE : que doit-il faire ?' in d and 'Conseillés' in d and await pg.locator('[data-need=tilt]').count() == 0, 'the needs that suit it, the usual ones first'); await pg.click('[data-need=arm]'); await settle(pg); l = await link(pg, 'arm')
    check(l and l['c'] == 'SE' and l['ch'] == 4 and l['arm'] and l['cond'] == [{'k':'thr'}], 'SE → Arm: CH5, throttle low asked %r' % l); await wire(pg, 'SE', 'ch4', 'computer'); check(await gist(pg, 'ch4') == 'SE↓ + gaz ↓', 'the positions are written: %s' % await gist(pg, 'ch4')); await shot(pg, 'd1')
    check((await pg.inner_text('#wrFc')).startswith('Betaflight, onglet Modes : ARM sur AUX 1 (CH5), de 1500 à 2100'), 'the line to set in Betaflight, ready to copy')
    # tried: the right gesture, then the wrong ones
    check(await ev(pg, "Math.round(__etxTest.T.sim.analog(__etxTest.T.sim.stickIndex('Thr')) / 10.24)") == -100, 'the throttle of the test starts low'); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé') and await ch(pg, 5) == 100, 'right gesture: armed')
    await slide(pg, THR, 70); await settle(pg); check((await out(pg)).startswith('Armé'), 'throttle up: stays armed'); await press(pg, 'SE0'); check((await out(pg)).startswith('Désarmé') and await ch(pg, 5) == -100, 'switch back: disarmed at once')
    await press(pg, 'SE2'); x = await out(pg); check('Refusé : les gaz ne sont pas en bas' in x and 'Remettez SE vers le haut' in x, 'throttle up: refused, and why (%s)' % x.replace('\n', ' / ')); await slide(pg, THR, -100); await settle(pg, 400); x = await out(pg); check(x.startswith('Désarmé') and 'au moment où SE a bougé' in x, 'throttle down again, switch still down: never arms by itself'); await press(pg, 'SE0')
    # a condition more, a condition less
    await pg.check('#wrC_hold'); await settle(pg); l = await link(pg, 'arm'); check({'k':'sw', 'tok':'SF2'} in l['cond'] and 'SF tenu' in await pg.inner_text('#wrSay') and await gist(pg, 'ch4') == 'SE↓ + gaz ↓ + SF↓', 'SF held asked too: %s' % await pg.inner_text('#wrSay')); await wire(pg, 'SF', 'ch4', 'condition')
    await press(pg, 'SE2'); check('SF n’est pas tenu' in await out(pg), 'without SF: refused, and why'); await press(pg, 'SE0'); await pg.click('#wrSet [data-lk^="sw:"]'); await settle(pg); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé'), 'SF held by its padlock: armed'); await press(pg, 'SE0'); await pg.click('#wrSet [data-lk^="sw:"]')
    await pg.select_option('#wrAddC', 'link'); await settle(pg); check('la liaison établie' in await pg.inner_text('#wrSay'), 'a condition added from the list'); await press(pg, 'SE2'); check('pas de liaison' in await out(pg), 'no link: refused'); await press(pg, 'SE0'); await pg.check('#wrTele'); await pg.click('#wrSet [data-lk^="sw:"]'); await settle(pg); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé'), 'link up: armed'); await press(pg, 'SE0'); await pg.click('#wrSet [data-lk^="sw:"]')
    await pg.click('#wrSet [data-delc]'); await settle(pg); check(not any(q['k'] == 'link' for q in (await link(pg, 'arm'))['cond']), 'and taken off')
    # a need, then its control
    await add(pg, 'mode'); check(await pg.locator('.wrneed.free').count() == 1 and await pg.locator('.wrctl.ok').count() >= 5 and await pg.locator('.wrctl.no').count() >= 1 and 'Touchez maintenant' in await pg.inner_text('#wrSet'), 'a need added: the controls that suit are outlined (%d), the others are not' % await pg.locator('.wrctl.ok').count()); await shot(pg, 'd2'); await tap(pg, 'SA'); l = await link(pg, 'mode'); check(l['ch'] == 5 and l['v'] == ['angle', 'horizon', 'acro'] and l['w'] == [-100, 0, 100], 'Flight mode ← SA: CH6')
    check(await pg.locator('#wrChan option[value="4"]').get_attribute('disabled') is not None and await pg.locator('#wrChan option:not([disabled])').count() >= 6, 'CH5 stays kept for the arming')
    fc = await pg.inner_text('#wrFc'); check('ANGLE sur AUX 2 (CH6), de 900 à 1250' in fc and 'HORIZON sur AUX 2 (CH6), de 1250 à 1750' in fc, 'the two ranges for Betaflight: ' + fc); await pg.select_option('#wrV1', 'acro'); await settle(pg); l = await link(pg, 'mode'); fc = await pg.inner_text('#wrFc'); check(l['v'] == ['angle', 'acro', 'acro'] and l['w'] == [-100, 0, 0] and 'HORIZON' not in fc and 'ANGLE' in fc, 'one choice changed: values and ranges follow')
    await press(pg, 'SA1'); check((await out(pg)).startswith('Acro'), 'tried'); await press(pg, 'SA0'); check((await out(pg)).startswith('Angle') and await ch(pg, 6) == -100, 'and back')
    # drag, on a need just added
    await add(pg, 'pit'); await ev(pg, "document.querySelector('#modelview').scrollTop = 0"); await settle(pg)
    async def drag(c, sel):
        a = await pg.locator('#wr g[data-c="%s"] .hit' % c).first.bounding_box(); n = await pg.locator(sel).bounding_box(); await pg.mouse.move(a['x'] + a['width'] / 2, a['y'] + a['height'] / 2); await pg.mouse.down(); await pg.mouse.move(a['x'] + 50, a['y'] + 60, steps=4); await pg.mouse.move(n['x'] + n['width'] / 2, n['y'] + n['height'] / 2, steps=6)
    await drag('P1', '#wr [data-n="n:pit"]'); check(await pg.locator('.wrneed.over').count() == 1, 'the need under the pointer is marked'); g = await pg.locator('#wr li:has([data-n="n:pit"]) .wrgo').bounding_box(); await pg.mouse.move(g['x'] + g['width'] / 2, g['y'] + g['height'] / 2, steps=3); check(await pg.locator('.wrneed.over').count() == 1, 'on the arrow of its card too (0.21.1)'); await pg.mouse.up(); await settle(pg); l = await link(pg, 'pit')
    check(l and l['c'] == 'P1' and l['cond'] == [{'k':'off'}] and 'seulement avec l’appareil désarmé' in await pg.inner_text('#wrSay'), 'S1 dragged to PIT: only when disarmed, from the start'); k = 'ch%d' % l['ch']
    # the two ways to turn a pot, both named
    check(await pg.locator('.wrdir').count() == 2 and 'vers le haut' in await pg.inner_text('.wrdir[data-dir=up]') and 'vers le bas' in await pg.inner_text('.wrdir[data-dir=down]') and await pg.get_attribute('.wrdir[data-dir=up]', 'aria-pressed') == 'true', 'a pot: turning up or turning down, both offered'); await pg.click('.wrdir[data-dir=down]'); await settle(pg); l = await link(pg, 'pit'); check(l['below'] is True and '< 50 %' in await gist(pg, k) and 'tourné vers le bas' in await pg.inner_text('#wrSay'), 'turning down: %s' % await gist(pg, k)); await pg.click('.wrdir[data-dir=up]'); await settle(pg); check((await link(pg, 'pit'))['below'] is False and '> 50 %' in await gist(pg, k), 'turning up again')
    # taken: asked, never silently
    await add(pg, 'beep'); await tap(pg, 'SF'); h_ = await pg.inner_text('#modal'); check('SF sert déjà à : armer' in h_ and not await link(pg, 'beep'), 'SF already guards the arming: asked first (%s)' % h_.replace('\n', ' ')); await pg.click('#modal footer button:not(.pri)'); await settle(pg); check(not await link(pg, 'beep'), 'left'); await tap(pg, 'SF'); await yes(pg); l = await link(pg, 'beep'); check(l and l['c'] == 'SF' and l['act'] == 'hold', 'both')
    for k, s_ in (('toggle', 'L’appui suivant'), ('long', 'tenu une seconde'), ('ltog', 'Un autre appui long'), ('hold', 'Tant que vous tenez')): await pg.click('[data-act=%s]' % k); await settle(pg); check(s_ in await pg.inner_text('#wrSay') and (await link(pg, 'beep'))['act'] == k, 'way to press: ' + k)
    # a control dropped on a need that already has one: both, or instead; never by itself
    k = 'ch%d' % (await link(pg, 'beep'))['ch']; await ev(pg, "document.querySelector('#modelview').scrollTop = 0"); await settle(pg); await drag('SC', '#wr [data-n="%s"]' % k); await pg.mouse.up(); await settle(pg); d = await pg.inner_text('#modal'); check('Les deux ensemble' in d and 'SC à la place de SF' in d and 'SF↓ + SC↓' in d, 'SC dropped on a need already linked: the two ways are offered'); await shot(pg, 'd2b'); await pg.keyboard.press('Escape'); await settle(pg); check((await link(pg, 'beep'))['cond'] == [], 'left: nothing changed')
    await drag('SC', '#wr [data-n="%s"]' % k); await pg.mouse.up(); await settle(pg); await pg.click('#wrDropBoth'); await settle(pg); check((await link(pg, 'beep'))['cond'] == [{'k':'sw', 'tok':'SC2'}] and await gist(pg, k) == 'SF↓ + SC↓', 'both together'); await pg.click('#bUndo'); await settle(pg); await drag('SC', '#wr [data-n="%s"]' % k); await pg.mouse.up(); await settle(pg); await pg.click('#wrDropSwap'); await settle(pg); l = await link(pg, 'beep'); check(l['c'] == 'SC' and 'ch%d' % l['ch'] == k, 'one instead of the other: same channel'); await pg.click('#bUndo'); await settle(pg); check((await link(pg, 'beep'))['c'] == 'SF', 'undone')
    # another need, found by its name; one of your own
    await pg.click('#wrMore'); await pg.fill('#wrSearch', 'crash'); await settle(pg); check(await pg.locator('.wrp[data-need=turtle]').count() == 1, 'found by its name in Betaflight too'); await pg.fill('#wrSearch', 'osd'); await settle(pg); c = await pg.locator('.wrall .wrp').count(); check(1 <= c <= 3, 'search in the needs: %d' % c); await shot(pg, 'd3'); await pg.click('[data-need=osd]'); await settle(pg); await tap(pg, 'SD'); check((await link(pg, 'osd'))['c'] == 'SD', 'linked')
    await tie(pg, 'my1', 'SC'); await pg.fill('#wrName', 'Sirène 2'); await pg.keyboard.press('Tab'); await settle(pg); l = await link(pg, 'my1'); check(l['name'] == 'Sirene' and 'Sirene' in await pg.inner_text('#wrDesk'), 'a need of your own, named %r' % l['name'])
    await pg.click('[data-p="1"]'); await settle(pg); check((await link(pg, 'my1'))['pos'] == [1, 2], 'two positions on'); await pg.click('[data-p="1"]'); await settle(pg); await pg.click('[data-p="2"]'); await settle(pg); check((await link(pg, 'my1'))['pos'] == [2], 'never none at all')
    await pg.click('#wrAdv summary'); await pg.fill('#wrU1', '40'); await pg.keyboard.press('Tab'); await settle(pg); x = (await link(pg, 'my1'))['w'], await pg.inner_text('#wrAdv'); check(x[0] == [-100, 40] and '1705' in x[1], 'value sent changed %r' % (x,)); c0 = (await link(pg, 'my1'))['ch']; await pg.select_option('#wrChan', '14'); await settle(pg); check((await link(pg, 'my1'))['ch'] == 14 and not await ev(pg, "c => __etxTest.MV.state.o.mixes.some(m => m.ch === c)", c0), 'another channel: the former one is free again')
    # the control changed from the list, or with the keyboard: the settings stay
    await need(pg, 'ch5'); b4 = await link(pg, 'mode'); await pg.click('#wrSwap'); await settle(pg); check('Armer' in await pg.inner_text('.wrall [data-pick=SE]') and await pg.locator('.wrall [data-pick=SA]').count() == 0, 'the list says what each control does already'); await pg.click('[data-pick=SB]'); await settle(pg); l = await link(pg, 'mode'); check(l['c'] == 'SB' and l['v'] == b4['v'] and l['ch'] == b4['ch'], 'Change the control: SB instead of SA, same choices, same channel'); await pg.click('#bUndo'); await settle(pg); check((await link(pg, 'mode'))['c'] == 'SA', 'undone: SA again')
    await pg.locator('#wr g[data-c="SB"]').focus(); await pg.keyboard.press('Enter'); await settle(pg); check(await ev(pg, "__etxTest.MV.wire.state.ctl") == 'SB' and 'SB' in await pg.inner_text('#wrSet'), 'with the keyboard too')
    b4 = await link(pg, 'arm'); check(len(b4['cond']) >= 2, 'the arming has several conditions here %r' % b4['cond']); await need(pg, 'ch4'); await pg.click('#wrSwap'); await settle(pg); await pg.click('[data-pick=SB]'); await settle(pg); l = await link(pg, 'arm'); check(l and l['c'] == 'SB' and l['cond'] == b4['cond'] and l['ch'] == 4, 'another control for the arming: the same conditions'); await pg.click('#bUndo'); await settle(pg); check(await link(pg, 'arm') == b4, 'undone')
    # a change that the model would not accept: nothing of it stays, no step of Undo
    x = await ev(pg, """async () => { const M = __etxTest.MV, a = [M.state.text, M.state.edits.size, M.state.g.mix.size, __etxTest.S.undo.length], r = M.setMany('x', {ls:new Map([[50, {func:'FUNC_NONSENSE', def:'1,2', andsw:'NONE', delay:0, duration:0}]]), mix:new Map([[4, []]])}); await new Promise(z => setTimeout(z, 50));
      return {r, same:JSON.stringify(a) === JSON.stringify([M.state.text, M.state.edits.size, M.state.g.mix.size, __etxTest.S.undo.length]), said:!!document.querySelector('dialog[open], .dlg, [role=dialog]')}; }"""); check(x == {'r':False, 'same':True, 'said':True}, 'refused as a whole, and said %r' % x); await pg.keyboard.press('Escape'); await settle(pg)
    # what is written is shown, and is what the other parts show
    await need(pg, 'ch4'); await pg.click('#wrDet summary'); w = await pg.inner_text('#wrDet'); check(w.count('L') >= 4 and 'CH5' in w, 'the settings written are listed'); await shot(pg, 'd4', True)
    ls = await links(pg); await fit(pg, 'drone, computer')
    # one Undo per link
    n = await ev(pg, '__etxTest.S.undo.length'); await pg.click('#bUndo'); await settle(pg); check((await link(pg, 'my1'))['ch'] == c0, 'Undo: one step back'); await pg.click('#bRedo'); await settle(pg); check(await links(pg) == ls, 'Redo')
    await ev(pg, undo_all, n); await settle(pg); check(await ev(pg, '__etxTest.MV.state.text') == text0 and not await links(pg), 'all undone (%d steps): the model is what it was, to the byte' % n)
    await ev(pg, undo_all.replace('bUndo', 'bRedo'), n); await settle(pg); check(await links(pg) == ls, 'all done again')
    # saved, opened again
    t = await save(pg); await settle(pg, 400); m = await T(pg, 'MODELS/model1.yml'); check(m != start0 and 'FUNC_EDGE' in m, 'written on the card'); await pg.reload(); await pg.wait_for_timeout(900)
    await ctx.close(); ctx, pg = await fresh(b, url, errs, files(m, RADIO)); check('Drone' in await pg.inner_text('#wrKind') and await links(pg) == ls, 'opened on another device: a drone, and the same links'); await ctx.close()

async def every_need(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(BARE, R16)); done = 0
    await ev(pg, '__etxTest.MV.setEdit(true)')
    for veh in ('quad', 'plane', 'glider', 'heli', 'car', 'boat'):
        for fc in await ev(pg, "v => WIRES.FC_OF[v]", veh):
            r = await ev(pg, """async ([veh, fc]) => { const tick = () => new Promise(r => setTimeout(r, 0)), MV = __etxTest.MV, W = WIRES, bad = []; let n = 0; localStorage.setItem('etxm.wire', JSON.stringify({Neuf:{veh, fc}})); MV.wire.reset(); MV.render(); await tick(); const t0 = MV.state.text;
              let ix = 0; for (const nd of W.NEEDS.filter(q => W.fits(q, veh, fc))) for (const t of ['2', '3', 'm', '6', 'p'].filter(t => { const c = MV.wire.ctx.ctls.find(q => q.t === t); return c && W.can(nd, c); }).filter((_, i, a) => a.length < 3 || i === ix % a.length || i === (ix + 2) % a.length)){ ix++; const C = MV.wire.ctx, c = C.ctls.find(q => q.t === t); const w = MV.wire, ad = w.added(); ad.length = 0; ad.push(nd.id); w.reset(); MV.render(); const x = w.ctx.items.find(q => q.key === 'n:' + nd.id); if (!x){ bad.push(nd.id + ' not in the list'); continue; }
                w.join(x, c.id, true); await tick(); const l = w.ctx && w.ctx.links.find(q => q.need === nd.id); if (!l){ bad.push(veh + '/' + fc + ' ' + nd.id + ' ' + c.id + ' not read back'); } else { n++; const s = document.querySelector('#wrSay').innerText, a = document.querySelector('#wrSet').innerText; if (!s || /undefined|null|NaN|\\{|wr[A-Z]/.test(s + a)) bad.push(nd.id + ' ' + c.id + ': ' + (s + a).match(/.{0,30}(undefined|null|NaN|\\{|wr[A-Z]).{0,20}/)[0]); }
                const b = document.querySelector('#bUndo'); for (let k = 0; k < 3 && MV.state.text !== t0; k++){ b.click(); await tick(); } if (MV.state.text !== t0){ bad.push(nd.id + ' cannot be undone'); break; } } return {n, bad}; }""", [veh, fc]); done += r['n']; check(not r['bad'], '%s / %s: every need, with the different kinds of controls in turn %d %r' % (veh, fc, r['n'], r['bad'][:3])); check(r['n'] > 20, 'enough of them')
    print('ok - %d links made, read back and undone' % done); await ctx.close()

async def kind(pg, veh=None, fc=None):
    await pg.click('#wrKind'); await settle(pg, 120)
    if veh: await pg.select_option('#wrVeh', veh)
    if fc: await pg.select_option('#wrFcSel', fc)
    await pg.click('#modal footer .pri'); await settle(pg, 400)
SAME = """([a, ch]) => { const o = (t) => MODELREAD && ETXYAML.obj(ETXYAML.parse(t).root), p = o(a), q = o(__etxTest.MV.state.text), N = (x) => x && typeof x === 'object' ? (Array.isArray(x) ? x.map(N) : Object.fromEntries(Object.keys(x).sort().map(k => [k, N(x[k])]).filter(([, v]) => !['0', '', 'NONE', null].includes(v) && !(v && typeof v === 'object' && !Object.keys(v).length)))) : x, J = (x) => JSON.stringify(N(x)), arr = (x) => Array.isArray(x) ? x : Object.values(x || {}), other = (z) => arr(z.mixData).filter(x => +x.destCh !== ch).map(x => J(x)).join(), bad = [];
  if (other(p) !== other(q)) bad.push('mixes'); for (const k of new Set(Object.keys(p).concat(Object.keys(q)))) if (!['mixData', 'logicalSw', 'customFn', 'manuallyEdited'].includes(k) && J(p[k]) !== J(q[k])) bad.push(k); const L = (z) => z.logicalSw || {}, F = (z) => z.customFn || {}, chg = (f) => [...new Set(Object.keys(f(p)).concat(Object.keys(f(q))))].filter(k => J(f(p)[k]) !== J(f(q)[k])).map(k => +k + 1); return {bad, ls:chg(L), sf:chg(F)}; }"""
async def own(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(OWNM, OWNR, OWNT)); check(not await links(pg), 'a real model made by hand')
    for k, w, s in (('h4', 'Armer', 'SE↓ + SF↓ + gaz ↓'), ('h5', 'Mode de vol', 'SA ↑ − ↓'), ('h6', 'Mode tortue', 'SB↓ + SF↓'), ('h7', 'Buzzer', 'SC↓'), ('h11', 'Puissance vidéo (mode PIT)', 'S1 < −90 %'), ('h10', 'Airmode', 'OFF : SB− + SF↓'), ('h9', 'OSD', 'SD ↑ − ↓'), ('h8', 'PID', 'PID1 · PID2 · PID3')):
        x = await pg.inner_text('#wr [data-n=%s]' % k); g_ = re.sub(r'\s+', ' ', await gist(pg, k)); check(w in x and g_.startswith(s), '%s: %s' % (w, g_))
    t0 = await ev(pg, '__etxTest.MV.state.text'); await write(pg)
    # the turtle and the airmode: the same two switches, told apart by their positions, on the drawing too
    await need(pg, 'h6'); nm = "() => [...document.querySelectorAll('.wrname.lit text')].map(e => e.textContent).sort().join(' ')"; a = await ev(pg, nm); await need(pg, 'h10'); c = await ev(pg, nm); check('SB↓' in a and 'SF↓' in a and 'SB−' in c and 'SF↓' in c, 'on the drawing: %s / %s' % (a, c))
    # one value: this value only
    async def diff(ch): return await ev(pg, SAME, [t0, ch])
    async def undo(): 
        await pg.click('#bUndo'); await settle(pg); check(await ev(pg, '__etxTest.MV.state.text') == t0, 'undone: to the byte')
    await need(pg, 'h6'); check(await pg.locator('.wrrow').count() == 2 and await pg.input_value('#wrRb1') == '2', 'the turtle: its line, and its two beeps'); await pg.fill('#wrRw0', '80'); await pg.keyboard.press('Tab'); await settle(pg); d = await diff(6); check(d == {'bad':[], 'ls':[], 'sf':[]} and await ev(pg, "__etxTest.MV.state.o.mixes.filter(m => m.ch === 6).map(m => m.warn || 0).join()") is not None and 'weight: 80' in await ev(pg, '__etxTest.MV.state.text'), 'one value changed: nothing else %r' % d); await undo()
    # its beeps
    await pg.select_option('#wrRb1', '3'); await settle(pg); w = await ev(pg, "() => Object.values(__etxTest.MV.wire.ctx.obj.mixData).filter(x => +x.destCh === 6).map(x => x.mixWarn).join()"); d = await diff(6); check(w == '0,3' and d == {'bad':[], 'ls':[], 'sf':[]}, 'three beeps instead of two'); await undo()
    # a position: the logical switch of the condition only, and the line of the beeps follows
    await pg.select_option('#wrPs0_0p', 'SB1'); await settle(pg); d = await diff(6); check(d['bad'] == [] and d['ls'] == [7] and d['sf'] == [] and (await gist(pg, 'h6')).startswith('SB− + SF↓'), 'SB in the middle: L7 only %r' % d); await undo()
    # a control instead of another one: position for position
    await pg.click('#wrSwap'); await settle(pg); await pg.click('[data-pick=SD]'); await settle(pg); check((await gist(pg, 'h6')).startswith('SD↓ + SF↓'), 'SD instead of SB: %s' % await gist(pg, 'h6')); d = await diff(6); check(d['bad'] == [] and d['ls'] == [7], 'L7 only again %r' % d); await undo()
    # a condition more, then less: his model again
    await pg.select_option('#wrAddRs0' if await pg.locator('#wrAddRs0').count() else '#wrAddR0', 'off'); await settle(pg); check('désarmé' in await gist(pg, 'h6'), 'one more condition: %s' % await gist(pg, 'h6')); d = await diff(6); check(d['bad'] == [], 'nothing else %r' % d); await undo()
    # its arming: shown, corrected when asked, with its values
    await need(pg, 'h4'); check(await pg.locator('#wrRisk li').count() == 3 and 'SF' in await pg.inner_text('#wrRisk'), 'its arming: the three weak points are said'); await shot(pg, 'o1')
    lv = await ev(pg, "__etxTest.MV.wire.ctx.K.eff.arm.level"); await pg.click('#wrTake'); await settle(pg); d = await modal(pg); check('même réglage' in d and 'L9' in d and 'SF tenu' in d and 'gaz en bas' in d and '1500, 2012 µs' in d, 'corrected: before and after shown, with the same values'); await shot(pg, 'o2'); await pg.click('#modal footer button:not(.pri)'); await settle(pg); check(await ev(pg, '__etxTest.MV.state.text') == t0, 'refused: nothing changed')
    await pg.click('#wrTake'); await settle(pg); await pri(pg); l = await link(pg, 'arm'); check(l['c'] == 'SE' and l['ch'] == 4 and {'k':'thr'} in l['cond'] and {'k':'sw', 'tok':'SF2'} in l['cond'] and l['w'] == [0, 100] and lv == 1024, 'the same gesture and the same values %r' % l); d = await diff(4); check(d['bad'] == [] and d['sf'] == [], 'nothing else changed %r' % d)
    await pg.click('#wrSet [data-lk^="sw:"]'); await slide(pg, THR, 60); await press(pg, 'SE2'); check('Refusé' in await out(pg), 'throttle up: refused'); await slide(pg, THR, -100); await settle(pg, 500); check((await out(pg)).startswith('Désarmé'), 'throttle down: does not arm by itself any more'); await press(pg, 'SE0'); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé'), 'the usual gesture arms'); await press(pg, 'SE0'); await pg.click('#wrSet [data-lk^="sw:"]'); await undo()
    # the pot: the other way
    await need(pg, 'h11'); check(await pg.locator('[data-part=pot]').count() >= 1, 'PIT: S1 below a limit, in clear'); await pg.select_option('#wrPs0d', '0'); await settle(pg); check('S1 > −90 %' in await gist(pg, 'h11'), 'turned the other way: %s' % await gist(pg, 'h11')); d = await diff(11); check(d['bad'] == [] and d['ls'] == [19], 'L19 only %r' % d); await undo()
    # names on the positions of the modes: the values and the beeps stay
    await need(pg, 'h5'); await pg.click('#wrTake'); await settle(pg); d = await modal(pg); check('988, 1500, 2012 µs' in d, 'naming the positions: same values said'); await pri(pg); l = await link(pg, 'mode'); check(l['c'] == 'SA' and l['w'] == [-100, 0, 100] and l['ch'] == 5, 'modes: a name for each position'); d = await diff(5); check(d == {'bad':[], 'ls':[], 'sf':[]}, 'nothing else %r' % d); await undo()
    # taken off: asked first
    await need(pg, 'h6'); await pg.click('#wrCut'); await settle(pg); check('CH7' in await modal(pg), 'taking a setting off is asked first'); await pri(pg); check(not await ev(pg, "__etxTest.MV.state.o.mixes.some(m => m.ch === 6)") and await pg.locator('[data-n="n:turtle"]').count() == 1, 'taken off: free, and still in sight to be linked again'); d = await diff(6); check(d['bad'] == [] and sorted(d['ls']) == [7, 21], 'its two logical switches only %r' % d); await undo()
    await ctx.close()

async def cond(b, url, errs):
    m = re.sub(r'(label: )TSNR(\s[\s\S]*?prec: )0', r'\1RxBt\g<2>1', OWNM, count=1); check(m != OWNM and 'RxBt' in m, 'a model with a battery sensor, one decimal'); ctx, pg = await fresh(b, url, errs, files(m, OWNR, OWNT)); await write(pg)
    # the two richest conditions, by hand: a value received by telemetry, another switch in a position
    await tie(pg, 'rth', 'SD')
    await pg.select_option('#wrAddC', 'tele'); await settle(pg); i = len((await link(pg, 'rth'))['cond']) - 1; await pg.select_option('#wrCt%d' % i, label='RxBt'); await settle(pg); await pg.fill('#wrCv%d' % i, '3.7'); await pg.keyboard.press('Tab'); await settle(pg); k = (await link(pg, 'rth'))['cond'][i]
    sen = await ev(pg, "s => __etxTest.MV.wire.ctx.obj.telemetrySensors[/\\d+/.exec(s)[0]]", k['src']); check(sen['label'] == 'RxBt' and k['v'] == round(3.7 * 10 ** int(sen.get('prec', 0))) and not k['below'] and await pg.input_value('#wrCv%d' % i) == '3.7' and 'RxBt' in await pg.inner_text('#wrSay') and re.search(r'3[.,]7', await pg.inner_text('#wrSay')), 'RxBt above 3.7: kept in the unit of the radio %r, said: %s' % (k, await pg.inner_text('#wrSay')))
    await press(pg, 'SD2'); x = await out(pg); check('RxBt n’a pas la bonne valeur' in x, 'nothing received: refused, and why (%s)' % x.replace('\n', ' / ')); await pg.check('#wrTele'); await pg.fill('#wrSet [data-tv]', '3.9'); await settle(pg, 500); check('Refusé' not in await out(pg) and await ch(pg, l0 := (await link(pg, 'rth'))['ch'] + 1) == 100, '3.9 received: it works'); await pg.fill('#wrSet [data-tv]', '3.6'); await settle(pg, 500); check('RxBt n’a pas la bonne valeur' in await out(pg) and await ch(pg, l0) == -100, '3.6 received: refused')
    await pg.select_option('#wrCb%d' % i, '1'); await settle(pg, 500); check((await link(pg, 'rth'))['cond'][i]['below'] and await ch(pg, l0) == 100, 'below instead of above: 3.6 works'); await pg.click('#wrSet [data-cond="%d"] button' % i); await settle(pg); check(not any(q['k'] == 'tele' for q in (await link(pg, 'rth'))['cond']), 'condition taken off')
    await pg.select_option('#wrAddC', 'sw'); await settle(pg); i = len((await link(pg, 'rth'))['cond']) - 1; await pg.select_option('#wrC%ds' % i, label='SC'); await settle(pg); await pg.select_option('#wrC%dp' % i, 'SC1'); await settle(pg); check((await link(pg, 'rth'))['cond'][i] == {'k':'sw', 'tok':'SC1'}, 'another switch in the middle'); await press(pg, 'SC0'); x = await out(pg); check('SC n’est pas dans la bonne position' in x and await ch(pg, l0) == -100, 'SC up: refused, and why (%s)' % x.replace('\n', ' / ')); await press(pg, 'SC1'); check(await ch(pg, l0) == 100, 'SC in the middle: it works')
    await pg.select_option('#wrC%dp' % i, '!SC1'); await settle(pg); check((await link(pg, 'rth'))['cond'][i]['tok'] == '!SC1' and 'SC↑↓' in await gist(pg, 'ch%d' % (l0 - 1)), 'anywhere but the middle: %s' % await gist(pg, 'ch%d' % (l0 - 1))); await settle(pg); check(await ch(pg, l0) == -100, 'and the middle refuses now'); await press(pg, 'SC0'); check(await ch(pg, l0) == 100, 'up works'); await press(pg, 'SD0')
    await ctx.close()

async def wing(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(BARE, R16)); await pg.click('[data-veh=plane]'); await settle(pg, 500); x = await ev(pg, "() => [__etxTest.MV.wire.ctx.ctls.filter(c => c.trim === undefined).length, document.querySelectorAll('#wr g[data-c]').length, __etxTest.MV.wire.ctx.ctls.length]"); check('aucun ou autre' in await pg.inner_text('#wrKind') and x[0] == 13 and x[1] >= x[2], 'a plane without controller, 13 controls and the trims drawn %r' % x); await write(pg)
    await tie(pg, 'cut', 'SF'); l = await link(pg, 'cut'); check(l['c'] == 'SF' and l['chs'] == [2], 'motor enabled by SF, on the throttle channel'); await shot(pg, 'w1', True); await slide(pg, THR, 40); check(await ch(pg, 3) == -100 and (await out(pg)).startswith('Moteur coupé'), 'motor cut whatever the throttle'); await slide(pg, THR, -100); await press(pg, 'SF2'); await slide(pg, THR, 40); await settle(pg); check(await ch(pg, 3) == 40, 'enabled: the throttle is back')
    await tie(pg, 'flaps', 'SB'); await tie(pg, 'rates', 'SC'); l = await link(pg, 'rates'); check(l['inp'] == [0, 1, 3] and l['w'] == [60, 80, 100], 'rates: ailerons, elevator, rudder'); await pg.fill('#wrX0', '30'); await pg.keyboard.press('Tab'); await settle(pg); check((await link(pg, 'rates'))['x'] == [30, 0, 0], 'expo of a position')
    await ev(pg, "() => { __etxTest.T.sim.setStick('Ail', 1024); __etxTest.T.ui.sticks.Ail = 100; }"); await settle(pg); check(60 in [await ch(pg, n) for n in (1, 2, 4)], 'low rate: 60 %'); await press(pg, 'SC2'); check(100 in [await ch(pg, n) for n in (1, 2, 4)], 'full rate: 100 %')
    await tie(pg, 'tmr', 'SG'); await pg.fill('#wrTime', '5:30'); await pg.keyboard.press('Tab'); await settle(pg); l = await link(pg, 'tmr'); check(l['time'] == 330 and l['tmrn'] == 0, 'timer 1: 5:30 while SG is down'); await tie(pg, 'tmr0', 'SH'); l = await link(pg, 'tmr0'); check(l['src'] == 'Tmr1' and 'RESET' in await ev(pg, '__etxTest.MV.state.text') and 'All' not in re.findall(r'func: RESET\s+def: "?([^"\r\n]*)', await ev(pg, '__etxTest.MV.state.text'))[0], 'one timer reset, never the whole flight')
    await tie(pg, 'vol', 'P3'); check((await link(pg, 'vol'))['c'] == 'P3', 'volume on a pot'); await need(pg, 'cut'); await pg.click('#wrCut'); await settle(pg); check(not await link(pg, 'cut') and await ch(pg, 3) == 40, 'disconnected: the throttle channel is as before')
    await fit(pg, 'plane, computer'); await shot(pg, 'w2', True)
    await kind(pg, fc='ap'); await tie(pg, 'mode', 'P2'); l = await link(pg, 'mode'); f = await pg.inner_text('#wrFc'); check(len(l['v']) == 6 and all('FLTMODE%d = ' % i in f for i in range(1, 7)) and 'FLTMODE_CH = ' in f, 'ArduPilot: six modes on the 6-position selector, the parameters ready: ' + f); await press(pg, '6P13'); check(await ch(pg, l['ch'] + 1) == l['w'][3], 'fourth position tried')
    await kind(pg, 'car', 'none'); await tie(pg, 'cut', 'SF'); l = await link(pg, 'cut'); check(l['low'] == 0 and l['cond'] == [{'k':'mid'}], 'car: motor cut at the neutral of the throttle'); await ctx.close()

async def pages(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(OWNM, OWNR, OWNT)); await write(pg); t0, x0 = await ev(pg, '__etxTest.MV.state.text'), await ev(pg, 'SWITCHER_TXT()' if False else 'JSON.stringify(__etxTest.S.cfg.pages)'); u = await ev(pg, "__etxTest.MV.wire.ctx.ctls.filter(c => c.unit).map(c => [c.id, c.t])"); check([x[1] for x in u] == ['x', 'u'], 'the buttons of the pages are controls too %r' % u); pid = u[1][0]
    check([await x.inner_text() for x in await pg.locator('.wrtab b').all()] == ['0', '1', '2'], 'one page for the controls, one per page of buttons'); await pg.click('[data-pg="1"]'); await settle(pg, 400)
    k = await ev(pg, "() => [...document.querySelectorAll('.wrneed:not(.more)')].map(e => e.innerText.replace(/\\s+/g, ' '))"); check(len(k) == 2 and any('Limiter les gaz' in q and 'PWR1 · PWR2 · PWR3' in q for q in k) and any('PID1' in q for q in k), 'page 1: only what its buttons do %r' % k); await shot(pg, 'g1')
    # the values given by the buttons, changed from here
    await pg.click('[data-n^="g:"]'); await settle(pg); await ev(pg, "document.querySelector('#wrGvAdv').open = true"); await pg.fill('#wrG1_0', '85'); await pg.keyboard.press('Tab'); await settle(pg); check(await ev(pg, "__etxTest.S.cfg.pages[0].btn[2].outs.join()") == 'GV1=85,GV2=-20' and await ev(pg, '__etxTest.MV.state.text') == t0, 'a value of a button changed: this value only'); await pg.click('#bUndo'); await settle(pg); check(await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages)') == x0, 'undone')
    # a group already on a page, linked to something else
    await ev(pg, "() => { __etxTest.MV.wire.state.sel = ''; __etxTest.MV.render(); }"); await tie(pg, 'rth', pid); l = await link(pg, 'rth'); check(l['c'] == pid and l['pos'] == [2], 'Return to home ← the third button of the group'); await pg.click('#wrSet [data-uk$=":2"]'); await settle(pg, 500); check((await out(pg)).startswith('Retour en cours'), 'button pressed from here: on'); await pg.click('#wrSet [data-uk$=":0"]'); await settle(pg, 500); check((await out(pg)).startswith('Pilotage normal'), 'another button of the group: off')
    st = await ev(pg, "__etxTest.S.sim.secs.p0.act"); check(st.get('4') or st.get(4), 'the Buttons page shows the same button on %r' % st); await pg.click('#bUndo'); await settle(pg)
    # buttons that switched nothing: linked, with their logical switches, one step of Undo
    await pg.click('[data-pg="2"]'); await settle(pg, 400); check(await pg.locator('.wrgrp.idle').count() == 2 and not await pg.locator('.wrneed:not(.more):not(.free)').count(), 'page 2: two groups of buttons that switch nothing yet'); n = await ev(pg, '__etxTest.S.undo.length'); await pg.click('g[data-c="k:1:5-6"] .hit'); await settle(pg); await pg.click('[data-need=light]'); await settle(pg, 500)
    l = await link(pg, 'light'); o = await ev(pg, "[5, 6].map(k => __etxTest.S.cfg.pages[1].btn[k].outs.join())"); check(l and l['pos'] == [0] and all(re.match(r'L\d\d$', q) for q in o) and o[0] != o[1] and await ev(pg, '__etxTest.S.undo.length') == n + 1, 'linked: %r, the button named ON is the one that switches on' % o); await wire(pg, 'u:p1:5-6', 'ch%d' % l['ch'], 'page 2'); await pg.click('#wrSet [data-uk$=":0"]'); await settle(pg, 500); check((await out(pg)).startswith('Feux allumés'), 'tried'); check(await ev(pg, "__etxTest.S.page") == 1, 'the page of the button is the one shown on the radio')
    used = await ev(pg, "() => { const o = __etxTest.MV.wire.ctx.obj, l = __etxTest.S.cfg.pages[1].btn[5].outs[0]; const d = (o.logicalSw || {})[+l.slice(1) - 1]; return d ? d.func + ' ' + d.def : ''; }"); check(used in ('', 'FUNC_STICKY NONE,NONE') and t0.count('FUNC_STICKY') == (await ev(pg, '__etxTest.MV.state.orig')).count('FUNC_STICKY'), 'their logical switches were free: only what the buttons ask for is there (%s)' % used)
    await pg.click('#bUndo'); await settle(pg, 400); check(await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages)') == x0 and await ev(pg, '__etxTest.MV.state.text') == t0, 'one Undo: the buttons and the model as before'); await pg.click('#bRedo'); await settle(pg, 400); check((await link(pg, 'light')) == l and await ev(pg, "__etxTest.S.cfg.pages[1].btn[5].outs.join()") == o[0], 'one Redo: both again'); await pg.click('#bUndo'); await settle(pg)
    # free keys: the buttons are made, in a group for a choice
    await ev(pg, "() => __etxTest.change(c => { for (const k of [1, 2, 3, 4]) delete c.pages[1].btn[k]; c.pages[1].groups = c.pages[1].groups.filter(g => !g.sws.includes(1)); })"); await ev(pg, "() => { __etxTest.MV.wire.reset(); __etxTest.MV.wire.state.pg = '2'; __etxTest.MV.render(); }"); await settle(pg, 400); x1 = await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages)'); check(await pg.locator('.wrplus').count() == 4, 'four free keys'); await pg.click('g[data-c="k:1:2"] .hit'); await settle(pg); await pg.click('[data-need=vtx]'); await settle(pg); await pg.click('[data-nk="3"]'); await settle(pg, 500)
    l = await link(pg, 'vtx'); p = await ev(pg, "() => { const q = __etxTest.S.cfg.pages[1]; return [[1, 2, 3, 4].map(k => q.btn[k] ? q.btn[k].txt : ''), q.groups.map(g => g.sws.join('-') + g.type)]; }"); check(l and p[0] == ['', 'VTXMIN', 'VTXMOY', 'VTXMAX'] and '2-3-4RADIO' in p[1] and l['w'] == [-100, 0, 100], 'three buttons made in a group, with their names %r' % p); await shot(pg, 'g2'); await pg.click('#bUndo'); await settle(pg, 400); check(await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages)') == x1 and await ev(pg, '__etxTest.MV.state.text') == t0, 'one Undo for all of it')
    await pg.click('g[data-c="k:1:1"] .hit'); await settle(pg); await pg.click('[data-need=horn], [data-need=light]'); await settle(pg, 500); check((await link(pg, 'light') or {}).get('c') == 'u:p1:1', 'one key, one button'); await pg.click('#bUndo'); await settle(pg)
    await sec(pg, 'test'); await settle(pg); await ev(pg, "() => { const M = __etxTest.T.sim.model; document.querySelector('[data-swb=\"' + M.swNames.indexOf('SA') + ':2\"]').click(); }"); await sec(pg, 'wire'); await settle(pg); check(await ev(pg, "__etxTest.MV.wire.isTok('SA2')"), 'one radio under test: moved in TEST, seen here'); await ctx.close()

async def read(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(OWNM, None, OWNT)); await ev(pg, '__etxTest.MV.setEdit(true)'); await settle(pg); check('RADIO/radio.yml' in await pg.inner_text('#wrNoWr'), 'without the file of the radio: said, nothing can be linked'); t0 = await ev(pg, '__etxTest.MV.state.text'); await tap(pg, 'SA'); check(await ev(pg, '__etxTest.MV.state.text') == t0 and not await pg.locator('#wrMore, #wrLinkTo').count(), 'and nothing is written'); await ctx.close()
    ctx, pg = await fresh(b, url, errs, files(OWNM, OWNR, OWNT)); t0 = await ev(pg, '__etxTest.MV.state.text')
    for k in await ev(pg, "__etxTest.MV.wire.ctx.items.map(x => x.key)"):
        await pg.click('[data-pg="%d"]' % (1 if k[0] == 'g' else 0)); await settle(pg); await need(pg, k); x = await ev(pg, "() => [...document.querySelectorAll('#wrSet input, #wrSet select, #wrSet button')].filter(e => !e.disabled && !e.closest('.wrtry') && !e.matches('.linkbtn, [data-hear], [data-hearp], .wrgo, #wrAs') && e.offsetParent).map(e => e.id || e.className || e.innerText)"); x = [q for q in x if 'btn' != q]; check(not x, '%s, Read mode: nothing can be changed %r' % (k, x))
    check(await ev(pg, '__etxTest.MV.state.text') == t0 and not await pg.locator('#wrTake, #wrCut, #wrMore').count(), 'Read mode: the same model'); await need(pg, 'h4'); await press(pg, 'SE2'); check(await ev(pg, "__etxTest.MV.wire.isTok('SE2')"), 'but everything can be tried'); await ctx.close()

async def phone(b, url, errs):
    for lang, scheme in (('fr', 'light'), ('en', 'dark')):
        o = dict(PHONE, color_scheme=scheme); ctx, pg = await fresh(b, url, errs, files(BARE, RADIO), lang, **o); await fit(pg, 'phone %s, the craft' % lang); await pg.tap('[data-veh=quad]'); await settle(pg, 500); await write(pg)
        await add(pg, 'arm', True); await ev(pg, "document.addEventListener('click', e => { const q = e.target.closest('button'); if (q) (window.__clk = window.__clk || []).push(q.id || q.className); })")
        await tap(pg, 'SE', True); x = await ev(pg, "[window.__clk || [], !!document.querySelector('#modal.open .wpdlg')]"); check(x == [[], False], 'phone %s: the finger on SE presses nothing that comes under it once the page is drawn again %r' % (lang, x)); await yes(pg); l = await link(pg, 'arm'); check(l and l['c'] == 'SE', 'phone %s: linked with a finger' % lang); await wire(pg, 'SE', 'ch4', 'phone'); await fit(pg, 'phone %s, linked' % lang); await shot(pg, 'p1_' + lang)
        await pg.tap('.wrgo'); await pg.wait_for_timeout(900); y = await ev(pg, "() => { const t = document.querySelector('#wrSet .wrt').getBoundingClientRect(), n = document.querySelector('.mvnav').getBoundingClientRect(); return [Math.round(t.top - n.bottom), Math.round(t.top)]; }"); check(0 <= y[0] and y[1] < 330, 'phone %s: the button leads to the settings, their name in sight %r' % (lang, y)); await pg.tap('#wrSet [data-st="SE2"]'); await settle(pg, 350); check((await out(pg)).startswith('Armé' if lang == 'fr' else 'Armed'), 'phone %s: tried with a finger' % lang); await shot(pg, 'p2_' + lang)
        await pg.tap('#wrMore'); await settle(pg); await shot(pg, 'p3_' + lang); r = await ev(pg, "() => { const d = document.querySelector('#modal .dbody'); return d.scrollWidth - d.clientWidth; }"); check(r <= 1, 'phone %s: the list of needs fits' % lang); await pg.tap('.wrall [data-need=mode]'); await settle(pg); await tap(pg, 'SA', True); check((await link(pg, 'mode'))['c'] == 'SA', 'phone %s: modes' % lang); await fit(pg, 'phone %s, modes' % lang)
        # each text said in the language of the editor
        await pg.tap('#wrKind'); await settle(pg); k = await pg.inner_text('#modal'); await pg.keyboard.press('Escape'); await settle(pg); t = await pg.inner_text('#wr'); check(not re.search(r'\bw[rp][A-Z]\w+|undefined|\{\w+\}', t + k) and ('Flight controller' in k) == (lang == 'en'), 'phone %s: every text is there %r' % (lang, re.findall(r'\bw[rp][A-Z]\w+|undefined|\{\w+\}', t + k) or k[-400:])); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('drone', drone), ('needs', every_need), ('own', own), ('cond', cond), ('wing', wing), ('pages', pages), ('read', read), ('phone', phone)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui41')
asyncio.run(main())
