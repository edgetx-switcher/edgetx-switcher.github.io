"""Cout d'un affichage du widget (instructions Lua) selon le parametrage."""
import os
from harness import Sim
import test_swpage as T
USER = open(os.path.join(T.SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()


def cost(cfg, acts=(), zh=275, n=6):
    s = Sim(T.sd_with(cfg)); s.boot(); s.step(4)
    for a in acts:
        s.press(a) if isinstance(a, int) else s.nav(a)
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, _, _ = T.load_widget(W, m, 480, zh)
    assert w.err is None, w.err
    m.refresh(w, None, None); m.refresh(w, None, None)
    worst = 0
    for _ in range(n):
        s.step(1)
        W.draw.clear()
        _, c = W.count(m.refresh, w, None, None)
        worst = max(worst, c)
    return worst, len(W.draw)


if __name__ == '__main__':
    noetats = USER[:USER.index('\n[STATUS]\n')] + '\n'
    for name, cfg, acts in (('fichier utilisateur, page 1', USER, [2, 6]), ('page 2', USER, ['Ail+', 3, 5]), ('page 3', USER, ['Ail+', 'Ail+', 2, 5]),
                            ('page 1 sans [STATUS]', noetats, [2, 6]), ('page 1 sans ombre', USER.replace('SHADOW        = YES', 'SHADOW        = NO'), [2, 6]),
                            ('page 1 mode FILL', USER.replace('HIGHLIGHT = FRAME', 'HIGHLIGHT = FILL'), [2, 6])):
        c, nd = cost(cfg, acts)
        print('%-30s %5d instructions, %3d appels de dessin' % (name, c, nd))
    s = Sim(T.sd_with(USER)); s.boot(); s.step(60)
    worst = 0
    for i in range(200):
        _, c = s.eng_state.count(s.engine.run)
        s.radio.t += 5
        worst = max(worst, c)
    print('moteur : %d instructions par cycle au pire sur 200 cycles au repos' % worst)
