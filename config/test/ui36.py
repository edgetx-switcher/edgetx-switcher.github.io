# 0.15.0:
#  - the Read / Write switch is as wide in its two states, in every language, and no word is cut;
#  - choosing a theme changes the choice only: nothing moves, no picture is drawn again; the choice is orange;
#  - what is being worked on and the radio stay at the top left, on the two pages, at every width;
#  - the picture of the model: one size, the one EdgeTX advises;
#  - confirmation by telemetry: settings, file written, sensor added to the model, preview, simulated drone, announcements;
#  - simplified display: the less common settings folded, named when they are used, nothing lost.
import asyncio, re, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ui35.py'), encoding='utf-8').read().split('async def main():')[0]
exec(compile(src, 'ui35.py', 'exec'))

ev = lambda pg, s, a=None: pg.evaluate(s, a)
tele = lambda pg: ev(pg, "() => { const t = __etxTest.S.cfg.tele; return t && t.rows.map(r => [r.ch, r.src, r.snd, r.delay, r.vals.map(v => [+v.v, v.test])]); }")
text = lambda pg: ev(pg, "() => __etxTest.S.text")
async def status(pg, sel=None):
    if await ev(pg, "__etxTest.S.mode") != 'edit': await pg.keyboard.press('e'); await pg.wait_for_timeout(120)
    await pg.click('#menus [data-view=status], #menus button:nth-child(3)'); await pg.wait_for_timeout(150)
    if sel: await pg.click('.cellgrid button:nth-child(%d)' % sel); await pg.wait_for_timeout(150)
marks = lambda pg: ev(pg, "() => [__etxTest.Tele.state.eng ? __etxTest.Tele.state.eng.marks : null, __etxTest.Tele.marks()]")
chip = lambda pg, c: ev(pg, "c => { const b = document.querySelector('.telebar [data-tele=\"' + c + '\"]'); return [b.className.split(' ').pop(), b.children[0].textContent, b.querySelector('b .on').textContent, b.children[2].querySelector('.on').textContent, Math.round(b.getBoundingClientRect().width)]; }", c)

async def remarks(b, url, errs):
    for lang, words in (('fr', ('ÉCRITURE', 'LECTURE')), ('en', ('WRITE', 'READ'))):
        for w, big in ((1500, False), (1500, True), (1280, False)):
            ctx, pg = await page(b, errs, lang, viewport={'width':w, 'height':800})
            if big: await ctx.add_init_script("try { const p = JSON.parse(localStorage.getItem('etxm.prefs') || '{}'); p.big = true; localStorage.setItem('etxm.prefs', JSON.stringify(p)); } catch (e) {}")
            await start(pg, url); await model(pg); await pg.wait_for_timeout(250); L = '%s %d%s' % (lang, w, ' large text' if big else '')
            Q = "() => { const g = document.querySelector('#bMode'), r = g.getBoundingClientRect(), bs = [...g.querySelectorAll('button')]; return [Math.round(r.width * 10) / 10, Math.round(r.left), bs.every(x => x.scrollWidth <= x.clientWidth + 1), g.innerText.replace(/\\s+/g, ' ').trim(), g.scrollWidth <= g.clientWidth + 1]; }"
            a = await ev(pg, Q); await pg.click('#bWrite'); await pg.wait_for_timeout(200); c = await ev(pg, Q); await pg.click('#bRead'); await pg.wait_for_timeout(200); d = await ev(pg, Q)
            check(a[0] == c[0] == d[0] and a[1] == c[1] == d[1], '%s: the switch keeps its width and its place, %s px' % (L, a[0])); check(all(x[2] and x[4] for x in (a, c)), '%s: no word cut' % L)
            if w == 1500 and not big: check(words[0] in a[3] and words[1] in c[3], '%s: each state names the other: %r / %r' % (L, a[3], c[3]))
            await ctx.close()
    # top left on the two pages
    for lang in ('fr', 'en'):
        for w in (1920, 1366, 1100, 900, 760, 390):
            ctx, pg = await page(b, errs, lang, viewport={'width':w, 'height':760}); await start(pg, url); out = []
            for m_ in (False, True):
                if m_: await model(pg)
                await pg.wait_for_timeout(250)
                out.append(await ev(pg, "() => { const f = [...document.querySelectorAll('.fname')].find(e => !e.hidden && e.offsetParent), t = document.querySelector('.top'); if (!f) return null; const r = f.getBoundingClientRect(), l = [...f.children].filter(e => e.offsetParent); const v = l.map(e => { const i = e.querySelector && e.querySelector('input'); return i ? i.value : e.textContent.trim(); }); const nx = [...document.querySelectorAll('.acts > *')].filter(e => e.offsetParent)[0].getBoundingClientRect(); return [v, l.every(e => e.scrollWidth <= e.clientWidth + 1), r.right <= nx.left + 1 || r.bottom <= nx.top + 1, t.scrollWidth <= t.clientWidth + 1, !!document.querySelector('#brandName').offsetParent]; }"))
            if w > 700:
                (n1, *g1), (n2, *g2) = out
                check(n1[0] == 'TinyWhoop.txt' and 'TinyWhoop' in n2[0] and (w < 1366 or 'model1.yml' in n2[0]), '%s %d: the file on one page, the model on the other: %r / %r' % (lang, w, n1, n2))
                check(all(g1[:3]) and all(g2[:3]), '%s %d: nothing cut nor covered' % (lang, w))
                if w >= 1366: check('TX15' in n1[1] and 'TX15' in n2[1] and '2.12.5' in n2[1] and g1[3] and g2[3], '%s %d: the name of the tool, the radio and the version of EdgeTX: %r / %r' % (lang, w, n1[1], n2[1]))
            await ctx.close()
    # themes: the choice only
    f = card()
    for i in range(14): f['THEMES/T%d/theme.yml' % i] = '---\nsummary: \n   name: "Theme %d"\ncolors: \n   SECONDARY1: 0x%06X\n' % (i, (i * 1234567) % 0xFFFFFF)
    ctx, pg = await page(b, errs, 'fr', viewport={'width':760, 'height':560}); await start(pg, url, f); await model(pg, 'radio'); await pg.click('#bWrite'); await pg.click('[data-redit="2"]'); await pg.wait_for_timeout(500)
    await ev(pg, "() => { document.querySelector('[data-th=\"Theme 13\"]').scrollIntoView({block:'end'}); window.__cv = [...document.querySelectorAll('.mvth canvas')]; window.__n = 0; const f = CanvasRenderingContext2D.prototype.fillRect; CanvasRenderingContext2D.prototype.fillRect = function(){ window.__n++; return f.apply(this, arguments); }; }")
    y0 = await ev(pg, "document.querySelector('#modelview').scrollTop"); check(y0 > 40, 'the list of themes is longer than the screen')
    vis = await ev(pg, "() => [...document.querySelectorAll('.mvth[data-th^=Theme]')].map(e => [+e.dataset.th.slice(6), e.getBoundingClientRect()]).filter(([, r]) => r.top > 120 && r.bottom < innerHeight).map(([n, r]) => [n, r.x + r.width / 2, r.y + r.height / 2])"); check(len(vis) >= 2, 'themes in sight at the bottom %r' % [x[0] for x in vis])
    for k, x_, y_ in vis[-1:] + vis[:1] + vis[-1:]:
        await pg.mouse.click(x_, y_); await pg.wait_for_timeout(200)
        q = await ev(pg, "() => { const on = [...document.querySelectorAll('.mvth.on')], c = getComputedStyle(on[0]), r = on[0].getBoundingClientRect(); return [document.querySelector('#modelview').scrollTop, window.__cv.every(x => x.isConnected), window.__n, on.map(e => e.dataset.th).join(), c.borderTopColor, c.backgroundColor, on[0].getAttribute('aria-checked'), document.querySelectorAll('.mvth[aria-checked=true]').length]; }")
        check(q[0] == y0 and q[1] and q[2] == 0, 'theme %d chosen: the page does not move, no picture is drawn again %r' % (k, q[:3])); check(q[3] == 'Theme %d' % k and q[6] == 'true' and q[7] == 1 and '245, 158, 11' in q[4] + q[5], 'one choice, in orange %r' % q[3:6])
    await pg.click('#mvFormOk'); await pg.wait_for_timeout(200); check('Theme %d' % k in await pg.inner_text('#mvThNow'), 'the last one chosen is kept')
    # picture of the model: one size
    await pg.click('.mvtab[data-sec=more]'); await pg.click('#mvPicNew'); await pg.wait_for_timeout(300)
    q = await ev(pg, "() => { const c = document.querySelector('#modal #mvThBig'); return [c.width, c.height, document.querySelectorAll('#modal input[type=radio]').length, document.querySelector('#modal').innerText]; }")
    check(q[:3] == [192, 114, 0] and '192 × 114' in q[3] and 'fond d’écran' in q[3], 'picture of the model: 192 × 114, no choice of size, not to be taken for the background'); await ctx.close()

async def telemetry(b, url, errs):
    ctx, pg = await page(b, errs); f = card(); f['SOUNDS/fr/echmode.wav'] = 'RIFF'; await start(pg, url, f); T0 = await text(pg); await status(pg)
    check(await pg.locator('#teCard').count() == 1 and not await pg.is_checked('#teCard .tog') and await tele(pg) is None, 'telemetry: off, nothing in the file')
    await pg.click('#teCard label.togrow'); await pg.wait_for_timeout(200)
    t = await tele(pg); check(t == [[5, 'FM', '', '', [[0, 'DISARMED'], [100, 'ARMED']]], [6, 'FM', '', '', [[-100, 'IS ANGL STAB'], [0, 'IS HOR'], [100, 'IS ACRO AIR']]]], 'one click: arming and flight mode are watched, nothing else %r' % t)
    x = await text(pg); sec = '[TELEMETRY]\nFAIL_DELAY = 5\n\nCH5 = FM\nCH5 = 0, DISARMED\nCH5 = 100, ARMED\n\nCH6 = FM\nCH6 = -100, IS ANGL STAB\nCH6 = 0, IS HOR\nCH6 = 100, IS ACRO AIR\n'; check(x.count(sec) == 1 and x.replace(sec, '').split() == T0.split() and x.startswith(T0.rstrip('\n')[:2000]), 'the section is added, the rest of the file is the same')
    check(await marks(pg) == [None, 5], 'the preview shows a tick on both cells')
    await pg.click('#bUndo'); await pg.wait_for_timeout(150); check(await tele(pg) is None and await text(pg) == T0, 'undone'); await pg.click('#bRedo'); await pg.wait_for_timeout(150); check((await tele(pg)) == t, 'redone')
    # what the drone can confirm is said
    s = await pg.inner_text('#teCard'); check('CH5' in s and 'DISARMED / ARMED' in s and '2 valeur(s) vérifiée(s) sur 2' in s, 'each watched channel is summed up')
    await pg.click('[data-teopen="6"]'); await pg.wait_for_timeout(150); q = await ev(pg, "() => [...document.querySelectorAll('[data-tech=\"6\"] [data-te=test]')].map(e => e.selectedOptions[0].text)"); check(q == ['Mode Angle', 'Mode Horizon', 'Mode Acro'], 'opened: the expected answers in clear %r' % q)
    check('ajouté à la prochaine sauvegarde' in await pg.inner_text('[data-tech="6"]'), 'FM missing from the model: it will be added')
    # own delay, own announcement
    await pg.click('[data-tech="6"] .seg[aria-label="Délai"] button:nth-child(2)'); await pg.wait_for_timeout(100); await pg.fill('[data-tech="6"] input[type=number]', '1,5'.replace(',', '.')); await pg.keyboard.press('Tab'); await pg.wait_for_timeout(100)
    await pg.click('[data-tech="6"] .seg[aria-label*="Annonce"] button:nth-child(2)'); await pg.wait_for_timeout(100); await pg.fill('[data-tech="6"] input.mono', 'echmode'); await pg.wait_for_timeout(100)
    check((await tele(pg))[1][2:4] == ['echmode', '1.5'] and 'CH6 = FM, echmode, 1.5' in await text(pg), 'own announcement and own delay of CH6, written')
    await pg.fill('#teCard > .body > .f input[type=number]', '40'); await pg.keyboard.press('Tab'); await pg.wait_for_timeout(120); check('FAIL_DELAY = 20' in await text(pg), 'the common delay stays between 0.5 and 20'); await pg.fill('#teCard > .body > .f input[type=number]', '1'); await pg.keyboard.press('Tab'); await pg.wait_for_timeout(120)
    # a cell without a check: turtle. Nothing can be confirmed, and it is said
    await status(pg, 2); await pg.click('.tecell label.togrow'); await pg.wait_for_timeout(200); s = await pg.inner_text('.tecell'); check('mode tortue' in s and 'aucune valeur n’est vérifiée' in s and (await tele(pg))[2] == [7, 'FM', '', '', [[0, ''], [100, '']]], 'turtle mode: the tool says the drone cannot confirm it')
    await pg.click('.tecell label.togrow'); await pg.wait_for_timeout(150); check(len(await tele(pg)) == 2, 'removed from its cell')
    # the check follows the cell
    await status(pg, 4); await pg.fill('.valrow:nth-of-type(3) .vhead input', '90'); await pg.keyboard.press('Tab'); await pg.wait_for_timeout(150); check([v for v in (await tele(pg))[1][4]] == [[-100, 'IS ANGL STAB'], [0, 'IS HOR'], [90, 'IS ACRO AIR']], 'a value of the cell changed: its check follows')
    await pg.select_option('.card:has(.valrow) select.sel >> nth=0', '9'); await pg.wait_for_timeout(200); check([r[0] for r in await tele(pg)] == [5, 9], 'the cell reads CH9 now: so does its check'); await pg.click('#bUndo'); await pg.wait_for_timeout(100); await pg.click('#bUndo'); await pg.wait_for_timeout(150); check([r[0] for r in await tele(pg)] == [5, 6] and (await tele(pg))[1][4][2][0] == 100, 'undone, both together')
    # a channel without a cell
    await pg.select_option('#teAdd', '10'); await pg.wait_for_timeout(200); check((await tele(pg))[2][:2] == [10, 'FM'] and 'sans case' in await pg.inner_text('#teCard'), 'a channel shown nowhere can be watched'); await pg.click('[data-tedel="10"]'); await pg.wait_for_timeout(150)
    # another sensor of the model: a number
    await pg.click('.cellgrid button:nth-child(3)'); await pg.wait_for_timeout(120); await pg.click('.tecell label.togrow'); await pg.wait_for_timeout(150); await pg.select_option('.tecell [data-te=sensor]', 'RQly'); await pg.wait_for_timeout(150); await pg.select_option('.tecell [data-te=test] >> nth=1', '*'); await pg.wait_for_timeout(150); await pg.fill('.tecell .teval:nth-child(2) input.mono', '> 50'); await pg.wait_for_timeout(120); check((await tele(pg))[2] == [8, 'RQly', '', '', [[0, ''], [100, '> 50']]], 'a number of the model as the answer')
    await pg.fill('.tecell .teval:nth-child(2) input.mono', 'IS'); await pg.wait_for_timeout(200); check('non compris' in await pg.inner_text('.tecell') and await ev(pg, "__etxTest.S.issues.some(i => i.sev === 'error')"), 'a check not understood is refused, where it is written'); await pg.click('.tecell label.togrow'); await pg.wait_for_timeout(150)

    # ---- the simulated drone
    await pg.keyboard.press('t'); await pg.wait_for_timeout(500); check((await marks(pg))[0] == 5 and (await chip(pg, 5))[:4] == ['ok', '✓', 'DISARMED', 'confirme'], 'TEST: the drone confirms, a tick on both cells'); await said(pg, 100)
    w0 = (await chip(pg, 5))[4]; await flip(pg, 'arm', w=900); x = await said(pg, 100); check((await marks(pg))[0] == 5 and (await chip(pg, 5))[2] == 'ARMED' and 'telfail' not in ''.join(x), 'armed and confirmed: a tick, no failure announced %r' % x)
    await pg.click('[data-tele="5"]'); await pg.wait_for_timeout(350); c = await chip(pg, 5); check(c[0] == 'wait' and c[1] == '…' and c[3] == 'ne confirme pas' and c[4] == w0 and (await marks(pg))[0] == 4 and await said(pg, 0) == [], 'the drone no longer confirms: the tick goes, nothing is said during the delay, nothing moves %r' % c)
    await pg.wait_for_timeout(1100); check((await marks(pg))[0] == 6 and (await chip(pg, 5))[0] == 'ko' and await said(pg, 0) == ['@telfail'], 'after 1 s: a red cross and the failure announced once'); check(await said(pg, 1500) == [], 'only once')
    await pg.click('[data-tele="6"]'); await pg.wait_for_timeout(700); check((await marks(pg))[0] in (2, 6) and await said(pg, 0) == [], 'the own delay of CH6, 1.5 s, is not over'); await pg.wait_for_timeout(1300); check((await marks(pg))[0] == 10 and await said(pg, 0) == ['echmode'], 'then its own announcement')
    # the two pages show the same drone
    await model(pg, 'test'); await pg.wait_for_timeout(300); check(await pg.locator('#modelview .telebar [data-tele]').count() == 2 and (await marks(pg))[0] == 10 and await ev(pg, "document.querySelector('#modelview [data-tele=\"5\"]').className") == 'telechip ko', 'the Model page shows the same drone, and the same marks')
    await pg.click('#modelview [data-tele="5"]'); await pg.wait_for_timeout(350); check((await marks(pg))[0] == 9, 'confirmed again from there'); await buttons(pg); check((await chip(pg, 5))[0] == 'ok', 'seen on the Buttons page')
    await pg.click('.telebar .seg button:nth-child(2)'); await pg.wait_for_timeout(300); check((await marks(pg))[0] == 0 and await pg.locator('#simbar .telechip').count() == 0 and await said(pg, 0) == [], 'drone off: no mark, no sound')
    await pg.click('.telebar .seg button:nth-child(1)'); await pg.wait_for_timeout(300); await pg.click('#simbar .simtop .btn.small'); await pg.wait_for_timeout(400); check((await marks(pg))[0] == 5 and (await chip(pg, 6))[3] == 'confirme', 'back to zero: everything is confirmed again')
    # audio cut: the cross, no sound
    await flip(pg, 'audio'); await pg.click('[data-tele="5"]'); await pg.wait_for_timeout(1500); check((await marks(pg))[0] == 6 and await said(pg, 0) == [], 'announcements cut: the cross only'); await flip(pg, 'audio')
    # ---- saved: the file, the sensor in the model, the sounds of the script
    await pg.keyboard.press('e'); await pg.evaluate("document.querySelector('#bSave').click()"); await pg.wait_for_selector('#xSave'); await pg.click('#xSave'); await pg.wait_for_selector('#wsList', timeout=20000); await pg.wait_for_timeout(250)
    s = await pg.inner_text('#modal'); check('FM ajouté' in s, 'before saving: the sensor added to the model is announced'); await pg.click('#modal footer button.pri'); await pg.wait_for_function("() => { const b = document.getElementById('busy'); return b && b.classList.contains('done'); }", timeout=20000)
    m = await ev(pg, "() => __txt(__sd, 'MODELS/model1.yml')"); check(m.count('label: "FM"') == 1 and 'unit: 42' in m and m.replace('\r', '') != OWN.replace('\r', ''), 'saved: the model has its FM sensor')
    tx = await ev(pg, "() => __txt(__sd, 'SCRIPTS/SWPAGE/TinyWhoop.txt')"); check('CH6 = FM, echmode, 1.5' in tx and tx.count('[TELEMETRY]') == 1, 'the file of the buttons has the section')
    wav = await ev(pg, "() => ['DE', 'EN', 'ES', 'FR', 'NL'].map(l => { const f = __get(__sd, 'SCRIPTS/SWPAGE/LANG/' + l + '/telfail.wav'); return f && f.data ? [f.data.length, String.fromCharCode(...f.data.slice(0, 4))] : null; })"); size = [os.path.getsize(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'reference/swpage/SCRIPTS/SWPAGE/LANG', l, 'telfail.wav')) for l in ('DE', 'EN', 'ES', 'FR', 'NL')]
    check([x and x[0] for x in wav] == size and all(x[1] == 'RIFF' for x in wav), 'the failure announcement written in five languages, to the byte %r' % wav)
    await ctx.close()

async def opened(b, url, errs):
    # a file that already has the section, opened in TEST, with and without a model; the engine of the radio refuses a wrong one, and so does the tool
    SEC = '\n[TELEMETRY]\nFAIL_DELAY = 0.5\nCH5 = FM\nCH5 = 0, DISARMED\nCH5 = 100, ARMED\nCH20 = FM, , 1\nCH20 = -100, IS HOR\nCH20 = 100, IS AIR\n'
    for model_ in (True, False):
        f = card(txt=TXT + SEC); L = 'with its model' if model_ else 'alone'
        if not model_: del f['MODELS/model1.yml']
        ctx, pg = await page(b, errs); await start(pg, url, f); await pg.wait_for_timeout(400); check(not errs, '%s: opened without an error %r' % (L, errs))
        check((await marks(pg))[1] % 4 == 1 and (await chip(pg, 5))[2] == 'DISARMED', '%s: the tick is there at once' % L); check(await text(pg) == TXT + SEC, '%s: the file as it was' % L)
        await flip(pg, 'arm', w=400); check((await marks(pg))[0] % 4 == 1 and (await chip(pg, 5))[2] == 'ARMED', '%s: armed, confirmed' % L); await said(pg, 0); await pg.click('[data-tele="5"]'); await pg.wait_for_timeout(1000); check((await marks(pg))[0] % 4 == 2 and '@telfail' in await said(pg, 0), '%s: refused, announced' % L)
        if model_: check((await marks(pg))[0] // 4 == 0 or await chip(pg, 20), 'a channel without a cell is in the list of the simulated drone')
        await pg.click('[data-tele="5"]'); await pg.wait_for_timeout(300); await ev(pg, "() => { __etxTest.S.view = 'text'; __etxTest.refresh('all'); }"); await pg.fill('#textview textarea', TXT + SEC.replace('ARMED\n', 'ARME\n', 1)); await pg.click('#textview .btn.pri'); await pg.wait_for_timeout(300)
        check(await ev(pg, "__etxTest.S.issues.some(i => i.sev === 'error' && i.where.tele === 5)"), '%s: a wrong check typed in the text is refused' % L); await pg.click('#bCheck'); await pg.wait_for_timeout(200); await pg.click('#drawerBody .iss.error'); await pg.wait_for_timeout(300); check(await ev(pg, "!!document.querySelector('.teform[data-tech=\"5\"]')") and 'non compris' in await pg.inner_text('.teform[data-tech="5"]'), '%s: the point leads to the channel' % L); await ctx.close()

async def simple(b, url, errs):
    ctx, pg = await page(b, errs); await start(pg, url); await pg.keyboard.press('e'); T0 = await text(pg)
    async def labels(view, sel=None):
        await ev(pg, "([v, s]) => { const S = __etxTest.S; S.view = v; S.sel = s; S.page = 0; __etxTest.refresh('all'); }", [view, sel]); await pg.wait_for_timeout(200)
        return await ev(pg, "() => { const vis = (e) => e.offsetParent && !e.closest('details:not([open]) > :not(summary)'); return [[...document.querySelectorAll('#insp .lab label, #insp .togrow span')].filter(e => vis(e) && e.textContent.trim()).map(e => e.textContent), [...document.querySelectorAll('#insp .advopt > summary')].filter(e => e.innerText.trim()).map(e => e.innerText.replace(/\\s+/g, ' ').trim()), [...document.querySelectorAll('#insp .lab label, #insp .togrow span')].map(e => e.textContent).filter(Boolean).sort().join('|')]; }")
    V = [('general', None), ('page', None), ('page', {'kind':'btn', 'n':1}), ('page', {'kind':'btn', 'n':4}), ('footer', None), ('footer', {'kind':'btn', 'n':1}), ('status', {'kind':'st', 'n':1})]
    full = [await labels(*v) for v in V]; check(all(not f[1] for f in full), 'full display: nothing folded')
    await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(200); await pg.evaluate(paths.UNFOLD); await pg.click('#modal #advPick .seg button:nth-child(1)'); await pg.wait_for_timeout(200); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
    simp = [await labels(*v) for v in V]
    for v, f, s in zip(V, full, simp):
        n = v[0] + (' ' + str(v[1]['n']) if v[1] else ''); check(f[2] == s[2], '%s: the same settings, none lost' % n); check(len(s[0]) < len(f[0]) or v[0] == 'footer' and not v[1], '%s: %d settings in sight instead of %d' % (n, len(s[0]), len(f[0]))); check(len(s[1]) >= 1 and all(x.startswith('Options avancées') for x in s[1]), '%s: the others under one line %r' % (n, s[1]))
    check(any('Texte quand il est éteint' in x and 'Sans annonce' in x for x in simp[5][1]) and any('aucune utilisée' in x for x in simp[1][1]), 'what is used is named, or it is said that nothing is')
    check(await text(pg) == T0 and not await ev(pg, "__etxTest.S.dirty"), 'the file has not changed')
    # opened, it stays open while editing
    await labels('page', {'kind':'btn', 'n':1}); await pg.click('#insp .advopt > summary'); await pg.wait_for_timeout(100); await pg.fill('#inPopup', 'BONJOUR'); await pg.wait_for_timeout(300); check(await ev(pg, "document.querySelector('#insp .advopt').open") and 'POPUP=BONJOUR' in await text(pg), 'opened: a setting is changed as usual'); await labels('page', {'kind':'btn', 'n':2}); await labels('page', {'kind':'btn', 'n':1}); check('Fenêtre' in (await pg.inner_text('#insp .advopt > summary')) or 'utilisées' in await pg.inner_text('#insp .advopt > summary'), 'and it is named afterwards')
    # a point to check inside a folded part opens it
    await ev(pg, "() => { __etxTest.change(c => { c.general.kv.LOCK_TEXT.v = ''; }); }"); await labels('general'); await pg.click('#bCheck'); await pg.wait_for_timeout(200); await pg.click('#drawerBody .iss.error'); await pg.wait_for_timeout(250); check(await ev(pg, "() => { const d = document.querySelector('[data-adv=glock]'); return !d || d.open; }"), 'a point to check in a folded part: opened when asked for')
    await pg.keyboard.press('Escape'); await ev(pg, "() => document.querySelector('#drawer').classList.remove('open')"); await pg.click('#bUndo'); await pg.wait_for_timeout(150)
    # the Model page: the common parts, the others behind one button
    await model(pg); tabs = lambda: ev(pg, "() => [...document.querySelectorAll('.mvtab[data-sec]')].map(e => e.dataset.sec).join()"); check(await tabs() == 'test,ground,wire,link,sw,scr,more,radio,check', 'Model page: 9 parts'); check('8' in await pg.inner_text('#mvMore'), 'the others are counted')
    await pg.click('#mvMore'); await pg.wait_for_timeout(150); check(len((await tabs()).split(',')) == 17, 'one click: all 17'); await pg.click('.mvtab[data-sec=ls]'); await pg.click('#mvMore'); await pg.wait_for_timeout(150); check(await tabs() == 'test,ground,wire,link,sw,ls,scr,more,radio,check', 'folded again: the part shown stays')
    await pg.click('#bWrite'); await pg.click('[data-edit="16"]'); await pg.fill('#mvB', '-90'); await pg.press('#mvB', 'Tab'); await pg.click('#mvFormOk'); await pg.wait_for_timeout(150); await pg.click('.mvtab[data-sec=test]'); await pg.wait_for_timeout(150); check(',ls,' in await tabs(), 'a part with a change waiting stays in sight')
    await pg.reload(); await pg.wait_for_timeout(600); check(await ev(pg, "JSON.parse(localStorage.getItem('etxm.prefs')).simple === true"), 'remembered on this device'); await ctx.close()
    # welcome page, and phone in English
    ctx, pg = await page(b, errs, 'en', viewport={'width':390, 'height':800}, is_mobile=True, has_touch=True); await pg.goto(url); await pg.wait_for_selector('#wPlace'); check(not await pg.locator('#welcome #advPick').count(), 'start page: nothing to set there'); await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(300); await ev(pg, "document.querySelectorAll('#modal details').forEach(d => d.open = true)"); check('Simplified' in await pg.inner_text('#modal #advPick') and await ev(pg, "document.querySelector('#advPick .on').textContent") == 'Full', 'settings: Full at first, the choice is offered'); await pg.tap('#advPick .seg button:nth-child(1)'); await pg.wait_for_timeout(200); check(await ev(pg, "document.querySelector('#advPick .on').textContent") == 'Simplified', 'chosen there'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200)
    await place_with(pg, 'SD', card()); await pg.wait_for_timeout(300); await ev(pg, "() => { const S = __etxTest.S; S.mode = 'edit'; S.view = 'page'; S.sel = {kind:'btn', n:1}; __etxTest.refresh('all'); }"); await pg.wait_for_timeout(200); check('Advanced options' in await pg.inner_text('#insp') and await ev(pg, "document.documentElement.scrollWidth <= innerWidth"), 'phone: folded too, nothing wider than the screen'); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; todo = sys.argv[1:] or ['remarks', 'telemetry', 'opened', 'simple']
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n in todo: await globals()[n](b, url, errs)
        check(not errs, 'no page error: %r' % errs[:3]); await b.close()
    srv.shutdown(); print('0.15.0 OK')
if __name__ == '__main__': asyncio.run(main())
