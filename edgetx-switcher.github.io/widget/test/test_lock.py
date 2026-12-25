"""Essais du verrouillage en vol : cadenas (option LOCK), voie d'armement (LOCK_ARMED), ecran tactile
(LOCK_TOUCH, fonction speciale "Non tactile"), texte LOCK_TEXT au milieu de l'ecran."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim, PROFILES, FONTS, FONT_LXL, flag2rgb
import test_swpage as T
from test_swpage import sd_with, check, load_widget, in_zone
from radios import USER
import test_footer as F

SF = F.SF
boot, state, err, tap, widget, frame = F.boot, F.state, F.err, F.tap, F.widget, F.frame
L60 = 59


def arm(s, on):
    s.radio.ch = getattr(s.radio, 'ch', [0] * 32)
    s.radio.ch[4] = 1024 if on else 0
    s.step(2)


def locked(s):
    return (s.radio.shm[14] >> 23) % 2 == 1


def snapshot(s):
    return list(s.radio.ls[:59]), list(s.radio.gv), state(s)['pmask'], state(s)['page']


def test_lock_cycle():
    s = boot(USER)
    s.radio.ch = [0] * 32
    s.step(2)
    check(state(s)['status'] == 0, err(s))
    check(not locked(s) and s.radio.ls[L60] is False, 'desarme : deverrouille')
    # arme, cadenas ferme (demarrage) : verrouille
    arm(s, True)
    check(locked(s) and s.radio.ls[L60] is True, 'arme + cadenas ferme : verrouille, L60 actif')
    before = snapshot(s)
    for n in range(1, 7):
        tap(s, n, 2)
    check(snapshot(s) == before, 'SW1..SW6 sans effet sur la page')
    s.radio.set_sw(SF, True)
    s.step(1)
    for n in range(1, 7):
        tap(s, n, 2)
    s.step(10)
    check(state(s)['mask'] == 0 and snapshot(s)[:3] == before[:3] and state(s)['page'] == before[3],
          'SW1..SW6 sans effet dans le Footer (ni impulsion, ni page, ni cadenas)')
    s.radio.set_sw(SF, False)
    s.step(1)
    # les trims utilises par EdgeTX Switcher sont sans effet : T1 ne tourne plus les pages
    s.nav('Ail+')
    check(state(s)['page'] == before[3], 'verrouille : T1 ne tourne plus les pages')
    s.nav('Ail-')
    check(state(s)['page'] == before[3], 'verrouille : T1- non plus')
    # L60 modifie ailleurs : retabli dans la seconde
    s.radio.ls[L60] = False
    s.step(22)
    check(s.radio.ls[L60] is True, 'L60 retabli par le moteur')
    # desarme : deverrouille, les appuis faits pendant le verrou ne sont pas rejoues
    arm(s, False)
    check(not locked(s) and s.radio.ls[L60] is False, 'desarme : deverrouille, L60 inactif')
    check(snapshot(s) == before, 'aucun appui rejoue au deverrouillage')
    tap(s, 2, 15)
    check(snapshot(s) != before, 'SW2 agit de nouveau sur la page')
    # cadenas ouvert avant d'armer : pas de verrou
    s.radio.set_sw(SF, True)
    s.step(1)
    tap(s, 5, 2)
    check(state(s)['mask'] & 16, 'cadenas ouvert')
    s.radio.set_sw(SF, False)
    s.step(1)
    arm(s, True)
    check(not locked(s) and s.radio.ls[L60] is False, 'arme + cadenas ouvert : pas de verrou')
    b2 = snapshot(s)
    tap(s, 3, 15)
    check(snapshot(s) != b2, 'boutons actifs en vol, cadenas ouvert')
    # cadenas ferme pendant le vol : verrouille aussitot, ne peut plus etre rouvert
    s.radio.set_sw(SF, True)
    s.step(1)
    tap(s, 5, 2)
    check(locked(s), 'cadenas ferme en vol : verrouille')
    tap(s, 5, 2)
    check(locked(s) and not state(s)['mask'] & 16, 'le cadenas ne peut plus etre rouvert pendant le verrou')
    s.radio.set_sw(SF, False)
    arm(s, False)
    check(not locked(s), 'desarme : deverrouille')


def test_lock_trims():
    """Verrouille : les trims de page et du Footer sont ignores ; les autres inters restent actifs."""
    cfg = USER.replace('SWITCH         = SF_', 'SWITCH         = SF_, T3-, T3+').replace(
        'PAGE_NEXT    = Ail+', 'PAGE_NEXT    = Ail+, L41')
    check(cfg.count('L41') == 1 and 'T3-' in cfg, 'fichier modifie')
    s = boot(cfg)
    s.radio.ch = [0] * 32
    s.step(2)
    check(state(s)['status'] == 0, err(s))
    arm(s, True)
    check(locked(s), 'verrouille')
    p0 = state(s)['page']
    s.nav('Ail+')
    check(state(s)['page'] == p0, 'trim de page ignore')
    s.radio.ls[40] = True
    s.step(2)
    check(state(s)['page'] == p0 % 5 + 1, 'inter logique de page toujours actif')
    s.radio.ls[40] = False
    s.step(2)
    for name in ('Thr-', 'Thr+'):
        s.radio.set_sw(name, True)
        s.step(2)
        check(state(s)['ftr'] == 0, '%s ignore : pas de menu Footer' % name)
        s.radio.set_sw(name, False)
        s.step(2)
    s.radio.set_sw(SF, True)
    s.step(2)
    check(state(s)['ftr'] == 1, 'SF affiche toujours le menu Footer')
    s.radio.set_sw(SF, False)
    s.step(2)
    # trim maintenu au deverrouillage : pas de changement de page
    p1 = state(s)['page']
    s.radio.set_sw('Ail+', True)
    s.step(2)
    arm(s, False)
    check(not locked(s), 'deverrouille')
    s.step(4)
    check(state(s)['page'] == p1, 'trim deja maintenu au deverrouillage : pas de page')
    s.radio.set_sw('Ail+', False)
    s.step(2)
    s.nav('Ail+')
    check(state(s)['page'] == p1 % 5 + 1, 'deverrouille : T1 tourne de nouveau les pages')
    s.radio.set_sw('Thr-', True)
    s.step(2)
    check(state(s)['ftr'] == 1, 'deverrouille : T3- affiche le menu Footer')
    s.radio.set_sw('Thr-', False)
    s.step(2)


def test_lock_at_startup():
    # cadenas toujours ferme au demarrage (STARTUP MEMORY ou DEFAULT) ; demarrage arme : verrouille aussitot
    for startup in ('MEMORY', 'DEFAULT'):
        t = USER.replace('STARTUP      = MEMORY', 'STARTUP      = ' + startup)
        s = Sim(sd_with(t))
        s.radio.ch = [0] * 32
        s.radio.ch[4] = 1024
        s.radio.ls[L60] = False
        s.boot()
        s.step(3)
        check(state(s)['status'] == 0 and locked(s) and s.radio.ls[L60] is True, '%s : demarrage arme -> verrouille' % startup)
        s = Sim(sd_with(t))
        s.radio.ch = [0] * 32
        s.radio.ls[L60] = True                      # reste d'une session precedente
        s.boot()
        s.step(3)
        check(not locked(s) and s.radio.ls[L60] is False, '%s : demarrage desarme -> L60 remis a zero' % startup)
    # operateur "<"
    t = USER.replace('LOCK_ARMED   = CH5 > 50', 'LOCK_ARMED   = CH5 < -50')
    s = boot(t)
    s.radio.ch = [0] * 32
    s.radio.ch[4] = -1024
    s.step(2)
    check(locked(s), 'CH5 < -50')
    s.radio.ch[4] = 0
    s.step(2)
    check(not locked(s), 'CH5 a 0 : deverrouille')
    # sans LOCK_TOUCH : verrou des boutons seulement
    t = re.sub(r'(?m)^LOCK_TOUCH.*\n', '', USER)
    s = boot(t)
    s.radio.ch = [0] * 32
    s.radio.ch[4] = 1024
    s.step(2)
    check(state(s)['status'] == 0 and locked(s) and s.radio.ls[L60] is False, 'sans LOCK_TOUCH')


def test_lock_errors():
    base = USER
    cases = (
        (('LOCK_ARMED   = CH5 > 50', 'LOCK_ARMED   = CH5 = 50'), 'LOCK_ARMED = voie'),
        (('LOCK_ARMED   = CH5 > 50', 'LOCK_ARMED   = CH33 > 50'), 'LOCK_ARMED = voie'),
        (('LOCK_ARMED   = CH5 > 50', 'LOCK_ARMED   = CH5 > 150'), 'LOCK_ARMED = voie'),
        (('LOCK_TOUCH   = L60', 'LOCK_TOUCH   = L65'), 'LOCK_TOUCH = inter logique'),
        (('LOCK_TOUCH   = L60', 'LOCK_TOUCH   = L10'), 'L10 est deja utilise'),
        (('LOCK_TEXT    = VERROUILLE', 'LOCK_TEXT    = ABCDEFGHIJKLMNOPQ'), 'LOCK_TEXT : 1 a 16'),
        (('TEXT_OFF=\u00a3P\u00a3LOCK\u00a3P\u00a3, MUTE, LOCK', 'TEXT_OFF=\u00a3P\u00a3LOCK\u00a3P\u00a3, MUTE'), 'aucun bouton n\'a l\'option LOCK'),
        (('LOCK_ARMED   = CH5 > 50', '#'), 'demande LOCK_ARMED'),
        (('GROUP = SW5 : RADIO', 'GROUP = SW5 : MOMENTARY'), 'LOCK est reserve a un bouton seul'),
        (('ORANGE, GREEN, TEXT_OFF=\u00a3P\u00a3LOCK\u00a3P\u00a3, MUTE, LOCK', 'ORANGE, GREEN, TEXT_OFF=\u00a3P\u00a3LOCK\u00a3P\u00a3, MUTE, LOCK, DEFAULT'), 'DEFAULT non permis'),
        (('SW5 = unlock, \u00a3P\u00a3UNLOCK\u00a3P\u00a3,     -,', 'SW5 = unlock, \u00a3P\u00a3UNLOCK\u00a3P\u00a3,     L40,'), 'le cadenas n\'a pas de sortie'),
        (('SW6 = fm-3,     MODVOL_3,     L12,  GREEN,  -', 'SW6 = fm-3,     MODVOL_3,     L12,  GREEN,  -, LOCK'), 'LOCK est reserve a un bouton seul'),
        (('SW6 = vol6, VOL6, -,  WHITE,  -', 'SW6 = vol6, VOL6, -,  WHITE,  -\nGROUP = SW6 : RADIO') , None),
    )
    for (a, b), msg in cases:
        check(a in base, a)
        s = boot(base.replace(a, b, 1) + '\n#KEEPLOCK\n')
        if msg is None:
            continue
        check(state(s)['status'] == 1 and msg in err(s), '%r -> %r' % (b, err(s)))
    # deux cadenas
    t = USER.replace('SW6 = tst6, TST_6, -,  WHITE,  -', 'SW6 = tst6, TST_6, -,  WHITE,  -, LOCK')
    check(t != USER, 'page TEST')
    s = boot(t)
    check(state(s)['status'] == 1 and 'un seul bouton avec l\'option LOCK' in err(s), err(s))
    # L60 pas Bistable, ou persistant
    s = Sim(sd_with(USER))
    s.radio.ls_sticky[L60] = False
    s.boot()
    check(state(s)['status'] == 1 and 'L60 doit etre un inter logique de type Bistable' in err(s), err(s))
    s = Sim(sd_with(USER))
    s.radio.ls_persist[L60] = True
    s.boot()
    check(state(s)['status'] == 1 and 'decocher Persistant' in err(s), err(s))


def test_lock_display_all_radios():
    worst = 0
    for prof in ('tx15', 'tx16smk3', 'v12', 't18h7', 'pa01'):
        P = PROFILES[prof]
        zw, zh = P['zone']
        t = USER
        if P['cfs'] == 4:
            t = t.replace('[GENERAL]\n', '[GENERAL]\nBUTTONS = SW1 SW2 SW3 SW4 - -\n', 1)
            t = re.sub(r'(?m)^(SW[56] = .*|GROUP\s*=.*SW[56].*)\n', '', t)
            t = t.replace('GROUP = SW4 : MOMENTARY\n', '').replace('SW4 = param,  \u00a3P\u00a3PARAM_ON\u00a3P\u00a3,   -,         YELLOW, GREEN, TEXT_OFF=\u00a3P\u00a3PARAM_OFF\u00a3P\u00a3, MUTE\n',
                                                               'SW4 = unlock, \u00a3P\u00a3UNLOCK\u00a3P\u00a3, -, ORANGE, GREEN, TEXT_OFF=\u00a3P\u00a3LOCK\u00a3P\u00a3, MUTE, LOCK\n')
            t = re.sub(r'(?m)^GROUP  = SW1 SW2 SW3 SW4 : (\w+)\n', 'GROUP  = SW1 SW2 SW3 SW4 : \\1\n', t)
            t = re.sub(r'(?m)^GROUP  = SW1 SW2 SW3 SW4 SW5 SW6 : RADIO\n', 'GROUP  = SW1 SW2 SW3 SW4 : RADIO\n', t)
        s = boot(t, profile=prof, cfs_types=[2] * P['cfs'] if P['cfs'] else None)
        check(state(s)['status'] == 0, '%s : %s' % (prof, err(s)))
        s.radio.ch = [0] * 32
        W, m, w, _ = widget(s, zw, zh)
        d, _ = frame(W, m, w)
        check('VERROUILLE' not in [x[3] for x in d if x[0] == 'text'], '%s : pas de texte deverrouille' % prof)
        arm(s, True)
        pos = []
        for ftr in (False, True):
            s.radio.set_sw(SF, ftr)
            s.step(1)
            frame(W, m, w)
            d, c = frame(W, m, w)
            worst = max(worst, c)
            check(c < 20000 and all(in_zone(x, zw, zh) for x in d), '%s : dans la zone' % prof)
            lk = [x for x in d if x[0] == 'text' and x[3] == 'VERROUILLE']
            check(len(lk) == 2, '%s : texte et ombre : %r' % (prof, lk))
            txt = lk[-1]
            check(lk == d[-2:], '%s : texte dessine en dernier (par-dessus tout)' % prof)
            check(flag2rgb(txt[4])[0] > 200 and flag2rgb(txt[4])[1] < 50, '%s : rouge' % prof)
            fi = (txt[4] >> 8) & 15
            check(fi == FONT_LXL, '%s : police tres grand (48 px a 480 de large)' % prof)
            L = w.L
            ytop = L.rows * L.rh
            ybot = zh - w.S.h          # le menu Footer ne deplace pas le texte
            th = FONTS[fi][2]
            mid = txt[2] + th * 0.47
            check(abs(mid - (ytop + ybot) / 2) <= 1, '%s : centre entre les deux zones (%s, %d, %d)' % (prof, mid, ytop, ybot))
            pos.append(txt[1:3])
            W.draw.clear()
            W.draw.append(txt)
            check(in_zone(('fill', txt[1], txt[2], W._lv[fi].width('VERROUILLE'), th), zw, zh), '%s : texte dans la zone' % prof)
        check(pos[0] == pos[1], '%s : meme place avec ou sans menu Footer (%r)' % (prof, pos))
        s.radio.set_sw(SF, False)
        arm(s, False)
        d, _ = frame(W, m, w)
        check('VERROUILLE' not in [x[3] for x in d if x[0] == 'text'], '%s : texte retire au desarmement' % prof)
    print('   verrouillage affiche sur 5 radios : %d instructions au pire' % worst)


if __name__ == '__main__':
    tests = [v for k, v in sorted(globals().items()) if k.startswith('test_')]
    only = sys.argv[1:]
    for t in tests:
        if only and t.__name__ not in only:
            continue
        t()
        print('OK  ', t.__name__)
    print('%d verifications reussies' % T.passed)
