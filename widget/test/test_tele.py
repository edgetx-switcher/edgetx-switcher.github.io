"""Essais de la confirmation par la telemetrie (section [TELEMETRY], 0.7.3) : tests des capteurs, delais, coche et
croix (variable partagee 11), annonce d'echec (par defaut, propre, ou bips sans fichier), liaison absente ou perdue,
demarrage du drone, erreurs du fichier, dessin du signe, cout, et suites d'evenements au hasard."""
import os, random, sys
sys.path.insert(0, os.path.dirname(__file__))
from harness import PROFILES, Sim
from test_swpage import check, sd_with
from radios import USER
import test_footer as F

boot, state, err = F.boot, F.state, F.err
TELE = 10                                           # index de la variable partagee 11
CH5, CH6 = 4, 5
SEC = '''
[TELEMETRY]
FAIL_DELAY = 3
CH5 = FM
CH5 = 0, DISARMED
CH5 = 100, ARMED
CH6 = FM, echmode, 1.5
CH6 = -100, IS ANGL STAB
CH6 = 0, IS HOR
CH6 = 100, IS ACRO AIR
'''
NMARK = sum(1 for l in USER.split('\n') if l.replace(' ', '').startswith(tuple('S%d=CH%d' % (k, c) for k in range(1, 13) for c in (5, 6))) and '=CH' in l.replace(' ', ''))
DEF = '/SCRIPTS/SWPAGE/LANG/FR/telfail.wav'


def tboot(sec=SEC, files=(), rssi=0, fm=None, ch5=0, ch6=-100, **kw):
    """Radio allumee, drone eteint (rssi = 0) ; le modele a un capteur FM."""
    root = sd_with(USER + sec)
    for f in files:
        p = os.path.join(root, f.lstrip('/'))
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'wb').write(b'RIFF')
    s = Sim(root, profile='tx15', **kw)
    s.radio.sensors, s.radio.rssi, s.radio.old = ['1RSS', 'FM'], rssi, set()
    s.radio.tele = {} if fm is None else {'FM': fm}
    chan(s, CH5, ch5)
    chan(s, CH6, ch6)
    s.boot()
    s.step(4)
    return s


def chan(s, c, pct):
    if not hasattr(s.radio, 'ch'):
        s.radio.ch = [0] * 32
    s.radio.ch[c] = int(round(pct * 10.24))


def marks(s):
    v = s.radio.shm[TELE]
    return v % 4, (v >> 2) % 4


def said(s):
    x = list(s.radio.sounds)
    s.radio.sounds.clear()
    return x


def link(s, fm):
    s.radio.rssi = 90
    if fm is not None:
        s.radio.tele['FM'] = fm


def test_no_drone():
    s = tboot()
    check(state(s)['status'] == 0, err(s))
    for v in (100, 0, 100, 0):
        chan(s, CH5, v)
        chan(s, CH6, v)
        s.step(200)
        check(marks(s) == (0, 0) and said(s) == [], 'drone eteint : ni signe ni annonce, meme apres 10 s')


def test_confirmed():
    s = tboot()
    link(s, 'ANGL*')
    s.step(4)
    check(marks(s) == (1, 1) and said(s) == [], 'desarme et ANGLE confirmes : deux coches, aucun son : %r' % (marks(s),))
    chan(s, CH5, 100)
    s.step(20)
    check(marks(s) == (0, 1) and said(s) == [], 'armement demande, pas encore confirme (1 s) : signe retire, rien de dit')
    s.radio.tele['FM'] = 'ANGL'
    s.step(3)
    check(marks(s) == (1, 1) and said(s) == [], 'arme confirme : coche, aucun son')
    s.step(400)
    check(marks(s) == (1, 1) and said(s) == [], '20 s de vol : rien ne change')
    for t, m, v in (('HOR', 0, 1), ('AIR', 100, 1), ('ACRO', 100, 1), ('STAB', -100, 1)):
        chan(s, CH6, m)
        s.radio.tele['FM'] = t
        s.step(4)
        check(marks(s) == (1, v), '%s confirme %d : %r' % (t, m, marks(s)))
    check(said(s) == [], 'aucun son')


def test_texts():
    # textes de Betaflight 4.3 a 2025, INAV : (texte, arme ?, mode)
    s = tboot()
    link(s, 'ACRO*')
    s.step(4)
    for t, arm, mode in (('STAB*', 0, -100), ('!ERR*', 0, None), ('WAIT*', 0, None), ('ANGL!', 0, -100), ('HOR?', 0, 0), ('AIR*', 0, 100), ('ANGL', 1, -100),
                         ('OK', 0, None), ('!ERR', 0, None), ('WAIT', 0, None), ('RTH', 1, None), ('TURT', 1, None), ('angl', 1, -100), ('!FS!', None, None), ('', None, None), ('!FS!*', 0, None)):
        for want in (0, 100):
            for md in (-100, 0, 100):
                chan(s, CH5, want)
                chan(s, CH6, md)
                s.radio.tele['FM'] = t
                s.step(75)                            # 3,75 s : au-dela des deux delais
                a = 0 if arm is None else 1 if arm == want // 100 else 2
                b = 0 if mode is None else 1 if mode == md else 2
                check(marks(s) == (a, b), '%r, arme %s, mode %d : %r au lieu de %r' % (t, want, md, marks(s), (a, b)))


def test_failure():
    s = tboot(files=['/SOUNDS/fr/echmode.wav'])
    link(s, 'ANGL*')
    s.step(4)
    chan(s, CH5, 100)
    s.step(59)
    check(marks(s) == (0, 1) and said(s) == [], 'delai commun de 3 s : rien a 2,95 s : %r' % (marks(s),))
    s.step(5)
    check(marks(s) == (2, 1) and said(s) == [DEF], 'au bout du delai : croix, annonce par defaut')
    s.step(400)
    check(marks(s) == (2, 1) and said(s) == [], 'annoncee une seule fois')
    s.radio.tele['FM'] = 'ANGL'
    s.step(3)
    check(marks(s) == (1, 1) and said(s) == [], 'confirme plus tard : coche, aucun son')
    # annonce et delai propres
    chan(s, CH6, 100)
    s.step(28)
    check(marks(s) == (1, 0) and said(s) == [], 'delai propre de 1,5 s : rien a 1,4 s')
    s.step(6)
    check(marks(s) == (1, 2) and said(s) == ['/SOUNDS/fr/echmode.wav'], 'annonce propre a la place de celle par defaut')
    # une nouvelle demande : le delai repart, l'echec est annonce de nouveau
    chan(s, CH6, -100)
    s.step(4)
    check(marks(s) == (1, 1), 'retour a ANGLE')
    chan(s, CH6, 0)
    s.step(40)
    check(marks(s) == (1, 2) and said(s) == ['/SOUNDS/fr/echmode.wav'], 'nouvelle demande non confirmee : annoncee')
    # le drone se desarme seul : croix et annonce apres le delai
    chan(s, CH6, -100)
    s.radio.tele['FM'] = 'ANGL*'
    s.step(40)
    check(marks(s) == (0, 1) and said(s) == [], 'desarme seul : signe retire pendant le delai')
    s.step(30)
    check(marks(s) == (2, 1) and said(s) == [DEF], 'puis croix et annonce')
    # l'annonce commune n'est pas repetee dans les 5 s, meme pour une autre voie ; ensuite, si
    s = tboot(SEC.replace('FAIL_DELAY = 3', 'FAIL_DELAY = 1').replace(', echmode, 1.5', ', -, 3'))
    link(s, 'ACRO*')
    chan(s, CH5, 100)
    s.step(90)
    check(marks(s) == (2, 2) and said(s) == [DEF], 'deux voies a 2 s d\'ecart : dite une fois')
    chan(s, CH5, 0)
    s.step(30)
    chan(s, CH5, 100)
    s.step(30)
    check(marks(s)[0] == 2 and said(s) == [DEF], 'nouvel echec plus de 5 s apres : dite de nouveau')


def test_again():
    """Un nouvel ordre pendant un echec : nouvelle attente (la croix s'efface), puis nouvelle annonce s'il echoue aussi."""
    s = tboot(rssi=90, fm='ANGL*')
    s.step(40)
    chan(s, CH5, 100)
    s.step(120)
    check(marks(s) == (2, 1) and said(s)[-1:] == [DEF], 'armement refuse')
    s.radio.tele['FM'] = 'ANGL'                      # le drone s'arme enfin, au moment ou le pilote desarme
    chan(s, CH5, 0)
    s.step(6)
    check(marks(s) == (0, 1) and said(s) == [], "nouvel ordre : on attend, sans signe : %r" % (marks(s),))
    s.step(80)
    check(marks(s) == (2, 1) and said(s) == [DEF], 'desarmement non confirme : annonce aussi')


def test_sounds():
    s = tboot(SEC.replace('FAIL_DELAY = 3', 'FAIL_DELAY = 1\nFAIL_SOUND = perdu'), files=['/SOUNDS/fr/perdu.wav'])
    link(s, 'ANGL*')
    chan(s, CH5, 100)
    s.step(40)
    check(said(s) == ['/SOUNDS/fr/perdu.wav'], 'annonce par defaut choisie dans le fichier')
    s = tboot(SEC.replace('FAIL_DELAY = 3', 'FAIL_DELAY = 1\nFAIL_SOUND = absent'))
    link(s, 'ACRO*')
    s.step(140)
    chan(s, CH5, 100)
    s.step(40)
    check(said(s) == [DEF, DEF], 'fichiers absents (commun et propre) : annonce livree avec le script')
    s = tboot(SEC.replace('FAIL_DELAY = 3', 'FAIL_DELAY = 1'))
    for l in ('FR', 'EN'):
        os.remove(os.path.join(s.radio.sd, 'SCRIPTS/SWPAGE/LANG/%s/telfail.wav' % l))
    s.boot()
    s.step(4)
    link(s, 'ANGL*')
    chan(s, CH5, 100)
    s.step(40)
    check(said(s) == [] and len(s.radio.tones) == 2, 'aucun fichier : deux bips, l\'echec s\'entend toujours')
    # deux echecs en meme temps, meme annonce : dite une fois
    s = tboot(SEC.replace('FAIL_DELAY = 3', 'FAIL_DELAY = 1').replace(', echmode, 1.5', ''))
    link(s, 'ACRO*')
    chan(s, CH5, 100)
    s.step(40)
    check(marks(s) == (2, 2) and said(s) == [DEF], 'deux echecs ensemble : une seule annonce par defaut')
    # son coupe (MUTE) : le signe seulement
    s = tboot(SEC.replace('FAIL_DELAY = 3', 'FAIL_DELAY = 1'))
    s.radio.set_sw('SC-', True)
    link(s, 'ANGL*')
    chan(s, CH5, 100)
    s.step(40)
    check(marks(s) == (2, 1) and said(s) == [], 'son coupe : croix sans annonce')


def test_link():
    # liaison perdue apres confirmation : les coches s'effacent, sans annonce (EdgeTX annonce la perte)
    s = tboot()
    link(s, 'ANGL')
    chan(s, CH5, 100)
    s.step(6)
    check(marks(s) == (1, 1), 'confirme')
    s.radio.rssi = 0
    s.step(4)
    check(marks(s) == (0, 0), 'liaison perdue : une coche ne reste jamais affichee')
    s.step(180)
    check(marks(s) == (0, 0) and said(s) == [], 'aucune annonce de SwPage pour la perte de liaison')
    # un changement demande pendant la coupure n'est pas confirme
    s.radio.rssi = 90
    s.step(4)
    check(marks(s) == (1, 1), 'liaison revenue')
    s.radio.rssi = 0
    s.step(10)
    chan(s, CH5, 0)
    s.step(70)
    check(marks(s) == (2, 0) and said(s) == [DEF], 'desarmement demande pendant la coupure : non confirme')
    # 10 s apres la coupure, le drone est tenu pour eteint
    s.step(200)
    check(marks(s) == (0, 0), 'drone eteint : plus de signe')
    chan(s, CH5, 100)
    s.step(200)
    check(marks(s) == (0, 0) and said(s) == [], 'drone eteint : les inters se manipulent sans annonce')
    # batterie debranchee juste apres le desarmement
    s = tboot()
    link(s, 'ANGL')
    chan(s, CH5, 100)
    s.step(6)
    chan(s, CH5, 0)
    s.radio.tele['FM'] = 'ANGL*'
    s.step(4)
    s.radio.rssi = 0
    s.step(300)
    check(said(s) == [], 'desarme puis debranche : aucune annonce')


def test_start():
    # le recepteur se connecte avant le controleur de vol : 10 s sans rien declarer
    s = tboot()
    link(s, None)
    s.step(190)
    check(marks(s) == (0, 0) and said(s) == [], 'capteur pas encore recu : 9,5 s de patience')
    s.radio.tele['FM'] = 'ANGL*'
    s.step(3)
    check(marks(s) == (1, 1) and said(s) == [], 'premier texte recu : coches')
    s = tboot()
    link(s, None)
    s.step(215)
    check(marks(s) == (2, 2) and said(s) == [DEF], 'telemetrie du drone jamais recue (desactivee) : signalee une fois')
    # capteur decouvert apres le demarrage du script
    s = tboot()
    s.radio.sensors = ['1RSS']
    s.boot()
    s.step(2)
    link(s, None)
    s.step(30)
    s.radio.sensors = ['1RSS', 'FM']
    s.radio.tele['FM'] = 'ANGL*'
    s.step(45)
    check(marks(s) == (1, 1), 'capteur decouvert ensuite : trouve sans redemarrer')
    # capteur perdu alors que la liaison tient (telemetrie coupee en vol)
    s = tboot()
    link(s, 'ANGL')
    chan(s, CH5, 100)
    s.step(6)
    s.radio.old = {'FM'}
    s.step(70)
    check(marks(s) == (2, 2) and said(s) == [DEF], 'capteur perdu, liaison presente : croix')


def test_numbers():
    s = tboot('''
[TELEMETRY]
CH12 = Curr, -, 1
CH12 = 0, < 2.5
CH12 = 100, > 2.5
CH8 = TURB
CH8 = 0, NOT TURT
CH8 = 100, IS TURT
CH7 = Curr
CH7 = 0, -
CH7 = 100
''')
    check(state(s)['status'] == 0, err(s))
    s.radio.tele = {'Curr': 1.2}
    s.radio.sensors = ['Curr', 'TURB']
    s.radio.rssi = 80
    s.step(45)
    m = lambda k: (s.radio.shm[TELE] >> (2 * k)) % 4
    check(m(0) == 1 and m(2) == 0, 'nombre : sous le seuil')
    chan(s, 11, 100)
    s.step(30)
    check(m(0) == 2, 'au-dessus demande, 1,2 mesure : non confirme')
    s.radio.tele['Curr'] = 2.6
    s.step(3)
    check(m(0) == 1, 'confirme')
    s.radio.tele['TURB'] = 'ACRO'
    s.step(45)
    check(m(1) == 1, 'NOT : le texte n\'est pas dans la liste')
    chan(s, 7, 100)
    s.step(70)
    check(m(1) == 2, 'IS seul, refuse par le NOT de l\'autre valeur')
    s.radio.tele['TURB'] = 'TURT'
    s.step(3)
    check(m(1) == 1 and m(2) == 0, 'confirme ; une valeur sans test n\'a pas de signe')


def test_errors():
    def e(sec):
        s = boot(USER + sec)
        return state(s)['status'], err(s)
    for sec, what in (('\n[TELEMETRY]\nCH5 = 0, ARMED\n', 'capteur'), ('\n[TELEMETRY]\nCH5 = CAPTEUR\n', 'capteur'), ('\n[TELEMETRY]\nCH40 = FM\n', 'CH40'), ('\n[TELEMETRY]\nCH5 = FM\nCH5 = Curr\n', 'CH5'),
                      ('\n[TELEMETRY]\nCH5 = FM\nCH5 = 0, ARMER\n', 'ARMER'), ('\n[TELEMETRY]\nCH5 = FM\nCH5 = 0, IS\n', 'IS'), ('\n[TELEMETRY]\nCH5 = FM\nCH5 = 0, > x\n', 'x'), ('\n[TELEMETRY]\nCH5 = FM\nCH5 = 0, ARMED, 3\n', 'ARMED'),
                      ('\n[TELEMETRY]\nCH5 = FM\nCH5 = 160, ARMED\n', '160'), ('\n[TELEMETRY]\nFAIL_DELAY = 0.2\n', '0.5'), ('\n[TELEMETRY]\nCH5 = FM, -, 21\n', '20'), ('\n[TELEMETRY]\nBIDON = 1\n', 'BIDON'),
                      ('\n[TELEMETRY]\n[TELEMETRY]\n', 'TELEMETRY'), ('\n[TELEMETRY]\nFAIL_SOUND = ' + 'x' * 40 + '\n', '42'), ('\n[TELEMETRY]\nCH5 = FM, ' + 'x' * 40 + '\n', '42'),
                      ('\n[TELEMETRY]\n' + ''.join('CH%d = FM\n' % k for k in range(1, 14)), '12')):
        st, m = e(sec)
        check(st == 1 and what in m, '%r refuse : %r' % (sec.strip()[-40:], m[-160:]))
    for sec in ('\n[TELEMETRY]\n', '\n[TELEMETRY]\nCH5 = FM\n', '\n[TELEMETRY]\nCH5 = fm, -, -\nCH5 = 0, disarmed\n', '\n[TELEMETRY]\n' + ''.join('CH%d = FM\n' % k for k in range(1, 13))):
        st, m = e(sec)
        check(st == 0, '%r accepte : %r' % (sec.strip()[:40], m))


def test_robust():
    # l'API qui echoue ne touche jamais les boutons
    s = tboot()
    link(s, 'ANGL*')
    g = s.eng_state.lua.globals()
    keep = g.getSourceValue
    g.getSourceValue = lambda i: 1 / 0
    s.step(10)
    F.tap(s, 2, 4)
    check(state(s)['status'] == 0 and state(s)['mask'] & 2, 'erreur dans la telemetrie : les boutons marchent, l\'affichage aussi')
    g.getSourceValue = keep
    s.step(4)
    check(marks(s) == (1, 1), 'elle reprend ensuite')
    for bad in (None, 'x', True):
        g.getRSSI = lambda: bad
        s.step(4)
        check(marks(s)[0] == 0 and state(s)['status'] == 0, 'getRSSI = %r' % (bad,))
    # radio sans ces fonctions : la section est lue, sans effet
    s = Sim(sd_with(USER + SEC), profile='tx15')
    s.eng_state.lua.execute('getSourceValue = nil')
    s.boot()
    s.step(10)
    check(state(s)['status'] == 0 and marks(s) == (0, 0), 'sans getSourceValue : aucun signe, aucun defaut')


def test_widget():
    cost0 = None
    for prof in ('tx15', 'tx16smk3', 't18h7', 'v12'):
        zw, zh = PROFILES[prof]['zone']
        s = F.boot(USER + SEC, profile=prof)
        s.radio.sensors, s.radio.tele, s.radio.rssi = ['FM'], {'FM': 'ANGL*'}, 90
        chan(s, CH6, -100)
        s.step(50)
        W, m, w, _ = F.widget(s, zw, zh)
        for _ in range(10):
            d, c = F.frame(W, m, w)
            if [x for x in d if x[0] == 'disc']:
                break
        discs = [x for x in d if x[0] == 'disc']
        check(marks(s) == (1, 1) and len(discs) == 2 * NMARK, '%s : %d signes, un disque borde chacun : %d' % (prof, NMARK, len(discs)))
        s.radio.shm[TELE] = 0
        d2, c2 = F.frame(W, m, w)
        check(not [x for x in d2 if x[0] == 'disc'], 'sans signe : rien de plus')
        chan(s, CH5, 100)
        s.step(75)
        _, c1 = F.frame(W, m, w)                      # premier dessin de la croix : forme construite une fois
        d3, c3 = F.frame(W, m, w)
        s.radio.shm[TELE] = 5
        d, c = F.frame(W, m, w)
        s.radio.shm[TELE] = 6
        check(marks(s) == (2, 1) and [x for x in d3 if x[0] == 'disc'], 'croix dessinee')
        s.radio.set_sw(F.SF, True)                    # menu Footer affiche : seules les alarmes du tableau, sans signe
        chan(s, CH5, 100)
        s.step(3)
        s.radio.shm[TELE] = 6
        lit = 0
        for k in range(20):
            s.radio.t += 5
            d4, _ = F.frame(W, m, w)
            lit += any(x[0] == 'text' and 'ARMED' in str(x) for x in d4)
            dd = [x for x in d4 if x[0] == 'disc']      # un signe : deux disques de meme centre, blanc puis noir
            check(not [1 for a, b in zip(dd, dd[1:]) if a[1:3] == b[1:3] and a[3] == b[3] + 1], 'pas de signe sur les alarmes du menu Footer')
        check(prof != 'tx15' or lit > 0, 'alarme vue par-dessus le menu')
        s.radio.set_sw(F.SF, False)
        for x in discs:
            check(0 <= x[1] - x[3] and x[1] + x[3] < zw and x[2] + x[3] < zh and x[3] >= 5, 'dans la zone : %r' % (x,))
        check(max(c, c3) < c2 + 900 and c1 < 12000, 'cout du dessin : %d contre %d' % (max(c, c3), c2))


def test_files():
    """La section commentee des exemples, une fois les # retires, est acceptee ; les annonces fournies sont lisibles par la radio."""
    import glob, re, wave
    sd = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sd', 'SCRIPTS', 'SWPAGE')
    ex = [os.path.join(sd, 'TinyWhoop.txt')] + sorted(glob.glob(os.path.join(sd, 'LANG', '*', 'MODEL_EXAMPLE.txt')))
    check(len(ex) == 15, '%d fichiers' % len(ex))
    for f in ex:
        t = open(f, encoding='utf-8').read()
        a, b = t.split('#[TELEMETRY]\n')
        blk = re.match(r'(#(FAIL_|CH).*\n)+', b).group(0)
        s = boot(a + '[TELEMETRY]\n' + re.sub(r'(?m)^#', '', blk) + b[len(blk):])
        s.radio.sensors, s.radio.tele, s.radio.rssi = ['FM'], {'FM': 'HOR'}, 90
        chan(s, CH5, 100)
        chan(s, CH6, 0)
        s.step(60)
        check(state(s)['status'] == 0 and marks(s) == (1, 1), '%s : %r %s' % (f, marks(s), err(s)))
    wavs = sorted(glob.glob(os.path.join(sd, 'LANG', '*', 'telfail.wav')))
    check([w.split(os.sep)[-2] for w in wavs] == ['DE', 'EN', 'ES', 'FR', 'NL'], repr(wavs))
    for f in wavs:
        w = wave.open(f)
        check((w.getnchannels(), w.getsampwidth(), w.getframerate()) == (1, 2, 16000) and 0.8 < w.getnframes() / 16000 < 2, f)


def test_cost():
    many = '\n[TELEMETRY]\n' + ''.join('CH%d = S%d\nCH%d = -100, IS A B\nCH%d = 0, NOT A\nCH%d = 100, > 5\n' % (k, k, k, k, k) for k in range(1, 13))
    base, full = [], []
    for sec, l in (('', base), (many, full)):
        s = boot(USER + sec)
        s.radio.sensors = ['S%d' % k for k in range(1, 13)]
        s.radio.tele = {'S%d' % k: 'B' for k in range(1, 13)}
        s.radio.rssi = 90
        for i in range(400):
            s.radio.t += 5
            if i % 40 == 0:
                for k in range(12):
                    chan(s, k, random.choice((-100, 0, 100)))
                    s.radio.tele['S%d' % (k + 1)] = random.choice(('A', 'B', 7, 2, 'ZZ'))
            _, c = s.eng_state.count(s.engine.run)
            l.append(c)
    print('   cout du moteur : %d au pire sans telemetrie, %d avec 12 voies suivies' % (max(base), max(full)))
    check(max(full) < 6000, '12 voies : %d instructions au pire' % max(full))


def test_random():
    rnd = random.Random(5)
    n = 0
    for k in range(60):
        s = tboot(SEC.replace('FAIL_DELAY = 3', 'FAIL_DELAY = %.1f' % rnd.choice((0.5, 1, 3, 6))), files=['/SOUNDS/fr/echmode.wav'])
        prev = (0, 0)
        for i in range(500):
            r = rnd.random()
            if r < 0.02:
                chan(s, CH5, rnd.choice((0, 100)))
            elif r < 0.04:
                chan(s, CH6, rnd.choice((-100, 0, 100)))
            elif r < 0.06:
                s.radio.rssi = rnd.choice((0, 90, 90))
            elif r < 0.12:
                s.radio.tele['FM'] = rnd.choice(('ANGL', 'ANGL*', 'HOR', 'HOR*', 'AIR', 'AIR*', 'ACRO!', '!ERR*', '!FS!', 'RTH', ''))
            s.step(1)
            m = marks(s)
            snd = said(s)
            for x in snd:
                n += 1
                check(2 in m or 2 in prev, 'une annonce va avec une croix : %r %r' % (snd, m))
            prev = m
            check(state(s)['status'] == 0, err(s))
        # au repos : l'etat final est celui que dit la telemetrie
        s.radio.rssi, s.radio.tele['FM'] = 90, 'ANGL'
        s.step(260)
        want = (1 if s.radio.ch[CH5] > 512 else 2, 1 if s.radio.ch[CH6] < -512 else 2)
        check(marks(s) == want, 'etat final : %r au lieu de %r' % (marks(s), want))
    check(n > 60, 'annonces entendues : %d' % n)


if __name__ == '__main__':
    names = sys.argv[1:] or [k for k in list(globals()) if k.startswith('test_') and callable(globals()[k])]
    for k in names:
        globals()[k]()
        print('ok', k)
    print('telemetrie OK')
