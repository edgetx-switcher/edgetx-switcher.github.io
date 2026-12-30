# 0.23.0: the start page, the copy from the radio, the demo and "what am I working on".
#  first:   nobody has opened anything yet: one question, two answers, a few words, on every screen and in every language; the bar holds nothing that leads elsewhere;
#  resume:  coming back: one button, on top, takes everything up again (folder allowed again, last model, changes not saved); refused or not found: said, with a way out;
#  draft:   changes not saved are never lost without being asked, whatever is opened; leaving from the start page keeps them;
#  copy:    the files of the radio copied step by step, read again; never over another copy; stopped or failed: nothing half-done stays;
#  demo:    nothing written on this device nor in the folder, nothing of the user in sight; left: everything as before;
#  where:   the model, its folder and "not saved" always in sight, on both pages, on every screen.
import os, sys, tempfile; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pathlib import Path
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui46.py'), encoding='utf-8').read().split('\nasync def f_phone')[0], 'ui46.py', 'exec'))
LANGS = ('fr', 'en', 'es', 'de', 'it', 'pt', 'nl', 'pl', 'id', 'ru', 'ja', 'ko', 'zh', 'ar')
# the folder remembered from last time (IndexedDB cannot keep the fake one): allowed or not, there or not
KEPT = r'''(() => { const og = IDBObjectStore.prototype.get; window.__asks = 0; window.__say = 'granted'; window.__ok = %s;
  IDBObjectStore.prototype.get = function (k){ const r = og.call(this, k); if (k === 'dir'){ const sd = window.__sd(); Object.defineProperty(r, 'result', {get:() => sd}); } return r; };
  const f = %s; window.__sd = () => { if (window.__root) return window.__root; const r = __tree('SD', f), en = r.entries; r.queryPermission = async () => window.__ok ? 'granted' : 'prompt';
    r.requestPermission = async () => { window.__asks++; if (window.__say === 'granted') window.__ok = true; return window.__say; };
    r.entries = async function *(){ if (window.__gone) throw new DOMException('gone', 'NotFoundError'); yield* en.call(r); }; return (window.__root = r); }; })()'''
LAST = """try { if (!localStorage.getItem('etxm.last')) localStorage.setItem('etxm.last', JSON.stringify({file:'TinyWhoop.txt', path:'/SCRIPTS/SWPAGE/TinyWhoop.txt', ts:Date.now() - 3600000, closed:%s})); if (!localStorage.getItem('etxm.prefs')) localStorage.setItem('etxm.prefs', JSON.stringify({structName:'SD', ts:1})); } catch (e) {}"""
DRAFT = """try { if (!sessionStorage.getItem('d')){ sessionStorage.setItem('d', 1); localStorage.setItem('etxm.draft', JSON.stringify({file:'TinyWhoop.txt', text:%s, ts:Date.now()})); } } catch (e) {}"""
WORDS = "() => document.querySelector('#welcome').innerText.split(/\\s+/).filter(Boolean).length"
BAR = "() => [...document.querySelectorAll('.top button, .top select, .top input')].filter(e => e.checkVisibility() && e.getBoundingClientRect().width).map(e => e.id)"
CARDS = "() => [...document.querySelectorAll('#welcome button')].filter(e => e.checkVisibility()).map(e => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; })"
TXT = open(TINY, encoding='utf-8').read()
async def kept(b, errs, lang='fr', ok=False, closed=False, draft=None, files=None, **o):
    ctx, pg = await page(b, errs, lang, **o); await ctx.add_init_script(KEPT % (json.dumps(ok), json.dumps(files or his()))); await ctx.add_init_script(LAST % json.dumps(closed))
    if draft: await ctx.add_init_script(DRAFT % json.dumps(draft))
    return ctx, pg
async def pick(pg, js): await ev(pg, "s => { window.__pick = eval(s); }", js)
modal = lambda pg: pg.inner_text('#modal')

async def f_first(b, url, errs):
    for w, h, o in ((1440, 900, {}), (1920, 950, {}), (2560, 1300, {}), (800, 900, {}), (393, 850, PHONE), (360, 640, PHONE), (850, 393, PHONE)):
        for big in (False, True):
            tag = '%dx%d%s' % (w, h, ' large' if big else ''); ctx, pg = await page(b, errs, 'fr', viewport={'width':w, 'height':h}, **o); await start(pg, url)
            if big: await ev(pg, BIG); await settle(pg, 200)
            check(await pg.locator('#welcome h1').count() == 1 and 'Où sont les fichiers de votre radio' in await pg.inner_text('#welcome h1') and not await pg.locator('#wResume').count(), tag + ': one question, nothing to take up again')
            c = await ev(pg, CARDS); check([x[0] for x in c] == ['wUsb', 'wPlace', 'wDemo', 'wMore'], tag + ': two answers and two small ways %r' % c); n = await ev(pg, WORDS); check(n <= 60, tag + ': %d words' % n)
            if h >= 640 and not big: check(max(x[4] for x in c) <= h, tag + ': all in sight without scrolling')
            check(all(x[1] >= 0 and x[3] <= w for x in c) and await ev(pg, "document.documentElement.scrollWidth <= innerWidth") and not await ev(pg, M), tag + ': nothing out of its place'); check(all(x[4] - x[2] >= 40 for x in c), tag + ': easy to touch')
            check(await ev(pg, BAR) == (['bTool'] if o else ['bQuit', 'bTool']) and await pg.locator('#brandName').is_visible(), tag + ': the bar: the name of the tool and the settings only %r' % await ev(pg, BAR)); check(await pg.locator('#ctx').is_hidden(), tag + ': no work, no line about it'); await ctx.close()
    for lang in LANGS:
        ctx, pg = await page(b, errs, lang, viewport={'width':360, 'height':760}, **PHONE); await start(pg, url); c = await ev(pg, CARDS); check(len(c) == 4 and max(x[4] for x in c) <= 760 and not await ev(pg, M) and await ev(pg, "document.documentElement.scrollWidth <= innerWidth"), lang + ', small phone: all in sight, nothing cut')
        await pg.click('#wUsb'); await settle(pg, 300); x = await ev(pg, "() => { const d = document.querySelector('#modal .dlg'), r = d.getBoundingClientRect(); return [d.scrollWidth - d.clientWidth, d.scrollHeight - d.clientHeight, r.bottom <= innerHeight]; }"); check(x[0] <= 0 and x[1] <= 1 and x[2] and not await ev(pg, M), lang + ', small phone: the three steps fit %r' % x)
        t = await pg.inner_text('#rSteps'); check('(SD)' in t and not re.search(r'\{\w\}', t), lang + ': what to choose on the screen of the radio'); await pg.keyboard.press('Escape'); await settle(pg, 200)
        await pg.click('#wMore'); await settle(pg, 300); check(not await ev(pg, M) and await ev(pg, "() => { const d = document.querySelector('#modal .dlg'); return d.scrollWidth <= d.clientWidth; }"), lang + ': the other ways fit'); await ctx.close()
    # the keys and the browser: nothing leads to a page without a way back
    ctx, pg = await page(b, errs, 'fr', viewport={'width':1366, 'height':850}); await start(pg, url)
    for k in ('Control+o', 'Control+s', 'Control+i', 'e', 't', 'v'): await pg.keyboard.press(k); await settle(pg, 120)
    check(await pg.locator('#welcome').is_visible() and not await pg.locator('#modal.open').count(), 'keys of the other pages: nothing happens here')
    await pg.click('#bTool'); await settle(pg, 250); await pg.keyboard.press('Escape'); await settle(pg, 250); await pg.keyboard.press('Control+,'); await settle(pg, 300); await pg.keyboard.press('Escape'); await settle(pg, 250); check(await pg.locator('#wUsb').is_visible(), 'the settings and back: the same page')
    # nothing chosen, a wrong folder, a folder without a model: still here, and it is said
    await pick(pg, 'null'); await pg.click('#wPlace'); await settle(pg, 300); check(await pg.locator('#wPlace').is_visible() and not await pg.locator('#modal.open').count(), 'the window of the system closed: back to the question')
    await ev(pg, "f => { window.__a = __tree('SD', f); window.__pick = __get(__a, 'MODELS'); }", his()); await pg.click('#wPlace'); await settle(pg, 500); check('MODELS' in await modal(pg), 'a folder inside the card: said'); await pg.keyboard.press('Escape'); await settle(pg, 200)
    # one touch is enough for a folder that is there already
    await pick(pg, '__a'); await pg.click('#wPlace'); await settle(pg, 1300); check(await ev(pg, "[__etxTest.S.file, !!__etxTest.MV.getSet()]") == ['TinyWhoop.txt', True] and not await pg.locator('#modal.open').count(), 'already here: one touch, the folder, and the model is open'); await ctx.close()
    # a browser that only reads: the same two answers, and it is said in one line
    ctx, pg = await page(b, errs, 'fr', viewport={'width':1366, 'height':850}); await ctx.add_init_script('delete window.showDirectoryPicker;'); await start(pg, url); check('Chrome ou Edge' in await pg.inner_text('#wRO') and 'copiés' not in await pg.inner_text('#wUsb'), 'a browser that only reads: said, no copy promised')
    d = Path(tempfile.mkdtemp()) / 'Carte'
    for k, v in his().items(): (d / k).parent.mkdir(parents=True, exist_ok=True); (d / k).write_text(v if isinstance(v, str) else '', encoding='latin1' if k.endswith('.yml') else 'utf-8', newline='')
    async with pg.expect_file_chooser() as fc: await pg.click('#wPlace')
    await (await fc.value).set_files(str(d)); await settle(pg, 1500); check(await ev(pg, '__etxTest.S.file') == 'TinyWhoop.txt' and 'Carte' in await pg.inner_text('#placeName') and 'lecture seule' in await pg.inner_text('#placeName'), 'read from its folder; the bar says that it is read only'); await ctx.close()

async def f_resume(b, url, errs):
    for w, h, o in ((1440, 900, {}), (393, 850, PHONE), (360, 640, PHONE)):
        ctx, pg = await kept(b, errs, viewport={'width':w, 'height':h}, **o); await start(pg, url); c = await ev(pg, CARDS); t = await pg.inner_text('#wResume')
        check(c[0][0] == 'wResume' and 'Reprendre' in t and 'TinyWhoop' in t and 'SD' in t and re.search(r'\d{4}', t) and c[0][2] < h * .3 and c[0][4] <= h, '%d: first of all, a big button: what, where, when %r' % (w, t)); check(await ev(pg, '__asks') == 0 and [x[0] for x in c[1:]] == ['wOther', 'wUsb', 'wPlace', 'wDemo', 'wMore'], '%d: the rest is below; nothing asked before a touch' % w); check(not await ev(pg, M), '%d: nothing cut' % w)
        await pg.click('#wResume'); await settle(pg, 1300); check(await ev(pg, "[__asks, __etxTest.S.file, !!__etxTest.MV.getSet(), __etxTest.Struct.kind]") == [1, 'TinyWhoop.txt', True, 'handle'], '%d: one touch: the folder allowed, the model open' % w); await ctx.close()
    # refused, then accepted; or the version kept on this device
    ctx, pg = await kept(b, errs, viewport={'width':1366, 'height':850}); await start(pg, url); await ev(pg, "__say = 'denied'"); await pg.click('#wResume'); await settle(pg, 400); check(await pg.locator('#wReach').count() == 1 and 'SD' in await modal(pg) and await ev(pg, '!__etxTest.S.cfg'), 'refused: said, nothing half-open')
    await ev(pg, "__say = 'granted'"); await pg.click('#modal footer .pri'); await settle(pg, 1300); check(await ev(pg, '__etxTest.S.file') == 'TinyWhoop.txt' and await ev(pg, '__asks') == 2, 'Try again: open'); await ctx.close()
    # the radio is not plugged in: what to do, then plugged in
    ctx, pg = await kept(b, errs, ok=True, closed=True, viewport={'width':1366, 'height':850}); await start(pg, url); await ev(pg, '__gone = true'); await pg.click('#wResume'); await settle(pg, 400); m = await modal(pg); check('introuvable' in m and 'Stockage USB (SD)' in m, 'not found: plug it in, and what to choose on its screen %r' % m[:200])
    await pg.keyboard.press('Escape'); await settle(pg, 200); check(await pg.locator('#wResume').is_visible(), 'closed: still here'); await pg.click('#wResume'); await settle(pg, 300); await ev(pg, '__gone = false'); await pg.click('#modal footer .pri'); await settle(pg, 1300); check(await ev(pg, '__etxTest.S.file') == 'TinyWhoop.txt', 'found again: open')
    # closed, then another model of the same folder
    await pg.click('#bClose'); await settle(pg, 250); await pg.click('#modal footer .pri'); await settle(pg, 500); check(await pg.locator('#wResume').is_visible() and 'TinyWhoop' in await pg.inner_text('#wResume'), 'closed: the same button brings it back'); await ctx.close()
    two = his(); two['MODELS/model2.yml'] = two['MODELS/model1.yml'].replace('TinyWhoop', 'Second'); ctx, pg = await kept(b, errs, files=two, viewport={'width':1366, 'height':850}); await start(pg, url); await pg.click('#wOther'); await settle(pg, 1200); check(await pg.locator('#wsPick .omodel').count() == 2, 'another model: the list of the folder'); await pg.keyboard.press('Escape'); await settle(pg, 400); check(await pg.locator('#wResume').is_visible(), 'given up: still here'); await ctx.close()
    # the file has gone from the folder: the others are shown, not an old version kept here
    ctx, pg = await kept(b, errs, ok=True, closed=True, files=dict(two, **{'SCRIPTS/SWPAGE/Second.txt':TXT}), viewport={'width':1366, 'height':850}); await start(pg, url); await pg.click('#wResume'); await settle(pg, 1200); await pg.click('#bClose'); await settle(pg, 250); await pg.click('#modal footer .pri'); await settle(pg, 400); await ev(pg, "__get(__root, 'SCRIPTS/SWPAGE').c.delete('TinyWhoop.txt')"); await pg.click('#wResume'); await settle(pg, 1200); check(await pg.locator('#modal .omodel').count() >= 2 and await ev(pg, '!__etxTest.S.cfg'), 'the file is no longer in the folder: its list, nothing passed off as it'); await ctx.close()
    # a folder kept, nothing opened yet
    ctx, pg = await kept(b, errs, viewport={'width':1366, 'height':850}); await ctx.add_init_script("localStorage.removeItem('etxm.last')"); await start(pg, url); check('SD' in await pg.inner_text('#wResume') and not await pg.locator('#wOther').count(), 'only the folder is known'); await pg.click('#wResume'); await settle(pg, 1300); check(await ev(pg, '__etxTest.S.file') == 'TinyWhoop.txt', 'its model opens'); await ctx.close()

async def f_draft(b, url, errs):
    mine = TXT.replace('PWR1', 'MIEN'); assert mine != TXT; HAS = "() => { const d = JSON.parse(localStorage.getItem('etxm.draft')); return !!d && d.text.includes('MIEN'); }"
    async def new(**o): ctx, pg = await kept(b, errs, draft=mine, viewport={'width':1366, 'height':850}, **o); await start(pg, url); return ctx, pg
    ctx, pg = await new(); check('non sauvegardées' in await pg.inner_text('#wResume'), 'said on the button'); await pg.click('#wResume'); await settle(pg, 1300)
    check('MIEN' in await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages[0])') and await ev(pg, '__etxTest.S.dirty') and await ev(pg, HAS) and 'MIEN' not in await ev(pg, "__txt(__root, 'SCRIPTS/SWPAGE/TinyWhoop.txt')"), 'taken up again, still to be saved, the card not touched'); await ctx.close()
    # every other way asks first; cancelled, nothing is lost
    ctx, pg = await new(); await ev(pg, "f => { window.__b = __tree('B', f); window.__pick = __b; }", his())
    for s in ('#wUsb', '#wPlace', '#wOther'): await pg.click(s); await settle(pg, 300); check(await pg.locator('#drText').count() == 1 and 'TinyWhoop' in await modal(pg), s + ': asked first'); await pg.keyboard.press('Escape'); await settle(pg, 200); check(await ev(pg, HAS) and await pg.locator('#wResume').is_visible(), s + ': cancelled, kept')
    for s in ('#wArch', '#wOpen', '#wProfile', '#wNew'): await pg.click('#wMore'); await settle(pg, 200); await pg.click(s); await settle(pg, 300); check(await pg.locator('#drText').count() == 1, s + ': asked first'); await pg.keyboard.press('Escape'); await settle(pg, 200); check(await ev(pg, HAS), s + ': kept')
    await ev(pg, "() => { const d = new DataTransfer(); d.items.add(new File(['[PAGE1]\\nNAME = A\\n'], 'x.txt')); window.dispatchEvent(new DragEvent('drop', {dataTransfer:d, cancelable:true})); }"); await settle(pg, 300); check(await pg.locator('#drText').count() == 1, 'a file dropped on the page: asked first'); await pg.keyboard.press('Escape'); await settle(pg, 200)
    # the demo, quitting: kept
    await pg.click('#wDemo'); await settle(pg, 1200); await pg.click('#demoQuit'); await settle(pg, 500); check(await ev(pg, HAS) and 'non sauvegardées' in await pg.inner_text('#wResume'), 'the demo: kept'); await ev(pg, "window.close = () => {}"); await pg.click('#bQuit'); await settle(pg, 300); await pg.click('#modal footer .pri'); await settle(pg, 300); check(await ev(pg, HAS), 'the editor left from the start page: kept'); await ctx.close()
    ctx, pg = await new(); await ev(pg, "f => { window.__b = __tree('B', f); window.__pick = __b; }", his()); await pg.click('#wPlace'); await settle(pg, 300); await pg.click('#modal footer .pri'); await settle(pg, 1300); check('MIEN' in await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages[0])'), 'asked, taken up again'); await ctx.close()
    ctx, pg = await new(); await ev(pg, "f => { window.__b = __tree('B', f); window.__pick = __b; }", his()); await pg.click('#wPlace'); await settle(pg, 300); await pg.click('#modal footer .danger'); await settle(pg, 1300); check('MIEN' not in await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages[0])') and await ev(pg, '__etxTest.Struct.name') == 'B' and not await ev(pg, HAS), 'asked, given up: the other folder is open'); await ctx.close()
    # asked once only, whatever is chosen
    for s, then in (('#wNew', '#modal input'), ('#wProfile', '.pfcard'), ('#wOther', '')):
        ctx, pg = await new()
        if s != '#wOther': await pg.click('#wMore'); await settle(pg, 200)
        await pg.click(s); await settle(pg, 300); await pg.click('#modal footer .danger'); await settle(pg, 900); check(not await pg.locator('#drText').count() and (await pg.locator(then).count() if then else await pg.locator('#modal .omodel').count() == 1), s + ': given up once, then what was asked for'); await ctx.close()
    ctx, pg = await new(); await pg.click('#wNoDraft'); await settle(pg, 300); await pg.keyboard.press('Escape'); await settle(pg, 200); check(await ev(pg, HAS), 'open without these changes: asked, cancelled, kept'); await pg.click('#wNoDraft'); await settle(pg, 300); await pg.click('#modal footer .danger'); await settle(pg, 1300); check('MIEN' not in await ev(pg, 'JSON.stringify(__etxTest.S.cfg.pages[0])') and not await ev(pg, HAS) and not await ev(pg, '__etxTest.S.dirty'), 'accepted: the file of the card'); await ctx.close()

RADIOF = lambda: dict(his(), **{'edgetx.sdcard.version':'2.12.5\n', 'LOGS/vol.csv':'x', 'SCREENSHOTS/a.bmp':'x', 'FIRMWARE/f.bin':'x', 'SOUNDS/fr/0001.wav':'fr', 'SOUNDS/en/0001.wav':'en', 'SOUNDS/de/0001.wav':'de', 'IMAGES/a.png':'img', 'SCRIPTS/SWPAGE/BACKUP/x/y.txt':'old', 'System Volume Information/w.dat':'x', 'TEMPLATES/VIDE':None})
LEAVES = "r => { const o = {}; const w = (d, p) => { for (const [n, x] of d.c){ if (x.c) w(x, p + '/' + n); else o[p + '/' + n] = new TextDecoder().decode(x.data); } }; w(r, ''); return o; }"
async def f_copy(b, url, errs):
    async def go(src=None, dst='{}', **o):
        ctx, pg = await page(b, errs, 'fr', viewport={'width':o.pop('w', 1366), 'height':850}, **o); await start(pg, url); await ev(pg, "([r, d]) => { window.__radio = __tree('', r); window.__dst = __tree('Documents', d); }", [src or RADIOF(), json.loads(dst)]); await pg.click('#wUsb'); await settle(pg, 250); await pick(pg, '__radio'); await pg.click('#rcSrc'); await settle(pg, 700); return ctx, pg
    leaves = lambda pg, r: ev(pg, "s => (%s)(eval(s))" % LEAVES, r); home = lambda pg: pg.locator('#rSteps').is_visible()
    for w, o in ((1366, {}), (393, PHONE)):
        ctx, pg = await go(w=w, **o); t = await pg.inner_text('#rSteps'); check('TX15' in t and '2.12.5' in t and 'Modèles : 1' in t and await pg.locator('.rstep.done').count() == 2, '%d: the radio is recognised: its name, its version, its models' % w); before = await leaves(pg, '__radio')
        await pick(pg, '__dst'); await pg.click('#rcDst'); await settle(pg, 2200); a = await leaves(pg, '__dst'); m = await msg(pg)
        want = {k: v for k, v in before.items() if not re.match(r'/(LOGS|SCREENSHOTS|FIRMWARE|System|SCRIPTS/SWPAGE/BACKUP|SOUNDS/(en|de))\b', k)}; check(a == want and len(a) >= 6, '%d: what is of use, letter for letter (%d files): %r' % (w, len(a), sorted(set(a) ^ set(want)))); check(await ev(pg, "__ls(__dst, 'TEMPLATES')") == ['VIDE'] and await leaves(pg, '__radio') == before, '%d: empty folders too; the radio only read' % w)
        check(str(len(a)) in m and 'Documents' in m and 'Éjectez la radio' in m and 'voix' in m, '%d: what was copied, what was not, and to eject the radio %r' % (w, m)); s = await ev(pg, "[__etxTest.S.file, __etxTest.Struct.name, __etxTest.Struct.src, !!__etxTest.MV.getSet()]"); check(s == ['TinyWhoop.txt', 'Documents', 'copy', True], '%d: and the copy is open %r' % (w, s))
        order = await ev(pg, '__writes'); check(min(order.index(x) for x in ('model1.yml', 'radio.yml')) > max(order.index(x) for x in ('TinyWhoop.txt', '0001.wav', 'a.png')) and order[-1] == 'edgetx.sdcard.version', '%d: the models, then the version of the card, come last' % w)
        await pg.click('#bClose'); await settle(pg, 250); await pg.click('#modal footer .pri'); await settle(pg, 500); check('Documents' in await pg.inner_text('#wResume'), '%d: proposed the next time' % w); await ctx.close()
    # a folder with other things in it: a new one is made inside, nothing else touched; a second time, another name
    ctx, pg = await go(dst='{"lettre.txt":"a", "EdgeTX TX15/note.txt":"b"}'); await pick(pg, '__dst'); await pg.click('#rcDst'); await settle(pg, 2200); a = await leaves(pg, '__dst'); check(a['/lettre.txt'] == 'a' and a['/EdgeTX TX15/note.txt'] == 'b' and '/EdgeTX TX15 2/MODELS/model1.yml' in a and await ev(pg, '__etxTest.Struct.name') == 'EdgeTX TX15 2', 'a folder already used: a new one inside'); await ctx.close()
    # a copy that is there already is never written over
    ctx, pg = await go(); await ev(pg, "f => { window.__old = __tree('Ma radio', f); }", dict(his(), **{'IMAGES/mien.png':'x'})); old = await leaves(pg, '__old'); await pick(pg, '__old'); await pg.click('#rcDst'); await settle(pg, 500); check(await pg.locator('#rcHas').count() == 1, 'a copy already there: said'); await pg.click('#modal footer .btn >> nth=0'); await settle(pg, 300); check(await home(pg) and await leaves(pg, '__old') == old, 'cancelled: back to the steps, nothing written')
    await pg.click('#rcDst'); await settle(pg, 500); await pg.click('#modal footer .pri'); await settle(pg, 1200); check(await ev(pg, "[__etxTest.Struct.name, __etxTest.S.file]") == ['Ma radio', 'TinyWhoop.txt'] and await leaves(pg, '__old') == old, 'opened as it is'); await ctx.close()
    # not in the radio itself
    ctx, pg = await go(); await pick(pg, "__get(__radio, 'IMAGES')"); await pg.click('#rcDst'); await settle(pg, 500); check(await pg.locator('#rcSame').count() == 1, 'a folder of the radio: refused'); await pick(pg, '__radio'); await pg.click('#modal footer .pri'); await settle(pg, 500); check(await pg.locator('#rcSame').count() == 1, 'the radio itself: refused'); await pg.keyboard.press('Escape'); await settle(pg, 300); check(await home(pg) and not await ev(pg, '__writes.length'), 'nothing written'); await ctx.close()
    # stopped by the user, the radio pulled out, a file badly written: nothing half-done stays
    for how, js, said in (('stopped', "window.__slow = 150", 'annulée'), ('pulled out', "window.__slowRead = 0; { const g = __get(__radio, 'MODELS/model1.yml'); g.getFile = async () => { throw new DOMException('gone', 'NotFoundError'); }; }", 'model1.yml'), ('badly written', "window.__failOn = 'TinyWhoop.txt'", 'TinyWhoop.txt')):
        for dst in ('{}', '{"lettre.txt":"a"}'):
            ctx, pg = await go(dst=dst); await ev(pg, '() => { ' + js + ' }'); await pick(pg, '__dst'); await pg.click('#rcDst'); await settle(pg, 260)
            if how == 'stopped': await pg.click('#busyStop')
            await settle(pg, 1800); await ev(pg, 'window.__slow = 0'); a = await leaves(pg, '__dst'); m = await msg(pg); check(a == ({} if dst == '{}' else {'/lettre.txt':'a'}) and not [x for x in await ev(pg, "__ls(__dst, '/')") if x != 'lettre.txt'], '%s, %s: nothing left behind %r' % (how, dst, sorted(a))); check(said in m and 'retirés' in m, '%s: said %r' % (how, m[:160])); check(await home(pg) and await ev(pg, '!__etxTest.S.cfg && !__etxTest.Struct.ok()'), how + ': back to the steps, to try again')
            await ev(pg, "() => { const g = __get(__radio, 'MODELS/model1.yml'); delete g.getFile; g.getFile = async () => new File([g.data], g.name); }"); await pg.click('#rcDst'); await settle(pg, 2200); check(await ev(pg, '__etxTest.S.file') == 'TinyWhoop.txt', how + ': the second time is the good one'); await ctx.close()
    # a damaged sound, a name the browser refuses: left out and said, the rest is copied
    ctx, pg = await go(src=dict(RADIOF(), **{'THEMES/x/lien.lnk':'x'})); await ev(pg, "() => { __get(__radio, 'SOUNDS/fr/0001.wav').getFile = async () => { throw new DOMException('bad sector', 'NotReadableError'); }; const d = __dst.constructor, wrap = (x) => { const g = x.getFileHandle, m = x.getDirectoryHandle; x.getFileHandle = async function (n, o){ if (/lnk$/.test(n)) throw new TypeError('Name is not allowed.'); return g.call(this, n, o); }; x.getDirectoryHandle = async function (n, o){ const y = await m.call(this, n, o); if (!y._w){ y._w = 1; wrap(y); } return y; }; }; wrap(__dst); }")
    await pick(pg, '__dst'); await pg.click('#rcDst'); await settle(pg, 2200); a = await leaves(pg, '__dst'); m = await msg(pg); check('SOUNDS/fr/0001.wav' in m and 'lien.lnk' in m and '/MODELS/model1.yml' in a and '/IMAGES/a.png' in a and '/THEMES/x/lien.lnk' not in a and await ev(pg, '__etxTest.S.file') == 'TinyWhoop.txt', 'a damaged sound and a refused name: left out, said; the rest is there %r' % m[:300]); await ctx.close()
    # directly in the radio
    ctx, pg = await go(); await pg.click('#rcDirect'); await settle(pg, 1200); check(await ev(pg, "[__etxTest.S.file, __etxTest.Struct.src, __writes.length]") == ['TinyWhoop.txt', 'radio', 0] and 'TX15' in await pg.inner_text('#placeName'), 'without a copy: the radio itself, and the bar says so'); await ctx.close()

ALL = """async () => { const L = {}; for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); L[k] = localStorage.getItem(k); } const db = await new Promise((ok, no) => { const r = indexedDB.open('edgetx-switcher-config'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }), D = {};
  for (const n of [...db.objectStoreNames]) D[n] = await new Promise(ok => { const s = db.transaction(n).objectStore(n), a = s.getAll(), k = s.getAllKeys(); k.onsuccess = () => ok(JSON.stringify([a.result, k.result])); }); db.close(); return JSON.stringify([L, D]); }"""
async def f_demo(b, url, errs):
    for w, h, o in ((1366, 850, {}), (393, 850, PHONE), (360, 640, PHONE)):
        ctx, pg = await kept(b, errs, ok=True, closed=True, viewport={'width':w, 'height':h}, **o); await start(pg, url); f0 = await ev(pg, "s => (%s)(__root)" % LEAVES, 0); s0 = await ev(pg, "() => { const S = __etxTest.Struct; return [S.kind, S.name, S.label, __etxTest.S.radio, JSON.stringify(__etxTest.prefs), document.querySelector('#welcome').innerText]; }"); a0 = await ev(pg, ALL)
        await pg.click('#wDemo'); await settle(pg, 1500); check(await ev(pg, "[__etxTest.S.file, __etxTest.S.mode, __etxTest.Struct.ok(), !!document.querySelector('.tour')]") == ['Air75_V2.txt', 'test', False, False], '%d: the demo, away from the folder' % w)
        async def said(at):
            x = await ev(pg, "() => { const r = document.querySelector('#ctx').getBoundingClientRect(), t = document.querySelector('.top').getBoundingClientRect(), m = document.elementFromPoint(20, r.top + r.height / 2); return [r.top >= t.bottom - 1, r.height > 24, !!(m && m.closest('#ctx')), document.querySelector('#ctx').innerText]; }"); check(x[:3] == [True] * 3 and 'DÉMO' in x[3] and 'Rien n’est enregistré' in x[3] and 'Quitter la démo' in x[3], '%d, %s: always said, with the way out %r' % (w, at, x)); check(not await pg.locator('#bSave').is_visible() and not await pg.locator('#bOpen').is_visible() and not await pg.locator('#bClose').is_visible(), '%d, %s: no Open, no Save' % (w, at))
        await said('buttons')
        # everything can be tried: changes on both pages, settings of the tool
        await ev(pg, "() => { const T = __etxTest; T.S.mode = 'edit'; T.S.sel = {kind:'btn', n:1}; T.refresh('all'); T.change(c => { c.pages[0].btn[1].txt = 'ESSAI'; }); }"); await settle(pg, 1200); await said('changed'); check(await ev(pg, "!(() => { const e = new Event('beforeunload', {cancelable:true}); window.dispatchEvent(e); return e.defaultPrevented; })()"), '%d: the browser asks nothing' % w)
        for k in ('Control+s', 'Control+Shift+s', 'Control+o', 'h'):
            await pg.keyboard.press(k); await settle(pg, 250); check(await pg.locator('#demoStop').count() == 1, '%d, %s: not in the demo, and why' % (w, k)); await pg.keyboard.press('Escape'); await settle(pg, 150)
        await pg.click('#bModel'); await settle(pg, 900); await said('model'); await ev(pg, "() => { const M = __etxTest.MV; M.setEdit(true); M.wire && (localStorage.length); }"); await settle(pg, 300); await said('model, writing'); check(not await pg.locator('#mvSaveSet').count(), '%d: nothing to save there' % w)
        await pg.click('#bTool'); await settle(pg, 250); await pg.click('#bSet'); await settle(pg, 400); await ev(pg, "document.querySelectorAll('#modal details').forEach(d => d.open = true)"); check(await pg.locator('#modal .tset').count() > 3 and not await pg.locator('#modal [data-g=files], #modal .structline').count(), '%d: settings: no folder to choose here' % w); await pg.click('#modal [data-shape=square]'); await settle(pg, 200); await pg.keyboard.press('Escape'); await settle(pg, 300); await pg.keyboard.press('Escape'); await settle(pg, 300); await ev(pg, "window.dispatchEvent(new Event('pagehide')); document.dispatchEvent(new Event('visibilitychange'))"); await settle(pg, 900)
        await ev(pg, "async () => { const s = __etxTest.Store; await s.add({file:'demo.txt', name:'demo.txt', ts:1, text:'x', hash:'h'}); await s.kvSet('bg', 'x'); }"); check(await ev(pg, "async () => [(await __etxTest.Store.all()).some(v => v.file === 'demo.txt'), await __etxTest.Store.kvGet('bg')]") == [True, 'x'], '%d: what the demo keeps, it finds again' % w)
        check(await ev(pg, ALL) == a0, '%d: nothing written on this device' % w); await pg.click('#demoQuit'); await settle(pg, 700)
        check(await ev(pg, "() => { const S = __etxTest.Struct; return [S.kind, S.name, S.label, __etxTest.S.radio, JSON.stringify(__etxTest.prefs), document.querySelector('#welcome').innerText]; }") == s0 and await ev(pg, ALL) == a0 and await ev(pg, "s => (%s)(__root)" % LEAVES, 0) == f0 and not await ev(pg, '__writes.length'), '%d: left without a question: the start page, the folder, the settings and the card as before' % w); check(await pg.locator('#ctx').is_hidden(), '%d: no more line' % w)
        await pg.click('#wResume'); await settle(pg, 1200); check(await ev(pg, "[__etxTest.S.file, __etxTest.Struct.name]") == ['TinyWhoop.txt', 'SD'] and 'ESSAI' not in await ev(pg, 'JSON.stringify(__etxTest.S.cfg)'), '%d: Take up again: his model, not the one of the demo' % w); check(await ev(pg, '__etxTest.MV.getSet().text === __txt(__root, "MODELS/model1.yml") || __etxTest.MV.getSet().text.length > 1000'), '%d: with its own settings' % w); await ctx.close()
    # by its address, with a file open last time and with changes waiting; the Back key of a phone
    ctx, pg = await kept(b, errs, ok=True, draft=TXT.replace('PWR1', 'MIEN'), viewport={'width':393, 'height':850}, **PHONE); await pg.goto(url + '#demo'); await settle(pg, 2000); check(await ev(pg, "[__etxTest.S.file, __etxTest.Demo.on, location.hash]") == ['Air75_V2.txt', True, ''], '#demo: the demo at once')
    await ev(pg, "document.dispatchEvent(new PointerEvent('pointerup', {bubbles:true}))"); await pg.click('#demoQuit'); await settle(pg, 700); check('non sauvegardées' in await pg.inner_text('#wResume') and 'TinyWhoop' in await pg.inner_text('#wResume'), 'left: his changes are waiting'); await ctx.close()
    for lang in ('de', 'ru', 'pl', 'ar', 'ja'):
        ctx, pg = await page(b, errs, lang, viewport={'width':360, 'height':760}, **PHONE); await start(pg, url); await pg.click('#wDemo'); await settle(pg, 1500); check(await ev(pg, "() => { const c = document.querySelector('#ctx'), q = document.querySelector('#demoQuit').getBoundingClientRect(); return c.scrollWidth <= c.clientWidth && q.left >= 0 && q.right <= innerWidth; }") and not await ev(pg, CUT, '#ctx .btn, #ctx .cxtag'), lang + ', small phone: the line of the demo fits'); await ctx.close()

SEE = """() => { const f = s => [...document.querySelectorAll(s)].filter(e => e.checkVisibility() && e.getBoundingClientRect().width > 20 && e.getBoundingClientRect().right <= innerWidth + 1 && e.getBoundingClientRect().left >= -1); const has = (l, t) => l.some(e => (e.value !== undefined && e.value || e.textContent).includes(t));
  const c = document.querySelector('#ctx'), on = !c.hidden, t = document.querySelector('.top').getBoundingClientRect(), r = c.getBoundingClientRect(); return {name:has(f('#ctx b, #fname, #mvName1, #mvName .l1'), 'TinyWhoop'), place:has(f('#ctx .cxt, #placeName, #mvPlace'), 'Ma radio'), dirty:!!f('#ctx .cxst.on, .fname .cxst.on').length, on, under:!on || (Math.abs(r.top - t.bottom) <= 1 && r.height >= 24), top:Math.round(t.height)}; }"""
async def f_where(b, url, errs):
    for w, h, o in ((1920, 950, {}), (1366, 768, {}), (1000, 760, {}), (760, 800, {}), (393, 850, PHONE), (360, 640, PHONE), (850, 393, PHONE)):
        for big in (False, True):
            tag = '%dx%d%s' % (w, h, ' large' if big else ''); ctx, pg = await page(b, errs, 'fr', viewport={'width':w, 'height':h}, **o); await start(pg, url)
            if big: await ev(pg, BIG); await settle(pg, 150)
            await place_with(pg, 'Ma radio', his()); await settle(pg, 500); top = None
            for pg_ in ('buttons', 'model'):
                if pg_ == 'model': await pg.click('#bModel'); await settle(pg, 700)
                for mode in ('#bTest', '#bEdit') if pg_ == 'buttons' else ('#bRead', '#bWrite'):
                    await pg.click(mode); await settle(pg, 300); x = await ev(pg, SEE); top = top or x['top']; check(x['name'] and x['place'] and x['under'] and x['top'] == top and (x['on'] or w > 700), '%s, %s, %s: the model and its folder %r' % (tag, pg_, mode, x)); q = [q for q in await ev(pg, M) if q[0] not in ('btn mvswk', 'gvb')]; check(not q, '%s, %s, %s: nothing cut %r' % (tag, pg_, mode, q))
            await pg.click('#bModel'); await settle(pg, 500); await ev(pg, "() => { __etxTest.change(c => { c.pages[0].btn[1].txt = 'NEUF'; }); }"); await settle(pg, 400); x = await ev(pg, SEE); check(x['dirty'] and (not x['on'] or 'non sauvegardé' in await pg.inner_text('#ctx')), tag + ': not saved: said %r' % x); check(await pg.title() == 'TinyWhoop • Ma radio — EdgeTX Switcher Config', tag + ': the title of the window too %r' % await pg.title())
            if x['on']: await pg.click('#ctx .cxbtn'); await settle(pg, 300); check(await pg.locator('#wsOpenMenu').count() == 1, tag + ': touched: the folder and the other models'); await pg.keyboard.press('Escape'); await settle(pg, 150)
            await ctx.close()
    # no folder; a long name
    ctx, pg = await page(b, errs, 'fr', viewport={'width':360, 'height':760}, **PHONE); await start(pg, url); await ev(pg, '__etxTest.example()'); await settle(pg, 600); check('aucun dossier' in await pg.inner_text('#ctx'), 'nowhere to save: said')
    await ev(pg, "() => { __etxTest.S.file = 'UnNomDeModeleVraimentTresLong.txt'; __etxTest.Struct.label = 'x'; __etxTest.change(c => { c.pages[0].btn[1].txt = 'N'; }); }"); await settle(pg, 400); check(await ev(pg, "() => { const c = document.querySelector('#ctx'), s = c.querySelector('.cxst').getBoundingClientRect(), p = c.querySelector('.cxt').getBoundingClientRect(); return c.scrollWidth <= c.clientWidth && s.right <= innerWidth && s.left >= p.right - 1 && p.width > 30; }"), 'a long name gives way: the folder and "not saved" stay in sight'); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('first', f_first), ('resume', f_resume), ('draft', f_draft), ('copy', f_copy), ('demo', f_demo), ('where', f_where)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui50')
if __name__ == '__main__': asyncio.run(main())
