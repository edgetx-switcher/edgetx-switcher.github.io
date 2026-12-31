import re
"""Tests de la logique SwPage sur banc simule (EdgeTX 2.12 / Lua 5.3)."""
import atexit, os, shutil, sys, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim, Radio, LuaState, CHAR_DOWN, message_of

SD_SRC = os.path.join(os.path.dirname(__file__), '..', 'sd')
FIXTURE = os.path.join(os.path.dirname(__file__), 'fixtures', 'TinyWhoop_ref.txt')


def _ref():
    """Carte SD de reference des tests : les scripts livres, avec le parametrage fige fixtures/TinyWhoop_ref.txt
    (le TinyWhoop.txt livre est celui de l'utilisateur ; il est controle a part, dans test_user_file)."""
    d = tempfile.mkdtemp()
    atexit.register(shutil.rmtree, d, True)
    shutil.copytree(SD_SRC, d, dirs_exist_ok=True)
    shutil.copy(FIXTURE, os.path.join(d, 'SCRIPTS/SWPAGE/TinyWhoop.txt'))
    return d


SD = _ref()
RM_BLUE = (16, 92, 152)
RED, ORANGE, GREEN, AMBER, BLACK = (255, 0, 0), (255, 136, 0), (0, 255, 0), (255, 170, 0), (0, 0, 0)

passed = 0


def _legacy():
    """Carte SD dont le limiteur de gaz passe par les inters logiques L01..L03 (variante bistables)."""
    t = open(os.path.join(SD, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()
    for a_, b_ in (('SW1 = pcent_1, pcent_1, GV1=60  GV2=-40, RED', 'SW1 = pcent_1, pcent_1, L01, RED'),
                   ('SW2 = pcent_2, pcent_2, GV1=80  GV2=-20, ORANGE', 'SW2 = pcent_2, pcent_2, L02, ORANGE'),
                   ('SW3 = pcent_3, pcent_3, GV1=100 GV2=0,   GREEN', 'SW3 = pcent_3, pcent_3, L03, GREEN')):
        assert a_ in t
        t = t.replace(a_, b_)
    import tempfile, shutil
    d = tempfile.mkdtemp()
    atexit.register(shutil.rmtree, d, True)
    shutil.copytree(SD, d, dirs_exist_ok=True)
    open(os.path.join(d, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), 'w', encoding='utf-8').write(t)
    return d


SD_LS = _legacy()


def check(cond, msg):
    global passed
    if not cond:
        raise AssertionError(msg)
    passed += 1


def sd_with(config_text, model='TinyWhoop'):
    """Copie de la carte SD avec un fichier de parametrage different."""
    d = tempfile.mkdtemp()
    atexit.register(shutil.rmtree, d, True)          # copies effacees a la fin de l'essai (place sur le disque)
    shutil.copytree(SD, d, dirs_exist_ok=True)
    for f in os.listdir(os.path.join(d, 'SCRIPTS', 'SWPAGE')):
        if f.endswith('.txt'):
            os.remove(os.path.join(d, 'SCRIPTS', 'SWPAGE', f))
    if config_text is not None:
        # fichier compose a partir du [GENERAL] livre mais sans le cadenas (option LOCK) : les lignes du
        # verrouillage sont retirees (sauf marque #KEEPLOCK, pour les essais d'erreur du verrouillage)
        if ('LOCK_ARMED' in config_text and '#KEEPLOCK' not in config_text
                and not re.search(r'(?m)^SW\d\s*=.*,\s*LOCK\s*(#.*)?$', config_text)):
            config_text = re.sub(r'(?m)^LOCK_(ARMED|TOUCH|TEXT)\s*=.*$', '', config_text)
        # messages en francais (sans accents dans les comparaisons) si le fichier ne choisit pas de langue
        if not re.search(r'(?m)^[ \t]*LANGUAGE[ \t]*=', config_text):
            config_text = config_text + '\n[GENERAL]\nLANGUAGE = FR\n'     # en fin : numeros de ligne inchanges
        with open(os.path.join(d, 'SCRIPTS', 'SWPAGE', model + '.txt'), 'w', encoding='utf-8') as fh:
            fh.write(config_text)
    return d


def ls(sim, *nums):
    return [sim.radio.ls[n - 1] for n in nums]


def leds(sim):
    return [sim.radio.leds.get('SW%d' % i) for i in range(1, 7)]


# ---------------------------------------------------------------------------------------------
def test_default_config():
    s = Sim(SD_LS)
    s.boot()
    check(s.state()['status'] == 0, 'boot : statut OK attendu, erreur = %r' % s.radio.files_written)
    s.step(4)
    st = s.state()
    check(st == dict(page=1, n=2, mask=0b001001, fault=0, status=0), 'etat initial %r' % st)
    check(ls(s, 1, 2, 3, 10, 11, 12) == [True, False, False, True, False, False], 'sorties par defaut')
    check(leds(s) == [RED, RM_BLUE, RM_BLUE, RED, RM_BLUE, RM_BLUE], 'LEDs page 1 : %r' % leds(s))
    check(s.radio.sounds == [], 'aucune annonce a la mise en route')

    # appui SW3 : PCENT_3 actif, PCENT_1 eteint, annonce
    s.press(3)
    check(ls(s, 1, 2, 3) == [False, False, True], 'SW3 -> L03 seul')
    check(s.radio.sounds == ['/SOUNDS/fr/pcent_3.wav'], 'annonce pcent_3 : %r' % s.radio.sounds)
    check(leds(s)[:3] == [RM_BLUE, RM_BLUE, GREEN], 'LED SW3 verte')
    check(s.state()['mask'] == 0b001100, 'masque apres SW3')

    # rappui SW3 : rien ne change, simple rappel vocal
    s.press(3)
    check(ls(s, 1, 2, 3) == [False, False, True], 'rappui SW3 : etat inchange')
    check(s.radio.sounds[-1] == '/SOUNDS/fr/pcent_3.wav' and len(s.radio.sounds) == 2, 'rappel vocal')

    # groupe 2 independant du groupe 1
    s.press(6)
    check(ls(s, 10, 11, 12) == [False, False, True] and ls(s, 3) == [True], 'SW6 -> L12, L03 intact')

    # page suivante : T1 a droite
    s.nav('Ail+')
    st = s.state()
    check(st['page'] == 2 and st['mask'] == 0b000001, 'page 2, ACTV_LED actif par defaut : %r' % st)
    check(s.radio.sounds[-1] == '#2', 'annonce du numero de page')
    check(leds(s) == [GREEN, RM_BLUE, RM_BLUE, BLACK, BLACK, BLACK], 'LEDs page 2 : %r' % leds(s))
    check(ls(s, 1, 2, 3, 10, 11, 12) == [False, False, True, False, False, True], 'page 2 : sorties page 1 conservees')

    # appui SW3 sur la page 2 : STOP_LED, sans toucher a L03
    s.press(3)
    check(s.state()['mask'] == 0b000100, 'STOP_LED actif')
    check(leds(s)[:3] == [RM_BLUE, RM_BLUE, RED], 'LED SW3 rouge sur la page 2')
    check(ls(s, 1, 2, 3) == [False, False, True], 'L03 inchange')
    # SW5 inutilise sur la page 2
    n = len(s.radio.sounds)
    s.press(5)
    check(s.state()['mask'] == 0b000100 and len(s.radio.sounds) == n, 'bouton inutilise ignore')
    check(ls(s, 10, 11, 12) == [False, False, True], 'SW5 page 2 ne touche pas le PID')

    # page suivante : retour cyclique a la page 1, etat retrouve
    s.nav('Ail+')
    st = s.state()
    check(st['page'] == 1 and st['mask'] == 0b100100, 'retour page 1 : %r' % st)
    check(leds(s) == [RM_BLUE, RM_BLUE, GREEN, RM_BLUE, RM_BLUE, GREEN], 'LEDs page 1 retrouvees')
    # page precedente depuis la page 1 : derniere page
    s.nav('Ail-')
    st = s.state()
    check(st['page'] == 2 and st['mask'] == 0b000100, 'page precedente cyclique + memoire page 2 : %r' % st)
    s.nav('Ail-')
    check(s.state()['page'] == 1, 'retour page 1')

    # T1 maintenu : une seule page tournee
    s.radio.set_sw('Ail+', True)
    s.step(20)
    check(s.state()['page'] == 2, 'T1 maintenu = 1 page')
    s.radio.set_sw('Ail+', False)
    s.step(2)
    s.nav('Ail-')

    # muet : SC au milieu
    s.radio.set_sw('SC-', True)
    n = len(s.radio.sounds)
    s.press(1)
    s.nav('Ail+')
    s.nav('Ail-')
    check(len(s.radio.sounds) == n, 'SC au milieu : aucune annonce')
    check(ls(s, 1, 2, 3) == [True, False, False], 'muet : le bouton agit quand meme')
    s.radio.set_sw('SC-', False)


def test_flight_reset_and_persist():
    s = Sim(SD_LS)
    # etat memorise par les inters "Persistant" : PCENT_2 et FM-3
    s.radio.ls[1] = True
    s.radio.ls[11] = True
    s.boot()
    s.step(2)
    check(s.state()['mask'] == 0b100010, 'reprise de l\'etat memorise : %r' % s.state())
    check(s.radio.buf_full_count == 0 and ls(s, 1, 2, 3, 10, 11, 12) == [False, True, False, False, False, True], 'rien a reecrire')

    # "Reinitialiser le vol" : EdgeTX efface tous les inters bistables
    s.radio.ls = [False] * 64
    s.step(1)
    worst = 0
    while ls(s, 2, 12) != [True, True] and worst < 40:
        s.step(1)
        worst += 1
    check(worst <= 3, 'sorties retablies en %d cycles (50 ms chacun)' % worst)
    check(s.state()['fault'] == 0, 'pas de defaut apres retablissement')

    # modification externe d'un inter : le moteur fait autorite
    s.radio.ls[0] = True
    s.step(12)
    check(ls(s, 1, 2, 3) == [False, True, False], 'inter modifie ailleurs : retabli')


def test_non_sticky_fault():
    s = Sim(SD_LS)
    s.radio.ls_sticky[2] = False           # L03 n'est pas un bistable : il n'obeira jamais
    s.boot()
    s.step(4)
    s.press(3, settle=40)
    st = s.state()
    check(st['fault'] == 0b000100, 'defaut signale sur SW3 : %r' % st)
    check(st['mask'] & 0b000100 == 0, 'l\'affichage montre l\'etat reel (inactif)')
    check(leds(s)[2] == RM_BLUE, 'LED SW3 = etat reel')
    writes = len(s.radio.buf)
    s.step(40)
    check(len(s.radio.buf) <= writes + 0 and s.radio.buf_full_count == 0, 'plus de reecriture apres le defaut')
    # un autre bouton du groupe fonctionne et efface le defaut
    s.press(2)
    st = s.state()
    check(st['mask'] & 0b111 == 0b010 and st['fault'] == 0, 'SW2 fonctionne : %r' % st)


def test_buffer_full():
    cfg = """[GENERAL]
PAGE_PREV = Ail-
PAGE_NEXT = Ail+
STARTUP = DEFAULT
[PAGE]
SW1 = a, a, L01 L02 L03 L04, RED, DEFAULT
SW2 = b, b, L05 L06 L07 L08, RED, DEFAULT
SW3 = c, c, L09 L10 L11 L12, RED, DEFAULT
SW4 = d, d, L13 L14 L15 L16, RED, DEFAULT
"""
    s = Sim(sd_with(cfg))
    s.boot()
    check(s.state()['status'] == 0, 'config 16 sorties : %r' % s.radio.files_written)
    s.step(8)
    check(all(s.radio.ls[:16]), '16 inters ecrits malgre le tampon de 8 messages')
    check(s.radio.buf_full_count > 0, 'le tampon a bien ete sature pendant le test')
    check(s.state()['fault'] == 0 and s.state()['mask'] == 0b1111, 'etat final coherent')
    # 2POS : chaque appui inverse
    s.press(2)
    check(not any(s.radio.ls[4:8]) and all(s.radio.ls[:4]), '2POS : SW2 eteint ses 4 sorties')
    check(s.radio.sounds == [], 'pas de son a l\'extinction sans SOUND_OFF')
    s.press(2)
    check(all(s.radio.ls[4:8]) and s.radio.sounds == ['/SOUNDS/fr/b.wav'], '2POS : SW2 rallume')


def test_gv_variant():
    cfg = """[GENERAL]
PAGE_PREV = Ail-
PAGE_NEXT = Ail+
[PAGE]
GROUP = SW1 SW2 SW3 : RADIO
GROUP = SW4 SW5 : EXCLUSIVE
SW1 = pcent_1, pcent_1, GV1=60  GV2=-40, RED
SW2 = pcent_2, pcent_2, GV1=80  GV2=-20, ORANGE
SW3 = pcent_3, pcent_3, GV1=100 GV2=0,   GREEN, DEFAULT
SW4 = bas, bas,  GV3=-100/0, BLUE, SOUND_OFF=basoff
SW5 = haut, haut, GV3=100/0,  BLUE
SW6 = feu, LUMIERE, GV4=1/0 L20, WHITE, BLACK
"""
    s = Sim(sd_with(cfg))
    s.boot()
    check(s.state()['status'] == 0, 'config VG : %r' % s.radio.files_written)
    s.step(2)
    check(s.radio.gv[:4] == [100, 0, 0, 0], 'VG par defaut (bouton DEFAUT) : %r' % s.radio.gv[:4])
    check(s.state()['mask'] == 0b000100, 'PCENT_3 actif par defaut')
    w = s.radio.gv_writes
    s.step(20)
    check(s.radio.gv_writes == w, 'aucune ecriture de VG au repos')

    s.press(1)
    check(s.radio.gv[:2] == [60, -40], 'SW1 -> GV1=60 GV2=-40 (immediat)')
    s.press(2)
    check(s.radio.gv[:2] == [80, -20] and s.state()['mask'] == 0b000010, 'SW2')

    # groupe EXCLUSIVE
    s.press(4)
    check(s.radio.gv[2] == -100 and s.state()['mask'] == 0b001010, 'EXCLUSIVE : SW4 actif')
    s.press(5)
    check(s.radio.gv[2] == 100 and s.state()['mask'] == 0b010010, 'EXCLUSIVE : SW5 remplace SW4')
    s.step(20)
    check(s.radio.gv[2] == 100 and s.state()['fault'] == 0, 'EXCLUSIVE : stable, pas de conflit')
    s.press(5)
    check(s.radio.gv[2] == 0 and s.state()['mask'] == 0b000010, 'EXCLUSIVE : rappui = extinction, valeur OFF')
    s.press(4)
    s.press(4)
    check(s.radio.sounds[-1] == '/SOUNDS/fr/basoff.wav', 'SOUND_OFF')

    # 2POS avec VG + inter logique
    s.press(6)
    check(s.radio.gv[3] == 1 and s.radio.ls[19], '2POS : GV4=1 et L20')
    check(leds(s)[5] == (255, 255, 255), 'couleur ON blanche')
    s.press(6)
    check(s.radio.gv[3] == 0 and not s.radio.ls[19] and leds(s)[5] == BLACK, '2POS eteint : GV4=0, LED noire')

    # VG modifiee ailleurs : retablie
    s.radio.gv[0] = 0
    s.step(10)
    check(s.radio.gv[:2] == [80, -20], 'VG retablie par le moteur')

    # reprise apres extinction : l'etat vient des VG memorisees dans le modele
    r = s.radio
    s2 = Sim(r.sd)
    s2.radio.gv = list(r.gv)
    s2.radio.gv[0:2] = [60, -40]
    s2.boot()
    s2.step(2)
    check(s2.state()['mask'] & 7 == 0b001, 'reprise sur PCENT_1 d\'apres les VG')


def test_counter_mode():
    cfg = open(os.path.join(SD_LS, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read().replace('#PAGE_COUNTER_GV = 9', 'PAGE_COUNTER_GV = 9')
    s = Sim(sd_with(cfg))
    s.radio.gv[8] = 5                       # valeur residuelle au demarrage : ne doit pas tourner de page
    s.boot()
    s.step(2)
    check(s.state()['page'] == 1 and s.state()['status'] == 0, 'compteur : page 1 au demarrage')
    s.radio.gv[8] += 1
    s.step(1)
    check(s.state()['page'] == 2, 'compteur +1')
    s.radio.gv[8] += 3                      # 3 appuis entre deux cycles Lua
    s.step(1)
    check(s.state()['page'] == 1, 'compteur +3 -> page 1 (cyclique)')
    s.radio.gv[8] -= 1
    s.step(1)
    check(s.state()['page'] == 2, 'compteur -1')
    s.radio.gv[8] = 950
    s.step(1)
    check(s.radio.gv[8] == 0, 'compteur recentre avant saturation')
    p = s.state()['page']
    s.radio.gv[8] += 1
    s.step(1)
    check(s.state()['page'] != p, 'compteur fonctionne apres recentrage')


def test_edgetx_group_left_on():
    s = Sim(SD_LS)
    s.boot()
    s.step(4)
    # boutons restes dans un groupe EdgeTX : SW1 s'eteint ET SW2 s'allume dans le meme cycle
    k1, k2 = 'SW1' + CHAR_DOWN, 'SW2' + CHAR_DOWN
    s.radio.set_sw(k1, True)
    s.step(2)                               # (un changement seul = un appui sur SW1, deja actif)
    s.radio.set_sw(k1, False)
    s.radio.set_sw(k2, True)
    s.step(4)
    check(ls(s, 1, 2, 3) == [False, True, False], 'groupe EdgeTX reste actif : le bouton allume l\'emporte')
    s.step(14)
    check(s.radio.sounds == ['/SOUNDS/fr/pcent_2.wav'], 'groupe EdgeTX reste actif : une seule annonce : %r' % s.radio.sounds)


def test_simultaneous_presses():
    # deux boutons appuyes dans le meme cycle de 50 ms : aucun appui n'est perdu, quel que soit
    # l'etat memorise (allume / eteint) des inters physiques au moment de l'appui
    for pre in ((), (1,), (4,), (1, 4), (2, 6)):
        s = Sim(SD_LS)
        s.boot()
        s.step(4)
        for n in pre:
            s.press(n, settle=20)
        n0 = len(s.radio.sounds)
        s.radio.push(1)
        s.radio.push(4)
        s.step(5)
        check(ls(s, 1, 2, 3) == [True, False, False], 'simultane %r : PCENT_1 actif' % (pre,))
        check(ls(s, 10, 11, 12) == [True, False, False], 'simultane %r : FM-1 actif' % (pre,))
        s.step(9)
        check(sorted(s.radio.sounds[n0:]) == ['/SOUNDS/fr/fm-1.wav', '/SOUNDS/fr/pcent_1.wav'], 'simultane %r : 2 annonces : %r' % (pre, s.radio.sounds[n0:]))
        # trois boutons a la fois, dont deux du meme groupe : le groupe FM garde un seul actif
        n0 = len(s.radio.sounds)
        s.radio.push(2)
        s.radio.push(5)
        s.step(20)
        check(ls(s, 1, 2, 3) == [False, True, False] and ls(s, 10, 11, 12) == [False, True, False], 'simultane %r : 2e paire' % (pre,))
        check(sorted(s.radio.sounds[n0:]) == ['/SOUNDS/fr/fm-2.wav', '/SOUNDS/fr/pcent_2.wav'], 'simultane %r : 2e paire annoncee : %r' % (pre, s.radio.sounds[n0:]))


def test_page_sound_and_none():
    """Annonce propre a une page (SOUND), ANNOUNCE_PAGE = NO, bouton retire (SWn = NONE) ;
    la section [GLOBAL] n'existe plus (0.9.1) : refusee comme section inconnue."""
    cfg = """[GENERAL]
PAGE_PREV = Ail-
PAGE_NEXT = Ail+
ANNOUNCE_PAGE = NO
[PAGE]
NAME = UN
SOUND = pageun
GROUP = SW4 SW5 SW6 : RADIO
SW1 = aaa, aaa, L01
SW4 = fm-1, fm-1, L10, RED
SW5 = fm-2, fm-2, L11, AMBER
SW6 = fm-3, fm-3, L12, GREEN
[PAGE]
NAME = DEUX
SW1 = bbb, bbb, -
SW5 = NONE
SW6 = ccc, ccc, -, GREEN
"""
    s = Sim(sd_with(cfg))
    s.boot()
    check(s.state()['status'] == 0, 'config : %r' % s.radio.files_written)
    s.step(4)
    check(s.state()['n'] == 2 and s.state()['mask'] == 0b001000, 'FM-1 par defaut : %r' % s.state())
    s.nav('Ail+')
    check(s.state()['page'] == 2, 'page 2')
    check(leds(s)[4] == BLACK, 'page 2 : SW5 = NONE eteint : %r' % leds(s))
    check('#2' not in s.radio.sounds, 'ANNOUNCE_PAGE = NO')
    s.nav('Ail+')
    check(s.state()['page'] == 1 and s.radio.sounds[-1] == '/SOUNDS/fr/pageun.wav', 'SOUND de page')
    s = Sim(sd_with(cfg + "[GLOBAL]\nSW4 = g\n"))
    s.boot()
    check(s.state()['status'] == 1 and 'section inconnue [GLOBAL]' in s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', ''),
          '[GLOBAL] refusee : %r' % s.radio.files_written)


def test_config_errors():
    cases = [
        (None, 'File missing'),
        ('', 'aucune section [PAGE]'),
        ('[PAGE]\nSW1 = abc, abc, L01\n[PAGE]\nSW2 = def, def, L01 L02\n', 'pour le partager'),
        ('[PAGE]\nGROUP = SW1 SW2 : RADIO\nSW1 = abc, abc, L01\nSW2 = xyz, xyz, L03\n[PAGE]\nSW2 = def, def, L01\n', 'L1 est deja utilise'),
        ('[PAGE]\nSW1 = abcdefghi\n', 'plus de 8 caracteres'),
        ('[PAGE]\nSW1 = abc, abc, L65\n', 'hors limites'),
        ('[PAGE]\nSW1 = abc, abc, GV1=5\n', 'deux valeurs ON/OFF'),
        ('[PAGE]\nSW1 = abc, abc, GV16=5/0\n', 'hors limites'),
        ('[PAGE]\nSW1 = abc, abc, L01, TURQUOISE\n', 'couleur ON inconnue : TURQUOISE'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, TURQUOISE\n', 'couleur ou option inconnue : TURQUOISE'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLUE\n', 'couleur en trop'),
        ('[PAGE]\nSW4 = fm-1, L10, RED\n', 'le 2e champ est le texte affiche'),
        ('[PAGE]\nSW1 = pcent_1, GV1=60  GV2=-40, RED\n', 'le 2e champ est le texte affiche'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, TEXTE=xx\n', "option inconnue : TEXTE=xx"),
        ('[PAGE]\nSW1 = abc, abcdefghi, L01\n', 'texte affiche de plus de 8'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLINK=ACTIVE 0.05\n', 'BLINK = YES, NO'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLINK=INACTIVE 11/1\n', 'BLINK = YES, NO'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLINK=ACTIVE 0\n', 'duree nulle'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLINK=ACTIVE 0,5\n', 'avec un POINT'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLINK=YES\n', 'BLINK=ACTIVE (actif), BLINK=INACTIVE'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLINK=0.5/0.5\n', 'BLINK=ACTIVE (actif), BLINK=INACTIVE'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, GREEN, BLINK=NO 1\n', 'ne prend pas de duree'),
        ('[PAGE]\nSW1 = abc, abc, L01, RED, -, BLINK=INACTIVE\n', 'BLINK=INACTIVE fait clignoter la couleur OFF'),
        ('[GENERAL]\nSOUND_DIR = /SOUNDS/fr/ma_radio/\n[PAGE]\nSW1 = un_nom_de_son_bien_trop_long, ok, L01\n', 'chemin du son trop long'),
        ('[PAGE]\nSW1 = a\n[STATUS]\nS1 = CH5\nS1 = 0, x, X, NONE, , BLINK=YES\n', 'BLINK sans effet'),
        ('[PAGE]\nSW1 = a\n[STATUS]\nS1 = CH5\nS1 = 0, x, X, FILL, RED, CLIGN=1\n', '6e champ non compris'),
        ('[PAGE]\nSW1 = a\n[STATUS]\nS1 = CH5\nS1 = 0, x, X, FILL, RED, BLINK=1, 2\n', 'trop de champs'),
        ('[PAGE]\nGROUP = SW1 SW2 : RADIO\nSW1 = abc\n', "n'est pas defini"),
        ('[PAGE]\nGROUP = SW1 SW2 : TRUC\nSW1 = a\nSW2 = b\n', 'type de groupe = RADIO ou EXCLUSIVE (lu : TRUC)'),
        ('[PAGE]\nGROUP = SW1 SW2\nGROUP = SW2 SW3\nSW1 = a\nSW2 = b\nSW3 = c\n', 'deja dans un groupe'),
        ('[GENERAL]\nPAGE_PREV = Ail-\nPAGE_NEXT = Zzz+\n[PAGE]\nSW1 = a\n[PAGE]\nSW1 = b\n', 'PAGE_NEXT : inter introuvable sur cette radio : Zzz+'),
        ('[GENERAL]\nMUTE = SX-\n[PAGE]\nSW1 = a\n', 'MUTE : inter introuvable'),
        ('[GENERAL]\nTRUC = 1\n[PAGE]\nSW1 = a\n', 'parametre inconnu'),
        ('[TRUC]\n', 'section inconnue'),
        ('SW1 = a\n', 'ligne non comprise'),
        ('[PAGE]\nSW1 = a\nSW1 = b\n', 'defini deux fois'),
        ('[GLOBAL]\nSW1 = a\n', 'section inconnue [GLOBAL]'),
        ('[PAGE]\nSW1 = a, a, GV1=1/0\nSW2 = b, b, GV1=2/0\n', 'pour le partager'),
        ('[PAGE]\nGROUP = SW1 SW2\nSW1 = a, a, GV1=1\nSW2 = b, b, GV1=1\n', 'memes sorties'),
        ('[GENERAL]\nPAGE_COUNTER_GV = 1\n[PAGE]\nSW1 = a, a, GV1=1/0\n', 'PAGE_COUNTER_GV'),
        ('[GENERAL]\nHIGHLIGHT = PINK\n[PAGE]\nSW1 = a\n', 'HIGHLIGHT'),
        ('[PAGE]\nSW1 = a, a, L01 XX\n', 'sortie non comprise'),
        ('[PAGE]\nSW1 = a, a, L01, RED, TRUC=1\n', 'option inconnue'),
    ]
    for text, expect in cases:
        s = Sim(sd_with(text))
        s.boot()
        check(s.state()['status'] == 1, 'erreur attendue pour %r' % text)
        log = s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '')
        check(expect in log, 'message %r attendu, obtenu %r' % (expect, log))
        s.step(5)                           # le moteur continue de battre sans rien faire
        check(s.radio.buf == [] and s.radio.leds == {} and s.radio.gv_writes == 0, 'moteur inactif en erreur')

    # tolerances : BOM, fins de ligne Windows, minuscules, fleches, espaces
    ok = '﻿[general]\r\npage_prev = ail-\r\npage_next=AIL+\r\nmute = !SC↓\r\n\r\n[page]\r\n  sw1=abc , abc,l01,  red \r\n[Page]\r\nSW2 = d-e_f, d-e_f,,00ff00, 0000FF , default\r\n'
    s = Sim(sd_with(ok))
    s.boot()
    check(s.state()['status'] == 0, 'tolerances de saisie : %r' % s.radio.files_written)
    s.step(2)
    s.press(1)
    check(s.radio.sounds == [], '!SC(bas) : muet tant que SC n\'est pas en bas')
    s.radio.set_sw('SC' + CHAR_DOWN, True)
    s.press(1)                              # 2POS : cet appui eteint (pas de son)
    s.press(1)                              # celui-ci rallume
    check(s.radio.sounds == ['/SOUNDS/fr/abc.wav'], 'annonce quand SC est en bas : %r' % s.radio.sounds)
    s.nav('Ail+')
    check(leds(s)[1] == (0, 255, 0), 'couleur hexa + DEFAULT sur un 2POS sans sortie')
    s.press(2)
    check(leds(s)[1] == (0, 0, 255), 'couleur OFF hexa')


def test_no_model_file_other_model():
    s = Sim(SD, model='Autre Drone 5"')
    s.boot()
    log = s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '')
    check('File missing: /SCRIPTS/SWPAGE/Autre_Drone_5_.txt' in log, 'nom de fichier derive du modele : %r' % log)


def test_single_page_no_nav():
    s = Sim(sd_with('[PAGE]\nSW1 = a\n'))
    s.boot()
    check(s.state()['status'] == 0, 'une seule page sans PAGE_PREV/SUIV')
    s.step(2)
    s.press(1)
    check(s.state() == dict(page=1, n=1, mask=1, fault=0, status=0), 'page unique')


def load_widget(W, main, zw, zh):
    """Cree le widget et rafraichit jusqu'a la fin du chargement. Retourne (widget, cout max d'un appel, nb d'appels)."""
    w, worst = W.count(main.create, W.lua.table(x=0, y=0, w=zw, h=zh), W.lua.table())
    n = 0
    while w.st is not None and n < 200:
        _, c = W.count(main.refresh, w, None, None)
        worst = max(worst, c)
        n += 1
    # premiers affichages : tableau d'etat, puis decisions de mise en page de chaque page (une par appel,
    # rien n'est dessine) ; s'arrete au premier dessin ou au premier message
    k = 0
    while w.cfg is not None and k < 400 and (w.S is None or (w.pre is not None and w.pre <= len(w.cfg.pages) + 1)
                                             or w.pq is not None):
        W.draw.clear()
        _, c = W.count(main.refresh, w, None, None)
        worst = max(worst, c)
        n += 1
        k += 1
        if W.draw:
            break
    W.draw.clear()
    return w, worst, n


def texts(W):
    return [d[3] for d in W.draw if d[0] == 'text']


def test_status_rows():
    from harness import FONT_XL, FONT_L, flag2rgb
    s = Sim(SD)
    s.boot()
    check(s.state()['status'] == 0, 'fichier livre avec [STATUS] : %r' % s.radio.files_written)
    s.step(4)
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, c, n = load_widget(W, m, 480, 275)
    check(w.err is None and c < 8000, 'chargement avec [STATUS] : %r, %d instructions' % (w.err, c))

    def show():
        W.draw.clear()
        _, cost = W.count(m.refresh, w, None, None)
        check(cost < 9000, 'refresh avec lignes d\'etat : %d' % cost)
        return texts(W), cost

    R = s.radio
    R.ch = [0] * 32
    R.ch[5] = -1024          # CH6 = -100 : ANGLE
    R.ch[10] = 1024          # CH11 = +100 : AIRM_ON
    show()
    tx, cost = show()
    print('   refresh avec lignes d\'etat : %d instructions' % cost)
    for t in ('DISARMED', 'ANGLE', 'AIRM_ON', 'TORT_OFF', 'BUZZ_OFF', 'PIT_OFF', 'PCENT_1', 'FM-1'):
        check(t in tx, 'etat %s affiche : %r' % (t, tx))
    st = [d for d in W.draw if d[0] == 'text' and d[3] in ('DISARMED', 'ANGLE', 'AIRM_ON', 'TORT_OFF', 'BUZZ_OFF', 'PIT_OFF')]
    check({(d[4] >> 8) & 15 for d in st} == {FONT_XL}, 'lignes d\'etat : tout en 32 px')
    check(all(d[2] >= 275 - 108 - 10 for d in st), 'lignes d\'etat en bas de la zone')
    fills = [d for d in W.draw if d[0] == 'fill' and d[2] >= 160]
    check(fills == [], 'aucune case d\'etat remplie quand tout est sur NO : %r' % fills)
    lab = [d for d in W.draw if d[0] == 'text' and d[3] in ('PCENT_1', 'FM-1')]
    check({(d[4] >> 8) & 15 for d in lab} == {FONT_L}, 'libelles des boutons en 24 px')
    for d in W.draw:
        if True:
            check(in_zone(d, 480, 275), 'trace hors zone %r' % (d,))
    # armement : CH5 = 100 -> ARMED sur fond rouge ; CH6 = 0 -> HORIZON (cadre) ; valeur intermediaire -> la plus proche
    R.ch[4] = 1024
    R.ch[5] = 30
    R.ch[10] = -1024
    tx, _ = show()
    check('ARMED' in tx and 'DISARMED' not in tx and 'HORIZON' in tx and 'AIRM_OFF' in tx, 'etats mis a jour : %r' % tx)
    fills = [d for d in W.draw if d[0] == 'fill' and d[2] >= 160]
    check(len(fills) == 2 and flag2rgb(fills[0][5])[0] > 150 and flag2rgb(fills[0][5])[1] < 20, 'ARMED sur fond rouge : %r' % fills)
    # memes lignes d'etat sur la page 2
    s.nav('Ail+')
    tx, _ = show()
    tx, _ = show()
    check('ARMED' in tx and 'ACTV_LED' in tx, 'lignes d\'etat presentes sur la page 2 : %r' % tx)
    # un texte trop large pour le 32 px : toutes les cases d'etat passent a la taille inferieure
    head = '[PAGE]\nSW1 = a\n[STATUS]\n'
    s2 = Sim(sd_with(head + 'S1 = CH6\nS1 = -100, mdv_angl\nS1 = 0, mdv_horz, OK\nS4 = CH9\n'))
    s2.boot()
    s2.step(2)
    W2 = s2.wid_state
    m2 = W2.load('/WIDGETS/SwPage/main.lua')
    w2, _, _ = load_widget(W2, m2, 480, 275)
    check(w2.err is None, 'etats : %r' % w2.err)
    s2.radio.ch = [0] * 32
    m2.refresh(w2, None, None)
    W2.draw.clear()
    m2.refresh(w2, None, None)
    tx = texts(W2)
    check('OK' in tx and 'DEFAUT' in tx, 'texte de substitution, et DEFAUT pour une case sans valeur : %r' % tx)
    check({(d[4] >> 8) & 15 for d in W2.draw if d[0] == 'text' and d[3] in ('OK', 'DEFAUT')} == {FONT_L}, 'taille commune reduite')
    s2.radio.ch[5] = -1024
    W2.draw.clear()
    m2.refresh(w2, None, None)
    check('MDV_ANGL' in texts(W2), 'sans texte de substitution : nom de l\'annonce en majuscules')
    # erreurs de parametrage
    for text, expect in (('S1 = 100, a\n', 'indiquer d\'abord la voie'), ('S1 = CH40\n', 'voie hors limites'),
                         ('S1 = CH5\nS1 = abc, x\n', 'valeur de voie non comprise'), ('S1 = CH5\nS1 = 0, x, , FILL\n', 'couleur manquante'),
                         ('S1 = CH5\nS1 = 0, x, ABCDEFGHI\n', 'plus de 8 caracteres'), ('S7 = CH5\n', 'S7 depasse le nombre de cases du tableau d\'etat (CELLS = 6)'), ('S13 = CH5\n', 'cases S1 a S12'),
                         ('E1 = CH5\n', 'parametre inconnu : E1'), ('CELLS = 13\n', 'CELLS = nombre entier de 1 a 12'),
                         ('S1 = CH5\nS1 = 0, x, , ROND, RED\n', 'affichage = FILL')):
        s3 = Sim(sd_with(head + text))
        s3.boot()
        check(expect in s3.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', ''), 'erreur [STATUS] %r : %r' % (expect, s3.radio.files_written))


def test_widgets():
    s = Sim(SD_LS)
    s.boot()
    s.step(4)
    W = s.wid_state
    lua = W.lua
    main = W.load('/WIDGETS/SwPage/main.lua')
    top = W.load('/WIDGETS/SwPgNum/main.lua')
    check(main.name == 'SwPage' and top.name == 'SwPgNum', 'noms des widgets')
    w, c, n = load_widget(W, main, 480, 275)
    check(w.err is None and w.cfg is not None, 'chargement sans erreur : %r' % w.err)
    check(c < 8000, 'chargement : %d instructions max par appel (limite firmware 20000)' % c)
    print('   chargement widget : %d appels, %d instructions max par appel (limite 20000)' % (n, c))
    check(W.draw == [], 'rien de dessine pendant le chargement')
    worst = first = 0
    for page in (1, 2):
        W.draw.clear()
        _, c = W.count(main.refresh, w, None, None)      # 1er affichage de la page : calcul des polices
        first = max(first, c)
        tx = texts(W)
        if page == 1:
            for t in ('PCENT_1', 'PCENT_2', 'PCENT_3', 'FM-1', 'FM-2', 'FM-3', '1', '4'):
                check(t in tx, 'page 1 : texte %s affiche (%r)' % (t, tx))
        else:
            for t in ('ACTV_LED', 'BLNK_LED', 'STOP_LED', 'VIDE', '1'):
                check(t in tx, 'page 2 : texte %s affiche (%r)' % (t, tx))
        for d in W.draw:
            if True:
                check(in_zone(d, 480, 275), 'trace hors zone %r' % (d,))
        W.draw.clear()
        _, c = W.count(main.refresh, w, None, None)      # affichages suivants
        worst = max(worst, c)
        s.nav('Ail+')
    check(first < 8000 and worst < 3500, 'refresh : %d puis %d instructions' % (first, worst))
    print('   refresh widget : %d instructions au changement de page, %d ensuite (20 fois par seconde)' % (first, worst))

    # barre de titre
    tw = top.create(lua.table(x=0, y=0, w=70, h=39), lua.table())
    W.draw.clear()
    _, c = W.count(top.refresh, tw, None, None)
    check(texts(W) == ['1/2'], 'barre de titre : %r' % W.draw)
    print('   refresh barre de titre : %d instructions' % c)
    s.nav('Ail+')
    W.draw.clear()
    top.refresh(tw, None, None)
    check(texts(W) == ['2/2'], 'barre de titre page 2')

    # moteur arrete : message au bout de 1,5 s sans battement
    main.refresh(w, None, None)
    s.radio.t += 200
    W.draw.clear()
    main.refresh(w, None, None)
    check(message_of(W.draw).startswith("EdgeTX Switcher n'est pas demarre") and 'swpage' in message_of(W.draw), 'message moteur arrete')
    W.draw.clear()
    top.refresh(tw, None, None)
    check(texts(W) == ['-/-'], 'barre de titre moteur arrete')
    s.step(1)
    W.draw.clear()
    main.refresh(w, None, None)
    check('BLNK_LED' in texts(W), 'reprise des que le moteur bat')

    # bouton dont la sortie n'obeit pas : marque "!" rouge
    s.radio.ls_sticky[1] = False
    s.nav('Ail-')
    s.press(2, settle=40)
    W.draw.clear()
    main.refresh(w, None, None)
    check('!' in texts(W), 'marque de defaut affichee')

    # fichier de parametrage en erreur : message, pas de plantage
    s2 = Sim(sd_with('[PAGE]\nSW1 = abcdefghi\n'))
    s2.boot()
    W2 = s2.wid_state
    m2 = W2.load('/WIDGETS/SwPage/main.lua')
    w2, _, _ = load_widget(W2, m2, 480, 275)
    m2.refresh(w2, None, None)
    check('plus de 8 caracteres' in message_of(W2.draw), 'erreur de parametrage affichee : %r' % message_of(W2.draw))

    # bibliotheque absente : message, pas de plantage
    d = sd_with(open(os.path.join(SD_LS, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read())
    os.remove(os.path.join(d, 'SCRIPTS/SWPAGE/swlib.lua'))
    s4 = Sim(d)
    s4.boot()
    check(s4.state()['status'] == 1 and 'library missing' in s4.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', ''), 'moteur sans bibliotheque')
    W4 = s4.wid_state
    m4 = W4.load('/WIDGETS/SwPage/main.lua')
    w4, _, _ = load_widget(W4, m4, 480, 275)
    m4.refresh(w4, None, None)
    check('library missing' in message_of(W4.draw), 'widget sans bibliotheque')

    # zones de tailles variees et les 3 modes de surbrillance : seuls l'ecran 1 x 1 avec barre de titre
    # (480 x 275) et le plein ecran (480 x 320) affichent le tableau ; toute autre zone affiche un
    # message, et rien d'autre. Aucun plantage, tout reste dans la zone.
    base = open(os.path.join(SD_LS, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()
    for hl in ('FILL', 'FRAME', 'NONE'):
        for size in ('FILL', 'FRAME'):
            cfg = base.replace('HIGHLIGHT = FILL', 'HIGHLIGHT = ' + hl).replace('INDICATOR_STYLE = FILL', 'INDICATOR_STYLE = ' + size)
            d = sd_with(cfg)
            for (zw, zh) in ((480, 275), (480, 320), (480, 137), (480, 91), (480, 274), (479, 275), (240, 137), (800, 200), (120, 40)):
                s3 = Sim(d)
                s3.boot()
                s3.step(2)
                W3 = s3.wid_state
                m3 = W3.load('/WIDGETS/SwPage/main.lua')
                w3, _, _ = load_widget(W3, m3, zw, zh)
                check(w3.err is None, 'chargement %s/%s : %r' % (hl, size, w3.err))
                full = (zw, zh) in ((480, 275), (480, 320))
                for _ in range(2):
                    W3.draw.clear()
                    m3.refresh(w3, None, None)
                    if not full:
                        check(message_of(W3.draw).startswith('Cet ecran est a regler'),
                              'zone %dx%d : message "1 x 1" attendu : %r' % (zw, zh, W3.draw[:3]))
                    else:
                        check(not message_of(W3.draw), 'zone %dx%d %s : message inattendu %r' % (zw, zh, hl, W3.draw[-1:]))
                        check(len(texts(W3)) >= 7, 'zone %dx%d : textes affiches' % (zw, zh))
                    for d_ in W3.draw:
                        check(in_zone(d_, zw, zh), 'zone %dx%d : trace hors zone %r' % (zw, zh, d_))
                    s3.nav('Ail+')


def test_max_config():
    """15 pages x 6 boutons avec sorties et groupes : le pire cas pour les limites d'instructions."""
    lines = ['[GENERAL]', 'PAGE_PREV = Ail-', 'PAGE_NEXT = Ail+', 'ANNOUNCE_PAGE = NO']
    ls = 1
    for p in range(15):
        lines += ['[PAGE]', 'NAME = PAGE%d' % (p + 1), 'GROUP = SW1 SW2 SW3 : RADIO', 'GROUP = SW4 SW5 SW6 : EXCLUSIVE']
        for b in range(1, 7):
            if ls <= 64:
                out = 'L%02d' % ls
                ls += 1
            else:
                out = '-'
            lines.append('SW%d = bt%02d_%d, LIBEL%02d%d, %s, RED, BLUE, BLINK=ACTIVE 0.7/0.3, SOUND_OFF=off   # commentaire' % (b, p, b, p, b, out))
        lines += ['# commentaire'] * 10
    s = Sim(sd_with('\n'.join(lines) + '\n'))
    E = s.eng_state
    eng = E.load('/SCRIPTS/FUNCTIONS/swpage.lua')
    _, c = E.count(eng.init)
    check(s.state()['status'] == 0 and s.state()['n'] == 15, 'config maximale : %r' % s.radio.files_written)
    print('   config maximale (15 pages, 90 boutons, 64 inters) : init moteur %d instructions' % c)
    worst = 0
    for _ in range(40):
        s.radio.t += 5
        s.radio.tick100()
        _, c = E.count(eng.run)
        worst = max(worst, c)
    check(sum(s.radio.ls) == 11 and s.state()['fault'] == 0, 'groupes RADIO initialises (11 ont un inter logique) : %d inters actifs' % sum(s.radio.ls))
    print('   config maximale : cycle moteur %d instructions' % worst)
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    w, c, n = load_widget(W, main, 480, 275)
    check(w.err is None and w.cfg is not None, 'widget config maximale : %r' % w.err)
    check(c < 10000, 'config maximale : %d instructions max par appel du widget (limite 20000)' % c)
    print('   config maximale : widget charge en %d appels, %d instructions max par appel (limite 20000)' % (n, c))
    for _ in range(16):
        s.radio.t += 5
        s.radio.tick100()
        eng.run()
        _, c = W.count(main.refresh, w, None, None)
        check(c < 9000, 'refresh config maximale : %d' % c)
        s.radio.set_sw('Ail+', True); s.radio.t += 5; eng.run()
        s.radio.set_sw('Ail+', False); s.radio.t += 5; eng.run()
    check(s.state()['page'] == 2, '16 pages tournees sur 15 : retour page 2 (%d)' % s.state()['page'])


def test_delivered_config():
    """Le fichier livre : limiteur de gaz par GV1/GV2, PID par L10..L12."""
    s = Sim(SD)
    s.boot()
    check(s.state()['status'] == 0, 'fichier livre : %r' % s.radio.files_written)
    s.step(4)
    check(s.radio.gv[:2] == [60, -40] and ls(s, 10, 11, 12) == [True, False, False], 'etat initial : PCENT_1 et FM-1')
    check(not any(s.radio.ls[:3]), 'L01..L03 ne sont plus utilises')
    s.press(3)
    check(s.radio.gv[:2] == [100, 0] and s.state()['mask'] == 0b001100, 'PCENT_3 : GV1=100 GV2=0')
    s.press(2)
    check(s.radio.gv[:2] == [80, -20], 'PCENT_2 : GV1=80 GV2=-20')
    s.nav('Ail+')
    s.press(1)
    s.press(3)
    check(s.radio.gv[:2] == [80, -20], 'page 2 : VG inchangees')
    s2 = Sim(SD)
    s2.radio.gv[0:2] = [100, 0]
    s2.boot()
    s2.step(2)
    check(s2.state()['mask'] & 7 == 0b100, 'reprise sur PCENT_3 d\'apres les VG memorisees')


def test_announce_delay():
    s = Sim(SD_LS)
    s.boot()
    s.step(4)
    # 3 appuis dans le meme groupe, espaces de 0,4 s : seul le dernier est annonce, 0,6 s apres lui
    s.press(2, settle=8)
    s.press(3, settle=8)
    s.press(1, settle=1)
    check(s.radio.sounds == [], 'rien n\'est dit pendant la serie d\'appuis : %r' % s.radio.sounds)
    s.step(4)
    check(ls(s, 1, 2, 3) == [True, False, False], 'les sorties, elles, suivent chaque appui sans attendre l\'annonce')
    s.step(6)
    check(s.radio.sounds == [], 'toujours rien 0,55 s apres le dernier appui : %r' % s.radio.sounds)
    s.step(2)
    check(s.radio.sounds == ['/SOUNDS/fr/pcent_1.wav'], 'seul le dernier est annonce : %r' % s.radio.sounds)
    s.step(30)
    check(len(s.radio.sounds) == 1, 'une seule annonce')
    # PCENT_2 et FM-3 appuyes en meme temps (groupes differents) : les DEUX sont annonces
    s.radio.push(2)
    s.radio.push(6)
    s.step(14)
    check(sorted(s.radio.sounds[1:]) == ['/SOUNDS/fr/fm-3.wav', '/SOUNDS/fr/pcent_2.wav'], 'groupes differents : deux annonces : %r' % s.radio.sounds)
    # enchainement groupe 1, groupe 2, groupe 1 : la derniere de chaque groupe
    n = len(s.radio.sounds)
    s.press(1, settle=3)
    s.press(4, settle=3)
    s.press(3, settle=15)
    check(sorted(s.radio.sounds[n:]) == ['/SOUNDS/fr/fm-1.wav', '/SOUNDS/fr/pcent_3.wav'], 'derniere annonce de chaque groupe : %r' % s.radio.sounds[n:])
    # pages : delai propre de 0,3 s, seul le dernier numero est dit
    n = len(s.radio.sounds)
    s.nav('Ail+', settle=1)
    s.nav('Ail+', settle=1)
    s.nav('Ail+', settle=3)
    check(s.radio.sounds[n:] == [], 'page : rien avant 0,3 s')
    s.step(2)
    check(s.radio.sounds[n:] == ['#2'], 'pages tournees vite : %r' % s.radio.sounds[n:])
    # delais du fichier livre
    s = Sim(SD)
    s.boot()
    s.step(4)
    s.press(2, settle=11)
    check(s.radio.sounds == [], 'fichier livre : pas d\'annonce avant 0,6 s')
    s.step(2)
    check(s.radio.sounds == ['/SOUNDS/fr/pcent_2.wav'], 'fichier livre : annonce a 0,6 s : %r' % s.radio.sounds)
    # ANNOUNCE_DELAY = 0 : annonce immediate
    cfg = open(os.path.join(SD_LS, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read().replace('ANNOUNCE_DELAY = 0.6', 'ANNOUNCE_DELAY = 0')
    s = Sim(sd_with(cfg))
    s.boot()
    s.step(4)
    s.press(2, settle=1)
    check(s.radio.sounds == ['/SOUNDS/fr/pcent_2.wav'], 'delai nul : %r / %r' % (s.radio.sounds, s.radio.files_written))


def test_v14_label_colors_blink():
    from harness import flag2rgb
    SDU = os.path.join(os.path.dirname(__file__), '..', 'sd')

    def widget(s, zw=480, zh=275):
        W = s.wid_state
        m = W.load('/WIDGETS/SwPage/main.lua')
        w, _, _ = load_widget(W, m, zw, zh)
        check(w.err is None, 'widget : %r' % w.err)
        return W, m, w

    def frame(W, m, w, t=None, s=None):
        if t is not None:
            s.radio.t = t
        W.draw.clear()
        m.refresh(w, None, None)
        return W.draw

    # --- fichier de l'utilisateur, livre : il se charge sans erreur, sur ses 5 pages ---
    s = Sim(SDU)
    s.boot()
    check(s.state()['status'] == 0 and s.state()['n'] == 5, 'fichier utilisateur : %r' % s.radio.files_written)
    s.step(4)
    s.nav('Ail+')
    check(s.state()['page'] == 2, 'page 2')
    W, m, w = widget(s)
    frame(W, m, w)
    L = w.L
    sq, Wd = L.sq, L.W
    x0 = lambda k: L.bx[k]
    x1 = lambda k: L.bx[k] + L.bw[k] - 1
    # groupe SW1..SW4 : retrait a gauche de SW1 et a droite de SW4 seulement
    check(x0(1) == sq + 4, 'SW1 debut de groupe : retrait a gauche (%d)' % x0(1))
    check(x1(3) == Wd - 1, 'SW3 (milieu du groupe, fin de ligne) : pas de retrait a droite (%d)' % x1(3))
    check(x0(4) == sq - 1, 'SW4 (fin du groupe, debut de ligne) : pas de retrait a gauche (%d)' % x0(4))
    cw = (Wd - sq) // 3
    check(x1(4) == sq + cw - 4 - 1, 'SW4 fin de groupe : retrait a droite (%d)' % x1(4))
    check(x0(5) == sq + cw + 4 and x1(6) == Wd - 1 - 4, 'groupe SW5 SW6 : retraits a ses deux bouts')
    tx = texts(W)
    check('ROLL_LED' in tx and 'FASTM_OF' in tx, 'textes de la page 2 : %r' % tx)
    # groupe SW1..SW4 qui passe a la ligne : pointilles a droite de SW3 et a gauche de SW4
    check(L.rs[3] == 1 and L.ls[4] == 1 and not L.rr[3] and not L.rl[4], 'SW3/SW4 : cotes de passage a la ligne en pointilles')
    pts = [d_ for d_ in W.draw if d_[0] == 'fill' and d_[3] == 2 and d_[4] <= 4]
    check(any(d_[1] == x1(3) - 1 and L.by[3] < d_[2] < L.by[3] + L.bh[3] for d_ in pts), 'points a droite de SW3')
    check(any(d_[1] == x0(4) and L.by[4] < d_[2] < L.by[4] + L.bh[4] for d_ in pts), 'points a gauche de SW4')
    check(L.rr[4] and L.rl[1] and L.rl[5] and L.rr[6], 'arrondis aux vrais debuts et fins de groupe')

    # --- texte affiche distinct de l'annonce, couleur OFF, clignotement ---
    cfg = """[GENERAL]
HIGHLIGHT = FRAME
[PAGE]
GROUP = SW4 SW5 SW6 : RADIO
SW1 = son_a, AFFICHE, -, RED, GREEN, BLINK=ACTIVE 0.7/0.3
SW4 = fm-1, modev_1, L10, RED, GREEN
SW5 = fm-2, modev_2, L11, AMBER, -
SW6 = fm-3, modev_3, L12, GREEN, BLUE, BLINK=ACTIVE
SW3 = son_c, LOW, -, RED, CYAN, BLINK=INACTIVE 0.2/0.2
SW2 = son_b, , -, BLUE, YELLOW, BLINK=NO
"""
    s = Sim(sd_with(cfg))
    s.boot()
    check(s.state()['status'] == 0, 'config v1.4 : %r' % s.radio.files_written)
    s.step(4)
    s.press(4, settle=20)
    check(s.radio.sounds[-1:] == ['/SOUNDS/fr/fm-1.wav'], 'annonce = nom de l\'annonce : %r' % s.radio.sounds)
    W, m, w = widget(s, 480, 275)
    d = frame(W, m, w)
    tx = texts(W)
    check('MODEV_1' in tx and 'FM-1' not in tx and 'AFFICHE' in tx and 'SON_B' in tx, 'textes affiches : %r' % tx)
    L = w.L

    def col_of(k, d):
        # cadre colore : trait du haut (4 px) de la case k, qui commence apres l'arrondi eventuel
        c = [flag2rgb(x[5]) for x in d if x[0] == 'fill' and x[4] == 4 and x[2] == L.by[k]
             and L.bx[k] <= x[1] <= L.bx[k] + L.rad[k] and x[3] > 20]
        return c[0] if c else None

    check(col_of(4, d) == (255, 0, 0), 'SW4 actif : cadre RED (%r)' % (col_of(4, d),))
    check(col_of(5, d) is None, 'SW5 inactif sans couleur OFF : pas de cadre')
    check(col_of(6, d) == (0, 0, 255), 'SW6 inactif : cadre BLUE (couleur OFF)')
    check(col_of(1, d) == (0, 255, 0), 'SW1 inactif : cadre GREEN (couleur OFF)')
    check(col_of(2, d) == (255, 255, 0), 'SW2 BLINK=NO : cadre YELLOW fixe')
    ld = leds(s)
    check(ld[0] == (0, 255, 0) and ld[5] == (0, 0, 255), 'LEDs OFF : couleur OFF de la ligne : %r' % ld)
    check(ld[4] == RM_BLUE, 'LED SW5 sans couleur OFF : LED_OFF')
    s.press(4, settle=2)
    s.press(1, settle=20)
    # SW1 actif, BLINK=0.7/0.3 : rouge de 0 a 0,69 s du cycle, aspect inactif (vert) ensuite
    base = (s.radio.t // 100 + 1) * 100
    seen = {}
    for dt in range(0, 100, 5):
        c = col_of(1, frame(W, m, w, base + dt, s))
        seen[dt] = c
    check(all(seen[dt] == (255, 0, 0) for dt in range(0, 70, 5)), 'BLINK phase allumee : %r' % seen)
    check(all(seen[dt] == (0, 255, 0) for dt in range(70, 100, 5)), 'BLINK phase eteinte = couleur OFF : %r' % seen)
    # BLINK=INACTIVE : SW3 inactif clignote (cyan / sans couleur), actif fixe ; BLINK=NO : SW2 jamais
    cyan = (0, 255, 255)
    b2 = (s.radio.t // 200 + 1) * 200      # multiple de la periode 0,4 s
    ph = [col_of(3, frame(W, m, w, b2 + dt, s)) for dt in (0, 10, 20, 30)]
    check(ph == [cyan, cyan, None, None], 'BLINK=INACTIVE inactif : %r' % ph)
    check(all(col_of(2, frame(W, m, w, base + dt, s)) == (255, 255, 0) for dt in range(0, 100, 5)), 'BLINK=NO : jamais de clignotement')
    check(all(col_of(4, frame(W, m, w, base + dt, s)) == (255, 0, 0) for dt in range(0, 100, 5)), 'sans BLINK : SW4 actif (groupe RADIO) fixe en RED')
    check(all('AFFICHE' in [x[3] for x in frame(W, m, w, base + dt, s) if x[0] == 'text'] for dt in (10, 80)), 'le texte ne clignote pas')
    # SW6 actif BLINK=YES : rouge... vert 0,5 s puis aspect inactif (BLUE) 0,5 s
    s.press(3, settle=20)
    base = (s.radio.t // 100 + 1) * 100
    check(all(col_of(3, frame(W, m, w, base + dt, s)) == (255, 0, 0) for dt in range(0, 100, 5)), 'BLINK=INACTIVE : actif fixe')
    s.press(1, settle=20)                    # SW1 (bouton seul) desactive
    base = (s.radio.t // 100 + 1) * 100
    check(all(col_of(1, frame(W, m, w, base + dt, s)) == (0, 255, 0) for dt in range(0, 100, 5)), 'BLINK=ACTIVE : inactif fixe (couleur OFF)')
    s.press(6, settle=20)
    base = (s.radio.t // 100 + 1) * 100
    check(col_of(6, frame(W, m, w, base + 20, s)) == (0, 255, 0) and col_of(6, frame(W, m, w, base + 70, s)) == (0, 0, 255), 'BLINK=YES 0,5/0,5')
    # HIGHLIGHT = FILL : la couleur OFF remplit la case inactive
    s = Sim(sd_with(cfg.replace('HIGHLIGHT = FRAME', 'HIGHLIGHT = FILL')))
    s.boot()
    s.step(4)
    W, m, w = widget(s, 480, 275)
    d = frame(W, m, w)
    L = w.L
    fills = [flag2rgb(x[5]) for x in d if x[0] == 'fill' and x[2] == L.by[1] and x[4] == L.bh[1] and L.bx[1] <= x[1] <= L.bx[1] + L.rad[1]]
    check(fills == [(0, 178, 0)], 'FILL : case inactive remplie de la couleur OFF assombrie : %r' % fills)

    # --- clignotement d'une case d'etat ---
    cfgE = """[PAGE]
SW1 = a
[STATUS]
S1 = CH5
S1 = 0, x, REPOS, NONE
S1 = 100, y, ARME, FILL, RED, BLINK=0.2/0.2
"""
    s = Sim(sd_with(cfgE))
    s.boot()
    s.step(4)
    W, m, w = widget(s)
    s.radio.ch[4] = 1024
    base = (s.radio.t // 40 + 1) * 40
    red = lambda d: any(x[0] == 'fill' and flag2rgb(x[5])[0] > 150 and flag2rgb(x[5])[1] == 0 for x in d)
    on = [red(frame(W, m, w, base + dt, s)) for dt in (0, 10, 19, 20, 30, 39, 40)]
    check(on == [True, True, True, False, False, False, True], 'case d\'etat BLINK 0,2/0,2 : %r' % on)
    check(all('ARME' in texts(W) for _ in [0]), 'texte de la case d\'etat present')


def in_zone(d, zw, zh):
    """La primitive est-elle entierement dans la zone, avec des tailles strictement positives ?
    (le firmware retourne les rectangles de taille negative au lieu de les ignorer)"""
    k = d[0]
    if k == 'fill':
        return d[3] > 0 and d[4] > 0 and d[1] >= 0 and d[2] >= 0 and d[1] + d[3] <= zw and d[2] + d[4] <= zh
    if k == 'rect':
        return (d[3] >= 2 * d[6] and d[4] >= 2 * d[6] and d[6] > 0
                and d[1] >= 0 and d[2] >= 0 and d[1] + d[3] <= zw and d[2] + d[4] <= zh)
    if k == 'point':
        return 0 <= d[1] < zw and 0 <= d[2] < zh
    if k == 'pie':
        # arc LVGL de rayon r : colonnes cx - r .. cx + r - 1
        return d[3] > 0 and d[1] - d[3] >= 0 and d[2] - d[3] >= 0 and d[1] + d[3] <= zw and d[2] + d[3] <= zh
    if k == 'annulus':
        return (0 <= d[3] < d[4] and 0 <= d[5] < d[6] <= 360
                and d[1] - d[4] >= 0 and d[2] - d[4] >= 0 and d[1] + d[4] <= zw and d[2] + d[4] <= zh)
    if k == 'lines':
        return d[3] > 0 and d[4] > 0
    if k == 'tri':
        return all(0 <= d[i] < zw and 0 <= d[i + 1] < zh for i in (1, 3, 5))
    if k == 'disc':
        return d[3] >= 0 and d[1] - d[3] >= 0 and d[2] - d[3] >= 0 and d[1] + d[3] < zw and d[2] + d[3] < zh
    return True


def test_lvgl_pixels():
    n = lvgl_pixels()
    if n:
        print('   %d ecrans controles pixel a pixel avec le moteur de dessin du firmware' % n)


def lvgl_pixels(profile='tx15', zones=((480, 275), (480, 320)), general='', btn=None, cases=None):
    """Controle pixel a pixel avec le VRAI moteur de dessin du firmware (LVGL d'EdgeTX 2.12.5 compile
    pour le PC) : arrondis exactement aux bords des cases, contours fermes, cadres et fonds intacts.
    profile : radio simulee ; general : lignes ajoutees a [GENERAL] (BUTTONS...) ; btn : inters servant
    de boutons sur une radio sans SW1..SW6. Retourne le nombre d'ecrans controles."""
    import lvrender
    if not lvrender.available():
        if os.environ.get('CI'): raise AssertionError('lvsim/render missing: pixel checks cannot be skipped on GitHub')
        print('   (moteur LVGL non compile : controle pixel a pixel saute)')
        return 0
    from harness import flag2rgb
    WHITE_BG = (255, 255, 255)
    user = open(os.path.join(SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()
    if general:
        user = user.replace('[GENERAL]\n', '[GENERAL]\n' + general + '\n', 1)
    head = user[:user.index('\n[PAGE]\n') + 1]

    def scene(cfg_text, actions, zw, zh):
        s = Sim(sd_with(cfg_text), profile=profile)
        s.btn = btn
        s.boot()
        check(s.state()['status'] == 0, 'config : %r' % s.radio.files_written)
        s.step(4)
        for a in actions:
            s.press(a, settle=2) if isinstance(a, int) else s.nav(a)
        s.step(20)
        s.radio.t = (s.radio.t // 1000 + 1) * 1000 + 10          # phase allumee des clignotements
        W = s.wid_state
        m = W.load('/WIDGETS/SwPage/main.lua')
        w, _, _ = load_widget(W, m, zw, zh)
        check(w.err is None, 'widget : %r' % w.err)
        s.radio.shm[15] += 1                                     # le moteur bat toujours
        m.refresh(w, None, None)
        W.draw.clear()
        m.refresh(w, None, None)
        check(not message_of(W.draw), 'message inattendu : %r' % message_of(W.draw))
        return s, W, w, list(W.draw)

    def dark(p):
        return p[0] < 160 and p[1] < 160 and p[2] < 160

    def inked(p):
        # pixel pleinement trace (noir du contour, ou couleur d'un cadre / fond pose par-dessus)
        return p != WHITE_BG and min(p) < 60

    def cells_draw(W, w, draw):
        """Primitives des seules cases de boutons (sans les lignes d'etat ni les cases carrees)."""
        L = w.L
        top = L.rows * L.rh
        out = []
        for d in draw:
            if d[0] == 'fill' and d[2] < top and d[1] >= L.sq - 1:
                out.append(d)
            elif d[0] in ('annulus', 'pie'):
                out.append(d)
        return out

    def check_scene(name, cfg_text, actions, zw, zh):
        s, W, w, draw = scene(cfg_text, actions, zw, zh)
        L = w.L
        for d in draw:
            check(in_zone(d, zw, zh), '%s : trace hors zone ou de taille nulle %r' % (name, d))
        img = lvrender.shapes_only(cells_draw(W, w, draw), 0, 0, zw, zh, WHITE_BG)
        px = img.load()
        pg = w.cfg.pages[s.state()['page']]
        hl = w.cfg.hl
        mask = s.state()['mask']
        # groupes de cases qui se touchent (meme troncon de groupe) et cases seules
        same = W.lua.eval('function(a, b) return a == b end')      # identite de deux tables Lua
        runs, cur = [], []
        for i in range(1, int(L.nb) + 1):
            b = pg.btn[i]
            g = b.grp if b is not None else None
            if g is not None and cur and pg.btn[cur[-1]] is not None and same(pg.btn[cur[-1]].grp, g):
                cur.append(i)
            else:
                if cur:
                    runs.append(cur)
                cur = [i]
        runs.append(cur)
        for run in runs:
            boxes_ = [(L.bx[i], L.by[i], L.bx[i] + L.bw[i] - 1, L.by[i] + L.bh[i] - 1) for i in run]
            inside = lambda x, y: any(a <= x <= c and b <= y <= d for a, b, c, d in boxes_)
            # 1. rien n'est dessine hors des cases du troncon, et chaque case touche ses 4 bords
            for i, (a, b, c, d) in zip(run, boxes_):
                xs = [x for x in range(a, c + 1) for y in range(b, d + 1) if px[x, y] != WHITE_BG]
                ys = [y for x in range(a, c + 1) for y in range(b, d + 1) if px[x, y] != WHITE_BG]
                check(min(ys) == b and max(ys) == d, '%s SW%d : haut/bas du trace %d..%d, case %d..%d' % (name, i, min(ys), max(ys), b, d))
                first_, last_ = (i == run[0]), (i == run[-1])
                if first_:
                    check(min(xs) == a, '%s SW%d : bord gauche du trace %d, case %d' % (name, i, min(xs), a))
                if last_:
                    check(max(xs) == c, '%s SW%d : bord droit du trace %d, case %d' % (name, i, max(xs), c))
            # 2. contour ferme : un remplissage parti du centre d'une case ne sort pas du troncon
            a, b, c, d = boxes_[0]
            seed = ((a + c) // 2, (b + d) // 2)
            check(not dark(px[seed]) or hl == 'FILL', '%s : centre de case sombre' % name)
            seen, stack, leak = set([seed]), [seed], False
            wall = lambda x, y: px[x, y] != WHITE_BG and (px[x, y][0] < 200 or px[x, y][1] < 200 or px[x, y][2] < 200)
            if not wall(*seed):
                while stack:
                    x, y = stack.pop()
                    if not inside(x, y):
                        leak = True
                        break
                    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= nx < zw and 0 <= ny < zh and (nx, ny) not in seen and not wall(nx, ny):
                            seen.add((nx, ny))
                            stack.append((nx, ny))
                check(not leak, '%s SW%s : le contour n\'est pas ferme' % (name, run))
            # 3. case seule : trace parfaitement symetrique (gauche/droite et haut/bas)
            if len(run) == 1:
                a, b, c, d = boxes_[0]
                sym = all(px[a + k, y] == px[c - k, y] for k in range((c - a + 1) // 2) for y in range(b, d + 1))
                sym2 = all(px[x, b + k] == px[x, d - k] for k in range((d - b + 1) // 2) for x in range(a, c + 1))
                check(sym and sym2, '%s SW%d : extremites non symetriques' % (name, run[0]))
            # 4. jonction arc / trait droit : meme rangee, sans decalage
            for i, (a, b, c, d) in zip(run, boxes_):
                r = L.rad[i]
                if L.rl[i]:
                    for yy in (b, d):
                        check(inked(px[a + r - 1, yy]) and inked(px[a + r, yy]), '%s SW%d : jonction gauche decalee (rangee %d)' % (name, i, yy))
                if L.rr[i]:
                    for yy in (b, d):
                        check(inked(px[c - r + 1, yy]) and inked(px[c - r, yy]), '%s SW%d : jonction droite decalee (rangee %d)' % (name, i, yy))
        # 5. cadres et fonds colores : complets, sans pointilles ni trait noir par-dessus
        full = lvrender.shapes_only(cells_draw(W, w, draw), 0, 0, zw, zh, WHITE_BG).load()
        for i in range(1, int(L.nb) + 1):
            b = pg.btn[i]
            if b is None:
                continue
            on = (mask >> (i - 1)) & 1
            col = b.onC if on else (b.offC if b.offShow else None)
            if col is None or hl == 'NONE':
                continue
            x0, y0, x1, y1 = L.bx[i], L.by[i], L.bx[i] + L.bw[i] - 1, L.by[i] + L.bh[i] - 1
            if hl == 'FRAME':
                rgb = flag2rgb(L.edge[i] if on else L.edgeOff[i])
                r = L.rad[i]
                xa = x0 + r if L.rl[i] else x0
                xb = x1 - r if L.rr[i] else x1
                pts = [(x, y) for x in range(xa, xb + 1) for y in list(range(y0, y0 + 4)) + list(range(y1 - 3, y1 + 1))]
                if not L.rl[i]:
                    pts += [(x, y) for x in range(x0, x0 + 4) for y in range(y0, y1 + 1)]
                if not L.rr[i]:
                    pts += [(x, y) for x in range(x1 - 3, x1 + 1) for y in range(y0, y1 + 1)]
                # La ou deux cases se touchent (2 px communs), le cadre trace en dernier l'emporte, et le
                # bord lisse de son arrondi se melange a la couleur du dessous : une autre couleur de
                # cadre est donc admise, mais jamais du noir (pointilles, trait) ni le fond d'ecran.
                bad = [p for p in pts if full[p] == WHITE_BG or (max(full[p]) < 40 and max(rgb) >= 40)]
                check(not bad, '%s SW%d : cadre incomplet ou recouvert en %r (%r au lieu de %r)' % (name, i, bad[:3], full[bad[0]] if bad else None, rgb))
            else:
                rgb = flag2rgb(L.fill[i] if on else L.fillOff[i])
                r = L.rad[i]
                xa = x0 + (r if L.rl[i] else 0) + 2
                xb = x1 - (r if L.rr[i] else 0) - 2
                bad = [(x, y) for x in range(xa, xb + 1) for y in range(y0 + 2, y1 - 1)
                       if full[x, y] == WHITE_BG or (max(full[x, y]) < 40 and max(rgb) >= 40)]
                check(not bad, '%s SW%d : fond incomplet ou pointilles sur le fond en %r' % (name, i, bad[:3]))
        return w

    demo = head + """[PAGE]
GROUP = SW1 SW2 SW3 SW4 : RADIO
GROUP = SW5 SW6 : EXCLUSIVE
SW1 = a, UN, -, RED, GREEN
SW2 = b, DEUX, -, ORANGE, GREEN
SW3 = c, TROIS, -, GREEN, BLUE
SW4 = d, QUATRE, -, YELLOW, GREEN
SW5 = e, CINQ, -, RED, CYAN
SW6 = f, SIX, -, GREEN, -
[PAGE]
SW1 = g, SEUL_1, -, RED, GREEN
SW2 = h, SEUL_2, -, RED
GROUP = SW4 SW5 SW6 : RADIO
SW4 = i, X, -, RED, GREEN
SW5 = j, Y, -, AMBER, GREEN
SW6 = k, Z, -, GREEN, RED
"""
    n = 0
    for hl in ('FRAME', 'FILL', 'NONE'):
        ucfg = re.sub(r'HIGHLIGHT\s*=\s*\w+', 'HIGHLIGHT = ' + hl, user)
        dcfg = re.sub(r'HIGHLIGHT\s*=\s*\w+', 'HIGHLIGHT = ' + hl, demo)
        check(('HIGHLIGHT = ' + hl) in ucfg, 'mode %s applique' % hl)
        todo = (('page 1', ucfg, [2, 6]), ('page 2', ucfg, ['Ail+', 3, 5]), ('page 2 bis', ucfg, ['Ail+', 4, 6]),
                ('page 3', ucfg, ['Ail+', 'Ail+', 2, 5, 6]),
                ('demo 1', dcfg, [3, 5]), ('demo 1 bis', dcfg, [4, 6]), ('demo 1 ter', dcfg, [1]),
                ('demo 2', dcfg, ['Ail+', 1, 5]), ('demo 2 bis', dcfg, ['Ail+', 2, 6]))
        if cases is not None:
            todo = [(lb, re.sub(r'HIGHLIGHT\s*=\s*\w+', 'HIGHLIGHT = ' + hl, c), a) for lb, c, a in cases]
        for zw, zh in zones:
            for label_, cfg_text, acts in todo:
                w = check_scene('%s %s %s %dx%d' % (profile, hl, label_, zw, zh), cfg_text, acts, zw, zh)
                n += 1
    return n


def boxes(W):
    return [d for d in W.draw if d[0] == 'rect']


def test_group_layout():
    def show(cfg_text, actions=()):
        s = Sim(sd_with(cfg_text))
        s.boot()
        check(s.state()['status'] == 0, 'config : %r' % s.radio.files_written)
        s.step(4)
        for a in actions:
            s.press(a)
        W = s.wid_state
        m = W.load('/WIDGETS/SwPage/main.lua')
        w, _, _ = load_widget(W, m, 480, 275)
        check(w.err is None, 'widget : %r' % w.err)
        m.refresh(w, None, None)
        W.draw.clear()
        m.refresh(w, None, None)
        return s, W

    head = '[GENERAL]\nPAGE_PREV = Ail-\nPAGE_NEXT = Ail+\n[PAGE]\n'
    # groupe de 4 (SW1..SW4) + 2 boutons seuls : une seule case carree, sur la ligne 1
    s, W = show(head + 'GROUP = SW1 SW2 SW3 SW4 : RADIO\nSW1 = aa\nSW2 = bb\nSW3 = cc\nSW4 = dd\n'
                       'SW5 = lampe, lampe, -, WHITE, TEXT_OFF=eteint\nSW6 = buzz\n', [4])
    tx = texts(W)
    check('4' in tx and tx.count('4') >= 1, 'groupe de 4 : le bouton 4 actif est indique : %r' % tx)
    digit = [d for d in W.draw if d[0] == 'text' and d[3] == '4']
    check(all(d[2] < 54 for d in digit), 'le chiffre 4 est sur la ligne 1 (ligne de debut du groupe)')
    check('ETEINT' in tx and 'LAMPE' not in tx, 'bouton seul inactif : TEXT_OFF')
    bx = boxes(W)
    check(not any(b[1] == 0 and b[2] >= 53 for b in bx), 'pas de case carree sur la ligne 2 : %r' % bx)
    s.press(5)
    W.draw.clear()
    m = W.lua.globals()
    s2 = None
    # 2 groupes qui commencent sur la meme ligne : E rouge
    s, W = show(head + 'GROUP = SW1 SW2\nGROUP = SW3 SW4\nSW1 = aa\nSW2 = bb\nSW3 = cc\nSW4 = dd\n')
    check('E' in texts(W), 'deux groupes sur la meme ligne : E')
    # groupe de 6
    s, W = show(head + 'GROUP = SW1 SW2 SW3 SW4 SW5 SW6 : EXCLUSIVE\nSW1 = a\nSW2 = b\nSW3 = c\nSW4 = d\nSW5 = e\nSW6 = f\n', [6])
    check('6' in texts(W), 'groupe de 6 : chiffre 6 sur la ligne 1')
    # groupe de 1 = bouton seul ; groupe de 2 sur la ligne 2
    s, W = show(head + 'GROUP = SW2\nGROUP = SW5 SW6\nSW2 = seul\nSW5 = x\nSW6 = y\n', [2])
    tx = texts(W)
    check('5' in tx and '2' not in tx, 'bouton seul : pas de chiffre ; groupe ligne 2 : chiffre 5 (%r)' % tx)
    check(s.state()['mask'] == 0b010010, 'bouton seul actif + groupe')
    # boutons d'un groupe non consecutifs : refuse
    s = Sim(sd_with(head + 'GROUP = SW1 SW3\nSW1 = a\nSW3 = b\n'))
    s.boot()
    check('doivent se suivre' in s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', ''), 'groupe non consecutif refuse')
    s = Sim(sd_with(head + 'GROUP = SW1 SW2\nSW1 = a, a, -, RED, TEXT_OFF=zz\nSW2 = b\n'))
    s.boot()
    check('TEXT_OFF est reserve' in s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', ''), 'TEXT_OFF dans un groupe refuse')


def test_label_never_touches_box():
    """Aucun libelle de 1 a 8 caracteres ne touche le trait de sa case (pire cas : bouton seul) ; la
    police est la meme pour tous les libelles d'une page, le plus grand palier ou ils tiennent."""
    from harness import FONT_L, FONT_LXL, FONTS
    LAB = {}
    names = ['pcent_1', 'actv_led', 'WWWWWWWW', 'MMMMMMM', 'i', 'fm-1', 'tortue_a', 'mdv_angl']
    for nm in names:
        cfg = '[PAGE]\nSW1 = %s\nGROUP = SW4 SW5 SW6\nSW2 = %s\nSW3 = %s\nSW4 = %s\nSW5 = %s\nSW6 = %s\n' % ((nm,) * 6)
        s = Sim(sd_with(cfg))
        s.boot()
        s.step(2)
        W = s.wid_state
        m = W.load('/WIDGETS/SwPage/main.lua')
        w, _, _ = load_widget(W, m, 480, 275)
        m.refresh(w, None, None)
        W.draw.clear()
        m.refresh(w, None, None)
        L = w.L
        seen = set()
        for d in W.draw:
            if d[0] == 'text' and d[3] == nm.upper() and flag_is_white(d[4]):
                # une police maigre est tracee deux fois (x puis x + 1) : seul le premier trace compte
                dup = (d[1] - 1, d[2]) in seen
                seen.add((d[1], d[2]))
                if dup:
                    continue
                fi = (d[4] >> 8) & 15
                tw = W._lv[fi].width(d[3])
                lh, bl = FONTS[fi][2], FONTS[fi][3]
                ks = [k for k in range(1, 7) if L.bx[k] <= d[1] < L.bx[k] + L.bw[k] and L.by[k] <= d[2] + lh // 2 < L.by[k] + L.bh[k]]
                check(len(ks) == 1, 'texte %s dans une case' % nm)
                label_check(W, L, ks[0], d, nm)
        # une seule police pour tous les libelles de la page (celle du palier choisi pour la page)
        fonts = {(d[4] >> 8) & 15 for d in W.draw if d[0] == 'text' and d[3] == nm.upper()}
        check(len(fonts) == 1, '%s : une seule police sur la page : %r' % (nm, fonts))
        LAB[nm] = fonts.pop()


    check(LAB['i'] == FONT_LXL and LAB['pcent_1'] == FONT_L and FONTS[LAB['WWWWWWWW']][1] < 24,
          'paliers : i en 48 px, PCENT_1 en 24 px, WWWWWWWW plus petit : %r' % LAB)


def text_ink_rows(lv, txt):
    """Premiere rangee encree et rangee suivant la derniere d'un texte, depuis le haut de sa boite, calculees
    en Python avec les donnees de la police du firmware (independamment du code Lua)."""
    base = lv.line_height - lv.base_line
    top, bot = None, None
    for ch in txt:
        bw, bh, ox, oy = lv.box[lv.gid(ch)]
        if bw == 0 or bh == 0:
            continue
        a, b = base - (oy + bh), base - oy
        top = a if top is None else min(top, a)
        bot = b if bot is None else max(bot, b)
    return top, bot


def label_check(W, L, k, d, name):
    """Libelle d (appel drawText) dans la case k : encre a l'interieur des traits et des arcs, a la bonne
    hauteur, et centree entre les bords libres a 1 px pres. Retourne l'encre (x0, x1)."""
    import math
    from harness import FONTS, FONT_L, FONT_STD, FONT_XS
    fi = (d[4] >> 8) & 15
    lv = W._lv[fi]
    lh = FONTS[fi][2]
    txt = d[3]
    tw = lv.width(txt)
    thin = fi in (FONT_L, FONT_STD, FONT_XS)
    x0, x1 = L.bx[k], L.bx[k] + L.bw[k] - 1
    by, bh = L.by[k], L.bh[k]
    check(d[2] == by + math.floor(bh / 2 - lh * 0.47 + 0.5), '%s : %r hauteur %d inattendue' % (name, txt, d[2]))
    top, bot = text_ink_rows(lv, txt)
    yt, yb = d[2] + top, d[2] + bot - 1
    check(yt >= by + 2 and yb <= by + bh - 3, '%s : %r deborde en hauteur (encre %d..%d, case %d..%d)' % (name, txt, yt, yb, by, by + bh - 1))
    R = L.rad[k]
    cy = by + (bh - 1) / 2
    dy = max(cy - yt, yb - cy) + 0.5
    ins = R if dy >= R else R - math.sqrt(R * R - dy * dy)
    il = ins if L.rl[k] else 0
    ir = ins if L.rr[k] else 0
    lb, rb = lv.bearings(txt[0])[0], lv.bearings(txt[-1])[1]
    ink0, ink1 = d[1] + lb, d[1] + tw - 1 - rb + (1 if thin else 0)
    check(ink0 >= x0 + 2 + il and ink1 <= x1 - 2 - ir, '%s : %r touche sa case %d (encre %d..%d, case %d..%d, arrondis %.1f %.1f)' % (name, txt, k, ink0, ink1, x0, x1, il, ir))
    cl, cr = x0 + 2 + il, x1 - 2 - ir
    check(abs((ink0 - cl) - (cr - ink1)) <= 1.01, '%s : %r mal centre (marges %.1f / %.1f)' % (name, txt, ink0 - cl, cr - ink1))
    return ink0, ink1


def flag_is_white(flags):
    from harness import flag2rgb
    return flag2rgb(flags) == (255, 255, 255)




def test_engine_cost():
    s = Sim(SD_LS)
    E = s.eng_state
    eng = E.load('/SCRIPTS/FUNCTIONS/swpage.lua')
    _, c = E.count(eng.init)
    print('   init moteur : %d instructions' % c)
    costs = []
    for _ in range(40):
        s.radio.t += 5
        s.radio.tick100()
        _, c = E.count(eng.run)
        costs.append(c)
    worst = max(costs)
    print('   cycle moteur au repos : %d instructions (toutes les 50 ms), %d une fois par seconde' % (sorted(costs)[len(costs) // 2], worst))
    check(worst < 1000, 'cout d\'un cycle moteur')
    calls = s.radio.led_calls
    for _ in range(40):
        s.radio.t += 5
        eng.run()
    check(s.radio.led_calls - calls <= 12, 'LEDs reecrites une fois par seconde seulement : %d' % (s.radio.led_calls - calls))


def test_audio_widget():
    """SwAudio : AUDIO ON / OFF selon l'option MUTE du fichier, gris si le moteur ne tourne pas ou signale une erreur ;
    meme taille de texte dans les deux etats ; ne touche pas aux autres widgets (le battement change toujours)."""
    base = open(os.path.join(SD_LS, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()
    import re
    seen = {}
    for name, cfg in (('mute', re.sub(r'(?m)^MUTE *=.*$', 'MUTE = SC-', base) if re.search(r'(?m)^MUTE *=', base) else base.replace('[GENERAL]', '[GENERAL]\nMUTE = SC-', 1)), ('sans', re.sub(r'(?m)^MUTE *=.*\n', '', base))):
        for zw, zh in ((70, 39), (142, 39), (106, 58)):
            s = Sim(sd_with(cfg))
            s.boot()
            s.step(4)
            W = s.wid_state
            au = W.load('/WIDGETS/SwAudio/main.lua')
            check(au.name == 'SwAudio', 'nom du widget')
            w = au.create(W.lua.table(x=0, y=0, w=zw, h=zh), W.lua.table())

            def look():
                W.draw.clear()
                _, c = W.count(au.refresh, w, None, None)
                check(c < 700, 'cout de SwAudio : %d' % c)
                for d in W.draw:
                    check(in_zone(d, zw, zh), 'SwAudio %dx%d hors zone : %r' % (zw, zh, d))
                return ' '.join(texts(W)), [d[5] for d in W.draw if d[0] == 'fill'][:1], {d[4] & 0xF00 for d in W.draw if d[0] == 'text'}

            on = look()
            s.radio.set_sw('SC-', True)
            s.step(1)
            off = look()
            s.radio.set_sw('SC-', False)
            s.step(1)
            check(look() == on, 'retour aux annonces')
            if name == 'mute':
                check(on[0] == 'AUDIO ON' and off[0] == 'AUDIO OFF' and on[1] != off[1] and on[2] == off[2], 'etat des annonces, meme taille : %r %r' % (on, off))
            else:
                check(on == off and on[0] == 'AUDIO ON', 'sans MUTE, rien ne coupe les annonces : %r' % (off,))
            s.radio.t += 200
            gone = look()
            check(gone[0] == 'AUDIO -' and gone[1] not in (on[1], off[1]), 'moteur arrete : %r' % (gone,))
            s.step(1)
            check(look() == on, 'reprise')
            v = s.radio.shm[14]
            s.radio.shm[14] = v + 1048576
            check(look()[0] == 'AUDIO -', 'erreur du moteur')
            s.radio.shm[14] = v
            b = [s.radio.shm[15]]
            for _ in range(6):
                s.step(1)
                b.append(s.radio.shm[15])
            check(all(x != y for x, y in zip(b, b[1:])) and max(b) < 2 ** 24, 'le battement change a chaque tour : %r' % b)
            seen[name, zw] = on
    check(len(seen) == 6, 'tous les cas')


if __name__ == '__main__':
    tests = [v for k, v in sorted(globals().items()) if k.startswith('test_')]
    for t in tests:
        t()
        print('OK  ', t.__name__)
    print('%d tests, %d verifications reussies' % (len(tests), passed))
