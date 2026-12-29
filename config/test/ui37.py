# 0.16.0:
#  - one line for each radio: chosen apart even when two have the same screen, recognised from the set, keys shaped like its buttons;
#  - the sticks drawn with their LEDs on the two pages: they follow the sliders and move them; the LED scripts of the model run;
#  - telemetry card: sensors of the radio link set apart, checks that do not suit the sensor, new flight mode words.
import asyncio, re, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ui35.py'), encoding='utf-8').read().split('async def main():')[0]
exec(compile(src, 'ui35.py', 'exec'))
ev = lambda pg, s, a=None: pg.evaluate(s, a)
CUT = r'(?m)^customFn:[^\n]*\n(?:[ \t]+[^\n]*\n)*'
def sfs(*l): return 'customFn: \r\n' + ''.join('   %d:\r\n      swtch: "%s"\r\n      func: RGB_LED\r\n      def: "%s,1,On"\r\n' % (i, s, n) for i, (n, s) in enumerate(l))
def fns(*l): return re.sub(CUT, lambda m: sfs(*l), OWN)
PREF = lambda **k: "try { const p = JSON.parse(localStorage.getItem('etxm.prefs') || '{}'); Object.assign(p, %s); localStorage.setItem('etxm.prefs', JSON.stringify(p)); } catch (e) {}" % __import__('json').dumps(k)
async def test_mode(pg):
    await ev(pg, "() => { const S = __etxTest.S; S.mode = 'test'; S.view = 'page'; __etxTest.refresh('all'); }"); await pg.wait_for_timeout(500)
async def tool(pg): await ev(pg, "document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await pg.wait_for_selector('#toolRadioSel')
async def shut(pg): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
sticks = lambda pg: ev(pg, "() => [0, 1, 2, 3].map(i => Math.round(__etxTest.T.sim.analog(i) / 10.24))")
sliders = lambda pg: ev(pg, "() => Object.fromEntries([...document.querySelectorAll('input[data-stick]')].map(r => [r.dataset.stick, [+r.value, r.nextElementSibling.textContent]]))")
led = lambda pg: ev(pg, "() => __etxTest.Sticks.engine.led.map(c => c.join())")
# colour drawn at the place of a LED (angle in degrees, 0 = right, 90 = up), and in the glow just outside
AT = "([side, cls, deg, r]) => { const c = [...document.querySelectorAll('canvas.gim.' + cls)].find(x => x.dataset.gim === side), m = c.width / 2, R = m * (r || .7), a = deg * Math.PI / 180, d = c.getContext('2d').getImageData(Math.round(m + R * Math.cos(a)), Math.round(m - R * Math.sin(a)), 1, 1).data; return [...d].slice(0, 3); }"
at = lambda pg, side, cls, deg, r=None: ev(pg, AT, [side, cls, deg, r])
async def drag(pg, sel, dx, dy, touch=False):
    c = pg.locator(sel); await c.scroll_into_view_if_needed(); await pg.wait_for_timeout(100); b = await c.bounding_box(); R = b['width'] / 2 * .7 * .94; x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2
    await pg.mouse.move(x, y); await pg.mouse.down(); await pg.mouse.move(x + dx * R, y - dy * R, steps=6); await pg.mouse.up(); await pg.wait_for_timeout(450)
near = lambda a, b, d=3: all(abs(x - y) <= d for x, y in zip(a, b))

async def radios(b, url, errs):
    ctx, pg = await page(b, errs); await start(pg, url); await ev(pg, "() => { __etxTest.S.mode = 'edit'; __etxTest.refresh('all'); }"); await pg.wait_for_timeout(200)
    top = lambda: pg.inner_text('#radioName'); strip = lambda: ev(pg, "document.querySelector('#strip').className")
    check(await top() == 'RadioMaster TX15 · 480×320', 'the radio at the top: its full name')
    await pg.click('#radioName'); await pg.wait_for_selector('#toolRadioSel'); await pg.wait_for_timeout(200)
    g = await ev(pg, "() => [...document.querySelectorAll('#toolRadioSel optgroup')].map(o => [o.label, [...o.children].map(x => x.textContent.split(' · ')[0])])"); all_ = sum([x[1] for x in g], [])
    check([x[0] for x in g] == ['RadioMaster', 'Jumper', 'HelloRadioSky', 'FlySky'] and len(all_) == len(set(all_)) == 20 and 'TX15' in all_ and 'TX15 MAX' in all_ and not any('/' in x for x in all_), 'its name opens the list: 20 radios, one line each, by brand')
    check(await ev(pg, "() => { const r = document.querySelector('#toolRadioSel').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && document.activeElement.id === 'toolRadioSel'; }"), 'the list is in sight, ready to be changed')
    shape = lambda: ev(pg, "() => [document.querySelector('#keysBox [role=radio].on').dataset.shape, document.querySelector('#keysBox input.tog').checked, document.querySelector('#shapeDemo').className]")
    for rid, scr_, want in (('TX15M', '480×320', ('round', True)), ('T16', '480×272', ('rect', False)), ('V12', '320×240', ('vrect', True)), ('GX10', '320×240', ('round', False)), ('T22', '480×320', ('rect', True)), ('T18H7', '480×272', ('fork', False)), ('T15H7', '480×320', ('rect', True)), ('GX10M', '320×240', ('round', False)), ('ST16', '480×320', ('rect', False)), ('TX16S2', '480×272', ('arrow', True)), ('TX16S3M', '800×480', ('round', True))):
        await pg.select_option('#toolRadioSel', rid); await pg.wait_for_timeout(250); s = await shape(); n = await top(); m = await ev(pg, "document.querySelector('#toolRadioSel').selectedOptions[0].textContent.split(' · ')[0]")
        check(n.endswith(m + ' · ' + scr_) and s[0] == want[0] and s[1] == want[1] and ('shape-' + want[0]) in s[2] and ('shape-' + want[0]) in await strip() and ('gap3' in await strip()) == want[1], '%s: its screen, and keys shaped like its buttons %r' % (n, s))
    await pg.click('#keysBox [data-shape=square]'); await pg.wait_for_timeout(100); check('shape-square' in await strip(), 'the shape can still be chosen'); await shut(pg)
    await ev(pg, "() => { __etxTest.change(c => { c.general.kv.TOUCH = {v:'ON', pre:[], cm:''}; }); }"); msg = lambda: ev(pg, "() => __etxTest.S.issues.filter(i => i.where.key === 'TOUCH').map(i => i.code).join()")
    for rid, code in (('V12', 'touchNone'), ('ST16', ''), ('T15P', ''), ('PA01', '')):
        await tool(pg); await pg.select_option('#toolRadioSel', rid); await pg.wait_for_timeout(200); await shut(pg); m = await msg(); check((code in m.split(',')) if code else not m.startswith('touch') and 'touchUnknown' not in m and 'touchNone' not in m, '%s: touch screen %s (%s)' % (rid, 'said missing' if code else 'known', m))
    await ctx.close()
    # recognised from the set; two radios with the same board: the choice stays
    for board, pref, name in (('tx16smk3', 'TX15', 'RadioMaster TX16S MK3 · 800×480'), ('tx15', 'TX15M', 'RadioMaster TX15 MAX · 480×320'), ('t18h7', 'T18', 'Jumper T18-H7 · 480×272'), ('nosuch', 'GX15', 'RadioMaster GX15 · 480×320')):
        ctx, pg = await page(b, errs); await ctx.add_init_script(PREF(radio=pref, shape='square')); f = card(radio=re.sub(r'(?m)^board: .*?(\r?)$', lambda m: 'board: ' + board + m.group(1), RADIO)); assert 'board: ' + board in f['RADIO/radio.yml']
        await start(pg, url, f); await pg.wait_for_timeout(200); check(await top_of(pg) == name, '%s chosen, a set for the board %s opened: %s' % (pref, board, await top_of(pg)))
        if board == 'tx15': check(await ev(pg, "document.querySelector('#strip').className.includes('shape-square')"), 'nothing else changes'); await model(pg); check('RadioMaster TX15 MAX · EdgeTX 2.12.5' in await pg.inner_text('#mvName2'), 'the Model page names the radio chosen too')
        await ctx.close()
top_of = lambda pg: pg.inner_text('#radioName')

async def sticks_(b, url, errs):
    ctx, pg = await page(b, errs); await start(pg, url); await test_mode(pg)
    check(await pg.locator('#simbar .gim').count() == 2 and await ev(pg, "() => { const [l, r] = [...document.querySelectorAll('#simbar .gim')].map(c => c.getBoundingClientRect()), z = document.querySelector('#simbar .simtop').getBoundingClientRect(), s = document.querySelector('#scr').getBoundingClientRect(), k = document.querySelector('#strip .led').getBoundingClientRect(); return l.right <= z.left && r.left >= z.right && l.top > s.bottom && l.width > k.width; }"), 'Buttons page: a stick on each side of Reset, under the screen, larger than the keys')
    await drag(pg, '#simbar .gim[data-gim=l]', .5, -1); q = await sticks(pg); check(near(q, [50, -100, 0, 0], 4), 'left stick dragged down to the ring, half right: %r' % q)
    t = await pg.get_attribute('#simbar .gim[data-gim=l]', 'aria-label'); check('Rud' in t and 'Thr -100 %' in t, 'said in words: %s' % t)
    await model(pg, 'test'); s = await sliders(pg); check(s['Thr'] == [-100, '-100'] and abs(s['Rud'][0] - 50) <= 4 and s['Ail'][0] == 0, 'Model page: the sliders are there %r' % s)
    await ev(pg, "() => { const r = document.querySelector('[data-stick=Ail]'); r.value = -60; r.dispatchEvent(new Event('input')); }"); await pg.wait_for_timeout(200); check((await sticks(pg))[3] == -60 and 'Ail -60 %' in await pg.get_attribute('.gim.big[data-gim=r]', 'aria-label'), 'a slider moved: its stick follows')
    knob = await ev(pg, "() => { const c = document.querySelector('.gim.big[data-gim=r]'), m = c.width / 2, d = c.getContext('2d').getImageData(0, Math.round(m), c.width, 1).data; let x = 0, n = 0; for (let i = Math.round(m * .4); i < m * 1.6; i++){ const l = d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]; if (l > 330){ x += i; n++; } } return n ? (x / n - m) / m : 0; }"); check(knob < -.08, 'and it is drawn to the left %.2f' % knob)
    await drag(pg, '.gim.big[data-gim=r]', 0, .8); s = await sliders(pg); check(abs(s['Ele'][0] - 80) <= 4 and s['Ail'][0] == 0 and s['Ele'][1] == str(s['Ele'][0]) and s['Thr'][0] == -100, 'the right stick pushed: Ele and Ail follow, the left one stays %r' % s)
    e = await ch(pg, 2); check(e > 30, 'the channel moves: CH2 %d %%' % e)
    await pg.locator('.gim.big[data-gim=r]').dblclick(position={'x':40, 'y':60}); await pg.wait_for_timeout(250); s = await sliders(pg); check(s['Ele'][0] == 0 and s['Ail'][0] == 0 and s['Thr'][0] == -100, 'two clicks: this stick back to the centre, not the other')
    await drag(pg, '.gim.big[data-gim=r]', .03, .02); check((await sticks(pg))[2:] == [0, 0], 'almost at the centre: at the centre')
    g = await ev(pg, "() => { const r = s => document.querySelector(s).getBoundingClientRect(), l = r('.gim.big[data-gim=l]'), R = r('.gim.big[data-gim=r]'), a = r('#mvTrimsLive [data-tr=\"2\"]'), e = r('#mvTrimsLive [data-tr=\"1\"]'), ru = r('#mvTrimsLive [data-tr=\"0\"]'), ai = r('#mvTrimsLive [data-tr=\"3\"]'); return [l.right <= a.left + 1, a.right <= e.left + 1, e.right <= R.left + 1, ru.top >= l.bottom - 1 && ru.left < l.right, ai.top >= R.bottom - 1 && ai.right > R.left]; }"); check(all(g), 'trims as on the radio: T3 and T2 between the sticks, T4 and T1 under them %r' % g)
    sw_ = await ev(pg, "() => { const y = s => document.querySelector(s).getBoundingClientRect().top; return y('[data-stick=Rud]') < y('.mvsws') && y('.mvsws') < y('.mvgim'); }"); check(sw_, 'sliders, then switches, then sticks and trims')
    await buttons(pg); check(near(await sticks(pg), [50, -100, 0, 0], 4) and 'Thr -100 %' in await pg.get_attribute('#simbar .gim[data-gim=l]', 'aria-label'), 'back on the Buttons page: the same sticks')
    await pg.click('#simbar .simtop .btn.small'); await pg.wait_for_timeout(400); check(await sticks(pg) == [0, 0, 0, 0], 'Reset: at the centre'); await ctx.close()
    # stick mode 1 (throttle on the right): the same drawing, the right names
    ctx, pg = await page(b, errs); m1 = re.sub(r'(?m)^stickMode: \d', 'stickMode: 0', RADIO); assert m1 != RADIO; await start(pg, url, card(radio=m1)); await model(pg, 'test'); await drag(pg, '.gim.big[data-gim=r]', 0, 1); s = await sliders(pg); check(s['Thr'][0] == 100 and s['Ele'][0] == 0, 'mode 1: the right stick is the throttle %r' % s)
    check((await pg.inner_text('#mvTrimsLive [data-tr="2"] b')) == 'T2 (Thr)' and await ev(pg, "() => document.querySelector('#mvTrimsLive [data-tr=\"2\"]').classList.contains('t2')"), 'mode 1: its trim beside it'); await ctx.close()
    # with a finger, on a phone
    ctx, pg = await page(b, errs, viewport={'width':360, 'height':760}, is_mobile=True, has_touch=True); await start(pg, url); await test_mode(pg)
    w = await ev(pg, "() => [document.documentElement.scrollWidth, ...[...document.querySelectorAll('#simbar .gim')].map(c => { const r = c.getBoundingClientRect(); return r.left >= 4 && r.right <= innerWidth - 4; })]"); check(w == [360, True, True], 'phone 360 px: both sticks in sight %r' % w)
    cd = await ctx.new_cdp_session(pg); c = pg.locator('#simbar .gim[data-gim=r]'); await c.scroll_into_view_if_needed(); await pg.wait_for_timeout(200); bx = await c.bounding_box(); x, y = bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2; y0 = await ev(pg, "document.querySelector('#app').scrollTop")
    for k, (tp, dy) in enumerate((('touchStart', 0), ('touchMove', 10), ('touchMove', 40), ('touchEnd', None))): await cd.send('Input.dispatchTouchEvent', {'type':tp, 'touchPoints':[] if dy is None else [{'x':x, 'y':y - dy}]}); await pg.wait_for_timeout(60)
    await pg.wait_for_timeout(200); check((await sticks(pg))[2] == 100 and await ev(pg, "document.querySelector('#app').scrollTop") == y0, 'a finger moves the stick, the page does not scroll'); await ctx.close()

# nothing over something else nor out of its box, from the smallest phone to a wide screen, also in large text
FIT = """(where) => { const g = document.querySelector(where), G = (where === '.simgim' ? document.querySelector('#stage') : g).getBoundingClientRect(), l = [...g.querySelectorAll('button,canvas,.mvtr>b,.mvtrv')].map(e => [e.dataset.lk || e.dataset.trk || e.dataset.gim || e.textContent, e.getBoundingClientRect()]), out = [];
  for (const [n, r] of l) if (r.left < G.left - 1.5 || r.right > G.right + 1.5 || !r.width) out.push('out: ' + n);
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++){ const a = l[i][1], b = l[j][1]; if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) out.push(l[i][0] + ' over ' + l[j][0]); } return out; }"""
async def layout(b, url, errs):
    for lang, big in (('fr', False), ('fr', True), ('en', True)):
        bad = []; ctx, pg = await page(b, errs, lang, viewport={'width':1400, 'height':900}); await ctx.add_init_script(PREF(big=big)); await start(pg, url)
        for w in (320, 360, 390, 480, 700, 761, 900, 1024, 1180, 1280, 1440, 1920):
            await pg.set_viewport_size({'width':w, 'height':900}); await ev(pg, "() => { if (__etxTest.MV.on) document.querySelector('#bModel').click(); }"); await pg.wait_for_timeout(120); await test_mode(pg); x = await ev(pg, FIT, '.simgim')
            await ev(pg, "document.querySelector('#bModel').click()"); await pg.wait_for_timeout(150); await ev(pg, "document.querySelector('.mvtab[data-sec=test]').click()"); await pg.wait_for_timeout(200); x += await ev(pg, FIT, '.mvgims')
            if x: bad.append((w, x[:3]))
        check(not bad, '%s%s: sticks and trims fit at 12 widths %r' % (lang, ', large text' if big else '', bad)); await ctx.close()

async def leds(b, url, errs):
    ctx, pg = await page(b, errs); await start(pg, url); await test_mode(pg); L = await led(pg)
    check(len(L) == 20 and set(L) == {'50,0,0'} and 'PID1' in await pg.inner_text('#strip'), 'PID1: the red script of the model lights the 20 LEDs'); on, off = await at(pg, 'l', 'small', 10), await at(pg, 'l', 'small', 28); glow = await at(pg, 'l', 'small', 10, .78)
    check(on[0] > 240 and on[1] > 180 and off[0] > 200 and off[1] < on[1] - 40 and glow[0] > 110 and glow[1] < 60, 'drawn: brighter on a LED %r than between two %r, red around %r' % (on, off, glow))
    await pg.locator('#strip .key.c5').click(); await pg.wait_for_timeout(450); check(set(await led(pg)) == {'255,100,0'}, 'PID2 pressed: orange'); g2 = await at(pg, 'r', 'small', 190, .78); check(g2[0] > 110 and 25 < g2[1] < g2[0] - 40, 'and drawn orange %r' % g2)
    await model(pg, 'test'); await pg.locator('.mvswk', has_text='PID3').click(); await pg.wait_for_timeout(450); check(set(await led(pg)) == {'0,50,0'}, 'PID3 pressed on the Model page: green'); g3 = await at(pg, 'l', 'big', 10, .8); check(g3[1] > 90 and g3[0] < 70, 'and drawn green there %r' % g3)
    await model(pg, 'sw'); await pg.wait_for_timeout(300); r0 = await ev(pg, "__etxTest.Sticks.engine.rev"); await ctx.close()
    # an animation: it moves on the two pages, at the speed of the radio, and stops when it is not shown
    ctx, pg = await page(b, errs); await start(pg, url, card(fns(('scr', 'ON')))); await test_mode(pg)
    where = lambda: ev(pg, "() => __etxTest.Sticks.engine.led.findIndex(c => c[1] > c[2])"); seen = set()
    for _ in range(40): seen.add(await where()); await pg.wait_for_timeout(100)
    check(len(seen) > 12, 'moving dot: %d places seen' % len(seen)); await model(pg, 'sw'); await pg.wait_for_timeout(200); a = await ev(pg, "__etxTest.Sticks.engine.rev"); await pg.wait_for_timeout(700); check(await ev(pg, "__etxTest.Sticks.engine.rev") == a, 'nothing runs while the test is not shown'); await ctx.close()
    # follows the stick
    ctx, pg = await page(b, errs); await start(pg, url, card(fns(('gimbal', 'ON')))); await model(pg, 'test'); await drag(pg, '.gim.big[data-gim=r]', 1, 0); L = await led(pg); r = [int(x.split(',')[0]) for x in L]
    ang = [(190 - 36 * i) % 360 for i in range(10)]; best = max(range(10), key=lambda i: r[i]); check(max(r[:10]) > 150 and min(ang[best], 360 - ang[best]) <= 18 and max(r[10:]) == 0, 'the script "gimbal" lights the side where the right stick is pushed: LED %d at %d degrees' % (best, ang[best])); await ctx.close()
    # one LED alone: at its place on each stick, the right way round (LED 4 of the ring: 10 - 3 x 36 degrees on the left, 190 - 3 x 36 on the right)
    ctx, pg = await page(b, errs); f = card(fns(('one', 'ON'))); f['SCRIPTS/RGBLED/one.lua'] = 'return {run = function() setRGBLedColor(3, 0, 0, 255) setRGBLedColor(13, 0, 0, 255) applyRGBLedColors() end}'; await start(pg, url, f); await test_mode(pg)
    for side, a in (('l', 262), ('r', 82)):
        q = [max(await at(pg, side, 'small', a + d)) for d in (0, 72, 144, 216, 288)]; check(q[0] > 200 and max(q[1:]) < 120, 'one LED lit, %s stick: seen at %d degrees only %r' % (side, a, q))
    await ctx.close()
    # scripts of the SD card first; one missing, one wrong, one endless, one that plays a sound (as on the radio)
    f = card(fns(('red', 'ON'), ('Green', '!ON'), ('nope', 'ON'), ('bad', 'ON'), ('loop', 'ON'), ('tone', 'ON')))
    f.update({'SCRIPTS/RGBLED/red.lua':'return {run = function() for i = 0, 19 do setRGBLedColor(i, 1, 2, 200) end applyRGBLedColors() end}', 'SCRIPTS/RGBLED/bad.lua':'local n = 0\nreturn {run = function() local a = nil + 1 end}', 'SCRIPTS/RGBLED/loop.lua':'return {run = function() while true do end end}', 'SCRIPTS/RGBLED/tone.lua':'return {run = function() playTone(1, 2, 3) end}'})
    ctx, pg = await page(b, errs); await start(pg, url, f); await test_mode(pg); check(set(await led(pg)) == {'1,2,200'}, 'the script of the SD card is the one that runs')
    n = await pg.inner_text('#simbar [data-gimnote]'); check(all(x in n for x in ('Green.lua n’est pas dans', 'nope.lua n’est pas dans', 'bad.lua s’arrête sur une erreur, ligne 2', 'loop.lua ne se termine pas')) and 'tone.lua' not in n, 'the others: said in clear; the script that plays a sound runs as on the radio\n%s' % n)
    await model(pg, 'test'); check('nope.lua' in await pg.inner_text('#mvLive [data-gimnote]'), 'on the Model page too'); await ctx.close()
    # no LED function, or a radio without LEDs: nothing more on the Buttons page; the sticks stay on the Model page
    for what, f in (('no LED function', card(re.sub(CUT, 'customFn: \r\n', OWN))), ('a radio without LEDs', card(radio=RADIO.replace('board: tx15', 'board: t15')))):
        ctx, pg = await page(b, errs); await start(pg, url, f); await test_mode(pg); check(await pg.locator('#simbar .gim').count() == 0 and await pg.locator('#simbar .simtop').count() == 1, what + ': the Buttons page is as before'); await model(pg, 'test'); await pg.wait_for_timeout(200); q = await at(pg, 'l', 'big', 10); check(await pg.locator('.gim.big').count() == 2 and max(q) < 70, what + ': sticks without light %r' % q)
        await drag(pg, '.gim.big[data-gim=l]', 0, 1.3); check((await sliders(pg))['Thr'][0] == 100 and 'Thr 100 %' in await pg.get_attribute('.gim.big[data-gim=l]', 'aria-label'), what + ': they move'); await ctx.close()
    # a function added while the test goes on; changed settings do not start the scripts again
    ctx, pg = await page(b, errs); await start(pg, url, card(re.sub(CUT, 'customFn: \r\n', OWN))); await test_mode(pg); await ev(pg, "tx => { const M = __etxTest.MV; M.loadSet(tx, __etxTest.W.radio, '/MODELS/model1.yml'); __etxTest.refresh('all'); }", fns(('blue', 'ON'))); await pg.wait_for_timeout(700); check(await pg.locator('#simbar .gim').count() == 2 and set(await led(pg)) == {'0,0,50'}, 'a LED function added: the rings appear, lit'); await ctx.close()
    # fewer animations asked for on the device
    ctx, pg = await page(b, errs, viewport={'width':1200, 'height':900}, reduced_motion='reduce'); await start(pg, url, card(fns(('police', 'ON')))); await test_mode(pg); await pg.wait_for_timeout(1200)
    n = await ev(pg, "async () => { const c = document.querySelector('#simbar .gim'), x = c.getContext('2d'), f = x.putImageData; let n = 0; x.putImageData = function(){ n++; return f.apply(this, arguments); }; await new Promise(r => setTimeout(r, 3000)); return n; }"); check(1 <= n <= 4, 'reduced motion: %d pictures of the light in 3 s' % n); await ctx.close()

async def telemetry(b, url, errs):
    ctx, pg = await page(b, errs); more = ''.join('      %d:\r\n         id1: \r\n            id: 0\r\n         id2: \r\n            instance: 0\r\n         label: "%s"\r\n' % (40 + i, n) for i, n in enumerate(('TPWR', 'RFMD', 'RxBt'))); m = re.sub(r'(?m)^telemetrySensors: *\r\n', lambda x: x.group(0) + more, OWN); assert m != OWN
    await start(pg, url, card(m)); await ev(pg, "() => { const S = __etxTest.S; S.mode = 'edit'; S.view = 'status'; S.sel = null; __etxTest.refresh('all'); }"); await pg.wait_for_timeout(200)
    row = lambda ch_: ev(pg, "c => { const r = __etxTest.S.cfg.tele.rows.find(r => r.ch === c); return r && [r.src, r.vals.map(v => v.test)]; }", ch_)
    await pg.click('#teCard label.togrow'); await pg.wait_for_timeout(200); check(await ev(pg, "__etxTest.S.cfg.tele.kv.FAIL_DELAY.v") == '5' and 'FAIL_DELAY = 5' in await ev(pg, "__etxTest.S.text"), 'telemetry switched on: 5 s at the start')
    await pg.click('[data-teopen="6"]'); await pg.wait_for_timeout(150); g = await ev(pg, "() => [...document.querySelectorAll('[data-tech=\"6\"] [data-te=sensor] optgroup')].map(o => [o.label, [...o.children].map(x => x.value)])")
    check(len(g) == 1 and 'ne dit rien du drone' in g[0][0] and {'TPWR', 'RQly', '1RSS', 'RFMD'} <= set(g[0][1]) and 'RxBt' not in g[0][1], 'sensors of the radio link set apart %r' % g)
    await pg.select_option('[data-tech="6"] [data-te=sensor]', 'TPWR'); await pg.wait_for_timeout(200); s = await pg.inner_text('[data-tech="6"]'); check(await row(6) == ['TPWR', ['', '', '']] and 'ne peut pas confirmer cette voie' in s and '3 contrôle(s) remis' in await pg.inner_text('#toast'), 'TPWR chosen: said useless here, and the checks of FM do not stay behind')
    check('rien n’est vérifié' in await pg.inner_text('.teitem.open .tehead'), 'the summary says that nothing is checked')
    await pg.select_option('[data-tech="6"] [data-te=sensor]', 'RxBt'); await pg.wait_for_timeout(150); await pg.select_option('[data-tech="6"] [data-te=test] >> nth=0', '*'); await pg.wait_for_timeout(150); check('ne peut pas confirmer' not in await pg.inner_text('[data-tech="6"]') and await row(6) == ['RxBt', ['> 0', '', '']], 'a sensor of the drone: no warning, a number')
    await pg.select_option('[data-tech="6"] [data-te=sensor]', 'FM'); await pg.wait_for_timeout(150); check(await row(6) == ['FM', ['', '', '']], 'back to FM: the number does not stay')
    o = await ev(pg, "() => [...document.querySelector('[data-tech=\"6\"] [data-te=test]').options].map(x => [x.value, x.text])"); check(all(x in o for x in (['IS ALTH AH', 'Maintien d’altitude'], ['IS POSH HOLD LOTR', 'Maintien de position'], ['IS TURT', 'Mode tortue (INAV 9 seulement)'], ['IS MANU PASS', 'Mode manuel (avions)'])), 'more answers to choose from')
    # a file written with a check that does not suit its sensor
    await ev(pg, "() => { __etxTest.change(c => { const r = c.tele.rows.find(r => r.ch === 6); r.src = 'TPWR'; r.vals[0].test = 'DISARMED'; }); }"); await pg.wait_for_timeout(150); s = await pg.inner_text('.teitem.open'); check('ne sera jamais vrai ni faux' in s and 'rien n’est vérifié' in s, 'a check of FM on a number, read from a file: said to be without effect, and not counted')
    # what Betaflight cannot say; the part of the manual
    await pg.click('.cellgrid button:nth-child(6)'); await pg.wait_for_timeout(120); await pg.click('.tecell label.togrow'); await pg.wait_for_timeout(200); s = await pg.inner_text('.tecell'); check('puissance vidéo' in s and 'autre capteur' not in s, 'power / PIT: Betaflight says nothing, no other sensor advised')
    h_ = await ev(pg, "() => [...document.querySelectorAll('.tecell .mref')].map(e => e.textContent)"); check(h_ and all('[TELEMETRY]' in x for x in h_[1:]) and any('[TELEMETRY]' in x for x in h_), 'help: the part of the manual about telemetry %r' % h_[:2]); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; todo = sys.argv[1:] or ['radios', 'sticks_', 'layout', 'leds', 'telemetry']
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n in todo: await globals()[n](b, url, errs)
        check(not errs, 'no page error: %r' % errs[:3]); await b.close()
    srv.shutdown(); print('0.16.0 OK')
if __name__ == '__main__': asyncio.run(main())
