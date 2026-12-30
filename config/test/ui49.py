# 0.22.2: the lights of the keys, the settings of the tool over the whole page, the names under the buttons, large screens.
#  light: whatever the type of a button (alone, one of a group, one or none, held for a moment), on every page and in the Footer
#         menu, the light and the text of its key are those of what the screen draws: the picture of the button on the screen and
#         the light of the key always change together, also once a key has been released; the same on the Model page;
#  tool:  the settings and the documentation cover the page; an arrow, exactly on the button that opened them, goes one step back; the cross, exactly on
#         the one of the panel, leads straight to the page (Buttons or Model) where the gear is;
#  names: under the buttons of a group, the name of each line of the model (PIDMIN, PIDMID, PIDMAX), else its value;
#  fit:   the values under the buttons, the title of their group and the names of the keys of the Model page: as large as the room lets them, never cut, never on each
#         other, the same size in EDIT and in TEST, in every language (0.24.0);
#  wide:  on a large screen, every part of the Model page uses the width, and nothing goes out of it.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ui46.py'), encoding='utf-8').read().split('\nasync def f_phone')[0], 'ui46.py', 'exec'))
BOX = "(s) => { const e = [...document.querySelectorAll(s)].pop().getBoundingClientRect(); return [e.left, e.top, e.width, e.height].map(v => Math.round(v * 2) / 2); }"
# the picture of each button on the screen (its pixels), and the light and the text of its key
LOOK = """() => { const T = __etxTest, S = T.S, foot = S.footerShow, {hits, cv, k} = T.hits(), g = cv.getContext('2d'), out = {};
  for (const e of document.querySelectorAll('#strip .key')){ const n = +e.style.gridColumn.split(' ')[0], b = hits.find(x => x.kind === 'btn' && x.n === n && !!x.footer === foot); if (!b) continue;
    const f = cv.width / T.hits().w, d = g.getImageData(Math.round(b.x * f), Math.round(b.y * f), Math.max(1, Math.round(b.w * f)), Math.max(1, Math.round(b.h * f))).data; let v = 5381; for (let i = 0; i < d.length; i++) v = (v * 33 ^ d[i]) >>> 0;
    out[n] = [v, e.querySelector('.led').style.getPropertyValue('--led'), e.querySelector('.kt').innerHTML]; } return out; }"""

# every button of one type (the arrows and the padlock keep theirs, the only one the radio accepts); two more buttons in the Footer menu
TYPES = """(t) => { __etxTest.change(c => { const f = c.footer; for (const n of [2, 3]) f.btn[n] = Object.assign(JSON.parse(JSON.stringify(f.btn[4])), {n, ann:'b' + n, txt:'B' + n, on:'RED', off:'BLUE', opts:[]});
  for (const p of t === 'MOMENTARY' ? [f] : [...c.pages, f]){ const all = [1, 2, 3, 4, 5, 6].filter(n => p.btn[n] && p.btn[n].kind === 'def'), arrow = all.filter(n => p.btn[n].outs.some(o => /^PAGE_/.test(o))), l = all.filter(n => !arrow.includes(n) && !(p.btn[n].opts || []).some(o => o.k === 'LOCK')), g = (sws, type) => ({sws, type, pre:[], cm:''});
    if (p !== f) for (const n of all) p.btn[n].outs = t === 'SINGLE' ? ['L' + (22 + c.pages.indexOf(p) * 6 + n)] : p.btn[n].outs.map(o => /^GV/.test(o) ? o.split('/')[0] + (t === 'RADIO' ? '' : '/0') : o);
    p.groups = arrow.map(n => g([n], 'MOMENTARY')).concat(t === 'SINGLE' ? [] : p === f ? l.map(n => g([n], t === 'EXCLUSIVE' ? 'MOMENTARY' : t)) : [g(l, t)]); } }); }"""

async def f_light(b, url, errs):
    for lang, w, h, o in (('fr', 1366, 850, {}), ('fr', 393, 850, PHONE)):
        ctx, pg = await opened(b, url, errs, lang, w, h, False, **o); await pg.click('#bTest'); await settle(pg, 500)
        for types in (None, 'MOMENTARY', 'RADIO', 'EXCLUSIVE', 'SINGLE'):
            # the groups of the file, then every button of one type
            if types: await ev(pg, TYPES, types); await settle(pg, 500)
            for where in ('footer', 0, 1):
                await ev(pg, "(p) => { const S = __etxTest.S, c = document.querySelector('[data-tt=foot]'); if (p !== 'footer') S.page = p; if (c.checked !== (p === 'footer')) c.click(); __etxTest.refresh('all'); }", where); await settle(pg, 400)
                who = '%d %s %s: ' % (w, types or 'file', where); seen = {}; keys = sorted(await ev(pg, LOOK)); moved = 0
                check(len(keys) >= (3 if where == 'footer' else 1), who + 'its keys are on the screen %r' % keys)
                async def look(when):
                    for n, (pic, led, txt) in (await ev(pg, LOOK)).items():
                        a = seen.setdefault(n, {}); a.setdefault(pic, (led, txt, when)); check(a[pic][:2] == (led, txt), who + 'SW%s, %s: the screen is as « %s » but the key is %s %s, not %s %s' % (n, when, a[pic][2], led, txt[:20], a[pic][0], a[pic][1][:20]))
                await look('at rest')
                for n in keys:
                    k = pg.locator('#strip .key.c%s' % n)
                    for press in (1, 2):
                        if where == 'footer' and not await ev(pg, '__etxTest.S.footerShow'): await ev(pg, "document.querySelector('[data-tt=foot]').click()"); await settle(pg, 200)
                        pgn = await ev(pg, '__etxTest.S.page'); await (k.tap() if o else k.click()); await pg.wait_for_timeout(60); await look('SW%s pressed' % n); await pg.wait_for_timeout(750); await look('SW%s released' % n)
                        if await ev(pg, '__etxTest.S.page') != pgn: await ev(pg, '(p) => { __etxTest.S.page = p; __etxTest.refresh("all"); }', pgn); await settle(pg, 250)
                    moved += len({x[0] for x in seen[n].values()}) > 1
                if types and keys: check(moved >= 1, who + 'lights that change were seen')
        await ctx.close()

async def f_model(b, url, errs):
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await ev(pg, "__etxTest.MV.open()"); await settle(pg, 700); await pg.locator('.mvtab').first.click(); await settle(pg, 700)
    ON = "[...document.querySelectorAll('#mvSwitcher .mvswk.on')].map(e => e.dataset.swk).join()"; was = await ev(pg, ON); k = pg.locator('#mvSwitcher [data-swk=f6]'); await k.click(); await pg.wait_for_timeout(80); a = await ev(pg, ON); await pg.wait_for_timeout(900); z = await ev(pg, ON)
    check('f6' in a and 'f6' not in z, 'Model page: a key held for a moment lights, then goes back %r %r %r' % (was, a, z)); await ctx.close()

async def f_tool(b, url, errs):
    for lang, w, h, o in (('fr', 2560, 1300, {}), ('de', 1024, 700, {}), ('ar', 1366, 850, {}), ('fr', 393, 850, PHONE), ('ru', 320, 640, PHONE), ('ar', 360, 740, PHONE), ('en', 850, 393, PHONE)):
        for big in (False, True):
            ctx, pg = await opened(b, url, errs, lang, w, h, big, **o); who = '%s %d%s: ' % (lang, w, ' large' if big else '')
            for page in ('buttons', 'model'):
                if page == 'model': await ev(pg, "__etxTest.MV.open()"); await settle(pg, 600)
                await pg.click('#bTool'); await settle(pg, 200); hx = await ev(pg, BOX, '#hubX')
                for bt in ('#bDocs', '#bSet'):
                    g = await ev(pg, BOX, bt); await pg.click(bt); await settle(pg, 300)
                    check([await ev(pg, BOX, '#modal .dlgb'), await ev(pg, BOX, '#modal .dlgx')] == [g, hx], who + bt + ': the arrow exactly on its button, the cross exactly on the one of the panel'); check(await pg.locator('#modal .dlgx, #modal .dlgb').count() == 2, who + 'one arrow, one cross')
                    check(await ev(pg, "() => { const p = document.querySelector('.dlgb path').getAttribute('d'), q = document.querySelector('.dlgx path').getAttribute('d'), a = getComputedStyle(document.querySelector('.dlgb .ic')).transform; return p !== q && (a !== 'none') === (document.documentElement.dir === 'rtl'); }"), who + 'another drawing than the cross, turned in Arabic')
                    for q, back in (('.dlgb', True), ('.dlgx', False), ('footer .pri', False)):
                        await pg.click('#modal ' + q); await settle(pg, 150); check(not await pg.locator('#modal .dlg').count() and await ev(pg, "!document.querySelector('#hub').hidden") == back and await ev(pg, "__etxTest.MV.on") == (page == 'model'), who + bt + ' ' + q + (': the panel again' if back else ': straight to the page where it started'))
                        if not back: await pg.click('#bTool'); await settle(pg, 150)
                        await pg.click(bt); await settle(pg, 250)
                    if bt == '#bDocs':
                        z = await ev(pg, "() => { const d = document.querySelector('#modal .dlg'), t = d.querySelector('.dt'); return [[...d.querySelectorAll('.tdoc')].map(e => e.href.split('/docs/')[1] + ' ' + e.target), d.querySelectorAll('.tdlangs .btn').length, [...d.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).length, t.scrollWidth <= t.clientWidth + 1]; }")
                        check(z == [[lang + '/editor.html _blank', lang + '/manual.html _blank'], 14, 0, True], who + 'the two manuals, the 14 languages, nothing out of the page %r' % z); await pg.click('.tdlangs [data-l=pl]'); check(await ev(pg, "[...document.querySelectorAll('.tdoc')].every(e => e.href.includes('/docs/pl/')) && document.querySelectorAll('.tdlangs [aria-pressed=true]').length") == 1, who + 'another language of the manuals'); await pg.click('.tdlangs [data-l=%s]' % lang); await pg.click('#modal .dlgb'); await settle(pg, 150)
                check(await ev(pg, "[[3, 3], [innerWidth - 3, 3], [3, innerHeight - 3], [innerWidth - 3, innerHeight - 3]].every(([x, y]) => document.elementFromPoint(x, y).closest('#modal .dlg.full'))"), who + 'over the whole page')
                x = await ev(pg, "() => { for (const d of document.querySelectorAll('#modal .tset')) d.open = true; const b = document.querySelector('#modal .dbody'), out = [...document.querySelectorAll('#modal .dlg *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).length; return [b.scrollWidth - b.clientWidth, out, document.querySelector('#modal header .dt').getBoundingClientRect().right, document.querySelector('#modal header .dt').scrollWidth <= document.querySelector('#modal header .dt').clientWidth + 1, new Set([...document.querySelectorAll('#modal .tset')].map(e => Math.round(e.getBoundingClientRect().left))).size]; }")
                check(x[0] <= 0 and x[1] == 0 and x[3], who + 'nothing goes out of it %r' % x); check(x[4] >= (4 if w >= 2560 and not big else 1), who + 'side by side on a large screen %r' % x)
                if page == 'buttons' and w == 1024: await pg.set_viewport_size({'width':900, 'height':650}); await settle(pg, 300); check(await ev(pg, BOX, '#modal .dlgb') == await ev(pg, BOX, '#bSet') and await ev(pg, BOX, '#modal .dlgx') == await ev(pg, BOX, '#hubX'), who + 'another size of window: still on it'); await pg.set_viewport_size({'width':w, 'height':h}); await settle(pg, 300)
                await pg.click('#modal .dlgb'); await settle(pg, 200)
                await pg.click('#bSet'); await settle(pg, 300); await pg.keyboard.press('Escape'); await settle(pg, 150); check(await ev(pg, "!document.querySelector('#hub').hidden"), who + 'Escape: one step back'); await pg.keyboard.press('Escape'); await settle(pg, 150); check(await ev(pg, "document.querySelector('#hub').hidden"), who + 'then the page')
            await ctx.close()
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await pg.click('#bTool'); g = await ev(pg, BOX, '#bSet'); await pg.keyboard.press('Escape'); await pg.keyboard.press('Control+,'); await settle(pg, 400); check(await ev(pg, BOX, '#modal .dlgb') == g, 'opened by the keyboard: at the same place'); await pg.keyboard.press('Escape'); await settle(pg, 200); check(await ev(pg, "document.querySelector('#hub').hidden && !!__etxTest.S.cfg"), 'and back to the page')
    await pg.click('#bTool'); await pg.click('#bSet'); await settle(pg, 300); await pg.select_option('#toolLangSel', 'en'); await settle(pg, 500); check(await ev(pg, "document.querySelector('#modal .dlg.full header .dt').textContent") == 'Tool settings' or await ev(pg, "document.documentElement.lang") == 'en', 'another language: still open'); check(await ev(pg, BOX, '#modal .dlgb') == await ev(pg, BOX, '#bSet'), 'its arrow follows the wrench')
    await ev(pg, "() => { for (const d of document.querySelectorAll('#modal .tset')) d.open = true; }"); await pg.locator('#modal button', has_text='File text').first.click() if await pg.locator('#modal button', has_text='File text').count() else await ev(pg, "[...document.querySelectorAll('#modal .tset button')].find(e => /text/i.test(e.textContent) && !/large/i.test(e.textContent)).click()"); await settle(pg, 400); check(await ev(pg, "document.querySelector('#hub').hidden && !document.querySelector('#modal').classList.contains('open') && __etxTest.S.view === 'text'"), 'a link of the settings leads to the page, nothing over it'); await ctx.close()

V = "() => Object.fromEntries([...document.querySelectorAll('#strip .gval')].filter(e => e.textContent).map(e => [e.dataset.gv, e.textContent]))"
async def f_names(b, url, errs):
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 850, False); await settle(pg, 600); await pg.click('#bEdit'); await settle(pg, 1500); x = await ev(pg, V)
    check([x.get(n) for n in '456'] == ['PIDMIN', 'PIDMID', 'PIDMAX'], 'the names of the lines of the model %r' % x); check(x.get('1') == '60 %', 'a value without a name: itself %r' % x)
    c = await ev(pg, "[...document.querySelectorAll('#strip .gvb')].map(e => [e.title, e.scrollWidth <= e.clientWidth + 1, parseFloat(getComputedStyle(e).fontSize)])"); check('988 µs' in c[3][0] and all(q[1] for q in c), 'the pulse in the bubble of help, no text cut %r' % c[3])
    check(c[0][2] < await ev(pg, "parseFloat(getComputedStyle(document.querySelector('#strip .kt')).fontSize) * 1.02"), 'smaller than the name of the button'); await ctx.close()

# a choice: by its name; the button that had it takes the other; the exact value under the advanced settings; a name of one's own
VS = "[...document.querySelectorAll('#strip .gval')].map(e => e.textContent)"
async def f_choice(b, url, errs):
    for w, h, o in ((1366, 850, {}), (360, 740, PHONE)):
        ctx, pg = await opened(b, url, errs, 'fr', w, h, False, **o); await settle(pg, 400); await pg.click('#bEdit'); await settle(pg, 1200); who = '%d: ' % w; ok = '#modal footer .pri'
        MIX = """(__etxTest.MV.getSet().text.match(/destCh: 8\\r?\\n[^]*?name: [^\\r\\n]*/g) || []).map(x => ["weight", "swtch", "name"].map(k => new RegExp(k + ": ['\\"]?([^'\\"\\r\\n]*)").exec(x)[1]).join(","))"""; a = await ev(pg, MIX); check(a == ['-100,L10,PIDMIN', '0,L11,PIDMID', '100,L12,PIDMAX'], who + 'at first %r' % a)
        async def ask(i): await pg.locator('#strip .gvb').nth(i).click(); await settle(pg, 250)
        await ask(3); d = await pg.inner_text('#modal'); check(await pg.locator('.gvopt').count() == 3 and 'PIDMAX' in d and 'µs' not in d and not await pg.is_visible('#gvRange'), who + 'the names, no pulse %r' % d); await pg.click(ok); await settle(pg, 300); check(await ev(pg, MIX) == a and not await ev(pg, '__etxTest.S.dirty'), who + 'OK without a change: nothing written')
        await ask(3); await pg.locator('.gvopt').nth(2).click(); check('PID3 prendra PIDMIN' in await pg.inner_text('#gvSay'), who + 'what becomes of the other is said'); await pg.click(ok); await settle(pg, 900); x = await ev(pg, MIX); check(x == ['100,L10,PIDMAX', '0,L11,PIDMID', '-100,L12,PIDMIN'] and (await ev(pg, VS))[3:] == ['PIDMAX', 'PIDMID', 'PIDMIN'], who + 'name and value exchanged %r' % x)
        await pg.click('#bUndo'); await settle(pg, 900); check(await ev(pg, MIX) == a, who + 'one step back')
        await ask(4); await pg.fill('#gvName', 'Doux é!7'); check(await pg.input_value('#gvName') == 'Doux e', who + 'only what the radio can show'); await pg.fill('#gvName', 'DOUX'); await pg.click(ok); await settle(pg, 900); x = await ev(pg, MIX); check(x[1] == '0,L11,DOUX' and (await ev(pg, VS))[4] == 'DOUX', who + 'a name of one\'s own %r' % x); await pg.click('#bUndo'); await settle(pg, 900)
        await ask(4); await pg.click('#gvAdv summary'); check('1500 µs' in await pg.inner_text('#modal'), who + 'the exact value, folded')
        for v, off, txt in ((-100, True, 'PID1'), (-60, False, 'même plage'), (10, False, '')):
            await ev(pg, "v => { const e = document.querySelector('#gvRange'); e.value = v; e.dispatchEvent(new Event('input')); }", v); q = await pg.inner_text('#gvAdv [role=status]'); check(await pg.is_disabled(ok) == off and (txt in q if txt else not q), who + '%d: %r' % (v, q))
        await pg.click(ok); await settle(pg, 900); x = await ev(pg, MIX); check(x[1] == '10,L11,PIDMID', who + 'its name is kept %r' % x); await pg.click('#bUndo'); await settle(pg, 900)
        await ask(0); d = await pg.inner_text('#modal'); check(await pg.locator('.gvopt').count() == 0 and await pg.is_visible('#gvRange') and '60 %' in d, who + 'a measure keeps its slider'); await pg.keyboard.press('Escape'); await ctx.close()

# small phones: the values never touch
async def f_narrow(b, url, errs):
    for w in (320, 360, 393, 412):
        for big in (False, True):
            ctx, pg = await opened(b, url, errs, 'fr', w, 800, big, **PHONE); await settle(pg, 400); await pg.click('#bEdit'); await settle(pg, 1200); x = await ev(pg, "() => { const l = [...document.querySelectorAll('#strip .gvb')], r = l.map(e => e.getBoundingClientRect()); return [l.length, Math.min(...r.slice(1).map((q, i) => q.left - r[i].right)), l.every(e => e.scrollWidth <= e.clientWidth + 1) || l.map(e => e.textContent + ' ' + e.scrollWidth + '>' + e.clientWidth + ' ' + e.parentElement.clientWidth).join(), parseFloat(getComputedStyle(l[3]).fontSize)]; }")
            check(x[0] == 6 and x[1] >= 4 and x[2] is True and x[3] >= 8, '%d%s: apart, whole, readable %r' % (w, ' large' if big else '', x)); await ctx.close()


VALS = """() => { const g = document.querySelector('#strip .grid'), l = [...g.querySelectorAll('.gval')].filter(e => e.textContent).map(e => { const i = e.firstElementChild, q = document.createRange(); q.selectNodeContents(i); const b = i.getBoundingClientRect(), t = q.getBoundingClientRect(); return {s:e.textContent, l:Math.min(b.left, t.left), r:Math.max(b.right, t.right), px:Math.round(parseFloat(getComputedStyle(i).fontSize) * 100) / 100, cut:i.scrollWidth - i.clientWidth}; });
  return {n:l.length, px:[...new Set(l.map(x => x.px))], cut:l.filter(x => x.cut > 1).map(x => x.s), touch:l.filter((x, i) => i && x.l < l[i - 1].r - .5).map(x => x.s), out:l.filter(x => x.l < -.5 || x.r > innerWidth + .5).map(x => x.s), role:[...g.querySelectorAll('.grole')].filter(e => !e.hidden && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent), roles:[...g.querySelectorAll('.grole')].filter(e => !e.hidden).length}; }"""
NAMES = """() => [...document.querySelectorAll('#mvSwitcher .mvswk span')].map(e => { const b = e.closest('button').getBoundingClientRect(), n = document.createTreeWalker(e, 4).nextNode(), bad = []; if (!n) return null; let i = 0; for (const w of n.data.split(/(?<=_)|(?<=\\s)/)){ const q = document.createRange(); q.setStart(n, i); q.setEnd(n, i + w.length); i += w.length; const r = [...q.getClientRects()].filter(x => x.width > .5); if (new Set(r.map(x => Math.round(x.top))).size > 1 || r.some(x => x.left < b.left - .5 || x.right > b.right + .5)) bad.push(w); } return [e.textContent, bad]; }).filter(Boolean)"""
async def f_fit(b, url, errs):
    noname = his(); noname['MODELS/model1.yml'] = re.sub(r'PID(MIN|MID|MAX)', '', noname['MODELS/model1.yml'])
    for lang in ('fr', 'en', 'es', 'de', 'it', 'pt', 'nl', 'pl', 'id', 'ru', 'ja', 'ko', 'zh', 'ar'):
        for w, h, o in ((320, 640, PHONE), (393, 850, PHONE), (850, 393, PHONE), (760, 800, {}), (1366, 768, {}), (1920, 950, {}), (2560, 1300, {})) if lang == 'fr' else ((393, 850, PHONE), (1366, 768, {})):
            for big in ((False, True) if lang == 'fr' else (False,)):
                for card_, what in ((his(), 'names'), (noname, 'values')) if lang in ('fr', 'de') else ((his(), 'names'),):
                    who = '%s %d%s, %s: ' % (lang, w, ' large' if big else '', what); ctx, pg = await opened(b, url, errs, lang, w, h, big, files=card_, **o); r = []
                    for m in ('#bEdit', '#bTest'): await pg.click(m); await settle(pg, 250); r.append(await ev(pg, VALS))
                    check(all(x['n'] >= 6 and len(x['px']) == 1 and not (x['cut'] or x['touch'] or x['out'] or x['role']) and x['roles'] >= 1 for x in r), who + 'the values and the titles, whole, one size %r' % r); check(r[0]['px'] == r[1]['px'], who + 'the same size in EDIT and TEST')
                    if what == 'names':
                        await pg.click('#bModel'); await settle(pg, 500); x = await ev(pg, NAMES); check(len(x) >= 6 and not [y for y in x if y[1]], who + 'the names of the keys of the Model page, no word cut %r' % [y for y in x if y[1]])
                    await ctx.close()

async def f_wide(b, url, errs):
    for w, h, big in ((1920, 950, False), (2560, 1300, False), (3440, 1300, False), (1920, 950, True)):
        ctx, pg = await opened(b, url, errs, 'fr', w, h, big); await ev(pg, "__etxTest.MV.open()"); await settle(pg, 700); n = await pg.locator('.mvtab').count(); check(n >= 16, 'the parts')
        for i in range(n):
            await pg.locator('.mvtab').nth(i).click(); await settle(pg, 350)
            x = await ev(pg, "() => { const b = document.querySelector('.mvbody').getBoundingClientRect(), v = document.querySelector('.mview'), c = [...document.querySelectorAll('.mvbody > .mvcard, .mvbody .gri')].map(e => Math.round(e.getBoundingClientRect().left)); return [document.querySelector('.mvtab.on').textContent, b.width, v.scrollWidth - v.clientWidth, new Set(c).size, c.length, [...document.querySelectorAll('.mvbody *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).length]; }")
            who = '%d%s %s: ' % (w, ' large' if big else '', x[0]); check(x[1] > min(w, 2700) * .8, who + 'the width is used (%d)' % x[1]); check(x[2] <= 0 and not x[5], who + 'nothing goes out %r' % x)
            if x[4] > 3 and not big: check(x[3] >= (3 if w >= 2560 else 2), who + 'cards side by side %r' % x)
        await pg.locator('.mvtab').first.click(); await settle(pg, 400); y = await ev(pg, "() => [Math.min(...[...document.querySelectorAll('.mvouts .mvbar')].map(e => e.getBoundingClientRect().width)), document.querySelector('#mvSwitcher').getBoundingClientRect().bottom, document.querySelector('#mvScr').getBoundingClientRect().bottom]")
        check(y[0] >= 60, '%d: the bars of the channels can be read %r' % (w, y));
        if not big: check(max(y[1:]) <= h, '%d: the whole test in one view %r' % (w, y))
        await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('light', f_light), ('model', f_model), ('tool', f_tool), ('names', f_names), ('choice', f_choice), ('narrow', f_narrow), ('fit', f_fit), ('wide', f_wide)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui49')
if __name__ == '__main__': asyncio.run(main())
