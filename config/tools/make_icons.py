# Icons of the installable app (tools/app_template/icon-*.png): blue tile, radio screen, six buttons
import pathlib
from PIL import Image, ImageDraw
OUT = pathlib.Path(__file__).resolve().parent / 'app_template'
def icon(n, path, maskable=False):
    S = n * 4; im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    pad = 0 if maskable else int(S * .04)
    d.rounded_rectangle([pad, pad, S - pad, S - pad], radius=0 if maskable else int(S * .2), fill=(21, 101, 192, 255))
    m = int(S * .2); x0, y0, x1, y1 = m, int(S * .22), S - m, int(S * .78)
    d.rounded_rectangle([x0, y0, x1, y1], radius=int(S * .05), fill=(16, 21, 28, 255))
    cw = (x1 - x0) / 3; ch = (y1 - y0) * 0.30
    for r in range(2):
        for c in range(3):
            cx0 = x0 + c * cw + S * .02; cy0 = y0 + S * .04 + r * (ch + S * .025)
            col = (255, 255, 255, 255) if (r, c) != (0, 0) else (245, 158, 11, 255)
            d.rounded_rectangle([cx0, cy0, cx0 + cw - S * .04, cy0 + ch], radius=int(ch * .45), outline=col, width=max(2, int(S * .018)))
    d.rectangle([x0 + S * .02, y1 - S * .12, x1 - S * .02, y1 - S * .03], fill=(0, 150, 60, 255))
    im.resize((n, n), Image.LANCZOS).save(path)
icon(192, OUT / 'icon-192.png'); icon(512, OUT / 'icon-512.png'); icon(512, OUT / 'icon-maskable.png', True)
print('icons written in', OUT)
