# 0.21.2: the small screens, and every button holds its words in every language.
#  phone:  upright and narrow, normal and large characters: the settings of the tool stay inside their window with every theme open; EDITION / TEST is the
#          switch E / T of the top bar; the names of the keys and of the TEST buttons are whole; on Relier the pages are their numbers and "Tous";
#  place:  EDITION / TEST and Write / Read: the same place of the top bar and the same look on every screen, never scrolled away;
#  wide:   on a computer the words of the switch, the names of the pages and "Tous les liens";
#  fits:   no text out of its button, in the languages with the longest words, on a phone, a computer and a very wide window, normal and large.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui44.py'), encoding='utf-8').read().split('\nasync def main():')[0], 'ui44.py', 'exec'))
# the texts of the visible buttons that leave their box, or that a box cuts
M="""() => { const out=[]; for (const e of document.querySelectorAll('button, a.btn, .btn, [role=button], [role=tab], summary, select')){
  const b=e.getBoundingClientRect(); if (b.width<2||b.height<2||getComputedStyle(e).visibility==='hidden'||!e.checkVisibility()) continue;
  if (e.tagName==='SELECT') continue; let w=0,h=0,cut=0; const tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT); let n;
  while(n=tw.nextNode()){ if(!n.data.trim()) continue; const p=n.parentElement, cs=getComputedStyle(p); if (cs.visibility==='hidden'||p.closest('svg,select,option')) continue; const r=document.createRange(); r.selectNodeContents(n);
    for(const q of r.getClientRects()){ if(q.width<2) continue; let clip=false; for(let a=p;a&&a!==e.parentElement;a=a.parentElement){ if(getComputedStyle(a).overflowX!=='visible'){ clip=true; if(a.scrollWidth>a.clientWidth+1) cut=Math.max(cut,a.scrollWidth-a.clientWidth); break; } }
      if(!clip){ w=Math.max(w,q.right-b.right,b.left-q.left); h=Math.max(h,q.bottom-b.bottom-3,b.top-q.top-3);} } }
  if (w>0.5||h>0.5||cut>1) out.push([e.id||e.className.toString().slice(0,30)||e.tagName, e.textContent.trim().slice(0,46), Math.round(w), Math.round(h), cut]); } return out; }"""
BIG = "document.documentElement.toggleAttribute('data-big', true); window.dispatchEvent(new Event('resize'))"
PHONE = dict(has_touch=True, is_mobile=True)
CUT = "s => [...document.querySelectorAll(s)].filter(e => e.getBoundingClientRect().width && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1)).map(e => e.textContent)"
SEEN = "s => [...document.querySelectorAll(s)].filter(e => e.checkVisibility() && e.getBoundingClientRect().width).map(e => e.textContent)"
SEC = "s => { __etxTest.MV.state.sec = s; __etxTest.MV.render(); }"
OVER = "() => { const d = document.querySelector('#modal .dlg'), r = d.getBoundingClientRect(); return [d.scrollWidth - d.clientWidth, [...d.querySelectorAll('button, select, input, .seg, .help, .qbtn')].filter(e => e.checkVisibility() && (e.getBoundingClientRect().right > r.right + 1 || e.getBoundingClientRect().left < r.left - 1)).map(e => e.id || e.className || e.tagName)]; }"

async def opened(b, url, errs, lang, w, h, big, files=None, **o):
    ctx, pg = await page(b, errs, lang, viewport={'width':w, 'height':h}, **o); await start(pg, url)
    if big: await ev(pg, BIG); await settle(pg, 150)
    await place_with(pg, 'SD', files or his()); await settle(pg, 500); return ctx, pg

async def f_phone(b, url, errs):
    for w, h in ((360, 800), (393, 873)):
        for big in (False, True):
            tag = '%d%s' % (w, ' large' if big else ''); ctx, pg = await opened(b, url, errs, 'fr', w, h, big, **PHONE)
            # the switch of the top bar
            check(await pg.locator('#bMode').is_visible() and not await pg.locator('#stagebar .seg').count(), 'E / T is in the top bar, not on the stage bar (%s)' % tag)
            x = await ev(pg, SEEN, '#bMode button'); check([t.strip()[:1] for t in x] == ['E', 'T'], 'its letters %r' % x)
            await pg.click('#bEdit'); await settle(pg, 300); check(await ev(pg, '__etxTest.S.mode') == 'edit', 'E: edit (%s)' % tag)
            await pg.click('#bTest'); await settle(pg, 300); check(await ev(pg, '__etxTest.S.mode') != 'edit', 'T: test (%s)' % tag)
            await ev(pg, "__etxTest.S.page = 1; __etxTest.refresh('all')"); await settle(pg, 400)
            k = await ev(pg, SEEN, '.strip .key .kt'); c = await ev(pg, CUT, '.strip .key .kt'); check(any('BLINK' in t for t in k) and not c, 'the names of the keys are whole (%s) %r' % (tag, c or k))
            # the settings of the tool
            await ev(pg, "document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await settle(pg, 400); await ev(pg, "document.querySelectorAll('#modal details').forEach(d => d.open = true)"); await settle(pg, 300)
            o = await ev(pg, OVER); check(o[0] <= 1 and not o[1], 'the settings stay in their window (%s) %r' % (tag, o)); await pg.keyboard.press('Escape'); await settle(pg, 200)
            # the model: Relier and TEST
            await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 500); await ev(pg, SEC, 'wire'); await settle(pg, 500)
            t = await ev(pg, "() => [...document.querySelectorAll('.wrtab')].map(e => [e.innerText.trim(), e.getAttribute('aria-label')])"); check(t and all(q[0].isdigit() and len(q[1]) > len(q[0]) for q in t), 'the pages are their numbers, the name is still said (%s) %r' % (tag, t))
            a = (await pg.inner_text('#wrAll')).strip(); check(a == 'Tous', '"Tous" (%s) %r' % (tag, a))
            await ev(pg, SEC, 'test'); await settle(pg, 500); c = await ev(pg, """() => [...document.querySelectorAll('#mvBody button span')].filter(e => { const b = e.closest('button').getBoundingClientRect(), r = e.getBoundingClientRect(); return r.width && (e.scrollWidth > e.clientWidth + 1 || r.right > b.right + 1 || r.left < b.left - 1); }).map(e => e.textContent)"""); check(not c, 'TEST: the buttons hold their names (%s) %r' % (tag, c))
            await shot(pg, 'p_' + tag.replace(' ', '_')); await ctx.close()

WHERE = "() => { const m = document.querySelector('#bMode'), r = m.getBoundingClientRect(), n = [...document.querySelectorAll('.top .fname')].find(e => e.checkVisibility()); let R = 0; if (n){ const q = document.createRange(); for (const c of n.querySelectorAll('input, .l2, #mvName1')) if (c.checkVisibility()) R = Math.max(R, c.getBoundingClientRect().right); } return {seen:m.checkVisibility() && r.top >= 0 && r.bottom <= innerHeight, y:Math.round(r.top), h:Math.round(r.height), gap:n ? Math.round(r.left - R) : 0, font:getComputedStyle(m.querySelector('button')).fontSize}; }"
DOWN = "() => { for (const s of ['#app', '#stage', '#modelview']){ const e = document.querySelector(s); if (e) e.scrollTop = 1e6; } }"
async def f_place(b, url, errs):
    # EDIT / TEST and Write / Read: one switch, one place, one look, on every screen, and never scrolled away
    for name, w, h, o in (('upright', 393, 873, PHONE), ('on its side', 873, 393, PHONE), ('small phone on its side', 640, 360, PHONE), ('tablet', 820, 1100, {}), ('computer', 1366, 768, {}), ('wide', 1920, 1000, {})):
        ctx, pg = await opened(b, url, errs, 'fr', w, h, False, **o); at = {}
        for where in ('buttons', 'model'):
            if where == 'model': await pg.click('#bModel'); await settle(pg, 500)
            x = await ev(pg, WHERE); await ev(pg, DOWN); await settle(pg, 400); y = await ev(pg, WHERE); at[where] = y
            check(x['seen'] and y['seen'] and x['y'] == y['y'], '%s, page %s: in the top bar, still there at the bottom of the page %r' % (name, where, y))
        m, n = at['buttons'], at['model']; check(m['y'] == n['y'] and m['h'] == n['h'] and m['font'] == n['font'] and 0 <= m['gap'] <= 30 and 0 <= n['gap'] <= 30, '%s: same place and same look on the two pages %r' % (name, at)); check(await pg.locator('.stagebar .seg').count() == 0, 'nothing left at its old place'); await ctx.close()

async def f_wide(b, url, errs):
    ctx, pg = await opened(b, url, errs, 'fr', 1366, 768, False); T_ = lambda: ev(pg, "[...document.querySelectorAll('#bMode button')].map(b => b.innerText.trim())")
    check(await T_() == ['EDITION', 'T'], 'computer, in TEST: the word of the other mode, the capital of this one'); await pg.click('#bEdit'); await settle(pg, 300); check(await T_() == ['E', 'TEST'] and await ev(pg, '__etxTest.S.mode') == 'edit', 'and in EDITION')
    await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 500); await ev(pg, SEC, 'wire'); await settle(pg, 500); check(await T_() == ['ÉCRITURE', 'L'], 'the Model page as before')
    t = await pg.locator('.wrtab').nth(1).inner_text(); a = (await pg.inner_text('#wrAll')).strip(); check('GAZ+PID' in t and a == 'Tous les liens', 'the whole names %r %r' % (t, a))
    await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 500); check(await T_() == ['E', 'TEST'], 'back: EDITION is still on')
    for w, h, r in ((390, 800, ['E', 'T']), (1366, 768, ['E', 'TEST'])):
        await pg.set_viewport_size({'width':w, 'height':h}); await settle(pg, 400); check(await T_() == r, 'window %d: %r' % (w, r))
    await pg.click('#bClose'); await settle(pg); await pg.click('#modal footer .pri'); await settle(pg, 500); check(not await pg.is_visible('#bMode'), 'the welcome page: no switch'); await ctx.close()

SIZES = (('computer', 1280, 860, {}), ('wide', 2880, 1500, {}), ('phone', 360, 800, PHONE))
async def f_fits(b, url, errs):
    bad = []
    for lang, big in (('fr', True), ('ru', False), ('ru', True), ('ja', True), ('it', True), ('nl', True), ('de', False)):
        for dev, w, h, o in SIZES:
            ctx, pg = await opened(b, url, errs, lang, w, h, big, **o)
            async def look(where): bad.extend((lang, big, dev, where) + tuple(r) for r in await ev(pg, M))
            await look('buttons')
            for i in range(await pg.locator('#menus button').count()):
                await ev(pg, "i => document.querySelectorAll('#menus button')[i].click()", i); await settle(pg, 120); await look('menu %d' % i)
            await ev(pg, "document.dispatchEvent(new KeyboardEvent('keydown', {key:',', ctrlKey:true, bubbles:true}))"); await settle(pg, 250); await ev(pg, "document.querySelectorAll('#modal details').forEach(d => d.open = true)"); await settle(pg, 250); await look('settings'); await pg.keyboard.press('Escape'); await settle(pg, 150)
            await ev(pg, "document.querySelector('#bModel').click()"); await settle(pg, 400)
            for s in ('wire', 'test', 'link', 'ground', 'ls', 'channels', 'out', 'more', 'radio', 'check'):
                await ev(pg, SEC, s); await settle(pg, 200); await look(s)
            await ctx.close()
    check(not bad, 'every button holds its words: %d out, %r' % (len(bad), bad[:6]))

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('phone', f_phone), ('place', f_place), ('wide', f_wide), ('fits', f_fits)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui46')
if __name__ == '__main__': asyncio.run(main())
