# 0.21.4: a button taken out of its group, the Footer switch, the keys of the Footer menu in TEST, the cross of the windows, quitting.
#  group: whatever is done to the groups of a page, the preview never answers "GVn is already used": the value waits and comes back;
#  foot:  no tab, no page, no mode changes the Footer switch; it is the same on the two pages; the keys and the preview follow it;
#  keys:  TEST of the Model page: every key at its place, an empty cell for a key without a button;
#  cross: every window closes by the cross at its top right, in sight even when the window is scrolled;
#  quit:  a phone: Back asks once, the page really closes, no message after the answer.
import os, random, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ui46.py'), encoding='utf-8').read().split('\nasync def f_phone')[0], 'ui46.py', 'exec'))
OUTS = "() => JSON.stringify(__etxTest.S.cfg.pages[0].btn && [1,2,3,4,5,6].map(n => (__etxTest.S.cfg.pages[0].btn[n] || {outs:[]}).outs))"
GRP = "() => JSON.stringify(__etxTest.S.cfg.pages[0].groups.map(g => g.sws))"
BADGV = "() => { document.querySelector('#drawer').classList.contains('open') || document.querySelector('#bCheck').click(); const x = document.querySelector('#drawer').innerText; document.querySelector('#drawerClose').click(); return x.split('\\n').filter(l => /GV\\d+.*(déjà|already)|déjà.*GV\\d+/.test(l)); }"

async def pull(pg, side, i, key):
    h = pg.locator('#strip .hd.' + side).nth(i); await h.focus(); await pg.keyboard.press(key); await settle(pg, 200)
async def f_group(b, url, errs):
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 900, False); await pg.click('#bEdit'); await settle(pg, 300); o0, g0 = await ev(pg, OUTS), await ev(pg, GRP)
    check(not await ev(pg, BADGV), 'at the start: no variable used twice')
    # by the mouse, as reported: the handle of the group is pulled over PWR3, then back in the same movement
    bx = await pg.locator('#strip .hd.r').first.bounding_box(); k2 = await pg.locator('#strip .key.c2').bounding_box(); k3 = await pg.locator('#strip .key.c3').bounding_box(); y = bx['y'] + bx['height'] / 2
    await pg.mouse.move(bx['x'] + bx['width'] / 2, y); await pg.mouse.down(); await pg.mouse.move(k2['x'] + k2['width'] / 2, y, steps=6); await settle(pg, 200)
    check(await ev(pg, GRP) == '[[1,2],[4,5,6]]' and not await ev(pg, BADGV), 'PWR3 out of the group: no variable used twice')
    await pg.mouse.move(k3['x'] + k3['width'] / 2, y, steps=6); await pg.mouse.up(); await settle(pg, 300); check(await ev(pg, OUTS) == o0 and await ev(pg, GRP) == g0, 'back in the group: its value is there again')
    await pull(pg, 'r', 0, 'ArrowLeft'); m = await pg.inner_text('#toast'); check('PWR3' in m and 'Limiter les gaz' in m and 'GV' not in m, 'and it is said, without the name of a variable (%s)' % m); r = await ev(pg, "() => { const q = document.querySelector('#toast').getBoundingClientRect(), z = document.querySelector('#toast button').getBoundingClientRect(); return z.right <= q.right && z.left >= q.left; }"); check(r, 'the button Undo is inside its message')
    await pg.click('#toast button'); await settle(pg, 300); check(await ev(pg, OUTS) == o0 and await ev(pg, GRP) == g0, 'Undo gives all back')
    # split, group by group, both types, and at random
    for typ in ('RADIO', 'EXCLUSIVE'):
        for seed in range(4):
            R = random.Random(seed); await ev(pg, "([c, t]) => { const p = JSON.parse(c); for (const g of p.groups) g.type = t; if (t === 'EXCLUSIVE') for (const n in p.btn) p.btn[n].outs = p.btn[n].outs.map(o => /^GV/.test(o) && !o.includes('/') ? o + '/0' : o); __etxTest.change(() => { __etxTest.S.cfg.pages[0] = p; }); }", [PAGE0[0], typ]); await settle(pg, 150); o1 = await ev(pg, OUTS); log = []
            for i in range(25):
                side = R.choice('lr'); n = await pg.locator('#strip .hd.' + side).count()
                if not n: continue
                j, k = R.randrange(n), R.choice(['ArrowLeft', 'ArrowRight']); log.append((side, j, k)); await pull(pg, side, j, k); x = await ev(pg, BADGV); check(not x, '%s seed %d: %r after %r' % (typ, seed, x, log[-6:])) if x else None
            check(True, '%s, seed %d: 25 changes of the groups, never a variable used twice' % (typ, seed))
    await ctx.close()

FOOT = "() => [__etxTest.S.footerShow, (document.querySelector((__etxTest.MV.on ? '#mvTestBar' : '#stagebar') + ' [data-tt=foot]') || {}).checked]"
async def f_foot(b, url, errs):
    for name, w, h, o in (('computer', 1366, 900, {}), ('phone', 393, 873, PHONE)):
        ctx, pg = await opened(b, url, errs, 'fr', w, h, False, **o)
        for md in ('#bTest', '#bEdit'):
            await pg.click(md); await settle(pg, 250)
            for on in (True, False):
                if (await ev(pg, FOOT))[0] != on: await pg.click('#stagebar label:has([data-tt=foot])'); await settle(pg, 300)
                async def still(what): check(await ev(pg, FOOT) == [on, on], '%s %s, Footer %s: %s %r' % (name, md, 'on' if on else 'off', what, await ev(pg, FOOT)))
                await still('set')
                for v in ('general', 'footer', 'status', 'topbar', 'footer', 'general'):
                    await ev(pg, "v => document.querySelector('.mchip[data-view=' + v + ']').click()", v); await settle(pg, 350); await still('tab ' + v)
                    if v in ('footer', 'status'): check(await ev(pg, "() => [...document.querySelectorAll('#insp [data-footnote]')].map(e => !e.hidden)") == [on == (v == 'status')], 'and the note says what the preview shows')
                    if md == '#bTest': check((await ev(pg, "document.querySelector('#strip .kn').dataset.kn")) == ('footer:1' if on else 'p0:1'), 'TEST: the keys are those of the radio')
                    elif v == 'footer': check((await ev(pg, "document.querySelector('#strip .kn').dataset.kn")) == 'footer:1', 'EDITION, tab Footer: the keys of the Footer menu, shown or not')
                for i in (1, 0): await ev(pg, "i => document.querySelectorAll('#navlist .navitem.page')[i].click()", i); await settle(pg, 300); await still('page %d' % (i + 1))
                await ev(pg, "document.querySelector('.mchip[data-view=status]').click()"); await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 500); await ev(pg, SEC, 'test'); await settle(pg, 500); await still('Model page')
                await ev(pg, "document.querySelector('#mvTestBar [data-tt=foot]').click()"); await settle(pg, 400); check(await ev(pg, FOOT) == [not on, not on], 'turned there'); await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 500); check(await ev(pg, FOOT) == [not on, not on], 'and seen here %r' % await ev(pg, FOOT))
                await pg.click('#stagebar label:has([data-tt=foot])'); await settle(pg, 300); await still('turned back')
                other = '#bEdit' if md == '#bTest' else '#bTest'; await pg.click(other); await settle(pg, 300); await still('mode'); await pg.click(md); await settle(pg, 300); await still('mode again')
        await ctx.close()

async def f_keys(b, url, errs):
    for w, h, o in ((1366, 900, {}), (393, 873, PHONE)):
        ctx, pg = await opened(b, url, errs, 'fr', w, h, False, **o); await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 500); await ev(pg, SEC, 'test'); await settle(pg, 600)
        x = await ev(pg, "() => [...document.querySelectorAll('#mvSwitcher [data-sws=footer] > *')].map(e => { const r = e.getBoundingClientRect(); return [e.querySelector('small').textContent, e.tagName === 'BUTTON', Math.round(r.left), Math.round(r.top)]; })")
        p = await ev(pg, "() => [...document.querySelectorAll('#mvSwitcher .mvswkeys:not([data-sws]) > *')].map(e => Math.round(e.getBoundingClientRect().left))")
        check([a[0] for a in x] == ['SW%d' % i for i in range(1, 7)] and [a[1] for a in x] == [True, False, False, True, True, True], 'six cells, two of them empty %r' % x); check([a[2] for a in x] == p and len({a[3] for a in x}) == 2, 'under the keys of the page, on two rows'); await ctx.close()

CLOSED = "() => !document.querySelector('#modal.open')"
async def f_cross(b, url, errs):
    for w, h, o in ((1366, 700, {}), (360, 640, PHONE)):
        ctx, pg = await opened(b, url, errs, 'fr', w, h, False, **o)
        for bt in ('#bSet', '#bOpen', '#bSave', '#bClose', '#bQuit'):
            await ev(pg, "s => document.querySelector(s).click()", bt); await settle(pg, 400); d = pg.locator('#modal .dlg'); check(await d.count() == 1, bt + ' opens a window')
            await ev(pg, "document.querySelectorAll('#modal details').forEach(e => e.open = true); document.querySelector('#modal .dlg').scrollTop = 1e6"); await settle(pg, 200)
            r = await ev(pg, "() => { const x = document.querySelector('#modal .dlgx').getBoundingClientRect(), d = document.querySelector('#modal .dlg').getBoundingClientRect(), e = document.elementFromPoint(x.x + x.width / 2, x.y + x.height / 2); return [!!e.closest('.dlgx'), d.right - x.right < 24 || !!e.closest('.dlg.full'), x.top - d.top < 24, x.width >= (e.closest('.dlg.full') ? 28 : 38) && x.height >= 38]; }"); check(all(r), '%s %d: the cross at the top right, in sight at the bottom of the window %r %r' % (bt, w, r, await ev(pg, "(() => { const q = document.querySelector('#modal .dlgx').getBoundingClientRect(); return [q.width, q.height]; })()")))
            await pg.click('#modal .dlgx'); await settle(pg, 300); check(await ev(pg, CLOSED) and await ev(pg, '!!__etxTest.S.cfg'), 'it closes the window, nothing else')
        # a question: the cross is "no", with changes to save or not
        await ev(pg, "() => { window.__closed = 0; window.close = () => { window.__closed++; }; }")
        for dirty in (False, True):
            if dirty: await ev(pg, "__etxTest.change(c => { c.pages[0].kv.NAME.v = 'X'; })"); await settle(pg, 200)
            for bt in ('#bQuit', '#bClose'):
                await ev(pg, "s => document.querySelector(s).click()", bt); await settle(pg, 400); await pg.click('#modal .dlgx'); await settle(pg, 700)
                x = await ev(pg, "[!document.querySelector('#modal.open'), !!__etxTest.S.cfg, window.__closed, !!__etxTest.S.dirty]"); check(x == [True, True, 0, dirty], '%s%s: the cross confirms nothing, the work is still there %r' % (bt, ', changes to save' if dirty else '', x))
        await ctx.close()

async def f_quit(b, url, errs):
    for dirty in (False, True):
        ctx, pg = await opened(b, url, errs, 'fr', 393, 873, False, **PHONE); check(await ev(pg, "'CloseWatcher' in window"), 'this browser knows CloseWatcher'); n0 = await ev(pg, 'history.length')
        if dirty: await ev(pg, "__etxTest.change(c => { c.pages[0].kv.NAME.v = 'X'; })")
        await pg.tap('#bTest'); await settle(pg, 200); check(await ev(pg, 'history.length') == n0, 'no step added to the history')
        await ev(pg, "window.__closed = 0; window.close = () => { window.__closed++; }; window.__msg = []; new MutationObserver(() => { const e = document.querySelector('#toast'); if (e.classList.contains('show')) window.__msg.push(e.innerText); }).observe(document.querySelector('#toast'), {attributes:true, childList:true})")
        # the Back gesture of Android: the browser closes the watcher (no key is seen by the page)
        await ev(pg, "() => { window.CloseWatcher = class { constructor(){ window.__w = this; } }; }"); await pg.keyboard.press('Escape'); await settle(pg, 400); await pg.click('#modal .dlgx'); await settle(pg, 200)   # the real one, by Esc, once
        async def back(): check(await ev(pg, '!!window.__w'), 'Back is caught'); await ev(pg, '(() => { const w = window.__w; window.__w = null; w.onclose(); })()'); await settle(pg, 400)
        await back(); x = await pg.inner_text('#modal .dlg'); check(('Abandonner' in x and 'perdues' in x) if dirty else ('Quitter EdgeTX' in x and 'Tout est sauvegard' in x), 'Back: the question of the editor, exact %r' % x); await back(); check(await ev(pg, CLOSED) and not await ev(pg, 'window.__closed'), 'Back again: the question is closed, the editor stays')
        await back(); await pg.tap('#modal footer .btn:last-child'); await settle(pg, 200); check(await ev(pg, 'window.__closed') == 1 and not await ev(pg, 'window.__msg'), 'confirmed: the page closes, no message %r' % await ev(pg, 'window.__msg')); await ctx.close()
    # for real: the page closes itself
    ctx, pg = await opened(b, url, errs, 'fr', 393, 873, False, **PHONE); await pg.tap('#bTest'); await ev(pg, "document.querySelector('#bQuit').click()"); await settle(pg, 300)
    print('history', await ev(pg, 'history.length')); await pg.tap('#modal footer .btn:last-child'); await asyncio.sleep(1); print('closed for real:', pg.is_closed()); await ctx.close()

PAGE0 = ['']
async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args()); ctx, pg = await opened(b, url, errs, 'fr', 1366, 900, False); PAGE0[0] = await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages[0])'); await ctx.close()
        for n, f in (('group', f_group), ('foot', f_foot), ('keys', f_keys), ('cross', f_cross), ('quit', f_quit)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui47')
if __name__ == '__main__': asyncio.run(main())
