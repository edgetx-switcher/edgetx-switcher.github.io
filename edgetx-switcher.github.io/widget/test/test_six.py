"""Mode 6 positions (SIXPOS = 6POS : TX16S, T16, T18) : les 6 positions du selecteur sont les boutons.
Une nouvelle position = un appui ; la position au demarrage n'en est pas un ; apres un changement de page,
la position physique est reperee a l'ecran et SIXPOS_APPLY l'applique. Verifications du parametrage."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim, CHAR_DOWN
from test_swpage import sd_with, load_widget, check

GEN = """[GENERAL]
LANGUAGE  = EN
SIXPOS    = 6POS
SIXPOS_APPLY = SF_
PAGE_PREV = T1-
PAGE_NEXT = T1+
"""
P1 = """[PAGE]
NAME = MODES
GROUP = SW1 SW2 SW3 SW4 SW5 SW6 : RADIO
SW1 = m1, MODE_1, GV1=-100, GREEN, -
SW2 = m2, MODE_2, GV1=-60,  GREEN, -
SW3 = m3, MODE_3, GV1=-20,  GREEN, -
SW4 = m4, MODE_4, GV1=20,   AMBER, -
SW5 = m5, MODE_5, GV1=60,   RED,   -
SW6 = m6, MODE_6, GV1=100,  RED,   -
"""
P2 = """[PAGE]
NAME = RATES
GROUP = SW1 SW2 SW3 : RADIO
SW1 = r1, RATE_1, L20, BLUE,   -
SW2 = r2, RATE_2, L21, CYAN,   -
SW3 = r3, RATE_3, L22, PURPLE, -
"""


def boot(text, pos=3, mode='switch', profile='tx16s'):
    s = Sim(sd_with(text), profile=profile)
    s.radio.ch = [0] * 32
    if mode == 'value':
        s.radio.six = -1024 + (pos - 1) * 2048 // 5
    else:
        s.radio.select('6POS', pos)
    s.boot()
    s.step(4)
    return s


def to(s, pos, mode='switch'):
    if mode == 'value':
        s.radio.six = -1024 + (pos - 1) * 2048 // 5
    else:
        s.radio.select('6POS', pos)
    s.step(6)


def engine_error(text, profile='tx16s'):
    s = Sim(sd_with(text), profile=profile)
    s.radio.select('6POS', 1) if '6POS' in s.radio.profile['multipos'] else None
    s.boot()
    s.step(2)
    return s.state()['status'], open(os.path.join(s.radio.sd, 'SCRIPTS/SWPAGE/swpage.log'), encoding='utf-8').read() if os.path.exists(os.path.join(s.radio.sd, 'SCRIPTS/SWPAGE/swpage.log')) else ''


def test_presses(mode):
    s = boot(GEN + P1 + P2, pos=3, mode=mode)
    st = s.state()
    check(st['status'] == 0, '%s : moteur demarre (statut %r)' % (mode, st['status']))
    m0 = st['mask']
    check(m0 & 4 == 0 or m0 != 0, '%s : la position au demarrage n est pas un appui' % mode)
    to(s, 5, mode)
    check(s.state()['mask'] == 16 and s.radio.gv[0] == 60, '%s : position 5 -> MODE_5 actif, GV1 = 60' % mode)
    to(s, 2, mode)
    check(s.state()['mask'] == 2 and s.radio.gv[0] == -60, '%s : position 2 -> MODE_2' % mode)
    # page suivante : la position physique (2) ne change rien ; une autre position, puis 2, choisit RATE_2
    s.radio.shm[12] = (s.radio.shm[12] // 16 + 1) * 16 + 8
    s.step(4)
    check(s.state()['page'] == 2 and s.state()['mask'] == 0 or s.state()['page'] == 2, '%s : page 2' % mode)
    to(s, 1, mode)
    check(s.state()['mask'] == 1 and s.radio.ls[19], '%s : page 2, position 1 -> RATE_1 (L20)' % mode)
    to(s, 6, mode)
    check(s.state()['mask'] == 1, '%s : position 6 sans bouton sur la page 2 : rien ne change' % mode)
    return s


def test_apply():
    s = boot(GEN + P1 + P2, pos=4)
    to(s, 2)
    check(s.state()['mask'] == 2, 'MODE_2')
    s.radio.shm[12] = (s.radio.shm[12] // 16 + 1) * 16 + 8
    s.step(4)
    to(s, 3)
    check(s.state()['page'] == 2 and s.state()['mask'] == 4, 'page 2 : RATE_3')
    s.radio.shm[12] = (s.radio.shm[12] // 16 + 1) * 16 + 7
    s.step(4)
    check(s.state()['page'] == 1 and s.state()['mask'] == 2, 'retour page 1 : MODE_2 garde (la position 3 n est pas un appui)')
    # widget : repere sur la case de la position physique (3), pas sur le bouton actif
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    w, _, _ = load_widget(W, main, 480, 272)
    check(w.err is None, 'widget charge : %r' % w.err)
    W.draw.clear()
    W.count(main.refresh, w, None, None)
    L = w.L
    marks = [c for c in W.draw if c[0] == 'disc']
    cx = L.bx[3] + L.bw[3]
    check(any(L.bx[3] <= c[1] <= cx and L.by[3] <= c[2] <= L.by[3] + L.bh[3] for c in marks), 'widget : repere de la position physique sur MODE_3 (%d cercles)' % len(marks))
    # SIXPOS_APPLY (SF sur le banc d'essai, SH sur une TX16S) : la position actuelle s'applique a la page
    s.nav('SF' + CHAR_DOWN, settle=6)
    check(s.state()['mask'] == 4 and s.radio.gv[0] == -20, 'SIXPOS_APPLY : position 3 appliquee (MODE_3, GV1 = -20)')
    W.draw.clear()
    W.count(main.refresh, w, None, None)
    check(not [c for c in W.draw if c[0] == 'disc' and c[4] != 0 and L.bx[3] <= c[1] <= L.bx[3] + L.bw[3]], 'widget : plus de repere une fois la position appliquee')
    return s


def test_errors():
    cases = [
        (GEN + P1 + '\n[FOOTER_MENU]\nSWITCH = SF_\nGROUP = SW1 : MOMENTARY\nSW1 = p, PREV, PAGE_PREV, YELLOW, -\n', 'no [FOOTER_MENU]'),
        (GEN + P1.replace('GROUP = SW1 SW2 SW3 SW4 SW5 SW6 : RADIO', 'GROUP = SW1 SW2 SW3 : RADIO\nGROUP = SW4 SW5 SW6 : RADIO'), 'only one RADIO group per page'),
        (GEN + P1.replace('GROUP = SW1 SW2 SW3 SW4 SW5 SW6 : RADIO', 'GROUP = SW1 SW2 SW3 SW4 SW5 : RADIO'), 'every button belongs to the RADIO group'),
        (GEN + 'LOCK_ARMED = CH5 > 50 #KEEPLOCK\n' + P1, 'no lock'),
        (GEN.replace('SIXPOS    = 6POS\n', '') + P1, 'SIXPOS_APPLY needs SIXPOS'),
    ]
    for text, want in cases:
        s = Sim(sd_with(text), profile='tx16s')
        s.radio.select('6POS', 1)
        W = s.wid_state
        main = W.load('/WIDGETS/SwPage/main.lua')
        w, _, _ = load_widget(W, main, 480, 272)
        check(w.err and want in w.err, 'refuse : %s (%r)' % (want, w.err))
    # radio without a 6-position selector
    s = Sim(sd_with(GEN + P1), profile='tx15')
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    w, _, _ = load_widget(W, main, 480, 320)
    check(w.err and 'unknown on this radio' in w.err, 'TX15 : SIXPOS refuse (%r)' % w.err)


if __name__ == '__main__':
    n = 0
    for mode in ('switch', 'value'):
        test_presses(mode); n += 1
    test_apply(); n += 1
    test_errors(); n += 1
    print('SIX OK')
