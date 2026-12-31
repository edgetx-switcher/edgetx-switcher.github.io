"""Tests de robustesse de SwPage : fichiers de parametrage abimes, zones de toutes tailles, etats
incoherents, sorties qui n'obeissent pas, fonctionnement prolonge, et pires cas de cout.

Regles verifiees partout :
  * aucune erreur Lua ne remonte au firmware (il arreterait le moteur ou desactiverait le widget) ;
  * un appel de widget reste sous 20 000 instructions (limite du firmware), avec de la marge ;
  * aucune primitive de dessin hors de la zone, ni de taille nulle ou negative ;
  * un fichier refuse ne provoque aucune ecriture de sortie.
"""
import os, random, sys, time
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim, CHAR_DOWN, plain, TWIN, message_of
import test_swpage as T
from test_swpage import sd_with, load_widget, in_zone, check, SD_SRC, FIXTURE

LIMIT = 20000          # limite du firmware par appel de widget
MARGIN = 12000         # cout maximal tolere par les tests (40 % de marge)
USER = open(os.path.join(SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), 'rb').read()
REF = open(FIXTURE, 'rb').read()
worst = {'load': 0, 'refresh': 0}
# zone 1 x 1 (avec barre de titre) et ecran entier de la radio simulee ; modifies par test_radios pour
# rejouer ces tests sur d'autres radios
ZONE = [(480, 275)]
LCD = [(480, 320)]


def sd_bytes(data):
    d = sd_with(None)
    with open(os.path.join(d, 'SCRIPTS', 'SWPAGE', 'TinyWhoop.txt'), 'wb') as fh:
        # messages en francais : la langue est ajoutee en fin de fichier (numeros de ligne inchanges)
        fh.write(data + b'\n[GENERAL]\nLANGUAGE = FR\n')
    return d


def widget(s, zw=None, zh=None):
    """Charge le widget (aucune erreur ne doit s'echapper) et retourne (W, m, w)."""
    if zw is None:
        zw, zh = ZONE[0]
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, c, n = load_widget(W, m, zw, zh)
    worst['load'] = max(worst['load'], c)
    check(c < MARGIN, 'chargement du widget : %d instructions dans un appel' % c)
    check(w.st is None, 'chargement du widget jamais termine')
    return W, m, w


def refresh(W, m, w, zw, zh, what=''):
    W.draw.clear()
    _, c = W.count(m.refresh, w, None, None)
    worst['refresh'] = max(worst['refresh'], c)
    check(c < MARGIN, 'refresh %s : %d instructions' % (what, c))
    for d in W.draw:
        check(in_zone(d, zw, zh), '%s zone %dx%d : primitive invalide %r' % (what, zw, zh, d))
    return message_of(W.draw)


# titres des messages possibles ; dans une petite zone, le titre passe a la ligne ou est coupe
KNOWN = ('Cet ecran est a regler', "EdgeTX Switcher n'est pas demarre", 'EdgeTX Switcher est arrete : a corriger', 'Les boutons ont change', 'This screen needs a setting', 'EdgeTX Switcher is not started', 'EdgeTX Switcher is stopped: to be fixed', 'The buttons have changed', '(vide)')


def known(msg):
    a = msg.replace(' ', '')
    return any(a[:len(k)] == k[:len(a)] for k in (x.replace(' ', '') for x in KNOWN))

WORDS = [b'GROUP', b'RADIO', b'EXCLUSIVE', b'SW1', b'SW2', b'SW3', b'SW4', b'SW5', b'SW6', b'SW7', b'L10', b'L64', b'L65', b'L0',
         b'GV1=60', b'GV16=1', b'GV3=100/0', b'GV2=-40', b'GV9=5', b'RED', b'GREEN', b'FF8800', b'GGGGGG', b'BLINK=ACTIVE',
         b'BLINK=INACTIVE 0.2/0.3', b'BLINK=NO', b'BLINK=YES', b'BLINK=0.05', b'TEXT_OFF=x', b'SOUND_OFF=y', b'DEFAUT', b'MUTE',
         b'[PAGE]', b'[GLOBAL]', b'[STATUS]', b'[GENERAL]', b'[', b']', b'S1 = CH5', b'S7 = CH1', b'CH33', b'=', b',', b':',
         b'#', b'-', b'GLOBAL', b'NONE', b'0', b'-1024', b'1e9', b'nan', b'\r\n', b'\n', b'\t', b' ', b'FILL', b'FRAME', b'NO',
         b'NAME = x', b'SOUND = y', b'PAGE_PREV', b'PAGE_COUNTER_GV = 9', b'MEMORY', b'STARTUP = DEFAULT', b'ANNOUNCE_DELAY = 9',
         b'HIGHLIGHT = FILL', b'HIGHLIGHT = NONE', b'INDICATOR_STYLE = FRAME', b'EMPTY_TEXT = ', b'\xef\xbb\xbf', b'\x00', b'\xff\xfe']


def mutate(rng, data):
    lines = data.split(b'\n')
    for _ in range(rng.randint(1, 5)):
        k = rng.randrange(14)
        if k == 0 and lines:                               # supprimer des lignes
            i = rng.randrange(len(lines)); del lines[i:i + rng.randint(1, 4)]
        elif k == 1 and lines:                             # dupliquer une ligne
            i = rng.randrange(len(lines)); lines.insert(rng.randrange(len(lines) + 1), lines[i])
        elif k == 2 and len(lines) > 1:                    # echanger deux lignes
            i, j = rng.randrange(len(lines)), rng.randrange(len(lines)); lines[i], lines[j] = lines[j], lines[i]
        elif k == 3:                                       # inserer une ligne de mots-cles
            lines.insert(rng.randrange(len(lines) + 1), b' '.join(rng.choice(WORDS) for _ in range(rng.randint(1, 8))))
        elif k == 4 and lines:                             # remplacer un mot
            i = rng.randrange(len(lines)); w = lines[i].split(b' ')
            if w:
                w[rng.randrange(len(w))] = rng.choice(WORDS); lines[i] = b' '.join(w)
        elif k == 5 and lines:                             # octets quelconques
            i = rng.randrange(len(lines)); p = rng.randrange(len(lines[i]) + 1)
            lines[i] = lines[i][:p] + bytes(rng.randrange(256) for _ in range(rng.randint(1, 6))) + lines[i][p:]
        elif k == 6 and lines:                             # couper une ligne
            i = rng.randrange(len(lines)); lines[i] = lines[i][:rng.randrange(len(lines[i]) + 1)]
        elif k == 7:                                       # tronquer le fichier
            lines = lines[:rng.randrange(len(lines) + 1)]
        elif k == 8 and lines:                             # retirer les "=" ou les virgules d'une ligne
            i = rng.randrange(len(lines)); lines[i] = lines[i].replace(rng.choice([b'=', b',', b':']), b'')
        elif k == 9:                                       # ligne demesuree
            lines.insert(rng.randrange(len(lines) + 1), rng.choice([b'SW1 = a, b, ' + b'L01 ' * 400, b',' * 3000, b' ' * 5000 + b'x', b'SW2 = ' + b'x,' * 900,
                                                                    b'S1 = 0' + b', a' * 700, b'GROUP = ' + b'SW1 ' * 600, bytes(rng.randrange(256) for _ in range(4000))]))
        elif k == 10 and lines:                            # enlever les commentaires -> lignes denses
            lines = [l for l in lines if not l.lstrip().startswith(b'#')]
        elif k == 11:                                      # fins de ligne Windows ou Mac
            sep = rng.choice([b'\r\n', b'\r'])
            return sep.join(lines)
        elif k == 12 and lines:                            # deplacer un bloc
            i = rng.randrange(len(lines)); blk = lines[i:i + 8]; del lines[i:i + 8]
            j = rng.randrange(len(lines) + 1); lines[j:j] = blk
        elif k == 13 and lines:                            # changer un chiffre
            i = rng.randrange(len(lines)); l = bytearray(lines[i])
            ds = [p for p, c in enumerate(l) if 48 <= c <= 57]
            if ds:
                l[rng.choice(ds)] = rng.choice(b'0123456789-.')
                lines[i] = bytes(l)
    return b'\n'.join(lines)


def test_fuzz_config(n=700, seed=20261115):
    """Fichiers de parametrage abimes au hasard : jamais d'erreur Lua, moteur et widget toujours d'accord."""
    rng = random.Random(seed)
    ok = refused = 0
    for case in range(n):
        base = rng.choice([USER, REF, REF])
        data = mutate(rng, base)
        s = Sim(sd_bytes(data))
        s.boot()                                           # leve une exception si une erreur Lua s'echappe
        st = s.state()
        check(st['status'] in (0, 1), 'cas %d : statut %d apres chargement' % (case, st['status']))
        log = s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '')
        if st['status'] == 1:
            refused += 1
            check(len(log) > 10, 'cas %d : fichier refuse sans message' % case)
            check(s.radio.gv_writes == 0 and not s.radio.buf and s.radio.led_calls == 0, 'cas %d : fichier refuse mais sorties ecrites' % case)
            s.step(5)
            check(s.radio.gv_writes == 0 and not s.radio.buf and not s.radio.sounds, 'cas %d : moteur actif malgre un fichier refuse' % case)
        else:
            ok += 1
            check(log == '', 'cas %d : fichier accepte mais erreur.log ecrit : %r' % (case, log))
            for _ in range(25):                            # appuis, pages, attente : au hasard
                a = rng.randrange(10)
                if a < 6:
                    s.radio.push(a + 1)
                elif a == 6:
                    s.radio.set_sw('Ail+', rng.random() < 0.5)
                elif a == 7:
                    s.radio.set_sw('Ail-', rng.random() < 0.5)
                s.step(rng.randint(1, 4))
                st2 = s.state()
                check(st2['status'] == 0, 'cas %d : erreur d\'execution du moteur : %r' % (case, s.radio.files_written))
                check(1 <= st2['page'] <= st2['n'] <= 15, 'cas %d : page %d / %d' % (case, st2['page'], st2['n']))
        # le widget lit le meme fichier : meme verdict que le moteur
        W, m, w = widget(s)
        # meme verdict, sauf pour les controles que seul le moteur fait (inters lus sur la radio : Footer,
        # verrouillage tactile, detection du trim) : le widget montre alors l'erreur du moteur
        elog = s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '')
        engine_only = st['status'] == 1 and any(k in elog for k in ('[FOOTER_MENU] SWITCH', 'LOCK_TOUCH', 'trim du manche droit'))
        check(engine_only or (w.cfg is not None) == (st['status'] == 0), 'cas %d : moteur %s, widget %s (%r) log=%r' % (case, st['status'], w.cfg is not None, w.err, elog))
        for k in range(3):
            s.radio.t += rng.randint(1, 60)
            if st['status'] == 0:
                s.step(1)
            msgs = refresh(W, m, w, *ZONE[0], 'cas %d' % case)
            if msgs:
                check(known(msgs), 'cas %d : message inattendu %r' % (case, msgs))
    print('   %d fichiers abimes : %d acceptes, %d refuses avec message, aucune erreur Lua' % (n, ok, refused))
    check(ok > n // 20 and refused > n // 4, 'jeu d\'essai desequilibre : %d acceptes, %d refuses' % (ok, refused))


def test_explicit_bad_files():
    """Cas limites nommes : fichier vide, enorme, binaire, UTF-16, lignes geantes."""
    cases = [
        (b'', 'aucune section [PAGE]'),
        (b'\n\n\n', 'aucune section [PAGE]'),
        (b'# rien\n', 'aucune section [PAGE]'),
        (REF + b'\n#' + b'x' * 33000, 'fichier de plus de 32 Ko'),
        (b'#' * 40000, 'file larger than 32 KB'),         # sans LANGUAGE lisible : anglais
        (REF.decode('utf-8').encode('utf-16'), 'UTF-8 ou ANSI'),
        (b'\x00\x01\x02' + bytes(range(256)) * 20, 'UTF-8 ou ANSI'),
        (b'[PAGE]\nSW1 = a, b, ' + b'L01 ' * 400 + b'\n', 'ligne de plus de 250'),
        (b'[PAGE]\nSW1 = a, b, ' + b'L01 ' * 40 + b'\n', '16 sorties au plus'),
        (b'[PAGE]\nSW1 = a' + b', ' * 100 + b'\n', 'trop de champs'),
        (b'[PAGE]\nSW1 = a\n[STATUS]\nS1 = CH5\nS1 = 0' + b', x' * 30 + b'\n', 'trop de champs'),
        (b'[GENERAL]\nEMPTY_TEXT = ABCDEFGHIJ\n[PAGE]\nSW1 = a\n', 'EMPTY_TEXT : 8 caracteres'),
        (b'[PAGE]\nSOUND = un_nom_de_son_de_page_vraiment_trop_long\nSW1 = a\n', 'chemin du son de la page trop long'),
        (b'[PAGE]\r\nSW1 = a\r\n', None),                  # fins de ligne Windows : accepte
        (b'\xef\xbb\xbf[PAGE]\nSW1 = a\n', None),          # marque UTF-8 en tete : accepte
        (b'[PAGE]\nSW1 = a', None),                        # pas de fin de ligne finale : accepte
    ]
    for data, msg in cases:
        s = Sim(sd_bytes(data))
        s.boot()
        log = s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '')
        W, m, w = widget(s)
        if msg is None:
            check(s.state()['status'] == 0 and w.cfg is not None, 'fichier valide refuse : %r / %r' % (log, w.err))
        else:
            check(s.state()['status'] == 1 and msg in log, 'moteur : message %r attendu, obtenu %r' % (msg, log))
            check(w.cfg is None and msg in plain(w.err or ''), 'widget : message %r attendu, obtenu %r' % (msg, w.err))
        refresh(W, m, w, *ZONE[0], 'fichier limite')
    # fichier absent
    s = Sim(sd_with(None))
    s.boot()
    check(s.state()['status'] == 1 and 'File missing' in s.radio.files_written['/SCRIPTS/SWPAGE/error.log'], 'fichier absent')
    W, m, w = widget(s)
    check('File missing' in w.err, 'widget : fichier absent')


def test_environment_errors():
    """Bibliotheque absente ou abimee, radio a 9 variables globales : message clair, jamais de plantage."""
    import shutil
    ref = REF.decode('utf-8')
    # bibliotheque avec une erreur de syntaxe, puis vide, puis qui echoue a l'execution
    for bad, what in (('local M = {}\nfunction M.load( return M', 'unreadable'), ('', 'attempt'), ('error("panne")', 'panne'), ('return 5', 'attempt')):
        d = sd_with(ref)
        open(os.path.join(d, 'SCRIPTS/SWPAGE/swlib.lua'), 'w').write(bad)
        s = Sim(d)
        s.boot()
        log = s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '')
        check(s.state()['status'] == 1 and what in log, 'bibliotheque abimee (%r) : moteur %r' % (bad[:20], log))
        s.step(5)
        check(s.radio.gv_writes == 0 and not s.radio.buf, 'bibliotheque abimee : aucune sortie ecrite')
        W = s.wid_state
        m = W.load('/WIDGETS/SwPage/main.lua')
        w, c, n = load_widget(W, m, *ZONE[0])
        check(w.cfg is None and w.err and what in plain(w.err), 'bibliotheque abimee (%r) : widget %r' % (bad[:20], w.err))
        refresh(W, m, w, *ZONE[0], 'bibliotheque abimee')
    # radio a 9 variables globales : GV10 et plus refusees au chargement
    for cfg, msg in ((ref.replace('GV1=60', 'GV12=60').replace('GV1=80', 'GV12=80').replace('GV1=100', 'GV12=100'), "GV12 n'existe pas sur cette radio"),
                     (ref.replace('#PAGE_COUNTER_GV = 9', 'PAGE_COUNTER_GV = 11'), "PAGE_COUNTER_GV : GV11 n'existe pas sur cette radio")):
        s = Sim(sd_with(cfg))
        s.radio.maxgv = 9
        s.boot()
        log = s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '')
        check(s.state()['status'] == 1 and msg in log, 'radio a 9 VG : %r attendu, obtenu %r' % (msg, log))
        W, m, w = widget(s)
        check(w.cfg is None and msg in plain(w.err or ''), 'radio a 9 VG, widget : %r' % w.err)
        s2 = Sim(sd_with(cfg))
        s2.boot()
        check(s2.state()['status'] == 0, 'radio a 15 VG : meme fichier accepte (%r)' % s2.radio.files_written)
    # firmware trop ancien (fonction absente) : message, pas d'erreur
    s = Sim(sd_with(ref))
    s.eng_state.lua.execute('setStickySwitch = nil')
    s.boot()
    check('EdgeTX 2.12' in s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', ''), 'moteur : firmware trop ancien')
    s = Sim(sd_with(ref))
    s.boot()
    s.wid_state.lua.execute('getShmVar = nil')
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, c, n = load_widget(W, m, *ZONE[0])
    check(w.err and 'EdgeTX 2.12' in w.err, 'widget : firmware trop ancien : %r' % w.err)
    refresh(W, m, w, *ZONE[0], 'firmware ancien')
    # firmware sans trace d'arcs : coins carres, aucun appel a drawAnnulus
    s = Sim(sd_with(ref))
    s.boot()
    s.step(4)
    s.wid_state.lua.execute('lcd.drawAnnulus = nil')
    twin, TWIN[0] = TWIN[0], False                             # le dessin retenu n'emploie pas lcd.drawAnnulus : il n'est pas en panne
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, c, n = load_widget(W, m, *ZONE[0])
    check(w.err is None, 'sans drawAnnulus : %r' % w.err)
    msgs = refresh(W, m, w, *ZONE[0], 'sans arcs')
    check(not msgs and not any(d[0] == 'annulus' for d in W.draw) and len(W.draw) > 30, 'sans drawAnnulus : coins carres')
    TWIN[0] = twin


def demo_cfg(hl):
    head = USER.decode('utf-8')
    head = head[:head.index('\n[PAGE]\n') + 1].replace('HIGHLIGHT = FRAME', 'HIGHLIGHT = ' + hl)
    return head + """[PAGE]
GROUP = SW1 SW2 SW3 : RADIO
GROUP = SW4 SW5 SW6 : RADIO
SW1 = a, UN, GV1=1, RED, GREEN, BLINK=ACTIVE 0.2/0.2
SW2 = b, DEUX, GV1=2, ORANGE, -
SW3 = c, TROIS, GV1=3, GREEN, BLUE, BLINK=INACTIVE 0.3/0.1
SW4 = g4, GLOB_4, L10, RED, GREEN
SW5 = g5, GLOB_5, L11, AMBER, GREEN
SW6 = g6, GLOB_6, L12, GREEN, RED
[PAGE]
# boutons seuls, cases vides entre eux
SW1 = d, SEUL, L20, RED, GREEN, TEXT_OFF=ARRET, BLINK=ACTIVE
SW2 = e, WWWWWWWW, -, WHITE
SW5 = f, COUPE, L21, CYAN
[PAGE]
GROUP = SW1 SW2 SW3 SW4 SW5 SW6 : EXCLUSIVE
SW1 = h1, A, -, RED, GREEN
SW2 = h2, B, -, RED, GREEN
SW3 = h3, C, -, RED, GREEN
SW4 = h4, D, -, RED, GREEN
SW5 = h5, E, -, RED, GREEN
SW6 = h6, F, -, RED, GREEN
[PAGE]
GROUP = SW1 SW2
GROUP = SW3 SW4
SW1 = i1
SW2 = i2
SW3 = i3
SW4 = i4
SW6 = NONE
[STATUS]
S1 = CH5
S1 = 0, x, REPOS, NONE
S1 = 100, y, WWWWWWWW, FILL, RED, BLINK=0.2/0.2
S3 = CH6
S3 = -100, a, , FRAME, GREEN
S3 = 100, b, , FILL, YELLOW
S6 = CH7
"""


def test_zones_and_states(seed=7):
    """Zones de toutes tailles x 3 modes x etats quelconques (y compris incoherents) : dessin toujours valide."""
    rng = random.Random(seed)
    sizes = [(zw, zh) for zw in (1, 30, 70, 120, 160, 199, 240, 300, 392, 401, 472, 480, 640, 800)
             for zh in (1, 8, 20, 39, 45, 68, 91, 100, 137, 138, 200, 275, 320, 480)]
    for z in (ZONE[0], LCD[0]):
        if z not in sizes:
            sizes.append(z)
    n = small = full = 0
    for hl in ('FILL', 'FRAME', 'NONE'):
        for cfg in (demo_cfg(hl), REF.decode('utf-8').replace('HIGHLIGHT = FILL', 'HIGHLIGHT = ' + hl),
                    USER.decode('utf-8').replace('HIGHLIGHT = FRAME', 'HIGHLIGHT = ' + hl)):
            s = Sim(sd_with(cfg))
            s.boot()
            check(s.state()['status'] == 0, 'config de test refusee : %r' % s.radio.files_written)
            s.step(4)
            npages = s.state()['n']
            for zw, zh in sizes:
                W, m, w = widget(s, zw, zh)
                check(w.err is None, 'widget : %r' % w.err)
                for k in range(6):
                    s.radio.t += rng.randint(1, 37)
                    s.radio.ch = [rng.choice([-1024, 0, 1024, rng.randint(-1500, 1500)]) for _ in range(32)]
                    s.step(1)                                      # battement de coeur du moteur
                    if k < 4:
                        # etat valide quelconque : page, etats et defauts au hasard
                        page = rng.randint(1, npages)
                        s.radio.shm[14] = page + npages * 16 + rng.randrange(64) * 256 + rng.randrange(64) * 16384
                    else:
                        # etat incoherent : valeurs quelconques dans la variable partagee
                        s.radio.shm[14] = rng.choice([0, -1, -2 ** 31, 2 ** 31 - 1, rng.randrange(2 ** 31), 15 + 15 * 16 + 63 * 256 + 63 * 16384, 3 * 1048576, 16 * 1048576])
                    msgs = refresh(W, m, w, zw, zh, hl)
                    if msgs:
                        check(known(msgs), 'zone %dx%d : message inattendu %r' % (zw, zh, msgs))
                    n += 1
                    if (zw, zh) not in (ZONE[0], LCD[0]):
                        # seules la zone 1 x 1 et l'ecran entier sont acceptees : sinon un message, et rien d'autre
                        # rien d'autre qu'un message (ou rien du tout : moteur pas encore pret, etat incoherent)
                        check(bool(msgs) or all(d[0] == 'fill' and d[1:5] == (0, 0, zw, zh) for d in W.draw),
                              'zone %dx%d : seul un message est attendu : %r' % (zw, zh, W.draw[:3]))
                        small += 1
                    elif not msgs:
                        full += 1
                s.step(1)                                          # le moteur republie son etat
    check(full > 0, 'le tableau a ete dessine dans la zone 1 x 1 et en plein ecran')
    print('   %d affichages (zones de 1x1 a 800x480, etats valides et incoherents) : %d refuses (zone autre que 1 x 1), %d tableaux dessines' % (n, small, full))


def test_topbar_widget(seed=3):
    rng = random.Random(seed)
    s = Sim(sd_with(REF.decode('utf-8')))
    s.boot()
    s.step(2)
    W = s.wid_state
    top = W.load('/WIDGETS/SwPgNum/main.lua')
    worst_c = 0
    for zw, zh in ((70, 39), (1, 1), (10, 5), (200, 60), ZONE[0]):
        tw = top.create(W.lua.table(x=0, y=0, w=zw, h=zh), W.lua.table())
        for k in range(60):
            s.radio.t += rng.randint(1, 80)
            if k % 3:
                s.step(1)
            if k % 5 == 0:
                s.radio.shm[14] = rng.choice([0, -1, -2 ** 31, 2 ** 31 - 1, rng.randrange(2 ** 31)])
                s.radio.shm[15] = rng.choice([0, -5, rng.randrange(40000)])
            W.draw.clear()
            _, c = W.count(top.refresh, tw, None, None)
            worst_c = max(worst_c, c)
            check(len(W.draw) <= 1 and all(d[0] == 'text' for d in W.draw), 'barre de titre : %r' % W.draw)
    # regime etabli : aucun calcul, un seul appel de dessin
    s2 = Sim(sd_with(REF.decode('utf-8')))
    s2.boot(); s2.step(2)
    W = s2.wid_state
    top = W.load('/WIDGETS/SwPgNum/main.lua')
    tw = top.create(W.lua.table(x=0, y=0, w=70, h=39), W.lua.table())
    top.refresh(tw, None, None)
    s2.step(1)
    W.draw.clear()
    _, c = W.count(top.refresh, tw, None, None)
    check([d[3] for d in W.draw] == ['1/2'] and c < 80, 'barre de titre en regime etabli : %r, %d instructions' % (W.draw, c))
    print('   barre de titre : %d instructions en regime etabli, %d au pire' % (c, worst_c))


def max_cfg():
    """Le fichier le plus couteux possible : 15 pages de 6 boutons seuls aux textes larges, 72 valeurs d'etat."""
    lines = ['[GENERAL]', 'PAGE_PREV = Ail-', 'PAGE_NEXT = Ail+', 'HIGHLIGHT = FRAME']
    ls = 1
    for p in range(15):
        lines.append('[PAGE]')
        for b in range(1, 7):
            out = ('L%02d' % ls) if ls <= 64 else '-'
            ls += 1
            lines.append('SW%d = s%02d%d, WWWWWW%X%d, %s, RED, GREEN, TEXT_OFF=MMMMMM%X%d, SOUND_OFF=o, BLINK=ACTIVE 0.1/0.1, DEFAULT   # commentaire'
                         % (b, p, b, p, b, out, p, b))
    lines.append('[STATUS]')
    for e in range(1, 7):
        lines.append('S%d = CH%d' % (e, e))
        for v in range(12):
            lines.append('S%d = %d, n, WWWWWW%X%d, FILL, %s, BLINK=0.1/0.1' % (e, v * 20 - 110, v, e, ('RED', 'YELLOW', 'WHITE')[v % 3]))
    return '\n'.join(lines) + '\n'


def test_worst_case_cost():
    """Pires cas de cout d'un appel de widget (limite du firmware : 20 000 instructions)."""
    cfg = max_cfg()
    s = Sim(sd_with(cfg))
    s.boot()
    check(s.state()['status'] == 0, 'config maximale : %r' % s.radio.files_written)
    s.step(4)
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, cload, ncalls = load_widget(W, m, *ZONE[0])
    check(w.err is None, 'config maximale, widget : %r' % w.err)
    first = 0
    steady = 0
    for page in range(1, 16):
        for mask in (0, 63, 21):
            s.radio.shm[14] = page + 15 * 16 + mask * 256 + 63 * 16384
            s.step(0)
            s.radio.shm[15] += 1
            W.draw.clear()
            _, c = W.count(m.refresh, w, None, None)
            first = max(first, c)
            for d in W.draw:
                check(in_zone(d, *ZONE[0]), 'config maximale : primitive invalide %r' % (d,))
            for t in range(4):
                s.radio.t += 7
                s.radio.shm[15] += 1
                W.draw.clear()
                _, c = W.count(m.refresh, w, None, None)
                steady = max(steady, c)
    print('   widget, pire cas : chargement %d instructions par appel (%d appels), 1er affichage d\'une page %d, ensuite %d (limite %d)'
          % (cload, ncalls, first, steady, LIMIT))
    check(cload < MARGIN and first < MARGIN and steady < MARGIN, 'pire cas trop couteux')
    # fichiers denses construits pour couter cher a lire : le cout d'un appel reste borne
    dense = []
    out16 = ' '.join('L%02d' % (i + 1) for i in range(16))
    for body in ('SW1 = a, b, ' + out16 + ', RED, GREEN, DEFAULT, MUTE, SOUND_OFF=x, BLINK=ACTIVE 0.5/0.5, TEXT_OFF=y',
                 'SW1 = a, b, ' + ' '.join('GV%d=%d/0' % (i % 15 + 1, i) for i in range(16)) + ', RED, GREEN, DEFAULT, MUTE, MUTE, MUTE, MUTE',
                 'SW1 = a,,,,,,,,,,,',
                 'MUTE = ',
                 'ANNOUNCE_DELAY = 0,5',
                 '    ' * 50 + '# commentaire en bout de ligne vide',
                 'x' * 249):
        for head in ('[PAGE]\n', '[GENERAL]\n'):
            text = (head + (body + '\n') * 120).encode()
            s = Sim(sd_bytes(text))
            s.boot()
            W = s.wid_state
            m = W.load('/WIDGETS/SwPage/main.lua')
            w, c, n = load_widget(W, m, *ZONE[0])
            dense.append(c)
            check(c < MARGIN, 'fichier dense (%s...) : %d instructions dans un appel' % (body[:24], c))
    # sorties : 15 variables globales partagees par un groupe de 6 + 64 inters logiques
    lines = ['[GENERAL]', 'PAGE_PREV = Ail-', 'PAGE_NEXT = Ail+', '[PAGE]', 'GROUP = SW1 SW2 SW3 SW4 SW5 SW6 : RADIO']
    for b in range(1, 7):
        lines.append('SW%d = b%d, b%d, %s' % (b, b, b, ' '.join('GV%d=%d' % (g + 1, b * 10 + g) for g in range(15))))
    ls = 1
    for p in range(11):
        lines.append('[PAGE]')
        for b in range(1, 7):
            if ls <= 64:
                lines.append('SW%d = c%d%d, , L%02d' % (b, p, b, ls))
                ls += 1
    s = Sim(sd_with('\n'.join(lines) + '\n'))
    s.boot()
    check(s.state()['status'] == 0, 'config aux sorties maximales : %r' % s.radio.files_written)
    W = s.wid_state
    m = W.load('/WIDGETS/SwPage/main.lua')
    w, c, n = load_widget(W, m, *ZONE[0])
    check(w.err is None and c < MARGIN, 'config aux sorties maximales : %r, %d instructions' % (w.err, c))
    print('   fichiers denses : %d instructions au pire dans un appel ; 154 sorties : %d' % (max(dense), c))


def engine_internals(s):
    """Etat interne du moteur vu par ses sorties publiees."""
    return s.state()


def test_stuck_outputs():
    """Sorties qui n'obeissent pas : le moteur signale le defaut et cesse d'ecrire (aucun emballement)."""
    s = Sim(sd_with(REF.decode('utf-8')))
    s.radio.ls_sticky = [False] * 64          # aucun inter logique n'est un bistable
    s.boot()
    s.step(40)
    w0 = s.radio.gv_writes
    s.press(5, settle=60)                     # FM-2 : L11 n'obeira jamais
    st = s.state()
    check(st['status'] == 0, 'moteur toujours en marche')
    check(st['fault'] != 0, 'defaut signale au widget : %r' % st)
    q = s.radio.buf_full_count
    b0 = len(s.radio.buf)
    s.step(400)                               # 20 s
    check(s.radio.buf_full_count == q, 'le tampon des bistables n\'est jamais sature')
    # tampon de 8 messages bloque (le firmware ne le lit plus) : la file d'attente du moteur reste bornee
    s2 = Sim(sd_with(REF.decode('utf-8')))
    s2.boot()
    s2.step(10)
    s2.radio.tick100 = lambda: None           # le firmware ne lit plus le tampon
    for k in range(300):
        s2.radio.push(4 + k % 3)
        s2.step(1)
    check(s2.state()['status'] == 0, 'tampon bloque : moteur toujours en marche')
    check(len(s2.radio.buf) <= 8, 'tampon : %d messages' % len(s2.radio.buf))
    mem = s2.eng_state.lua.eval('collectgarbage("count")')
    for k in range(3000):
        s2.radio.push(4 + k % 3)
        s2.step(1)
    s2.eng_state.lua.execute('collectgarbage()')
    mem2 = s2.eng_state.lua.eval('collectgarbage("count")')
    check(mem2 < mem + 8, 'tampon bloque : la memoire du moteur grossit (%.1f -> %.1f Ko)' % (mem, mem2))
    # variable globale ecrasee en permanence par autre chose : pas plus de quelques re-ecritures
    s3 = Sim(sd_with(REF.decode('utf-8')))
    s3.boot()
    s3.step(40)
    w0 = s3.radio.gv_writes
    for k in range(600):
        s3.radio.gv[0] = 7                    # GV1 imposee ailleurs
        s3.step(1)
    check(s3.radio.gv_writes - w0 <= 8, 'VG ecrasee : %d re-ecritures en 30 s' % (s3.radio.gv_writes - w0))
    check(s3.state()['fault'] != 0 and s3.state()['status'] == 0, 'VG ecrasee : defaut signale, moteur en marche')
    # son introuvable ou fonction d'annonce en erreur : sans effet
    s4 = Sim(sd_with(REF.decode('utf-8')))
    s4.boot()

    def boom(*a):
        raise RuntimeError('playFile en erreur')
    s4.eng_state.lua.globals().playFile = boom
    s4.eng_state.lua.globals().playNumber = boom
    s4.press(2, settle=30)
    s4.nav('Ail+', settle=30)
    check(s4.state()['status'] == 0 and s4.state()['page'] == 2, 'annonce en erreur : moteur intact')
    # inter indisponible (getSwitchValue renvoie nil) : ignore
    s5 = Sim(sd_with(REF.decode('utf-8')))
    s5.boot()
    s5.step(4)
    g = s5.eng_state.lua.globals()
    orig = g.getSwitchValue
    g.getSwitchValue = lambda i: None
    s5.step(50)
    check(s5.state()['status'] == 0, 'inters indisponibles : moteur intact')
    g.getSwitchValue = orig
    s5.step(5)
    check(s5.state()['status'] == 0 and s5.radio.sounds == [], 'retour des inters : aucun appui fantome')


def test_long_run(cycles=60000, seed=11):
    """Fonctionnement prolonge avec appuis, pages, coupures et remises a zero au hasard : invariants et memoire."""
    rng = random.Random(seed)
    s = Sim(sd_with(REF.decode('utf-8')))
    s.boot()
    s.step(10)
    W, m, w = widget(s)
    lua = s.eng_state.lua
    lua.execute('collectgarbage()')
    mem0 = lua.eval('collectgarbage("count")')
    wl = s.wid_state.lua
    wl.execute('collectgarbage()')
    wmem0 = wl.eval('collectgarbage("count")')
    peak = 0
    quiet = 0
    for c in range(cycles):
        a = rng.random()
        if a < 0.04:
            s.radio.push(rng.randint(1, 6)); quiet = 0
        elif a < 0.05:
            s.radio.push(rng.randint(1, 6)); s.radio.push(rng.randint(1, 6)); quiet = 0      # appuis simultanes
        elif a < 0.07:
            s.radio.set_sw('Ail+', not s.radio.get_sw('Ail+')); quiet = 0
        elif a < 0.09:
            s.radio.set_sw('Ail-', not s.radio.get_sw('Ail-')); quiet = 0
        elif a < 0.092:
            s.radio.ls = [False] * 64; s.radio.buf = []; quiet = 0                           # "Reinitialiser le vol"
        elif a < 0.094:
            s.radio.gv[rng.randrange(15)] = rng.randint(-100, 100); quiet = 0                # VG modifiee ailleurs
        elif a < 0.096:
            s.radio.t += rng.randint(100, 3000)                                              # saut de temps
        s.step(1)
        quiet += 1
        st = s.state()
        check(st['status'] == 0, 'cycle %d : statut %d %r' % (c, st['status'], s.radio.files_written))
        check(len(s.radio.buf) <= 8, 'cycle %d : tampon' % c)
        if quiet > 40:
            # au repos depuis 2 s : les sorties correspondent exactement a l'etat du moteur
            check(st['fault'] == 0, 'cycle %d : defaut persistant au repos' % c)
            fm = [s.radio.ls[9], s.radio.ls[10], s.radio.ls[11]]
            check(fm.count(True) == 1, 'cycle %d : groupe FM, %r actifs' % (c, fm))
            check((s.radio.gv[0], s.radio.gv[1]) in ((60, -40), (80, -20), (100, 0)), 'cycle %d : limiteur de gaz %r' % (c, s.radio.gv[:2]))
        if c % 500 == 0:
            s.radio.t += 3
            refresh(W, m, w, *ZONE[0], 'cycle %d' % c)
        if c % 5000 == 4999:
            peak = max(peak, lua.eval('collectgarbage("count")'))
    lua.execute('collectgarbage()')
    mem1 = lua.eval('collectgarbage("count")')
    wl.execute('collectgarbage()')
    wmem1 = wl.eval('collectgarbage("count")')
    check(mem1 < mem0 + 4, 'memoire du moteur : %.1f -> %.1f Ko' % (mem0, mem1))
    print('   %d cycles (%d min simulees) : memoire du moteur %.1f -> %.1f Ko, widget %.1f -> %.1f Ko' % (cycles, cycles * 0.05 / 60, mem0, mem1, wmem0, wmem1))
    # le widget seul : 20 000 affichages, etats au hasard, aucune croissance de memoire
    wl.execute('collectgarbage()')
    a0 = wl.eval('collectgarbage("count")')
    for k in range(20000):
        s.radio.t += 5
        s.radio.shm[15] += 1
        s.radio.shm[14] = rng.randint(1, 2) + 2 * 16 + rng.randrange(64) * 256 + (rng.randrange(64) if k % 50 == 0 else 0) * 16384
        m.refresh(w, None, None)
        if k % 100 == 0:
            W.draw.clear()
    wl.execute('collectgarbage()')
    a1 = wl.eval('collectgarbage("count")')
    check(a1 < a0 + 6, 'memoire du widget : %.1f -> %.1f Ko' % (a0, a1))
    print('   20000 affichages : memoire du widget %.1f -> %.1f Ko' % (a0, a1))


def test_no_garbage_per_cycle():
    """Aucune allocation memoire pendant un cycle du moteur sans appui, ni pendant un affichage en regime
    etabli (mesure avec les fonctions du firmware remplacees par des equivalents Lua purs)."""
    import alloc_probe
    for cfg, press in ((USER.decode('utf-8'), (2, 5)), (demo_cfg('FILL'), (1, 4)), (max_cfg(), (1, 2, 3))):
        e0, e1, e2 = alloc_probe.engine_alloc(cfg, 3000)
        w0, w1, w2 = alloc_probe.widget_alloc(cfg, 3000, press)
        # la seule allocation est celle de la pile d'appels, une fois (identique pour 1 ou 3000 passages)
        check(e2 <= e1 + 64, 'moteur : %d octets alloues en 3000 cycles au repos (1 cycle : %d)' % (e2, e1))
        check(w2 <= w1 + 64, 'widget : %d octets alloues en 3000 affichages (1 affichage : %d)' % (w2, w1))
        w0, w1, w2 = alloc_probe.widget_alloc(cfg, 3000, press, retained=True)
        check(w2 <= w1 + 64, 'widget, dessin retenu : %d octets alloues en 3000 affichages (300 affichages : %d)' % (w2, w1))
    print('   au repos : 0 octet alloue par cycle du moteur et par affichage du widget (3000 passages, 3 parametrages)')



def test_zone_that_changes():
    """Le meme widget passe de la zone 1 x 1 a l'ecran entier (toucher prolonge) et en revient : le dessin retenu reprend la
    nouvelle taille, rien n'est coupe."""
    for hl in ('FILL', 'FRAME'):
        s = Sim(sd_with(USER.decode('utf-8').replace('HIGHLIGHT = FRAME', 'HIGHLIGHT = ' + hl)))
        s.boot()
        s.step(4)
        W, m, w = widget(s, *ZONE[0])
        shown = 0
        for zw, zh in (ZONE[0], LCD[0], ZONE[0], LCD[0], (200, 100), ZONE[0]):
            w.zone.w, w.zone.h = zw, zh
            for _ in range(30):
                s.step(1)
                s.radio.t += 7
                refresh(W, m, w, zw, zh, hl)
            shown += any(d[0] == 'text' for d in W.draw)
        check(shown >= 5, 'tableau dessine dans les deux tailles : %d' % shown)


def test_classic_file():
    """Secours : un fichier vide nomme classic.txt dans le dossier du widget, et les deux widgets redessinent tout a chaque
    fois avec les fonctions lcd ; sans lui, le dessin est retenu."""
    from harness import LuaState
    from lvfake import Screen
    for there in (False, True):
        root = sd_with(USER.decode('utf-8'))
        if there:
            open(os.path.join(root, 'WIDGETS', 'SwPage', 'classic.txt'), 'w').close()
        s = Sim(root)
        s.boot()
        for name in ('SwPage', 'SwPgNum', 'SwAudio'):
            st = LuaState(s.radio, with_lcd=True, shadow=True)
            Screen(st).install()
            check(bool(st.load('/WIDGETS/%s/main.lua' % name).useLvgl) is not there, '%s, classic.txt %s' % (name, there))


if __name__ == '__main__':
    tests = [v for k, v in sorted(globals().items()) if k.startswith('test_')]
    only = sys.argv[1:]
    t0 = time.time()
    for t in tests:
        if only and t.__name__ not in only:
            continue
        t1 = time.time()
        t()
        print('OK   %s (%.0f s)' % (t.__name__, time.time() - t1))
    print('pire cout mesure : chargement %d, affichage %d instructions par appel (limite %d)' % (worst['load'], worst['refresh'], LIMIT))
    print('%d verifications reussies en %.0f s' % (T.passed, time.time() - t0))
