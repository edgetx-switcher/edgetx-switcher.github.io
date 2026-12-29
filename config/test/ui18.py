# Official page and "Report a problem": link shown in the tool settings, report dialog in French and
# in English, information copied (versions, browser, log), GitHub opened only on request
import asyncio
from playwright.async_api import async_playwright
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paths
from paths import URL, TINY, launch_args, NO_TOUR

SITE = 'https://edgetx-switcher.github.io/'
NEW = 'https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose'

def check(cond, what):
    if not cond: raise AssertionError(what)
    print('ok -', what)

async def run(b, lang):
    fr = lang == 'fr'
    tried, errs = [], []
    ctx = await b.new_context(locale='fr-FR' if fr else 'en-US', viewport={'width': 1280, 'height': 800})
    await ctx.add_init_script('window.__clip = ""; try { Object.defineProperty(navigator, "clipboard", {value:{writeText: async (x) => { window.__clip = x; }}}); } catch (e) {}')
    await ctx.add_init_script(NO_TOUR)
    await ctx.add_init_script('delete window.showOpenFilePicker;')
    if not fr: await ctx.add_init_script("try{localStorage.setItem('etxm.prefs', JSON.stringify({lang:'EN'}))}catch(e){}")
    async def guard(route):
        u = route.request.url
        if u.startswith(('file:', 'data:', 'blob:', 'about:')): await route.continue_()
        else: tried.append(u); await route.abort()
    await ctx.route('**/*', guard)
    pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(URL); await pg.wait_for_timeout(600)
    if not fr and await pg.locator('text=Ouvrir mon fichier').count():
        await pg.evaluate("() => { const s = [...document.querySelectorAll('select')].find(x => [...x.options].some(o => o.value === 'EN')); if (s){ s.value = 'EN'; s.dispatchEvent(new Event('change', {bubbles:true})); } }")
        await pg.wait_for_timeout(500)
    await pg.click('#bTool'); await pg.click('#bSet'); await pg.wait_for_timeout(400); await pg.evaluate(paths.UNFOLD)
    a = pg.locator('#projLinks a')
    check(await a.get_attribute('href') == SITE, '%s: official page link %s' % (lang, SITE))
    check((await a.inner_text()) == 'edgetx-switcher.github.io', '%s: address written short' % lang)
    await pg.evaluate("document.querySelectorAll('#modal details.tset').forEach(d => d.open = false)")
    check(await pg.locator('#privacyNote').is_visible(), '%s: privacy promise shown whatever is folded' % lang); await pg.evaluate(paths.UNFOLD)
    await pg.click('#bReport'); await pg.wait_for_timeout(400)
    body = await pg.locator('.dlg').last.inner_text()
    check(('français ou en anglais' if fr else 'English or French') in body, '%s: report dialog asks for English or French' % lang)
    check(('rien d’autre' if fr else 'nothing else') in body, '%s: says what the copied information contains' % lang)
    await pg.click('.dlg button:has-text("%s")' % ('Copier les informations' if fr else 'Copy the information')); await pg.wait_for_timeout(500)
    clip = await pg.evaluate('window.__clip')
    check('EdgeTX Switcher Config' in clip and 'EdgeTX Switcher 0.' in clip and '--- log' in clip and 'Browser:' in clip, '%s: versions, browser and log copied' % lang)
    check(not tried, '%s: nothing reached the network before "Open GitHub" (%s)' % (lang, ', '.join(tried[:2]) or 'none'))
    async with ctx.expect_page() as np:
        await pg.click('.dlg button:has-text("%s")' % ('Ouvrir GitHub' if fr else 'Open GitHub'))
    newp = await np.value; await newp.wait_for_timeout(300)
    check(any(u.startswith(NEW) for u in tried) or newp.url.startswith(NEW), '%s: "Open GitHub" opens the report page' % lang)
    check(not errs, '%s: no script error: %s' % (lang, errs[:2]))
    await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        await run(b, 'fr'); await run(b, 'en')
        await b.close()
    print('ui18 OK')
asyncio.run(main())
