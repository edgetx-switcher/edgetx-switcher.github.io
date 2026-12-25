# 0.18.0: "Connect", a control of the radio linked to a need, without handling logical switches.
#  drone: a bare model; the craft asked once; control then need, need then control, drag; arming tried right and wrong, with the reason of a refusal; conditions
#         added and taken off; a control already used is never taken without asking; every need of the list; one step of Undo per link; saved, read again: same links;
#  own:   a real model made by hand: every channel recognised and left alone; its arming taken over: before / after shown, the three weak points gone;
#  cond:  the conditions on a telemetry value and on another switch, set by hand, tried right and wrong;
#  wing:  a plane without controller on a radio with 13 controls and a 6-position selector; motor cut, flaps, rates, timer; then a car (neutral throttle);
#  pages: a button of EdgeTX Switcher linked to a need, tried from the tab, seen on the Buttons page;
#  read:  nothing changes in Read mode; without the file of the radio nothing can be linked, and it is said;
#  phone: all of it with a finger, French and English, light and dark, nothing out of the screen, targets large enough.
import asyncio, os, re, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui34.py'), encoding='utf-8').read().split('\nasync def main():')[0], 'ui34.py', 'exec'))
import json, subprocess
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
    e = pg.locator('#wr [data-c="%s"] .hit' % c) if not c.startswith('u:') else pg.locator('#wr [data-c="%s"]' % c)
    await (e.tap() if touch else e.click()); await settle(pg, 160)
async def need(pg, k, touch=False):
    e = pg.locator('#wr [data-n="%s"]' % k); await (e.tap() if touch else e.click()); await settle(pg, 160)
async def slide(pg, sel, v): await pg.locator(sel).evaluate("(e, v) => { e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); }", v); await settle(pg, 120)
THR = '#wrSet input[data-stick="Gaz"], #wrSet input[data-stick="Throttle"]'
async def press(pg, tok, w=300): await pg.click('#wrSet [data-st="%s"]' % tok); await settle(pg, w)
async def write(pg):
    if not await ev(pg, '__etxTest.MV.state.edit'): await pg.click('#wrToEdit'); await settle(pg)
async def fresh(b, url, errs, files, lang='fr', **o):
    ctx, pg = await page(b, errs, lang, **o); await start(pg, url); await place_with(pg, 'SD', files); await sec(pg, 'wire'); await settle(pg, 400); return ctx, pg
def files(model, radio, txt=None):
    f = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':model}
    if radio: f['RADIO/radio.yml'] = radio
    if txt: f['SCRIPTS/SWPAGE/TinyWhoop.txt'] = txt
    return f
async def fit(pg, tag):
    r = await ev(pg, """() => { const W = document.documentElement.clientWidth, bad = [], small = []; for (const e of document.querySelectorAll('#wr *')){ const b = e.getBoundingClientRect(); if (!b.width || e.closest('svg')) continue; if (b.right > W + 1 || b.left < -1) bad.push(e.className + ' ' + Math.round(b.right)); if (e.matches('button,select,input[type=number],summary') && b.height < 35) small.push((e.id || e.className) + ' ' + Math.round(b.height)); }
      return {over:document.documentElement.scrollWidth - W, bad:bad.slice(0, 4), small:small.slice(0, 6), cut:[...document.querySelectorAll('#wr .wrnm b, #wr .wrwho, #wr .wrb, #wr .wrar')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.innerText).slice(0, 4)}; }""")
    check(r['over'] <= 0 and not r['bad'] and not r['small'] and not r['cut'], '%s: nothing out of the screen, nothing cut, targets large enough %r' % (tag, {k: v for k, v in r.items() if v}))

async def wire(pg, c, k, tag):
    # the thick wire leaves the control touched and reaches its need
    r = await ev(pg, """([c, k]) => { const w = [...document.querySelectorAll('#wrWires path')].filter(e => e.getAttribute('stroke-width') === '6'), z = [...document.querySelectorAll('#wrWires circle')].filter(e => e.getAttribute('r') === '6').map(e => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
      const near = (q, e) => { const b = e.getBoundingClientRect(); return q[0] > b.left - 8 && q[0] < b.right + 8 && q[1] > b.top - 8 && q[1] < b.bottom + 8; }; return [w.length, z.length === 2 && near(z[0], document.querySelector('#wr [data-c="' + c + '"]')), z.length === 2 && near(z[1], document.querySelector('#wr [data-n="' + k + '"]'))]; }""", [c, k]); check(r == [1, True, True], '%s: the wire goes from %s to its need %r' % (tag, c, r))

async def drone(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(BARE, RADIO)); start0 = await T(pg, 'MODELS/model1.yml')
    check(await pg.locator('.wrvehs button').count() == 6 and not await pg.locator('#wrDesk').count(), 'a model that says nothing of itself: the craft is asked'); await shot(pg, 'd0'); await pg.click('[data-veh=quad]'); await settle(pg, 400)
    check(await pg.input_value('#wrFcSel') == 'bf' and 'écriture' in (await pg.inner_text('#wrHint')).lower(), 'drone: Betaflight proposed; Read mode says how to write')
    await tap(pg, 'SE'); check(not await links(pg) and await pg.locator('.wrctl.sel').count() == 0, 'Read mode: touching a control changes nothing'); await write(pg)
    # control, then need
    text0 = await ev(pg, '__etxTest.MV.state.text')
    await tap(pg, 'SA'); await need(pg, 'n:mode'); check((await link(pg, 'mode'))['ch'] == 5 and await pg.locator('#wrChan option[value="4"]').get_attribute('disabled') is not None and await pg.locator('#wrChan option:not([disabled])').count() >= 6, 'modes first: CH6, and CH5 stays kept for the arming'); await pg.click('#bUndo'); await settle(pg); check(not await links(pg), 'undone'); await ev(pg, "document.querySelector('#modelview').scrollTop = 0"); await settle(pg)
    if await pg.locator('.wrctl.sel').count(): await tap(pg, 'SA')
    await tap(pg, 'SE'); check('SE' in await pg.inner_text('#wrHint') and await pg.locator('.wrneed.ok').count() >= 6, 'SE touched: the needs that suit are outlined'); await need(pg, 'n:arm'); l = await link(pg, 'arm')
    check(l and l['c'] == 'SE' and l['ch'] == 4 and l['arm'] and l['cond'] == [{'k':'thr'}], 'SE → Arm: CH5, throttle low asked %r' % l); await wire(pg, 'SE', 'ch4', 'computer'); await shot(pg, 'd1')
    check((await pg.inner_text('#wrFc')).startswith('Betaflight, onglet Modes : ARM sur AUX 1, de 1500 à 2100'), 'the line to set in Betaflight, ready to copy')
    # tried: the right gesture, then the wrong ones
    check(await ev(pg, "Math.round(__etxTest.T.sim.analog(__etxTest.T.sim.stickIndex('Thr')) / 10.24)") == -100, 'the throttle of the test starts low'); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé') and await ch(pg, 5) == 100, 'right gesture: armed')
    await slide(pg, THR, 70); await settle(pg); check((await out(pg)).startswith('Armé'), 'throttle up: stays armed'); await press(pg, 'SE0'); check((await out(pg)).startswith('Désarmé') and await ch(pg, 5) == -100, 'switch back: disarmed at once')
    await press(pg, 'SE2'); x = await out(pg); check('Refusé : les gaz ne sont pas en bas' in x and 'Remettez SE vers le haut' in x, 'throttle up: refused, and why (%s)' % x.replace('\n', ' / ')); await slide(pg, THR, -100); await settle(pg, 400); x = await out(pg); check(x.startswith('Désarmé') and 'au moment où SE a bougé' in x, 'throttle down again, switch still down: never arms by itself'); await press(pg, 'SE0')
    # a condition more, a condition less
    await pg.check('#wrC_hold'); await settle(pg); l = await link(pg, 'arm'); check({'k':'sw', 'tok':'SF2'} in l['cond'] and 'SF tenu' in await pg.inner_text('#wrSay') and 'SE + SF' in await pg.inner_text('[data-n=ch4]'), 'SF held asked too: %s' % await pg.inner_text('#wrSay'))
    await press(pg, 'SE2'); check('SF n’est pas tenu' in await out(pg), 'without SF: refused, and why'); await press(pg, 'SE0'); await pg.click('#wrSet [data-lk^="sw:"]'); await settle(pg); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé'), 'SF held by its padlock: armed'); await press(pg, 'SE0'); await pg.click('#wrSet [data-lk^="sw:"]')
    await pg.select_option('#wrAddC', 'link'); await settle(pg); check('la liaison établie' in await pg.inner_text('#wrSay'), 'a condition added from the list'); await press(pg, 'SE2'); check('pas de liaison' in await out(pg), 'no link: refused'); await press(pg, 'SE0'); await pg.check('#wrTele'); await pg.click('#wrSet [data-lk^="sw:"]'); await settle(pg); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé'), 'link simulated: armed'); await press(pg, 'SE0'); await pg.click('[data-delc]'); await settle(pg); check(len((await link(pg, 'arm'))['cond']) == 2, 'and taken off')
    # need, then control; choices
    await need(pg, 'n:mode'); check(await pg.locator('.wrctl.ok').count() == 5 and 'Mode de vol' in await pg.inner_text('#wrHint'), 'need touched: the controls that suit are outlined, not the others (%d)' % await pg.locator('.wrctl.ok').count()); await tap(pg, 'SA'); l = await link(pg, 'mode'); check(l['ch'] == 5 and l['v'] == ['angle', 'horizon', 'acro'] and l['w'] == [-100, 0, 100], 'Flight mode ← SA: CH6')
    fc = await pg.inner_text('#wrFc'); check('ANGLE sur AUX 2, de 900 à 1250' in fc and 'HORIZON sur AUX 2, de 1250 à 1750' in fc, 'the two ranges for Betaflight: ' + fc); await pg.select_option('#wrV1', 'acro'); await settle(pg); l = await link(pg, 'mode'); fc = await pg.inner_text('#wrFc'); check(l['v'] == ['angle', 'acro', 'acro'] and l['w'] == [-100, 0, 0] and 'HORIZON' not in fc and 'ANGLE' in fc, 'one choice changed: nothing left to set for it (%s)' % fc)
    await press(pg, 'SA1'); check((await out(pg)).startswith('Acro'), 'tried'); await press(pg, 'SA0'); check((await out(pg)).startswith('Angle') and await ch(pg, 6) == -100, 'and back')
    # drag
    await ev(pg, "document.querySelector('#modelview').scrollTop = 0"); await settle(pg); a = await pg.locator('#wr [data-c="P1"] .hit').bounding_box(); n = await pg.locator('#wr [data-n="n:pit"]').bounding_box(); await pg.mouse.move(a['x'] + 20, a['y'] + 40); await pg.mouse.down(); await pg.mouse.move(a['x'] + 80, a['y'] + 90, steps=4); await pg.mouse.move(n['x'] + 60, n['y'] + 20, steps=6); check(await pg.locator('.wrneed.over').count() == 1, 'dragged over a need: it lights up'); await shot(pg, 'd2'); await pg.mouse.up(); await settle(pg); l = await link(pg, 'pit')
    check(l and l['c'] == 'P1' and l['cond'] == [{'k':'off'}] and 'seulement avec l’appareil désarmé' in await pg.inner_text('#wrSay'), 'S1 dragged to PIT: only when disarmed, from the start')
    # taken: asked, never silently
    await need(pg, 'n:beep'); await tap(pg, 'SF'); h_ = await pg.inner_text('#wrHint'); check('SF sert de sécurité pour : armer' in h_ and not await link(pg, 'beep'), 'SF already guards the arming: asked first (%s)' % h_.replace('\n', ' ')); await pg.click('#wrLeave'); await settle(pg); check(not await link(pg, 'beep'), 'left'); await need(pg, 'n:beep'); await tap(pg, 'SF'); await pg.click('#wrBoth'); await settle(pg); check((await link(pg, 'beep'))['c'] == 'SF' and {'k':'sw', 'tok':'SF2'} in (await link(pg, 'arm'))['cond'], 'both wanted: both kept')
    for k, s_ in (('toggle', 'L’appui suivant'), ('long', 'tenu une seconde'), ('ltog', 'Un autre appui long'), ('hold', 'Tant que vous tenez')): await pg.click('[data-act=%s]' % k); await settle(pg); check(s_ in await pg.inner_text('#wrSay') and (await link(pg, 'beep'))['act'] == k, 'way to press: ' + k)
    # another need, found by its name; one of your own
    await pg.click('#wrMore'); await pg.fill('#wrSearch', 'crash'); await settle(pg); check(await pg.locator('.wrp[data-need=turtle]').count() == 1, 'found by its name in Betaflight too'); await pg.fill('#wrSearch', 'osd'); await settle(pg); c = await pg.locator('.wrp').count(); check(1 <= c <= 3, 'search in the needs: %d' % c); await shot(pg, 'd3'); await pg.click('[data-need=osd]'); await settle(pg); await tap(pg, 'SD'); check((await link(pg, 'osd'))['c'] == 'SD' and 'OSD DISABLE' in await pg.inner_text('#wrFc'), 'Hide the OSD ← SD')
    await pg.click('#wrMore'); await pg.click('[data-need=my1]'); await settle(pg); await tap(pg, 'SC'); await pg.fill('#wrName', 'Sirène 2'); await pg.keyboard.press('Tab'); await settle(pg); l = await link(pg, 'my1'); check(l['name'] == 'Sirene' and 'Sirene' in await pg.inner_text('#wrNeeds'), 'a need of your own, named %r' % l['name'])
    await pg.click('[data-p="1"]'); await settle(pg); check((await link(pg, 'my1'))['pos'] == [1, 2], 'two positions on'); await pg.click('[data-p="1"]'); await settle(pg); await pg.click('[data-p="2"]'); await settle(pg); check((await link(pg, 'my1'))['pos'] == [2], 'never none at all')
    await pg.click('#wrAdv summary'); await pg.fill('#wrU1', '40'); await pg.keyboard.press('Tab'); await settle(pg); x = (await link(pg, 'my1'))['w'], await pg.inner_text('#wrAdv'); check(x[0] == [-100, 40] and '1705' in x[1], 'value sent changed %r' % (x,)); c0 = (await link(pg, 'my1'))['ch']; await pg.select_option('#wrChan', '14'); await settle(pg); check((await link(pg, 'my1'))['ch'] == 14 and not await ev(pg, "c => __etxTest.MV.state.o.channels.some(x => x.ch === c)", c0), 'moved to CH15, the old channel is empty')
    # the control changed: the settings stay
    await need(pg, 'ch5'); b4 = await link(pg, 'mode'); await pg.click('#wrSwap'); await settle(pg); await tap(pg, 'SB'); l = await link(pg, 'mode'); check(l['c'] == 'SB' and l['v'] == b4['v'] and l['ch'] == b4['ch'], 'Change the control: SB instead of SA, same choices, same channel')
    await tap(pg, 'SA'); await tap(pg, 'SA'); await pg.locator('#wr [data-c="SB"]').focus(); await pg.keyboard.press('Enter'); await settle(pg); h_ = await pg.inner_text('#wrHint'); check('SB' in h_, 'with the keyboard too (%s)' % h_); await pg.click('#bUndo'); await settle(pg); check((await link(pg, 'mode'))['c'] == 'SA', 'undone: SA again')
    b4 = await link(pg, 'arm'); check(len(b4['cond']) >= 2, 'the arming has several conditions here %r' % b4['cond']); await need(pg, 'ch4'); await pg.click('#wrSwap'); await settle(pg); await tap(pg, 'SB'); l = await link(pg, 'arm'); check(l and l['c'] == 'SB' and l['cond'] == b4['cond'] and l['ch'] == 4, 'another control for the arming: the same conditions'); await pg.click('#bUndo'); await settle(pg); check(await link(pg, 'arm') == b4, 'undone')
    # a change that the model would not accept: nothing of it stays, no step of Undo
    x = await ev(pg, """async () => { const M = __etxTest.MV, a = [M.state.text, M.state.edits.size, M.state.g.mix.size, __etxTest.S.undo.length], r = M.setMany('x', {ls:new Map([[50, {func:'FUNC_NONSENSE', def:'1,2', andsw:'NONE', delay:0, duration:0}]]), mix:new Map([[4, []]])}); await new Promise(z => setTimeout(z, 50));
      return {r, same:JSON.stringify(a) === JSON.stringify([M.state.text, M.state.edits.size, M.state.g.mix.size, __etxTest.S.undo.length]), said:!!document.querySelector('dialog[open], .dlg, [role=dialog]')}; }"""); check(x == {'r':False, 'same':True, 'said':True}, 'refused as a whole, and said %r' % x); await pg.keyboard.press('Escape'); await settle(pg)
    # what is written is shown, and is what the other parts show
    await need(pg, 'ch4'); await pg.click('#wrDet summary'); w = await pg.inner_text('#wrDet'); check(w.count('L') >= 4 and 'CH5' in w, 'the settings written are listed'); await shot(pg, 'd4', True)
    ls = await links(pg); await fit(pg, 'drone, computer')
    # one Undo per link
    n = await ev(pg, '__etxTest.S.undo.length'); await pg.click('#bUndo'); await settle(pg); check((await link(pg, 'my1'))['ch'] == c0, 'Undo: one step back'); await pg.click('#bRedo'); await settle(pg); check(await links(pg) == ls, 'Redo')
    for _ in range(n): await pg.click('#bUndo'); await pg.wait_for_timeout(40)
    await settle(pg); check(await ev(pg, '__etxTest.MV.state.text') == text0 and not await links(pg), 'all undone (%d steps): the model is what it was, to the byte' % n)
    for _ in range(n): await pg.click('#bRedo'); await pg.wait_for_timeout(40)
    await settle(pg); check(await links(pg) == ls, 'all done again')
    # saved, opened again
    t = await save(pg); await settle(pg, 400); m = await T(pg, 'MODELS/model1.yml'); check(m != start0 and 'FUNC_EDGE' in m, 'written on the card'); await pg.reload(); await pg.wait_for_timeout(900)
    await ctx.close(); ctx, pg = await fresh(b, url, errs, files(m, RADIO)); check(await pg.input_value('#wrVeh') == 'quad' and await links(pg) == ls, 'opened on another device: a drone, and the same links'); await ctx.close()

async def every_need(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(BARE, R16)); await write(pg) if await pg.locator('#wrToEdit').count() else None; done = 0
    await ev(pg, '__etxTest.MV.setEdit(true)')
    for veh in ('quad', 'plane', 'glider', 'heli', 'car', 'boat'):
        for fc in await ev(pg, "v => WIRES.FC_OF[v]", veh):
            r = await ev(pg, """async ([veh, fc]) => { const tick = () => new Promise(r => setTimeout(r, 0)), MV = __etxTest.MV, W = WIRES, bad = []; let n = 0; localStorage.setItem('etxm.wire', JSON.stringify({Neuf:{veh, fc}})); MV.wire.reset(); MV.render(); await tick(); const t0 = MV.state.text;
              let ix = 0; for (const nd of W.NEEDS.filter(q => W.fits(q, veh, fc))) for (const t of ['2', '3', 'm', '6', 'p'].filter(t => { const c = MV.wire.ctx.ctls.find(q => q.t === t); return c && W.can(nd, c); }).filter((_, i, a) => a.length < 3 || i === ix % a.length || i === (ix + 2) % a.length)){ ix++; const C = MV.wire.ctx, c = C.ctls.find(q => q.t === t); const w = MV.wire; w.state.extra = nd.id; w.reset(); w.state.extra = nd.id; MV.render(); const x = w.ctx.items.find(q => q.key === 'n:' + nd.id); if (!x){ bad.push(nd.id + ' not in the list'); continue; }
                w.join(x, c.id, true); await tick(); const l = w.ctx && w.ctx.links.find(q => q.need === nd.id); if (!l){ bad.push(veh + '/' + fc + ' ' + nd.id + ' ' + c.id + ' not read back'); } else { n++; const s = document.querySelector('#wrSay').innerText, a = document.querySelector('#wrSet').innerText; if (!s || /undefined|null|NaN|\\{|wr[A-Z]/.test(s + a)) bad.push(nd.id + ' ' + c.id + ': ' + (s + a).match(/.{0,30}(undefined|null|NaN|\\{|wr[A-Z]).{0,20}/)[0]); }
                const b = document.querySelector('#bUndo'); for (let k = 0; k < 3 && MV.state.text !== t0; k++){ b.click(); await tick(); } if (MV.state.text !== t0){ bad.push(nd.id + ' cannot be undone'); break; } } return {n, bad}; }""", [veh, fc]); done += r['n']; check(not r['bad'], '%s / %s: every need, with the different kinds of controls in turn %d %r' % (veh, fc, r['n'], r['bad'][:3])); check(r['n'] > 20, 'enough of them')
    print('ok - %d links made, read back and undone' % done); await ctx.close()

async def own(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(OWNM, OWNR, OWNT)); names = [x.replace('\n', ' / ') for x in await ev(pg, "[...document.querySelectorAll('.wrneed.hand')].map(e => e.innerText)")]
    check(len(names) == 8 and not await links(pg), 'a real model made by hand: its 8 channels recognised, none is changed'); 
    for w, c in (('Armer', 'SE + SF'), ('Mode de vol', 'SA'), ('Mode tortue', 'SB'), ('Faire sonner', 'SC'), ('Couper la vidéo', 'S1'), ('Airmode', 'SB + SF'), ('OSD', 'SD'), ('PID', 'PID1')): check(any(w in x and c in x for x in names), '%s ← %s' % (w, c))
    t0 = await ev(pg, '__etxTest.MV.state.text'); await write(pg); await need(pg, 'h4'); check(await pg.locator('#wrRisk li').count() == 3 and 'SF' in await pg.inner_text('#wrRisk'), 'its arming: the three weak points are said'); await shot(pg, 'o1')
    old = await ev(pg, "__etxTest.MV.state.o.ls.map(l => l.n)"); await pg.click('#wrTake'); await settle(pg); d = await modal(pg); check('CH5 sera réécrite' in d and 'L9' in d and 'SF tenu' in d and 'gaz en bas' in d, 'taking over: before and after shown'); await shot(pg, 'o2'); await pg.click('#modal footer button:not(.pri)'); await settle(pg); check(await ev(pg, '__etxTest.MV.state.text') == t0, 'refused: nothing changed')
    await pg.click('#wrTake'); await settle(pg); await pri(pg); l = await link(pg, 'arm'); check(l['c'] == 'SE' and l['ch'] == 4 and {'k':'thr'} in l['cond'] and {'k':'sw', 'tok':'SF2'} in l['cond'] and l['w'] == [-100, 100], 'taken over: the same gesture %r' % l); now = await ev(pg, "__etxTest.MV.state.o.ls.map(l => l.n)"); check(set(old) <= set(now) and len(now) == len(old) + 4, 'the former logical switches are still there')
    await pg.click('#wrSet [data-lk^="sw:"]'); await slide(pg, THR, 60); await press(pg, 'SE2'); check('Refusé' in await out(pg), 'throttle up: refused'); await slide(pg, THR, -100); await settle(pg, 500); check((await out(pg)).startswith('Désarmé'), 'throttle down: does not arm by itself any more'); await press(pg, 'SE0'); await press(pg, 'SE2'); check((await out(pg)).startswith('Armé'), 'the usual gesture arms'); await press(pg, 'SE0')
    # the others: same positions, same values
    for k, nd, c in (('h5', 'mode', 'SA'), ('h6', 'turtle', 'SB'), ('h11', 'pit', 'P1')): await need(pg, k); await pg.click('#wrTake'); await settle(pg); check((await pg.locator('#wrTakeBeep').count() == 1) == (nd != 'mode'), nd + ': beeps of its lines not taken over: said'); await pri(pg); l = await link(pg, nd); check(l and l['c'] == c, '%s taken over with %s %r' % (nd, c, l and l['w']))
    # without a control understood: it is asked
    await need(pg, 'h10'); await pg.click('#wrTake'); await settle(pg); check('avec quelle commande' in await pg.inner_text('#wrHint'), 'airmode, set in a way not known here: the control is asked'); await tap(pg, 'SB'); 
    if await pg.locator('#wrBoth').count(): await pg.click('#wrBoth'); await settle(pg)
    await pri(pg); check((await link(pg, 'air'))['c'] == 'SB', 'airmode ← SB')
    n = await ev(pg, '__etxTest.S.undo.length'); 
    for _ in range(n): await pg.click('#bUndo'); await pg.wait_for_timeout(40)
    await settle(pg); check(await ev(pg, '__etxTest.MV.state.text') == t0, 'all undone: his model to the byte'); await ctx.close()

async def cond(b, url, errs):
    m = re.sub(r'(label: )TSNR(\s[\s\S]*?prec: )0', r'\1RxBt\g<2>1', OWNM, count=1); check(m != OWNM and 'RxBt' in m, 'a model with a battery sensor, one decimal'); ctx, pg = await fresh(b, url, errs, files(m, OWNR, OWNT)); await write(pg)
    # the two richest conditions, by hand: a value received by telemetry, another switch in a position
    await need(pg, 'n:rth'); await tap(pg, 'SD')
    if await pg.locator('#wrBoth').count(): await pg.click('#wrBoth'); await settle(pg)
    await pg.select_option('#wrAddC', 'tele'); await settle(pg); i = len((await link(pg, 'rth'))['cond']) - 1; await pg.select_option('#wrCt%d' % i, label='RxBt'); await settle(pg); await pg.fill('#wrCv%d' % i, '3.7'); await pg.keyboard.press('Tab'); await settle(pg); k = (await link(pg, 'rth'))['cond'][i]
    sen = await ev(pg, "s => __etxTest.MV.wire.ctx.obj.telemetrySensors[/\\d+/.exec(s)[0]]", k['src']); check(sen['label'] == 'RxBt' and k['v'] == round(3.7 * 10 ** int(sen.get('prec', 0))) and not k['below'] and await pg.input_value('#wrCv%d' % i) == '3.7' and 'RxBt' in await pg.inner_text('#wrSay') and re.search(r'3[.,]7', await pg.inner_text('#wrSay')), 'RxBt above 3.7: kept in the unit of the radio %r, said: %s' % (k, await pg.inner_text('#wrSay')))
    await press(pg, 'SD2'); x = await out(pg); check('RxBt n’a pas la bonne valeur' in x, 'nothing received: refused, and why (%s)' % x.replace('\n', ' / ')); await pg.check('#wrTele'); await pg.fill('#wrSet [data-tv]', '3.9'); await settle(pg, 500); check('Refusé' not in await out(pg) and await ch(pg, l0 := (await link(pg, 'rth'))['ch'] + 1) == 100, '3.9 received: it works'); await pg.fill('#wrSet [data-tv]', '3.6'); await settle(pg, 500); check('RxBt n’a pas la bonne valeur' in await out(pg) and await ch(pg, l0) == -100, '3.6 received: refused')
    await pg.select_option('#wrCb%d' % i, '1'); await settle(pg, 500); check((await link(pg, 'rth'))['cond'][i]['below'] and await ch(pg, l0) == 100, 'below instead of above: 3.6 works'); await pg.click('#wrSet [data-cond="%d"] button' % i); await settle(pg); check(not any(q['k'] == 'tele' for q in (await link(pg, 'rth'))['cond']), 'condition taken off')
    await pg.select_option('#wrAddC', 'sw'); await settle(pg); i = len((await link(pg, 'rth'))['cond']) - 1; await pg.select_option('#wrCs%d' % i, label='SC'); await settle(pg); await pg.select_option('#wrCp%d' % i, 'SC1'); await settle(pg); check((await link(pg, 'rth'))['cond'][i] == {'k':'sw', 'tok':'SC1'}, 'another switch in the middle'); await press(pg, 'SC0'); x = await out(pg); check('SC n’est pas dans la bonne position' in x and await ch(pg, l0) == -100, 'SC up: refused, and why (%s)' % x.replace('\n', ' / ')); await press(pg, 'SC1'); check(await ch(pg, l0) == 100, 'SC in the middle: it works'); await press(pg, 'SC0'); await press(pg, 'SD0')
    await ctx.close()

async def wing(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(BARE, R16)); await pg.click('[data-veh=plane]'); await settle(pg); check(await pg.input_value('#wrFcSel') == 'none' and await pg.locator('.wrctl').count() == 13, 'a plane without controller, 13 controls drawn'); await write(pg)
    await tap(pg, 'SF'); await need(pg, 'n:cut'); l = await link(pg, 'cut'); check(l['c'] == 'SF' and l['chs'] == [2], 'motor enabled by SF, on the throttle channel'); await shot(pg, 'w1', True); await slide(pg, THR, 40); check(await ch(pg, 3) == -100 and (await out(pg)).startswith('Moteur coupé'), 'motor cut whatever the throttle'); await slide(pg, THR, -100); await press(pg, 'SF2'); await slide(pg, THR, 40); await settle(pg); check(await ch(pg, 3) == 40, 'enabled: the throttle is back')
    await need(pg, 'n:flaps'); await tap(pg, 'SB'); await need(pg, 'n:rates'); await tap(pg, 'SC'); l = await link(pg, 'rates'); check(l['inp'] == [0, 1, 3] and l['w'] == [60, 80, 100], 'rates: ailerons, elevator, rudder'); await pg.fill('#wrX0', '30'); await pg.keyboard.press('Tab'); await settle(pg); check((await link(pg, 'rates'))['x'] == [30, 0, 0], 'expo of a position')
    await ev(pg, "() => { __etxTest.T.sim.setStick('Ail', 1024); __etxTest.T.ui.sticks.Ail = 100; }"); await settle(pg); check(60 in [await ch(pg, n) for n in (1, 2, 4)], 'low rate: 60 %'); await press(pg, 'SC2'); check(100 in [await ch(pg, n) for n in (1, 2, 4)], 'full rate: 100 %')
    await pg.click('#wrMore'); await pg.click('[data-need=tmr]'); await settle(pg); await tap(pg, 'SG'); await pg.fill('#wrTime', '5:30'); await pg.keyboard.press('Tab'); await settle(pg); l = await link(pg, 'tmr'); check(l['time'] == 330 and l['tmrn'] == 0, 'timer 1: 5:30 while SG is down'); await pg.click('#wrMore'); await pg.click('[data-need=tmr0]'); await settle(pg); await tap(pg, 'SH'); l = await link(pg, 'tmr0'); check(l['src'] == 'Tmr1' and 'RESET' in await ev(pg, '__etxTest.MV.state.text') and 'All' not in re.findall(r'func: RESET\s+def: "?([^"\r\n]*)', await ev(pg, '__etxTest.MV.state.text'))[0], 'one timer reset, never the whole flight')
    await pg.click('#wrMore'); await pg.click('[data-need=vol]'); await settle(pg); await tap(pg, 'P3'); check((await link(pg, 'vol'))['c'] == 'P3', 'volume on a pot'); await need(pg, 'cut'); await pg.click('#wrCut'); await settle(pg); check(not await link(pg, 'cut') and await ch(pg, 3) == 40, 'disconnected: the throttle channel is as before')
    await fit(pg, 'plane, computer'); await shot(pg, 'w2', True)
    await pg.select_option('#wrFcSel', 'ap'); await settle(pg); await need(pg, 'n:mode'); await tap(pg, 'P2'); l = await link(pg, 'mode'); f = await pg.inner_text('#wrFc'); check(len(l['v']) == 6 and all('FLTMODE%d = ' % i in f for i in range(1, 7)) and 'FLTMODE_CH = ' in f, 'ArduPilot: six modes on the 6-position selector, the parameters ready: ' + f); await press(pg, '6P13'); check(await ch(pg, l['ch'] + 1) == l['w'][3], 'fourth position tried')
    await pg.select_option('#wrVeh', 'car'); await settle(pg); await pg.select_option('#wrFcSel', 'none'); await settle(pg); await need(pg, 'n:cut'); await tap(pg, 'SF'); await settle(pg)
    if await pg.locator('#wrBoth').count(): await pg.click('#wrBoth'); await settle(pg)
    l = await link(pg, 'cut'); check(l['low'] == 0 and l['cond'] == [{'k':'mid'}], 'car: motor cut at the neutral of the throttle'); await ctx.close()

async def pages(b, url, errs):
    txt = OWNT; ctx, pg = await fresh(b, url, errs, files(OWNM, OWNR, txt)); await write(pg); u = await ev(pg, "__etxTest.MV.wire.ctx.ctls.filter(c => c.unit).map(c => c.id)"); check(len(u) == 1, 'the buttons of the pages are controls too %r' % u)
    await need(pg, 'n:rth'); await tap(pg, u[0]); 
    if await pg.locator('#wrBoth').count(): await pg.click('#wrBoth'); await settle(pg)
    l = await link(pg, 'rth'); check(l['c'] == u[0] and l['pos'] == [2], 'Return to home ← the third button of the group'); await pg.click('#wrSet [data-uk$=":2"]'); await settle(pg, 500); check((await out(pg)).startswith('Retour en cours'), 'button pressed from here: on'); await pg.click('#wrSet [data-uk$=":0"]'); await settle(pg, 500); check((await out(pg)).startswith('Pilotage normal'), 'another button of the group: off')
    st = await ev(pg, "__etxTest.S.sim.secs.p0.act"); check(st.get('4') or st.get(4), 'the Buttons page shows the same button on %r' % st); await sec(pg, 'test'); await settle(pg); await ev(pg, "() => { const M = __etxTest.T.sim.model; document.querySelector('[data-swb=\"' + M.swNames.indexOf('SA') + ':2\"]').click(); }"); await sec(pg, 'wire'); await settle(pg); check(await ev(pg, "__etxTest.MV.wire.isTok('SA2')"), 'one radio under test: moved in TEST, seen here'); await ctx.close()

async def read(b, url, errs):
    ctx, pg = await fresh(b, url, errs, files(OWNM, None, OWNT)); check('RADIO/radio.yml' in await pg.inner_text('#wrHint') and not await pg.locator('#wrToEdit').count(), 'without the file of the radio: said, nothing can be linked'); await ev(pg, '__etxTest.MV.setEdit(true)'); await settle(pg); t0 = await ev(pg, '__etxTest.MV.state.text'); await tap(pg, 'SA'); await need(pg, 'n:rth'); check(await ev(pg, '__etxTest.MV.state.text') == t0 and await pg.is_disabled('#wrMore'), 'and nothing is written'); await ctx.close()
    ctx, pg = await fresh(b, url, errs, files(OWNM, OWNR, OWNT)); t0 = await ev(pg, '__etxTest.MV.state.text'); await need(pg, 'n:rth'); await tap(pg, 'SD'); await need(pg, 'h4'); check(not await pg.locator('#wrTake').count() and await ev(pg, '__etxTest.MV.state.text') == t0, 'Read mode: nothing can be changed'); await press(pg, 'SA2') if await pg.locator('#wrSet [data-st="SA2"]').count() else None; await press(pg, 'SE2'); check(await ev(pg, "__etxTest.MV.wire.isTok('SE2')"), 'but everything can be tried'); await ctx.close()

async def phone(b, url, errs):
    for lang, scheme in (('fr', 'light'), ('en', 'dark')):
        o = dict(PHONE, color_scheme=scheme); ctx, pg = await fresh(b, url, errs, files(BARE, RADIO), lang, **o); await fit(pg, 'phone %s, the craft' % lang); await pg.tap('[data-veh=quad]'); await settle(pg); await pg.tap('#wrToEdit'); await settle(pg)
        await tap(pg, 'SE', True); await need(pg, 'n:arm', True); l = await link(pg, 'arm'); check(l and l['c'] == 'SE', 'phone %s: linked with a finger' % lang); await wire(pg, 'SE', 'ch4', 'phone'); await fit(pg, 'phone %s, linked' % lang); await shot(pg, 'p1_' + lang)
        await pg.tap('#wrGoSet'); await pg.wait_for_timeout(900); y = (await pg.locator('#wrSet').bounding_box())['y']; check(40 < y < 330, 'phone %s: the button leads to the settings (%d)' % (lang, y)); await pg.tap('#wrSet [data-st="SE2"]'); await settle(pg, 350); check((await out(pg)).startswith('Armé' if lang == 'fr' else 'Armed'), 'phone %s: tried with a finger' % lang); await shot(pg, 'p2_' + lang)
        await pg.tap('#wrMore'); await settle(pg); await shot(pg, 'p3_' + lang); r = await ev(pg, "() => { const d = document.querySelector('#modal .dbody'); return d.scrollWidth - d.clientWidth; }"); check(r <= 1, 'phone %s: the list of needs fits' % lang); await pg.tap('[data-need=mode]') if await pg.locator('[data-need=mode]').count() else None; await settle(pg); await tap(pg, 'SA', True); await fit(pg, 'phone %s, modes' % lang)
        # each text said in the language of the editor
        t = await pg.inner_text('#wr'); check(not re.search(r'\bwr[A-Z]\w+|undefined|\{\w+\}', t) and ('Flight controller' in t) == (lang == 'en'), 'phone %s: every text is there %r' % (lang, re.findall(r'\bwr[A-Z]\w+|undefined|\{\w+\}', t) or t[-400:])); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('drone', drone), ('needs', every_need), ('own', own), ('cond', cond), ('wing', wing), ('pages', pages), ('read', read), ('phone', phone)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui41')
asyncio.run(main())
