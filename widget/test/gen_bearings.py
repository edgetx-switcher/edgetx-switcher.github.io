"""Tables de centrage de l'encre (vides gauche/droite des caracteres 32..95) tirees des polices du firmware."""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
from lvfont import LvFont
SIG = "MW1_%"
def row(name, fset):
    f = LvFont(name, fset)
    L = R = ''
    for c in range(32, 96):
        l, r = f.bearings(chr(c))
        L += chr(48 + l); R += chr(48 + r)
    return (f.line_height, f.width(SIG), L, R)
NAMES = {'L': 'en_L', 'B': 'en_bold_STD', 'S': 'en_STD', 'X': 'en_XS', 'D': 'en_bold_XL', 'H': 'en_bold_LXL'}
if __name__ == '__main__':
    import sys, re
    src = open(_os.path.join(_W, 'sd/WIDGETS/SwPage/main.lua'), encoding='utf-8').read()
    for k in 'LBSX':
        body = src[src.index('local BEAR_%s = {' % k):]
        body = body[:body.index('\n}\n')]
        got = re.findall(r'\{ (\d+), (\d+), "([^"]+)",\s*"([^"]+)" \}', body)
        want = [row(NAMES[k], s) for s in ('std', 'sml', 'lrg')]
        ok = [(int(a), int(b), c, d) for a, b, c, d in got] == want
        print(k, 'identique' if ok else 'DIFFERENT')
    for k in 'DH':
        print('local BEAR_%s = {' % k)
        for s in ('std', 'sml', 'lrg'):
            h, w, l, r = row(NAMES[k], s)
            print('  { %d, %d, "%s",\n    "%s" },' % (h, w, l, r))
        print('}')


def vmetrics(name, fset):
    """(hauteur de ligne, largeur de SIG, haut de l'encre, bas de l'encre) des caracteres 32..95, en pixels
    depuis le haut de la boite du texte (bas = derniere rangee encree + 1)."""
    f = LvFont(name, fset)
    base = f.line_height - f.base_line
    top, bot = 10 ** 6, -10 ** 6
    for c in range(33, 96):
        bw, bh, ox, oy = f.box[f.gid(chr(c))]
        if bw == 0 or bh == 0:
            continue
        top = min(top, base - (oy + bh))
        bot = max(bot, base - oy)
    return f.line_height, f.width(SIG), top, bot


ALL = {'XXL': 'en_bold_XXL', 'XL': 'en_bold_LXL', 'DBL': 'en_bold_XL', 'MID': 'en_L', 'BOLD': 'en_bold_STD',
       'STD': 'en_STD', 'SML': 'en_XS'}


def vm_table():
    rows = []
    for k, n in ALL.items():
        for s in ('std', 'sml', 'lrg'):
            rows.append((k, s) + vmetrics(n, s))
    return rows


def ink_rows(name, fset):
    """Par caractere 32..95 : premiere rangee encree et rangee suivant la derniere, depuis le haut de la
    boite du texte (espace : aucune encre, code 0/0)."""
    f = LvFont(name, fset)
    base = f.line_height - f.base_line
    T = B = ''
    for c in range(32, 96):
        bw, bh, ox, oy = f.box[f.gid(chr(c))]
        if bw == 0 or bh == 0:
            t = b = 0
        else:
            t, b = base - (oy + bh), base - oy
        assert 0 <= t <= b <= 74, (name, fset, c, t, b)
        T += chr(48 + t); B += chr(48 + b)
    return f.line_height, f.width(SIG), T, B


def lua_str(s):
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'


def ink_lua():
    out = []
    for key, name in (('XL', 'en_bold_LXL'), ('DBL', 'en_bold_XL'), ('MID', 'en_L'), ('BOLD', 'en_bold_STD'), ('SML', 'en_XS')):
        out.append('local INK_%s = {' % key)
        for s in ('std', 'sml', 'lrg'):
            h, w, T, B = ink_rows(name, s)
            out.append('  { %d, %d, %s,\n    %s },' % (h, w, lua_str(T), lua_str(B)))
        out.append('}')
    return '\n'.join(out)
