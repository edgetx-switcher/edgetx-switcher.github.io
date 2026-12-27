"""Mode tactile (TOUCH = ON, widget seul sur toute la vue "App mode") : lecture de [TOPBAR], geometrie
d'EdgeTX, barre du haut et trims dessines par le widget, contenu decale, commandes du toucher et des
touches vers le moteur, verrouillage, cout en instructions. Produit des apercus dans ../out/."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim
from test_swpage import sd_with, load_widget, check, SD_SRC
from render import background
import lvrender

OUT = os.path.join(os.path.dirname(__file__), '..', 'out')
BASE = open(os.path.join(SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()
BAR = """
[TOPBAR]
ZONE = RADIO, 1
ZONE = VALUE, 1, tx-voltage, BAT
ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464
ZONE = PAGE, 1
ZONE = TIME, 1
"""


def cfg(touch='ON', trims='ON', bar=BAR, extra=''):
    t = BASE.replace('[GENERAL]\n', '[GENERAL]\nTOUCH = %s\nTRIMS = %s\n%s' % (touch, trims, extra), 1)
    return t + bar


def boot(text, profile='tx15'):
    s = Sim(sd_with(text), profile=profile)
    s.radio.ch = [0] * 32
    s.boot()
    s.step(4)
    return s


def full_widget(s):
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    lw, lh = s.radio.profile['lcd']
    w, worst, n = load_widget(W, main, lw, lh)
    check(w.err is None, 'widget charge : %r' % w.err)
    settle(W, main, w)
    return W, main, w, worst


def settle(W, main, w):
    # premiers affichages (mise en page de chaque page, pictogrammes) : le message du mode tactile peut
    # s'afficher pendant ce temps, avant que la mise en page soit finie
    k = 0
    while k < 60 and (w.S is None or (w.pre is not None and w.pre <= len(w.cfg.pages) + 1) or w.pq is not None):
        W.count(main.refresh, w, None, None)
        k += 1


def shm_cmd(s):
    return s.radio.shm[12]


def frame(W, main, w, ev=None, ts=None):
    W.draw.clear()
    _, c = W.count(main.refresh, w, ev, ts)
    return c


def paint(W, name):
    img = background()
    img = lvrender.paint(img, list(W.draw), W._ttf, 0, 0, 480, 320)
    os.makedirs(OUT, exist_ok=True)
    img.save(os.path.join(OUT, name))


def test_parse():
    s = boot(cfg())
    check(s.state()['status'] == 0, 'TOUCH, TRIMS et [TOPBAR] acceptes : %r' % s.radio.files_written)
    for bad, what in (('ZONE = CLOCK, 1', 'TOPBAR_TYPE'), ('ZONE = PAGE, 9', 'largeur'), ('ZONE = SWITCH, 2, SC-', 'champs'),
                      ('ZONE = VALUE, 1, tx voltage', 'champs'), ('ZONE = TEXT, 1, UN TEXTE BIEN TROP LONG', 'caract'),
                      ('ZONE = TIMER, 1, 4', 'champs'), ('ZONE = SWITCH, 1, SZ-, ON, -, OFF, -', 'SZ'),
                      ('ZONE = PAGE, 3\nZONE = TIME, 2\nZONE = RADIO, 2', '6 unit')):
        s = boot(cfg(bar='\n[TOPBAR]\n' + bad + '\n'))
        err = ' '.join(s.radio.files_written.values()) if s.radio.files_written else ''
        check(s.state()['status'] != 0 and (what.lower() in err.lower() or what == 'TOPBAR_TYPE'),
              'refuse : %s -> %s' % (bad.replace('\n', ' | '), err.strip()[-110:]))
    s = boot(cfg(touch='OUI'))
    check(s.state()['status'] != 0, 'TOUCH = OUI refuse')
    s = boot(cfg(bar='\n[TOPBAR]\nZONE = PAGE, 1\n[TOPBAR]\n'))
    check(s.state()['status'] != 0, 'deux sections [TOPBAR] refusees')


def test_geometry():
    s = boot(cfg())
    W = s.wid_state
    W.load('/WIDGETS/SwPage/main.lua')
    lib = W.lua.eval('function() return assert(loadScript("/SCRIPTS/SWPAGE/swlib.lua"))() end')()
    c = W.lua.table(trims=True, zones=W.lua.table(W.lua.table(t='RADIO', w=1), W.lua.table(t='VALUE', w=1),
                                                     W.lua.table(t='SWITCH', w=2), W.lua.table(t='PAGE', w=1),
                                                     W.lua.table(t='TIME', w=1)))
    G = lib.appGeom(c, 480, 320)
    zs = [tuple(G.z[i][j] for j in range(1, 5)) for i in range(1, 6)]
    check(zs == [(48, 3, 70, 39), (120, 3, 70, 39), (192, 3, 142, 39), (336, 3, 70, 39), (408, 3, 70, 39)], 'zones de la barre : %r' % zs)
    check((G.cx, G.cy, G.cw, G.ch) == (25, 53, 430, 242), 'zone du contenu avec trims : %r' % ((G.cx, G.cy, G.cw, G.ch),))
    check((G.icon, G.bar, G.hw) == (17, 7, 177), 'trims : %r' % ((G.icon, G.bar, G.hw),))
    c.trims = False
    G = lib.appGeom(c, 480, 320)
    check((G.cx, G.cy, G.cw, G.ch) == (0, 45, 480, 275), 'sans trims : la zone d\'un ecran 1 x 1')
    check([lib.topbarUnits(x) for x in (320, 480, 800)] == [5, 6, 7], 'unites de la barre par largeur')


def test_widget():
    s = boot(cfg())
    R = s.radio
    W, main, w, worst = full_widget(s)
    c = frame(W, main, w)
    c = frame(W, main, w)
    check(w.G is not None and w.Z.w == 430 and w.Z.h == 242, 'mode tactile : zone du contenu 430 x 242')
    tx = [d[3] for d in W.draw if d[0] == 'text']
    check('1/5' in tx and 'AUDIO ON' in tx and '18:42' in tx and '7.9V' in tx and 'BAT' in tx, 'barre du haut : %r' % tx[:12])
    check(any('Appui long' in t for t in tx), 'indication : appui long = tactile')
    fills = [d for d in W.draw if d[0] == 'fill']
    check(fills[0][1:5] == (0, 0, 480, 45), 'fond de la barre du haut : %r' % (fills[0][1:5],))
    # contenu : rien au-dessus de la barre ni dans les trims lateraux, sauf la barre, les trims et le message
    cells = [d for d in W.draw if d[0] == 'text' and d[3] in ('PWR1', 'PID1', 'DISARMED', 'ANGLE')]
    check(cells and all(d[2] >= 53 and 25 <= d[1] < 455 for d in cells), 'contenu dans la zone des widgets : %r' % [(d[1], d[2]) for d in cells])
    paint(W, 'tactile_normal.png')
    worst_draw = 0
    for _ in range(5):
        worst_draw = max(worst_draw, frame(W, main, w))
    check(worst_draw < 9500, 'affichage en mode tactile : %d instructions (limite 20000)' % worst_draw)
    print('   mode tactile, affichage : %d instructions' % worst_draw)
    # SC au milieu : AUDIO OFF
    R.set_sw('SC-', True)
    frame(W, main, w)
    check('AUDIO OFF' in [d[3] for d in W.draw if d[0] == 'text'], 'zone SWITCH : AUDIO OFF quand SC au milieu')
    R.set_sw('SC-', False)
    # trims : T1 (ailerons en mode 2) a +60
    R.trim['trim-ail'] = 60
    frame(W, main, w)
    sq = [d for d in W.draw if d[0] == 'fill' and d[3] == 17 and d[4] == 17]
    check(len(sq) == 4, 'quatre curseurs de trims : %r' % [d[1:3] for d in sq])
    t1 = [d for d in sq if d[2] == 303 and d[1] > 240]
    check(t1 and t1[0][1] > 303 + 80 - 4, 'T1 deplace vers la droite : %r' % (t1,))

    # plein ecran (appui long) : evenements recus
    c = frame(W, main, w, 0)
    tx = [d[3] for d in W.draw if d[0] == 'text']
    check(any('Tactile activ' in t for t in tx), 'message : tactile active')
    check(any(d[0] == 'tri' for d in W.draw), 'coin replie dans la case du numero de page')
    paint(W, 'tactile_actif.png')
    L, G = w.L, w.G
    st0 = s.state()
    x, y = G.cx + L.bx[2] + L.bw[2] // 2, G.cy + L.by[2] + L.bh[2] // 2
    frame(W, main, w, W.lua.globals().EVT_TOUCH_FIRST, W.lua.table(x=x, y=y))
    check(any(d[0] == 'rect' and d[6] == 3 for d in W.draw), 'case touchee surlignee')
    paint(W, 'tactile_appui.png')
    frame(W, main, w, W.lua.globals().EVT_TOUCH_BREAK, W.lua.table(x=0, y=0))
    c0 = shm_cmd(s)
    frame(W, main, w, W.lua.globals().EVT_TOUCH_TAP, W.lua.table(x=x, y=y, tapCount=1))
    check(shm_cmd(s) != c0 and shm_cmd(s) % 16 == 2, 'appui sur SW2 envoye : %d' % shm_cmd(s))
    check(R.haptics, 'vibration a l\'appui')
    # dessin retenu : EdgeTX compte deux ou trois fois le meme appui sur un objet cree en plein ecran ; un seul est envoye
    two, ev, sent = main.st.lua.globals(), W.lua.globals(), []
    keep, two.setShmVar = two.setShmVar, lambda i, v: sent.append((i, v))
    at = lambda n: main.st.lua.table(x=x, y=y, tapCount=n)
    for turn in (1, 2):
        main.m.refresh(main.sw, ev.EVT_TOUCH_FIRST, at(0))
        for n in (1, 2, 3):
            main.m.refresh(main.sw, ev.EVT_TOUCH_TAP, at(n))
        check(len([q for q in sent if q[0] == 13]) == turn, 'un doigt pose %d fois : %r' % (turn, sent))
    two.setShmVar = keep
    s.step(3)
    st1 = s.state()
    check(st1['mask'] != st0['mask'], 'le moteur a traite l\'appui : %r -> %r' % (st0, st1))
    # glissement vers la gauche : page suivante ; touches PAGE et molette
    frame(W, main, w, W.lua.globals().EVT_TOUCH_SLIDE, W.lua.table(x=300, y=150, swipeLeft=True))
    s.step(3)
    check(s.state()['page'] == 2, 'glissement : page 2')
    frame(W, main, w, W.lua.globals().EVT_VIRTUAL_NEXT_PAGE)
    s.step(3)
    check(s.state()['page'] == 3, 'PAGE> : page 3')
    frame(W, main, w, W.lua.globals().EVT_VIRTUAL_PREV)
    s.step(3)
    check(s.state()['page'] == 2, 'molette : page 2')
    # touche SYS : sortie du plein ecran demandee
    frame(W, main, w, W.lua.globals().EVT_SYS_FIRST)
    check(W.exits == 1, 'SYS : sortie du plein ecran')
    # retour au mode normal : message
    frame(W, main, w)
    check(any('Tactile d' in d[3] for d in W.draw if d[0] == 'text'), 'message : tactile desactive')
    # une seule commande par geste, aucune commande sans plein ecran
    c1 = shm_cmd(s)
    frame(W, main, w, None, W.lua.table(x=x, y=y))
    check(shm_cmd(s) == c1, 'hors plein ecran : aucune commande')


def test_lock():
    s = boot(cfg())
    R = s.radio
    W, main, w, _ = full_widget(s)
    frame(W, main, w)
    frame(W, main, w, 0)
    # cadenas ferme (demarrage) + drone arme (CH5 > 50) : radio verrouillee
    R.ch[4] = 1024
    s.step(4)
    check((R.shm[14] >> 23) & 1 == 1, 'radio verrouillee')
    st0 = s.state()
    L, G = w.L, w.G
    x, y = G.cx + L.bx[1] + 10, G.cy + L.by[1] + 10
    c0 = shm_cmd(s)
    e0 = W.exits
    frame(W, main, w, W.lua.globals().EVT_TOUCH_TAP, W.lua.table(x=x, y=y, tapCount=1))
    frame(W, main, w, W.lua.globals().EVT_TOUCH_SLIDE, W.lua.table(x=300, y=150, swipeLeft=True))
    frame(W, main, w, W.lua.globals().EVT_VIRTUAL_NEXT_PAGE)
    frame(W, main, w, W.lua.globals().EVT_VIRTUAL_PREV_PAGE)
    check(shm_cmd(s) == c0, 'verrouillee : ni appui, ni glissement, ni touche PAGE envoyes')
    frame(W, main, w, W.lua.globals().EVT_SYS_FIRST)
    check(W.exits == e0 and w.full, 'verrouillee : le widget reste en plein ecran, aucune touche ne le fait sortir')
    check(w.tp is None, 'verrouillee : aucun surlignage')
    s.step(3)
    check(s.state()['page'] == st0['page'], 'verrouillee : la page ne change pas')
    # commandes ecrites directement : ignorees par le moteur, et non rejouees au deverrouillage
    for code in (1, 8, 7):
        R.shm[12] = (shm_cmd(s) // 16 + 1) * 16 + code
        s.step(3)
    check(s.state()['page'] == st0['page'] and s.state()['mask'] == st0['mask'], 'moteur : appui et pages ignores')
    R.ch[4] = -1024
    s.step(4)
    check((R.shm[14] >> 23) & 1 == 0, 'deverrouillee')
    check(s.state()['page'] == st0['page'] and s.state()['mask'] == st0['mask'], 'deverrouillage : rien de rejoue')
    R.shm[12] = (shm_cmd(s) // 16 + 1) * 16 + 8
    s.step(3)
    check(s.state()['page'] != st0['page'], 'deverrouillee : la commande de page agit de nouveau')


def test_off_and_normal_layout():
    # TOUCH = OFF : rien ne change, meme en plein ecran
    s = boot(cfg(touch='OFF'))
    W, main, w, _ = full_widget(s)
    frame(W, main, w)
    frame(W, main, w)
    check(w.G is None and not any(d[0] == 'fill' and d[1:5] == (0, 0, 480, 45) for d in W.draw), 'TOUCH = OFF : pas de barre dessinee')
    # TOUCH = ON mais vue 1 x 1 avec la barre d'EdgeTX : affichage habituel, sans message
    s = boot(cfg())
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    w, _, _ = load_widget(W, main, 480, 275)
    settle(W, main, w)
    frame(W, main, w)
    frame(W, main, w)
    tx = [d[3] for d in W.draw if d[0] == 'text']
    check(w.G is None and not any('Appui long' in t for t in tx) and 'PWR1' in tx, 'vue 1 x 1 habituelle : inchangee')
    # sans trims : contenu sous la barre, sur toute la largeur
    s = boot(cfg(trims='OFF'))
    W, main, w, _ = full_widget(s)
    frame(W, main, w)
    frame(W, main, w)
    check(w.Z.w == 480 and w.Z.h == 275 and not any(d[0] == 'fill' and d[3] == 17 and d[4] == 17 for d in W.draw), 'sans trims')
    # sans [TOPBAR] : barre par defaut
    s = boot(cfg(bar=''))
    W, main, w, _ = full_widget(s)
    frame(W, main, w)
    frame(W, main, w)
    tx = [d[3] for d in W.draw if d[0] == 'text']
    check('1/5' in tx and '18:42' in tx, 'barre par defaut : %r' % tx[:6])


def test_other_screens():
    for prof, wh in (('t18h7', (480, 272)), ('gx10', (320, 240)), ('tx16smk3', (800, 480))):
        s = boot(cfg(bar='\n[TOPBAR]\nZONE = RADIO, 1\nZONE = PAGE, 1\nZONE = TIME, 1\n'), prof)
        check(s.state()['status'] == 0, '%s : charge (%r)' % (prof, s.radio.files_written))
        W, main, w, _ = full_widget(s)
        frame(W, main, w)
        c = frame(W, main, w)
        check(w.G is not None and c < 12000, '%s : mode tactile, %d instructions' % (prof, c))
        print('   %s : contenu %d x %d, %d instructions' % (prof, w.Z.w, w.Z.h, c))


if __name__ == '__main__':
    for f in (test_parse, test_geometry, test_widget, test_lock, test_off_and_normal_layout, test_other_screens):
        print(f.__name__)
        f()
    print('TOUCH OK')
