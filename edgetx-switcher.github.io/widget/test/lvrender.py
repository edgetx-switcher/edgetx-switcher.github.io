"""Rendu pixel a pixel d'une liste de primitives lcd.* :
  - les FORMES (rectangles, anneaux, parts) passent par le vrai moteur de dessin LVGL du firmware
    EdgeTX 2.12.5, compile pour le PC (lvsim/render, voir render.c) ;
  - les TEXTES sont dessines par PIL avec les polices Roboto et les metriques du firmware.
"""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
import os, subprocess, tempfile
from PIL import Image, ImageDraw
from harness import flag2rgb, FONTS

RENDER = _os.path.join(_W, 'lvsim', 'render')
# a copy made on Windows loses the executable bit: give it back
if _os.path.exists(RENDER) and not _os.access(RENDER, _os.X_OK):
    try: _os.chmod(RENDER, 0o755)
    except OSError: pass
W, H = 480, 320


def available():
    return os.path.exists(RENDER)


def _shapes(img, cmds, ox, oy, zw, zh):
    if not cmds:
        return img
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, 'a.raw'), os.path.join(d, 'b.raw')
        open(a, 'wb').write(img.tobytes())
        head = ['O %d %d' % (ox, oy), 'Z %d %d' % (zw, zh)]
        iw, ih = img.size                      # taille de l'ecran simule (480 x 320 par defaut)
        subprocess.run([RENDER, a, b, str(iw), str(ih)], input='\n'.join(head + cmds) + '\n', text=True, check=True)
        return Image.frombytes('RGB', (iw, ih), open(b, 'rb').read())


def paint(img, draw, ttf, ox=0, oy=0, zw=W, zh=H):
    """Dessine les primitives 'draw' (liste enregistree par le banc) sur l'image PIL 480x320 'img'."""
    cmds = []
    for d in draw:
        k = d[0]
        if k == 'fill':
            cmds.append('F %d %d %d %d %d %d %d' % (d[1], d[2], d[3], d[4], *flag2rgb(d[5])))
        elif k == 'rect':
            cmds.append('R %d %d %d %d %d %d %d %d' % (d[1], d[2], d[3], d[4], d[6], *flag2rgb(d[5])))
        elif k == 'pie':
            if d[3] > 0:
                cmds.append('A %d %d 0 %d %d %d %d %d %d' % (d[1], d[2], d[3], d[4], d[5], *flag2rgb(d[6])))
        elif k == 'annulus':
            cmds.append('A %d %d %d %d %d %d %d %d %d' % (d[1], d[2], d[3], d[4], d[5], d[6], *flag2rgb(d[7])))
        elif k == 'tri':
            cmds.append('T %d %d %d %d %d %d %d %d %d' % (d[1], d[2], d[3], d[4], d[5], d[6], *flag2rgb(d[7])))
        elif k == 'disc':
            cmds.append('C %d %d %d %d %d %d' % (d[1], d[2], d[3], *flag2rgb(d[4])))
        elif k == 'point':
            cmds.append('F %d %d 1 1 %d %d %d' % (d[1], d[2], *flag2rgb(d[3])))
        elif k in ('text', 'lines'):
            img = _shapes(img, cmds, ox, oy, zw, zh)
            cmds = []
            dr = ImageDraw.Draw(img)
            if k == 'text':
                _, x, y, txt, flags = d
                i = (flags >> 8) & 15
                dr.text((x + ox, y + oy + FONTS[i][2] - FONTS[i][3]), txt, font=ttf[i], fill=flag2rgb(flags), anchor='ls')
            else:
                _, x, y, w, h, txt, flags = d
                i = (flags >> 8) & 15
                yy = y
                for line in txt.split('\n'):
                    dr.text((x + ox, yy + oy + FONTS[i][2] - FONTS[i][3]), line, font=ttf[i], fill=flag2rgb(flags), anchor='ls')
                    yy += FONTS[i][2]
    return _shapes(img, cmds, ox, oy, zw, zh)


def shapes_only(draw, ox=0, oy=0, zw=W, zh=H, bg=(0, 0, 0)):
    """Image des seules formes (sans texte), sur fond uni : sert aux controles pixel a pixel."""
    img = Image.new('RGB', (max(W, ox + zw), max(H, oy + zh)), bg)       # ecran plus grand que 480 x 320 : on agrandit
    return paint(img, [d for d in draw if d[0] not in ('text', 'lines')], None, ox, oy, zw, zh)
