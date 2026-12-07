# Ecarts reels (pixels) entre l'encre du texte et le trait le plus proche, a gauche et a droite
import sys, render
from PIL import Image
base = open('../sd/SCRIPTS/SWPAGE/TinyWhoop.txt', encoding='utf-8').read()
head = base[:base.index('\n[PAGE]\n') + 1].replace('SHADOW        = YES', 'SHADOW        = NO')
def run(words, press, name):
    cfg = head + "[PAGE]\nGROUP = SW4 SW5 SW6 : EXCLUSIVE\n" + ''.join(
        'SW%d = s%d, %s, -, RED\n' % (i + 1, i, w) for i, w in enumerate(words))
    im = render.screen(cfg, press, '', {})
    im.crop((0, 40, 480, 170)).resize((960, 260), Image.NEAREST).save('../out/%s.png' % name)
    px = im.load()
    white = lambda p: p[0] > 200 and p[1] > 200 and p[2] > 200
    line = lambda p: (max(p) < 40) or (max(p) > 200 and min(p) < 60)
    out = []
    for k in range(6):
        xa = 54 + (k % 3) * 142; xb = xa + 142 if k % 3 < 2 else 480; ya = 45 + (k // 3) * 54
        gl = gr = 99
        for y in range(ya + 6, ya + 48):
            xs = [x for x in range(xa, xb) if white(px[x, y])]
            if not xs: continue
            l, r = min(xs), max(xs)
            bl = [x for x in range(xa - 3, l) if line(px[x, y])]
            br = [x for x in range(r + 1, min(xb + 3, 480)) if line(px[x, y])]
            if bl: gl = min(gl, l - max(bl) - 1)
            if br: gr = min(gr, min(br) - r - 1)
        out.append('%s %d/%d' % (words[k], gl, gr))
    print(name, ' | '.join(out))
run(['SEUL_OFF', 'AUDIO_ON', 'FASTM_ON', 'MDV_ANGL', 'FASTM_ON', 'MDV_ANGL'], [5], 'gaps1')
run(['MDV_ANGL', 'PCENT_1', 'WWWWWWW', 'PCENT_1', 'FM-1', 'MODEV_3'], [], 'gaps2')
run(['FASTM_ON', 'AUDIO_ON', 'SEUL_OFF', 'MDV_ANGL', 'MDV_ANGL', 'MDV_ANGL'], [], 'gaps3')
run(['FASTM_ON', 'AUDIO_ON', 'SEUL_OFF', 'PCENT_1', 'PCENT_2', 'PCENT_3'], [], 'gaps4')
