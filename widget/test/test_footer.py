"""Essais de la version 0.9.0 : plusieurs inters pour PAGE_PREV / PAGE_NEXT, menu Footer (inter SF
maintenu comme une touche Shift), boutons MOMENTARY a impulsion, pictogrammes.
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim, PROFILES, CHAR_DOWN, CHAR_UP
import test_swpage as T
from test_swpage import sd_with, check, load_widget, in_zone, texts
from radios import USER
import alloc_probe

SF = 'SF' + CHAR_DOWN
ERR = '/SCRIPTS/SWPAGE/error.log'
HEAD = USER[:USER.index('\n[PAGE]\n') + 1]
PAGES = USER[USER.index('\n[PAGE]\n'):USER.index('\n[FOOTER_MENU]\n')]
FTR_DEFAULT = USER[USER.index('\n[FOOTER_MENU]\n'):USER.index('\n# ====', USER.index('\n[FOOTER_MENU]\n'))]
PICNAMES = ('ARROW_L ARROW_R ARROW_U ARROW_D PREV NEXT PLAY PAUSE SQUARE CIRCLE TRIANGLE STAR PLUS MINUS '
            'CROSS CHECK PARAM BOLT BATTERY POWER SOUND MUTE WARNING HOME LOCK UNLOCK FLAG MENU').split()


def state(s):
    """Etat publie. mask / fault : ceux du menu Footer s'il est affiche, sinon ceux de la page ;
    pmask : toujours ceux de la page (lignes du haut)."""
    v = s.radio.shm[14]
    f = s.radio.shm[13]
    ftr = (v >> 22) % 2
    pm, pf = (v >> 8) % 64, (v >> 14) % 64
    return dict(page=v % 16, n=(v >> 4) % 16, mask=(f % 64) if ftr else pm, fault=(f >> 6) % 64 if ftr else pf,
                status=(v >> 20) % 4, ftr=ftr, pmask=pm)


def boot(text, profile='tx15', **kw):
    s = Sim(sd_with(text), profile=profile, **kw)
    s.boot()
    s.step(4)
    return s


def err(s):
    return s.radio.files_written.get(ERR, '')


def tap(s, n, steps=1):
    """Appui bref sur SWn (bouton 2POS : l'etat memorise bascule), puis steps cycles de 50 ms."""
    s.radio.push(n)
    s.step(steps)


def with_footer(ftr, general='', pages=PAGES):
    return HEAD.replace('[GENERAL]\n', '[GENERAL]\n' + general + '\n', 1) + pages + '\n' + ftr


# ---------------------------------------------------------------------------------------------
def test_user_file_footer():
    s = boot(USER)
    st = state(s)
    check(st['status'] == 0 and st['n'] == 5 and st['ftr'] == 0, 'fichier livre : %r %s' % (st, err(s)))
    page_mask = st['mask']
    leds_page = [s.radio.leds.get('SW%d' % i) for i in range(1, 7)]
    # SF en bas : le menu Footer s'affiche, les boutons du menu sont au repos
    s.radio.set_sw(SF, True)
    s.step(1)
    st = state(s)
    check(st['ftr'] == 1 and st['mask'] == 0 and st['page'] == 1 and st['pmask'] == page_mask, 'Footer affiche : %r' % st)
    green, yellow = (0, 255, 0), (255, 255, 0)
    leds = [s.radio.leds.get('SW%d' % i) for i in range(1, 7)]
    check(leds == [green, (0, 0, 0), (0, 0, 0), green, green, green], 'LEDs du Footer : %r' % (leds,))
    # SW6 : impulsion, page suivante ; la page n'est pas touchee
    tap(s, 6)
    st = state(s)
    check(st['page'] == 2 and st['mask'] == 32, 'SW6 dans le Footer : page 2, impulsion : %r' % st)
    check(s.radio.leds.get('SW6') == yellow, 'LED SW6 pendant l\'impulsion : %r' % (s.radio.leds.get('SW6'),))
    s.step(4)                       # 0,25 s apres l'appui : toujours actif
    check(state(s)['mask'] == 32, 'impulsion de 0,3 s en cours')
    s.step(2)                       # 0,35 s : termine
    check(state(s)['mask'] == 0 and s.radio.leds.get('SW6') == green, 'fin de l\'impulsion : %r' % state(s))
    # SW1 deux fois vite : deux pages en arriere, impulsion prolongee
    tap(s, 1, 2)
    tap(s, 1, 4)
    check(state(s)['page'] == 5 and state(s)['mask'] == 1, 'deux appuis rapides sur SW1 : 2 pages : %r' % state(s))
    s.step(3)
    check(state(s)['mask'] == 0, 'impulsion prolongee depuis le dernier appui puis terminee')
    # SW2, SW3 inutilises dans le Footer : sans effet
    before = list(s.radio.ls), list(s.radio.gv), state(s)['pmask']
    for n in (2, 3):
        tap(s, n, 2)
    check((list(s.radio.ls), list(s.radio.gv), state(s)['pmask']) == before and state(s)['page'] == 5, 'boutons vides du Footer sans effet')
    # SW4 (reglages) : impulsion ; SW5 (verrou) : bouton seul, inactif au demarrage, actif apres un appui
    tap(s, 4, 1)
    check(state(s)['mask'] == 8 and s.radio.leds.get('SW4') == yellow, 'SW4 : impulsion : %r' % state(s))
    s.step(7)
    check(state(s)['mask'] == 0, 'SW4 : fin de l\'impulsion')
    tap(s, 5, 1)
    check(state(s)['mask'] == 16 and s.radio.leds.get('SW5') == (255, 136, 0), 'SW5 : deverrouille (actif)')
    s.radio.set_sw(SF, False)
    s.step(2)
    s.radio.set_sw(SF, True)
    s.step(1)
    check(state(s)['mask'] == 16, 'SW5 : etat memorise')
    tap(s, 5, 1)
    check(state(s)['mask'] == 0 and s.radio.leds.get('SW5') == green, 'SW5 : verrouille de nouveau')
    check(before[2] == state(s)['pmask'], 'boutons de la page inchanges')
    # SF relache : retour a la page (page 5), etats de la page intacts
    s.radio.set_sw(SF, False)
    s.step(2)
    st = state(s)
    check(st['ftr'] == 0 and st['page'] == 5, 'SF relache : page 5 : %r' % st)
    s.nav('Ail+')
    check(state(s)['page'] == 1 and state(s)['mask'] == page_mask, 'page 1 inchangee : %r' % state(s))
    check([s.radio.leds.get('SW%d' % i) for i in range(1, 7)] == leds_page, 'LEDs de la page retablies')


MOM = """[FOOTER_MENU]
MOMENTARY_TIME = 1
GROUP = SW1 : MOMENTARY
GROUP = SW2 : MOMENTARY
GROUP = SW6 : MOMENTARY
SW1 = m1, PULSE, L30, RED, -
SW2 = m2, GVP, GV9=100/0, RED, -, SOUND_OFF=m2off
SW3 = t3, TOGGLE, L31, GREEN, -, TEXT_OFF=T_OFF
SW4 = t4, DEF, L32, GREEN, -, DEFAULT
SW6 = nx, NEXT, PAGE_NEXT L33, YELLOW, GREEN
"""


def test_momentary_and_toggle_outputs():
    s = boot(with_footer(MOM))
    check(state(s)['status'] == 0, 'chargement : %s' % err(s))
    R = s.radio
    s.step(4)
    check(R.ls[31] is False and R.ls[30] is False and R.ls[29] is False, 'STARTUP = MEMORY : sorties du Footer inactives')
    s2 = boot(with_footer(MOM).replace('STARTUP      = MEMORY', 'STARTUP      = DEFAULT'))
    s2.step(4)
    check(s2.radio.ls[31] is True and s2.radio.ls[30] is False, 'STARTUP = DEFAULT : L32 (DEFAULT) actif')
    R.set_sw(SF, True)
    s.step(1)
    tap(s, 1, 4)
    check(R.ls[29] is True and state(s)['mask'] & 1, 'MOMENTARY : L30 actif pendant l\'impulsion')
    s.step(15)
    check(R.ls[29] is True and state(s)['mask'] & 1, 'MOMENTARY : L30 toujours actif a 0,95 s')
    s.step(5)
    check(R.ls[29] is False and not state(s)['mask'] & 1, 'MOMENTARY : L30 inactif apres 1 s')
    # GV a deux valeurs, son a la fin de l'impulsion
    R.sounds.clear()
    tap(s, 2, 2)
    check(R.gv[8] == 100, 'GV9 = 100 pendant l\'impulsion')
    s.step(25)
    check(R.gv[8] == 0, 'GV9 = 0 apres l\'impulsion')
    s.step(15)                      # annonce differee de ANNOUNCE_DELAY apres la fin de l'impulsion
    check(R.sounds == ['/SOUNDS/fr/m2.wav', '/SOUNDS/fr/m2off.wav'], 'sons de debut et de fin d\'impulsion : %r' % R.sounds)
    # SF relache pendant une impulsion : elle s'arrete aussitot
    tap(s, 1, 3)
    check(R.ls[29] is True and state(s)['mask'] & 1, 'impulsion en cours')
    R.set_sw(SF, False)
    s.step(1)
    check(state(s)['ftr'] == 0, 'SF relache : menu Footer masque')
    R.set_sw(SF, True)
    s.step(1)
    check(not state(s)['mask'] & 1, 'SF relache : impulsion arretee (SW1 au repos quand le menu revient)')
    R.set_sw(SF, False)
    s.step(1)
    s.step(2)
    check(R.ls[29] is False, 'SF relache : L30 inactif aussitot')
    # bouton seul du Footer : etat memorise quand le menu disparait
    R.set_sw(SF, True)
    s.step(1)
    tap(s, 3, 4)
    check(R.ls[30] is True, 'bouton seul du Footer : L31 actif')
    R.set_sw(SF, False)
    s.step(4)
    check(R.ls[30] is True, 'L31 reste actif sans le menu')
    # appui sur SW3 sans le menu : agit sur la page, pas sur le Footer
    tap(s, 3, 4)
    check(R.ls[30] is True, 'SW3 sans le menu n\'agit pas sur le Footer')
    R.set_sw(SF, True)
    s.step(1)
    check(state(s)['mask'] & 4 and not state(s)['mask'] & 8, 'Footer : SW3 actif, SW4 inactif : %r' % state(s))
    # sortie PAGE_NEXT et L33 ensemble
    p0 = state(s)['page']
    tap(s, 6, 4)
    check(state(s)['page'] == p0 % 5 + 1 and R.ls[32] is True, 'PAGE_NEXT + L33')
    s.step(20)
    check(R.ls[32] is False, 'L33 inactif apres l\'impulsion')
    # sorties retablies si elles sont modifiees ailleurs, comme pour une page
    R.ls[30] = False
    s.step(30)
    check(R.ls[30] is True, 'L31 retabli par le moteur')


def test_toggle_buttons_shift_rules():
    """Boutons momentanes (Toggle) : un bouton deja enfonce quand le menu apparait ou disparait n'agit
    pas sur l'autre menu avant d'avoir ete relache."""
    text = with_footer(MOM)
    s = boot(text, cfs_types=[1] * 6)
    check(state(s)['status'] == 0, 'chargement : %s' % err(s))
    R = s.radio
    s.step(4)
    l31 = R.ls[30]
    # SW3 enfonce sans le menu (agit sur la page), puis SF : rien sur le Footer ; relache : rien non plus
    page_ls = list(R.ls)
    R.hold(3, True)
    s.step(2)
    after_page = list(R.ls)
    R.set_sw(SF, True)
    s.step(3)
    R.hold(3, False)
    s.step(3)
    check(R.ls[30] == l31, 'SW3 enfonce avant SF : aucun effet sur le Footer')
    # nouvel appui : agit sur le Footer
    R.hold(3, True)
    s.step(2)
    R.hold(3, False)
    s.step(4)
    check(R.ls[30] != l31, 'nouvel appui sur SW3 : bouton du Footer')
    # SW1 enfonce dans le menu, SF relache, SW1 relache : la page n'est pas touchee
    R.hold(1, True)
    s.step(2)
    check(R.ls[29] is True, 'impulsion SW1')
    snapshot = (list(R.ls[:29]), list(R.gv))
    R.set_sw(SF, False)
    s.step(2)
    R.hold(1, False)
    s.step(4)
    check(R.ls[29] is False, 'impulsion arretee par SF')
    check((list(R.ls[:29]), list(R.gv)) == snapshot, 'SW1 relache apres SF : page inchangee')
    R.hold(1, True)
    s.step(2)
    R.hold(1, False)
    s.step(4)
    check((list(R.ls[:29]), list(R.gv)) != snapshot, 'nouvel appui sur SW1 : bouton de la page')


def test_nav_lists():
    base = with_footer('', general='')
    # plusieurs inters, dont un inter logique et un inter a 3 positions
    t = base.replace('PAGE_PREV    = Ail-', 'PAGE_PREV    = Ail-, SA_').replace('PAGE_NEXT    = Ail+', 'PAGE_NEXT    = Ail+ L25')
    s = boot(t)
    check(state(s)['status'] == 0, 'listes : %s' % err(s))
    R = s.radio
    R.ls[24] = True
    s.step(2)
    check(state(s)['page'] == 2, 'L25 : page suivante')
    R.set_sw('Ail+', True)
    s.step(2)
    check(state(s)['page'] == 2, 'Ail+ pendant que L25 est actif : pas de second changement')
    R.ls[24] = False
    R.set_sw('Ail+', False)
    s.step(2)
    s.nav('Ail+')
    check(state(s)['page'] == 3, 'Ail+ : page suivante')
    R.set_sw('SA' + CHAR_DOWN, True)
    s.step(2)
    R.set_sw('SA' + CHAR_DOWN, False)
    s.step(2)
    check(state(s)['page'] == 2, 'SA en bas : page precedente')
    # AUTO dans une liste
    t = base.replace('PAGE_NEXT    = Ail+', 'PAGE_NEXT    = AUTO, L26')
    s = boot(t)
    check(state(s)['status'] == 0, 'AUTO dans une liste : %s' % err(s))
    s.nav('Ail+')
    check(state(s)['page'] == 2, 'AUTO = Ail+')
    s.radio.ls[25] = True
    s.step(2)
    check(state(s)['page'] == 3, 'L26')
    # refus
    for a, b, msg in (('PAGE_PREV    = Ail-', 'PAGE_PREV    = Ail-, Ail-', 'cite deux fois'),
                      ('PAGE_PREV    = Ail-', 'PAGE_PREV    = Ail-, L21, L22, L23, L24, L25, L26', '6 inters au plus'),
                      ('PAGE_PREV    = Ail-', 'PAGE_PREV    = Ail-, Ail+', 'dans les deux listes'),
                      ('PAGE_PREV    = Ail-', 'PAGE_PREV    = ,', 'au moins un inter'),
                      ('PAGE_PREV    = Ail-', 'PAGE_PREV    = AUTO, Ail-', 'AUTO designe un inter deja cite'),
                      ('PAGE_PREV    = Ail-', 'PAGE_PREV    = AUTO AUTO', 'AUTO est cite deux fois'),
                      ('PAGE_PREV    = Ail-', 'PAGE_PREV    = Ail-, XX9', 'inter introuvable')):
        s = boot(base.replace(a, b))
        check(state(s)['status'] == 1 and msg in err(s), '%s -> %r' % (b, err(s)))


def test_footer_errors():
    H = '[FOOTER_MENU]\n'
    cases = (
        (H + 'GROUP = SW1 SW2 : RADIO\nSW1 = a\nSW2 = b\n', 'pas de groupe de plusieurs boutons'),
        (H + 'GROUP = SW1 : EXCLUSIVE\nSW1 = a\n', 'RADIO ou MOMENTARY'),
        (H + 'SW1 = a, A, PAGE_NEXT\n', 'seulement pour un bouton MOMENTARY'),
        (H + 'GROUP = SW1 : MOMENTARY\nSW1 = a, A, L30, RED, -, DEFAULT\n', 'DEFAULT sans objet'),
        (H + 'GROUP = SW1 : MOMENTARY\nSW1 = a, A, L30, RED, -, BLINK=ACTIVE\n', 'BLINK non permis'),
        (H + 'GROUP = SW1 : MOMENTARY\nSW1 = a, A, PAGE_NEXT PAGE_PREV\n', 'une seule fois par bouton'),
        (H + 'GROUP = SW1 : MOMENTARY\nSW1 = a, A, GV9=100\n', 'deux valeurs ON/OFF'),
        (H + 'SW1 = a\n[GLOBAL]\nSW2 = b\n', 'section inconnue [GLOBAL]'),
        (H + 'SWITCH = SA_\nSW1 = a\n', 'doit etre un inter momentane'),
        (H + 'SWITCH = SW3_\nSW1 = a\n', 'est un bouton de fonction'),
        (H + 'SWITCH = Ail+\nSW1 = a\n', 'sert deja a tourner les pages'),
        (H + 'SWITCH = XX_\nSW1 = a\n', 'inter introuvable'),
        (H + 'MOMENTARY_TIME = 0\nSW1 = a\n', 'MOMENTARY_TIME entre 0.1 et 5'),
        (H + 'MOMENTARY_TIME = 9\nSW1 = a\n', 'MOMENTARY_TIME entre 0.1 et 5'),
        (H + 'NAME = X\n', 'parametre inconnu : NAME'),
        (H + 'TITLE = YES\n', 'parametre inconnu : TITLE'),
        (H + 'GROUP_INDICATOR = ON\n', 'parametre inconnu : GROUP_INDICATOR'),
        (H + 'MAX_COLUMNS = 2\n', 'MAX_COLUMNS = 3 au moins'),
        (H + 'SW1 = a\n' + H, 'une seule section [FOOTER_MENU]'),
        (H + 'SW1 = a, A, L10\n', 'L10 est deja utilise'),
    )
    for ftr, msg in cases:
        s = boot(with_footer(ftr))
        check(state(s)['status'] == 1 and msg in err(s), '%r -> %r' % (ftr, err(s)))
    # MOMENTARY et PAGE_PREV refuses dans une page
    t = with_footer('').replace('GROUP  = SW5 : EXCLUSIVE', 'GROUP  = SW5 : MOMENTARY')
    s = boot(t)
    check(state(s)['status'] == 1 and 'RADIO ou EXCLUSIVE' in err(s), 'MOMENTARY dans une page : %r' % err(s))
    t = with_footer('').replace('SW6 = fm-3,     MODVOL_3,     L12', 'SW6 = fm-3,     MODVOL_3,     PAGE_NEXT')
    s = boot(t)
    check(state(s)['status'] == 1 and 'seulement pour un bouton MOMENTARY' in err(s), 'PAGE_NEXT dans une page : %r' % err(s))
    # inter accepte : trim, inter logique, inversion ; sans ligne SWITCH : SF_
    for sw in ('Thr+', 'L40', '!SF_', 'SF^'):
        s = boot(with_footer(H + 'SWITCH = %s\nSW1 = a\n' % sw))
        check(state(s)['status'] == 0, 'SWITCH = %s : %s' % (sw, err(s)))
    s = boot(with_footer(H + 'SW1 = a\n'))
    check(state(s)['status'] == 0 and state(s)['ftr'] == 0, 'sans SWITCH : %s' % err(s))
    s.radio.set_sw(SF, True)
    s.step(1)
    check(state(s)['ftr'] == 1, 'sans SWITCH : SF_ par defaut')
    # "!SF_" : menu affiche sauf quand SF est en bas
    s = boot(with_footer(H + 'SWITCH = !SF_\nSW1 = a\n'))
    check(state(s)['ftr'] == 1, '!SF_ au repos : menu affiche')
    # inter momentane refuse s'il n'est pas de type Toggle sur la radio
    s = boot(with_footer(H + 'SW1 = a\n'), phys_types={})
    check(state(s)['status'] == 1 and 'doit etre un inter momentane' in err(s), 'SF en 3 positions : %r' % err(s))
    # page unique : pas de trim exige, le menu fonctionne
    one = with_footer(FTR_DEFAULT, pages=PAGES[:PAGES.index('\n[PAGE]\n', 5)])
    s = boot(one)
    check(state(s)['status'] == 0 and state(s)['n'] == 1, 'une page + Footer : %s' % err(s))
    s.radio.set_sw(SF, True)
    s.step(1)
    tap(s, 6, 2)
    check(state(s)['page'] == 1 and state(s)['mask'] == 32, 'une seule page : NEXT sans effet, impulsion affichee')


def test_pictogram_parsing():
    base = with_footer('[FOOTER_MENU]\nSW1 = a, @@\n')
    for txt, ok, msg in (('£P£STAR£P£', True, ''),
                         ('£p£star_off£p£', True, ''),
                         ('£P£ARROW_X£P£', False, 'pictogramme inconnu : ARROW_X'),
                         ('GO £P£STAR£P£', False, 'ne doit contenir que son code'),
                         ('£P£STAR', False, 'ne doit contenir que son code')):
        s = boot(base.replace('@@', txt))
        check((state(s)['status'] == 0) == ok and msg in err(s), '%r -> %r' % (txt, err(s)))
    # TEXT_OFF
    s = boot(with_footer('[FOOTER_MENU]\nSW1 = a, A, -, RED, -, TEXT_OFF=£P£NOPE£P£\n'))
    check(state(s)['status'] == 1 and 'pictogramme inconnu : NOPE' in err(s), 'TEXT_OFF : %r' % err(s))
    # fichier en ANSI (Latin-1) : le signe livre sur 1 octet
    d = sd_with(None)
    txt = with_footer('[FOOTER_MENU]\nSW1 = a, £P£PLAY£P£, -, RED, -, TEXT_OFF=£P£PLAY_OFF£P£\n')
    txt = re.sub(r'(?m)^LOCK_(ARMED|TOUCH|TEXT)\s*=.*$', '', txt)
    open(os.path.join(d, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), 'wb').write(txt.encode('latin-1', errors='replace'))
    s = Sim(d)
    s.boot()
    s.step(2)
    check(state(s)['status'] == 0, 'fichier ANSI : %s' % err(s))
    # la liste des noms est la meme dans la bibliotheque et dans le widget
    lib = open(os.path.join(T.SD_SRC, 'SCRIPTS/SWPAGE/swlib.lua'), encoding='latin-1').read()
    wid = open(os.path.join(T.SD_SRC, 'WIDGETS/SwPage/main.lua'), encoding='latin-1').read()
    names = re.search(r'M\.PICNAMES = "([^"]*)" \.\.\s*"([^"]*)"', lib)
    libnames = (names.group(1) + names.group(2)).split()
    widnames = re.findall(r'^  (\w+)\s*= [">]', wid[wid.index('local PICDEF'):wid.index('local PICS ')], re.M)
    check(sorted(libnames) == sorted(widnames) == sorted(PICNAMES), 'noms : %r / %r' % (libnames, widnames))
    check(len(PICNAMES) >= 20, 'une vingtaine de pictogrammes')


def pic_pages(names, nbtn=6):
    """Pages de pictogrammes : chaque nom en forme pleine (actif) et en contour (inactif)."""
    out = []
    for k in range(0, len(names), nbtn):
        chunk = names[k:k + nbtn]
        out.append('[PAGE]\nNAME = P%d\n' % (k // nbtn + 1))
        for i, n in enumerate(chunk):
            out.append('SW%d = p%d, \u00a3P\u00a3%s_ON\u00a3P\u00a3, -, YELLOW, GREEN, TEXT_OFF=\u00a3P\u00a3%s_OFF\u00a3P\u00a3\n' % (i + 1, i, n, n))
    return ''.join(out)


def widget(s, zw, zh):
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, worst, _ = load_widget(W, m, zw, zh)
    check(w.err is None, 'widget : %r' % w.err)
    return W, m, w, worst


def frame(W, m, w):
    W.draw.clear()
    _, c = W.count(m.refresh, w, None, None)
    return list(W.draw), c


def test_widget_footer_and_pictograms_all_radios():
    worst_all = 0
    radios = [p for p in PROFILES if PROFILES[p]['cfs'] >= 4 and p != 'gx10']    # GX10 : EdgeTX plus recent
    for prof in radios:
        P = PROFILES[prof]
        zw, zh = P['zone']
        nb = P['cfs']
        toggle = not P['rgb']                       # sans LEDs pilotables : boutons en Toggle
        ftr, general = FTR_DEFAULT, ''
        if nb == 4:
            ftr = re.sub(r'(?m)^(GROUP = SW[45] : \w+|SW[45] = .*)\n', '', ftr)
            ftr = ftr.replace('GROUP = SW6 : MOMENTARY', 'GROUP = SW4 : MOMENTARY').replace('SW6 = next', 'SW4 = next')
            general = 'BUTTONS = SW1 SW2 SW3 SW4 - -'
        t = with_footer(ftr, general=general, pages=pic_pages(PICNAMES, nb))
        s = boot(t, profile=prof, cfs_types=[1 if toggle else 2] * nb)
        check(state(s)['status'] == 0, '%s : %s' % (prof, err(s)))

        def press(i):
            if toggle:
                s.radio.hold(i, True)
                s.step(1)
                s.radio.hold(i, False)
            else:
                s.radio.push(i)
            s.step(1)

        W, m, w, worst = widget(s, zw, zh)
        worst_all = max(worst_all, worst)
        for p in range(1, state(s)['n'] + 1):
            for flip in (False, True):
                if flip:
                    for i in range(1, nb + 1):
                        press(i)
                frame(W, m, w)
                d, c = frame(W, m, w)
                worst_all = max(worst_all, c)
                check(c < 20000, '%s page %d : %d instructions' % (prof, p, c))
                bad = [x for x in d if not in_zone(x, zw, zh)]
                check(not bad, '%s page %d : hors zone %r' % (prof, p, bad[:3]))
                L = w.L
                tris = [x for x in d if x[0] == 'tri']
                check(len(tris) > 0, '%s page %d : pictogrammes dessines' % (prof, p))
                # chaque point de pictogramme est dans une case, a l'interieur de ses traits
                boxes = [(L.bx[k], L.by[k], L.bw[k], L.bh[k]) for k in range(1, L.nb + 1)]
                for x in tris:
                    for i in (1, 3, 5):
                        px, py = x[i], x[i + 1]
                        check(any(bx + 2 <= px <= bx + bw - 3 and by + 2 <= py <= by + bh - 3 for bx, by, bw, bh in boxes),
                              '%s : point %r hors des cases' % (prof, (px, py)))
            s.nav('Ail+')
        # menu Footer : affiche a la place des boutons, cases MOMENTARY en pointilles
        s.radio.set_sw(SF, True)
        s.step(1)
        d, c = frame(W, m, w)           # mise en page du Footer (un appel seul)
        check(c < 20000, '%s : mise en page du Footer %d' % (prof, c))
        d, c = frame(W, m, w)
        worst_all = max(worst_all, c)
        check(c < 20000 and all(in_zone(x, zw, zh) for x in d), '%s Footer : %d instructions' % (prof, c))
        tx = [x[3] for x in d if x[0] == 'text']
        check(not any(t_.startswith('\u00a3') or t_.startswith('#') for t_ in tx), 'aucun code de pictogramme ecrit')
        check('VIDE' in tx, '%s : cases vides du Footer' % prof)
        F = w.FTL
        check(F is not None and F.ftr and not F.ind and not F.title, '%s : mise en page du Footer' % prof)
        n_ann = len([x for x in d if x[0] == 'annulus' and x[2] >= w.FTL.y0])
        check(n_ann >= 8, '%s : arrondis en pointilles (%d arcs)' % (prof, n_ann))
        # impulsion : la case de SW1 n'est plus en pointilles
        press(1)
        d2, c = frame(W, m, w)
        check(state(s)['mask'] & 1, '%s : impulsion SW1' % prof)
        check(c < 20000 and all(in_zone(x, zw, zh) for x in d2), '%s Footer impulsion' % prof)
        check(len([x for x in d2 if x[0] == 'annulus' and x[2] >= w.FTL.y0]) < n_ann, '%s : SW1 actif : moins de pointilles' % prof)
        s.radio.set_sw(SF, False)
        s.step(2)
        d, c = frame(W, m, w)
        check(c < 20000, '%s retour page : %d' % (prof, c))
    print('   pictogrammes (%d) et menu Footer sur %d radios : %d instructions au pire par appel (limite 20000)'
          % (len(PICNAMES), len(radios), worst_all))


def test_footer_layout_replaces_status_table():
    s = boot(USER.replace('NAME   = GAZ+PID', 'NAME   = GAZ+PID\nTITLE  = YES'))
    check(state(s)['status'] == 0, err(s))
    W, m, w, _ = widget(s, 480, 275)
    d, _ = frame(W, m, w)
    tx = [x[3] for x in d if x[0] == 'text']
    check('MOT_20%' in tx and 'GAZ+PID' in tx and 'DISARMED' in tx, 'page 1 avec titre et tableau d\'etat')
    top_before = [x for x in d if x[0] in ('fill', 'rect', 'annulus', 'text') and x[2] < 2 * 54]
    s.radio.set_sw(SF, True)
    s.step(1)
    frame(W, m, w)
    d, _ = frame(W, m, w)
    tx = [x[3] for x in d if x[0] == 'text']
    check('MOT_20%' in tx and 'MODVOL_1' in tx, 'Footer : les boutons de la page restent affiches : %r' % tx)
    check('DISARMED' not in tx and 'HORIZON' not in tx and '25MW' not in tx, 'Footer : tableau d\'etat masque : %r' % tx)
    check('GAZ+PID' in tx, 'titre garde : il reste au-dessus du Footer')
    F = w.FTL
    check(F.rh == 54 and F.y0 == 275 - 2 * 54 and F.rows == 2, 'Footer : 2 lignes de 54 px calees en bas (%d, %d)' % (F.rh, F.y0))
    check(all(F.by[k] >= F.y0 - 1 and F.by[k] + F.bh[k] <= 275 for k in range(1, 7)), 'cases du Footer dans le bas de la zone')
    top_after = [x for x in d if x[0] in ('fill', 'rect', 'annulus', 'text') and x[2] < 2 * 54]
    check(top_after == top_before, 'lignes du haut dessinees exactement comme avant')
    s.nav('Ail+')
    d, _ = frame(W, m, w)
    tx2 = [x[3] for x in d if x[0] == 'text']
    check('VIDE' in tx2 and 'LED_ON' in tx2, 'page 2 en haut, Footer identique en bas')
    # Footer sur une ligne : cale tout en bas, le tableau d'etat (2 lignes) entierement masque
    one = USER.replace('[FOOTER_MENU]\nSWITCH         = SF_\nMAX_COLUMNS    = 3', '[FOOTER_MENU]\nSWITCH         = SF_\nMAX_COLUMNS    = 6')
    s = boot(one)
    check(state(s)['status'] == 0, err(s))
    W, m, w, _ = widget(s, 480, 275)
    s.radio.set_sw(SF, True)
    s.step(1)
    frame(W, m, w)
    d, _ = frame(W, m, w)
    F = w.FTL
    tx = [x[3] for x in d if x[0] == 'text']
    check(F.rows == 1 and F.y0 == 275 - 54, 'une ligne de Footer tout en bas (%d)' % F.y0)
    check('DISARMED' not in tx and 'TORT_OFF' not in tx, 'tableau d\'etat entierement masque')
    check(all(in_zone(x, 480, 275) for x in d), 'dans la zone')


def test_engine_cost_and_no_garbage_with_footer():
    s = boot(USER)
    s.radio.set_sw(SF, True)
    E = s.eng_state
    costs = []
    for _ in range(40):
        s.radio.t += 5
        s.radio.tick100()
        _, c = E.count(s.engine.run)
        costs.append(c)
    check(max(costs) < 1100, 'cycle moteur avec le Footer : %d' % max(costs))
    e0, e1, e2 = alloc_probe.engine_alloc(USER, 3000, hold=(SF,))
    w0, w1, w2 = alloc_probe.widget_alloc(USER, 3000, (), hold=(SF,))
    check(e2 <= e1 + 64, 'moteur, Footer affiche : %d octets en 3000 cycles' % e2)
    check(w2 <= w1 + 64, 'widget, Footer affiche : %d octets en 3000 affichages' % w2)
    w0, w1, w2 = alloc_probe.widget_alloc(USER, 3000, (), hold=(SF,), retained=True)
    check(w2 <= w1 + 64, 'widget, dessin retenu, Footer affiche : %d octets en 3000 affichages' % w2)
    t = with_footer('', pages=pic_pages(PICNAMES[:12]))
    w0, w1, w2 = alloc_probe.widget_alloc(t, 3000, (1, 3))
    check(w2 <= w1 + 64, 'widget, pictogrammes : %d octets en 3000 affichages' % w2)
    print('   Footer affiche : cycle moteur %d instructions au pire, 0 octet alloue au repos (moteur et widget)' % max(costs))


def test_widget_random_states_with_footer():
    """Etats publies au hasard (Footer ou non, boutons actifs et defauts quelconques) : le widget dessine
    toujours dans sa zone, sans erreur, sous la limite d'instructions."""
    import random
    rng = random.Random(7)
    t = USER.replace('SW2 = prev', 'SW2 = prev').replace('[FOOTER_MENU]\n', '[FOOTER_MENU]\nSW3 = t, \u00a3P\u00a3PARAM\u00a3P\u00a3, L40, RED, GREEN, TEXT_OFF=\u00a3P\u00a3PARAM_OFF\u00a3P\u00a3, BLINK=ACTIVE\n', 1)
    s = boot(t)
    check(state(s)['status'] == 0, err(s))
    W, m, w, _ = widget(s, 480, 275)
    worst = 0
    for k in range(5000):
        s.radio.t += rng.randint(1, 40)
        s.radio.shm[15] += 1
        s.radio.shm[14] = (rng.randint(1, 5) + 5 * 16 + rng.randrange(64) * 256 + (rng.randrange(64) if k % 7 == 0 else 0) * 16384
                           + rng.randrange(2) * 4194304)
        W.draw.clear()
        _, c = W.count(m.refresh, w, None, None)
        worst = max(worst, c)
        check(w.err is None and all(in_zone(x, 480, 275) for x in W.draw), 'etat %d' % k)
        check(not any(x[0] == 'lines' for x in W.draw), 'aucun message d\'erreur : %r' % [x for x in W.draw if x[0] == 'lines'][:1])
    check(worst < 20000, 'cout %d' % worst)
    print('   5000 etats au hasard avec et sans Footer : %d instructions au pire' % worst)


def test_worst_cost_pictograms_page_and_footer():
    """Pire cas : les pictogrammes les plus lourds sur les 6 boutons de chaque page ET du Footer, changements
    de page et d'etats pendant que le Footer est affiche, sur les radios aux trois jeux de polices."""
    heavy = ['PARAM', 'STAR', 'SOUND', 'LOCK', 'UNLOCK', 'CROSS']
    ftr = '[FOOTER_MENU]\n' + ''.join('SW%d = f%d, \u00a3P\u00a3%s\u00a3P\u00a3, -, YELLOW, GREEN, TEXT_OFF=\u00a3P\u00a3%s_OFF\u00a3P\u00a3\n'
                                       % (i + 1, i, n, n) for i, n in enumerate(heavy))
    status = USER[USER.index('\n[STATUS]\n'):USER.index('\n[FOOTER_MENU]\n')]
    worst_all = 0
    for prof in ('tx15', 'tx16smk3', 't18h7', 'v12'):
        zw, zh = PROFILES[prof]['zone']
        s = boot(with_footer(ftr, pages=pic_pages(heavy * 3) + status), profile=prof)
        check(state(s)['status'] == 0, '%s : %s' % (prof, err(s)))
        W, m, w, worst = widget(s, zw, zh)
        worst_all = max(worst_all, worst)
        for hold in (False, True):
            s.radio.set_sw(SF, hold)
            s.step(1)
            for k in range(24):
                d, c = frame(W, m, w)
                worst_all = max(worst_all, c)
                check(c < 20000 and all(in_zone(x, zw, zh) for x in d), '%s : %d instructions' % (prof, c))
                if k % 3 == 2:
                    for i in range(1, 7):
                        s.radio.push(i)
                    s.step(1)
                if k % 4 == 3:
                    s.nav('Ail+')
    check(worst_all < 18000, 'pire cas %d' % worst_all)
    print('   pire cas (12 pictogrammes lourds, page + Footer) : %d instructions par appel (limite 20000)' % worst_all)


def test_status_alarms_over_footer():
    """Footer affiche : une case du tableau d'etat qui clignote (alarme) est dessinee par-dessus le Footer,
    a sa place exacte, pendant sa phase allumee seulement ; les autres cases restent masquees."""
    s = boot(USER)
    s.radio.ch = [0] * 32
    s.radio.ch[4] = 1024                    # CH5 = 100 % : ARMED, FILL rouge, BLINK=YES
    s.radio.ch[6] = 1024                    # CH7 = 100 % : TORTUE, FILL rouge, BLINK=YES
    W, m, w, _ = widget(s, 480, 275)
    s.radio.set_sw(SF, True)
    s.step(1)
    frame(W, m, w)
    S = w.S
    red = None
    seen_on = seen_off = 0
    for ph in range(0, 100, 5):
        s.radio.t = (s.radio.t // 100 + 1) * 100 + ph
        s.radio.shm[15] += 1
        d, c = frame(W, m, w)
        check(c < 20000 and all(in_zone(x, 480, 275) for x in d), 'phase %d' % ph)
        tx = [x[3] for x in d if x[0] == 'text']
        check('HORIZON' not in tx and 'AIRM_OFF' not in tx and '25MW' not in tx, 'cases fixes masquees : %r' % tx)
        on = ph < 50
        if on:
            seen_on += 1
            check('ARMED' in tx and 'TORTUE' in tx, 'phase allumee : alarmes affichees : %r' % tx)
            for i in (1, 4):
                rects = [x for x in d if x[0] == 'fill' and (x[1], x[2], x[3], x[4]) == (S.x0[i], S.y0[i], S.bw[i], S.bh[i])]
                check(len(rects) == 2, 'case S%d : fond noir puis fond rouge a sa place exacte : %r' % (i, rects))
            # dessinees apres le Footer (par-dessus)
            last_ftr = max(k for k, x in enumerate(d) if x[0] == 'text' and x[3] == 'VIDE')
            first_alarm = min(k for k, x in enumerate(d) if x[0] == 'text' and x[3] == 'ARMED')
            check(first_alarm > last_ftr, 'alarme par-dessus le Footer')
        else:
            seen_off += 1
            check('ARMED' not in tx and 'TORTUE' not in tx, 'phase eteinte : Footer visible : %r' % tx)
    check(seen_on and seen_off, '')
    # SF relache : tableau d'etat normal
    s.radio.set_sw(SF, False)
    s.step(1)
    d, _ = frame(W, m, w)
    tx = [x[3] for x in d if x[0] == 'text']
    check('HORIZON' in tx and 'VIDE' not in tx, 'tableau d\'etat normal')


def test_user_file_unchanged_navigation():
    """Le fichier livre garde le trim T1 pour tourner les pages."""
    s = boot(USER)
    s.nav('Ail+')
    check(state(s)['page'] == 2, 'Ail+')
    s.nav('Ail-')
    s.nav('Ail-')
    check(state(s)['page'] == 5, 'Ail- deux fois')


def test_footer_several_switches_and_trim_names():
    """SWITCH : jusqu'a 6 inters (l'un ou l'autre affiche le menu) ; trims nommes T1- .. T4+ par leur place."""
    base = USER.replace('SWITCH         = SF_', 'SWITCH         = SF_, T3-, T3+, T2-, T2+')
    check(base != USER, 'ligne SWITCH remplacee')
    s = boot(base)
    check(state(s)['status'] == 0, err(s))
    # mode 2 : T3 = trim des gaz (Thr), T2 = trim de profondeur (Ele)
    for name in (SF, 'Thr-', 'Thr+', 'Ele-', 'Ele+'):
        check(state(s)['ftr'] == 0, 'menu cache avant %s' % name)
        s.radio.set_sw(name, True)
        s.step(2)
        check(state(s)['ftr'] == 1, '%s maintenu : menu Footer affiche' % name)
        tap(s, 6, 2)                      # SW6 = page suivante (MOMENTARY) : agit bien dans le Footer
        s.radio.set_sw(name, False)
        s.step(12)
        check(state(s)['ftr'] == 0, '%s relache : menu cache' % name)
    # deux inters maintenus, un seul relache : le menu reste
    s.radio.set_sw('Thr+', True)
    s.radio.set_sw(SF, True)
    s.step(2)
    s.radio.set_sw('Thr+', False)
    s.step(2)
    check(state(s)['ftr'] == 1, 'un inter encore actif : menu affiche')
    s.radio.set_sw(SF, False)
    s.step(2)
    check(state(s)['ftr'] == 0, 'tous relaches : menu cache')
    # noms T1..T4 selon le mode : T2- = Thr- en mode 1, Ele- en mode 2 ; T4+ = Rud+ (modes 1, 2), Ail+ (3, 4)
    for mode, t2, t4 in ((1, 'Thr-', 'Rud+'), (2, 'Ele-', 'Rud+'), (3, 'Thr-', 'Ail+'), (4, 'Ele-', 'Ail+')):
        cfg = USER.replace('SWITCH         = SF_', 'SWITCH         = T2-, T4+').replace(
            'PAGE_PREV    = Ail-', 'PAGE_PREV    = L40').replace('PAGE_NEXT    = Ail+', 'PAGE_NEXT    = L41')
        s = boot(cfg, stick_mode=mode)
        check(state(s)['status'] == 0, 'mode %d : %s' % (mode, err(s)))
        for name in (t2, t4):
            s.radio.set_sw(name, True)
            s.step(2)
            check(state(s)['ftr'] == 1, 'mode %d : %s affiche le menu' % (mode, name))
            s.radio.set_sw(name, False)
            s.step(2)
            check(state(s)['ftr'] == 0, 'mode %d : %s relache' % (mode, name))
    # PAGE_PREV / PAGE_NEXT acceptent aussi T1- / T1+
    s = boot(USER.replace('PAGE_PREV    = Ail-', 'PAGE_PREV    = T1-').replace('PAGE_NEXT    = Ail+', 'PAGE_NEXT    = T1+, L26'))
    check(state(s)['status'] == 0, err(s))
    s.nav('Ail+')
    check(state(s)['page'] == 2, 'T1+ = Ail+ en mode 2')
    # six inters acceptes, sept refuses, doublons et conflits refuses
    six = 'SWITCH         = SF_, T3-, T3+, T2-, T2+, L50'
    s = boot(USER.replace('SWITCH         = SF_', six))
    check(state(s)['status'] == 0, 'six inters : %s' % err(s))
    for b, msg in ((six + ', L51', '6 inters au plus'),
                   ('SWITCH         = SF_, T3-, Thr-', 'cite deux fois'),
                   ('SWITCH         = SF_, T1-', 'sert deja a tourner les pages'),
                   ('SWITCH         = SF_, SA_', 'doit etre un inter momentane'),
                   ('SWITCH         = SF_, T9-', 'inter introuvable'),
                   ('SWITCH         = ,', 'SWITCH')):
        s = boot(USER.replace('SWITCH         = SF_', b))
        check(state(s)['status'] == 1 and msg in err(s), '%s -> %r' % (b, err(s)))


if __name__ == '__main__':
    tests = [v for k, v in sorted(globals().items()) if k.startswith('test_')]
    only = sys.argv[1:]
    for t in tests:
        if only and t.__name__ not in only:
            continue
        t()
        print('OK  ', t.__name__)
    print('%d verifications reussies' % T.passed)
