"""Drawing of the front of a TX15-type radio (carbon body, red anodised parts, six lit buttons, screen,
keys and roller placed as on the real radio), without any brand or logo. Used by docfigs.py.

    tx15(screen, leds, crop='full' | 'lower')  ->  RGBA image; the 480 x 320 screen is pasted pixel for pixel.

Coordinates are given in 'reference units' (front view 1453 x 1294); the screen window is 584 x 389 units,
so the output scale is 480 / 584."""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROB = _os.path.join(_ETX, 'radio/src/fonts/Roboto/')+'/'
REF_W, REF_H = 1453, 1294
SCR = (440, 815, 584, 389.33)           # screen window: x, y, w, h (reference units)
F_OUT = 480 / SCR[2]                     # output pixels per reference unit
SS = 2                                   # supersampling
Z = F_OUT * SS                           # canvas pixels per reference unit
BTN_X = (492, 571, 651, 810, 889, 968)   # buttons 1..6 (gap between 3 and 4, as on the radio)
BTN_Y = 738
CROPS = {'full': (0, 0, REF_W, REF_H), 'lower': (0, 548, REF_W, REF_H)}

RED = (200, 28, 38)
RED_DK = (120, 12, 20)
RED_LT = (246, 92, 96)


def _f(size, bold=True):
    return ImageFont.truetype(ROB + ('Roboto-Bold.ttf' if bold else 'Roboto-Regular.ttf'), max(1, int(size * Z)))


def _p(*v):
    return tuple(c * Z for c in v)


def _mix(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def _carbon(w, h):
    """Fine 2/2 twill carbon weave, with a soft light from the top left."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    p = 7.5 * Z                                  # tow width
    u, v = (x + y) / p, (x - y) / p
    cell = (np.floor(u) + np.floor(v / 2)) % 2   # twill: which tow is on top
    along = np.where(cell > 0, u, v) % 1.0
    tone = 0.55 + 0.45 * np.sin(math.pi * along)  # rounded tows
    base = 26 + 24 * tone * np.where(cell > 0, 1.0, 0.7)
    light = 1.0 + 0.22 * (1 - (x / w * 0.6 + y / h * 0.4)) + 0.10 * np.exp(-(((x - y * 0.8) / w) ** 2) * 18)
    g = np.clip(base * light, 0, 255)
    rgb = np.stack([g, g, g * 1.03], axis=-1).astype(np.uint8)
    return Image.fromarray(rgb, 'RGB')


def _shade_disc(img, cx, cy, r, c0, c1, hl=0.35, steps=24):
    """Disc with a radial gradient lit from the top left (c0 light, c1 dark)."""
    d = ImageDraw.Draw(img)
    for i in range(steps):
        t = i / (steps - 1)
        rr = r * (1 - t * 0.98)
        ox, oy = -r * hl * t, -r * hl * t
        col = _mix(c1, c0, t ** 0.8)
        d.ellipse(_p(cx + ox - rr, cy + oy - rr, cx + ox + rr, cy + oy + rr), fill=col + (255,))


def _blur_layer(size, draw_fn, radius):
    layer = Image.new('RGBA', size, (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(layer))
    return layer.filter(ImageFilter.GaussianBlur(radius))


def _toggle(img, d, cx, cy, lean):
    """Red hex nut, chrome bushing and a flat silver lever leaning up."""
    pts = [(cx + 40 * math.cos(math.radians(a)), cy + 40 * math.sin(math.radians(a))) for a in range(0, 360, 60)]
    d.polygon([_p(*q) for q in pts], fill=RED_DK + (255,))
    _shade_disc(img, cx, cy, 36, RED_LT, RED_DK, 0.3)
    _shade_disc(img, cx, cy, 20, (235, 235, 238), (95, 98, 104), 0.4)
    d.ellipse(_p(cx - 9, cy - 9, cx + 9, cy + 9), fill=(40, 40, 44, 255))
    a = math.radians(-90 + lean)
    ex, ey = cx + 78 * math.cos(a), cy + 78 * math.sin(a)
    nx, ny = -math.sin(a) * 13, math.cos(a) * 13
    lever = [(cx + nx * 0.7, cy + ny * 0.7), (ex + nx, ey + ny), (ex - nx, ey - ny), (cx - nx * 0.7, cy - ny * 0.7)]
    d.polygon([_p(*q) for q in lever], fill=(170, 172, 178, 255))
    d.line([_p(cx + nx * 0.4, cy + ny * 0.4), _p(ex + nx * 0.5, ey + ny * 0.5)], fill=(232, 234, 238, 255), width=int(5 * Z))
    d.rounded_rectangle(_p(ex - 15, ey - 9, ex + 15, ey + 9), int(6 * Z), fill=(200, 202, 208, 255))


def _red_button(img, d, cx, cy, r, text, size):
    sh = _blur_layer(img.size, lambda g: g.ellipse(_p(cx - r + 4, cy - r + 8, cx + r + 4, cy + r + 8), fill=(0, 0, 0, 150)), 6 * Z)
    img.alpha_composite(sh)
    _shade_disc(img, cx, cy, r, RED_LT, RED_DK, 0.25)
    d.text(_p(cx, cy + 1), text, font=_f(size), fill=(255, 255, 255, 255), anchor='mm')


def _pill(img, d, x0, y0, x1, y1, text):
    sh = _blur_layer(img.size, lambda g: g.rounded_rectangle(_p(x0 + 3, y0 + 7, x1 + 3, y1 + 7), int((y1 - y0) / 2 * Z), fill=(0, 0, 0, 150)), 5 * Z)
    img.alpha_composite(sh)
    d.rounded_rectangle(_p(x0, y0, x1, y1), int((y1 - y0) / 2 * Z), fill=RED_DK + (255,))
    d.rounded_rectangle(_p(x0 + 2, y0 + 2, x1 - 2, y1 - 4), int((y1 - y0) / 2 * Z), fill=RED + (255,))
    d.rounded_rectangle(_p(x0 + 8, y0 + 4, x1 - 8, y0 + (y1 - y0) * 0.45), int((y1 - y0) / 4 * Z), fill=(222, 70, 76, 255))
    d.text(_p((x0 + x1) / 2, (y0 + y1) / 2 + 1), text, font=_f(25), fill=(255, 255, 255, 255), anchor='mm')


def _trim(d, cx, cy, vertical):
    w, h = (46, 92) if vertical else (92, 46)
    d.rounded_rectangle(_p(cx - w / 2 - 4, cy - h / 2 - 4, cx + w / 2 + 4, cy + h / 2 + 4), int(24 * Z), fill=(18, 18, 20, 255))
    d.rounded_rectangle(_p(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), int(22 * Z), fill=(10, 10, 12, 255))
    if vertical:
        d.rounded_rectangle(_p(cx - 15, cy - 26, cx + 15, cy + 26), int(8 * Z), fill=(34, 34, 38, 255))
        for k in (-8, 0, 8):
            d.line([_p(cx - 13, cy + k), _p(cx + 13, cy + k)], fill=(70, 70, 76, 255), width=int(3 * Z))
    else:
        d.rounded_rectangle(_p(cx - 26, cy - 15, cx + 26, cy + 15), int(8 * Z), fill=(34, 34, 38, 255))
        for k in (-8, 0, 8):
            d.line([_p(cx + k, cy - 13), _p(cx + k, cy + 13)], fill=(70, 70, 76, 255), width=int(3 * Z))


def _gimbal(img, d, cx, cy):
    # well in the body
    well = _blur_layer(img.size, lambda g: g.ellipse(_p(cx - 236, cy - 236, cx + 236, cy + 236), fill=(0, 0, 0, 170)), 16 * Z)
    img.alpha_composite(well)
    d.ellipse(_p(cx - 226, cy - 226, cx + 226, cy + 226), fill=(26, 26, 29, 255))
    hl = _blur_layer(img.size, lambda g: g.arc(_p(cx - 222, cy - 222, cx + 222, cy + 222), 20, 150, fill=(90, 90, 96, 200), width=int(6 * Z)), 4 * Z)
    img.alpha_composite(hl)
    # red anodised plate
    _shade_disc(img, cx, cy, 190, (236, 64, 70), (150, 14, 24), 0.18)
    d.ellipse(_p(cx - 190, cy - 190, cx + 190, cy + 190), outline=(245, 120, 124, 255), width=int(3 * Z))
    for k in range(-5, 6):                                # tick marks on both sides
        y = cy + k * 13
        for sgn in (-1, 1):
            x0 = cx + sgn * 160
            d.line([_p(x0, y), _p(x0 + sgn * 14, y)], fill=(250, 170, 172, 255), width=int(2 * Z))
    for a in (-55, 32, 125, 205):                    # screws
        sx, sy = cx + 170 * math.cos(math.radians(a)), cy + 170 * math.sin(math.radians(a))
        d.ellipse(_p(sx - 9, sy - 9, sx + 9, sy + 9), fill=(25, 25, 28, 255))
    # silver gimbal frame
    d.rounded_rectangle(_p(cx - 122, cy - 98, cx + 122, cy + 98), int(14 * Z), fill=(150, 152, 158, 255))
    d.rounded_rectangle(_p(cx - 118, cy - 94, cx + 118, cy - 10), int(12 * Z), fill=(212, 214, 220, 255))
    d.rounded_rectangle(_p(cx - 118, cy + 10, cx + 118, cy + 94), int(12 * Z), fill=(176, 178, 184, 255))
    d.rectangle(_p(cx - 150, cy - 112, cx + 150, cy - 98), fill=(205, 30, 40, 255))
    d.rectangle(_p(cx - 150, cy + 98, cx + 150, cy + 112), fill=(170, 20, 30, 255))
    # slot and stick base
    d.rounded_rectangle(_p(cx - 96, cy - 42, cx + 96, cy + 42), int(10 * Z), fill=(22, 22, 25, 255))
    d.rounded_rectangle(_p(cx - 70, cy - 36, cx + 70, cy + 36), int(8 * Z), fill=(150, 18, 26, 255))
    d.rounded_rectangle(_p(cx - 66, cy - 32, cx + 66, cy - 4), int(8 * Z), fill=(214, 48, 56, 255))
    for sgn in (-1, 1):
        d.ellipse(_p(cx + sgn * 112 - 8, cy - 8, cx + sgn * 112 + 8, cy + 8), fill=(30, 30, 34, 255))
    _shade_disc(img, cx, cy, 34, (255, 110, 110), (150, 20, 26), 0.3)
    for a in range(0, 360, 20):                           # knurled stick end
        x1, y1 = cx + 30 * math.cos(math.radians(a)), cy + 30 * math.sin(math.radians(a))
        x2, y2 = cx + 36 * math.cos(math.radians(a)), cy + 36 * math.sin(math.radians(a))
        d.line([_p(x1, y1), _p(x2, y2)], fill=(255, 150, 150, 255), width=int(2 * Z))
    _shade_disc(img, cx, cy, 16, (245, 245, 248), (120, 122, 128), 0.35)
    d.ellipse(_p(cx - 5, cy - 5, cx + 5, cy + 5), fill=(60, 60, 66, 255))


def _lit_button(img, d, cx, cy, col):
    r = 21
    if col:
        glow = _blur_layer(img.size, lambda g: g.ellipse(_p(cx - r - 16, cy - r - 16, cx + r + 16, cy + r + 16), fill=col + (190,)), 12 * Z)
        img.alpha_composite(glow)
    d.ellipse(_p(cx - r - 4, cy - r - 4, cx + r + 4, cy + r + 4), fill=(14, 14, 16, 255))
    if col:
        _shade_disc(img, cx, cy, r, _mix(col, (255, 255, 255), 0.65), _mix(col, (0, 0, 0), 0.15), 0.3)
    else:
        _shade_disc(img, cx, cy, r, (250, 250, 250), (178, 180, 184), 0.3)


def tx15(screen, leds, crop='full'):
    W, H = int(REF_W * Z), int(REF_H * Z)
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    # body outline: rounded case, slightly wider bottom corners
    mask = Image.new('L', (W, H), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle(_p(48, 18, 1405, 1280), int(150 * Z), fill=255)
    md.rectangle(_p(600, 6, 853, 40), fill=255)          # top connector bump
    shadow = mask.filter(ImageFilter.GaussianBlur(18 * Z))
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sh.putalpha(shadow.point(lambda v: v * 0.55))
    img.alpha_composite(sh, (int(8 * Z), int(14 * Z)))
    body = _carbon(W, H).convert('RGBA')
    body.putalpha(mask)
    img.alpha_composite(body)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle(_p(48, 18, 1405, 1280), int(150 * Z), outline=(78, 78, 84, 255), width=int(4 * Z))
    d.rounded_rectangle(_p(54, 24, 1399, 1274), int(144 * Z), outline=(18, 18, 20, 255), width=int(3 * Z))

    # top: plate with S1 / S2 (no brand), switches SA SB SC SD
    d.rounded_rectangle(_p(476, 58, 984, 168), int(55 * Z), fill=(20, 20, 23, 255), outline=(58, 58, 64, 255), width=int(3 * Z))
    _red_button(img, d, 533, 112, 40, 'S1', 30)
    _red_button(img, d, 928, 112, 40, 'S2', 30)
    for cx in (533, 928):
        d.polygon([_p(cx - 6, 86), _p(cx + 6, 86), _p(cx, 76)], fill=(255, 255, 255, 255))
    _toggle(img, d, 175, 150, -14)
    _toggle(img, d, 330, 118, -10)
    _toggle(img, d, 1135, 118, 10)
    _toggle(img, d, 1290, 150, 14)
    for x, y, t in ((232, 68, 'SA'), (422, 52, 'SB'), (1036, 50, 'SC'), (1232, 66, 'SD')):
        d.text(_p(x, y), t, font=_f(36), fill=(245, 245, 245, 255), anchor='mm')

    # blank embossed oval (logo removed)
    d.rounded_rectangle(_p(614, 228, 848, 344), int(58 * Z), fill=(24, 24, 27, 255), outline=(12, 12, 14, 255), width=int(4 * Z))
    for k in range(0, 360, 9):
        a = math.radians(k)
        x, y = 731 + 104 * math.cos(a), 286 + 46 * math.sin(a)
        d.ellipse(_p(x - 2.2, y - 2.2, x + 2.2, y + 2.2), fill=(52, 52, 58, 255))

    _gimbal(img, d, 340, 466)
    _gimbal(img, d, 1124, 466)

    # power button, trims, centre ball
    _shade_disc(img, 730, 457, 56, (70, 70, 76), (14, 14, 16), 0.3)
    d.ellipse(_p(730 - 44, 457 - 44, 730 + 44, 457 + 44), fill=(30, 30, 34, 255), outline=(80, 80, 86, 255), width=int(3 * Z))
    d.arc(_p(730 - 22, 457 - 20, 730 + 22, 457 + 24), 300, 240, fill=(205, 205, 210, 255), width=int(5 * Z))
    d.line([_p(730, 427), _p(730, 452)], fill=(205, 205, 210, 255), width=int(5 * Z))
    _trim(d, 637, 590, True)
    _trim(d, 825, 590, True)
    d.text(_p(586, 602), 'T3', font=_f(34), fill=(245, 245, 245, 255), anchor='mm')
    d.text(_p(880, 602), 'T2', font=_f(34), fill=(245, 245, 245, 255), anchor='mm')
    _shade_disc(img, 731, 640, 30, (250, 250, 252), (90, 92, 98), 0.4)

    # SYS / MDL, T4 / T1, buttons 1..6
    _red_button(img, d, 176, 738, 42, 'SYS', 28)
    _red_button(img, d, 1290, 738, 42, 'MDL', 28)
    _trim(d, 338, 746, False)
    _trim(d, 1126, 746, False)
    d.text(_p(414, 748), 'T4', font=_f(34), fill=(245, 245, 245, 255), anchor='mm')
    d.text(_p(1046, 748), 'T1', font=_f(34), fill=(245, 245, 245, 255), anchor='mm')
    for i, x in enumerate(BTN_X):
        col = leds[i] if leds and leds[i] and tuple(leds[i]) != (0, 0, 0) else None
        _lit_button(img, d, x, BTN_Y, tuple(col) if col else None)
        d.text(_p(x, 694), str(i + 1), font=_f(34), fill=(245, 245, 245, 255), anchor='mm')

    # screen bezel
    x, y, w, h = SCR
    d.rounded_rectangle(_p(x - 6, y - 6, x + w + 6, y + h + 6), int(8 * Z), fill=(8, 8, 10, 255), outline=(60, 60, 66, 255), width=int(2 * Z))

    # keys on the left, roller on the right, microphone
    for k, t in enumerate(('RTN', 'PAGE>', 'PAGE<', 'TELE')):
        y0 = 848 + k * 81
        _pill(img, d, 266, y0, 368, y0 + 44, t)
    d.ellipse(_p(316, 1158, 322, 1164), fill=(8, 8, 10, 255))
    d.rounded_rectangle(_p(1098, 836, 1192, 1146), int(46 * Z), fill=(14, 14, 16, 255), outline=(60, 60, 66, 255), width=int(3 * Z))
    d.rounded_rectangle(_p(1106, 878, 1184, 1104), int(14 * Z), fill=(10, 10, 12, 255))
    for k in range(34):
        yy = 896 + k * 5.6
        t = abs(k - 16.5) / 16.5
        d.line([_p(1110, yy), _p(1180, yy)], fill=_mix((250, 96, 100), (120, 10, 18), t) + (255,), width=int(3.4 * Z))
    hl = _blur_layer(img.size, lambda g: g.rectangle(_p(1120, 896, 1134, 1084), fill=(255, 190, 190, 90)), 3 * Z)
    img.alpha_composite(hl)

    out = img.resize((int(REF_W * F_OUT), int(REF_H * F_OUT)), Image.LANCZOS)
    out.alpha_composite(screen.convert('RGBA').resize((480, 320)), (round(x * F_OUT), round(y * F_OUT)))
    cx0, cy0, cx1, cy1 = CROPS[crop]
    return out.crop((round(cx0 * F_OUT), round(cy0 * F_OUT), round(cx1 * F_OUT), round(cy1 * F_OUT)))
