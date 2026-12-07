# Extract EdgeTX 2.12.5 colour-LCD fonts (glyph metrics, 4bpp bitmaps, kerning) for ASCII + Latin-1
import re, struct, json, base64, sys, lz4.block
import os, pathlib
os.chdir(pathlib.Path(__file__).resolve().parent.parent)
# EdgeTX sources: sh ../widget/tools/get_edgetx.sh (default place), or ETX_SRC=<dir>
D = os.path.join(os.environ.get('ETX_SRC', os.path.join('..', 'widget', 'third_party', 'edgetx')), 'radio/src/fonts/lvgl/')
FONTS = {  # EdgeTX flag -> file suffix
 'XXL':'en_bold_XXL', 'XL':'en_bold_LXL', 'DBL':'en_bold_XL', 'MID':'en_L', 'BOLD':'en_bold_STD', 'STD':'en_STD', 'SML':'en_XS'}
def ints(s): return [int(x, 0) for x in re.findall(r'-?0x[0-9a-fA-F]+|-?\d+', s)]
def arr(src, name):
    m = re.search(name + r'\[\][^=]*=\s*\{(.*?)\n\};', src, re.S)
    return m.group(1) if m else None
def load_lz4(path):
    src = open(path).read()
    data = bytes(ints(re.sub(r'/\*.*?\*/', '', arr(src, 'lz4FontData'), flags=re.S)))
    f = {k: int(v) for k, v in re.findall(r'\.(\w+) = (-?\d+),', src.split('etxLz4Font')[1])}
    raw = lz4.block.decompress(data, uncompressed_size=f['uncomp_size'])
    cm = [dict((k, int(v)) for k, v in re.findall(r'\.(\w+) = (-?\d+)', l)) for l in re.findall(r'\{ \.range_start[^}]*\}', src)]
    ng = (f['glyph_bitmap']) // 8 if not any(c['unicode_list'] or c['glyph_id_ofs_list'] for c in cm) else None
    dsc = []
    n = (f['glyph_bitmap'] if ng else min(x for x in [f['glyph_bitmap']] + [c['unicode_list'] or 10**9 for c in cm] + [c['glyph_id_ofs_list'] or 10**9 for c in cm])) // 8
    for i in range(n):
        w0, bw, bh, ox, oy = struct.unpack_from('<IBBbb', raw, i * 8)
        dsc.append((w0 & 0xFFFFF, w0 >> 20, bw, bh, ox, oy))
    bmp = raw[f['glyph_bitmap']:]
    kern = None
    if f['kern_classes'] and f.get('class_pair_values'):
        L, R = f['left_class_cnt'], f['right_class_cnt']
        vals = struct.unpack_from('<%db' % (L * R), raw, f['class_pair_values'])
        lm = raw[f['left_class_mapping']:f['left_class_mapping'] + n]
        rm = raw[f['right_class_mapping']:f['right_class_mapping'] + n]
        kern = (L, R, vals, lm, rm, f['kern_scale'])
    return f['line_height'], f['base_line'], cm, dsc, bmp, kern
def load_c(path):
    src = open(path).read()
    bmp = bytes(ints(re.sub(r'/\*.*?\*/', '', arr(src, 'glyph_bitmap'), flags=re.S)))
    dsc = [(a, b, c, d, e, g) for a, b, c, d, e, g in [tuple(int(v) for v in re.findall(r'= (-?\d+)', l)) for l in re.findall(r'\{\.bitmap_index[^}]*\}', src)]]
    cm = []
    for l in re.findall(r'\{\s*\.range_start = [^}]*\}', src, re.S):
        d = dict((k, v) for k, v in re.findall(r'\.(\w+) = ([^,\n]+)', l))
        cm.append({'range_start': int(d['range_start']), 'range_length': int(d['range_length']), 'glyph_id_start': int(d['glyph_id_start']),
                   'list_length': int(d['list_length']), 'type': d['type'].strip(), 'ul': d['unicode_list'].strip(), 'ol': d['glyph_id_ofs_list'].strip()})
    lh = int(re.search(r'\.line_height = (\d+)', src).group(1)); bl = int(re.search(r'\.base_line = (-?\d+)', src).group(1))
    kern = None
    kv = arr(src, 'kern_class_values')
    if kv:
        vals = ints(re.sub(r'/\*.*?\*/', '', kv, flags=re.S))
        lm = bytes(ints(re.sub(r'/\*.*?\*/', '', arr(src, 'kern_left_class_mapping'), flags=re.S)))
        rm = bytes(ints(re.sub(r'/\*.*?\*/', '', arr(src, 'kern_right_class_mapping'), flags=re.S)))
        L = int(re.search(r'\.left_class_cnt\s*=\s*(\d+)', src).group(1)); R = int(re.search(r'\.right_class_cnt\s*=\s*(\d+)', src).group(1))
        ks = int(re.search(r'\.kern_scale = (\d+)', src).group(1))
        kern = (L, R, vals, lm, rm, ks)
    return lh, bl, cm, dsc, bmp, kern
def gid(cm, cp):
    for c in cm:
        if c['range_start'] <= cp < c['range_start'] + c['range_length'] and (c.get('type') in (2, 'LV_FONT_FMT_TXT_CMAP_FORMAT0_TINY')):
            return c['glyph_id_start'] + cp - c['range_start']
    return 0
out = {}
for d in ['std', 'sml', 'lrg']:
    for key, nm in FONTS.items():
        p = D + d + '/lv_font_' + nm + '.c'
        src = open(p).read()
        lh, bl, cm, dsc, bmp, kern = load_lz4(p) if 'lz4FontData' in src else load_c(p)
        cps = list(range(32, 127)) + [0xB0] + list(range(0xC0, 0x100))
        G = {}
        for cp in cps:
            g = gid(cm, cp)
            if not g or g >= len(dsc): continue
            bi, adv, bw, bh, ox, oy = dsc[g]
            nbytes = (bw * bh * 4 + 7) // 8
            G[cp] = [adv, bw, bh, ox, oy, base64.b64encode(bmp[bi:bi + nbytes]).decode(), g]
        K = None
        if kern:
            L, R, vals, lm, rm, ks = kern
            # kerning per pair of characters we keep, in 1/16 px after scale
            K = {}
            for a, ga in G.items():
                for b, gb in G.items():
                    lc, rc = lm[ga[6]], rm[gb[6]]
                    if lc and rc:
                        v = vals[(lc - 1) * R + (rc - 1)]
                        if v: K[chr(a) + chr(b)] = (v * ks) >> 4
        for v in G.values(): v.pop()
        out[d + '.' + key] = {'lh': lh, 'bl': bl, 'g': {str(k): v for k, v in G.items()}, 'k': K}
        def width(t):
            w = 0
            for i, ch in enumerate(t):
                gg = G.get(ord(ch)); 
                if not gg: continue
                a = gg[0] + ((K or {}).get(t[i:i+2], 0) if i + 1 < len(t) else 0)
                w += (a + 8) >> 4
            return w
        print(d, key, 'line', lh, 'base', bl, 'SIG', width('MW1_%'), 'glyphs', len(G), 'kern', len(K or {}))
json.dump(out, open('tools/fonts.json', 'w'), separators=(',', ':'))
