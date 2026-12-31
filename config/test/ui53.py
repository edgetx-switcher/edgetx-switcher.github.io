# 0.25.0: a finger on the drawing of the radio, in Connect: the click of the browser, as for the cards of the needs.
#  finger: real touches on a phone: in the middle of a control, on its name, 16 px aside, long, trembling; read and write; in a frame too; a finger that scrolls presses nothing;
#  mouse:  what it points at and nothing else; a cable pulled is not a click; the keyboard.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'ui52.py'), encoding='utf-8').read().split('\nasync def f_mine')[0], 'ui52.py', 'exec'))
MAP = """() => { const out = {}; for (const g of document.querySelectorAll('#wr g[data-c]')){ const r = g.querySelector('.hit').getBoundingClientRect(), n = document.querySelector('#wr g[data-nm="' + g.dataset.c + '"] rect'), q = n && n.getBoundingClientRect(); out[g.dataset.c] = {hit:[r.left + r.width / 2, r.top + r.height / 2, r.width], name:q && [q.left + q.width / 2, q.top + q.height / 2]}; } return out; }"""
CLEAR = "() => { const z = __etxTest.MV.wire.state; z.ctl = ''; z.sel = ''; __etxTest.MV.render(); }"; CTL = '__etxTest.MV.wire.state.ctl'
SW = ('SA', 'SB', 'SC', 'SD', 'SE', 'SF')
async def f_finger(b, url, errs):
    for w, h, write in ((393, 851, False), (360, 740, True), (820, 1180, True)):
        ctx, pg = await page(b, errs, 'fr', **TEL(w, h)); await start(pg, url); await openfc(pg, his()); await pg.click('[data-sec=wire]'); await settle(pg, 700); await ev(pg, "v => __etxTest.MV.setEdit(v)", write); await settle(pg, 400); cdp = await ctx.new_cdp_session(pg); who = '%dx%d, %s' % (w, h, 'write' if write else 'read')
        async def touch(x, y, hold=50, to=(0, 0)):
            T = lambda k, p: cdp.send('Input.dispatchTouchEvent', {'type':k, 'touchPoints':p}); await T('touchStart', [{'x':x, 'y':y}]); await pg.wait_for_timeout(hold // 2)
            for i in range(1, 5):
                if to != (0, 0): await T('touchMove', [{'x':x + to[0] * i / 4, 'y':y + to[1] * i / 4}]); await pg.wait_for_timeout(15)
            await pg.wait_for_timeout(hold // 2); await T('touchEnd', []); await settle(pg, 250)
        await ev(pg, CLEAR); await settle(pg, 200); await ev(pg, "document.querySelector('#wrRadio').scrollIntoView({block:'center'})"); await settle(pg, 200); m = await ev(pg, MAP); check(all(k in m for k in SW), who + ': the switches are there')
        for k in SW:
            (x, y, r), nm = m[k]['hit'], m[k]['name']; got = {}
            for tag, a in (('middle', (x, y)), ('its name', nm), ('left', (x - 12, y)), ('right', (x + 12, y)), ('above', (x, y - 12)), ('trembling', (x, y, 90, (5, 4)))): await ev(pg, CLEAR); await settle(pg, 120); await touch(*a); got[tag] = await ev(pg, CTL)
            check(all(v == k for v in got.values()), '%s: %s answers to the finger %r' % (who, k, got)); await touch(x, y); check(await ev(pg, CTL) == '', '%s: %s touched again: let go' % (who, k))
        # the panel says what the switch does; a card of a need answers as before; no control far from the finger
        await touch(*m['SA']['hit'][:2]); check(await pg.locator('#wrSet').count() == 1 and 'SA' in await pg.inner_text('#wrSet'), who + ': its panel is open'); await ev(pg, CLEAR); await settle(pg, 150); e = pg.locator('#wr .wrneed').first; await e.tap(); await settle(pg, 250); check(await ev(pg, '!!__etxTest.MV.wire.state.sel'), who + ': a function'); await ev(pg, CLEAR); await settle(pg, 150)
        await ev(pg, "document.querySelector('#wrRadio').scrollIntoView({block:'center'})"); await settle(pg, 150); far = await ev(pg, "() => { const r = document.querySelector('#wrRadio').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .55]; }"); await touch(*far); check(await ev(pg, CTL) in ('', 'LED') or not (await ev(pg, CTL)).startswith('S'), who + ': the middle of the radio is no switch'); await ev(pg, CLEAR); await settle(pg, 150)
        await touch(far[0], far[1], 60, (0, -140)); check(await ev(pg, CTL) == '', who + ': a finger that scrolls presses nothing'); await ctx.close()

async def f_mouse(b, url, errs):
    ctx, pg = await page(b, errs, 'fr', **PC); await start(pg, url); await openfc(pg, his()); await pg.click('[data-sec=wire]'); await settle(pg, 700); await ev(pg, "__etxTest.MV.setEdit(true)"); await settle(pg, 400); m = await ev(pg, MAP)
    for k in SW:
        await ev(pg, CLEAR); await settle(pg, 300); m = await ev(pg, MAP); await pg.mouse.click(*m[k]['hit'][:2]); await settle(pg, 200); a = await ev(pg, CTL); await ev(pg, CLEAR); await settle(pg, 300); m = await ev(pg, MAP); await pg.mouse.click(*m[k]['name']); await settle(pg, 200); z = await ev(pg, CTL); check(a == k and z == k, k + ': the mouse, on it and on its name %r' % [a, z, m[k], (await ev(pg, MAP))[k]])
    # a cable pulled into the void: no click behind; then the keyboard
    await ev(pg, CLEAR); await settle(pg, 300); m = await ev(pg, MAP); x, y, r = m['SA']['hit']; n0 = await ev(pg, "__etxTest.MV.dirty"); await pg.mouse.move(x, y); await pg.mouse.down(); await pg.mouse.move(x + 60, y + 120, steps=6); await pg.mouse.up(); await settle(pg, 300); check(await ev(pg, CTL) == '' and await ev(pg, "__etxTest.MV.dirty") == n0, 'a cable let go in the void: nothing changed, nothing chosen'); m = await ev(pg, MAP); await pg.mouse.click(*m['SA']['hit'][:2]); await settle(pg, 250); check(await ev(pg, CTL) == 'SA', 'the next click is a click')
    await ev(pg, CLEAR); await settle(pg, 300); m = await ev(pg, MAP); await pg.mouse.move(*m['SA']['hit'][:2]); await pg.mouse.down(); await pg.mouse.move(*m['SC']['hit'][:2], steps=8); await pg.mouse.up(); await settle(pg, 300); check(await ev(pg, CTL) == '', 'a cable let go on another switch: that one is not pressed')
    await ev(pg, CLEAR); await settle(pg, 150); await ev(pg, "document.querySelector('#wr g[data-c=SB]').focus()"); await pg.keyboard.press('Enter'); await settle(pg, 250); check(await ev(pg, CTL) == 'SB', 'the keyboard'); await ctx.close()

async def main():
    url, srv = serve_dist(); errs = []; only = sys.argv[1:]
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for n, f in (('finger', f_finger), ('mouse', f_mouse)):
            if not only or n in only: await f(b, url, errs); check(not errs, n + ': no error in the page %r' % errs[:2])
        await b.close()
    print('OK ui53')
if __name__ == '__main__': asyncio.run(main())
