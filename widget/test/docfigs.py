"""Figures of the user manual (EdgeTX Switcher): screens drawn by the real EdgeTX 2.12.5 LVGL engine and the
widget code, shown in a drawing of the front of a TX15-type radio (tx15art.py, no brand, no logo).
    python3 docfigs.py <docs folder>   (writes img/ and <LANG>/img/)"""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
import os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from harness import Sim, CHAR_DOWN, PROFILES
from test_swpage import sd_with, load_widget, SD_SRC
import lvrender
from tx15art import tx15

TOPBAR = 45
ROB = _os.path.join(_ETX, 'radio/src/fonts/Roboto/')+'/'
F = lambda size, bold=False: ImageFont.truetype(ROB + ('Roboto-Bold.ttf' if bold else 'Roboto-Regular.ttf'), size)
SF = 'SF' + CHAR_DOWN
BASE = open(os.path.join(SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()


_BG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fixtures', 'fond_whoop.png')


def background(w=480, h=320):
    """Screen background: fixtures/fond_whoop.png (480 x 320), scaled and cropped to the screen."""
    src = Image.open(_BG).convert('RGB')
    k = max(w / src.width, h / src.height)
    src = src.resize((max(w, round(src.width * k)), max(h, round(src.height * k))), Image.LANCZOS)
    x, y = (src.width - w) // 2, (src.height - h) // 2
    return src.crop((x, y, x + w, y + h))


def topbar(img, model, pg, TOPBAR=TOPBAR):
    d = ImageDraw.Draw(img)
    w = img.size[0]
    k = TOPBAR / 45
    d.rectangle((0, 0, w, TOPBAR - 1), fill=(8, 18, 30))
    d.line((0, TOPBAR - 1, w, TOPBAR - 1), fill=(40, 70, 100))
    d.text((12, TOPBAR // 2), model, font=F(int(17 * k), True), fill=(255, 255, 255), anchor='lm')
    d.text((int(w * 0.56), TOPBAR // 2), pg, font=F(int(26 * k), True), fill=(255, 255, 255), anchor='mm')
    d.text((w - int(86 * k), TOPBAR // 2), '14:32', font=F(int(15 * k)), fill=(220, 230, 240), anchor='lm')
    c = TOPBAR // 2
    for i in range(4):                                     # link quality bars
        hh = (6 + 4 * i) * k
        x = w - 128 * k + 6 * k * i
        d.rectangle((x, c + 10 * k - hh, x + 4 * k, c + 10 * k), fill=(120, 220, 120))
    d.rounded_rectangle((w - 30 * k, c - 7 * k, w - 10 * k, c + 7 * k), 2, outline=(220, 230, 240), width=2)
    d.rectangle((w - 27 * k, c - 4 * k, w - 16 * k, c + 4 * k), fill=(120, 220, 120))
    d.rectangle((w - 10 * k, c - 3 * k, w - 8 * k, c + 3 * k), fill=(220, 230, 240))
    return img


def shot(cfg=BASE, presses=(), nav=0, footer=False, ftr_presses=(), armed=False, ch=None, t_ms=None, profile='tx15', fm=None):
    """Screen (top bar + widget zone) and the six LED colours. fm: flight mode text received (telemetry)."""
    P = PROFILES[profile]
    (lw, lh), (zw, zh) = P['lcd'], P['zone']
    tb = lh - zh
    s = Sim(sd_with(cfg), profile=profile)
    s.radio.ch = [0] * 32
    for k, v in (ch or {}).items():
        s.radio.ch[k] = v
    s.boot()
    s.step(4)
    for _ in range(nav):
        s.nav('Ail+')
    for n in presses:
        s.press(n)
    if footer:
        s.radio.set_sw(SF, True)
        s.step(2)
        for n in ftr_presses:
            s.press(n)
    if armed:
        s.radio.ch[4] = 1024
        s.step(3)
    if fm is not None:
        s.radio.sensors, s.radio.tele, s.radio.rssi = ['FM'], {'FM': fm}, 90
        s.step(90)
        s.radio.t = s.radio.t // 100 * 100 + 100          # blinking cells: lit
    W = s.wid_state
    main = W.load('/WIDGETS/SwPage/main.lua')
    w, _, _ = load_widget(W, main, zw, zh)
    assert w.err is None, w.err
    if t_ms is not None:
        s.radio.t = t_ms
    main.refresh(w, None, None)
    W.draw.clear()
    main.refresh(w, None, None)
    img = lvrender.paint(background(lw, lh), W.draw, W._ttf, 0, tb, zw, zh)
    st = s.state()
    topbar(img, 'TinyWhoop', '%d/%d' % (st['page'], st['n']), tb)
    leds = [s.radio.leds.get('SW%d' % i) for i in range(1, 7)]
    return img, leds


# ------------------------------------------------------------------------------------------------
def flat(img, bg=(255, 255, 255)):
    out = Image.new('RGB', img.size, bg)
    out.paste(img, mask=img.split()[3])
    return out


def callouts(img, marks, scale=1.6):
    """Screen enlarged, with numbered circles."""
    big = img.resize((int(img.size[0] * scale), int(img.size[1] * scale)), Image.LANCZOS)
    pad = 6
    out = Image.new('RGB', (big.size[0] + 2 * pad, big.size[1] + 2 * pad), (255, 255, 255))
    out.paste(big, (pad, pad))
    d = ImageDraw.Draw(out)
    for n, (x, y) in enumerate(marks, 1):
        X, Y = pad + x * scale, pad + y * scale
        d.ellipse((X - 17, Y - 17, X + 17, Y + 17), fill=(255, 176, 32), outline=(0, 0, 0), width=3)
        d.text((X, Y + 1), str(n), font=F(22, True), fill=(0, 0, 0), anchor='mm')
    return out


def labelled(imgs, labels, gap=28):
    """Screens side by side with a caption above each."""
    hh = 34
    W = sum(i.size[0] for i in imgs) + gap * (len(imgs) - 1)
    H = max(i.size[1] for i in imgs) + hh
    out = Image.new('RGB', (W, H), (255, 255, 255))
    d = ImageDraw.Draw(out)
    x = 0
    for im, lab in zip(imgs, labels):
        out.paste(im, (x, hh))
        d.text((x + im.size[0] // 2, hh // 2), lab, font=F(20, True), fill=(30, 36, 44), anchor='mm')
        x += im.size[0] + gap
    return out


def picto_sheet():
    names = ('ARROW_L ARROW_R ARROW_U ARROW_D PREV NEXT PLAY PAUSE SQUARE CIRCLE TRIANGLE STAR PLUS MINUS '
             'CROSS CHECK PARAM BOLT BATTERY POWER SOUND MUTE WARNING HOME LOCK UNLOCK FLAG MENU').split()
    head = BASE[:BASE.index('\n[PAGE]\n') + 1]
    head = re.sub(r'(?m)^LOCK_(ARMED|TOUCH|TEXT).*$', '', head)
    tiles = []
    for k in range(0, len(names), 6):
        grp = names[k:k + 6]
        page = '[PAGE]\nMAX_COLUMNS = 6\n' + ''.join(
            'SW%d = p%d, £P£%s_ON£P£, -, YELLOW, WHITE, TEXT_OFF=£P£%s_OFF£P£, MUTE\n' % (i + 1, i + 1, n, n)
            for i, n in enumerate(grp))
        cfg = head + page
        on, _ = shot(cfg, presses=tuple(range(1, len(grp) + 1)))
        off, _ = shot(cfg)
        for i, n in enumerate(grp):
            x0, x1 = int(i * 80), int(i * 80 + 80)
            tiles.append((n, off.crop((x0, TOPBAR, x1, TOPBAR + 70)), on.crop((x0, TOPBAR, x1, TOPBAR + 70))))
    cols = 4
    tw, th = 2 * 80 + 30, 70 + 34
    rows = (len(tiles) + cols - 1) // cols
    out = Image.new('RGB', (cols * tw + (cols - 1) * 16, rows * th + (rows - 1) * 10), (255, 255, 255))
    d = ImageDraw.Draw(out)
    for j, (n, a, b) in enumerate(tiles):
        x, y = (j % cols) * (tw + 16), (j // cols) * (th + 10)
        out.paste(b, (x, y))
        out.paste(a, (x + 90, y))
        d.text((x + tw // 2 - 15, y + 70 + 16), n, font=F(17, True), fill=(30, 36, 44), anchor='mm')
    return out


def radios_sheet():
    shots = {p: shot(profile=p)[0] for p in ('tx16smk3', 'gx10', 'tx15', 't18h7')}
    labs = {'tx16smk3': '800 x 480', 'gx10': '320 x 240', 'tx15': '480 x 320', 't18h7': '480 x 272'}
    hh, gap = 34, 30
    row1 = ('tx16smk3', 'gx10'); row2 = ('tx15', 't18h7')
    W = max(sum(shots[p].size[0] for p in r) + gap for r in (row1, row2))
    H = hh * 2 + shots['tx16smk3'].size[1] + shots['tx15'].size[1] + gap
    out = Image.new('RGB', (W, H), (255, 255, 255))
    d = ImageDraw.Draw(out)
    y = 0
    for r in (row1, row2):
        x = 0
        for p in r:
            d.text((x, y + hh // 2), labs[p], font=F(22, True), fill=(30, 36, 44), anchor='lm')
            out.paste(shots[p], (x, y + hh))
            x += shots[p].size[0] + gap
        y += hh + max(shots[p].size[1] for p in r) + gap
    return out


LANGS = {
    'FR': {'subst': {}, 'groups': ['Deux groupes de trois', 'Un groupe de quatre et un de deux', 'Six boutons seuls'], 'tele': ['Armement et mode Angle confirmés par le drone', 'Armement non confirmé']},
    'EN': {'subst': {'LANGUAGE     = FR': 'LANGUAGE     = EN', 'LOCK_TEXT    = VERROUILLE': 'LOCK_TEXT    = LOCKED',
                     'EMPTY_TEXT   = VIDE': 'EMPTY_TEXT   = EMPTY', 'SOUND_DIR     = /SOUNDS/fr/': 'SOUND_DIR     = /SOUNDS/en/'},
           'groups': ['Two groups of three', 'A group of four and one of two', 'Six single buttons'], 'tele': ['Arming and Angle mode confirmed by the drone', 'Arming not confirmed']},
}


def cfg_for(lang):
    cfg = BASE
    for a, b in LANGS[lang]['subst'].items():
        assert a in cfg, a
        cfg = cfg.replace(a, b)
    return cfg


TELE = '\n[TELEMETRY]\nCH5 = FM\nCH5 = 0, DISARMED\nCH5 = 100, ARMED\nCH6 = FM\nCH6 = -100, IS ANGL STAB\nCH6 = 0, IS HOR\nCH6 = 100, IS ACRO AIR\n'


def telemetry(lang):
    """Status table: arming and flight mode confirmed, then arming refused."""
    cfg = re.sub(r'(?m)^LOCK_(ARMED|TOUCH).*$', '', cfg_for(lang)).replace(', MUTE, LOCK', ', MUTE') + TELE
    out = []
    for fm in ('ANGL', 'ANGL*'):
        img, _ = shot(cfg, ch={4: 1024, 5: -1024, 10: -1024}, fm=fm)
        out.append(img.crop((0, 205, 480, 320)).convert('RGB').resize((720, 172), Image.LANCZOS))
    return labelled(out, LANGS[lang]['tele'])


def main(out, langs=('FR', 'EN')):
    """docs/img/        : figures without text of a language (radio, screen, pictograms, radios)
       docs/<LANG>/img/ : figures with texts of the language (footer, lock, groups)"""
    common = os.path.join(out, 'img')
    os.makedirs(common, exist_ok=True)
    img, leds = shot()
    flat(tx15(img, leds, 'full')).save(os.path.join(common, 'radio.png'))
    img, leds = shot(nav=2, presses=(2,))
    callouts(img, [(312, 22), (50, 100), (342, 52), (60, 128), (338, 112), (240, 214)]).save(os.path.join(common, 'screen.png'))
    picto_sheet().save(os.path.join(common, 'pictograms.png'))
    radios_sheet().save(os.path.join(common, 'radios.png'))
    for lang in langs:
        d = os.path.join(out, lang, 'img')
        os.makedirs(d, exist_ok=True)
        cfg = cfg_for(lang)
        img, leds = shot(cfg, footer=True)
        flat(tx15(img, leds, 'lower')).save(os.path.join(d, 'footer.png'))
        img, leds = shot(cfg, armed=True)
        flat(tx15(img, leds, 'lower')).save(os.path.join(d, 'lock.png'))
        a, _ = shot(cfg)
        b, _ = shot(cfg, nav=1, presses=(2, 5))
        c, _ = shot(cfg, nav=4, presses=(1, 4))
        labelled([x.resize((360, 240), Image.LANCZOS) for x in (a, b, c)], LANGS[lang]['groups']).save(os.path.join(d, 'groups.png'))
        telemetry(lang).save(os.path.join(d, 'telemetry.png'))
    print('ok', out)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '/tmp/docs')
