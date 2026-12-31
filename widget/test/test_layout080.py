"""Essais de la version 0.8.0 : noms en anglais (anciens noms refuses avec le nouveau), titre de page,
temoins de groupe, nombre de colonnes, tableau d'etat de 1 a 12 cases, ecran 1 x 1 exige, plein
ecran, refus par le moteur d'une page qui ne tient pas, combinaisons sur toutes les radios, pires couts.
"""
import itertools, math, os, random, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import harness
from harness import Sim, PROFILES, FONTS, FONT_BOLD, FONT_XS, message_of
import test_swpage as T
from test_swpage import sd_with, check, load_widget, in_zone, texts, lvgl_pixels
from radios import USER
import test_radios as TR

HEAD = USER[:USER.index('\n[PAGE]\n') + 1]
STATUS = USER[USER.index('\n[STATUS]\n'):]

P6 = """[PAGE]
NAME = %s
%s
GROUP = SW1 SW2 SW3 : RADIO
GROUP = SW4 SW5 SW6 : RADIO
SW1 = pcent_1,  MOT_20%%,  GV1=60  GV2=-40, RED,    -
SW2 = pcent_2,  MOT_60%%,  GV1=80  GV2=-20, ORANGE, -
SW3 = pcent_3,  MOT_100%%,  GV1=100 GV2=0,  GREEN,  -
SW4 = fm-1,     MODVOL_1,     L10,  RED,    -
SW5 = fm-2,     MODVOL_2,     L11,  AMBER,  -
SW6 = fm-3,     MODVOL_3,     L12,  GREEN,  -
"""
SINGLES = """[PAGE]
NAME = %s
%s
SW1 = a, ARM, -, RED, -
SW2 = b, BEEP, -, YELLOW, GREEN
SW3 = c, LEDS, -, GREEN, -, TEXT_OFF=LEDS_OFF
SW4 = d, VTX, -, BLUE, -
SW5 = e, REC, -, RED, -
SW6 = f, OSD, -, WHITE, -
"""
WRAP = """[PAGE]
NAME = %s
%s
GROUP = SW1 SW2 : EXCLUSIVE
GROUP = SW3 SW4 SW5 : RADIO
SW1 = a, UN, -, RED, -
SW2 = b, DEUX, -, ORANGE, -
SW3 = c, TROIS, -, GREEN, BLUE
SW4 = d, QUATRE, -, YELLOW, -
SW5 = e, CINQ, -, RED, -
SW6 = f, SIX, -, WHITE, -
"""
PA = 'BUTTONS = SW1 SW2 SW3 SW4 - -\n'
P4 = """[PAGE]
NAME = %s
%s
GROUP = SW1 SW2 SW3 : RADIO
SW1 = a, ANGLE, L10, GREEN, -
SW2 = b, HORIZON, L11, AMBER, -
SW3 = c, ACRO, L12, RED, -
SW4 = d, BEEP, -, YELLOW, -
"""


def cfg(pages, general='', status=STATUS):
    head = HEAD
    # un parametre donne ici remplace celui du fichier livre (sinon la ligne du fichier, plus bas, l'emporterait)
    for line in general.splitlines():
        k = line.split('=')[0].strip()
        if k:
            head = re.sub(r'(?m)^%s\s*=.*$' % re.escape(k), '', head)
    if 'SW4 - -' in general:
        # radio a 4 boutons : le bouton NEXT du menu Footer du fichier livre passe de SW6 a SW4
        status = re.sub(r'(?m)^(GROUP = SW[45] : \w+|SW[45] = .*)\n', '', status)
        status = status.replace('GROUP = SW6 : MOMENTARY', 'GROUP = SW4 : MOMENTARY').replace('\nSW6 = next', '\nSW4 = next')
    return head.replace('[GENERAL]\n', '[GENERAL]\n' + general, 1) + pages + status


def status_cfg(n, cols, texts_=None):
    out = '\n[STATUS]\nCELLS = %d\nMAX_COLUMNS = %d\n' % (n, cols)
    for i in range(1, n + 1):
        t = texts_[i - 1] if texts_ else 'S_%d' % i
        out += 'S%d = CH%d\nS%d = 0, x, %s, NONE\nS%d = 100, y, %s, FILL, RED\n' % (i, i, i, t, i, t[::-1][:8])
    return out


def opts(prof):
    return {} if PROFILES[prof]['rgb'] else TR.TOGGLE


def boot(text, prof='tx15', zone=None, **kw):
    s = Sim(sd_with(text), profile=prof, **(kw or opts(prof)))
    s.radio.ch = [0] * 32
    s.boot()
    s.step(4)
    return s


def err(s):
    return s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '').strip()


def expect_error(text, msg, prof='tx15', **kw):
    s = boot(text, prof, **kw)
    check(s.state()['status'] == 1 and msg in err(s), '%s : erreur %r attendue, obtenu %r' % (prof, msg, err(s)))
    s.step(5)
    check(s.radio.buf == [] and s.radio.gv_writes == 0 and not any(s.radio.ls), 'fichier refuse : aucune sortie ecrite')
    return err(s)


def show(s, zone=None):
    """Charge le widget dans la zone (1 x 1 par defaut) et retourne (W, m, w) apres un affichage complet."""
    zw, zh = zone or s.radio.profile['zone']
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, _, _ = load_widget(W, m, zw, zh)
    check(w.err is None, 'widget : %r' % w.err)
    for _ in range(2):
        s.radio.shm[15] += 1
        W.draw.clear()
        m.refresh(w, None, None)
    check(not message_of(W.draw), 'message inattendu : %r' % message_of(W.draw))
    return W, m, w


def redraw(s, W, m, w):
    s.radio.shm[15] += 1
    W.draw.clear()
    _, c = W.count(m.refresh, w, None, None)
    return c


# ---------------------------------------------------------------------------------------------
def test_renamed_keys():
    """Un nom francais (forme de travail avant 0.8.0) est un nom inconnu : refuse, sans mention de renommage."""
    page = '[PAGE]\nSW1 = a, A, L01\n'
    cases = [
        ('[GENERAL]\nPAGE_PREC = Ail-\n' + page, 'ligne 2 : PAGE_PREC a ete renomme PAGE_PREV'),
        ('[GENERAL]\nPAGE_SUIV = Ail+\n' + page, 'PAGE_SUIV a ete renomme PAGE_NEXT'),
        ('[GENERAL]\nBOUTONS = SW1 SW2 SW3 SW4 SW5 SW6\n' + page, 'BOUTONS a ete renomme BUTTONS'),
        ('[GENERAL]\nCOMPTEUR_VG = 9\n' + page, 'COMPTEUR_VG a ete renomme PAGE_COUNTER_GV'),
        ('[GENERAL]\nSONS = /SOUNDS/fr/\n' + page, 'SONS a ete renomme SOUND_DIR'),
        ('[GENERAL]\nMUET = SC-\n' + page, 'MUET a ete renomme MUTE'),
        ('[GENERAL]\nANNONCE_PAGE = OUI\n' + page, 'ANNONCE_PAGE a ete renomme ANNOUNCE_PAGE'),
        ('[GENERAL]\nANNONCE_DELAI = 0.6\n' + page, 'ANNONCE_DELAI a ete renomme ANNOUNCE_DELAY'),
        ('[GENERAL]\nANNONCE_DELAI_PAGE = 0.3\n' + page, 'ANNONCE_DELAI_PAGE a ete renomme ANNOUNCE_PAGE_DELAY'),
        ('[GENERAL]\nDEMARRAGE = MEMOIRE\n' + page, 'DEMARRAGE a ete renomme STARTUP'),
        ('[GENERAL]\nSURBRILLANCE = FOND\n' + page, 'SURBRILLANCE a ete renomme HIGHLIGHT'),
        ('[GENERAL]\nCASE_CHIFFRE = FOND\n' + page, 'CASE_CHIFFRE a ete renomme INDICATOR_STYLE'),
        ('[GENERAL]\nOMBRE = OUI\n' + page, 'OMBRE a ete renomme SHADOW'),
        ('[GENERAL]\nTEXTE_VIDE = VIDE\n' + page, 'TEXTE_VIDE a ete renomme EMPTY_TEXT'),
        ('[GENERAL]\nANNOUNCE_PAGE = OUI\n' + page, 'OUI a ete renomme YES'),
        ('[GENERAL]\nSHADOW = NON\n' + page, 'NON a ete renomme NO'),
        ('[GENERAL]\nSTARTUP = MEMOIRE\n' + page, 'MEMOIRE a ete renomme MEMORY'),
        ('[GENERAL]\nSTARTUP = DEFAUT\n' + page, 'DEFAUT a ete renomme DEFAULT'),
        ('[GENERAL]\nHIGHLIGHT = CADRE\n' + page, 'CADRE a ete renomme FRAME'),
        ('[GENERAL]\nINDICATOR_STYLE = FOND\n' + page, 'FOND a ete renomme FILL'),
        ('[GENERAL]\nLED_OFF = BLEU_RM\n' + page, 'BLEU_RM a ete renomme RM_BLUE'),
        ('[PAGE]\nNOM = X\nSW1 = a\n', 'NOM a ete renomme NAME'),
        ('[PAGE]\nSON = x\nSW1 = a\n', 'SON a ete renomme SOUND'),
        ('[PAGE]\nGROUPE = SW1 SW2\nSW1 = a\nSW2 = b\n', 'GROUPE a ete renomme GROUP'),
        ('[PAGE]\nGROUP = SW1 SW2 : EXCLU\nSW1 = a\nSW2 = b\n', 'EXCLU a ete renomme EXCLUSIVE'),
        ('[PAGE]\nSW1 = a, A, L01, ROUGE\n', 'couleur ROUGE a ete renomme RED'),
        ('[PAGE]\nSW1 = a, A, L01, RED, VERT\n', 'couleur VERT a ete renomme GREEN'),
        ('[PAGE]\nSW1 = a, A, VG1=1/0\n', 'VG a ete renomme GV'),
        ('[PAGE]\nSW1 = a, A, L01, RED, -, DEFAUT\n', 'DEFAUT a ete renomme DEFAULT'),
        ('[PAGE]\nSW1 = a, A, L01, RED, -, MUET\n', 'MUET a ete renomme MUTE'),
        ('[PAGE]\nSW1 = a, A, L01, RED, -, TEXTE_OFF=x\n', 'TEXTE_OFF a ete renomme TEXT_OFF'),
        ('[PAGE]\nSW1 = a, A, L01, RED, -, SON_OFF=x\n', 'SON_OFF a ete renomme SOUND_OFF'),
        ('[PAGE]\nSW1 = a, A, L01, RED, GREEN, BLINK=HAUT\n', 'HAUT a ete renomme ACTIVE'),
        ('[PAGE]\nSW1 = a, A, L01, RED, GREEN, BLINK=BAS\n', 'BAS a ete renomme INACTIVE'),
        ('[PAGE]\nSW1 = AUCUN\n', 'AUCUN a ete renomme NONE'),
        ('[PAGE]\nSW1 = a\n[ETATS]\n', '[ETATS] a ete renomme [STATUS]'),
        ('[PAGE]\nSW1 = a\n[STATUS]\nE1 = CH5\n', 'E1 a ete renomme S1'),
        ('[PAGE]\nSW1 = a\n[STATUS]\nS1 = CH5\nS1 = 0, x, X, FOND, RED\n', 'FOND a ete renomme FILL'),
        ('[PAGE]\nSW1 = a\n[STATUS]\nS1 = CH5\nS1 = 0, x, X, FILL, RED, BLINK=OUI\n', 'OUI a ete renomme YES'),
    ]
    for text, msg in cases:
        if text == '[PAGE]\nSW1 = AUCUN\n':
            continue                      # AUCUN est un nom d'annonce valide comme un autre
        s = boot(text)
        e = err(s)
        check(s.state()['status'] != 0 and 'renomme' not in e and 'ligne ' in e, '%r : %r' % (text, e))
    # les nouveaux noms, eux, sont acceptes (tous ensemble)
    ok = ('[GENERAL]\nPAGE_PREV = Ail-\nPAGE_NEXT = Ail+\nSOUND_DIR = /SOUNDS/en/\nMUTE = SC-\nANNOUNCE_PAGE = NO\n'
          'ANNOUNCE_DELAY = 0.5\nANNOUNCE_PAGE_DELAY = 0\nSTARTUP = DEFAULT\nHIGHLIGHT = NONE\nINDICATOR_STYLE = FRAME\n'
          'GROUP_INDICATOR_MAIN = OFF\nSHADOW = NO\nEMPTY_TEXT = \nLED_OFF = RM_BLUE\nBUTTONS = SW1 SW2 SW3 SW4 SW5 SW6\n'
          '[PAGE]\nNAME = Essai\nSOUND = son\nTITLE = YES\nGROUP_INDICATOR = MAIN\nMAX_COLUMNS = 3\n'
          'GROUP = SW1 SW2 : EXCLUSIVE\nSW1 = a, A, GV1=5/0, RED, GREEN, DEFAULT, BLINK=ACTIVE 0.5\n'
          'SW2 = b, B, -, ORANGE, BLUE, BLINK=INACTIVE\nSW3 = c, C, L03, RED, -, TEXT_OFF=CC, SOUND_OFF=coff, MUTE\n'
          '[STATUS]\nCELLS = 4\nMAX_COLUMNS = 2\nS1 = CH5\nS1 = 0, x, X, FILL, RED, BLINK=YES\nS4 = CH6\nS4 = 0, y, Y, FRAME, GREEN, BLINK=NO\n')
    s = boot(ok)
    check(s.state()['status'] == 0, 'tous les nouveaux noms acceptes : %r' % err(s))


# ---------------------------------------------------------------------------------------------
def title_ink(W, d):
    lv = W._lv[(d[4] >> 8) & 15]
    top, bot = T.text_ink_rows(lv, d[3].replace('...', '.'))
    return d[2] + top, d[2] + bot - 1


def test_title():
    """Titre : nom de la page en police "petit", centre entre les deux tableaux, coupe avec "..." s'il est trop
    long, jamais au prix d'une police de libelles plus petite ; sinon il n'est pas affiche (sans erreur)."""
    name = 'Limiteur de gaz et modes de vol'
    for prof in ('tx15', 't18h7', 'gx10', 'tx16smk3'):
        zw, zh = PROFILES[prof]['zone']
        s0 = boot(cfg(P6 % (name, 'TITLE = NO')), prof)
        W0, m0, w0 = show(s0)
        check(name not in texts(W0), '%s : TITLE = NO, pas de titre' % prof)
        s = boot(cfg(P6 % (name, 'TITLE = YES')), prof)
        W, m, w = show(s)
        L, S = w.L, w.S
        tt = [d for d in W.draw if d[0] == 'text' and d[3] == L.title and T.flag_is_white(d[4])]
        check(L.title == name and len(tt) == 1, '%s : titre affiche %r' % (prof, L.title))
        d = tt[0]
        check((d[4] >> 8) & 15 == FONT_BOLD, '%s : titre en police "petit" (16 gras sur un ecran de 480 px)' % prof)
        tw = W._lv[FONT_BOLD].width(d[3])
        check(d[1] == (zw - tw) // 2, '%s : titre centre' % prof)
        yt, yb = title_ink(W, d)
        check(yt >= L.rows * L.rh + 1 and yb <= S.ytop - 2, '%s : titre entre les tableaux (encre %d..%d, boutons jusqu\'a %d, etat des %d)' % (prof, yt, yb, L.rows * L.rh - 1, S.ytop))
        check(L.tier == w0.L.tier, '%s : le titre ne fait pas baisser la police des libelles' % prof)
        if prof == 't18h7':
            check(L.rh < w0.L.rh, '480 x 272 : lignes de boutons un peu moins hautes pour faire la place du titre')
    # titre trop long : coupe, jamais au milieu d'un caractere accentue
    long_ = 'W' * 50
    s = boot(cfg(P6 % (long_, 'TITLE = YES')), 'gx10')
    W, m, w = show(s)
    t = w.L.title
    check(t.endswith('...') and len(t) < 50 and W._lv[FONT_BOLD].width(t) <= 320 - 8, 'titre coupe : %r' % t)
    acc = 'Réglages éèêà ' * 4
    acc = acc[:50]
    s = boot(cfg(P6 % (acc, 'TITLE = YES')), 'gx10')
    W, m, w = show(s)
    raw = w.L.title.encode('latin-1')
    try:
        dec = raw.decode('utf-8')
    except UnicodeDecodeError:
        dec = None
    check(dec is not None and dec.endswith('...'), 'titre accentue coupe sur un caractere entier : %r' % raw)
    # place impossible : pas de titre, pas d'erreur
    s = boot(cfg(P6 % (name, 'TITLE = YES'), status=status_cfg(12, 2)), 'gx10')
    check(s.state()['status'] == 0, 'titre impossible : pas d\'erreur (%r)' % err(s))
    W, m, w = show(s)
    check(w.L.title is None, 'titre impossible : non affiche')
    # erreurs
    expect_error(cfg('[PAGE]\nTITLE = YES\nSW1 = a\n'), 'TITLE = YES demande un nom de page')
    expect_error(cfg('[PAGE]\nNAME = %s\nSW1 = a\n' % ('x' * 51)), 'NAME : 50 caracteres maximum')
    expect_error(cfg('[PAGE]\nTITLE = OUI\nSW1 = a\n'), 'TITLE = YES ou NO (lu : OUI)')


# ---------------------------------------------------------------------------------------------
def digits(W, L):
    return [d for d in W.draw if d[0] == 'text' and d[1] < L.sq and d[2] < L.rows * L.rh and flag2(d[4]) != (0, 0, 0)]


def test_group_indicator():
    """GROUP_INDICATOR = ON / OFF / MAIN (reglage general GROUP_INDICATOR_MAIN). Sans aucun temoin sur la page,
    les boutons prennent toute la largeur ; une ligne sans groupe qui y commence garde la place vide."""
    def lay(general, page_opt, pages=P6, name='P'):
        s = boot(cfg(pages % (name, page_opt), general))
        check(s.state()['status'] == 0, 'config : %r' % err(s))
        s.press(2)
        W, m, w = show(s)
        return W, w.L
    for general, page_opt, on in (('', '', True), ('', 'GROUP_INDICATOR = MAIN', True), ('', 'GROUP_INDICATOR = ON', True),
                                  ('', 'GROUP_INDICATOR = OFF', False), ('GROUP_INDICATOR_MAIN = OFF\n', '', False),
                                  ('GROUP_INDICATOR_MAIN = OFF\n', 'GROUP_INDICATOR = MAIN', False),
                                  ('GROUP_INDICATOR_MAIN = OFF\n', 'GROUP_INDICATOR = ON', True),
                                  ('GROUP_INDICATOR_MAIN = ON\n', 'GROUP_INDICATOR = OFF', False)):
        W, L = lay(general, page_opt)
        check(bool(L.ind) == on, 'temoins %r / %r : %s attendu' % (general, page_opt, on))
        if on:
            check(L.sq == L.rh and L.bx[1] == L.sq + 4, 'temoin : case carree de la hauteur d\'une ligne')
            check([d[3] for d in digits(W, L)] == ['2', '4'], 'chiffres des temoins : %r' % [d[3] for d in digits(W, L)])
        else:
            check(L.sq == 0 and L.bx[1] == 4 and digits(W, L) == [], 'sans temoin : toute la largeur, aucun chiffre')
            check(L.bx[3] + L.bw[3] - 1 == 480 - 1 - 4, 'sans temoin : la derniere colonne va jusqu\'au bord')
    # page sans aucun groupe : toute la largeur meme avec ON
    W, L = lay('', 'GROUP_INDICATOR = ON', SINGLES)
    check(not L.ind and L.sq == 0, 'page sans groupe : pas de temoin')
    # une seule ligne : jamais de temoin
    W, L = lay('', 'GROUP_INDICATOR = ON\nMAX_COLUMNS = 6')
    check(not L.ind and L.rows == 1 and L.sq == 0, 'une seule ligne : pas de temoin')
    # ligne sans groupe qui y commence : la place du temoin reste vide, les colonnes restent alignees
    W, L = lay('', '', WRAP)
    check(L.ind and L.dgrp[1] is not None and L.dgrp[2] is None, 'temoin sur la ligne 1 seulement')
    check(L.bx[4] == L.sq - 1, 'ligne 2 : alignee sur la ligne 1 (la place du temoin reste vide)')
    check(L.derr[1] is not None, 'deux groupes commencent sur la ligne 1 : E rouge')
    check(any(d[3] == 'E' for d in digits(W, L)), 'E rouge affiche')
    expect_error(cfg(P6 % ('P', 'GROUP_INDICATOR = OUI')), 'GROUP_INDICATOR = ON, OFF ou MAIN')
    expect_error(cfg(P6 % ('P', ''), 'GROUP_INDICATOR_MAIN = MAIN\n'), 'GROUP_INDICATOR_MAIN = ON ou OFF')


# ---------------------------------------------------------------------------------------------
def test_max_columns():
    """MAX_COLUMNS : grille alignee, 2 lignes de boutons au plus (message clair sinon), une seule ligne si les
    colonnes suffisent pour tous les boutons ; groupes qui passent a la ligne a n'importe quelle colonne."""
    for c in (3, 4, 5, 6):
        s = boot(cfg(WRAP % ('P', 'MAX_COLUMNS = %d' % c)))
        check(s.state()['status'] == 0, 'MAX_COLUMNS = %d : %r' % (c, err(s)))
        W, m, w = show(s)
        L = w.L
        rows = math.ceil(6 / c)
        check(L.cols == c and L.rows == rows, 'MAX_COLUMNS = %d : %d x %d' % (c, L.rows, L.cols))
        cw = (480 - L.sq) // c
        for i in range(1, 7):
            row, col = (i - 1) // c, (i - 1) % c
            check(L.row[i] == row + 1 and L.col[i] == col, 'SW%d en ligne %d colonne %d' % (i, row + 1, col + 1))
            # bord gauche : a cheval (x - 1) ou detache (x + 4) ; meme grille sur toutes les lignes
            x = L.sq + col * cw
            check(L.bx[i] in (x - 1, x + 4, max(0, x - 1)), 'SW%d : x %d dans la colonne %d (debut %d)' % (i, L.bx[i], col + 1, x))
            check(L.by[i] in (row * L.rh - 1, row * L.rh, row * L.rh + 5), 'SW%d : y %d sur la ligne %d' % (i, L.by[i], row + 1))
        # groupe SW3..SW5 coupe par la fin de ligne : pointilles sur le cote de passage a la ligne
        for i in (3, 4):
            if L.col[i] == c - 1:
                check(L.rs[i] == 1 and not L.rr[i], 'MAX_COLUMNS = %d : SW%d en fin de ligne, groupe qui continue : pointilles' % (c, i))
                check(L.ls[i + 1] == 1 and not L.rl[i + 1], 'MAX_COLUMNS = %d : SW%d en debut de ligne : pointilles' % (c, i + 1))
        if rows == 1:
            check(not L.ind, 'une seule ligne : pas de temoin')
    for c in (1, 2):
        e = expect_error(cfg(WRAP % ('MODES', 'MAX_COLUMNS = %d' % c)), 'MAX_COLUMNS = %d donne %d lignes de boutons, 2 au plus' % (c, 6 // c))
        check('page 1 (MODES), ligne ' in e and 'MAX_COLUMNS = 3 au moins avec 6 boutons' in e, 'message : page, ligne et remede : %r' % e)
    expect_error(cfg(P6 % ('P', 'MAX_COLUMNS = 7')), 'MAX_COLUMNS = nombre entier de 1 a 6')
    expect_error(cfg(P6 % ('P', 'MAX_COLUMNS = 3.5')), 'MAX_COLUMNS = nombre entier de 1 a 6')
    # radio a 4 boutons : 2, 3 ou 4 colonnes ; 1 colonne = 4 lignes : refuse
    for c, rows in ((2, 2), (3, 2), (4, 1), (5, 1), (6, 1)):
        s = boot(cfg(P4 % ('P', 'MAX_COLUMNS = %d' % c), PA), 'pa01')
        check(s.state()['status'] == 0, 'pa01 MAX_COLUMNS = %d : %r' % (c, err(s)))
        W, m, w = show(s)
        check(w.L.rows == rows and w.L.nb == 4 and w.L.cols == min(c, 4), 'pa01 MAX_COLUMNS = %d : %d ligne(s) de %d' % (c, w.L.rows, w.L.cols))
    expect_error(cfg(P4 % ('P', 'MAX_COLUMNS = 1'), PA), 'MAX_COLUMNS = 2 au moins avec 4 boutons', 'pa01')


# ---------------------------------------------------------------------------------------------
def test_status_grid():
    """Tableau d'etat : de 1 a 12 cases, MAX_COLUMNS par ligne, colle en bas, colonnes alignees (cases
    absentes de la derniere ligne : vide), une seule police (la plus grande ou tous les textes tiennent)."""
    for prof in ('tx15', 't18h7', 'gx10', 'tx16smk3'):
        zw, zh = PROFILES[prof]['zone']
        for n in range(1, 13):
            for c in sorted({1, 2, 3, 4, 6, n}):
                if c > n and c != 1:
                    continue
                text = cfg(P6 % ('P', ''), status=status_cfg(n, c))
                s = boot(text, prof)
                if s.state()['status'] != 0:
                    e = err(s)
                    check('[STATUS] (CELLS = %d, MAX_COLUMNS = %d)' % (n, c) in e or 'trop large pour la case' in e,
                          '%s %d cases / %d : refus inattendu %r' % (prof, n, c, e))
                    continue
                W, m, w = show(s)
                S = w.S
                cols = min(c, n)
                rows = math.ceil(n / cols)
                check(S.n == n and S.rows == rows and S.ytop + rows * S.rs == zh, '%s %d/%d : tableau colle en bas' % (prof, n, c))
                cw = zw // cols
                for i in range(1, n + 1):
                    r, k = (i - 1) // cols, (i - 1) % cols
                    check(S.x[i] == k * cw and S.y[i] == S.ytop + r * S.rs, '%s %d/%d : S%d mal placee' % (prof, n, c, i))
                frames = [d for d in W.draw if d[0] == 'rect' and d[2] >= S.ytop - 1 and d[6] == 2]
                check(len(frames) == n, '%s %d/%d : %d cadres pour %d cases' % (prof, n, c, len(frames), n))
                fonts = {(d[4] >> 8) & 15 for d in W.draw if d[0] == 'text' and d[2] >= S.ytop - 2 and d[3].startswith('S_')}
                check(len(fonts) == 1, '%s %d/%d : une seule police : %r' % (prof, n, c, fonts))
                # la police est la plus grande possible : la suivante (plus grande) ne tiendrait pas
                fid = fonts.pop()
                for d in W.draw:
                    if d[0] == 'text' and d[2] >= S.ytop - 2 and d[3].startswith('S_') and T.flag_is_white(d[4]):
                        check(in_zone(d, zw, zh), 'texte d\'etat hors zone')
                check(W.count(m.refresh, w, None, None)[1] < 12000, 'cout')
    # trop de lignes : message clair, le moteur ne commande rien
    e = expect_error(cfg(P6 % ('P', ''), status=status_cfg(12, 1)), '[STATUS] (CELLS = 12, MAX_COLUMNS = 1) : 12 lignes de cases ne tiennent pas')
    # textes trop larges, meme en petite police
    expect_error(cfg(P6 % ('P', ''), status=status_cfg(12, 12, ['DISARMED'] * 12)), 'trop large pour la case')
    # case au-dela de CELLS, valeurs hors limites
    expect_error(cfg(P6 % ('P', ''), status='\n[STATUS]\nCELLS = 3\nS4 = CH5\n'), "S4 depasse le nombre de cases du tableau d'etat (CELLS = 3)")
    expect_error(cfg(P6 % ('P', ''), status='\n[STATUS]\nCELLS = 0\n'), 'CELLS = nombre entier de 1 a 12')
    expect_error(cfg(P6 % ('P', ''), status='\n[STATUS]\nMAX_COLUMNS = 13\n'), 'MAX_COLUMNS = nombre entier de 1 a 12')
    # exemple : 2 cases, 2 par ligne, "100MW" et "25MW" : meme police, chaque case la moitie de la largeur
    st = '\n[STATUS]\nCELLS = 2\nMAX_COLUMNS = 2\nS1 = CH12\nS1 = 0, p, 100MW, NONE\nS2 = CH5\nS2 = 0, q, 25MW, NONE\n'
    s = boot(cfg(P6 % ('P', ''), status=st))
    W, m, w = show(s)
    S = w.S
    t = {d[3]: d for d in W.draw if d[0] == 'text' and d[3] in ('100MW', '25MW') and T.flag_is_white(d[4])}
    check(S.rows == 1 and S.w[1] == 240 and S.w[2] == 240 and S.ytop == 275 - S.rs, '2 cases : chacune la moitie de la largeur, en bas')
    check(len(t) == 2 and (t['100MW'][4] >> 8) == (t['25MW'][4] >> 8), 'meme police pour les deux textes')
    fid = (t['100MW'][4] >> 8) & 15
    check(FONTS[fid][1] >= 32, '2 cases : grande police (%d px)' % FONTS[fid][1])


# ---------------------------------------------------------------------------------------------
def test_screen_1x1_and_fullscreen():
    """Le widget exige l'ecran 1 x 1 avec barre de titre ; le plein ecran est accepte."""
    for prof in ('tx15', 't18h7', 'gx10', 'tx16smk3'):
        lw, lh = PROFILES[prof]['lcd']
        zw, zh = PROFILES[prof]['zone']
        s = boot(cfg(P6 % ('Plein ecran', 'TITLE = YES')), prof)
        W, m, w = show(s, (lw, lh))
        check(w.L.title is not None, '%s plein ecran : titre' % prof)
        for d in W.draw:
            check(in_zone(d, lw, lh), '%s plein ecran : trace hors zone %r' % (prof, d))
        for z in ((zw, zh - 1), (zw - 1, zh), (zw, zh // 2), (zw // 2, zh)):
            W2 = s.wid_state
            m2 = W2.load('/WIDGETS/SwPage/main.lua')
            w2, _, _ = load_widget(W2, m2, *z)
            s.radio.shm[15] += 1
            W2.draw.clear()
            m2.refresh(w2, None, None)
            msg = message_of(W2.draw)
            # une zone peu haute coupe la fin du message, jamais le titre ni la disposition
            check(msg.startswith('Cet ecran est a regler') and 'Full screen' in msg and (z[1] < zh // 2 + 1 or z[0] < zw // 2 + 1 or ('Mode de vol (Flight mode) : desactive' in msg and 'attendue : %d x %d' % (zw, zh) in msg)), '%s zone %r : message de l\'ecran : %r' % (prof, z, msg))


# ---------------------------------------------------------------------------------------------
def all_layouts():
    """Combinaisons des options sur toutes les radios acceptees."""
    pages = {'groupes': P6, 'seuls': SINGLES, 'passage': WRAP}
    statuses = {'aucun': '', '6/3': STATUS, '2/2': status_cfg(2, 2), '12/4': status_cfg(12, 4), '5/3': status_cfg(5, 3),
                '1/1': status_cfg(1, 1), '9/3': status_cfg(9, 3)}
    for prof in ('tx15', 't18h7', 'gx10', 'tx16smk3', 't15'):
        for (pn, page), (sn, st), cols, ind, title in itertools.product(pages.items(), statuses.items(), (3, 4, 5, 6), ('ON', 'OFF'), ('YES', 'NO')):
            yield prof, '%s %s %d %s %s' % (pn, sn, cols, ind, title), cfg(page % ('Titre de la page %s' % pn, 'MAX_COLUMNS = %d\nGROUP_INDICATOR = %s\nTITLE = %s' % (cols, ind, title)), status=st), ''
    for cols in (2, 3, 4):
        for (sn, st) in (('aucun', ''), ('6/3', STATUS), ('12/4', status_cfg(12, 4))):
            yield 'pa01', 'pa01 %d %s' % (cols, sn), cfg(P4 % ('Quatre', 'MAX_COLUMNS = %d\nTITLE = YES' % cols), PA, status=st), ''


def test_layout_combinations():
    """Toutes les combinaisons : rien hors zone ni de taille nulle, tableaux et titre sans chevauchement, police
    des libelles = palier recalcule en Python, chaque libelle a l'interieur de sa case et centre, couts bornes."""
    n = refused = worst = 0
    rng = random.Random(4)
    for prof, name, text, _ in all_layouts():
        zw, zh = PROFILES[prof]['zone']
        s = boot(text, prof)
        if s.state()['status'] != 0:
            refused += 1
            check(any(x in err(s) for x in ('ne tiennent pas', 'ne tient pas dans sa case', 'trop large', 'trop etroites')), '%s %s : refus inattendu %r' % (prof, name, err(s)))
            continue
        W, m, w = show(s)
        for k in range(3):
            mask = rng.randrange(64)
            s.radio.shm[14] = 1 + 16 + mask * 256
            c = redraw(s, W, m, w)
            worst = max(worst, c)
            check(c < 12000, '%s %s : %d instructions' % (prof, name, c))
            L, S = w.L, w.S
            for d in W.draw:
                check(in_zone(d, zw, zh), '%s %s : trace hors zone %r' % (prof, name, d))
            # boutons au-dessus du titre, titre au-dessus du tableau d'etat
            bottom = L.rows * L.rh
            for i in range(1, int(L.nb) + 1):
                check(L.by[i] + L.bh[i] <= bottom and L.bx[i] + L.bw[i] <= zw, '%s %s : SW%d deborde' % (prof, name, i))
            check(S.n == 0 or bottom + 2 <= S.ytop, '%s %s : boutons et tableau d\'etat se chevauchent (%r / %r)' % (prof, name, bottom, S.ytop))
            if L.title is not None:
                tt = [d for d in W.draw if d[0] == 'text' and d[3] == L.title and T.flag_is_white(d[4])]
                yt, yb = title_ink(W, tt[0])
                check(yt > bottom and yb < (S.ytop if S.n > 0 else zh), '%s %s : titre hors de sa bande' % (prof, name))
            want = TR.expected_label_font(W, L, w.cfg.pages[1], w.cfg)
            check(TR.FONTS_FLAG(W, L.lab) == want, '%s %s : palier %d au lieu de %d' % (prof, name, TR.FONTS_FLAG(W, L.lab), want))
            seen = set()
            for d in W.draw:
                if d[0] == 'text' and flag2(d[4]) in ((255, 255, 255), (200, 200, 200), (0, 0, 0)) and d[2] < bottom and d[1] >= L.sq:
                    if (d[1] - 1, d[2], d[3]) in seen or not (T.flag_is_white(d[4]) or flag2(d[4]) == (200, 200, 200)):
                        seen.add((d[1], d[2], d[3]))
                        continue
                    seen.add((d[1], d[2], d[3]))
                    ks = [i for i in range(1, int(L.nb) + 1) if L.bx[i] <= d[1] < L.bx[i] + L.bw[i] and L.by[i] <= d[2] + FONTS[(d[4] >> 8) & 15][2] // 2 < L.by[i] + L.bh[i]]
                    check(len(ks) == 1, '%s %s : libelle %r dans une case' % (prof, name, d[3]))
                    T.label_check(W, L, ks[0], d, '%s %s' % (prof, name))
            n += 1
    print('   %d affichages de combinaisons (5 radios + PA01), %d configurations refusees (place insuffisante), cout max %d' % (n, refused, worst))


def flag2(f):
    return harness.flag2rgb(f)


# ---------------------------------------------------------------------------------------------
def test_lvgl_new_layouts():
    """Controle pixel a pixel (moteur de dessin du firmware) des nouvelles dispositions."""
    total = 0
    cases = [('une ligne', cfg(WRAP % ('P', 'MAX_COLUMNS = 6\nTITLE = YES')), [1, 4]),
             ('4 colonnes', cfg(WRAP % ('P', 'MAX_COLUMNS = 4\nTITLE = YES')), [2, 3]),
             ('5 colonnes', cfg(WRAP % ('P', 'MAX_COLUMNS = 5')), [1, 5]),
             ('sans temoin', cfg(P6 % ('P', 'GROUP_INDICATOR = OFF\nTITLE = YES')), [2, 6]),
             ('boutons seuls', cfg(SINGLES % ('P', 'TITLE = YES')), [1, 2, 4]),
             ('12 cases', cfg(P6 % ('P', 'TITLE = YES'), status=status_cfg(12, 4)), [3])]
    for prof in ('tx15', 't18h7', 'gx10', 'tx16smk3'):
        total += lvgl_pixels(prof, zones=(PROFILES[prof]['zone'],), cases=cases)
    total += lvgl_pixels('pa01', zones=(PROFILES['pa01']['zone'],), general=PA.strip(),
                         cases=[('pa01 4', cfg(P4 % ('P', 'MAX_COLUMNS = 4\nTITLE = YES'), PA), [1, 4]),
                                ('pa01 2', cfg(P4 % ('P', 'MAX_COLUMNS = 2'), PA), [2])])
    print('   %d ecrans controles pixel a pixel (nouvelles dispositions, 5 tailles d\'ecran)' % total)


# ---------------------------------------------------------------------------------------------
def worst_cfg(prof):
    """Pire cas d'affichage : 15 pages de 6 boutons seuls aux textes les plus larges (deux textes chacun),
    titres de 50 caracteres, 12 cases d'etat a 12 valeurs, toutes les options de clignotement."""
    pa = prof == 'pa01'
    nb = 4 if pa else 6
    lines = ['[GENERAL]', 'PAGE_PREV = Ail-', 'PAGE_NEXT = Ail+', 'HIGHLIGHT = FRAME'] + (['BUTTONS = SW1 SW2 SW3 SW4 - -'] if pa else [])
    for p in range(15):
        lines += ['[PAGE]', 'NAME = %s' % ('W' * 50), 'TITLE = YES', 'MAX_COLUMNS = %d' % (2 if pa else 3)]
        for b in range(1, nb + 1):
            lines.append('SW%d = s%02d%d, WWWWWW%X%d, -, RED, GREEN, TEXT_OFF=MMMMMM%X%d, BLINK=ACTIVE 0.1/0.1' % (b, p, b, p, b, p, b))
    lines.append('[STATUS]')
    lines += ['CELLS = 12', 'MAX_COLUMNS = 4']
    for e in range(1, 13):
        lines.append('S%d = CH%d' % (e, e))
        for v in range(12):
            lines.append('S%d = %d, n, WWWW%X%d, FILL, RED, BLINK=0.1/0.1' % (e, v * 20 - 110, v, e % 10))
    return '\n'.join(lines) + '\n'


def test_worst_cost():
    """Pire cas sur chaque radio : chargement, premier affichage d'une page, affichages suivants."""
    for prof in ('tx15', 't18h7', 'gx10', 'tx16smk3', 'pa01'):
        s = boot(worst_cfg(prof), prof)
        check(s.state()['status'] == 0, '%s pire cas accepte : %r' % (prof, err(s)))
        zw, zh = PROFILES[prof]['zone']
        W = s.wid_state
        m = W.load('/WIDGETS/SwPage/main.lua')
        w, cload, ncalls = load_widget(W, m, zw, zh)
        first = after = 0
        for p in range(15):
            s.radio.shm[15] += 1
            s.radio.shm[14] = (p + 1) + 15 * 16 + (p * 7 % 64) * 256
            s.radio.t += 7
            W.draw.clear()
            _, c1 = W.count(m.refresh, w, None, None)
            W.draw.clear()
            _, c2 = W.count(m.refresh, w, None, None)
            first, after = max(first, c1), max(after, c2)
            check(not message_of(W.draw), '%s page %d : message %r' % (prof, p + 1, message_of(W.draw)))
        check(cload < 12000 and first < 12000 and after < 12000, '%s : couts %d / %d / %d' % (prof, cload, first, after))
        E = s.eng_state
        print('   %-9s pire cas : chargement %5d par appel (%d appels), 1er affichage d\'une page %5d, ensuite %5d (limite 20000)' % (prof, cload, ncalls, first, after))


if __name__ == '__main__':
    tests = [v for k, v in globals().items() if k.startswith('test_')]
    only = sys.argv[1:]
    for t in tests:
        if only and t.__name__ not in only:
            continue
        t()
        print('OK  ', t.__name__)
    print('%d verifications reussies' % T.passed)
