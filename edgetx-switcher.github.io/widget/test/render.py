"""Apercu du rendu des widgets : execute le vrai code Lua des widgets sur un ecran simule 480x320.
Les formes (rectangles, arrondis) sont tracees par le vrai moteur de dessin du firmware (LVGL
d'EdgeTX 2.12.5 compile pour le PC) ; les textes par PIL, avec les polices Roboto et les metriques
du firmware. Ce n'est pas une capture de la radio."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image, ImageDraw, ImageFont
from harness import Sim, ROBOTO
from test_swpage import sd_with, load_widget, SD, SD_SRC
import lvrender

TOPBAR = 45
ZONE_H = 275          # ecran "1 x 1" avec barre de titre : le widget occupe tout l'ecran


def background():
    """Fond d'ecran factice (degrade + formes) pour montrer la transparence du tableau."""
    img = Image.new('RGB', (480, 320))
    px = img.load()
    for y in range(320):
        for x in range(480):
            t = y / 319
            u = x / 479
            px[x, y] = (int(20 + 60 * u * (1 - t)), int(60 + 90 * (1 - t) + 30 * u), int(110 + 110 * (1 - t)))
    d = ImageDraw.Draw(img)
    d.ellipse((300, 120, 520, 340), fill=(40, 110, 90))
    d.ellipse((-80, 200, 200, 420), fill=(30, 80, 120))
    d.polygon([(120, 320), (260, 150), (400, 320)], fill=(55, 95, 75))
    return img


def screen(cfg_text, actions, title, ch=None):
    s = Sim(sd_with(cfg_text))
    s.radio.ch = [0] * 32
    for k, v in (ch or {}).items():
        s.radio.ch[k] = v
    s.boot()
    s.step(4)
    for a in actions:
        if isinstance(a, int):
            s.press(a)
        else:
            s.nav(a)
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    top = W.load('/WIDGETS/SwPgNum/main.lua')
    w, _, _ = load_widget(W, main, 480, ZONE_H)
    assert w.err is None, w.err
    img = background()
    d = ImageDraw.Draw(img)
    # barre de titre factice
    d.rectangle((0, 0, 479, TOPBAR - 1), fill=(24, 34, 60))
    f = ImageFont.truetype(ROBOTO + 'Roboto-Regular.ttf', 16)
    fs = ImageFont.truetype(ROBOTO + 'Roboto-Regular.ttf', 13)
    d.text((8, 22), 'TinyWhoop', font=f, fill=(255, 255, 255), anchor='lm')
    d.text((472, 14), '14 nov', font=fs, fill=(255, 255, 255), anchor='rm')
    d.text((472, 31), '18:42', font=fs, fill=(255, 255, 255), anchor='rm')
    main.refresh(w, None, None)
    W.draw.clear()
    main.refresh(w, None, None)
    img = lvrender.paint(img, list(W.draw), W._ttf, 0, TOPBAR, 480, ZONE_H)
    tw = top.create(W.lua.table(x=0, y=0, w=70, h=39), W.lua.table())
    W.draw.clear()
    top.refresh(tw, None, None)
    img = lvrender.paint(img, list(W.draw), W._ttf, 350, 3, 70, 39)
    d = ImageDraw.Draw(img)
    # etiquette de l'apercu
    d.text((8, 196), title, font=fs, fill=(255, 255, 255), anchor='ls')
    return img


if __name__ == '__main__':
    base = open(os.path.join(SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()   # fichier livre (utilisateur)
    out = sys.argv[1] if len(sys.argv) > 1 else '.'
    head = base[:base.index('\n[PAGE]\n') + 1]
    etats = '\n' + base[base.index('\n[STATUS]\n'):base.index('#  Facultatif')].rsplit('# ====', 1)[0]
    demo = head + """[PAGE]
GROUP = SW1 SW2 SW3 : RADIO
GROUP = SW4 SW5 SW6 : RADIO
SW1 = pcent_1, PCENT_1, -, RED,  GREEN
SW2 = pcent_2, PCENT_2, -, ORANGE, GREEN
SW3 = pcent_3, PCENT_3, -, GREEN,   RM_BLUE
SW4 = fm-1,    modev_1, -, RED,  GREEN, BLINK=ACTIVE 0.7/0.3
SW5 = fm-2,    modev_2, -, AMBER,  GREEN
SW6 = fm-3,    modev_3, -, GREEN,   RED
""" + etats
    err = head + """[PAGE]
GROUP = SW1 SW2 : RADIO
GROUP = SW3 SW4 : RADIO
SW1 = aa
SW2 = bb
SW3 = cc
SW4 = dd
SW5 = seul_on, seul_on, -, CYAN
SW6 = seul_off
""" + etats
    shots = [
        ('page1', base, [6], 'Page 1'),
        ('page2', base, ['Ail+', 3, 5], 'Page 2 (retraits corriges)'),
        ('g4', demo, [1, 4], 'Couleurs OFF - MODEV_1 actif, clignotement en phase eteinte'),
        ('err', err.replace('INDICATOR_STYLE = FILL', 'INDICATOR_STYLE = FRAME'), [5], '2 groupes sur la ligne 1 : E'),
    ]
    CH = {'page1': {5: -1024, 10: 1024}, 'page2': {4: 1024, 5: 0, 10: -1024, 7: 1024}, 'g4': {4: 1024, 5: 1024, 6: 1024, 11: 1024, 10: 1024}, 'err': {5: -1024, 10: 1024}}
    imgs = []
    for name, cfg, actions, title in shots:
        im = screen(cfg, actions, title, CH[name])
        im.save(os.path.join(out, 'apercu_%s.png' % name))
        imgs.append(im)
    sheet = Image.new('RGB', (480 * 2 + 30, 320 * 2 + 30), (30, 30, 30))
    for i, im in enumerate(imgs):
        sheet.paste(im, (10 + (i % 2) * 490, 10 + (i // 2) * 330))
    sheet.save(os.path.join(out, 'apercu_swpage.png'))
    print('ok')
