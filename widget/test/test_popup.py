"""Essais de la fenetre d'information d'un bouton (option POPUP=) : le moteur la demande a chaque
appui (variable partagee 12), le widget l'affiche au-dessus de tout pendant POPUP_TIME (3 s par defaut),
avec le numero de version d'EdgeTX Switcher ; l'action du bouton a lieu en meme temps."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from test_swpage import check, texts
from radios import USER
import test_footer as F

SF = F.SF
boot, state, err, tap = F.boot, F.state, F.err, F.tap
POP = 11                                            # index de la variable partagee 12

TXT = 'Reglages : editeur EdgeTX Switcher Config sur PC'
CFG = USER.replace('TEXT_OFF=£P£PARAM_OFF£P£, MUTE\n', 'TEXT_OFF=£P£PARAM_OFF£P£, MUTE, POPUP=' + TXT + '\n').replace(
    'SW1 = tst1, TST_1, -,  WHITE,  -', 'SW1 = tst1, TST_1, L30,  WHITE,  -, POPUP=Moteur coupe')


def version():
    for line in open(os.path.join(os.path.dirname(__file__), '..', 'sd', 'SCRIPTS', 'SWPAGE', 'swlib.lua'), encoding='utf-8'):
        if line.startswith('M.VERSION'):
            return line.split('"')[1]


def test_parse():
    check(CFG.count('POPUP=') == 2, 'fichier modifie')
    s = boot(CFG)
    check(state(s)['status'] == 0, err(s))
    check(s.radio.shm[POP] == 0, 'demarrage : aucune fenetre demandee')
    for bad, what in (
            (CFG.replace('POPUP=Moteur coupe', 'POPUP=' + 'x' * 61), '60 caract'),
            (CFG.replace('MOMENTARY_TIME = 0.3', 'MOMENTARY_TIME = 0.3').replace('\n[PAGE]\n', '\nPOPUP_TIME = 12\n[PAGE]\n', 1), 'POPUP_TIME'),
            (CFG.replace('\n[PAGE]\n', '\nPOPUP_TIME = 0.2\n[PAGE]\n', 1), 'POPUP_TIME')):
        s = boot(bad)
        check(state(s)['status'] != 0 and what in err(s), 'refuse (%s) : %r' % (what, err(s)[-160:]))
    s = boot(CFG.replace('\n[PAGE]\n', '\nPOPUP_TIME = 5\n[PAGE]\n', 1))
    check(state(s)['status'] == 0, 'POPUP_TIME = 5 accepte : ' + err(s))


def test_engine():
    s = boot(CFG)
    s.nav('Ail-')                                     # page 5 (TEST)
    check(state(s)['page'] == 5, 'page 5')
    tap(s, 1, 4)
    v = s.radio.shm[POP]
    check(v % 16 == 1 and v // 16 >= 1 and s.radio.ls[29] is True, 'page : fenetre demandee (bouton 1) et sortie L30 active : %d' % v)
    tap(s, 1, 4)
    v2 = s.radio.shm[POP]
    check(v2 != v and v2 % 16 == 1 and s.radio.ls[29] is False, 'second appui : nouvelle demande, sortie inactive')
    tap(s, 2, 4)
    check(s.radio.shm[POP] == v2, 'bouton sans POPUP : aucune demande')
    s.radio.set_sw(SF, True)
    s.step(2)
    tap(s, 4, 4)
    v3 = s.radio.shm[POP]
    check(v3 % 16 == 8 + 4, 'Footer SW4 : fenetre demandee (8 + 4) : %d' % v3)
    s.radio.set_sw(SF, False)
    s.step(2)


def test_widget():
    s = boot(CFG)
    W, m, w, _ = F.widget(s, 480, 275)
    s.nav('Ail-')
    s.step(2)
    d, _ = F.frame(W, m, w)
    check(TXT.split()[0] not in ' '.join(texts(W)), 'avant l\'appui : pas de fenetre')
    s.radio.set_sw(SF, True)
    s.step(2)
    tap(s, 4, 4)
    for _ in range(10):                             # mise en page du menu Footer : quelques appels sans dessin
        d, c = F.frame(W, m, w)
        if texts(W):
            break
    tx = ' '.join(texts(W))
    check('Reglages' in tx and 'PC' in tx and ('EdgeTX Switcher ' + version()) in tx, 'fenetre : texte coupe en lignes et version : %r' % tx[-200:])
    check(c < 20000, 'cout d\'un affichage avec la fenetre : %d instructions' % c)
    # au-dessus de tout : ses textes sont les derniers dessines
    last = [x[3] for x in d if x[0] == 'text'][-1]
    check(last == 'EdgeTX Switcher ' + version(), 'dessinee en dernier (au-dessus de tout) : %r' % last)
    # elle disparait apres POPUP_TIME (3 s = 300 centiemes)
    s.step(10)
    F.frame(W, m, w)
    check('Reglages' in ' '.join(texts(W)), 'toujours affichee juste apres')
    s.radio.t += 320
    s.step(2)
    F.frame(W, m, w)
    check(texts(W) and 'Reglages' not in ' '.join(texts(W)) and 'SwPage' not in ' '.join(texts(W)), 'disparue apres 3 s, ecran normal : %r' % texts(W)[:4])
    s.radio.set_sw(SF, False)
    s.step(2)


def test_long_word():
    # un texte sans espace (japonais, chinois) se coupe : il ne depasse jamais de la fenetre
    long = 'W' * 60
    s = boot(CFG.replace('POPUP=' + TXT, 'POPUP=' + long))
    check(state(s)['status'] == 0, 'texte de 60 lettres sans espace accepte : ' + err(s))
    W, m, w, _ = F.widget(s, 480, 275)
    F.frame(W, m, w)
    s.radio.set_sw(SF, True)
    s.step(2)
    tap(s, 4, 4)
    for _ in range(10):
        d, c = F.frame(W, m, w)
        if any(x[0] == 'text' and x[3].startswith('WWW') for x in d):
            break
    lines = [x for x in d if x[0] == 'text' and x[3].startswith('W') and set(x[3]) == {'W'}]
    check(''.join(x[3] for x in lines) == long, 'aucune lettre perdue : %r' % [x[3] for x in lines])
    check(lines and all(x[1] >= 34 + 8 for x in lines), 'texte dans la fenetre : %r' % [x[1] for x in lines])
    check(c < 20000, 'cout de la coupure : %d instructions' % c)
    s.radio.set_sw(SF, False)
    s.step(2)


def test_global_name():
    # un nom d'annonce GLOBAL (reste d'un ancien format) est refuse avec un message clair
    s = boot(USER.replace('SW1 = tst1, TST_1, -,  WHITE,  -', 'SW1 = GLOBAL'))
    check(state(s)['status'] != 0 and 'GLOBAL ne peut pas' in err(s), 'SW1 = GLOBAL refuse : %r' % err(s)[-120:])


if __name__ == '__main__':
    tests = [test_parse, test_engine, test_widget, test_long_word, test_global_name]
    for t in tests:
        t()
    print('POPUP OK')
