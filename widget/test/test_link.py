"""Essais des boutons lies : des boutons hors groupe (pages, menu Footer) qui ont exactement les memes sorties
partagent un seul etat ; un appui sur l'un agit sur tous."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from test_swpage import check
from radios import USER
import test_footer as F

SF = F.SF
boot, state, err, tap = F.boot, F.state, F.err, F.tap
L30, L31 = 29, 30

BASE = USER.replace('SW1 = tst1, TST_1, -,  WHITE,  -', 'SW1 = tst1, VTX, L30,  WHITE,  -').replace(
    'GROUP = SW5 : RADIO\n', 'GROUP = SW5 : RADIO\nGROUP = SW2 : RADIO\n').replace(
    'SW4 = param,', 'SW2 = vtx2,   VTX,              L30,       YELLOW, GREEN, MUTE\nSW4 = param,')


def ftr(s, on):
    s.radio.set_sw(SF, on)
    s.step(2)


def test_link_toggle():
    check(BASE.count('L30') == 2, 'fichier modifie')
    s = boot(BASE)
    check(state(s)['status'] == 0, err(s))
    s.nav('Ail-')                                  # page 5 (TEST)
    check(state(s)['page'] == 5, 'page 5')
    check(not s.radio.ls[L30] and not state(s)['pmask'] & 1, 'au repos : L30 inactif')
    tap(s, 1, 4)
    check(s.radio.ls[L30] is True and state(s)['pmask'] & 1, 'SW1 de la page : L30 actif')
    ftr(s, True)
    check(state(s)['mask'] & 2, 'le bouton lie du Footer (SW2) est actif aussi')
    tap(s, 2, 4)
    check(s.radio.ls[L30] is False and not state(s)['mask'] & 2, 'Footer SW2 : L30 inactif')
    ftr(s, False)
    check(not state(s)['pmask'] & 1, 'le bouton de la page suit')
    # L30 force ailleurs : retabli selon l'etat commun, sans conflit entre les deux boutons
    s.radio.ls[L30] = True
    s.step(30)
    check(s.radio.ls[L30] is False and not state(s)['pmask'] & 1, 'L30 retabli (inactif)')
    tap(s, 1, 4)
    s.step(40)
    check(s.radio.ls[L30] is True and state(s)['pmask'] & 1 and not state(s)['fault'], 'actif, sans defaut')
    # demarrage : etat repris de la sortie, le meme pour les deux
    s2 = F.Sim(F.sd_with(BASE), profile='tx15')
    s2.radio.ls[L30] = True                       # sortie deja active au demarrage (STARTUP = MEMORY)
    s2.boot(); s2.step(4)
    check(state(s2)['status'] == 0, err(s2))
    s2.nav('Ail-')
    check(state(s2)['pmask'] & 1, 'demarrage : le bouton de la page reprend l\'etat de L30')
    ftr(s2, True)
    check(state(s2)['mask'] & 2, 'demarrage : le bouton du Footer aussi')


def test_link_momentary():
    cfg = USER.replace('SW1 = prev,   £P£ARROW_L_ON£P£, PAGE_PREV,', 'SW1 = prev,   £P£ARROW_L_ON£P£, PAGE_PREV L31,').replace(
        'SW6 = next,   £P£ARROW_R_ON£P£, PAGE_NEXT,', 'SW6 = next,   £P£ARROW_R_ON£P£, PAGE_NEXT L31,')
    check(cfg.count('L31') == 2, 'fichier modifie')
    s = boot(cfg)
    check(state(s)['status'] == 0, err(s))
    p0 = state(s)['page']
    ftr(s, True)
    s.radio.push(6)
    s.step(2)
    check(s.radio.ls[L31] is True and state(s)['mask'] & 33 == 33, 'impulsion : SW1 et SW6 actifs, L31 actif')
    check(state(s)['page'] == p0 % 5 + 1, 'une seule page tournee')
    s.step(20)
    check(s.radio.ls[L31] is False and state(s)['mask'] & 33 == 0, 'fin de l\'impulsion pour les deux')
    ftr(s, False)


def test_link_errors():
    for b, msg in (
            # bouton d'un groupe et bouton seul : refus habituel
            (BASE.replace('SW4 = fm-1,     MODVOL_1,     L10,', 'SW4 = fm-1,     MODVOL_1,     L30,'), 'L30 est deja utilise'),
            # sorties differentes
            (BASE.replace('SW2 = vtx2,   VTX,              L30,', 'SW2 = vtx2,   VTX,              L30 L32,'), 'memes sorties'),
            # MOMENTARY et bouton seul
            (BASE.replace('GROUP = SW2 : RADIO\n', 'GROUP = SW2 : MOMENTARY\n'), 'tous MOMENTARY'),
            # variable globale : meme regle
            (BASE.replace('L30,  WHITE', 'GV5=100/0,  WHITE').replace('VTX,              L30,', 'VTX,              GV5=50/0,'), 'memes sorties')):
        s = boot(b)
        check(state(s)['status'] == 1 and msg in err(s), '%s -> %r' % (msg, err(s)))
    # meme variable globale, memes valeurs : accepte
    s = boot(BASE.replace('L30,  WHITE', 'GV5=100/0,  WHITE').replace('VTX,              L30,', 'VTX,              GV5=100/0,'))
    check(state(s)['status'] == 0, 'GV5 partagee : %s' % err(s))


if __name__ == '__main__':
    tests = [v for k, v in sorted(globals().items()) if k.startswith('test_')]
    for t in tests:
        t()
        print('OK  ', t.__name__)
    print('LINK OK')
