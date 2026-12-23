"""Enregistre ce que fait le vrai moteur (swpage.lua) avec la section [TELEMETRY], pour l'editeur : ses verdicts sur
des sections tirees au hasard (justes ou fausses) et le deroulement de suites d'evenements (signes et annonces, cycle
par cycle). L'editeur rejoue le tout avec son portage (config/src/tele.js, config/test/tele.js).
Usage : python3 record_tele.py   ->   ../../config/test/fixtures/tele_reference.json.gz"""
import gzip, hashlib, json, os, random, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import test_tele as T
from test_tele import chan, said, boot, err, USER

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'config', 'test', 'fixtures', 'tele_reference.json.gz')
rnd = random.Random(20261223)
TEXTS = ['ANGL', 'ANGL*', 'STAB', 'STAB*', 'HOR', 'HOR*', 'AIR', 'AIR*', 'ACRO', 'ACRO!', 'ANGL?', '!ERR', '!ERR*', '!FS!', 'WAIT', 'OK', 'RTH', '', 'angl', '*', 7, -3, 0, 12.5]
TESTS = ['ARMED', 'DISARMED', 'IS ANGL STAB', 'IS HOR', 'IS ACRO AIR', 'IS AIR', 'NOT ACRO', 'NOT RTH OK', '> 5', '< -2', '>-1.5', '-', '', 'is hor']


def section(chs):
    out, own = ['[TELEMETRY]'], []
    if rnd.random() < 0.8:
        out.append('FAIL_DELAY = ' + rnd.choice(('0.5', '1', '3', '7.5')))
    if rnd.random() < 0.3:
        out.append('FAIL_SOUND = ' + rnd.choice(('echec', 'absent', '-')))
    for c in chs:
        f = ['CH%d = %s' % (c, rnd.choice(('FM', 'FM', 'FM', 'VAL')))]
        if rnd.random() < 0.5:
            f.append(rnd.choice(('ech%d' % c, 'absent', '-')))
            if rnd.random() < 0.6:
                f.append(rnd.choice(('0.7', '2', '12', '-')))
        out.append(', '.join(f))
        for v in rnd.choice(((0, 100), (-100, 0, 100), (-100, 100))):
            x = rnd.choice(TESTS)
            out.append('CH%d = %d%s' % (c, v, ', ' + x if x or rnd.random() < 0.5 else ''))
    return '\n' + '\n'.join(out) + '\n'


def play(k):
    chs = rnd.sample(range(1, 9), rnd.randint(1, 4))
    sec = section(chs)
    s = T.tboot.__globals__['Sim'](T.sd_with(USER + sec), profile='tx15')
    for n in ['echec'] + ['ech%d' % c for c in chs]:
        p = os.path.join(s.radio.sd, 'SOUNDS/fr/%s.wav' % n)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'wb').write(b'RIFF')
    r = s.radio
    r.sensors, r.rssi, r.old, r.tele = ['FM', 'VAL'], rnd.choice((0, 90)), set(), {}
    s.boot()
    if err(s):
        raise SystemExit(sec + err(s))
    steps, m0, t0, rssi0 = [], 0, r.t, r.rssi
    for i in range(700):
        ev = {}
        x = rnd.random()
        if i == 0 or x < 0.012:
            c = rnd.choice(chs)
            ev['c'] = {str(q): rnd.choice((-100, 0, 100, 37, -61)) for q in (chs if i == 0 else [c])}
            for q, v in ev['c'].items():
                chan(s, int(q) - 1, v)
        elif x < 0.022:
            ev['r'] = r.rssi = rnd.choice((0, 90, 90))
        elif x < 0.05:
            n = rnd.choice(('FM', 'FM', 'VAL'))
            v = rnd.choice(TEXTS)
            r.tele[n] = v
            r.old.discard(n)
            ev['s'] = [n, v]
        elif x < 0.055 and r.tele:
            n = rnd.choice(sorted(r.tele))
            r.old.add(n)
            ev['o'] = n
        r.tones.clear() if hasattr(r, 'tones') else None
        said(s)
        s.step(1)
        snd = [os.path.basename(p)[:-4] for p in said(s) if re.search(r'(ech\w*|telfail|absent)\.wav$', p)]
        if len(r.tones) == 2:
            snd.append('bips')
        m = r.shm[T.TELE]
        if m != m0:
            ev['m'] = m0 = m
        if snd:
            ev['a'] = snd
        if ev:
            ev['i'] = i
            steps.append(ev)
    if T.state(s)['status']:
        raise SystemExit(sec + err(s))
    return {'sec': sec, 't0': t0, 'rssi0': rssi0, 'steps': steps, 'files': ['echec'] + ['ech%d' % c for c in chs]}


BAD = ['FAIL_DELAY = 0.4', 'FAIL_DELAY = 21', 'FAIL_DELAY = x', 'FAIL_SOUND =', 'FAIL_SOUND = %s' % ('x' * 40), 'DELAY = 3', 'CH0 = FM', 'CH33 = FM', 'CH5 = CAPTEUR', 'CH5 = FM, a, 0.2',
       'CH5 = FM, a, 2, 3', 'CH5 = FM\nCH5 = FM', 'CH5 = 0, ARMED', 'CH5 = FM\nCH5 = 160, ARMED', 'CH5 = FM\nCH5 = 0, ARM', 'CH5 = FM\nCH5 = 0, IS', 'CH5 = FM\nCH5 = 0, IS a b c d e f g h i',
       'CH5 = FM\nCH5 = 0, > x', 'CH5 = FM\nCH5 = 0, ARMED OK', 'CH5 = FM\nCH5 = 0, ARMED, 2', 'CH5 =', 'CH5 = FM, %s' % ('y' * 40), 'CH5 = FM\n[TELEMETRY]', 'texte sans signe',
       'CH5 = FM\n' + '\n'.join('CH5 = %d, ARMED' % k for k in range(13)), '\n'.join('CH%d = FM' % k for k in range(1, 14)), 'CH5 = FM,,\nCH5 = 0,\nCH5 = 100, -', 'CH5 = 1RSS\nCH5 = 0, < -80',
       'CH5 = FM\nCH5 = 1.5.2, ARMED', 'CH5 = FM\nCH5 = 0, is angl', 'CH5 = FM\nCH5 = 0, IS A A A A A A A A', 'ch5 = FM\nch5 = 0, armed', 'CH 5 = FM', 'CH5 = FM\nCH5 = 0, >5', 'CH5 = FM\nCH5 = 0, > 5 6']


def verdict(sec):
    s = boot(USER + sec)
    e = err(s)
    return e.split(' - ', 1)[-1].strip() if e else None


if __name__ == '__main__':
    lua = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sd', 'SCRIPTS', 'FUNCTIONS', 'swpage.lua'), encoding='utf-8').read()
    ref = {'engine': hashlib.sha256(lua.encode()).hexdigest(), 'user': USER, 'bad': [], 'runs': [play(k) for k in range(120)]}
    for b in BAD:
        sec = '\n[TELEMETRY]\n' + b + '\n'
        ref['bad'].append([sec, verdict(sec)])
    with open(OUT, 'wb') as fh:
        fh.write(gzip.compress(json.dumps(ref, ensure_ascii=False, separators=(',', ':')).encode('utf-8'), 9, mtime=0))
    ann = sum(len(e.get('a', [])) for r in ref['runs'] for e in r['steps'])
    print(len(ref['runs']), 'suites,', sum(len(r['steps']) for r in ref['runs']), 'evenements,', ann, 'annonces,', sum(1 for b in ref['bad'] if b[1]), 'refus sur', len(ref['bad']), os.path.getsize(OUT), 'octets')
