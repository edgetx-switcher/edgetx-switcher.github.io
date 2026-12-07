# Maquette des arrondis et pointilles pour un groupe de 3 boutons (dimensions reelles du widget).
import sys
from PIL import Image, ImageDraw, ImageFont
from render import background
from harness import ROBOTO

W, SQ, RH, BORDER, FRAME, GAP = 480, 54, 54, 2, 4, 4
CW = (W - SQ) // 3                    # 142 px par bouton
FONT = ImageFont.truetype(ROBOTO + 'Roboto-Bold.ttf', 22)
SMALL = ImageFont.truetype(ROBOTO + 'Roboto-Bold.ttf', 15)
RED, GREEN = (255, 0, 0), (0, 255, 0)


def sep(d, x, y0, y1, style):
    """Separation verticale interieure au groupe (2 px de large comme la bordure actuelle)."""
    if style == 'plein':
        d.rectangle((x - 1, y0, x, y1), fill=(0, 0, 0))
    elif style == 'pt1':                    # DOTTED natif du firmware : 1 point / 1 vide, 1 px
        for y in range(y0, y1 + 1, 2):
            d.point((x, y), fill=(0, 0, 0))
    elif style == 'pt2':                    # 2 DOTTED cote a cote : 2x1 / 1 vide
        for y in range(y0, y1 + 1, 2):
            d.rectangle((x - 1, y, x, y), fill=(0, 0, 0))
    elif style[0] == 'p1':                  # point de 1 px, espace de n px (dessine point par point en Lua)
        for y in range(y0, y1 + 1, 1 + style[1]):
            d.point((x, y), fill=(0, 0, 0))
    else:                                   # tirets dessines en Lua : (long, vide), 2 px
        on, off = style
        y = y0
        while y <= y1:
            d.rectangle((x - 1, y, x, min(y + on - 1, y1)), fill=(0, 0, 0))
            y += on + off


def group(img, y, r, style, active, mode, title):
    d = ImageDraw.Draw(img)

    def shape(box, r, corners):
        x0, y0, x1, y1 = box
        m = Image.new('L', img.size, 0)
        md = ImageDraw.Draw(m)
        md.rectangle(box, fill=255)
        if r > 0:
            for on, (cx, cy, sx, sy) in zip(corners, ((x0, y0, 1, 1), (x1, y0, -1, 1), (x1, y1, -1, -1), (x0, y1, 1, -1))):
                if on:
                    q = (min(cx, cx + sx * (r - 1)), min(cy, cy + sy * (r - 1)), max(cx, cx + sx * (r - 1)), max(cy, cy + sy * (r - 1)))
                    md.rectangle(q, fill=0)
                    ex, ey = cx + sx * (r - 0.5), cy + sy * (r - 0.5)
                    md.ellipse((ex - r + 0.5, ey - r + 0.5, ex + r - 0.5, ey + r - 0.5), fill=255)
        return m

    def rrect(box, radius=0, corners=(True,) * 4, fill=None, outline=None, width=1):
        outer = shape(box, radius, corners)
        if fill:
            img.paste(fill, (0, 0), outer)
        if outline:
            x0, y0, x1, y1 = box
            inner = shape((x0 + width, y0 + width, x1 - width, y1 - width), max(0, radius - width), corners)
            from PIL import ImageChops
            img.paste(outline, (0, 0), ImageChops.subtract(outer, inner))

    d.rounded_rectangle = rrect
    x0, x1 = SQ + GAP, W - 1 - GAP              # bords exterieurs du groupe (retraits de debut et fin)
    y0, y1 = y, y + RH - 1
    # fond (FILL) : arrondi seulement cote exterieur du groupe, pas de pointilles
    cells = [(x0, SQ + CW - 1), (SQ + CW, SQ + 2 * CW - 1), (SQ + 2 * CW, x1)]
    for k, (a, b) in enumerate(cells):
        if k == active and mode == 'FILL':
            d.rounded_rectangle((a, y0, b, y1), radius=r, fill=(0, 178, 0),
                                corners=(k == 0, k == 2, k == 2, k == 0))
    # contour du groupe : arrondi aux 2 bouts
    d.rounded_rectangle((x0, y0, x1, y1), radius=r, outline=(0, 0, 0), width=BORDER)
    for k in (1, 2):
        sep(d, cells[k][0], y0 + BORDER, y1 - BORDER, style)
    # cadre colore (FRAME) : par-dessus, sans pointilles, memes arrondis que sa case
    for k, (a, b) in enumerate(cells):
        if k == active and mode == 'FRAME':
            d.rounded_rectangle((a, y0, b, y1), radius=r, outline=RED, width=FRAME,
                                corners=(k == 0, k == 2, k == 2, k == 0))
    for k, (a, b) in enumerate(cells):
        t = ['PCENT_1', 'PCENT_2', 'PCENT_3'][k]
        tw = d.textlength(t, font=FONT)
        cx, cy = (a + b) / 2 - tw / 2, y0 + RH / 2 - 12
        d.text((cx + 1, cy + 1), t, font=FONT, fill=(0, 0, 0))
        d.text((cx, cy), t, font=FONT, fill=(255, 255, 255))
    # etiquette dans la case carree
    d.rectangle((0, y0, SQ - GAP - 1, y1), fill=(25, 25, 25))
    for i, line in enumerate(title.split('\n')):
        d.text((4, y0 + 6 + i * 16), line, font=SMALL, fill=(255, 220, 0))


def sheet(rows, name):
    h = 10 + len(rows) * (RH + 12)
    bg = background().resize((W, max(h, 320)))
    img = bg.crop((0, 0, W, h))
    for i, row in enumerate(rows):
        group(img, 10 + i * (RH + 12), *row)
    img = img.resize((W * 2, h * 2), Image.NEAREST)     # x2 pour bien voir les pixels
    img.save(name)


out = sys.argv[1]
sheet([
    (10, 'pt1',     -1, 'FRAME', 'A pt 1\nvide 1'),
    (10, ('p1', 2), -1, 'FRAME', 'pt 1\nvide 2'),
    (10, ('p1', 3), -1, 'FRAME', 'pt 1\nvide 3'),
    (10, ('p1', 4), -1, 'FRAME', 'pt 1\nvide 4'),
    (10, ('p1', 5), -1, 'FRAME', 'pt 1\nvide 5'),
], out + '/choix_points_espaces.png')
print('ok')
