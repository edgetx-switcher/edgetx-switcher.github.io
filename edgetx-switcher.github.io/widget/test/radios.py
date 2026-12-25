"""Apercus et aides de test pour les differentes radios couleur (profils de harness.PROFILES)."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image, ImageDraw, ImageFont
from harness import Sim, ROBOTO, PROFILES, FONTS
from test_swpage import sd_with, load_widget
import lvrender

# parametrage fige des essais (le fichier livre, qui evolue avec l'utilisateur, est verifie a part)
USER = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fixtures', 'TinyWhoop_user090.txt'), encoding='utf-8').read()


def with_general(cfg, extra):
    """Ajoute des lignes en tete de la section [GENERAL]."""
    assert '[GENERAL]\n' in cfg
    return cfg.replace('[GENERAL]\n', '[GENERAL]\n' + extra + '\n', 1)


def background(w, h):
    """Fond d'ecran factice (degrade + formes) pour montrer la transparence du tableau."""
    img = Image.new('RGB', (w, h))
    px = img.load()
    for y in range(h):
        for x in range(w):
            t, u = y / (h - 1), x / (w - 1)
            px[x, y] = (int(20 + 60 * u * (1 - t)), int(60 + 90 * (1 - t) + 30 * u), int(110 + 110 * (1 - t)))
    d = ImageDraw.Draw(img)
    d.ellipse((int(w * 0.62), int(h * 0.38), int(w * 1.08), int(h * 1.06)), fill=(40, 110, 90))
    d.ellipse((int(-w * 0.17), int(h * 0.62), int(w * 0.42), int(h * 1.3)), fill=(30, 80, 120))
    d.polygon([(int(w * 0.25), h), (int(w * 0.54), int(h * 0.47)), (int(w * 0.83), h)], fill=(55, 95, 75))
    return img


class Scene:
    """Moteur + widgets sur une radio donnee."""

    def __init__(self, profile, cfg, ch=None, **radio_opts):
        self.prof = PROFILES[profile]
        s = Sim(sd_with(cfg), profile=profile, **radio_opts)
        s.radio.ch = [0] * 32
        for k, v in (ch or {}).items():
            s.radio.ch[k] = v
        s.boot()
        s.step(4)
        self.s = s
        self.W = s.wid_state
        self.main = self.top = self.w = None

    def status(self):
        return self.s.state()['status'], self.s.radio.files_written.get('/SCRIPTS/SWPAGE/error.log', '').strip()

    def widgets(self):
        W = self.W
        zw, zh = self.prof['zone']
        self.main = W.load('/WIDGETS/SwPage/main.lua')
        self.top = W.load('/WIDGETS/SwPgNum/main.lua')
        self.w, self.calls, self.worst = load_widget(W, self.main, zw, zh)
        tbh = self.prof['lcd'][1] - zh
        self.tw = self.top.create(W.lua.table(x=0, y=0, w=max(40, tbh * 70 // 45), h=tbh - 6), W.lua.table())
        return self

    def shot(self, phase=None):
        """Image de l'ecran entier."""
        s, W = self.s, self.W
        if self.main is None:
            self.widgets()
        lw, lh = self.prof['lcd']
        zw, zh = self.prof['zone']
        tbh = lh - zh
        if phase is not None:
            s.radio.t = (s.radio.t // 1000 + 1) * 1000 + phase
        s.radio.shm[15] += 1
        img = background(lw, lh)
        d = ImageDraw.Draw(img)
        d.rectangle((0, 0, lw - 1, tbh - 1), fill=(22, 32, 58))
        k = tbh / 45
        f = ImageFont.truetype(ROBOTO + 'Roboto-Bold.ttf', max(9, int(17 * k)))
        d.text((int(10 * k), tbh // 2), 'TinyWhoop', font=f, fill=(255, 255, 255), anchor='lm')
        W.draw.clear()
        self.main.refresh(self.w, None, None)
        W.draw.clear()
        r, self.cost = W.count(self.main.refresh, self.w, None, None)
        self.draw = list(W.draw)
        img = lvrender.paint(img, self.draw, W._ttf, 0, tbh, zw, zh)
        W.draw.clear()
        self.top.refresh(self.tw, None, None)
        tzw = max(40, tbh * 70 // 45)
        img = lvrender.paint(img, list(W.draw), W._ttf, lw - tzw - int(70 * k), 3, tzw, tbh - 6)
        W.draw.clear()
        return img


if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/radios'
    os.makedirs(out, exist_ok=True)
    SIXPOS = 'BUTTONS = 6POS1 6POS2 6POS3 6POS4 6POS5 6POS6'
    SWITCHES = 'BUTTONS = SA^ SA_ SB^ SB_ SC^ SC_'
    for prof, cfg in (('tx15', USER), ('tx16s', with_general(USER, SIXPOS)), ('t18h7', USER), ('el18', with_general(USER, SWITCHES)),
                      ('gx10', USER), ('tx16smk3', USER)):
        sc = Scene(prof, cfg, ch={4: 0, 5: 0, 10: -1024})
        st, err = sc.status()
        print('%-9s statut %d %s' % (prof, st, err))
        if st == 0:
            img = sc.shot(10)
            img.save(os.path.join(out, prof + '.png'))
            print('          widget charge en %d appels (max %d instructions), affichage %d instructions, police libelles : index %d' % (
                sc.calls, sc.worst, sc.cost, sc.w.L.lab))
