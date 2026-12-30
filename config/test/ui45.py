# 0.21.0: what silences a setting is shown and tried beside it, one announcement at a time; closing always asks; the settings of the tool, folded; the
# documentation on line; the fourteen languages.
#  mute:   the switch that silences the announcements has a wire to the settings it silences, and is among the controls to try, from the setting as from its
#          switch; an announcement is heard once (the names of the status table are texts, never played);
#  close:  the cross closes the file on the two pages; closing and leaving ask, even when all is saved; when something is not, it is said;
#  set:    the settings of the tool in folded themes: the page fits in a window; the themes open, on a computer and on a phone;
#  docs:   the links to the manuals follow the language; the pages exist, with the headings they point to;
#  langs:  each language is chosen in the settings: no text missing, no mark left, nothing out of the page, no error, the switcher pages, the model pages;
#  rtl:    Arabic: the page from right to left, the drawn radio, its keys and its sticks from left to right, the signs beside Latin letters in their place.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui44.py'), encoding='utf-8').read().split('\nasync def main():')[0], 'ui44.py', 'exec'))
import paths
LANGS = 'en fr es de it pt nl pl id ru ja ko zh ar'.split()
CTL = "c => { const w = %s; w.state.sel = ''; w.state.ctl = c; __etxTest.MV.render(); }" % WU
tries = lambda pg: ev(pg, "[...new Set([...document.querySelectorAll('#wrSet .wrtry [data-st]')].map(e => e.dataset.st.replace(/\\d$/, '')))]")

async def f_mute(b, url, errs):
    ctx, pg = await fresh(b, url, errs, his()); await known(pg); await ev(pg, SOUNDS)
    for k, sw in (('h10', 'SB'), ('h6', 'SB'), ('h9', 'SD')):
        await need(pg, k); w = [q[0] for q in await wired(pg)]; check(k + '|SC' in w and k + '|' + sw in w, 'what silences it has a wire, %s %r' % (k, w)); r = await tries(pg); check('SC' in r and sw in r, 'and is tried with it, %s %r' % (k, r))
    await need(pg, 'h10'); check('Annonces permises' in await out(pg), 'allowed'); await said(pg)
    # one announcement for one change
    hold = pg.locator('#wrSet [data-st=SF2]'); await press(pg, 'SB1', 700); await said(pg); await hold.dispatch_event('pointerdown'); await settle(pg, 900); await hold.dispatch_event('pointerup'); await settle(pg, 700)
    s = await said(pg); check('Airmode coupé' in await out(pg) and s.count('airmoff') == 1 and not [x for x in s if x.upper().startswith('AIRM') and x != 'airmoff'], 'airmode off is said once %r' % s)
    await press(pg, 'SB0', 1100); s = await said(pg); check('Airmode actif' in await out(pg) and s.count('airmon') == 1 and len(s) == 1, 'airmode on is said once, and nothing else %r' % s)
    await press(pg, 'SC1', 700); await said(pg); check('Annonces coupées' in await out(pg), 'SC in the middle: said to be muted: ' + txt(await out(pg)))
    await press(pg, 'SB1', 700); await hold.dispatch_event('pointerdown'); await settle(pg, 900); await hold.dispatch_event('pointerup'); await settle(pg, 700); s = await said(pg); check(not s and 'Airmode coupé' in await out(pg), 'and nothing is heard %r' % s)
    # from the switch
    await press(pg, 'SC0'); await press(pg, 'SB0', 700); await said(pg); await ev(pg, CTL, 'SB'); await settle(pg, 400); w = [q[0] for q in await wired(pg)]; r = await tries(pg); check('h10|SC' in w and 'h6|SC' in w and 'SC' in r and 'SF' in r and 'SB' in r, 'SB chosen: SC on the desk and in the try %r %r' % (w, r))
    await press(pg, 'SC1', 500); x = txt(await pg.inner_text('#wrOuts')); check(x.count('Annonces coupées') == 2, 'the two settings of SB, muted: ' + x); await shot(pg, 'm0', True)
    # the words: what the buzzer does, the power of the video
    c = {k: txt(await card(pg, k)) for k in ('h7', 'h11')}; check(c['h7'].startswith('Buzzer') and 'Silence' not in c['h7'] and c['h11'].startswith('Puissance vidéo (mode PIT)'), 'the words %r' % c); r = await roles(pg, 'SC'); check('Buzzer : Arrêté' in r[0] and 'Buzzer : Sonne' in r[2], 'SC up: the buzzer is off, not “silence” %r' % r); await ctx.close()

ASK = "() => { const d = document.querySelector('#modal.open .dlg'); return d ? d.innerText : ''; }"
async def f_close(b, url, errs):
    ctx, pg = await fresh(b, url, errs, his()); x = lambda: ev(pg, ASK)
    for where in ('model', 'buttons'):
        if where == 'buttons': await place_with(pg, 'SD', his()); await settle(pg, 500)
        check(await pg.locator('#bClose').is_visible() and (where == 'model') == await ev(pg, '__etxTest.MV.on'), 'the cross, page ' + where); await pg.click('#bClose'); await settle(pg); a = await x(); check('Fermer' in a and 'TinyWhoop' in a and await pg.locator('#modal footer button').count() == 2, 'all is saved: it asks all the same, page %s: %r' % (where, a))
        await pg.keyboard.press('Escape'); await settle(pg); check(await ev(pg, '!!__etxTest.S.cfg'), 'Escape: nothing closed'); await pg.click('#bClose'); await settle(pg); await pg.click('#modal footer .pri'); await settle(pg, 500); check(await pg.locator('#welcome').is_visible() and not await ev(pg, '!!__etxTest.S.cfg') and not await pg.locator('#bClose').is_visible(), 'closed: the welcome page, without the cross')
    # something is not saved: it is said
    await place_with(pg, 'SD', his()); await settle(pg, 500); await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.click('.key >> nth=1'); await pg.locator('#insp input:not([type=checkbox]):not([type=range])').first.fill('NEW'); await pg.keyboard.press('Tab'); await settle(pg); await pg.click('#bClose'); await settle(pg); a = await x(); check('pas sauvegardées' in a and await pg.locator('#modal footer button').count() == 2, 'not saved: it says so, as before %r' % a); await pg.keyboard.press('Escape'); await settle(pg); check(await ev(pg, '__etxTest.S.cfg.pages.length > 0'), 'kept')
    await pg.click('#bUndo'); await settle(pg); await pg.click('#bQuit'); await settle(pg); a = await x(); check('Quitter' in a, 'leaving asks, all saved %r' % a); await pg.keyboard.press('Escape'); await settle(pg)
    # the window itself: the browser is asked to confirm while something is open, saved or not; not on the welcome page
    un = "() => { const e = new Event('beforeunload', {cancelable:true}); window.dispatchEvent(e); return e.defaultPrevented; }"; check(await ev(pg, un), 'the window: the browser asks'); await pg.click('#bClose'); await settle(pg); await pg.click('#modal footer .pri'); await settle(pg, 500); check(not await ev(pg, un), 'the welcome page: it does not'); await ctx.close()

async def f_set(b, url, errs):
    for o, tag in ((dict(viewport={'width':1366, 'height':768}), 'computer'), (dict(viewport={'width':390, 'height':844}, has_touch=True, is_mobile=True, device_scale_factor=2), 'phone')):
        ctx, pg = await fresh(b, url, errs, his(), **o); await ev(pg, "document.querySelector('#hub').hidden && document.querySelector('#bTool').click(), document.querySelector('#bSet').click()"); await settle(pg, 400)
        r = await ev(pg, "() => { const d = document.querySelector('#modal .dlg'), b = d.querySelector('.body') || d; return [d.scrollWidth <= d.clientWidth + 1, [...d.querySelectorAll('details.tset')].map(e => [e.dataset.g || e.id, e.open]), document.documentElement.scrollWidth <= innerWidth + 1, d.getBoundingClientRect().height]; }"); n = len(r[1]); check(r[0] and r[2] and n >= 5 and sum(q[1] for q in r[1]) <= 1, 'the settings, folded by themes, %s %r' % (tag, r))
        check(await pg.locator('#toolLangSel option').count() == 14 and await pg.locator('#toolLangSel').is_visible(), 'the languages: one list, 14, in the open theme (%s)' % tag); h0 = r[3]
        for i in range(n):
            s = pg.locator('#modal details.tset > summary').nth(i); bx = await s.bounding_box(); check(bx['height'] >= 40, 'a line one can touch'); op = await ev(pg, 'i => document.querySelectorAll("#modal details.tset")[i].open', i)
            if not op: await (s.tap() if tag == 'phone' else s.click()); await settle(pg, 150)
            check(await ev(pg, 'i => document.querySelectorAll("#modal details.tset")[i].open', i), 'theme %d opens (%s)' % (i, tag)); check(await ev(pg, "() => { const d = document.querySelector('#modal .dlg'); return d.scrollWidth <= d.clientWidth + 1; }"), 'and stays in the window')
        check(await pg.locator('#modal .doclink').count() >= 2, 'the manuals are there'); await shot(pg, 's_' + tag, True); await ctx.close()

async def f_docs(b, url, errs):
    ctx, pg = await fresh(b, url, errs, his()); site = paths.ROOT / 'dist' / 'site' / 'docs'; check((site / 'fr' / 'editor.html').exists(), 'the site is built: sh tools/make_app.sh')
    await ev(pg, "() => { window.__op = []; window.open = (u) => { window.__op.push(u); }; }")
    for l in LANGS:
        await ev(pg, "l => __etxTest.setUiLang(l)", l); await settle(pg, 250); await ev(pg, "document.querySelector('#bDocs').click()"); await settle(pg, 150); u = await ev(pg, "[...document.querySelectorAll('.tdoc')].map(e => e.href)"); check([q.split('/docs/')[1] for q in u] == [l + '/editor.html', l + '/manual.html'] and all((site / q.split('/docs/')[1]).exists() for q in u) and (site / l / 'index.html').exists(), 'the book opens the manuals of the language %s: %s' % (l, u)); await ev(pg, "document.querySelector('.dlgx').click()"); a_ = [(site / l / (k + '.html')).read_text(encoding='utf-8').count('class="go"') for k in ('index', 'editor', 'manual')]; check(a_ == [0, 1, 1], 'site, %s: the page of the documentation has no button to open the editor, the manuals have it %r' % (l, a_))
        await ev(pg, "document.querySelector('#bSet').click()"); await settle(pg, 250); hr = await ev(pg, "[...document.querySelectorAll('#modal .doclink')].map(e => e.href)"); check(len(hr) >= 2 and all('/docs/%s/' % l in q and (site / q.split('/docs/')[1].split('#')[0]).exists() for q in hr), 'and those of the settings %r' % hr); await pg.keyboard.press('Escape'); await settle(pg, 120)
    # “See: Manual › …” leads to a heading that exists, in every language
    parts = await ev(pg, "Object.values(__etxTest.MAN_PART)"); check(len(parts) > 5, 'the headings of the manual %d' % len(parts))
    for l in LANGS:
        for pg_, part in parts:
            if part: check('id="%s"' % part in (site / l / (pg_ + '.html')).read_text(encoding='utf-8'), 'docs/%s/%s.html#%s' % (l, pg_, part))
    await ctx.close()

LOOK = """() => { const o = []; const W = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > W + 1) o.push('page wider: ' + document.documentElement.scrollWidth);
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width && r.height; }; const w = document.createTreeWalker(document.body, 4); let n; while ((n = w.nextNode())){ const p = n.parentElement; if (p.closest('script,style,textarea')) continue; if (/\\{[a-z]\\w*\\}|undefined|\\[object|NaN/.test(n.data) && vis(p)) o.push('mark: ' + n.data.slice(0, 80)); }
  { const br = document.querySelector('.top .brand'); if (vis(br) && br.scrollWidth > br.clientWidth + 1) o.push('name of the tool cut'); }
  for (const e of document.querySelectorAll('button, summary, .mvtab, .navitem')){ if (!vis(e) || !e.textContent.trim()) continue; const s = getComputedStyle(e); if (e.scrollWidth > e.clientWidth + 2 && s.overflowX !== 'visible' && s.textOverflow !== 'ellipsis') o.push('cut: ' + e.textContent.trim().slice(0, 40)); } return o; }"""
async def f_langs(b, url, errs):
    keys = json.load(open(paths.ROOT / 'src' / 'lang' / 'keys.json', encoding='utf-8'))
    for l in LANGS:
        pack = json.load(open(paths.ROOT / 'src' / 'lang' / (l + '.json'), encoding='utf-8')) if l not in ('en', 'fr') else None
        for o in (dict(viewport={'width':1280, 'height':860}), dict(viewport={'width':390, 'height':844}, has_touch=True, is_mobile=True)):
            tag = l + (' phone' if o.get('is_mobile') else ''); ctx, pg = await page(b, errs, l, **o); await start(pg, url); check(await ev(pg, 'document.documentElement.lang') == l and await ev(pg, 'document.documentElement.dir') == ('rtl' if l == 'ar' else 'ltr'), 'language and direction, ' + tag)
            if pack: check(txt(pack['ui']['pjFirst']) in txt(await pg.inner_text('#welcome')) and keys['ui']['pjFirst'] not in await pg.inner_text('#welcome'), 'the welcome page speaks ' + l)
            r = await ev(pg, LOOK); check(not r, 'welcome, %s %r' % (tag, r)); await place_with(pg, 'SD', his()); await settle(pg, 500); r = await ev(pg, LOOK); check(not r, 'buttons, %s %r' % (tag, r))
            for i in range(4):
                if await pg.locator('#menus button').count() > i: await ev(pg, "i => document.querySelectorAll('#menus button')[i].click()", i); await settle(pg, 150); r = await ev(pg, LOOK); check(not r, 'menu %d, %s %r' % (i, tag, r))
            await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 400)
            for s in ('wire', 'test', 'link', 'ground', 'ls', 'channels', 'out', 'more', 'radio', 'check'):
                await ev(pg, "s => { __etxTest.MV.state.sec = s; __etxTest.MV.render(); }", s); await settle(pg, 260); r = await ev(pg, LOOK); check(not r, '%s, %s %r' % (s, tag, r))
            if pack: await sec(pg, 'wire'); await known(pg); x = await pg.inner_text('#wr'); w = next(v for k, v in pack['ph'].items() if k.startswith('Turtle mode |')); check(w in x and 'Turtle mode' not in x.replace(w, ''), 'the catalogue speaks %s: %s' % (l, w))
            await ctx.close()
        check(not errs, 'no error, %s %r' % (l, errs[:2]))

async def f_rtl(b, url, errs):
    ctx, pg = await page(b, errs, 'ar', viewport={'width':1366, 'height':860}); await start(pg, url); await place_with(pg, 'SD', his()); await settle(pg, 500)
    X = lambda s: ev(pg, "s => [...document.querySelectorAll(s)].map(e => Math.round(e.getBoundingClientRect().left))", s)
    k = await X('#strip .key'); check(len(k) == 6 and k == sorted(k), 'the keys SW1 to SW6 go from left to right %r' % k); nav, app = (await X('#nav'))[0], (await X('#insp'))[0]; check(nav > app, 'the pages are on the right, the settings on the left')
    check(await ev(pg, "getComputedStyle(document.querySelector('#scr')).direction") == 'ltr', 'the screen of the radio'); lb = await ev(pg, "[...document.querySelectorAll('.top .acts .btn .lbl')].filter(e => e.getBoundingClientRect().width).length"); check(lb >= 2, 'the bar keeps its words: there is room for them (%d)' % lb)
    await sec(pg, 'wire'); await known(pg); await settle(pg, 500); r = await ev(pg, """() => { const c = document.querySelector('#wrRadio').getBoundingClientRect(), m = (c.left + c.right) / 2; return [...document.querySelectorAll('#wrDesk .wrneed')].map(e => { const b = e.getBoundingClientRect(); return [e.dataset.n || e.closest('[data-n]').dataset.n, b.left > m ? b.left : b.right, b.top, b.bottom]; }); }"""); check(len(r) >= 8, 'the cards %d' % len(r))
    w = await ev(pg, """() => { const o = {}, B = document.querySelector('#wrDesk').getBoundingClientRect(); for (const p of document.querySelectorAll('#wrWires g[data-w] > path:nth-child(2)')){ const W = p.parentNode.dataset.w.split('|')[0], L = p.getTotalLength(), a = p.getPointAtLength(0), z = p.getPointAtLength(L); (o[W] = o[W] || []).push([a.x + B.left, z.x + B.left]); } return o; }""")
    near = [n for n, x, *_ in r if n in w and min(abs(q - x) for p in w[n] for q in p) > 14]; check(w and not near, 'the wires reach the side of the cards that faces the radio %r' % [near, list(w)[:3]])
    await ev(pg, "() => { __etxTest.MV.state.sec = 'test'; __etxTest.MV.render(); }"); await settle(pg, 400); g = await ev(pg, "() => { const a = [...document.querySelector('.mvgims .mvgim').children].slice(0, 4); return a.map(e => [e.textContent.trim().slice(0, 12), Math.round(e.getBoundingClientRect().left)]); }"); check(len(g) > 2 and [x[1] for x in g] == sorted(x[1] for x in g), 'the left stick stays on the left %r' % g)
    # the signs beside Latin letters, read on the screen from left to right
    q = await ev(pg, """() => ['SA\\u2193', '\\u221290 %', '/MODELS', 'T1-', '1/5', 'CH5 (AUX1) \\u0647\\u064A', 'TinyWhoop', '(GV3=100)'].map(s => __etxTest.I18N.bidi(s).replace(/\\u2066/g, '[').replace(/\\u2069/g, ']'))"""); check(q == ['[SA↓]', '[−90 %]', '[/MODELS]', '[T1-]', '[1/5]', '[CH5 (AUX1)] هي', 'TinyWhoop', '[(GV3=100)]'], 'the marks of direction %r' % q)
    v = await ev(pg, "() => [...document.querySelectorAll('#mvBody *')].flatMap(e => [...e.childNodes]).filter(n => n.nodeType === 3 && /^-?\\d+[.,]\\d % · \\d+ µs/.test(n.data.replace(/[\\u2066\\u2069]/g, ''))).map(n => n.data[0])"); check(len(v) >= 8 and all(c == '\u2066' for c in v), 'on every text of the page, also those that change %d' % len(v))
    # back to French: from left to right again, and the watcher is gone
    await ev(pg, "__etxTest.setUiLang('fr')"); await settle(pg, 400); await ev(pg, "() => { const p = document.createElement('p'); p.id = 'zz'; p.textContent = 'SA↓'; document.body.append(p); }"); await settle(pg, 100); check(await ev(pg, "document.documentElement.dir + document.querySelector('#zz').textContent") == 'ltrSA↓', 'French again'); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('mute', f_mute), ('close', f_close), ('set', f_set), ('docs', f_docs), ('langs', f_langs), ('rtl', f_rtl)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui45')
if __name__ == '__main__': asyncio.run(main())
