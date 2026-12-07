import atexit
"""Essais des langues : fichiers LANG/<code>/messages.txt complets, exemple de parametrage de chaque langue
charge sans erreur sur TX15, message d'erreur dans la langue choisie, fichier TinyWhoop.txt livre."""
import os, re, sys, shutil, tempfile, unicodedata
sys.path.insert(0, os.path.dirname(__file__))
from harness import Sim
import test_swpage as T
from test_swpage import sd_with, check, SD, SD_SRC
import test_footer as F

LANGDIR = os.path.join(SD, 'SCRIPTS', 'SWPAGE', 'LANG')
CODES = ['EN', 'FR', 'ES', 'DE', 'IT', 'PT', 'NL', 'PL', 'RU', 'JA', 'KO', 'ZH', 'AR', 'ID']
state, err, tap = F.state, F.err, F.tap


def norm(u):
    return ''.join(c for c in unicodedata.normalize('NFD', u) if unicodedata.category(c) != 'Mn')


def messages(code):
    d = {}
    with open(os.path.join(LANGDIR, code, 'messages.txt'), encoding='utf-8') as f:
        for line in f.read().split('\n'):
            m = re.match(r'^\s*([A-Z0-9_]+)\s*=\s?(.*)$', line.rstrip('\r'))
            if m:
                check(m.group(1) not in d, '%s : cle en double %s' % (code, m.group(1)))
                d[m.group(1)] = m.group(2)
    return d


def test_messages_files():
    check(sorted(os.listdir(LANGDIR)) == sorted(CODES), 'un dossier par langue : %r' % os.listdir(LANGDIR))
    en = messages('EN')
    check(len(en) >= 130, 'EN : %d cles' % len(en))
    for code in CODES:
        m = messages(code)
        check(set(m) == set(en), '%s : cles differentes de EN (%r)' % (code, set(m) ^ set(en)))
        for k, v in m.items():
            check(sorted(set(re.findall(r'%\d', v))) == sorted(set(re.findall(r'%\d', en[k]))),
                  '%s %s : parametres %%n differents' % (code, k))
        size = os.path.getsize(os.path.join(LANGDIR, code, 'messages.txt'))
        check(size < 32 * 1024, '%s : messages.txt trop gros' % code)
        check(os.path.exists(os.path.join(LANGDIR, code, 'MODEL_EXAMPLE.txt')), '%s : exemple present' % code)
    # le gros texte du verrou s'affiche dans la tres grande police : ASCII seulement
    for code in CODES:
        check(all(ord(c) < 128 for c in messages(code)['DEF_LOCK']), '%s : DEF_LOCK en ASCII' % code)


def test_examples_load():
    for code in CODES:
        txt = open(os.path.join(LANGDIR, code, 'MODEL_EXAMPLE.txt'), encoding='utf-8').read()
        check(re.search(r'(?m)^LANGUAGE\s*=\s*%s\s*$' % code, txt), '%s : LANGUAGE' % code)
        s = F.boot(txt)
        st = state(s)
        check(st['status'] == 0 and st['n'] == 2, '%s : exemple charge sans erreur %r %s' % (code, st, err(s)))
        # une erreur volontaire : le message est dans la langue de l'exemple
        bad = txt.replace('SHADOW       = YES', 'SHADOW       = YES\nFOO = 1', 1)
        s = F.boot(bad)
        want = messages(code)['UNKNOWN_PARAM'].replace('%1', 'FOO')
        check(state(s)['status'] != 0 and norm(want) in err(s),
              '%s : message traduit attendu %r, lu %r' % (code, norm(want), err(s)))


def test_language_default_en():
    txt = open(os.path.join(LANGDIR, 'FR', 'MODEL_EXAMPLE.txt'), encoding='utf-8').read()
    txt = re.sub(r'(?m)^LANGUAGE\s*=.*$', '', txt).replace('SHADOW       = YES', 'SHADOW       = YES\nFOO = 1', 1)
    d = tempfile.mkdtemp()
    atexit.register(shutil.rmtree, d, True)
    shutil.copytree(SD, d, dirs_exist_ok=True)
    os.remove(os.path.join(d, 'SCRIPTS', 'SWPAGE', 'TinyWhoop.txt'))
    with open(os.path.join(d, 'SCRIPTS', 'SWPAGE', 'TinyWhoop.txt'), 'w', encoding='utf-8') as f:
        f.write(txt)
    s = Sim(d, profile='tx15')
    s.boot()
    s.step(4)
    check('unknown parameter: FOO' in err(s), 'sans LANGUAGE : anglais (%r)' % err(s))
    s = F.boot(txt.replace('FOO = 1', 'LANGUAGE = XX'))
    check('LANGUAGE = EN, FR' in err(s), 'langue inconnue refusee (%r)' % err(s))


def test_sound_dir_follows_language():
    for code, d in (('JA', '/SOUNDS/jp/'), ('DE', '/SOUNDS/de/'), ('AR', '/SOUNDS/en/')):
        txt = open(os.path.join(LANGDIR, code, 'MODEL_EXAMPLE.txt'), encoding='utf-8').read()
        txt = re.sub(r'(?m)^SOUND_DIR.*$', '', txt)
        s = F.boot(txt)
        s.radio.sounds.clear()
        tap(s, 2, 30)
        snd = [p for p in s.radio.sounds if not p.startswith('#')]
        check(snd and all(p.startswith(d) for p in snd),
              '%s : annonces dans %s (%r)' % (code, d, s.radio.sounds))


def test_delivered_file():
    """Le TinyWhoop.txt livre (fichier de l'utilisateur), tel quel sur la carte SD."""
    s = Sim(SD_SRC, profile='tx15')
    s.boot()
    s.step(4)
    st = state(s)
    check(st['status'] == 0 and st['n'] == 5, 'fichier livre : %r %s' % (st, err(s)))
    s.radio.ch = [0] * 32
    s.radio.ch[4] = 1024
    s.step(2)
    check((s.radio.shm[14] >> 23) % 2 == 1 and s.radio.ls[59] is True, 'fichier livre : verrou en vol')
    s.radio.ch[4] = 0
    s.step(2)
    check((s.radio.shm[14] >> 23) % 2 == 0, 'fichier livre : desarme, deverrouille')
    for name in (F.SF, 'Thr-', 'Thr+', 'Ele-', 'Ele+'):
        s.radio.set_sw(name, True)
        s.step(2)
        check(state(s)['ftr'] == 1, 'fichier livre : %s affiche le menu Footer' % name)
        s.radio.set_sw(name, False)
        s.step(2)
        check(state(s)['ftr'] == 0, 'fichier livre : %s relache' % name)


if __name__ == '__main__':
    for name, fn in list(globals().items()):
        if name.startswith('test_'):
            fn()
            print('ok', name)
    print(T.passed, 'verifications')
