"""Simple drawings for the "Installing" part of the editor manual (no brand, no logo, generic browser and phone):
    python3 tools/install_figs.py <docs folder>    (writes <docs>/FR/img/install_*.jpg and <docs>/EN/img/install_*.jpg)"""
import asyncio, base64, os, sys
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'test'))
from paths import launch_args
ICON = 'data:image/png;base64,' + base64.b64encode((ROOT / 'tools' / 'app_template' / 'icon-192.png').read_bytes()).decode()

T = {
 'FR': dict(addr='adresse de l’éditeur', newtab='Nouvel onglet', bookm='Favoris', hist='Historique', install='Installer l’application', addhome='Ajouter à l’écran d’accueil',
            share='Partager', copy='Copier', addhs='Sur l’écran d’accueil', fav='Ajouter aux favoris', editor_install='Installer l’application',
            ss_t='Windows a protégé votre ordinateur', ss_b='Microsoft Defender SmartScreen a empêché le démarrage d’une application non reconnue.', ss_more='Informations complémentaires',
            ss_app='Application :', ss_run='Exécuter quand même', ss_no='Ne pas exécuter', app='Switcher Config', step1='1', step2='2', open='Ouvrir mon fichier'),
 'EN': dict(addr='editor address', newtab='New tab', bookm='Bookmarks', hist='History', install='Install app', addhome='Add to Home screen',
            share='Share', copy='Copy', addhs='Add to Home Screen', fav='Add Bookmark', editor_install='Install the app',
            ss_t='Windows protected your PC', ss_b='Microsoft Defender SmartScreen prevented an unrecognised app from starting.', ss_more='More info',
            ss_app='App:', ss_run='Run anyway', ss_no='Don’t run', app='Switcher Config', step1='1', step2='2', open='Open my file'),
}
CSS = """*{box-sizing:border-box}body{margin:0;background:#fff;font:16px/1.3 'Segoe UI',Roboto,Arial,sans-serif;color:#222}
.ring{position:absolute;border:4px solid #E53935;border-radius:14px;box-shadow:0 0 0 3px rgba(229,57,53,.18)}
.num{position:absolute;width:34px;height:34px;border-radius:50%;background:#E53935;color:#fff;font-weight:700;font-size:19px;display:grid;place-items:center}
.phone{position:absolute;width:300px;height:600px;border-radius:38px;background:#1d1f23;padding:14px}
.scr{position:relative;width:100%;height:100%;border-radius:26px;overflow:hidden;background:#f3f4f6}
.bar{height:52px;background:#fff;border-bottom:1px solid #ddd;display:flex;align-items:center;gap:8px;padding:0 10px}
.url{flex:1;height:34px;border-radius:17px;background:#eef0f3;display:flex;align-items:center;padding:0 12px;color:#555;font-size:14px}
.dots{width:28px;text-align:center;font-size:24px;line-height:1;color:#444}
.page{padding:14px}.blk{height:16px;border-radius:6px;background:#d9dde3;margin:10px 0}.rad{height:150px;border-radius:14px;background:#14324f;margin-top:14px}
.menu{position:absolute;right:8px;top:48px;width:230px;background:#fff;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.25);padding:6px 0}
.menu div{padding:12px 16px;font-size:15px}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:18px 18px 0 0;box-shadow:0 -4px 20px rgba(0,0,0,.2);padding:10px 0 18px}
.sheet div{padding:13px 20px;font-size:15px;border-bottom:1px solid #eee;display:flex;justify-content:space-between}
.tabbar{position:absolute;left:0;right:0;bottom:0;height:56px;background:#fff;border-top:1px solid #ddd;display:flex;justify-content:space-around;align-items:center;color:#1a73e8;font-size:22px}
.win{position:absolute;border-radius:10px;overflow:hidden;box-shadow:0 6px 30px rgba(0,0,0,.25);background:#fff}
.btn{display:inline-block;padding:8px 14px;border-radius:8px;border:1px solid #9aa4b2;font-size:15px}
"""
def share_svg(): return '<svg width="22" height="26" viewBox="0 0 22 26"><path d="M11 2v15M5 8l6-6 6 6" fill="none" stroke="#1a73e8" stroke-width="2.4"/><path d="M3 12v12h16V12" fill="none" stroke="#1a73e8" stroke-width="2.4"/></svg>'
def inst_svg(): return '<svg width="22" height="22" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="#444" stroke-width="2"/><path d="M12 7v6M9 10l3 3 3-3M8 20h8" fill="none" stroke="#444" stroke-width="2"/></svg>'

def figs(t):
    return {
'install_android': (720, 640, f"""
<div class="phone" style="left:40px;top:20px"><div class="scr"><div class="bar"><div class="url">🔒 {t['addr']}</div><div class="dots" data-ring="1">⋮</div></div>
<div class="page"><div class="blk" style="width:70%"></div><div class="rad"></div><div class="blk"></div><div class="blk" style="width:60%"></div></div>
<div class="menu"><div>{t['newtab']}</div><div>{t['bookm']}</div><div>{t['hist']}</div><div data-ring="2"><b>{t['install']}</b></div><div>{t['addhome']}</div></div></div></div>
<div class="phone" style="left:420px;top:20px"><div class="scr" style="background:linear-gradient(#3b5b7a,#22384d)">
<div data-ring="3" style="position:absolute;left:30px;top:60px;width:80px;text-align:center;color:#fff;font-size:12px;padding:4px"><img src="{ICON}" style="width:60px;height:60px;border-radius:14px"><br>{t['app']}</div></div></div>"""),
'install_iphone': (720, 640, f"""
<div class="phone" style="left:40px;top:20px"><div class="scr"><div class="bar" style="justify-content:center"><div class="url" style="justify-content:center">🔒 {t['addr']}</div></div>
<div class="page"><div class="blk" style="width:70%"></div><div class="rad"></div></div>
<div class="sheet" style="bottom:56px"><div>{t['copy']}<span>⧉</span></div><div>{t['fav']}<span>☆</span></div><div data-ring="2"><b>{t['addhs']}</b><span>⊞</span></div></div>
<div class="tabbar"><span>‹</span><span>›</span><span data-ring="1" style="padding:4px 8px">{share_svg()}</span><span>▢</span><span>⧉</span></div></div></div>
<div class="phone" style="left:420px;top:20px"><div class="scr" style="background:linear-gradient(#3b5b7a,#22384d)">
<div data-ring="3" style="position:absolute;left:30px;top:60px;width:80px;text-align:center;color:#fff;font-size:12px;padding:4px"><img src="{ICON}" style="width:60px;height:60px;border-radius:14px"><br>{t['app']}</div></div></div>"""),
'install_desktop': (900, 380, f"""
<div class="win" style="left:30px;top:24px;width:840px;height:330px">
<div style="height:46px;background:#e8eaed;display:flex;align-items:center;gap:10px;padding:0 14px"><span style="color:#888">● ● ●</span>
<div class="url" style="background:#fff">🔒 {t['addr']}</div><span data-ring="1" style="padding:2px 4px">{inst_svg()}</span><span class="dots">⋮</span></div>
<div style="height:56px;background:#0f1d2b;display:flex;align-items:center;gap:10px;padding:0 14px;color:#fff"><b>EdgeTX Switcher Config</b>
<span style="flex:1"></span><span class="btn" style="color:#fff;border-color:#4b6a8a">{t['open']}</span><span data-ring="1" class="btn" style="color:#fff;background:#1565C0;border-color:#1565C0">⬇ {t['editor_install']}</span></div>
<div style="padding:20px;background:#121519;height:228px"><div class="rad" style="width:330px;margin:0"></div></div></div>"""),
'install_smartscreen': (900, 400, f"""
<div class="win" style="left:20px;top:20px;width:420px;height:360px;background:#2b6cb0;color:#fff;padding:22px">
<div style="font-size:24px;font-weight:600;line-height:1.2">{t['ss_t']}</div><div style="margin-top:14px;font-size:14px">{t['ss_b']}</div>
<div style="margin-top:12px;font-size:14px"><span data-ring="1" style="text-decoration:underline">{t['ss_more']}</span></div>
<div style="position:absolute;right:20px;bottom:20px"><span class="btn" style="background:#fff;color:#222;border:0">{t['ss_no']}</span></div></div>
<div style="position:absolute;left:446px;top:180px;font-size:34px;color:#E53935">➜</div>
<div class="win" style="left:480px;top:20px;width:400px;height:360px;background:#2b6cb0;color:#fff;padding:22px">
<div style="font-size:24px;font-weight:600;line-height:1.2">{t['ss_t']}</div><div style="margin-top:14px;font-size:14px">{t['ss_b']}</div>
<div style="margin-top:12px;font-size:14px">{t['ss_app']} Start EdgeTX Switcher Config (Windows).bat</div>
<div style="position:absolute;right:20px;bottom:20px;display:flex;gap:10px"><span data-ring="2" class="btn" style="background:#fff;color:#222;border:0">{t['ss_run']}</span><span class="btn" style="background:#fff;color:#222;border:0">{t['ss_no']}</span></div></div>"""),
    }

async def main(docs):
    async with async_playwright() as p:
        b = await p.chromium.launch(**launch_args())
        for lang, t in T.items():
            out = Path(docs) / lang / 'img'; out.mkdir(parents=True, exist_ok=True)
            for name, (w, hgt, body) in figs(t).items():
                pg = await b.new_page(viewport={'width': w, 'height': hgt}, device_scale_factor=1.5)
                await pg.set_content(f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{body}</body></html>')
                await pg.evaluate('''() => { for (const e of document.querySelectorAll('[data-ring]')){ const r = e.getBoundingClientRect(), pad = 6;
                  const ring = document.createElement('div'); ring.className = 'ring'; Object.assign(ring.style, {left:(r.left - pad) + 'px', top:(r.top - pad) + 'px', width:(r.width + 2 * pad) + 'px', height:(r.height + 2 * pad) + 'px'});
                  const n = document.createElement('div'); n.className = 'num'; n.textContent = e.dataset.ring;
                  Object.assign(n.style, {left:Math.max(2, r.left - pad - 20) + 'px', top:Math.max(2, r.top - pad - 20) + 'px'}); document.body.append(ring, n); } }''')
                await pg.wait_for_timeout(150)
                tmp = out / (name + '.png'); await pg.screenshot(path=str(tmp)); await pg.close()
                from PIL import Image
                Image.open(tmp).convert('RGB').save(out / (name + '.jpg'), quality=86); tmp.unlink()
                print(out / (name + '.jpg'))
        await b.close()
asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else 'docs'))
