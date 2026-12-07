"""Le fichier converti au format 0.8.0 donne exactement les reglages de l'ancien (1.7.1)."""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
import harness
MAPV = {'MEMOIRE': 'MEMORY', 'DEFAUT': 'DEFAULT', 'FOND': 'FILL', 'CADRE': 'FRAME', 'NON': 'NONE', 'EXCLU': 'EXCLUSIVE'}

def lua2py(v, depth=0):
    import lupa
    if depth > 6: return '...'
    if lupa.lua53.lua_type(v) == 'table':
        return {k: lua2py(x, depth + 1) for k, x in v.items()}
    return v

def snap(sd):
    R = harness.Radio(sd, 'TinyWhoop', 'tx15')
    harness.use_fontset('std')
    S = harness.LuaState(R, with_lcd=True)
    lib = S.load('/SCRIPTS/SWPAGE/swlib.lua')
    cfg, err = lib.load()
    assert cfg is not None, err
    out = {}
    for k in ('prev', 'next', 'counter', 'sounds', 'mute', 'annPage', 'start', 'hl', 'digit', 'shadow', 'empty',
              'annDelay', 'annDelayPage', 'nstatus', 'prevIdx', 'nextIdx', 'muteIdx'):
        v = cfg[k]
        out[k] = MAPV.get(v, v)
    out['ledOff'] = list(cfg.ledOff.values())
    pages = []
    for pi in range(1, len(cfg.pages) + 1):
        pg = cfg.pages[pi]
        bl = []
        for i in range(1, 7):
            b = pg.btn[i]
            if b is None:
                bl.append(None); continue
            d = {k: b[k] for k in ('name', 'label', 'labelOff', 'snd', 'sndOff', 'def', 'offShow', 'bOn', 'bOff', 'bLow', 'single')}
            d['onC'] = list(b.onC.values()); d['offC'] = list(b.offC.values())
            d['outs'] = [dict(o) for o in b.outs.values()]
            d['grp'] = (MAPV.get(b.grp.kind, b.grp.kind), [m.name for m in b.grp.m.values()]) if b.grp else None
            bl.append(d)
        pages.append((pg.name, pg.sound, bl))
    out['pages'] = pages
    st = {}
    for n in range(1, 13):
        c = cfg.status[n]
        if c:
            st[n] = (c.ch, [(v.v, v.txt, MAPV.get(v.mode, v.mode), list(v.col.values()), v.bOn, v.bOff) for v in c.vals.values()])
    out['status'] = st
    return out

a = snap('/tmp/bak_v171/sd')
b = snap(_os.path.join(_W, 'sd'))
diff = [k for k in a if a[k] != b[k]]
print('reglages identiques' if not diff else 'DIFFERENCES : %s' % diff)
for k in diff:
    print(k, a[k], b[k], sep='\n  ')
