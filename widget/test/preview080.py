"""Apercus des options de mise en page de la version 0.8.0 (titre, temoins, colonnes, tableau d'etat)."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image, ImageDraw, ImageFont
from radios import Scene, USER
from harness import ROBOTO

def page_cfg(general='', pages='', status=None):
    head = USER[:USER.index('\n[PAGE]\n') + 1]
    st = USER[USER.index('\n[STATUS]\n'):] if status is None else status
    return head.replace('[GENERAL]\n', '[GENERAL]\n' + general + '\n', 1) + pages + st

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
PS = """[PAGE]
NAME = %s
%s
SW1 = a, ARM, -, RED, -
SW2 = b, BEEP, -, YELLOW, -
SW3 = c, LEDS, -, GREEN, -
SW4 = d, VTX, -, BLUE, -
SW5 = e, REC, -, RED, -
SW6 = f, OSD, -, WHITE, -
"""

CASES = [
    ('tx15', 'titre', page_cfg('', P6 % ('Limiteur de gaz et modes de vol', 'TITLE = YES'))),
    ('tx15', 'sans_temoin', page_cfg('', P6 % ('Limiteur', 'GROUP_INDICATOR = OFF\nTITLE = YES'))),
    ('tx15', 'boutons_seuls', page_cfg('', PS % ('Six boutons seuls, sans aucun groupe sur la page', 'TITLE = YES'))),
    ('tx15', 'six_colonnes', page_cfg('', P6 % ('Une seule ligne de six boutons', 'MAX_COLUMNS = 6\nTITLE = YES'))),
    ('tx15', 'quatre_colonnes', page_cfg('', P6 % ('Quatre colonnes', 'MAX_COLUMNS = 4\nTITLE = YES'))),
    ('tx15', 'etat_12', page_cfg('', P6 % ('Douze cases d etat', 'TITLE = YES'), """[STATUS]
CELLS = 12
MAX_COLUMNS = 4
""" + ''.join('S%d = CH%d\nS%d = 0, x, ETAT_%d, NONE\n' % (i, i, i, i) for i in range(1, 13)))),
    ('tx15', 'etat_2', page_cfg('', P6 % ('Deux cases', 'TITLE = YES'), """[STATUS]
CELLS = 2
MAX_COLUMNS = 2
S1 = CH12
S1 = 0, p, 100MW, NONE
S2 = CH5
S2 = 0, q, 25MW, FRAME, GREEN
""")),
    ('t18h7', 'titre_272', page_cfg('', P6 % ('Titre sur un ecran 480 x 272', 'TITLE = YES'))),
    ('gx10', 'titre_320', page_cfg('', P6 % ('Titre bien trop long pour un ecran de 320 x 240', 'TITLE = YES'))),
    ('tx16smk3', 'mk3_6col', page_cfg('', P6 % ('TX16S MK3, une ligne de six', 'MAX_COLUMNS = 6\nTITLE = YES'))),
    ('pa01', 'pa01_4col', page_cfg('BUTTONS = SW1 SW2 SW3 SW4 - -', """[PAGE]
NAME = Quatre boutons
TITLE = YES
MAX_COLUMNS = 4
GROUP = SW1 SW2 SW3 : RADIO
SW1 = a, ANGLE, L10, GREEN, -
SW2 = b, HORIZON, L11, AMBER, -
SW3 = c, ACRO, L12, RED, -
SW4 = d, BEEP, -, YELLOW, -
""")),
    ('pa01', 'pa01_2col', page_cfg('BUTTONS = SW1 SW2 SW3 SW4 - -', """[PAGE]
NAME = Deux colonnes
TITLE = YES
MAX_COLUMNS = 2
GROUP = SW1 SW2 : RADIO
GROUP = SW3 SW4 : RADIO
SW1 = a, ANGLE, L10, GREEN, -
SW2 = b, ACRO, L11, RED, -
SW3 = c, BEEP_ON, -, YELLOW, -
SW4 = d, BEEP_OF, -, BLUE, -
""")),
]

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/prev080'
    os.makedirs(out, exist_ok=True)
    for prof, name, cfg in CASES:
        sc = Scene(prof, cfg, ch={4: 0, 5: 0, 10: -1024, 11: 0})
        st, err = sc.status()
        if st != 0:
            print(name, 'ERREUR', err)
            continue
        sc.s.press(2)
        if prof != 'pa01': sc.s.press(5)
        img = sc.shot(10)
        img.save(os.path.join(out, name + '.png'))
        L = sc.w.L
        print('%-16s %-9s cout %5d  palier %s  titre %r' % (name, prof, sc.cost, L.tier, L.title))
