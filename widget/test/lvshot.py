"""Apercus rendus par le vrai moteur LVGL (formes) : python3 lvshot.py <dossier>"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image
from harness import Sim
from test_swpage import sd_with, load_widget, SD_SRC
import lvrender, render

TOPBAR = 45


def shot(cfg_text, actions, ch=None, zh=275, both=True):
    s = Sim(sd_with(cfg_text))
    s.radio.ch = [0] * 32
    for k, v in (ch or {}).items():
        s.radio.ch[k] = v
    s.boot()
    s.step(4)
    for a in actions:
        s.press(a) if isinstance(a, int) else s.nav(a)
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    w, _, _ = load_widget(W, main, 480, zh)
    assert w.err is None, w.err
    main.refresh(w, None, None)
    W.draw.clear()
    main.refresh(w, None, None)
    img = lvrender.paint(render.background(), W.draw, W._ttf, 0, TOPBAR, 480, zh)
    return img, W, w


if __name__ == '__main__':
    out = sys.argv[1]
    base = open(os.path.join(SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()
    for name, acts in (('p1', [6]), ('p2', ['Ail+', 3, 5]), ('p3', ['Ail+', 'Ail+', 2, 5])):
        img, W, w = shot(base, acts, {4: 1024, 5: 0, 10: -1024})
        img.save(os.path.join(out, 'lv_%s.png' % name))
        img.crop((0, 40, 480, 160)).resize((1440, 360), Image.NEAREST).save(os.path.join(out, 'lv_%s_zoom.png' % name))
    print('ok')
