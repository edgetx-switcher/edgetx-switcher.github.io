"""Dessin retenu : une imitation des objets LVGL que les widgets Lua d'EdgeTX 2.12.5 posent a l'ecran (lua_lvgl_widget.cpp), et la
comparaison avec le dessin classique. A chaque affichage du widget classique, un deuxieme widget, en dessin retenu, est rafraichi au
meme instant : ce que l'ecran garde doit etre, dessin par dessin et dans le meme ordre, ce que le classique vient de dessiner.

Regles du firmware reproduites : l'ordre d'affichage est celui de la creation ; set() ne change que la place, la taille, la couleur, le
texte et la police (ni l'epaisseur, ni les angles, ni l'arrondi) ; un triangle modifie repasse au premier plan (interdit ici) ; un arc
se modifie avec sa place et son rayon ensemble ; une taille nulle voudrait dire "au contenu" ; une boite ou un rectangle cree en plein
ecran prend le toucher (interdit, sauf une boite au coin du widget)."""
import weakref

STAT = {'frames': 0, 'calm': 0, 'max': 0, 'rest': 0, 'objects': 0, 'clears': 0, 'turns': {}, 'worst': 0}
FORBID = {'thickness', 'filled', 'rounded', 'startAngle', 'endAngle', 'pts', 'opacity', 'bgOpacity'}


class Obj:
    __slots__ = ('kind', 'p', 'on', 'kids', 'dead', 'up')

    def __init__(self, kind, p, up=None):
        self.kind, self.p, self.on, self.kids, self.dead, self.up = kind, p, True, [], False, up

    alone = property(lambda self: self.up is not None and self.up.kids == [self])


class Screen:
    """Objets d'un widget."""

    def __init__(self, state):
        self.state, self.root, self.full, self.clears, self.made, self.sets, self.own = state, [], False, 0, 0, 0, 0

    def install(self):
        lua = self.state.lua
        g = lua.globals()
        g.PYLV = self.call
        lua.execute('''
            local call = PYLV PYLV = nil
            local mt = {}
            mt.__index = { set = function(o, t) call("set", o.id, t) end, show = function(o) call("show", o.id) end, hide = function(o) call("hide", o.id) end }
            lvgl = {}
            for _, k in ipairs({ "box", "rectangle", "arc", "label", "triangle", "hline", "vline" }) do
              lvgl[k] = function(a, b)
                if b == nil then return setmetatable({ id = call("new", k, nil, a) }, mt) end
                return setmetatable({ id = call("new", k, a.id, b) }, mt)
              end
            end
            lvgl.clear = function(o) assert(o == nil, "clear(objet) n'est pas employe") call("clear") end''')

    def call(self, op, *a):
        self.own += 11 if op == 'new' else 5         # instructions de cette imitation (du C sur la radio)
        if op == 'clear':
            for o in self.root:
                self.kill(o)
            self.root, self.clears = [], self.clears + 1
            return None
        if op == 'new':
            kind, parent, t = a
            p = {str(k): v for k, v in t.items()}
            if self.full:        # prend le toucher : seule une boite posee au coin du widget donne les bonnes coordonnees
                assert kind != 'rectangle' and (kind != 'box' or (t['x'], t['y']) == (0, 0)), 'cree en plein ecran : %s' % kind
            for k in ('x', 'y', 'w', 'h', 'radius', 'color', 'font', 'startAngle', 'endAngle', 'thickness'):
                assert k not in p or isinstance(p[k], int), (kind, k, p[k])
            if kind == 'triangle':
                p['pts'] = [int(v) for q in t['pts'].values() for v in q.values()]
            if kind == 'arc':
                assert p['radius'] >= p['thickness'] > 0 and p['bgOpacity'] == 0, p
            o = Obj(kind, p, parent)
            assert parent is None or not parent.dead, 'parent detruit'
            (self.root if parent is None else parent.kids).append(o)
            self.made += 1
            self.size(o)
            return o
        o = a[0]
        assert not o.dead, 'objet detruit'
        if op == 'show':
            o.on = True
        elif op == 'hide':
            o.on = False
        else:
            p = {str(k): v for k, v in a[1].items()}
            assert not FORBID - ({'pts'} if o.kind == 'triangle' else set()) & set(p), ('sans effet sur la radio', p)
            if o.kind == 'triangle':
                p['pts'] = [int(v) for q in a[1]['pts'].values() for v in q.values()]
            assert o.kind != 'triangle' or o.alone, 'un triangle modifie repasse au premier plan'
            assert o.kind != 'arc' or {'x', 'y', 'radius'} <= set(p), p
            for k in ('x', 'y', 'w', 'h', 'radius', 'color', 'font'):
                assert k not in p or isinstance(p[k], int), (o.kind, k, p[k])
            o.p.update(p)
            self.sets += 1
            self.size(o)
        return None

    def size(self, o):
        if o.kind in ('box', 'rectangle', 'hline', 'vline'):
            assert o.p['w'] > 0 and o.p['h'] > 0, o.p

    def kill(self, o):
        o.dead = True
        for k in o.kids:
            self.kill(k)

    def flat(self):
        from harness import FONTS
        out = []

        def go(l, dx, dy):
            for o in l:
                if not o.on:
                    continue
                p, k = o.p, o.kind
                x, y = p.get('x', 0) + dx, p.get('y', 0) + dy
                if k == 'box':
                    n = len(out)
                    go(o.kids, x, y)
                    # LVGL coupe ce qui sort d'une boite : un dessin entierement au-dehors est perdu
                    for d in out[n:]:
                        if d[0] in ('fill', 'text'):
                            dw, dh = d[3:5] if d[0] == 'fill' else (99, FONTS[(d[4] >> 8) & 15][2])
                            if d[1] >= x + p['w'] or d[2] >= y + p['h'] or d[1] + dw <= x or d[2] + dh <= y:
                                out.append(('perdu',) + d)
                elif k == 'rectangle' and p.get('filled'):
                    if p.get('rounded'):
                        r = (p['w'] - 1) // 2
                        out.append(('disc', x + r, y + r, r, p['color']))
                    else:
                        out.append(('fill', x, y, p['w'], p['h'], p['color']))
                elif k == 'rectangle':
                    out.extend(frame(x, y, p['w'], p['h'], p['color'], p['thickness']))
                elif k == 'hline' and p.get('rounded'):       # deux traits aux bouts ronds, l'un sous l'autre : un disque
                    d = ('cap', x, y, p['w'], p['h'], p['color'])
                    if out and out[-1] == ('cap', x, y - 1) + d[3:] and p['w'] == 1 and p['h'] % 2 == 0:
                        out[-1] = ('disc', x, y - 1, p['h'] // 2, p['color'])
                    else:
                        out.append(d)
                elif k == 'hline':
                    out.append(('fill', x, y - p['h'] // 2, p['w'], p['h'], p['color']))
                elif k == 'vline':
                    out.append(('fill', x - p['w'] // 2, y, p['w'], p['h'], p['color']))
                elif k == 'arc':
                    out.append(('annulus', x, y, p['radius'] - p['thickness'], p['radius'], (p['startAngle'] + 90) % 360, (p['endAngle'] + 90) % 360, p['color']))
                elif k == 'triangle':
                    q = p['pts']
                    out.append(('tri', q[0] + dx, q[1] + dy, q[2] + dx, q[3] + dy, q[4] + dx, q[5] + dy, p['color']))
                elif k == 'label':
                    out.append(('text', x, y, p['text'], p['font'] + p['color']))
        go(self.root, 0, 0)
        return out


def frame(x, y, w, h, c, t):
    return [('fill', x, y, t, h, c), ('fill', x + w - t, y, t, h, c), ('fill', x, y, w, t, c), ('fill', x, y + h - t, w, t, c)]


def lines(st, x, y, w, h, txt, flags):
    """lcd.drawTextLines du firmware (BitmapBuffer::drawTextLines), mot par mot."""
    from harness import FONTS
    i = (flags >> 8) & 15
    line, width, out, left, k, n = FONTS[i][2] - 2, st._lv[i].width, [], x, 0, len(txt)
    top = y
    while True:
        e = k
        while e < n and txt[e] not in '-/:({[ \n':
            e += 1
        if e < n and txt[e] in '-/:({[':
            e += 1
        word = txt[k:e]
        ww = width(word) if word else 0
        if x + ww > left + w and x > left:
            x, y = left, y + line
        if y + line > top + h:
            return out
        if word:
            out.append(('text', x, y, word, flags))
        x += ww
        c = txt[e] if e < n else ''
        if c == '':
            return out
        if c == '\n':
            x, y, e = left, y + line, e + 1
        elif c == ' ':
            x, e = x + width(' '), e + 1
        k = e


def classic(st, draw):
    out = []
    for d in draw:
        if d[0] == 'fill':
            if d[3] > 0 and d[4] > 0:
                out.append(d)
        elif d[0] == 'rect':
            out.extend(frame(d[1], d[2], d[3], d[4], d[5], d[6]))
        elif d[0] == 'lines':
            out.extend(lines(st, *d[1:5], d[7], d[6]))
        elif d[0] == 'annulus':
            a0, a1 = d[5] % 360, d[6] % 360
            out.append(d[:5] + (a0, a1, d[7]))
        elif d[0] == 'text':
            if d[3] != '':
                out.append(d)
        else:
            out.append(d)
    return out


class Twin:
    """Module du widget classique, double d'un widget en dessin retenu."""

    def __init__(self, state, mod, path):
        from harness import LuaState, use_fontset, FSET
        self.state, self.mod, self.name, self.options = state, mod, mod.name, mod.options
        now = FSET[0]
        use_fontset(state.fset)
        self.st = LuaState(state.radio, with_lcd=True, shadow=True)
        use_fontset(now)
        self.scr = Screen(self.st)
        self.scr.install()
        here, there = state.lua.globals(), self.st.lua.globals()
        there.lcd.sizeText = here.lcd.sizeText        # meme mesure des textes, et memes manques, que l'etat du classique
        if here.getShmVar is None:
            there.getShmVar = None
        self.st.lua.execute('setShmVar = function() end playHaptic = function() end')
        self.m = self.st.load(path)
        assert self.m.useLvgl is True and not mod.useLvgl
        self.page = path.endswith('/SwPage/main.lua')
        self.background = mod.background

    def copy(self, t):
        return None if t is None else self.st.lua.table(**{str(k): v for k, v in t.items()}) if hasattr(t, 'items') else t

    def create(self, zone, options=None):
        w = self.mod.create(zone, options)
        self.live, self.prev = True, None
        self.scr.root = []                            # chaque widget a son propre ecran
        self.zone = self.copy(zone)
        self.src = zone
        self.sw = self.m.create(self.zone, None)
        return w

    def sync(self):
        for k, v in self.src.items():
            self.zone[k] = v

    def update(self, w, options=None):
        self.mod.update(w, options)
        self.sync()
        self.m.update(self.sw, None)

    def refresh(self, w, event=None, touch=None):
        n = len(self.state.draw)
        r = self.mod.refresh(w, event, touch)
        want = classic(self.state, self.state.draw[n:])
        self.sync()
        if self.page:
            self.sw['tBar'] = None                    # la barre du haut, relue 5 fois par seconde, l'est ici a chaque fois
        self.scr.full = event is not None
        made, sets, before = self.scr.made, self.scr.sets, self.prev
        top = 0
        for turn in range(1, 13):
            self.scr.own = 0
            # un evenement n'arrive qu'une fois : les appels qui suivent (page composee en plusieurs fois) n'en ont pas
            _, c = self.st.count(self.m.refresh, self.sw, event if turn == 1 else event and 0, self.copy(touch) if turn == 1 else None)
            c -= self.scr.own
            top = max(top, c)
            assert c < 18000, ('trop long pour un appel', c)
            got = self.scr.flat()
            if got == want:
                break
            if self.page and w.cfg is not None and w.err is None and (w.S is None or w.pre is None or w.pre <= len(w.cfg.pages) + 1 or w.pq is not None or not want):
                # le classique calcule sa mise en page et n'affiche rien (ou un seul message bref) : le dessin retenu garde l'image
                # d'avant, ou montre deja la suivante ; rien ne doit rester quand le moteur n'a pas encore de page
                assert self.state.radio.shm[14] % 16 or not got or got[0][1:5] == (0, 0, self.zone.w, self.zone.h), report(want, got)
                break
            # une page tres chargee, a son premier affichage, est composee en plusieurs appels
            assert turn < 12, report(want, got)
        STAT['turns'][turn] = STAT['turns'].get(turn, 0) + 1
        c = top
        STAT['frames'] += 1
        STAT['max'] = max(STAT['max'], c)
        STAT['objects'] = max(STAT['objects'], self.scr.made)
        STAT['clears'] = max(STAT['clears'], self.scr.clears)
        if made == self.scr.made and sets == self.scr.sets:
            STAT['calm'] += 1
            STAT['rest'] += c
        self.prev = got
        return r


def report(want, got):
    t = ' '.join(d[3] for d in got if d[0] == 'text')
    if t.startswith('SwPage'):
        return 'message du dessin retenu : ' + t
    i = next((i for i, (a, b) in enumerate(zip(want, got)) if a != b), min(len(want), len(got)))
    return 'classique %d dessins, retenu %d ; premier ecart au rang %d : %r / %r' % (len(want), len(got), i, want[i:i + 2], got[i:i + 2])


def stats():
    s = STAT
    return 'dessin retenu : %d affichages identiques, dont %d sans rien toucher (%d instructions en moyenne), %d au pire, %d objets au plus, %d remises a neuf, appels par image %r' % (
        s['frames'], s['calm'], s['rest'] / max(1, s['calm']), s['max'], s['objects'], s['clears'], dict(sorted(s['turns'].items())))
