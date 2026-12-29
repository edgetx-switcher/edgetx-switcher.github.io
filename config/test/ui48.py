# 0.22.0: the panel of the gear, the groups of buttons, the address of the example.
#  hub:    the gear opens the log over the whole page, at once; the cross is exactly on the gear; languages, documentation and
#          settings are there; the last lines first, the older ones while scrolling; Esc, Back and a second press close it;
#  group:  the setting belongs to the group and the value to the button: in, out, back, from one group to the other, with the lines
#          of the model, in one step of Undo; no name of a variable or of a logical switch in what is said;
#  value:  the value under a button is changed by a slider, on the Buttons page and in Connect;
#  keep:   the value of a button taken out is found again after the page is closed, and is not in the file;
#  demo:   #demo opens the example with its model in TEST; work in progress and the card of the visitor are left alone.
import os, re, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ui46.py'), encoding='utf-8').read().split('\nasync def f_phone')[0], 'ui46.py', 'exec'))
R = "([s, w]) => { const e = document.querySelector(s).getBoundingClientRect(); return [e.left, e.top, e.width, e.height].map(v => Math.round(v * 2) / 2); }"
OPEN = "() => !document.querySelector('#hub').hidden"
FILL = "() => { const a = []; for (let i = 0; i < 995; i++) a.push([Date.now() - 1e8 + i * 1000, i % 9 ? 'info' : 'err', 'ligne ' + i + ' ' + 'mot '.repeat(i % 30)]); localStorage.setItem('etxm.log', JSON.stringify(a)); }"

async def f_hub(b, url, errs):
    for lang, w, h, o in (('fr', 1366, 850, {}), ('de', 1024, 700, {}), ('fr', 393, 850, PHONE), ('ru', 320, 640, PHONE), ('ar', 360, 740, PHONE), ('ar', 1366, 850, {}), ('en', 850, 393, PHONE)):
        ctx, pg = await opened(b, url, errs, lang, w, h, False, **o); await ev(pg, FILL)
        for page in ('buttons', 'model'):
            who = '%s %d %s: ' % (lang, w, page)
            if page == 'model': await ev(pg, "() => { __etxTest.MV.open(); }"); await settle(pg, 700)
            check(not await ev(pg, "() => ['#bDocs', '#uiLang'].some(s => document.querySelector(s).offsetParent)"), who + 'neither the book nor the languages in the bar')
            g = await ev(pg, R, ['#bTool', 0]); last = await ev(pg, "() => { const g = document.querySelector('#bTool').getBoundingClientRect(), r = document.documentElement.dir === 'rtl'; return [...document.querySelectorAll('.top button')].filter(e => e.offsetParent && e.id !== 'bTool').every(e => { const q = e.getBoundingClientRect(); return r ? q.left >= g.right - 1 : q.right <= g.left + 1; }); }"); check(last, who + 'the gear is the last button of the bar')
            ms = await ev(pg, "() => { const t = performance.now(); document.querySelector('#bTool').click(); document.querySelector('#hub').getBoundingClientRect(); return performance.now() - t; }"); check(ms < 150, who + 'open at once (%d ms)' % ms); await settle(pg, 200)
            check(await ev(pg, "() => { const r = document.querySelector('#hub').getBoundingClientRect(); return [[4, 4], [innerWidth - 4, 4], [4, innerHeight - 4], [innerWidth / 2, innerHeight / 2]].every(([x, y]) => document.elementFromPoint(x, y).closest('#hub')) && r.width === innerWidth && r.height === innerHeight; }"), who + 'over the whole page')
            check(await ev(pg, R, ['#hubX', 0]) == g, who + 'the cross where the gear was %r %r' % (await ev(pg, R, ['#hubX', 0]), g))
            x = await ev(pg, "() => ['#uiLang', '#bDocs', '#bSet', '#hubX'].map(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; })"); x = [[w - q[1], w - q[0], q[2], q[3]] for q in x] if lang == 'ar' else x
            check(all(p[1] <= q[0] + .5 for p, q in zip(x, x[1:])) and x[0][0] >= 0 and w - x[0][0] < 460, who + 'languages, book, wrench, cross, to the end of the bar %r' % x); check(max(q[3] for q in x) <= await ev(pg, "document.querySelector('.hubtop').getBoundingClientRect().bottom") + .5, who + 'inside the bar')
            check(await ev(pg, "() => { const v = document.querySelector('#hubVer'), b = [...document.querySelectorAll('#hub footer button')].map(e => e.getBoundingClientRect()), r = v.getBoundingClientRect(); return /EdgeTX Switcher Config \\d+\\.\\d+\\.\\d+\\W?$/.test(v.textContent) && r.bottom <= innerHeight && b.length === 3 && b.every(q => q.right <= innerWidth && q.left >= 0) && [...document.querySelectorAll('#hub footer button')].every(e => e.scrollWidth <= e.clientWidth + 1); }"), who + 'the version and the three buttons, whole')
            n = await ev(pg, "() => [document.querySelector('#hubLog').children.length, /ligne 994/.test(document.querySelector('#hubLog').innerText), document.querySelector('#hubLog').scrollHeight - document.querySelector('#hubLog').scrollTop - document.querySelector('#hubLog').clientHeight < 3]"); check(n[0] <= 60 and n[2] and (n[1] or page == 'model'), who + 'the last lines first %r' % n)
            if page == 'buttons':
                await ev(pg, "document.querySelector('#hubLog').scrollTop = 0"); await settle(pg, 200); y = await ev(pg, "[document.querySelector('#hubLog').children.length, document.querySelector('#hubLog').scrollTop]"); check(y[0] == 120 and y[1] > 200, who + 'the older ones while scrolling, the reading place kept %r' % y)
                for _ in range(25): await ev(pg, "document.querySelector('#hubLog').scrollTop = 0"); await settle(pg, 40)
                check(await ev(pg, "document.querySelector('#hubLog').children.length") >= 995, who + 'down to the first one')
            await pg.click('#hubX'); check(not await ev(pg, OPEN), who + 'the cross closes it'); await pg.click('#bTool'); await pg.keyboard.press('Escape'); await settle(pg, 100); check(not await ev(pg, OPEN) and bool(await ev(pg, '!!__etxTest.S.cfg')) and await ev(pg, "document.querySelector('#modelview').hidden") == (page == 'buttons'), who + 'Esc closes it, and nothing else')
        await ctx.close()
    # what the buttons of the panel do
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await ev(pg, "() => { window.__op = []; window.open = (u) => { window.__op.push(u); }; }"); await pg.click('#bTool'); await pg.click('#bDocs'); check((await ev(pg, 'window.__op')) and (await ev(pg, 'window.__op'))[0].endswith('/docs/fr/index.html'), 'the book: the documentation')
    await pg.select_option('#uiLang', 'es'); await settle(pg, 400); check(await ev(pg, OPEN) and 'editor' in await pg.inner_text('#hubHelp') and await pg.inner_text('#hubCopy') == 'Copiar', 'another language: the panel stays, in Spanish'); await pg.select_option('#uiLang', 'fr'); await settle(pg, 300)
    await pg.keyboard.press('Control+z'); check(await ev(pg, OPEN), 'the shortcuts of the page wait')
    await pg.click('#hubClear'); await settle(pg, 200); await pg.click('#modal .dlgx'); await settle(pg, 200); check(await ev(pg, OPEN) and await ev(pg, "JSON.parse(localStorage.getItem('etxm.log')).length") > 2, 'clear: the cross of the question clears nothing')
    await pg.click('#bSet'); await settle(pg, 400); check(await pg.locator('#toolRadioSel').count() == 1, 'the wrench: the settings of the tool'); await pg.keyboard.press('Escape'); await settle(pg, 150); check(await ev(pg, OPEN), 'closed: back to the panel'); await pg.keyboard.press('Escape'); await settle(pg, 200); await pg.keyboard.press('Control+,'); await settle(pg, 300); check(await pg.locator('#toolRadioSel').count() == 1, 'and Ctrl+,'); await ctx.close()
    # Back on a phone
    ctx, pg = await opened(b, url, errs, 'fr', 393, 850, False, **PHONE); await ev(pg, "() => { window.CloseWatcher = class { constructor(){ window.__w = this; } }; }"); await pg.tap('#bTool'); await settle(pg, 200)
    await ev(pg, "(() => { const w = window.__w; window.__w = null; if (w) w.onclose(); else document.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'})); })()"); await settle(pg, 300); check(not await ev(pg, OPEN) and not await ev(pg, "document.querySelector('#modal').classList.contains('open')"), 'Back closes the panel, without the question to quit'); await ctx.close()
    # the file: another picture than the cross
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); check(await ev(pg, "document.querySelector('#bClose svg').innerHTML !== document.querySelector('#hubX svg').innerHTML && document.querySelector('#bClose svg circle') !== null"), 'close the file: its own picture'); await ctx.close()

ST = """() => { const S = __etxTest.S, p = S.cfg.pages[0], t = __etxTest.MV.getSet().text, sec = (t.split(/^mixData:/m)[1] || '').split(/^\\S/m)[0], f = (e, k) => ((new RegExp('^ +' + k + ': (.*)$', 'm').exec(e)) || [])[1] || '';
  return {g:p.groups.map(g => g.sws.join('')).join(), o:[1,2,3,4,5,6].map(n => p.btn[n].outs.join('&')), role:[...document.querySelectorAll('#strip .grole')].filter(e => !e.hidden).map(e => e.textContent), v:Object.fromEntries([...document.querySelectorAll('#strip .gval')].map(e => [e.dataset.gv, e.textContent])),
    mix:sec.split(/^ +-/m).filter(e => f(e, 'destCh') === '8').map(e => f(e, 'weight') + '@' + f(e, 'swtch').replace(/"/g, '')), sf:(t.match(/^ +swtch: "?L1[0-2]"?$/mg) || []).length, toast:document.querySelector('#toast').classList.contains('show') ? document.querySelector('#toast span').textContent : '', undo:S.undo.length}; }"""
async def edit(pg): await settle(pg, 500); await pg.click('#bEdit'); await settle(pg, 1500)
async def pull(pg, start, side, key):
    await ev(pg, "([b, s]) => document.querySelector('#strip .bub.bs' + b + ' .hd.' + s).focus()", [start, side]); await pg.keyboard.press(key); await settle(pg, 900); x = await ev(pg, ST); check(not re.search(r'GV\d|\bL\d', x['toast']), 'no technical name in: ' + x['toast']); return x
async def f_group(b, url, errs):
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await edit(pg); a = await ev(pg, ST); print(a)
    check(a['role'] == ['Limiter les gaz', 'Profil de réglages (PID)'] and a['v'] == {'1':'60 %', '2':'80 %', '3':'100 %', '4':'PIDMIN', '5':'PIDMID', '6':'PIDMAX'}, 'the setting on the bubble, the value under each button')
    x = await pull(pg, 1, 'r', 'ArrowLeft'); check(x['g'] == '12,456' and x['o'][2] == '' and 'PWR3 sort du groupe' in x['toast'] and 'Limiter les gaz' in x['toast'], 'out: free, and said'); check(await pg.locator('#strip .bub.bs3.idle').count() == 1, 'its bubble is dotted: nothing linked')
    x = await pull(pg, 1, 'r', 'ArrowRight'); check(x['o'] == a['o'] and 'retrouve sa valeur' in x['toast'], 'back: its value')
    x = await pull(pg, 1, 'r', 'ArrowRight'); check(x['g'] == '1234,56' and x['o'][3] == 'GV1=70&GV2=-30' and x['v']['4'] == '70 %' and 'PID1 rejoint « Limiter les gaz »' in x['toast'], 'from the other group: the limit, with a value between two others %r' % x['toast'])
    check(x['mix'] == [m for m in a['mix'] if not m.endswith('@L10')] and len(x['mix']) == len(a['mix']) - 1, 'and its line has left the channel of the other setting %r' % x['mix']); check(x['undo'] == 3, 'one step of Undo each')
    await pg.click('#bUndo'); await settle(pg, 900); y = await ev(pg, ST); check(y['o'] == a['o'] and y['mix'] == a['mix'] and y['sf'] == a['sf'], 'Undo: the buttons and the model together'); await pg.click('#bRedo'); await settle(pg, 900); y = await ev(pg, ST); check(y['o'] == x['o'] and y['mix'] == x['mix'], 'Redo too')
    x = await pull(pg, 1, 'r', 'ArrowLeft'); check(x['o'][3] == '', 'out of the second group: free')
    x = await pull(pg, 5, 'l', 'ArrowLeft'); check(x['o'] == a['o'] and x['mix'] == a['mix'] and x['sf'] == a['sf'] and x['v'] == a['v'] and 'revient' in x['toast'], 'back in its first group: its switch, its line and its functions, as they were')
    x = await pull(pg, 4, 'l', 'ArrowLeft'); check(re.fullmatch(r'L\d\d', x['o'][2]) and x['o'][:2] == a['o'][:2] and '-50@' + x['o'][2] in x['mix'] and len(x['mix']) == len(a['mix']) + 1 and 'Profil de réglages' in x['toast'], 'the other way: a line more on the channel, with a level between two others %r' % x['mix']); check(x['v']['3'] == '1244 µs' and x['v']['4'] == 'PIDMIN', 'its value under the button')
    x = await pull(pg, 3, 'l', 'ArrowRight'); check(x['o'][2] == '' and x['mix'] == a['mix'], 'out: the line leaves with it')
    # long press, two buttons in one gesture: one step
    u = x['undo']; await ev(pg, "() => { const k = document.querySelector('#strip .key.c1'); }"); bx = await pg.locator('#strip .key.c2').bounding_box(); await pg.mouse.move(bx['x'] + 20, bx['y'] + 20); await pg.mouse.down(); await pg.wait_for_timeout(900); await pg.mouse.up(); await settle(pg, 300)
    if await ev(pg, '!!__etxTest.S.gp'):
        await pg.click('#strip .key.c3'); await settle(pg, 300); await pg.click('#strip .key.c4'); await settle(pg, 300); await pg.keyboard.press('Enter'); await settle(pg, 900); x = await ev(pg, ST); check(x['g'] == '1234,56' and x['undo'] == u + 1 and x['o'][2] == a['o'][2] and len(x['mix']) == len(a['mix']) - 1, 'long press: two buttons, one step %r' % x)
        await pg.click('#bUndo'); await settle(pg, 900); y = await ev(pg, ST); check(y['mix'] == a['mix'] and y['g'] == '12,456', 'undone at once')
    else: check(False, 'long press not seen')
    await ctx.close()
    # a group just connected on the page: with one button always on, the first line bears the value of the first button
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await edit(pg)
    await ev(pg, "__etxTest.change(c => { const p = c.pages[1]; p.groups = [{sws:[1, 2, 3], type:'RADIO', pre:[], cm:''}]; [1, 2, 3].forEach((n, i) => { p.btn[n].outs = ['L' + (30 + i)]; p.btn[n].opts = []; }); })"); await ev(pg, "() => { __etxTest.S.page = 1; __etxTest.refresh('all'); }"); await settle(pg, 900); await ev(pg, "() => { __etxTest.MV.linkDialog('p1:1-2-3'); }"); await settle(pg, 400); await pg.click('#modal footer .pri'); await settle(pg, 1200)
    M1 = "() => { const t = __etxTest.MV.getSet().text, sec = t.split(/^mixData:/m)[1].split(/^\\S/m)[0], f = (e, k) => ((new RegExp('^ +' + k + ': (.*)$', 'm').exec(e)) || [])[1] || '', l = sec.split(/^ +-/m), c = f(l.find(e => /L3[0-2]/.test(f(e, 'swtch'))) || '', 'destCh'); return l.filter(e => f(e, 'destCh') === c).map(e => f(e, 'weight') + '@' + f(e, 'swtch').replace(/\"/g, '')).join(' '); }"
    m0 = await ev(pg, M1); check(m0 == '-100@NONE -100@L30 0@L31 100@L32', 'connected: ' + m0); await ev(pg, "document.querySelector('#strip .bub.bs1 .hd.l').focus()"); await pg.keyboard.press('ArrowRight'); await settle(pg, 900); m1 = await ev(pg, M1); check(m1 == '0@NONE 0@L31 100@L32', 'the first one out: ' + m1)
    await ev(pg, "document.querySelector('#strip .bub.bs2 .hd.l').focus()"); await pg.keyboard.press('ArrowLeft'); await settle(pg, 900); check(await ev(pg, M1) == m0, 'and back: ' + await ev(pg, M1)); await ctx.close()

async def f_many(b, url, errs):
    # at random: every button of a group that has a setting has its value, and all the steps go back and forth
    import random
    ALL = "() => JSON.stringify([__etxTest.S.cfg.pages[0].groups.map(g => [g.sws, g.type]), [1,2,3,4,5,6].map(n => __etxTest.S.cfg.pages[0].btn[n].outs), __etxTest.MV.getSet().text.replace(/\"/g, '')])"
    for seed in range(3):
        R = random.Random(seed); ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await edit(pg); a = await ev(pg, ALL); log = []
        for i in range(14):
            side = R.choice('lr'); l = await ev(pg, "s => [...document.querySelectorAll('#strip .hd.' + s)].map(e => +/bs(\\d)/.exec(e.parentElement.className)[1])", side)
            if not l: continue
            n, k = R.choice(l), R.choice(['ArrowLeft', 'ArrowRight']); log.append((n, side, k)); x = await pull(pg, n, side, k); L = [o for o in x['o'] if re.fullmatch(r'L\d+', o)]
            on = [m.split('@')[1] for m in x['mix']]; pre = await ev(pg, "Object.values(__etxTest.S.cfg.pages[0].btn).flatMap(b => b.pre || [])"); check(len(set(L)) == len(L) and set(on) <= set(L + pre) and len(set(on)) == len(on), 'seed %d: the lines of the channel are those of buttons %r %r %r' % (seed, on, x['o'], log[-4:]))
        z = await ev(pg, ALL); n = await ev(pg, '__etxTest.S.undo.length')
        for _ in range(n): await pg.click('#bUndo'); await settle(pg, 150)
        check(await ev(pg, ALL) == a, 'seed %d: %d steps undone, as at the start' % (seed, n))
        for _ in range(n): await pg.click('#bRedo'); await settle(pg, 150)
        check(await ev(pg, ALL) == z, 'seed %d: and done again' % seed); await ctx.close()

async def slide(pg, n, v):
    await pg.click('.gval[data-gv="%d"] button' % n); await settle(pg, 400); await ev(pg, "v => { const e = document.querySelector('#gvRange'); e.value = v; e.dispatchEvent(new Event('input')); }", v); return await ev(pg, "document.querySelector('#modal .pri').disabled")
async def f_value(b, url, errs):
    for w, h, o in ((1366, 850, {}), (360, 740, PHONE)):
        ctx, pg = await opened(b, url, errs, 'fr', w, h, False, **o); await edit(pg); a = await ev(pg, ST)
        l = await ev(pg, "() => { const r = [...document.querySelectorAll('.gvb')].map(e => e.getBoundingClientRect()); return [r.length, r.every((q, i) => !i || q.left >= r[i - 1].right - .5), Math.min(...r.map(q => q.left)) >= 0, Math.max(...r.map(q => q.right)) <= innerWidth, r.every(q => q.height >= 26)]; }"); check(l == [6, True, True, True, True], '%d: six values, none on another %r' % (w, l))
        await pg.click('#strip .key.c2'); await settle(pg, 600); x = await ev(pg, "() => [document.querySelector('#grpRow').innerText, document.querySelector('#insp').innerText]"); check('Limiter les gaz' in x[0] and '80 %' in x[0] and not re.search(r'\bGV\b|Variable globale', x[1]), '%d: the panel of the button says it too, the technical part folded %r' % (w, x[0]))
        check(not await slide(pg, 1, 65), 'a free value'); await pg.click('#modal .pri'); await settle(pg, 900); x = await ev(pg, ST); check(x['o'][0] == 'GV1=65&GV2=-35' and x['v']['1'] == '65 %' and x['undo'] == 1, 'the slider: both numbers follow %r' % x['o'][0])
        check(await slide(pg, 1, 80), 'the value of another button is refused'); await pg.click('#modal .dlgx'); await settle(pg, 300)
        check(not await slide(pg, 5, 20), 'a level of the channel'); await pg.click('#modal .pri'); await settle(pg, 900); x = await ev(pg, ST); check('20@L11' in x['mix'] and x['v']['5'] == 'PIDMID' and '1603 µs' in await ev(pg, "document.querySelectorAll('#strip .gvb')[4].title"), 'written on the line of the button %r %r' % (x['mix'], x['v'])); await pg.click('#bUndo'); await settle(pg, 900); await pg.click('#bUndo'); await settle(pg, 900); x = await ev(pg, ST); check(x['o'] == a['o'] and x['mix'] == a['mix'], 'undone')
        await pg.click('#bTest'); await settle(pg, 600); check(await pg.locator('.gvb').count() == 0 and (await ev(pg, ST))['v'] == a['v'], 'TEST: shown, not changed'); await ctx.close()
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 950, False); await ev(pg, "() => { __etxTest.MV.section('wire'); __etxTest.MV.open(); __etxTest.MV.setEdit(true); }"); await settle(pg, 1200); await ev(pg, "() => { const w = __etxTest.MV.wire; w.state.sel = 'g:u:p0:1-2-3'; w.state.pg = '1'; __etxTest.MV.render(); }"); await settle(pg, 1800)
    check(await pg.locator('.wrgrp input[type=range]').count() == 3 and not re.search(r'GV\d', await pg.inner_text('#wrSet')), 'Connect: three sliders, no name of a variable outside the advanced settings'); check(await pg.locator('#wrSet .wrtry button').count() > 2, 'and the part to try it'); await ev(pg, "() => { const e = document.querySelector('.wrgrp input'); e.value = 65; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); }"); await settle(pg, 900)
    check(await ev(pg, "__etxTest.S.cfg.pages[0].btn[1].outs.join()") == 'GV1=65,GV2=-35' and await pg.locator('#modelview:not([hidden])').count() == 1, 'the value of the button, from Connect'); await pg.click('#bUndo'); await settle(pg, 900); check(await ev(pg, "__etxTest.S.cfg.pages[0].btn[1].outs.join()") == 'GV1=60,GV2=-40' and await pg.locator('#modelview:not([hidden])').count() == 1, 'undone from where it was made'); await ctx.close()

async def f_keep(b, url, errs):
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await edit(pg); await pull(pg, 1, 'r', 'ArrowLeft'); await settle(pg, 900)
    x = await ev(pg, "() => [JSON.stringify(JSON.parse(localStorage.getItem('etxm.was'))), JSON.parse(localStorage.getItem('etxm.draft')).text]"); check('GV1=100' in x[0] and not re.search(r'^SW3\b.*GV1', x[1], re.M) and 'GV1=100' not in x[1], 'on this device, not in the file')
    await ev(pg, "window.onbeforeunload = null"); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept())); await pg.reload(); await settle(pg, 1200)
    if await pg.locator('#welcome .card .btn.pri').count(): await pg.locator('#welcome .card .btn.pri').last.click(); await settle(pg, 1200)
    check(await ev(pg, '!!__etxTest.S.cfg'), 'opened again'); await edit(pg); check((await ev(pg, "__etxTest.S.cfg.pages[0].btn[3].outs.length")) == 0, 'still out')
    await ev(pg, "document.querySelector('#strip .bub.bs1 .hd.r').focus()"); await pg.keyboard.press('ArrowRight'); await settle(pg, 900); check(await ev(pg, "__etxTest.S.cfg.pages[0].btn[3].outs.join()") == 'GV1=100,GV2=0', 'back in the group after closing: its value'); await ctx.close()

async def f_demo(b, url, errs):
    for loc, v1 in (('fr-FR', '60 %'), ('de-DE', '60 %'), ('ar', '60 %')):
        ctx = await b.new_context(locale=loc, viewport={'width':1366, 'height':850}); pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); await ctx.add_init_script('window.__etxTest = {};'); await pg.goto(url + '#demo'); await settle(pg, 2000)
        x = await ev(pg, "[__etxTest.S.file, __etxTest.S.mode, document.querySelector('#welcome').hidden, location.hash, !!document.querySelector('.tour'), localStorage.getItem('etxm.last')]"); check(x[0] == 'Air75_V2.txt' and not x[4] and x[1:4] == ['test', True, ''] and x[5] is None, loc + ': the example, in TEST %r' % x)
        check(await ev(pg, "() => [...document.querySelectorAll('#strip .grole')].filter(e => !e.hidden).length") == 2 and v1 in await pg.inner_text('.gval[data-gv="1"]') and await ev(pg, "document.querySelector('#bCheck').innerText.trim()") == '' and not await ev(pg, '__etxTest.S.dirty'), loc + ': with its model: the settings of the groups, their values, nothing to put right, nothing to save')
        await ev(pg, "() => { __etxTest.MV.section('wire'); __etxTest.MV.open(); }"); await settle(pg, 1500); t = await pg.inner_text('#modelview'); check(await pg.locator('#modelview [data-n]').count() >= 10 and 'S1' in t and 'P1' not in t and 'annonc' not in await ev(pg, '__etxTest.MV.getSet().text') and 'GX15' not in await pg.inner_text('.top'), loc + ': the radio with its links, under the names of the TX15')
        await ctx.close()
    # a pilot who has a card: it is not open during the example, and an export there never replaces his model
    rd = lambda n: open(FIXT / n, encoding='latin1', newline='').read()
    files = {'edgetx.sdcard.version':'v2.12\n', 'MODELS/model1.yml':rd('tinywhoop_20261213.yml'), 'RADIO/radio.yml':rd('radio_20261213.yml'), 'SCRIPTS/SWPAGE/TinyWhoop.txt':open(TINY, encoding='utf-8').read()}
    ctx = await b.new_context(locale='fr-FR', viewport={'width':1366, 'height':850}); pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    for q in (NO_TOUR, FAKE_TREES, BUSY_AUTO, 'window.__etxTest = {};'): await ctx.add_init_script(q)
    await pg.goto(url + '#demo'); await settle(pg, 2000); await ev(pg, "f => { window.__sd = __tree('SD', f); window.__pick = window.__sd; }", files)
    await pg.click('#bSave'); await settle(pg, 400); await pg.click('#xCopy'); await settle(pg, 500); await pg.click('#wsPickDir'); await settle(pg, 1500); d = await pg.inner_text('#modal'); check('/MODELS/model1.yml' in d and 'autre modèle' in d and 'Rien n’est écrit' in d, 'export on a card where model1.yml is another model: refused, and why')
    await pg.click('#modal footer .pri'); await settle(pg, 2500); a = await ev(pg, "() => [__txt(__sd, 'MODELS/model1.yml'), __txt(__sd, 'RADIO/radio.yml'), __ls(__sd, 'MODELS'), __ls(__sd, 'SCRIPTS/SWPAGE'), __txt(__sd, 'SCRIPTS/SWPAGE/TinyWhoop.txt')]")
    check(a[0] == await ev(pg, 's => new TextDecoder().decode(new TextEncoder().encode(s))', files['MODELS/model1.yml']) and a[1] == files['RADIO/radio.yml'] and a[4] == files['SCRIPTS/SWPAGE/TinyWhoop.txt'], 'his model, his buttons and his radio are as they were'); check(a[2] == ['model1.yml'] and a[3] == ['TinyWhoop.txt'] and not await ev(pg, 'window.__writes.length'), 'nothing at all is written'); await ctx.close()
    ctx = await b.new_context(locale='fr-FR'); pg = await ctx.new_page(); await ctx.add_init_script('window.__etxTest = {}; if (!localStorage.getItem("etxm.draft")) localStorage.setItem("etxm.draft", JSON.stringify({file:"Moi.txt", text:"[PAGE1]\\nNAME = A\\n", ts:Date.now()}));'); await pg.goto(url + '#demo'); await settle(pg, 1500); check(await ev(pg, "!__etxTest.S.cfg && JSON.parse(localStorage.getItem('etxm.draft')).file === 'Moi.txt'"), 'work in progress: proposed first, not lost'); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('hub', f_hub), ('group', f_group), ('many', f_many), ('value', f_value), ('keep', f_keep), ('demo', f_demo)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui48')
if __name__ == '__main__': asyncio.run(main())
