"""Banc de test : simule les API EdgeTX 2.12 (Lua 5.3) utilisees par SwPage.

Deux etats Lua separes comme sur la radio : scripts de fonction (moteur) et widgets.
"""
import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
import os
import lupa.lua53 as lua53

L1 = 'latin-1'
CHAR_UP = b"\xc2\x82".decode(L1)
CHAR_DOWN = b"\xc2\x83".decode(L1)

FONT_STD, FONT_BOLD, FONT_XXS, FONT_XS, FONT_L, FONT_XL, FONT_XXL, FONT_LXL = range(8)
ROBOTO = _os.path.join(_ETX, 'radio/src/fonts/Roboto/')+'/'
_R, _B = 'Roboto-Regular.ttf', 'Roboto-Bold.ttf'
# Les trois jeux de polices d'EdgeTX 2.12.5 (fonts/lvgl/<jeu>, tailles de make_fonts.sh) :
#   std : ecrans 480x272, 480x320, 320x480      sml : 320x240      lrg : 800x480
# index -> (fichier ttf, taille px, line_height, base_line)
FONTSETS = {
    'std': {FONT_STD: (_R, 16, 21, 5), FONT_BOLD: (_B, 16, 20, 4), FONT_XXS: (_R, 9, 12, 3), FONT_XS: (_R, 13, 17, 4),
            FONT_L: (_R, 24, 29, 6), FONT_XL: (_B, 32, 40, 9), FONT_XXL: (_B, 64, 69, 15), FONT_LXL: (_B, 48, 51, 11)},
    'sml': {FONT_STD: (_R, 13, 17, 4), FONT_BOLD: (_B, 13, 17, 4), FONT_XXS: (_R, 8, 10, 2), FONT_XS: (_R, 10, 14, 3),
            FONT_L: (_R, 19, 23, 5), FONT_XL: (_B, 25, 33, 7), FONT_XXL: (_B, 50, 54, 12), FONT_LXL: (_B, 38, 42, 9)},
    'lrg': {FONT_STD: (_R, 22, 27, 6), FONT_BOLD: (_B, 22, 27, 6), FONT_XXS: (_R, 12, 17, 4), FONT_XS: (_R, 18, 23, 5),
            FONT_L: (_R, 33, 42, 9), FONT_XL: (_B, 44, 55, 12), FONT_XXL: (_B, 88, 93, 20), FONT_LXL: (_B, 66, 71, 15)},
}
FONTS = dict(FONTSETS['std'])          # jeu courant (modifie sur place par use_fontset)
FSET = ['std']


TWIN = [_os.environ.get('TWIN', '1') != '0']      # chaque affichage du widget est aussi verifie en dessin retenu


def use_fontset(name):
    """Choisit le jeu de polices des prochains etats Lua crees (FONTS est mis a jour sur place)."""
    FONTS.clear()
    FONTS.update(FONTSETS[name])
    FSET[0] = name


# Profils de radio : ce qui change d'une radio couleur a l'autre pour SwPage (code source d'EdgeTX 2.12.5,
# GX10 : branche principale). zone = zone d'un ecran "1 x 1" avec barre de titre (hauteur de la barre : 45 px,
# 36 px en 320x240, 62 px en 800x480).
PROFILES = {
    #                 ecran       polices  zone         boutons de fonction, LEDs RGB, selecteur 6 positions, VG
    'tx15':     dict(lcd=(480, 320), fset='std', zone=(480, 275), cfs=6, rgb=True, multipos=[], gv=15),
    'gx15':     dict(lcd=(480, 320), fset='std', zone=(480, 275), cfs=6, rgb=True, multipos=[], gv=15),
    't15':      dict(lcd=(480, 320), fset='std', zone=(480, 275), cfs=6, rgb=False, multipos=[], gv=9),
    'tx16s':    dict(lcd=(480, 272), fset='std', zone=(480, 227), cfs=0, rgb=False, multipos=['6POS'], gv=9),
    't18h7':    dict(lcd=(480, 272), fset='std', zone=(480, 227), cfs=6, rgb=True, multipos=[], gv=15),
    'x10':      dict(lcd=(480, 272), fset='std', zone=(480, 227), cfs=0, rgb=False, multipos=['6POS'], gv=9),
    'c14':      dict(lcd=(480, 272), fset='std', zone=(480, 227), cfs=0, rgb=False, multipos=[], gv=15),
    'pl18':     dict(lcd=(480, 320), fset='std', zone=(480, 275), cfs=0, rgb=False, multipos=[], gv=9),
    'el18':     dict(lcd=(320, 480), fset='std', zone=(320, 435), cfs=0, rgb=False, multipos=[], gv=9),
    'pa01':     dict(lcd=(320, 240), fset='sml', zone=(320, 204), cfs=4, rgb=True, multipos=[], gv=15),
    'gx10':     dict(lcd=(320, 240), fset='sml', zone=(320, 204), cfs=6, rgb=True, multipos=[], gv=15),
    'v12':      dict(lcd=(320, 240), fset='sml', zone=(320, 204), cfs=6, rgb=True, multipos=[], gv=15),
    'tx16smk3': dict(lcd=(800, 480), fset='lrg', zone=(800, 418), cfs=6, rgb=True, multipos=[], gv=15),
}


def plain(s):
    """Texte ecrit par Lua (octets UTF-8 recus en latin-1) -> texte sans accents, pour comparer les messages."""
    import unicodedata
    try:
        u = s.encode(L1).decode('utf-8')
    except UnicodeError:
        return s
    return ''.join(c for c in unicodedata.normalize('NFD', u) if unicodedata.category(c) != 'Mn')



def message_of(draw):
    """Le message affiche a la place des boutons (main.lua, compose) : un fond, une barre a gauche, un titre et ses lignes.
    Texte sans accents, ses lignes separees par une espace ; '' si les dessins ne sont pas ceux d'un message."""
    d = [x for x in draw if not (x[0] == 'fill' and (x[3] < 1 or x[4] < 1))]
    if len(d) < 2 or d[0][0] != 'fill' or d[0][1:3] != (0, 0) or d[1][0] != 'fill' or d[1][1:4] != (0, 0, 5) or d[1][4] != d[0][4]:
        return ''
    if any(x[0] != 'text' for x in d[2:]):
        return ''
    return ' '.join(plain(x[3]) for x in d[2:]) or '(vide)'


def rgbflag(r, g, b):
    return (((r >> 3) << 11 | (g >> 2) << 5 | (b >> 3)) << 16) | 0x8000


def flag2rgb(flags):
    c = (flags >> 16) & 0xFFFF
    r, g, b = (c >> 11) & 31, (c >> 5) & 63, c & 31
    return (r * 255 // 31, g * 255 // 63, b * 255 // 31)


class Radio:
    """Etat simule de la radio (partage par les deux etats Lua).

    Positions d'inters dans l'ordre du firmware : inters physiques et boutons de fonction (3 positions
    chacun), positions des selecteurs, trims, inters logiques. Comme le firmware : getSwitchIndex trouve
    un nom meme si la position est indisponible ; getSwitchValue / getSwitchName rendent alors nil.
    """

    def __init__(self, sdroot, model='TinyWhoop', profile='tx15', trims=('Rud', 'Ele', 'Thr', 'Ail'),
                 stick_mode=2, cfs_types=None, switch_info=True, has_stick_mode=True, phys_types=None):
        prof = dict(PROFILES[profile]) if isinstance(profile, str) else dict(profile)
        self.profile = prof
        self.sd = sdroot
        self.model = model
        self.t = 1000                      # getTime(), unites de 10 ms
        self.names = {}                    # nom d'inter (majuscules) -> index
        self.sw = {}                       # index -> bool
        self.avail = {}                    # index -> position disponible
        self.posname = {}                  # index -> nom affiche
        self.stick_mode = stick_mode
        self.has_switch_info = switch_info
        self.has_stick_mode = has_stick_mode
        self.rgb = prof['rgb']
        self.ncfs = prof['cfs']
        # type des boutons de fonction : 0 = aucun (desactive), 1 = momentane, 2 = 2POS (a memoire)
        self.cfs_type = list(cfs_types or [2] * self.ncfs)
        # type des inters physiques (getSwitchInfo) : 3 positions, sauf SF momentane (Toggle) comme sur la TX15
        self.phys_type = dict(phys_types if phys_types is not None else {'SF': 1})
        self.switch_no = {}                # nom de l'inter (SA, SW1...) -> numero d'inter
        idx = 1

        def add(name, avail=True):
            nonlocal idx
            if name is not None:
                self.names[name.upper()] = idx
                self.posname[idx] = name
            self.sw[idx] = False
            self.avail[idx] = bool(avail) and name is not None
            idx += 1

        no = 0
        for s in 'ABCDEF':
            self.switch_no['S' + s] = no; no += 1
            for pos in (CHAR_UP, '-', CHAR_DOWN):
                add('S' + s + pos)
        for i in range(1, self.ncfs + 1):
            self.switch_no['SW%d' % i] = no; no += 1
            on = self.cfs_type[i - 1] != 0
            add('SW%d%s' % (i, CHAR_UP), on)
            add(None)                                   # pas de position milieu sur un inter 2 positions
            add('SW%d%s' % (i, CHAR_DOWN), on)
        self.nswitches = no
        # selecteurs multi-positions : 2 potentiometres x 6 positions, disponibles s'ils sont configures ainsi
        mp = list(prof['multipos'])
        for k, lab in enumerate((mp + ['S1', 'S2'])[:2]):
            for n in range(1, 7):
                add('%s%d' % (lab, n), k < len(mp))
        # trims : 6 emplacements, les 4 des manches disponibles ("T5", "T6" : trims auxiliaires absents)
        for k, lab in enumerate(list(trims) + ['T5', 'T6']):
            for sg in '-+':
                add(lab + sg, k < 4)
        self.ls_first = idx
        for i in range(64):
            self.names['L%02d' % (i + 1)] = idx + i
            self.posname[idx + i] = 'L%02d' % (i + 1)
        self.ls = [False] * 64
        self.ls_sticky = [True] * 64
        self.ls_persist = [False] * 64     # case "Persistant" des inters logiques
        self.buf = []                      # tampon setStickySwitch (8 messages)
        self.buf_full_count = 0
        self.maxgv = prof['gv']            # nombre de variables globales de la radio (15 sur STM32H7, 9 sinon)
        self.gv = [0] * 15
        self.gv_writes = 0
        self.shm = [0] * 16
        self.leds = {}
        self.led_calls = 0
        self.sounds = []
        self.files_written = {}

    # --- entrees physiques ---
    def set_sw(self, name, val):
        self.sw[self.names[name.upper()]] = val

    def get_sw(self, name):
        return self.sw[self.names[name.upper()]]

    def push(self, n):
        """Appui sur le bouton SWn configure en 2POS : l'etat memorise bascule."""
        k = 'SW%d%s' % (n, CHAR_DOWN)
        self.set_sw(k, not self.get_sw(k))

    def hold(self, n, down):
        """Bouton SWn momentane : actif tant qu'il est enfonce."""
        self.set_sw('SW%d%s' % (n, CHAR_DOWN), down)

    def select(self, label, n):
        """Selecteur multi-positions : la position n devient la seule active."""
        for k in range(1, 7):
            self.set_sw('%s%d' % (label, k), k == n)

    def tick100(self):
        """Tick 100 ms du firmware : lit le tampon des inters bistables."""
        for (i, v) in self.buf:
            if self.ls_sticky[i]:
                self.ls[i] = v
        self.buf = []


class LuaState:
    def __init__(self, radio, with_lcd=False, shadow=False):
        self.radio, self.shadow = radio, shadow     # shadow : etat du widget en dessin retenu (voir lvfake.py)
        self.lua = lua53.LuaRuntime(encoding=L1, unpack_returned_tuples=True)
        self.draw = []                    # appels lcd enregistres
        self.img = None                   # cible PIL facultative
        # compteur d'instructions (la bibliotheque debug n'existe pas sur la radio : on la retire ensuite)
        self._runner = self.lua.eval('''(function()
            local sethook, pack, unpack, pc = debug.sethook, table.pack, table.unpack, pcall
            return function(f, ...)
                local c = 0
                sethook(function() c = c + 1 end, "", 1)
                local r = pack(pc(f, ...))
                sethook()
                return c, unpack(r, 1, r.n)
            end
        end)()''')
        # comme sur la radio : pas de methodes sur les chaines ("x"):upper(), ni coroutine/os/debug/utf8/require
        self.lua.execute('getmetatable("").__index = nil; coroutine = nil; os = nil; debug = nil; utf8 = nil; '
                         'package = nil; require = nil; dofile = nil; loadfile = nil')
        self._install(with_lcd)

    def _path(self, p):
        return os.path.join(self.radio.sd, p.lstrip('/'))

    def _install(self, with_lcd):
        R, lua = self.radio, self.lua
        g = lua.globals()
        g.CHAR_UP, g.CHAR_DOWN = CHAR_UP, CHAR_DOWN
        g.LCD_W, g.LCD_H = R.profile['lcd']
        g.getTime = lambda: R.t
        g.MIXSRC_CH1 = 5000
        R.ch = getattr(R, 'ch', [0] * 32)
        # valeurs par nom (mode tactile : barre du haut, trims) : tension radio, trims (8 x valeur), capteurs
        R.txv = getattr(R, 'txv', 7.9)
        R.trim = getattr(R, 'trim', {'trim-rud': 0, 'trim-ele': 0, 'trim-thr': 0, 'trim-ail': 0})
        R.tele = getattr(R, 'tele', {})

        R.six = getattr(R, 'six', None)          # selecteur 6 positions (TX16S...) : valeur -1024..1024, ou absent
        def getValue(i):
            if i == 9000 or (isinstance(i, str) and i.lower() == '6pos'):
                return R.six
            if isinstance(i, (int, float)):
                return R.ch[int(i) - 5000]
            if i == 'tx-voltage':
                return R.txv
            if i in R.trim:
                return R.trim[i] * 8
            return R.tele.get(i)
        g.getValue = getValue
        UNIT = {'RQly': 13, '1RSS': 29, 'RxBt': 1, 'Curr': 2}
        # capteurs : numero 6000 + rang ; R.sensors = capteurs du modele (meme sans valeur recue), R.old = valeurs perdues
        R.sensors = getattr(R, 'sensors', [])
        R.old = getattr(R, 'old', set())

        def sensor_id(n):
            if n in R.tele and n not in R.sensors:
                R.sensors.append(n)
            return 6000 + R.sensors.index(n) if n in R.sensors else None
        g.getFieldInfo = lambda n: (lua.table(name=n, id=9000, unit=0) if (str(n).lower() == '6pos' and R.six is not None)
                                    else lua.table(name=n, id=sensor_id(n), unit=UNIT.get(n, 0)) if sensor_id(n) else None)

        def getSourceValue(i):
            # comme luaGetSourceValue : rien si la valeur n'a jamais ete recue, sinon valeur, en cours, fraiche
            if isinstance(i, (int, float)) and i >= 6000 and i < 9000:
                n = R.sensors[int(i) - 6000]
                if n not in R.tele:
                    return None
                return R.tele[n], n not in R.old, n not in R.old
            return getValue(i), True, True
        g.getSourceValue = getSourceValue
        R.tones = getattr(R, 'tones', [])
        g.playTone = lambda f, d, p, fl=0, inc=0, vol=None: R.tones.append((f, d))
        g.getDateTime = lambda: lua.table(year=2026, mon=12, day=5, hour=18, min=42, sec=7)
        g.getGeneralSettings = lambda: lua.table(battMin=6.4, battMax=8.4)
        R.rssi = getattr(R, 'rssi', 87)
        g.getRSSI = lambda: (R.rssi, 45, 42)
        R.haptics = []
        g.playHaptic = lambda d, p=0, f=0: R.haptics.append(d)
        for k, v in (('EVT_TOUCH_FIRST', 0x1001), ('EVT_TOUCH_BREAK', 0x1002), ('EVT_TOUCH_SLIDE', 0x1003),
                     ('EVT_TOUCH_TAP', 0x1004), ('EVT_VIRTUAL_NEXT_PAGE', 0x201), ('EVT_VIRTUAL_PREV_PAGE', 0x202),
                     ('EVT_VIRTUAL_NEXT', 0x203), ('EVT_VIRTUAL_PREV', 0x204), ('EVT_SYS_FIRST', 0x205),
                     ('EVT_MODEL_FIRST', 0x206), ('EVT_TELEM_FIRST', 0x207), ('EVT_VIRTUAL_ENTER', 0x208)):
            g[k] = v

        def getSwitchIndex(name):
            neg = name.startswith('!')
            if neg:
                name = name[1:]
            i = R.names.get(name.upper())
            if i is None:
                return None
            return -i if neg else i
        g.getSwitchIndex = getSwitchIndex

        def getSwitchValue(i):
            if abs(i) >= R.ls_first:
                v = R.ls[abs(i) - R.ls_first]
            else:
                v = R.sw.get(abs(i)) if R.avail.get(abs(i)) else None
            if v is None:
                return None
            return (not v) if i < 0 else v
        g.getSwitchValue = getSwitchValue

        def is_avail(i):
            return (R.ls_first <= i < R.ls_first + 64) or bool(R.avail.get(i))

        def getSwitchName(i):
            assert isinstance(i, int), i
            return R.posname.get(abs(i)) if is_avail(abs(i)) else None
        g.getSwitchName = getSwitchName

        def next_switch(last, i):
            # iterateur du firmware : positions DISPONIBLES seulement
            while True:
                i += 1
                if i > last:
                    return None
                if is_avail(i):
                    return i, R.posname[i]
        g.NEXT_SWITCH = next_switch
        lua.execute('''
            local nx = NEXT_SWITCH
            NEXT_SWITCH = nil
            function switches(first, last)
              return nx, last or 100000, (first or 1) - 1
            end''')

        MIXSRC_FIRST_SWITCH = 2000

        def getSourceIndex(name):
            no = R.switch_no.get(name.upper())
            return None if no is None else MIXSRC_FIRST_SWITCH + no
        g.getSourceIndex = getSourceIndex

        def getSwitchInfo(si):
            no = si - MIXSRC_FIRST_SWITCH
            if not 0 <= no < R.nswitches:
                return None
            name = [k for k, v in R.switch_no.items() if v == no][0]
            cfs = name.startswith('SW')
            typ = R.cfs_type[int(name[2:]) - 1] if cfs else R.phys_type.get(name, 3)
            return lua.table(type=typ, isCustomisableSwitch=cfs, name=name)
        if R.has_switch_info:
            g.getSwitchInfo = getSwitchInfo
        if R.has_stick_mode:
            g.getStickMode = lambda: R.stick_mode
        g.getLogicalSwitchValue = lambda i: R.ls[i]

        def setStickySwitch(i, v):
            assert isinstance(i, int) and 0 <= i < 64, i
            if len(R.buf) >= 8:
                R.buf_full_count += 1
                return True            # tampon plein
            R.buf.append((i, bool(v)))
            return False
        g.setStickySwitch = setStickySwitch

        def setCFS(name, r=None, gr=None, b=None):
            assert name in ['SW%d' % k for k in range(1, R.ncfs + 1)], name
            for c in (r, gr, b):
                assert isinstance(c, int) and 0 <= c <= 255, (name, r, gr, b)
            R.leds[name] = (r, gr, b)
            R.led_calls += 1
            return True
        if R.rgb:
            g.setCFSLedColor = setCFS          # absente des radios sans LEDs RGB sur les boutons

        def setShm(i, v):
            assert isinstance(v, int), ('setShmVar non entier', v)
            R.shm[i - 1] = v
        g.setShmVar = setShm
        g.getShmVar = lambda i: R.shm[i - 1]
        g.playFile = lambda p: R.sounds.append(p)
        g.playNumber = lambda v, u, a=None: R.sounds.append('#%d' % v)

        lua.execute('model = {}')
        m = g.model
        m.getInfo = lambda: lua.table(name=R.model)
        R.timers = getattr(R, 'timers', [dict(value=754, name='VOL'), dict(value=0, name=''), dict(value=0, name='')])
        m.getTimer = lambda i: lua.table(**R.timers[i]) if 0 <= i < 3 else None

        def getGV(i, fm):
            assert isinstance(i, int) and i >= 0 and fm == 0
            if i >= R.maxgv:
                return None                # comme le firmware : nil pour une variable qui n'existe pas
            return R.gv[i]

        def setGV(i, fm, v):
            assert isinstance(i, int) and i >= 0 and fm == 0 and isinstance(v, int), (i, fm, v)
            if i >= R.maxgv or not -1024 <= v <= 1024:
                return                     # comme le firmware : ecriture ignoree
            R.gv[i] = v
            R.gv_writes += 1
        m.getGlobalVariable, m.setGlobalVariable = getGV, setGV
        g.LS_FUNC_STICKY = 21

        def getLS(i):
            assert isinstance(i, int) and 0 <= i < 64, i
            return lua.table(func=21 if R.ls_sticky[i] else 1, persistent=R.ls_persist[i])
        m.getLogicalSwitch = getLS

        # io facon EdgeTX : io.open(path, mode), io.read(f, n), io.write(f, s), io.close(f)
        lua.execute('io = {}')
        io_ = g.io

        def io_open(path, mode='r'):
            p = self._path(path)
            if 'w' in mode:
                R.files_written[path] = ''
                return {'w': path}
            if not os.path.isfile(p):
                return None
            return {'data': open(p, 'rb').read().decode(L1), 'pos': 0}

        def io_read(f, n=0):
            s = f['data'][f['pos']:f['pos'] + n]
            f['pos'] += n
            return s

        def io_write(f, s):
            R.files_written[f['w']] += plain(s)

        io_.open, io_.read, io_.write, io_.close = io_open, io_read, io_write, (lambda f: None)

        def read_script(path):
            p = self._path(path)
            if not os.path.isfile(p):
                return None
            return open(p, 'rb').read().decode(L1)
        g.READ_SCRIPT = read_script
        # comme le firmware : retourne la fonction, ou nil et un message (fichier absent, erreur de syntaxe)
        lua.execute('''
            local read = READ_SCRIPT
            READ_SCRIPT = nil
            function loadScript(path)
              local src = read(path)
              if not src then return nil, "File not found" end
              return load(src, "@" .. path)
            end''')

        if with_lcd:
            self._install_lcd()

    # ------------------------------------------------------------------ lcd
    def _install_lcd(self):
        lua = self.lua
        g = lua.globals()
        for name, idx in (('XXLSIZE', FONT_XXL), ('XLSIZE', FONT_LXL), ('DBLSIZE', FONT_XL), ('MIDSIZE', FONT_L),
                          ('SMLSIZE', FONT_XS), ('TINSIZE', FONT_XXS), ('BOLD', FONT_BOLD), ('STDSIZE', FONT_STD)):
            g[name] = idx << 8
        for name, rgb in (('BLACK', (0, 0, 0)), ('WHITE', (255, 255, 255)), ('RED', (255, 0, 0)),
                          ('LIGHTGREY', (200, 200, 200)), ('COLOR_THEME_PRIMARY2', (255, 255, 255)),
                          ('COLOR_THEME_WARNING', (255, 60, 60)), ('COLOR_THEME_DISABLED', (150, 150, 150)),
                          ('COLOR_THEME_SECONDARY1', (16, 92, 152))):
            g[name] = rgbflag(*rgb)
        lua.execute('lcd = {}')
        lcd = g.lcd
        from PIL import ImageFont
        from lvfont import LvFont
        self._ttf = {i: ImageFont.truetype(ROBOTO + f[0], f[1]) for i, f in FONTS.items()}
        # largeurs exactes : calculees avec les donnees de polices du firmware (et non estimees)
        self.fset = FSET[0]
        self._lv = {i: LvFont(n, FSET[0]) for i, n in ((FONT_STD, 'en_STD'), (FONT_BOLD, 'en_bold_STD'), (FONT_XXS, 'en_XXS'),
                                                       (FONT_XS, 'en_XS'), (FONT_L, 'en_L'), (FONT_XL, 'en_bold_XL'),
                                                       (FONT_XXL, 'en_bold_XXL'), (FONT_LXL, 'en_bold_LXL'))}
        for i, f in self._lv.items():
            assert (f.line_height, f.base_line) == FONTS[i][2:], (i, f.line_height, f.base_line)

        def chk(*a):
            for v in a:
                assert isinstance(v, int), ('coordonnee non entiere', a)

        def sizeText(txt, flags=0):
            i = (flags >> 8) & 15
            return self._lv[i].width(txt), FONTS[i][2]

        def drawText(x, y, txt, flags=0):
            chk(x, y, flags)
            self.draw.append(('text', x, y, txt, flags))
            if self.img is not None:
                i = (flags >> 8) & 15
                base = y + FONTS[i][2] - FONTS[i][3]
                self.img.text((x + self.ox, base + self.oy), txt, font=self._ttf[i], fill=flag2rgb(flags), anchor='ls')

        def drawFilledRectangle(x, y, w, h, flags=0, opacity=0):
            chk(x, y, w, h, flags)
            self.draw.append(('fill', x, y, w, h, flags))
            if self.img is not None and w > 0 and h > 0:
                self.img.rectangle((x + self.ox, y + self.oy, x + self.ox + w - 1, y + self.oy + h - 1), fill=flag2rgb(flags))

        def drawRectangle(x, y, w, h, flags=0, t=1, opacity=0):
            chk(x, y, w, h, flags, t)
            self.draw.append(('rect', x, y, w, h, flags, t))
            if self.img is not None:
                for k in range(t):
                    self.img.rectangle((x + self.ox + k, y + self.oy + k, x + self.ox + w - 1 - k, y + self.oy + h - 1 - k),
                                       outline=flag2rgb(flags))

        def drawTextLines(x, y, w, h, txt, flags=0):
            chk(x, y, w, h, flags)
            self.draw.append(('lines', x, y, w, h, plain(txt), flags, txt))
            if self.img is not None:
                i = (flags >> 8) & 15
                yy = y
                for line in txt.split('\n'):
                    self.img.text((x + self.ox, yy + self.oy + FONTS[i][2] - FONTS[i][3]), line, font=self._ttf[i],
                                  fill=flag2rgb(flags), anchor='ls')
                    yy += FONTS[i][2]

        def _sector(cx, cy, r1, r2, a0, a1, flags):
            # imitation d'un arc LVGL : couronne entre r1 et r2, angles du firmware (0 = haut, sens horaire)
            if self.img is None:
                return
            import math
            col = flag2rgb(flags)
            for py in range(cy - r2, cy + r2 + 1):
                for px in range(cx - r2, cx + r2 + 1):
                    d = math.hypot(px - cx, py - cy)
                    if d > r2 + 0.35 or d < r1 + 0.35 and r1 > 0:
                        continue
                    ang = math.degrees(math.atan2(px - cx, cy - py)) % 360
                    if (a0 <= ang <= a1) or (a1 == 360 and ang == 0) or (a0 == 0 and ang >= 359.999):
                        self.img.point((px + self.ox, py + self.oy), fill=col)

        def drawPie(x, y, r, a0, a1, flags=0):
            chk(x, y, r, a0, a1, flags)
            self.draw.append(('pie', x, y, r, a0, a1, flags))
            _sector(x, y, 0, r, a0, a1, flags)

        def drawAnnulus(x, y, r1, r2, a0, a1, flags=0):
            chk(x, y, r1, r2, a0, a1, flags)
            assert 0 <= r1 < r2, ('anneau', r1, r2)
            self.draw.append(('annulus', x, y, r1, r2, a0, a1, flags))
            _sector(x, y, r1, r2, a0, a1, flags)

        def drawPoint(x, y, flags=0):
            chk(x, y, flags)
            self.draw.append(('point', x, y, flags))
            if self.img is not None:
                self.img.point((x + self.ox, y + self.oy), fill=flag2rgb(flags))

        def drawFilledTriangle(x1, y1, x2, y2, x3, y3, flags=0):
            chk(x1, y1, x2, y2, x3, y3, flags)
            self.draw.append(('tri', x1, y1, x2, y2, x3, y3, flags))
            if self.img is not None:
                self.img.polygon([(x1 + self.ox, y1 + self.oy), (x2 + self.ox, y2 + self.oy), (x3 + self.ox, y3 + self.oy)],
                                 fill=flag2rgb(flags))

        def drawFilledCircle(x, y, r, flags=0):
            chk(x, y, r, flags)
            assert r >= 0, ('disque', r)
            self.draw.append(('disc', x, y, r, flags))
            if self.img is not None:
                self.img.ellipse((x + self.ox - r, y + self.oy - r, x + self.ox + r, y + self.oy + r), fill=flag2rgb(flags))

        lcd.drawFilledTriangle, lcd.drawFilledCircle = drawFilledTriangle, drawFilledCircle
        lcd.drawPie, lcd.drawAnnulus, lcd.drawPoint = drawPie, drawAnnulus, drawPoint
        lcd.sizeText, lcd.drawText = sizeText, drawText
        lcd.drawFilledRectangle, lcd.drawRectangle, lcd.drawTextLines = drawFilledRectangle, drawRectangle, drawTextLines
        lcd.RGB = lambda r, gr, b: rgbflag(r, gr, b)
        self.ox = self.oy = 0
        self.exits = 0

        def exitFullScreen():
            self.exits += 1
        lcd.exitFullScreen = exitFullScreen

    # ------------------------------------------------------------- execution
    def load(self, path):
        src = open(self._path(path), 'rb').read().decode(L1)
        m = self.lua.eval('function(s, n) return assert(load(s, n))() end')(src, '@' + os.path.basename(path))
        if path.startswith('/WIDGETS/') and not self.shadow and TWIN[0]:
            from lvfake import Twin
            return Twin(self, m, path)
        return m

    def count(self, fn, *args):
        """Execute fn(*args) et retourne (resultat, nombre d'instructions VM)."""
        res = self._runner(fn, *args)
        c, ok = res[0], res[1]
        if not ok:
            raise RuntimeError(res[2])
        return (res[2] if len(res) > 2 else None), c


class Sim:
    """Radio + moteur + widgets, avec avance du temps."""

    def __init__(self, sdroot, model='TinyWhoop', profile='tx15', **radio_opts):
        self.radio = Radio(sdroot, model, profile, **radio_opts)
        use_fontset(self.radio.profile['fset'])
        # le moteur a aussi la bibliotheque lcd (sur la radio, elle existe dans tous les scripts : il s'en
        # sert pour verifier la mise en page au chargement)
        self.eng_state = LuaState(self.radio, with_lcd=True)
        self.wid_state = LuaState(self.radio, with_lcd=True)
        self.engine = None

    def boot(self):
        self.engine = self.eng_state.load('/SCRIPTS/FUNCTIONS/swpage.lua')
        self.engine.init()

    def step(self, n=1):
        """n cycles Lua de 50 ms (le tick firmware de 100 ms tombe un cycle sur deux, AVANT le cycle Lua)."""
        for _ in range(n):
            self.radio.t += 5
            if (self.radio.t // 5) % 2 == 0:
                self.radio.tick100()
            self.engine.run()

    def state(self):
        v = self.radio.shm[14]
        return dict(page=v % 16, n=(v >> 4) % 16, mask=(v >> 8) % 64, fault=(v >> 14) % 64, status=(v >> 20) % 4)

    btn = None      # inters servant de boutons sur une radio sans SW1..SW6 (meme ordre que la ligne BOUTONS)

    def press(self, n, settle=15):
        """Appui sur le bouton n : bouton de fonction 2POS, position d'un selecteur, ou inter momentane."""
        src = self.btn[n - 1] if self.btn else None
        if src is None:
            self.radio.push(n)
        elif src[:-1] in self.radio.profile['multipos']:
            self.radio.select(src[:-1], int(src[-1]))
        else:
            name = src.replace('^', CHAR_UP).replace('_', CHAR_DOWN)
            self.radio.set_sw(name, True)
            self.step(2)
            self.radio.set_sw(name, False)
        self.step(settle)

    def nav(self, name, settle=9):
        self.radio.set_sw(name, True)
        self.step(2)
        self.radio.set_sw(name, False)
        self.step(settle)
