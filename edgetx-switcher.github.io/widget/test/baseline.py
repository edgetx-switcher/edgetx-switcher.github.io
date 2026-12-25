"""Image de reference (formes par le vrai moteur LVGL + textes) d'une serie d'ecrans : sert a prouver
qu'une optimisation ne change aucun pixel.  python3 baseline.py save|check"""
import os, sys, hashlib, pickle
from harness import Sim
import test_swpage as T
import lvrender, render, test_robust

USER = open(os.path.join(T.SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()


def scenes():
    out = []
    for hl in ('FRAME', 'FILL', 'NO'):
        for name, cfg in (('user', USER.replace('HIGHLIGHT = FRAME', 'HIGHLIGHT = ' + hl)), ('demo', test_robust.demo_cfg(hl))):
            for zw, zh in ((480, 275), (400, 275), (480, 137), (240, 137)):
                s = Sim(T.sd_with(cfg)); s.boot(); s.step(4)
                n = s.state()['n']
                W = s.wid_state
                m = W.load('/WIDGETS/SwPage/main.lua')
                w, _, _ = T.load_widget(W, m, zw, zh)
                assert w.err is None, w.err
                for page in range(1, n + 1):
                    for mask, fault, t in ((0, 0, 1000), (63, 0, 1010), (0b010101, 0b000100, 1025), (0b101010, 0, 1049), (0b000001, 0b100000, 1077)):
                        s.radio.t = t + 5000
                        s.radio.shm[15] += 1
                        s.radio.shm[14] = page + n * 16 + mask * 256 + fault * 16384
                        s.radio.ch = [((page * 7 + mask) % 3 - 1) * 1024] * 32
                        W.draw.clear()
                        m.refresh(w, None, None)
                        W.draw.clear()
                        m.refresh(w, None, None)
                        out.append(('%s %s %dx%d p%d m%d f%d' % (hl, name, zw, zh, page, mask, fault), list(W.draw), W._ttf, zw, zh))
    return out


if __name__ == '__main__':
    res = {}
    for name, draw, ttf, zw, zh in scenes():
        img = lvrender.paint(render.background(), draw, ttf, 0, 0, zw, zh)
        res[name] = hashlib.sha256(img.tobytes()).hexdigest()
    if sys.argv[1] == 'save':
        pickle.dump(res, open('/tmp/baseline.pkl', 'wb'))
        print('%d ecrans de reference enregistres' % len(res))
    else:
        ref = pickle.load(open('/tmp/baseline.pkl', 'rb'))
        diff = [k for k in res if ref.get(k) != res[k]]
        print('%d ecrans compares, %d differents' % (len(res), len(diff)))
        for k in diff[:10]:
            print('  different :', k)
        sys.exit(1 if diff or len(res) != len(ref) else 0)
