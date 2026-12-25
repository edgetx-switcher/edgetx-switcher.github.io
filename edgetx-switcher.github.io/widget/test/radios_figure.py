"""Planche d'apercus : le meme parametrage (TinyWhoop) sur quatre tailles d'ecran."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image, ImageDraw, ImageFont
from harness import ROBOTO, CHAR_UP, CHAR_DOWN
import radios
from radios import USER, with_general

OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/radios/planche.png'
PAPER, INK, GREY = (250, 249, 245), (30, 30, 30), (110, 110, 110)
fb = ImageFont.truetype(ROBOTO + 'Roboto-Bold.ttf', 20)
fr = ImageFont.truetype(ROBOTO + 'Roboto-Regular.ttf', 16)


def card(prof, cfg, title, sub, press):
    sc = radios.Scene(prof, cfg, ch={4: 0, 5: 0, 10: -1024})
    assert sc.status()[0] == 0, sc.status()
    press(sc.s)
    sc.s.step(20)
    img = sc.shot(10)
    w, h = img.size
    cwid = max(w + 12, int(fb.getlength(title)) + 14, int(fr.getlength(sub)) + 14)     # le titre ne doit pas etre coupe
    c = Image.new('RGB', (cwid, h + 62), PAPER)
    d = ImageDraw.Draw(c)
    d.text((6, 4), title, font=fb, fill=INK)
    d.text((6, 30), sub, font=fr, fill=GREY)
    d.rectangle((3, 53, w + 8, h + 58), fill=(20, 20, 20))
    c.paste(img, (6, 56))
    return c


def cfs(n):
    return lambda s: (s.radio.push(n), s.step(3), s.radio.push(5))


cards = [
    card('tx16smk3', USER, 'RadioMaster TX16S MK3', '800 x 480 - boutons SW1 à SW6, LEDs pilotées', cfs(2)),
    card('gx10', USER, 'RadioMaster GX10, HelloRadioSky V12', '320 x 240 - boutons SW1 à SW6', cfs(2)),
    card('tx15', USER, 'RadioMaster TX15, GX15, Jumper T15, T22...', '480 x 320 - boutons SW1 à SW6', cfs(2)),
    card('t18h7', USER, 'Jumper T18 H7, HelloRadioSky V15', '480 x 272 - boutons SW1 à SW6', cfs(2)),
]
G = 26
row1 = [cards[0], cards[1]]
row2 = [cards[2], cards[3]]
W = max(sum(c.width for c in r) + G * (len(r) - 1) for r in (row1, row2)) + 2 * G
H = G + max(c.height for c in row1) + G + max(c.height for c in row2) + G
sheet = Image.new('RGB', (W, H), PAPER)
y = G
for r in (row1, row2):
    x = G
    for c in r:
        sheet.paste(c, (x, y))
        x += c.width + G
    y += max(c.height for c in r) + G
sheet.save(OUT)
print(OUT, sheet.size)
