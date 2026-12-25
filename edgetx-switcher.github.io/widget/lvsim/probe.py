import subprocess, sys
W, H = 480, 320
def render(cmds, bg=None):
    open('/tmp/bg.raw', 'wb').write(bg or bytes(W * H * 3))
    subprocess.run(['./render', '/tmp/bg.raw', '/tmp/out.raw'], input='\n'.join(cmds) + '\n', text=True, check=True)
    return open('/tmp/out.raw', 'rb').read()
def bbox(raw, thr=1):
    xs = []; ys = []
    for y in range(H):
        row = raw[y * W * 3:(y + 1) * W * 3]
        for x in range(W):
            if row[x * 3] >= thr:
                xs.append(x); ys.append(y)
    return (min(xs), min(ys), max(xs), max(ys)) if xs else None
def dump(raw, x0, y0, x1, y1):
    for y in range(y0, y1 + 1):
        print('%3d ' % y + ''.join('%x' % (raw[(y * W + x) * 3] >> 4) if raw[(y * W + x) * 3] else '.' for x in range(x0, x1 + 1)))
if __name__ == '__main__':
    for name, a0, a1 in (('haut-gauche', 270, 360), ('bas-gauche', 180, 270), ('haut-droit', 0, 90), ('bas-droit', 90, 180), ('demi gauche', 180, 360), ('demi droit', 0, 180)):
        raw = render(['A 100 100 25 27 %d %d 255 255 255' % (a0, a1)])
        print(name, 'anneau r=27 centre 100,100 -> pixels', bbox(raw), ' (pleins >=250 :', bbox(raw, 250), ')')
    raw = render(['A 100 100 0 27 270 360 255 255 255'])
    print('part haut-gauche', bbox(raw), bbox(raw, 250))
    raw = render(['A 100 100 25 27 180 360 255 255 255'])
    dump(raw, 70, 70, 102, 130)
