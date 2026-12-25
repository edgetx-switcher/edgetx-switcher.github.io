"""Non-regression TX15 : la version courante dessine-t-elle EXACTEMENT comme la 1.6 ?

Compare, primitive par primitive (lcd.drawText, drawFilledRectangle, drawRectangle, drawAnnulus...),
les appels de dessin des deux versions pour les memes fichiers, pages, etats et zones.
  python3 compare_v16.py [dossier sd de la 1.6]
"""
import os, shutil, sys, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim
import test_swpage as T
import test_robust

OLD = sys.argv[1] if len(sys.argv) > 1 else '/tmp/sd_v16'
NEW = os.path.join(os.path.dirname(__file__), '..', 'sd')
USER = open('/mnt/user-data/uploads/9862dd08-TinyWhoop.txt', encoding='utf-8').read()
REF = open(T.FIXTURE, encoding='utf-8').read()


def sd(root, cfg):
    d = tempfile.mkdtemp()
    shutil.copytree(root, d, dirs_exist_ok=True)
    for f in os.listdir(os.path.join(d, 'SCRIPTS', 'SWPAGE')):
        if f.endswith('.txt'):
            os.remove(os.path.join(d, 'SCRIPTS', 'SWPAGE', f))
    open(os.path.join(d, 'SCRIPTS', 'SWPAGE', 'TinyWhoop.txt'), 'w', encoding='utf-8').write(cfg)
    return d


def scenes(root, zones):
    out = {}
    for hl in ('FRAME', 'FILL', 'NONE'):
        for name, cfg in (('user', USER.replace('HIGHLIGHT = FRAME', 'HIGHLIGHT = ' + hl)),
                          ('ref', REF.replace('HIGHLIGHT = FILL', 'HIGHLIGHT = ' + hl)),
                          ('demo', test_robust.demo_cfg(hl))):
            for zw, zh in zones:
                s = Sim(sd(root, cfg)); s.boot(); s.step(4)
                assert s.state()['status'] == 0, s.radio.files_written
                n = s.state()['n']
                W = s.wid_state
                m = W.load('/WIDGETS/SwPage/main.lua')
                w, _, _ = T.load_widget(W, m, zw, zh)
                assert w.err is None, w.err
                for page in range(1, n + 1):
                    for mask, fault, t in ((0, 0, 1000), (63, 0, 1010), (0b010101, 0b000100, 1025), (0b101010, 0, 1049),
                                           (0b000001, 0b100000, 1077), (0b001001, 0, 1060)):
                        s.radio.t = t + 5000
                        s.radio.shm[15] += 1
                        s.radio.shm[14] = page + n * 16 + mask * 256 + fault * 16384
                        s.radio.ch = [((page * 7 + mask) % 3 - 1) * 1024] * 32
                        W.draw.clear()
                        m.refresh(w, None, None)
                        W.draw.clear()
                        m.refresh(w, None, None)
                        out['%s %s %dx%d p%d m%d f%d' % (hl, name, zw, zh, page, mask, fault)] = list(W.draw)
    return out


if __name__ == '__main__':
    bad = 0
    for label, zones in (('zones de 480 px de large (ecrans 480x320 et 480x272)', ((480, 275), (480, 227), (480, 137), (480, 113))),
                         ('zones plus etroites (hors disposition conseillee)', ((400, 275), (240, 137)))):
        a, b = scenes(OLD, zones), scenes(NEW, zones)
        diff = [k for k in a if a[k] != b.get(k)]
        print('%-55s : %d ecrans compares, %d differents' % (label, len(a), len(diff)))
        for k in diff[:6]:
            print('    different :', k)
        if zones[0][0] == 480:
            bad += len(diff)
    sys.exit(1 if bad else 0)
