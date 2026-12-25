"""Tests de compatibilite : SwPage sur les differentes radios couleur EdgeTX (profils de harness.PROFILES).

Ce qui change d'une radio a l'autre, d'apres le code source d'EdgeTX 2.12.5 : la taille de l'ecran et le
jeu de polices, la presence des 6 boutons de fonction SW1..SW6 (obligatoires), leurs LEDs RGB, le nombre de variables
globales, le nom des trims (langue), le mode de pilotage."""
import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim, PROFILES, FONTS, CHAR_UP, CHAR_DOWN, FONT_L, FONT_BOLD, FONT_XS, FONT_STD, flag2rgb, plain
import test_swpage as T
from test_swpage import sd_with, check, load_widget, in_zone, texts, lvgl_pixels
import radios
from radios import USER, with_general

SIXPOS = 'BUTTONS = 6POS1 6POS2 6POS3 6POS4 6POS5 6POS6'
SWS = 'BUTTONS = SA^ SA_ SB^ SB_ SC^ SC_'
TWO = '[PAGE]\nSW1 = a\n[PAGE]\nSW1 = b\n'
AUTO2 = '[GENERAL]\nPAGE_PREV = AUTO\nPAGE_NEXT = AUTO\n' + TWO
SIX = """[PAGE]
GROUP = SW1 SW2 SW3 SW4 SW5 SW6 : RADIO
SW1 = a, A, L01, RED, -
SW2 = b, B, L02, GREEN, -
SW3 = c, C, L03, BLUE, -
SW4 = d, D, L04, YELLOW, -
SW5 = e, E, L05, CYAN, -
SW6 = f, F, L06, WHITE, -
[PAGE]
SW1 = g, G, L07, RED, GREEN
SW2 = h, H, L08, RED, GREEN
SW5 = i, I, -, RED, GREEN
"""
NAV = 'PAGE_PREV = Ail-\nPAGE_NEXT = Ail+\n'


def boot(cfg, profile='tx15', **opts):
    s = Sim(sd_with(cfg), profile=profile, **opts)
    s.boot()
    return s


def err(s):
    return s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '').strip()


def expect_error(cfg, text, profile='tx15', **opts):
    s = boot(cfg, profile, **opts)
    check(s.state()['status'] == 1 and text in err(s), '%s : erreur %r attendue, obtenu statut %d %r' % (profile, text, s.state()['status'], err(s)))
    s.step(5)
    check(s.radio.buf == [] and s.radio.leds == {} and s.radio.gv_writes == 0, 'moteur inactif en erreur')
    return s


def ok(cfg, profile='tx15', **opts):
    s = boot(cfg, profile, **opts)
    check(s.state()['status'] == 0, '%s : chargement sans erreur attendu, obtenu %r' % (profile, err(s)))
    s.step(4)
    return s


# ---------------------------------------------------------------------------------------------
def test_auto_trim():
    """AUTO : trim horizontal du manche droit, quels que soient la langue et le mode. Sans PAGE_PREV / PAGE_NEXT :
    aucun trim (un trim peut servir au pilotage), et le widget le signale s'il n'y a rien pour tourner les pages."""
    s = ok(TWO)
    s.nav('Ail+'); s.nav('Ail-')
    check(s.state()['page'] == 1, 'sans PAGE_PREV / PAGE_NEXT : aucun trim ne tourne les pages')
    for trims in (('Rud', 'Ele', 'Thr', 'Ail'), ('Dir', 'Prf', 'Gaz', 'Ail'), ('Sei', 'Hoe', 'Gas', 'Que'), ('A', 'B', 'C', 'D')):
        for mode in (1, 2, 3, 4):
            s = ok(AUTO2, trims=trims, stick_mode=mode)
            right = trims[3] if mode <= 2 else trims[0]
            other = trims[0] if mode <= 2 else trims[3]
            s.nav(right + '+')
            check(s.state()['page'] == 2, 'langue %r mode %d : %s+ = page suivante' % (trims, mode, right))
            s.nav(other + '+'); s.nav(other + '-'); s.nav(trims[1] + '+'); s.nav(trims[2] + '-')
            check(s.state()['page'] == 2, 'langue %r mode %d : les autres trims ne tournent pas les pages' % (trims, mode))
            s.nav(right + '-')
            check(s.state()['page'] == 1, 'langue %r mode %d : %s- = page precedente' % (trims, mode, right))
    # AUTO ecrit en toutes lettres, et melange avec un inter nomme
    s = ok('[GENERAL]\nPAGE_PREV = AUTO\nPAGE_NEXT = auto\n' + TWO, trims=('Dir', 'Prf', 'Gaz', 'Ail'))
    s.nav('Ail+')
    check(s.state()['page'] == 2, 'AUTO en toutes lettres')
    s = ok('[GENERAL]\nPAGE_PREV = SA^\nPAGE_NEXT = AUTO\n' + TWO)
    s.nav('Ail+')
    check(s.state()['page'] == 2, 'PAGE_NEXT = AUTO')
    s.nav('Ail-')
    check(s.state()['page'] == 2, 'PAGE_PREV nomme : le trim gauche ne sert plus')
    s.nav('SA' + CHAR_UP)
    check(s.state()['page'] == 1, 'PAGE_PREV = SA^')
    # un nom ecrit reste prioritaire sur le mode de pilotage
    s = ok('[GENERAL]\n' + NAV + TWO, stick_mode=3)
    s.nav('Ail+')
    check(s.state()['page'] == 2, 'noms ecrits : inchanges en mode 3')
    # radio dont le firmware ne donne pas le mode de pilotage : message, pas de choix au hasard
    expect_error(AUTO2, 'trim du manche droit introuvable', has_stick_mode=False)
    ok(TWO, has_stick_mode=False)                  # sans AUTO : rien a detecter
    # une seule page : rien a detecter, aucun inter exige
    s = ok('[PAGE]\nSW1 = a\n', has_stick_mode=False)
    # compteur : pas de detection
    s = ok('[GENERAL]\nPAGE_COUNTER_GV = 9\n' + TWO, has_stick_mode=False)
    # inter present mais indisponible (trim auxiliaire absent de la radio)
    expect_error('[GENERAL]\nPAGE_PREV = T5-\nPAGE_NEXT = Ail+\n' + TWO, 'PAGE_PREV : inter indisponible')
    expect_error('[GENERAL]\nMUTE = T6+\n' + TWO, 'MUTE : inter indisponible')
    # le widget, lui, ne fait pas la detection (elle est reservee au moteur) et se charge sans erreur
    s = ok(TWO)
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, worst, _ = load_widget(W, m, 480, 275)
    check(w.err is None and w.cfg is not None, 'widget charge sans PAGE_PREV / PAGE_NEXT : %r' % w.err)
    # plusieurs pages et rien pour les tourner : signale une fois, dans la fenetre d'information
    W.draw.clear(); W.count(m.refresh, w, None, None)
    tx = ' '.join(d[3] for d in W.draw if d[0] == 'text')
    check('rien pour les tourner' in tx or 'tourner' in tx, 'avertissement : plusieurs pages sans commande : %r' % tx[-160:])
    s2 = ok(AUTO2)
    W2 = s2.wid_state; m2 = W2.load('/WIDGETS/SwPage/main.lua'); w2, _, _ = load_widget(W2, m2, 480, 275)
    W2.draw.clear(); W2.count(m2.refresh, w2, None, None)
    check('tourner' not in ' '.join(d[3] for d in W2.draw if d[0] == 'text'), 'avec AUTO : pas d\'avertissement')


def test_buttons_default_and_missing():
    """Sans ligne BUTTONS : SW1..SW6 s'ils existent. Radio sans boutons de fonction : refusee avec un message."""
    for prof in ('tx15', 'gx15', 't18h7', 'gx10', 'v12', 'tx16smk3'):
        s = ok(SIX, prof)
        s.press(3)
        check(s.state()['mask'] == 0b000100, '%s : SW3 actif' % prof)
    for prof in ('tx16s', 'x10', 'el18', 'c14', 'pl18'):
        expect_error(SIX, "cette radio n'a pas de bouton SW1 : EdgeTX Switcher ne fonctionne qu'avec les boutons de fonction", prof)
    expect_error(SIX, "cette radio n'a pas de bouton SW5", 'pa01')
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 SW5 SW6\n' + SIX, "BUTTONS : cette radio n'a pas de bouton SW1", 'tx16s')
    # ecriture de la ligne
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 SW3\n' + SIX, 'BUTTONS : 6 boutons attendus')
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 SW5 SW6 SW1\n' + SIX, 'BUTTONS : 6 boutons attendus')
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 SW5 sw1\n' + SIX, 'est cite deux fois')
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 SW5 SW7\n' + SIX, 'BUTTONS : SW7 refuse')


def test_switches_and_selectors_refused():
    """Inters, selecteurs, inters logiques : jamais acceptes comme boutons, sur aucune radio (ils restent en
    position et peuvent passer par une position intermediaire). Le moteur ne touche alors a rien."""
    lines = (SIXPOS, SWS, 'BUTTONS = SA- SB- SC- SD- SE- SF-', 'BUTTONS = !SA_ SB^ - - - -', 'BUTTONS = L20 SB^ - - - -',
             'BUTTONS = SW1 SW2 SW3 6POS1 6POS2 6POS3', 'BUTTONS = SW1 SW2 SW3 SW4 SH_ -', 'BUTTONS = S11 S12 S13 S14 S15 S16',
             'BUTTONS = Ail- Ail+ - - - -', 'BUTTONS = SW1_ SW2 SW3 SW4 SW5 SW6', 'BUTTONS = ON SW2 SW3 SW4 SW5 SW6')
    both = dict(PROFILES['tx15'], multipos=['6POS'])
    for prof in ('tx15', 'tx16s', 'x10', 'el18', 'pa01', both):
        for line in lines:
            tok = next(t for t in line.split()[2:] if t != '-' and not (len(t) == 3 and t[:2] == 'SW' and t[2] in '123456'))
            expect_error('[GENERAL]\n' + line + '\n' + NAV + SIX, 'BUTTONS : %s refuse, seuls les boutons de fonction' % tok, prof)
    # le widget refuse aussi (meme bibliotheque) : message, rien de dessine comme tableau
    s = boot('[GENERAL]\n' + SIXPOS + '\n' + NAV + SIX, 'tx16s')
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, worst, _ = load_widget(W, m, 480, 227)
    check(w.cfg is None and w.err and 'BUTTONS : 6POS1 refuse' in plain(w.err), 'widget : %r' % w.err)
    # un bouton decrit dans une page doit exister
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 - - - -\n[PAGE]\nSW1 = a\nSW3 = c\n', "ligne 5 : SW3 n'a pas de bouton sur cette radio")
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 - - - -\n[PAGE]\nSW4 = g\nSW1 = a\n', "ligne 4 : SW4 n'a pas de bouton sur cette radio")


FOUR = """[PAGE]
GROUP = SW1 SW2 SW3 SW4 : RADIO
SW1 = a, A, L01, RED, -
SW2 = b, B, L02, GREEN, -
SW3 = c, C, L03, BLUE, -
SW4 = d, D, L04, YELLOW, -
[PAGE]
SW1 = g, G, L07, RED, GREEN
SW2 = h, H, L08, RED, GREEN
"""


def test_partial_and_reordered_function_buttons():
    """PA01 : 4 boutons de fonction, les 2 autres marques absents. Ordre libre : les LEDs suivent."""
    s = ok('[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 - -\n' + NAV + FOUR, 'pa01')
    s.press(2)
    check(s.state()['mask'] == 0b000010, 'pa01 : SW2')
    check(sorted(s.radio.leds) == ['SW1', 'SW2', 'SW3', 'SW4'], 'pa01 : LEDs des 4 boutons : %r' % sorted(s.radio.leds))
    check(s.radio.leds['SW1'] == T.RM_BLUE, 'pa01 : LED eteinte a la couleur LED_OFF par defaut')
    s.press(4)
    check(s.state()['mask'] == 0b001000 and s.radio.leds['SW4'] == (255, 255, 0), 'pa01 : SW4 actif, LED jaune')
    s.nav('Ail+'); s.press(1); s.press(2)
    check(s.state()['mask'] == 0b000011 and T.ls(s, 7, 8) == [True, True], 'pa01 : page 2')
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 - -\n' + NAV + SIX, 'ligne 11 : SW5 n\'a pas de bouton', 'pa01')
    # ordre inverse : le bouton physique SW4 est le bouton 1 de la page
    s = ok('[GENERAL]\nBUTTONS = SW4 SW5 SW6 SW1 SW2 SW3\n' + NAV + SIX)
    s.radio.push(5); s.step(10)                # bouton physique SW5 = bouton 2 de la page
    check(s.state()['mask'] == 0b000010 and T.ls(s, 2) == [True], 'ordre libre : SW5 physique = bouton 2')
    check(s.radio.leds['SW5'] == (0, 255, 0) and s.radio.leds['SW2'] == T.RM_BLUE, 'la LED allumee est celle du bouton physique')


def test_function_button_types():
    """Boutons de fonction momentanes ou a memoire : dans les deux cas, un appui = une action."""
    # momentanes : actifs tant qu'on appuie
    s = ok(NAV.join(['[GENERAL]\n', '']) + SIX, cfs_types=[1] * 6)
    s.radio.hold(3, True); s.step(6)
    check(s.state()['mask'] == 0b000100, 'momentane : appui sur SW3')
    s.radio.hold(3, False); s.step(6)
    check(s.state()['mask'] == 0b000100, 'momentane : le relachement n\'est pas un appui')
    s.nav('Ail+')
    for k in range(3):
        s.radio.hold(1, True); s.step(6); s.radio.hold(1, False); s.step(6)
    check(s.state()['mask'] == 0b000001, 'momentane : 3 appuis sur un bouton seul = actif')
    # a memoire (2POS) : chaque changement d'etat est un appui
    s = ok('[GENERAL]\n' + NAV + SIX)
    s.nav('Ail+')
    for k in range(3):
        s.press(1)
    check(s.state()['mask'] == 0b000001, '2POS : 3 appuis sur un bouton seul = actif')
    # types melanges
    s = ok('[GENERAL]\n' + NAV + SIX, cfs_types=[1, 2, 2, 2, 2, 2])
    s.nav('Ail+')
    s.radio.hold(1, True); s.step(6); s.radio.hold(1, False); s.step(6)
    s.press(2)
    check(s.state()['mask'] == 0b000011, 'types melanges')
    # firmware sans getSwitchInfo : comportement d'origine (2POS)
    s = ok('[GENERAL]\n' + NAV + SIX, switch_info=False)
    s.press(4)
    check(s.state()['mask'] == 0b001000, 'sans getSwitchInfo : 2POS')
    # bouton desactive dans le modele : message clair au lieu d'un bouton muet
    expect_error(SIX, 'bouton SW3 desactive dans le modele', cfs_types=[2, 2, 0, 2, 2, 2])


TOGGLE = dict(cfs_types=[1] * 6)


def test_no_rgb_leds():
    """Jumper T15 : LEDs non pilotables, elles suivent l'etat du bouton dans le firmware. Les boutons doivent
    etre momentanes (Toggle) : en 2POS la LED resterait allumee sans rapport avec la fonction."""
    expect_error('[GENERAL]\n' + NAV + SIX, 'bouton SW1 : regler son type sur Toggle', 't15')
    expect_error('[GENERAL]\n' + NAV + SIX, 'bouton SW3 : regler son type sur Toggle', 't15', cfs_types=[1, 1, 2, 1, 1, 1])
    expect_error('[GENERAL]\n' + NAV + SIX, 'bouton SW1 : regler son type sur Toggle', 't15', cfs_types=[1] * 6, switch_info=False)
    expect_error('[GENERAL]\nBUTTONS = SW1 SW2 - - - -\n' + NAV + '[PAGE]\nSW1 = a\n[PAGE]\nSW2 = b\n', 'bouton SW2 : regler son type sur Toggle', 't15', cfs_types=[1, 2, 2, 2, 2, 2])
    # bouton absent ("-") : son type n'importe pas
    ok('[GENERAL]\nBUTTONS = SW1 - - - - -\n' + NAV + '[PAGE]\nSW1 = a\n[PAGE]\nSW1 = b\n', 't15', cfs_types=[1, 2, 2, 2, 2, 2])
    s = ok('[GENERAL]\n' + NAV + SIX, 't15', **TOGGLE)
    check(s.eng_state.lua.globals().setCFSLedColor is None, 'pas de setCFSLedColor sur cette radio')
    s.radio.hold(2, True); s.step(6); s.radio.hold(2, False); s.step(6)
    s.nav('Ail+')
    s.radio.hold(1, True); s.step(6); s.radio.hold(1, False); s.step(60)
    check(s.state() == dict(page=2, n=2, mask=1, fault=0, status=0) and s.radio.leds == {}, 't15 : %r' % s.state())
    # sur une radio a LEDs pilotables, les deux types restent acceptes
    ok('[GENERAL]\n' + NAV + SIX, 'tx15', cfs_types=[1, 2, 1, 2, 1, 2])


def test_nine_global_variables():
    """Radios a 9 variables globales (STM32F4) : GV10..GV15 refusees, GV1..GV9 acceptees."""
    for prof, opts in (('t15', TOGGLE), ('tx15', {})):
        pg = '[PAGE]\nGROUP = SW1 SW2\nSW1 = a, A, GV%d=1\nSW2 = b, B, GV%d=2\n'
        if PROFILES[prof]['gv'] == 9:
            expect_error(pg % (10, 10), "GV10 n'existe pas sur cette radio", prof, **opts)
        s = ok(pg % (9, 9), prof, **opts)
        check(s.radio.gv[8] == 1, '%s : GV9 ecrite' % prof)
        if PROFILES[prof]['gv'] == 15:
            s = ok(pg % (15, 15), prof, **opts)
            check(s.radio.gv[14] == 1, '%s : GV15 ecrite' % prof)


# ---------------------------------------------------------------------------------------------
SUPPORTED = [k for k, p in PROFILES.items() if p['cfs'] == 6]


def opts_for(prof):
    return {} if PROFILES[prof]['rgb'] else TOGGLE


def label_fits(W, L, k, txt, fid):
    """Regle exacte, recalculee en Python avec les polices du firmware : l'encre du texte tient entre les
    traits de la case (2 px) et ne touche pas les bouts arrondis a sa hauteur reelle."""
    lv, lh = W._lv[fid], FONTS[fid][2]
    tw = lv.width(txt)
    by, bh, bw = L.by[k], L.bh[k], L.bw[k]
    ty = by + math.floor(bh / 2 - lh * 0.47 + 0.5)
    top, bot = T.text_ink_rows(lv, txt)
    il = ir = 0
    if top is not None:
        yt, yb = ty + top, ty + bot - 1
        if yt < by + 2 or yb > by + bh - 3:
            return False
        R = L.rad[k]
        cy = by + (bh - 1) / 2
        dy = max(cy - yt, yb - cy) + 0.5
        ins = R if dy >= R else R - math.sqrt(R * R - dy * dy)
        il = ins if L.rl[k] else 0
        ir = ins if L.rr[k] else 0
    return tw <= bw - 6 - math.ceil(il) - math.ceil(ir)


def expected_label_font(W, L, pg, cfg):
    """Oracle independant : plus grand des 5 paliers (48, 32, 24, 16 gras, 13 px sur un ecran de 480 px)
    ou TOUS les textes de la page tiennent dans leur case (regle exacte de label_fits)."""
    from harness import FONT_LXL, FONT_XL, FONT_L, FONT_BOLD, FONT_XS
    for fid in (FONT_LXL, FONT_XL, FONT_L, FONT_BOLD, FONT_XS):
        ok = True
        for i in range(1, int(L.nb) + 1):
            b = pg.btn[i]
            txts = [b.label] + ([b.labelOff] if b.labelOff else []) if b is not None else ([cfg.empty] if cfg.empty != '' else [])
            if not all(label_fits(W, L, i, t, fid) for t in txts):
                ok = False
                break
        if ok:
            return fid
    return None


def test_display_on_every_radio():
    """Sur chaque radio : chargement, toutes les pages, tous les etats ; rien hors de la zone, cout borne,
    police des libelles unique par ecran, libelles centres et sans contact avec leur case."""
    from lvfont import LvFont
    worst_all = 0
    for prof in SUPPORTED:
        p = PROFILES[prof]
        s = ok(USER, prof, **opts_for(prof))
        zw, zh = p['zone']
        W = s.wid_state
        m = W.load('/WIDGETS/SwPage/main.lua')
        w, worst, calls = load_widget(W, m, zw, zh)
        check(w.err is None and w.cfg is not None, '%s : widget %r' % (prof, w.err))
        check(worst < 20000, '%s : chargement %d instructions' % (prof, worst))
        seen_fonts = set()
        n = s.state()['n']
        for page in range(1, n + 1):
            for mask, fault, t in ((0, 0, 1000), (63, 0, 1010), (0b010101, 0b000100, 1025), (0b101010, 0, 1049), (0b001001, 0, 1060)):
                s.radio.t = t + 5000
                s.radio.shm[15] += 1
                s.radio.shm[14] = page + n * 16 + mask * 256 + fault * 16384
                s.radio.ch = [((page * 7 + mask) % 3 - 1) * 1024] * 32
                W.draw.clear()
                _, c1 = W.count(m.refresh, w, None, None)
                W.draw.clear()
                _, c2 = W.count(m.refresh, w, None, None)
                worst_all = max(worst_all, c1, c2)
                check(max(c1, c2) < 20000, '%s page %d : %d instructions' % (prof, page, max(c1, c2)))
                check(not any(d[0] == 'lines' for d in W.draw), '%s page %d : message inattendu %r' % (prof, page, [d[5] for d in W.draw if d[0] == 'lines']))
                for d in W.draw:
                    check(in_zone(d, zw, zh), '%s page %d : trace hors zone %r' % (prof, page, d))
                L = w.L
                want = expected_label_font(W, L, w.cfg.pages[page], w.cfg)
                check((FONTS_FLAG(W, L.lab)) == want, '%s page %d : police des libelles %d au lieu de %d' % (prof, page, FONTS_FLAG(W, L.lab), want))
                # libelles des boutons : dans leur case, sans toucher le trait, encre centree
                pg = w.cfg.pages[page]
                # une police maigre est tracee deux fois (x puis x + 1) : on garde le premier trace de chaque libelle
                first, seen = [], set()
                for d in W.draw:
                    if d[0] == 'text' and flag2rgb(d[4]) in ((255, 255, 255), (200, 200, 200)) and d[2] < 2 * L.rh:
                        if (d[3], d[2], d[1] - 1) not in seen:
                            first.append(d)
                        seen.add((d[3], d[2], d[1]))
                for d in first:
                    fi = (d[4] >> 8) & 15
                    ks = [k for k in range(1, 7) if L.bx[k] <= d[1] < L.bx[k] + L.bw[k] and L.by[k] <= d[2] + FONTS[fi][2] // 2 < L.by[k] + L.bh[k]]
                    if len(ks) != 1:
                        continue                                   # chiffre des cases carrees
                    k = ks[0]
                    seen_fonts.add(fi)
                    check(fi == want, '%s page %d : libelle %r en police %d au lieu de %d (police unique par page)' % (prof, page, d[3], fi, want))
                    T.label_check(W, L, k, d, '%s page %d' % (prof, page))
                # lignes d'etat : textes dans leur case, tous de la meme taille
                sfonts = set()
                for d in W.draw:
                    if d[0] == 'text' and d[2] >= zh - 2 * L.rh - 4 and flag2rgb(d[4]) != (0, 0, 0) or (d[0] == 'text' and d[2] >= zh - 2 * L.rh - 4 and d[3] in ('BUZZER',)):
                        fi = (d[4] >> 8) & 15
                        sfonts.add(fi)
                        tw = W._lv[fi].width(d[3])
                        cw = zw // 3
                        col = min(2, d[1] // cw)
                        check(d[1] >= col * cw and d[1] + tw <= (col * cw + cw if col < 2 else zw), '%s : etat %r hors de sa case' % (prof, d[3]))
                check(len(sfonts) == 1, '%s : une seule taille pour les lignes d\'etat : %r' % (prof, sfonts))
        # barre de titre
        top = W.load('/WIDGETS/SwPgNum/main.lua')
        tbh = p['lcd'][1] - zh
        tw_ = top.create(W.lua.table(x=0, y=0, w=max(40, tbh * 70 // 45), h=tbh - 6), W.lua.table())
        s.radio.shm[15] += 1
        W.draw.clear()
        _, c = W.count(top.refresh, tw_, None, None)
        tx = [d for d in W.draw if d[0] == 'text']
        check(len(tx) == 1 and tx[0][3].endswith('/%d' % n), '%s : indicateur de page %r' % (prof, tx))
        check(tx[0][1] >= 0 and tx[0][1] + W._lv[(tx[0][4] >> 8) & 15].width(tx[0][3]) <= max(40, tbh * 70 // 45), '%s : indicateur dans sa zone' % prof)
    print('   %d radios : cout maximal d\'un affichage %d instructions (limite 20000)' % (len(SUPPORTED), worst_all))


def FONTS_FLAG(W, idx):
    """Index de police EdgeTX de la police d'index idx dans la liste du widget (XXL, XL, DBL, MID, BOLD, STD, SML)."""
    from harness import FONT_XXL, FONT_LXL, FONT_XL
    return [FONT_XXL, FONT_LXL, FONT_XL, FONT_L, FONT_BOLD, FONT_STD, FONT_XS][idx - 1]


def test_font_recognition():
    """Les tables de centrage ne servent que pour la police reconnue ; une police inconnue est centree sur
    sa boite (aucune erreur, aucun decalage aberrant)."""
    for prof in ('tx15', 'gx10', 'tx16smk3', 't18h7'):
        s = ok(USER, prof)
        W = s.wid_state
        # police "etrangere" : memes hauteurs, largeurs differentes (autre langue, autre firmware)
        orig = W.lua.globals().lcd.sizeText
        W.lua.globals().lcd.sizeText = lambda txt, flags=0: (orig(txt, flags)[0] + len(txt), orig(txt, flags)[1])
        m = W.load('/WIDGETS/SwPage/main.lua')
        zw, zh = PROFILES[prof]['zone']
        w, _, _ = load_widget(W, m, zw, zh)
        s.radio.shm[15] += 1
        m.refresh(w, None, None)
        W.draw.clear()
        m.refresh(w, None, None)
        check(not any(d[0] == 'lines' for d in W.draw), '%s : police inconnue, pas de message' % prof)
        L = w.L
        for d in W.draw:
            check(in_zone(d, zw, zh), '%s : police inconnue, trace hors zone' % prof)
            if d[0] == 'text' and d[2] < 2 * L.rh and flag2rgb(d[4]) == (255, 255, 255):
                fi = (d[4] >> 8) & 15
                ks = [k for k in range(1, 7) if L.bx[k] <= d[1] < L.bx[k] + L.bw[k] and L.by[k] <= d[2] + FONTS[fi][2] // 2 < L.by[k] + L.bh[k]]
                if len(ks) == 1:
                    k = ks[0]
                    tw = orig(d[3], d[4])[0] + len(d[3])
                    left, right = d[1] - L.bx[k], L.bx[k] + L.bw[k] - (d[1] + tw)
                    check(left >= 2 and right >= 2, '%s : police inconnue, %r dans sa case' % (prof, d[3]))


def test_lvgl_pixels_other_screens():
    """Formes controlees pixel a pixel par le moteur de dessin du firmware, sur chaque taille d'ecran."""
    total = 0
    for prof in ('t18h7', 'gx10', 'tx16smk3'):
        n = lvgl_pixels(prof, zones=(PROFILES[prof]['zone'],))
        total += n
    if total:
        print('   %d ecrans controles pixel a pixel sur 3 autres tailles d\'ecran' % total)




# ---------------------------------------------------------------------------------------------
def test_robustness_on_other_radios():
    """Les tests de robustesse (fichiers abimes, zones de toutes tailles, pires cas de cout, sorties
    bloquees, fonctionnement prolonge, memoire) rejoues avec les polices et les capacites d'autres radios."""
    import test_robust as R
    import harness
    real = R.Sim
    try:
        for prof in ('gx10', 'tx16smk3', 't18h7', 't15'):
            R.Sim = lambda root, model='TinyWhoop', _p=prof: harness.Sim(root, model, profile=_p, **opts_for(_p))
            R.ZONE[0], R.LCD[0] = harness.PROFILES[prof]['zone'], harness.PROFILES[prof]['lcd']
            before = T.passed
            R.test_fuzz_config(n=150, seed=1000 + len(prof))
            R.test_explicit_bad_files()
            R.test_zones_and_states()
            if harness.PROFILES[prof]['gv'] == 15:
                R.test_worst_case_cost()             # ce pire cas utilise GV10 a GV15 : radios a 15 variables globales
            R.test_stuck_outputs()
            R.test_long_run(cycles=6000)
            R.test_no_garbage_per_cycle()
            R.test_topbar_widget()
            print('   %s : %d verifications de robustesse' % (prof, T.passed - before))
    finally:
        R.Sim = real
        R.ZONE[0], R.LCD[0] = (480, 275), (480, 320)
        harness.use_fontset('std')


def test_random_use_momentary_and_partial(cycles=20000, seed=5):
    """Usage au hasard : T15 a boutons momentanes (appuis brefs, longs, simultanes), PA01 a 4 boutons.
    Aucune erreur, sorties toujours d'accord avec l'ecran, un groupe RADIO a toujours un actif."""
    import random
    for prof, cfg, nb, opts in (('t15', '[GENERAL]\n' + NAV + SIX, 6, TOGGLE),
                                ('pa01', '[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 - -\n' + NAV + FOUR, 4, {})):
        rng = random.Random(seed)
        s = ok(cfg, prof, **opts)
        down = [False] * 7
        presses = 0
        for c in range(cycles):
            r = rng.random()
            if r < 0.05:
                k = rng.randint(1, nb)
                if PROFILES[prof]['rgb']:
                    s.radio.push(k)
                else:
                    down[k] = not down[k]
                    s.radio.hold(k, down[k])
                presses += 1
            elif r < 0.06:
                s.radio.set_sw('Ail+' if rng.random() < 0.5 else 'Ail-', True); s.step(1)
                s.radio.set_sw('Ail+', False); s.radio.set_sw('Ail-', False)
            s.step(1)
            if c % 50 == 49:
                s.step(12)                       # le temps que les sorties soient confirmees
                st = s.state()
                check(st['status'] == 0 and st['fault'] == 0, '%s : etat %r' % (prof, st))
                g = list(range(1, nb + 1))
                check(sum(T.ls(s, *g)) == 1, '%s : groupe RADIO, exactement une sortie active : %r' % (prof, T.ls(s, *g)))
                if st['page'] == 1:
                    check([bool(st['mask'] >> k & 1) for k in range(nb)] == T.ls(s, *g), '%s : ecran et sorties d\'accord' % prof)
                else:
                    check([bool(st['mask'] >> k & 1) for k in (0, 1)] == T.ls(s, 7, 8), '%s : page 2, ecran et sorties d\'accord' % prof)
        check(presses > 100, '%s : %d appuis' % (prof, presses))
        check((s.radio.leds == {}) == (not PROFILES[prof]['rgb']), '%s : LEDs ecrites seulement si pilotables' % prof)


if __name__ == '__main__':
    tests = [v for k, v in sorted(globals().items()) if k.startswith('test_')]
    for t in tests:
        t()
        print('OK  ', t.__name__)
    print('%d tests, %d verifications reussies' % (len(tests), T.passed))
