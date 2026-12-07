"""Figures of the touch mode for the user manual: normal view (hint) and touch active (folded corner, touched
cell), drawn by the widget code and the EdgeTX LVGL engine.   python3 docfigs_touch.py <docs folder>"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import test_touch as T
import lvrender
from docfigs import background          # the TinyWhoop photo, as on the other figures


def shot(W, path):
    img = background()
    img = lvrender.paint(img, list(W.draw), W._ttf, 0, 0, 480, 320)
    img.save(path)


def main(docs):
    for lang in ('FR', 'EN'):
        out = os.path.join(docs, lang, 'img'); os.makedirs(out, exist_ok=True)
        s = T.boot(T.cfg().replace('LANGUAGE     = FR', 'LANGUAGE     = ' + lang))
        W, main_, w, _ = T.full_widget(s)
        T.frame(W, main_, w)
        shot(W, os.path.join(out, 'touch_normal.png'))
        T.frame(W, main_, w, 0)                       # long press: full screen
        for _ in range(40):                           # message gone (engine running)
            s.step(2); T.frame(W, main_, w, 0)
        T.frame(W, main_, w, 0)
        L, G = w.L, w.G
        x, y = G.cx + L.bx[2] + L.bw[2] // 2, G.cy + L.by[2] + L.bh[2] // 2
        T.frame(W, main_, w, W.lua.globals().EVT_TOUCH_FIRST, W.lua.table(x=x, y=y))
        shot(W, os.path.join(out, 'touch_active.png'))
        print(lang, 'ok')


if __name__ == '__main__':
    main(sys.argv[1])
