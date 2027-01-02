# 0.25.0: the editor puts the screen of the buttons on the radio, and the two indicators of its top bar.
#  install: no screen has the widget: one is added at the first Save, both indicators ticked; what is written is what the window says; nothing more the next time;
#  room:    not enough room in the bar: said before anything is written, with what is needed and what is free; an indicator unticked, and it goes;
#  drop:    not enough room: an item of the bar is taken away or put back in the window, and it is said;
#  stop:    what would keep EdgeTX Switcher from working on the radio: put right by itself, or the copy waits and says what to change;
#  after:   the end of the copy says which model to choose on the radio and which screen has the buttons;
#  place:   the pilot has screens: the number of the new one is his choice; his own follow, and the functions that show them;
#  later:   the screen is there, not the indicators: proposed, not ticked; the touch mode has none; the Model page shows the screen to come;
#  look:    phone, tablet, computer, large screen: the block fits, first in the window.
import os, sys, zipfile; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui51.py'), encoding='utf-8').read().split('\nasync def f_steps')[0], 'ui51.py', 'exec'))
def cut(t, ks):
    s, o = False, []
    for l in t.replace('\r\n', '\n').split('\n'):
        if l and not l.startswith(' '): s = l.split(':')[0] in ks
        if not s: o.append(l)
    return '\n'.join(o)
BARE = cut(his()['MODELS/model1.yml'], ['screenData', 'topbarData', 'topbarWidgetWidth', 'view'])
SCREEN = 'screenData: \n   0:\n      LayoutId: Layout2P1\n      layoutData: \n         zones: \n            0:\n               widgetName: "Outputs"\n               widgetData: \n'
def bar(*zs):
    z, w = 'topbarData: \n   zones: \n', 'topbarWidgetWidth: \n'
    for k, (n, wd) in enumerate(zs): z += '      %d:\n         widgetName: "%s"\n         widgetData: \n' % (k, n) if n else ''; w += '   %d:\n      val: %d\n' % (k, wd)
    return z + w + 'view: 0\n'
def model(*zs): i = BARE.index('modelRegistrationID'); return BARE[:i] + SCREEN + bar(*zs) + BARE[i:]
FREE = model(('', 1), ('', 1), ('', 1), ('', 1), ('Radio Info', 1), ('Date Time', 1)); TIGHT = model(('Radio Info', 1), ('Value', 2), ('', 1), ('Text', 1), ('Date Time', 1)); FULL = model(('Radio Info', 1), ('Value', 2), ('Timer', 1), ('Text', 1), ('Date Time', 1))
names = lambda y: re.findall(r'widgetName: "?([^"\n\r]+)"?', y[y.index('topbarData'):y.index('topbarWidgetWidth')])
put = lambda pg: ev(pg, "() => [...document.querySelectorAll('#wsBar .barrow span')].map(e => [e.className, e.textContent, Math.round(e.getBoundingClientRect().width)])")
async def opened(b, errs, url, yml, o, kind='#xSave', **more):
    ctx, pg = await page(b, errs, 'fr', **o); await start(pg, url); await place_with(pg, 'P', dict(his(), **dict({'MODELS/model1.yml':yml}, **more))); await pg.click('#bSave'); await settle(pg, 300); await pg.click(kind); await settle(pg, 1500); return ctx, pg
Y1 = '/MODELS/model1.yml'

async def f_install(b, url, errs):
    for tag, o in (('1366', PC), ('393', TEL)):
        ctx, pg = await opened(b, errs, url, FREE, o); before = await leaves(pg, '__p'); m = await modal(pg)
        check(await pg.is_checked('#bar_page') and await pg.is_checked('#bar_audio') and await can(pg) and 'Écran 2 ajouté' in m and 'Vos autres écrans ne changent pas' in m and 's’ouvrira' not in m and 'indicateur de page, indicateur AUDIO ON / OFF' in m and 'nécessaire : 2' in m.replace('\u00a0', ' ') and '4 sur 6' in m, tag + ': both ticked, the screen, the room: said %r' % m[:300])
        check([x[1] for x in await put(pg)] == ['', '', 'AUDIO ON', '1/2', 'Radio Info', 'Date Time'] and [x[0] for x in await put(pg)] == ['free', 'free', 'put', 'put', '', ''], tag + ': the bar as it will be %r' % await put(pg))
        # each answer changes at once what will be written, and what is said
        await pg.click('#bar_audio'); await settle(pg, 150); m = await modal(pg); check([x[1] for x in await put(pg)] == ['', '', '', '1/2', 'Radio Info', 'Date Time'] and 'indicateur AUDIO ON / OFF' not in m and 'indicateur de page' in m and await pg.is_checked('#bar_page'), tag + ': one unticked')
        await pg.click('#bar_page'); await settle(pg, 150); check('Barre du haut : ' not in (await modal(pg)).replace('\u00a0', ' ') and 'put' not in [x[0] for x in await put(pg)] and await can(pg), tag + ': none: the screen alone')
        await pg.click('#bar_page'); await pg.click('#bar_audio'); await settle(pg, 150); check(await ev(pg, '__writes.length') == 0, tag + ': nothing written yet'); await go(pg, 2500); a = await leaves(pg, '__p'); y = a[Y1]
        check(names(y) == ['SwAudio', 'SwPgNum', 'Radio Info', 'Date Time'] and y.count('LayoutId') == 2 and re.search(r'1:\r?\n +LayoutId: Layout1x1\r?\n[^!]*?widgetName: "SwPage"', y) and re.search(r'(?m)^view: 0', y) and '/WIDGETS/SwAudio/main.lua' in a and '/WIDGETS/SwPgNum/main.lua' in a, tag + ': written %r' % names(y))
        rest = lambda t: cut(t, ['screenData', 'topbarData', 'topbarWidgetWidth', 'view', 'checksum']); check(rest(y) == rest(before[Y1]), tag + ': the rest of the model is the same')
        if await up(pg): await esc(pg)
        await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xSave'); await settle(pg, 1500); check(await pg.locator('#wsAllSame').count() == 1 and not await pg.locator('#wsBar').count(), tag + ': the next time: nothing to do, nothing asked'); await ctx.close()

async def f_room(b, url, errs):
    for tag, o in (('1366', PC), ('393', TEL)):
        ctx, pg = await opened(b, errs, url, TIGHT, o); m = (await modal(pg)).replace('\u00a0', ' ')
        check(not await can(pg) and await pg.locator('#barFull').count() == 1 and 'il en faut 2, il y en a 1 de libre sur 6' in m and 'Touchez dans la barre' in m, tag + ': one place for two: it cannot be written, it is said why %r' % m[:260]); await pg.keyboard.press('Enter'); await settle(pg, 300); check(await up(pg) and await ev(pg, '__writes.length') == 0, tag + ': the Enter key neither')
        await pg.click('#bar_audio'); await settle(pg, 150); check(await can(pg) and not await pg.locator('#barFull').count(), tag + ': one of them: it goes'); await go(pg, 2500); y = (await leaves(pg, '__p'))[Y1]; check(names(y) == ['Radio Info', 'Value', 'SwPgNum', 'Text', 'Date Time'], tag + ': %r' % names(y)); await ctx.close()
    ctx, pg = await opened(b, errs, url, FULL, PC); m = (await modal(pg)).replace('\u00a0', ' '); check('il en faut 2, il y en a 0 de libre sur 6' in m and not await can(pg), 'full: %r' % m[:200]); await pg.click('#bar_audio'); await settle(pg, 120); check('il en faut 1' in (await modal(pg)) and not await can(pg), 'still too many'); await pg.click('#bar_page'); await settle(pg, 120); check(await can(pg), 'none: it goes')
    await go(pg, 2500); y = (await leaves(pg, '__p'))[Y1]; check(names(y) == ['Radio Info', 'Value', 'Timer', 'Text', 'Date Time'] and 'SwPage' in y, 'the bar of the pilot is untouched'); await ctx.close()
    # the complete backup asks nothing: what has room, and the page first
    ctx, pg = await opened(b, errs, url, TIGHT, PC, '#xArch'); check(not await pg.locator('#wsBar').count(), 'backup: nothing asked')
    async with pg.expect_download() as dl: await pg.click('#modal footer .pri')
    p = await (await dl.value).path(); import tarfile; t = tarfile.open(p); y = t.extractfile([n for n in t.getnames() if n.endswith('model1.yml')][0]).read().decode(); check(names(y) == ['Radio Info', 'Value', 'SwPgNum', 'Text', 'Date Time'], 'backup: %r' % names(y)); await ctx.close()

MINE = BARE[:BARE.index('modelRegistrationID')] + 'screenData: \n' + ''.join('   %d:\n      LayoutId: Layout2P1\n      layoutData: \n         zones: \n            0:\n               widgetName: "%s"\n               widgetData: \n' % (k, w) for k, w in enumerate(('Outputs', 'Text', 'Value'))) + bar(('', 1), ('', 1), ('', 1), ('', 1), ('Radio Info', 1), ('Date Time', 1)).replace('view: 0', 'view: 1') + BARE[BARE.index('modelRegistrationID'):]
MINE = re.sub(r'(?m)^customFn: ?\n', 'customFn: \n   40:\n      swtch: "SA0"\n      func: SET_SCREEN\n      def: "2,1,1"\n', MINE, count=1)
scr = lambda y: re.findall(r'widgetName: "?([^"\n\r]+)"?', y[y.index('screenData'):y.index('topbarData')])
async def f_drop(b, url, errs):
    # not enough room: an item of the pilot can be taken away, and put back; it is said before anything is written
    for tag, o in (('1366', PC), ('393', TEL)):
        ctx, pg = await opened(b, errs, url, TIGHT, o); takes = lambda: ev(pg, "[...document.querySelectorAll('#wsBar [data-drop]')].map(e => e.dataset.drop + ' ' + e.firstChild.textContent)")
        check(await takes() == ['0 Radio Info', '1 Value', '3 Text', '4 Date Time'] and not await can(pg), tag + ': each item of the pilot can be taken away %r' % await takes()); check(await ev(pg, "[...document.querySelectorAll('#wsBar [data-drop]')].every(e => { const r = e.getBoundingClientRect(); return r.height >= 40 && e.scrollWidth <= e.clientWidth + 1; })"), tag + ': room for a finger, nothing cut')
        await pg.click('[data-drop="1"]'); await settle(pg, 150); m = (await modal(pg)).replace('\u00a0', ' '); check([x[1] for x in await put(pg) if x[0] != '' or x[1]] and await can(pg) and 'Retiré de la barre du haut : Value.' in m and await pg.locator('#barGone [data-back]').all_inner_texts() == ['Value ↩'] and await ev(pg, '__writes.length') == 0, tag + ': Value away: it goes, and it is said %r' % m[:300])
        await pg.click('#barGone [data-back]'); await settle(pg, 150); check(not await can(pg) and not await pg.locator('#barGone').count() and len(await takes()) == 4, tag + ': put back: as before')
        await pg.click('[data-drop="3"]'); await settle(pg, 150); check(await can(pg), tag + ': Text away'); await pg.click('#bar_audio'); await settle(pg, 150); check(await can(pg) and not await pg.locator('#barGone').count() and 'Retiré' not in await modal(pg) and not await takes(), tag + ': one indicator is enough: Text comes back by itself')
        await pg.click('#bar_audio'); await settle(pg, 150); check(not await can(pg), tag + ': both again: asked again'); await pg.click('[data-drop="3"]'); await settle(pg, 150); await go(pg, 2500); y = (await leaves(pg, '__p'))[Y1]; check(names(y) == ['Radio Info', 'Value', 'SwAudio', 'SwPgNum', 'Date Time'], tag + ': written %r' % names(y)); await ctx.close()
    ctx, pg = await opened(b, errs, url, FREE, PC); check(not await pg.locator('#wsBar [data-drop]').count(), 'room enough: nothing to take away'); await ctx.close()

SCR10 = lambda: BARE[:BARE.index('modelRegistrationID')] + 'screenData: \n' + ''.join('   %d:\n      LayoutId: Layout2P1\n' % k for k in range(10)) + 'view: 0\n' + BARE[BARE.index('modelRegistrationID'):]
async def f_stop(b, url, errs):
    # the copy to the radio waits for what would stop EdgeTX Switcher there; the project can always be saved
    async def export(yml, radio, **more):
        ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await place_with(pg, 'P', dict(his(), **dict({'MODELS/model1.yml':yml}, **more))); await ev(pg, "r => { window.__radio = __tree('E:\\\\', r); window.__pick = __radio; }", radio)
        await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xCopy'); await settle(pg, 1200)
        if await pg.locator('#wsPickDir').count(): await pg.click('#wsPickDir')
        for _ in range(60):
            await settle(pg, 250)
            if await pg.locator('#wsGo').count(): break
        return ctx, pg, (await modal(pg)).replace('\u00a0', ' ')
    R = RADIOF(); ry = R['RADIO/radio.yml']; m1 = his()['MODELS/model1.yml']
    ctx, pg, m = await export(SCR10(), R); check(await pg.locator('#wsFix').count() == 1 and 'À corriger avant l’installation' in m and '10 écrans' in m and not await can(pg), 'ten screens: the copy waits %r' % m[:300]); check(not await pg.locator('#wsBar').count(), 'nothing to choose there'); await pg.keyboard.press('Enter'); await settle(pg, 300); check(await ev(pg, '__writes.length') == 0, 'nothing written'); await esc(pg); await settle(pg, 300)
    await ev(pg, "__etxTest.change(c => { c.pages[0].btn[1].txt = 'NEUF'; })"); await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xSave'); await settle(pg, 1500); m = await modal(pg); check('À corriger avant d’installer sur la radio' in m and '10 écrans' in m and await can(pg), 'the project: said, and saved %r' % m[:300]); await go(pg, 2000); check('NEUF' in (await leaves(pg, '__p'))['/SCRIPTS/SWPAGE/TinyWhoop.txt'], 'the work is not lost'); await ctx.close()
    ctx, pg, m = await export(m1, dict(R, **{'RADIO/radio.yml':re.sub(r'semver: 2\.12\.\d+', 'semver: 2.11.3', ry)})); check('Cette radio est en EdgeTX 2.11.3' in m and not await can(pg) and not await pg.locator('#wsOldEtx').count(), 'an older radio: the copy waits %r' % m[:300]); await ctx.close()
    # the EdgeTX named is the one of the firmware (radio.yml), not the age of the files of the card (issue 3)
    OLD = {k:v for k, v in R.items() if 'sdcard.version' not in k}; ver = (re.search(r'semver: (2\.12\.\d+)', ry) or [0, ''])[1]; ctx, pg, m = await export(m1, dict(OLD, **{'edgetx.sdcard.version':'v2.11.3\n'})); check('EdgeTX %s sur cette destination' % ver in m and '2.11' not in m and await can(pg), 'old files on the card, a new firmware: %r' % m[:300]); await ctx.close()
    ctx, pg, m = await export(m1, dict(OLD, **{'edgetx.sdcard.version':'v2.11.3\n', 'RADIO/radio.yml':re.sub(r'semver: .*\n', '', ry)})); check('EdgeTX 2.11.3 sur cette destination' in m, 'nothing but the files of the card: their version %r' % m[:300]); await ctx.close()
    ctx, pg, m = await export(m1, dict(R, **{'RADIO/radio.yml':re.sub(r'board: tx15', 'board: t15', ry)})); check(not await pg.locator('#wsFix').count(), 'a radio of the same kind: nothing to say %r' % m[:300]); await ctx.close()
    ctx, pg, m = await export(m1, dict(R, **{'RADIO/radio.yml':re.sub(r'board: tx15', 'board: boxer', ry)})); check('EdgeTX Switcher ne connaît pas cette radio (boxer).' in m and not await can(pg), 'a radio it does not know: the copy waits %r' % m[:300]); await ctx.close()
    ctx, pg, m = await export(m1, dict(R, **{'RADIO/radio.yml':re.sub(r'(?m)^modelSFDisabled: 0', 'modelSFDisabled: 1', ry)})); check('Fonctions spéciales du modèle : activées' in m and not await pg.locator('#wsFix').count(), 'special functions off on that radio: put right %r' % m[:400])
    if await pg.locator('#wsRadKeep').count(): await pg.click('#wsRadKeep')
    await go(pg, 2500); y = (await leaves(pg, '__radio')); check(re.search(r'(?m)^modelSFDisabled: ON', y[Y1]) and re.search(r'(?m)^modelSFDisabled: 1', y['/RADIO/radio.yml']), 'for this model only'); await ctx.close()
    ctx, pg, m = await export(m1, R); check(not await pg.locator('#wsFix').count(), 'everything right: nothing said %r' % m[:200]); await ctx.close()
    ctx, pg = await opened(b, errs, url, m1.replace('"swpage,1,On"', '"swpage,0,On"').replace('swpage,1,On', 'swpage,0,On'), PC); m = (await modal(pg)).replace('\u00a0', ' '); check('qui lance EdgeTX Switcher : remise en marche' in m and await can(pg), 'its line was switched off: put right, and said %r' % m[:400]); await go(pg, 2500); check('swpage,1,On' in (await leaves(pg, '__p'))[Y1], 'written'); await ctx.close()

async def f_after(b, url, errs):
    # the end of the copy to a radio says which model to choose there and which screen has the buttons
    m1 = his()['MODELS/model1.yml']; R = RADIOF(); ry = R['RADIO/radio.yml']; cur = lambda f: re.sub(r'(?m)^currModelFilename:.*$', 'currModelFilename: "%s"' % f, ry)
    for tag, yml, radio, want, no in (('second', MINE, cur('model1.yml'), ['Vos boutons sont sur l’écran 4 de la radio : glissez jusqu’à lui'], 'choisissez le modèle'), ('other model', MINE, cur('model7.yml'), ['Sur la radio, choisissez le modèle « TinyWhoop ».', 'l’écran 4'], 'premier écran'), ('alone', m1, cur('model1.yml'), ['Vos boutons sont sur le premier écran de la radio.'], 'glissez')):
        ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await place_with(pg, 'P', dict(his(), **{'MODELS/model1.yml':yml})); await ev(pg, "r => { window.__radio = __tree('E:\\\\', r); window.__pick = __radio; }", dict(R, **{'RADIO/radio.yml':radio, 'MODELS/model1.yml':yml}))
        await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xCopy'); await settle(pg, 1200)
        for _ in range(60):
            await settle(pg, 250)
            if await pg.locator('#wsList').count(): break
        if await pg.locator('#wsRadKeep').count(): await pg.click('#wsRadKeep')
        await pg.click('#modal footer .pri'); await pg.wait_for_function('window.__busy.length > 0', timeout=30000); m = str(await ev(pg, 'window.__busy.join("\\n")')).replace('\u00a0', ' '); check(all(w in m for w in want) and no not in m, tag + ': said at the end of the copy %r' % m); await ctx.close()

async def f_place(b, url, errs):
    for tag, o in (('1366', PC), ('393', TEL)):
        ctx, pg = await opened(b, errs, url, MINE, o); row = lambda: ev(pg, "[...document.querySelectorAll('#wsBar .scrrow button')].map(e => e.innerText.replace(/\\s+/g, ' ').trim())"); on = lambda: ev(pg, "[...document.querySelectorAll('#wsBar .scrrow button')].map(e => e.firstChild.textContent + (e.classList.contains('put') && e.getAttribute('aria-pressed') === 'true' ? '*' : ''))")
        check(await row() == ['1 Outputs', '2 Text', '3 Value', '4 Boutons'] and await on() == ['1', '2', '3', '4*'] and 'Écran 4 ajouté' in await modal(pg), tag + ': after those of the pilot %r' % await row())
        await pg.click('#scrAt2'); await settle(pg, 150); m = await modal(pg); check(await row() == ['1 Outputs', '2 Boutons', '3 Text', '4 Value'] and await on() == ['1', '2*', '3', '4'] and 'Écran 2 ajouté' in m and 'avancent d’un numéro' in m and 'SF41' in m and 'l’écran 3 au lieu de 2' in m and 's’ouvrira' not in m and await ev(pg, 'document.activeElement.id') == 'scrAt2', tag + ': second: the others follow, it is said %r' % m[:400])
        await pg.click('#bar_audio'); await settle(pg, 150); check(await on() == ['1', '2*', '3', '4'] and not await pg.is_checked('#bar_audio'), tag + ': the place stays when an indicator is unticked'); await pg.click('#scrAt1'); await settle(pg, 150); check('s’ouvrira dessus' in await modal(pg) and not await pg.is_checked('#bar_audio') and await pg.is_checked('#bar_page'), tag + ': first: the radio opens on it; the indicators stay')
        await pg.click('#scrAt3'); await settle(pg, 150); await go(pg, 2500); y = (await leaves(pg, '__p'))[Y1]; check(scr(y) == ['Outputs', 'Text', 'SwPage', 'Value'] and re.search(r'(?m)^view: 0', y) and 'def: "2,1,1"' in y and names(y) == ['SwPgNum', 'Radio Info', 'Date Time'], tag + ': written %r %r' % (scr(y), names(y))); await ctx.close()
    ctx, pg = await opened(b, errs, url, BARE, PC); check(await pg.locator('.scrrow').count() == 0 and await pg.locator('#wsBar').count() == 1 and 'Écran 1 ajouté pour les boutons, déjà réglé. La radio s’ouvrira dessus.' in await modal(pg), 'no other screen: no place to choose'); await ctx.close()

async def f_later(b, url, errs):
    # refused at first: proposed again, never ticked by itself
    ctx, pg = await opened(b, errs, url, FREE, PC); await pg.click('#bar_audio'); await pg.click('#bar_page'); await go(pg, 2500)
    if await up(pg): await esc(pg)
    await ev(pg, "__etxTest.change(c => { c.pages[0].btn[1].txt = 'NEUF'; })"); await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xSave'); await settle(pg, 1500); check(not await pg.is_checked('#bar_page') and not await pg.is_checked('#bar_audio') and await can(pg) and 'ajouté' not in await modal(pg), 'the screen is there: the indicators wait, not ticked')
    await pg.click('#bar_audio'); await go(pg, 2500); check(names((await leaves(pg, '__p'))[Y1]) == ['SwAudio', 'Radio Info', 'Date Time'], 'ticked now'); await ctx.close()
    # his own model: a widget of his says it already; nothing asked
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await place_with(pg, 'P', his()); await ev(pg, "__etxTest.change(c => { c.pages[0].btn[1].txt = 'NEUF'; })"); await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xSave'); await settle(pg, 1500); check(not await pg.locator('#wsBar').count() and 'ajouté' not in await modal(pg) and await can(pg), 'everything there: nothing asked'); await ctx.close()
    # touch mode: the widget draws its own bar
    ctx, pg = await opened(b, errs, url, FREE, PC, **{'SCRIPTS/SWPAGE/TinyWhoop.txt':his()['SCRIPTS/SWPAGE/TinyWhoop.txt'].replace('[GENERAL]', '[GENERAL]\nTOUCH = ON', 1)}); check(await pg.locator('#wsBar .scrrow button').count() == 2 and not await pg.locator('#wsBar .barrow, #bar_page, #bar_audio').count() and 'Écran 2 ajouté' in await modal(pg), 'touch mode: its place, no indicator'); await go(pg, 2500); y = (await leaves(pg, '__p'))[Y1]; check('LayoutId: Layout1x1AM' in y and names(y) == ['Radio Info', 'Date Time'], 'App mode'); await ctx.close()
    # the Model page: the screen to come, with nothing to set on it before it is in the file
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await place_with(pg, 'P', dict(his(), **{'MODELS/model1.yml':FREE}))
    await pg.click('#bModel'); await settle(pg, 900); await ev(pg, "__etxTest.MV.setEdit(true)"); await settle(pg, 300); await pg.click('[data-sec=scr]'); await settle(pg, 500); t = await pg.inner_text('#mvBody'); check('Écran 2 ajouté' in t and 'indicateur de page' in t and 'Full screen' in t, 'the Model page says it %r' % t[:300])
    check(await ev(pg, "[...document.querySelectorAll('[data-scro^=\"1:\"]')].every(e => e.disabled) && document.querySelectorAll('[data-scro^=\"1:\"]').length === 5"), 'nothing to set on it yet'); await ctx.close()

async def f_look(b, url, errs):
    for w, h, m in ((360, 740, 1), (393, 850, 1), (820, 1180, 1), (1366, 768, 0), (2560, 1300, 0)):
        for lang in ('fr', 'en'):
            for yml in (FREE, FULL, MINE):
                ctx, pg = await page(b, errs, lang, **(dict({k: v for k, v in PHONE.items() if k != 'viewport'}, viewport={'width':w, 'height':h}) if m else dict(viewport={'width':w, 'height':h}))); await start(pg, url); await place_with(pg, 'P', dict(his(), **{'MODELS/model1.yml':yml})); await pg.click('#bSave'); await settle(pg, 300); await pg.click('#xSave'); await settle(pg, 1400)
                r = await ev(pg, "() => { const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, b = document.querySelector('#wsBar'), d = document.querySelector('#modal .dlg'); return {b:R(b), d:R(d), l:R(document.querySelector('#wsList')), cut:[...b.querySelectorAll('.barrow span, .scrrow b, .scrrow small, label, p, legend')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2).map(e => e.textContent), lab:[...b.querySelectorAll('label')].map(e => e.getBoundingClientRect().height), side:d.scrollWidth - d.clientWidth}; }")
                who = '%d %s %s' % (w, lang, 'free' if yml is FREE else 'full' if yml is FULL else 'mine'); check(r['b'][0] >= r['d'][0] and r['b'][2] <= r['d'][2] and r['b'][3] <= r['l'][1] + 1 and r['b'][3] <= h and r['side'] <= 0 and not r['cut'], who + ': in the window, first, seen at once, nothing cut %r' % r); check(not m or min(r['lab']) >= 34, who + ': room for a finger %r' % r['lab']); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('install', f_install), ('room', f_room), ('drop', f_drop), ('stop', f_stop), ('after', f_after), ('place', f_place), ('later', f_later), ('look', f_look)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui54')
if __name__ == '__main__': asyncio.run(main())
