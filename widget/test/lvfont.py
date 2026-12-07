"""Largeur exacte d'un texte avec les polices LVGL du firmware EdgeTX (donnees LZ4 des fichiers .c)."""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
import re, struct, lz4.block

BASE = _os.path.join(_ETX, 'radio/src/fonts/lvgl/std/')+'/'


class LvFont:
    def __init__(self, name, fset='std'):
        src = open(BASE.replace('/std/', '/%s/' % fset) + 'lv_font_%s.c' % name).read()
        f = lambda k: int(re.search(r'\.%s\s*= (-?\d+)' % k, src).group(1))
        self.line_height, self.base_line = f('line_height'), f('base_line')
        self.kern_scale = f('kern_scale')
        self.lcnt, self.rcnt = f('left_class_cnt'), f('right_class_cnt')
        self.cmaps = [(int(a), int(b), int(c)) for a, b, c in re.findall(r'range_start = (\d+), \.range_length = (\d+), \.glyph_id_start = (\d+)', src)]
        if 'lz4FontData' in src:
            # format compresse d'EdgeTX : tables binaires
            data = bytes(int(x, 16) for x in re.findall(r'0x([0-9a-fA-F]{2})', src[src.index('lz4FontData'):src.index('etxFontCmap')]))
            raw = lz4.block.decompress(data[:f('comp_size')], uncompressed_size=f('uncomp_size'))
            o_pairs, o_left, o_right = f('class_pair_values'), f('left_class_mapping'), f('right_class_mapping')
            n = f('glyph_bitmap') // 8
            self.advs = [(struct.unpack_from('<I', raw, g * 8)[0] >> 20) & 0xFFF for g in range(n)]
            self.left = list(raw[o_left:o_left + n])
            self.right = list(raw[o_right:o_right + n])
            self.pairs = list(struct.unpack_from('%db' % (self.lcnt * self.rcnt), raw, o_pairs))
            self.box = [struct.unpack_from('<IBBbb', raw, g * 8)[1:] for g in range(n)]   # (box_w, box_h, ofs_x, ofs_y)
        else:
            # format LVGL standard : tableaux C
            def arr(name_):
                body = src[src.index(name_ + '[] ='):]
                body = body[body.index('{') + 1:body.index('};')]
                return [int(x) for x in re.findall(r'-?\d+', re.sub(r'/\*.*?\*/', '', body, flags=re.S))]
            self.advs = [int(x) for x in re.findall(r'\.adv_w = (\d+)', src)]
            self.box = [(int(w), int(h), int(x), int(y)) for w, h, x, y in re.findall(
                r'\.box_w = (\d+), \.box_h = (\d+), \.ofs_x = (-?\d+), \.ofs_y = (-?\d+)', src)]
            assert len(self.box) == len(self.advs), (name, len(self.box), len(self.advs))
            self.left, self.right, self.pairs = arr('kern_left_class_mapping'), arr('kern_right_class_mapping'), arr('kern_class_values')

    def gid(self, ch):
        c = ord(ch)
        for start, length, g0 in self.cmaps:
            if start <= c < start + length:
                return g0 + c - start
        return 0

    def adv(self, g):
        return self.advs[g]               # en 1/16 px

    def kern(self, gl, gr):
        lc, rc = self.left[gl], self.right[gr]
        if lc > 0 and rc > 0:
            return self.pairs[(lc - 1) * self.rcnt + (rc - 1)]
        return 0

    def bearings(self, ch):
        """(vide avant l'encre, vide apres l'encre) d'un caractere, en pixels."""
        g = self.gid(ch)
        bw, bh, ox, oy = self.box[g]
        return ox, ((self.adv(g) + 8) >> 4) - ox - bw

    def width(self, txt):
        w = 0
        gs = [self.gid(c) for c in txt]
        for i, g in enumerate(gs):
            a = self.adv(g)
            if i + 1 < len(gs):
                a += (self.kern(g, gs[i + 1]) * self.kern_scale) >> 4
            w += (a + 8) >> 4
        return w


if __name__ == '__main__':
    from PIL import ImageFont
    R = _os.path.join(_ETX, 'radio/src/fonts/Roboto/')+'/'
    for name, ttf, size in (('en_STD', 'Roboto-Regular.ttf', 16), ('en_bold_STD', 'Roboto-Bold.ttf', 16), ('en_XS', 'Roboto-Regular.ttf', 13), ('en_L', 'Roboto-Regular.ttf', 24), ('en_bold_XL', 'Roboto-Bold.ttf', 32), ('en_bold_LXL', 'Roboto-Bold.ttf', 48), ('en_bold_XXL', 'Roboto-Bold.ttf', 64)):
        f = LvFont(name)
        p = ImageFont.truetype(R + ttf, size)
        print(name, f.line_height, f.base_line, {t: (f.width(t), round(p.getlength(t))) for t in ('PCENT_1', 'PCENT_2', 'PCENT_3', 'FM-1', 'FM-3', 'ACTV_LED', 'BLNK_LED', 'STOP_LED', 'VIDE', '1', '6', '4', '13', '1/2')})
