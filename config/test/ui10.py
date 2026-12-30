# 6-position selector (TX16S MK II, T16, T18): radio, profile, settings, simulation of the physical position
import asyncio, re
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from fakefs import FAKE_TREES, BUSY_AUTO, place_with
from paths import FIXT, URL, SHOTS, launch_args, NO_TOUR

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        errs = []
        ctx = await b.new_context(locale='fr-FR', viewport={'width': 1440, 'height': 950})
        await ctx.add_init_script(NO_TOUR); await ctx.add_init_script(FAKE_TREES); await ctx.add_init_script(BUSY_AUTO)
        await ctx.add_init_script("localStorage.setItem('etxm.radio', JSON.stringify('TX16S2'))")
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300)
        modal = lambda: pg.locator('#modal').inner_text()
        await place_with(pg, 'SD', {'/MODELS/model1.yml': open(FIXT / 'model1.yml', encoding='utf-8').read(), '/RADIO/radio.yml': 'semver: 2.12.5\nboard: x10\n'.replace('board: x10\n', ''), '/SOUNDS': None}); check(await pg.locator('#pjNoTxt').count() == 1, 'no settings yet: asked'); await pg.click('#modal footer .pri'); await pg.wait_for_timeout(400)
        await pg.click('.pfcard[data-pf=quad]'); await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(1500); check(await pg.locator('#pfArm').count() == 0, 'profile on a 6POS radio: no arming question')
        m = await modal()
        check('Boutons seuls non repris' in m and 'BEEPER' in m, 'profile: buttons on their own left out, said')
        await pg.click('#modal footer button >> nth=0'); await pg.wait_for_timeout(300)
        check(await pg.locator('#bCheck').get_attribute('aria-label') == 'Prêt pour la radio', 'profile on 6POS: ready for the radio')
        cls = await pg.locator('#strip').get_attribute('class')
        check('gap3' in cls, 'space in the middle (3 + 3)')
        names = await pg.locator('#navlist .navitem.page .ptitle').all_inner_texts()
        check(names[:2] == ['MODES_1', 'MODES_2'] and len(names) >= 3, 'one group of choices per page: %r' % names)
        # simulation: a new position is a press; the same position does nothing; the marker; apply
        await pg.click('#stagebar .m-sim:visible, #bTest:visible'); await pg.wait_for_timeout(200)
        await pg.click('#strip .key >> nth=1'); await pg.wait_for_timeout(300)
        await pg.click('#strip .key >> nth=1'); await pg.wait_for_timeout(300)
        check('déjà en position 2' in await pg.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('etxm.log') || '[]'))"), 'same position: nothing, said')
        check(await pg.locator('#strip .key.c2 .led[style*="FFFFFF"]').count() == 1, 'LED of the physical position lit (the radio drives it)')
        await pg.keyboard.press('PageDown'); await pg.wait_for_timeout(300)
        check(await pg.locator('#sixApply').count() == 1, 'apply button in the simulation')
        await pg.screenshot(path=f'{SHOTS}/95_six.png')
        await pg.click('#sixApply'); await pg.wait_for_timeout(300)
        # general settings card
        await pg.click('#stagebar .m-edit:visible, #bEdit:visible'); await pg.wait_for_timeout(200)
        await pg.click('.mchip[data-view=general]'); await pg.wait_for_timeout(300)
        ins = await pg.locator('#insp').inner_text()
        check('Sélecteur 6 positions' in ins and 'Les 6 positions sont les boutons' in ins, 'general settings: 6-position card')
        # a footer menu or a second group: refused
        await pg.keyboard.press('Control+,'); await pg.wait_for_timeout(300); await pg.evaluate(paths.UNFOLD); await pg.click('text=Afficher le texte du fichier'); await pg.wait_for_timeout(300)
        t = await pg.input_value('#textview textarea')
        await pg.fill('#textview textarea', t + '\n[FOOTER_MENU]\nSWITCH = SF_\nGROUP = SW1 : MOMENTARY\nSW1 = p, PREV, PAGE_PREV, YELLOW, -\n')
        await pg.click('text=Appliquer ce texte'); await pg.wait_for_timeout(400)
        await pg.click('#bCheck'); await pg.wait_for_timeout(400)
        check('pas de menu Footer' in await pg.locator('#drawer').inner_text(), 'Footer menu refused with 6 positions')
        check(not errs, 'no page error %r' % errs)
        await b.close()
    print('ui10 OK')

asyncio.run(main())
