"""Pannes injectees dans l'API de la radio pendant que le moteur tourne : chaque fonction appelee par le moteur echoue
(erreur Lua) ou ne rend rien (nil), au hasard ou en permanence, radio armee et verrouillee ou non.
Ce qui doit rester vrai, toujours :
 - aucune erreur ne remonte au firmware (il arreterait le script) ;
 - sans appui, aucune sortie (inter logique, variable globale) ne change, pendant et apres la panne ;
 - verrouillee en vol, un appui n'a aucun effet, meme pendant la panne ;
 - la panne finie, le moteur reprend seul : statut 0, un appui agit de nouveau, desarmer deverrouille en moins de 1,2 s ;
 - panne permanente : desarmer rend quand meme l'ecran tactile (L60 coupe)."""
import os, random, sys
sys.path.insert(0, os.path.dirname(__file__))
from test_swpage import check
from radios import USER
import test_footer as F

boot, state, err, tap = F.boot, F.state, F.err, F.tap
L60 = 59
API = ['getTime', 'getValue', 'getSwitchValue', 'getLogicalSwitchValue', 'setStickySwitch', 'getShmVar', 'setShmVar',
       'setCFSLedColor', 'playFile', 'playNumber', 'model.getGlobalVariable', 'model.setGlobalVariable',
       'getSourceValue', 'getRSSI', 'getFieldInfo', 'playTone']      # 0.7.3 : telemetrie
TELE = '\n[TELEMETRY]\nFAIL_DELAY = 0.5\nCH5 = FM\nCH5 = 0, DISARMED\nCH5 = 100, ARMED\nCH6 = NEUF\nCH6 = 0, IS A\n'


class Faults:
    """Remplace les fonctions de l'API de l'etat Lua du moteur ; p = probabilite de panne a chaque appel."""
    def __init__(self, s, names, kind, rnd, p):
        self.s, self.kind, self.rnd, self.p, self.on, self.hits = s, kind, rnd, p, True, 0
        g = s.eng_state.lua.globals()
        for n in names:
            t, k = (g.model, n.split('.')[1]) if '.' in n else (g, n)
            old = t[k]
            check(old is not None, 'API absente du banc : ' + n)
            t[k] = self.wrap(old)

    def wrap(self, old):
        def f(*a):
            if self.on and self.rnd.random() < self.p:
                self.hits += 1
                if self.kind == 'erreur':
                    raise RuntimeError('panne injectee')
                return None
            return old(*a)
        return f


def outs(s):
    return list(s.radio.ls[:59]), list(s.radio.gv)


def arm(s, on):
    s.radio.ch[4] = 1024 if on else 0


def start(armed):
    s = boot(USER + TELE)
    s.radio.ch = [0] * 32
    s.radio.sensors, s.radio.tele, s.radio.rssi = ['FM'], {'FM': 'ANGL*'}, 90
    s.eng_state.lua.globals()   # (le tableau des voies est relu par getValue a chaque appel)
    s.step(4)
    for n in (1, 3, 5):
        tap(s, n, 12)
    s.step(40)
    check(state(s)['status'] == 0, err(s))
    arm(s, armed)
    s.step(6)
    return s


def test_faults():
    cas = 0
    for name in API + ['tout']:
        for kind in ('erreur', 'nil'):
            for p in (0.02, 0.3, 1.0):
                for armed in (True, False):
                    rnd = random.Random('%s %s %s %s' % (name, kind, p, armed))
                    s = start(armed)
                    before = outs(s)
                    fx = Faults(s, API if name == 'tout' else [name], kind, rnd, p)
                    what = '%s, %s, p=%s, %s' % (name, kind, p, 'arme' if armed else 'desarme')
                    for k in range(60):
                        if armed and k % 7 == 3:
                            s.radio.push(1 + k % 6)          # appui en vol : sans effet
                        s.step(1)
                        check(outs(s) == before, 'une sortie a change pendant la panne : ' + what)
                    fx.on = False
                    s.step(30)
                    check(outs(s) == before, 'une sortie a change apres la panne : ' + what)
                    check(state(s)['status'] == 0, 'le moteur ne reprend pas : ' + what + ' ' + err(s))
                    arm(s, False)
                    s.step(24)
                    check(s.radio.ls[L60] is False, 'desarme apres la panne : ecran tactile pas rendu : ' + what)
                    tap(s, 1, 20)
                    check(outs(s) != before, 'apres la panne, un appui n\'agit plus : ' + what)
                    cas += 1
    print('ok - %d pannes : aucune sortie changee sans appui, aucun appui pris en vol, reprise seule' % cas)


def test_permanent():
    """Panne qui ne finit jamais, commencee en vol : desarmer doit rendre l'ecran tactile."""
    n = 0
    for name in API:
        if name in ('getValue', 'setStickySwitch'):
            continue     # sans elles, ni la lecture de l'armement ni l'ecriture de L60 ne sont possibles
        for kind in ('erreur', 'nil'):
            s = start(True)
            check(s.radio.ls[L60] is True, 'arme : L60 actif')
            Faults(s, [name], kind, random.Random(1), 1.0)
            s.step(20)
            arm(s, False)
            s.step(30)
            check(s.radio.ls[L60] is False, 'panne permanente de %s (%s) : desarme, mais l\'ecran tactile reste coupe' % (name, kind))
            n += 1
    print('ok - %d pannes permanentes : desarmer rend toujours l\'ecran tactile' % n)


if __name__ == '__main__':
    test_faults()
    test_permanent()
    print('PANNES : OK')
