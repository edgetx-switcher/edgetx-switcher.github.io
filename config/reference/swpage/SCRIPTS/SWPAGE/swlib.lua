-- swlib.lua : bibliotheque commune SwPage (EdgeTX 2.12+, radios a ecran couleur)
-- A placer dans /SCRIPTS/SWPAGE/swlib.lua
--
-- Utilisee par :
--   /SCRIPTS/FUNCTIONS/swpage.lua   (moteur : pages, etats, LEDs, annonces)
--   /WIDGETS/SwPage/main.lua        (widget tableau)
--
-- Role : lire et verifier le fichier de parametrage du modele
--        /SCRIPTS/SWPAGE/<nom du modele>.txt
-- et calculer la mise en page de chaque page (la meme pour le moteur, qui la verifie au chargement,
-- et pour le widget, qui la dessine).
-- Aucune valeur n'est codee ici : tout le parametrage est dans le fichier .txt.

local M = {}

M.VERSION   = "0.7.5"
M.DIR       = "/SCRIPTS/SWPAGE/"
M.ERRFILE   = "/SCRIPTS/SWPAGE/error.log"
M.LANGDIR   = "/SCRIPTS/SWPAGE/LANG/"   -- un dossier par langue : LANG/<code>/messages.txt
M.SHM_STATE = 15      -- variable partagee Lua : page / nb pages / etats (moteur -> widgets)
M.SHM_BEAT  = 16      -- variable partagee Lua : battement de coeur du moteur
M.SHM_FOOT  = 14      -- variable partagee Lua : etats et defauts des boutons du menu Footer (moteur -> widget)
M.SHM_CMD   = 13      -- variable partagee Lua : commandes du tactile (widget -> moteur) : numero * 16 + code
M.SHM_POP   = 12      -- variable partagee Lua : fenetre d'information a afficher (moteur -> widget) : numero * 16 + (Footer 8) + bouton
M.SHM_TELE  = 11      -- variable partagee Lua : confirmation par la telemetrie (moteur -> widget), 2 bits par voie suivie
M.TELESND   = "telfail"   -- annonce d'echec par defaut : LANG/<code>/telfail.wav
M.NB        = 6       -- nombre maxi de boutons d'une page (SW1..SW6)
M.MAXPAGES  = 15
M.MAXLABEL  = 8
M.MAXTITLE  = 50     -- longueur maxi du nom d'une page (titre affiche)
M.MAXCELLS  = 12     -- cases maxi du tableau d'etat
M.MAXPATH   = 42     -- longueur maxi du chemin d'un son pour playFile (firmware : AUDIO_LUA_FILENAME_MAXLEN)
M.MAXLINE   = 250    -- longueur maxi d'une ligne du fichier de parametrage
M.MAXFILE   = 64     -- taille maxi du fichier, en blocs de 512 octets (32 Ko)
M.MAXFIELDS = 12     -- nombre maxi de champs (separes par des virgules) sur une ligne SWn
M.MAXOUTS   = 16     -- nombre maxi de sorties d'un bouton
M.MAXNAV    = 6      -- nombre maxi d'inters sur PAGE_PREV, sur PAGE_NEXT et sur SWITCH du menu Footer
M.FTRBIT    = 4194304   -- dans l'etat publie : le menu Footer est affiche
M.LOCKBIT   = 8388608   -- dans l'etat publie : la radio est verrouillee
M.MAXLOCKTEXT = 16      -- longueur maxi du texte affiche quand la radio est verrouillee
M.MAXPOPUP  = 60        -- longueur maxi du texte de la fenetre d'information d'un bouton (option POPUP=)
M.MAXZONES  = 8       -- lignes ZONE maxi de [TOPBAR] (barre du haut dessinee par le widget en mode tactile)
M.MAXZTEXT  = 12      -- longueur maxi d'un texte de zone (TEXT, SWITCH) et du libelle d'une valeur

-- Pictogrammes : un texte de bouton <livre>P<livre>NOM<livre>P<livre> (signe livre sterling, ex. "ARROW_R_ON" entre
-- deux "<livre>P<livre>") est remplace par un dessin. NOM et NOM_ON : forme pleine ; NOM_OFF : forme en contour.
-- Les dessins sont dans le widget (meme liste de noms).
M.PICNAMES = "ARROW_L ARROW_R ARROW_U ARROW_D PREV NEXT PLAY PAUSE SQUARE CIRCLE TRIANGLE STAR PLUS MINUS " ..
             "CROSS CHECK PARAM BOLT BATTERY POWER SOUND MUTE WARNING HOME LOCK UNLOCK FLAG MENU"

-- Geometrie (partagee avec le widget)
M.BORDER = 2         -- epaisseur des traits
M.GAPX   = 4         -- retrait horizontal d'un bord detache (8 px de vide entre deux cases detachees)
M.GAPY   = 5         -- retrait vertical d'un bord detache (4 px de vide avec la case de l'autre ligne)
M.SEP    = 6         -- espace mini entre le tableau des boutons et le tableau d'etat
M.FRAME  = 4         -- epaisseur du cadre colore (mode FRAME)
M.MINRH  = 20        -- hauteur mini d'une ligne de cases
M.MINCW  = 40        -- largeur mini d'une case
local BORDER, GAPX, GAPY, SEP, FRAME, MINRH, MINCW = M.BORDER, M.GAPX, M.GAPY, M.SEP, M.FRAME, M.MINRH, M.MINCW
local TMARGIN = 3    -- vide mini au-dessus et au-dessous du titre
local PICPAD  = 3    -- vide mini au-dessus et au-dessous d'un pictogramme, dans une case de bouton seul
local MINPIC  = 8    -- cote mini d'un pictogramme
local TSIDE   = 4    -- vide mini a gauche et a droite du titre

local floor, ceil, sqrt = math.floor, math.ceil, math.sqrt
local upper = string.upper
local match = string.match
local find  = string.find
local sub   = string.sub
local byte  = string.byte
local gsub  = string.gsub

---------------------------------------------------------------------------------------------------
-- Textes affiches : tous dans /SCRIPTS/SWPAGE/LANG/<code>/messages.txt, une ligne "CLE = texte" par
-- message, %1 a %9 pour les valeurs inserees, \n pour un retour a la ligne. La langue est celle de
-- LANGUAGE dans le fichier de parametrage (anglais par defaut). Un message absent de la langue choisie
-- est pris dans le fichier anglais ; s'il manque aussi, la cle et ses valeurs sont affichees.
-- Les fichiers ne sont lus que lorsqu'un texte est demande, puis liberes (M.freeTexts).
---------------------------------------------------------------------------------------------------
-- code de langue -> dossier des annonces vocales EdgeTX par defaut (SOUND_DIR)
M.LANGUAGES = { EN = "en", FR = "fr", ES = "es", DE = "de", IT = "it", PT = "pt", NL = "nl", PL = "pl",
                RU = "ru", JA = "jp", KO = "ko", ZH = "cn", AR = "en", ID = "en" }
local LANG = "EN"
local MSG, MSGEN                  -- textes de la langue choisie, et textes anglais (lus seulement si besoin)

local function loadTexts(code)
  local f = io.open(M.LANGDIR .. code .. "/messages.txt", "r")
  if not f then return false end
  local parts, n = {}, 0
  while n < 64 do                 -- 32 Ko au plus
    local c = io.read(f, 512)
    if not c or #c == 0 then break end
    n = n + 1
    parts[n] = c
  end
  io.close(f)
  local t = {}
  for line in string.gmatch(table.concat(parts) .. "\n", "(.-)\r?\n") do
    local k, v = string.match(line, "^%s*([%u%d_]+)%s*=%s?(.*)$")       -- espaces de fin gardes
    if k then t[k] = v end
  end
  return t
end

local function T(key, ...)
  if MSG == nil then MSG = loadTexts(LANG) end
  local s = MSG and MSG[key]
  if not s then
    if MSGEN == nil then MSGEN = (LANG == "EN") and MSG or loadTexts("EN") end
    s = MSGEN and MSGEN[key]
  end
  local args = { ... }
  if not s then
    s = key
    for i = 1, #args do s = s .. " " .. tostring(args[i]) end
    return s
  end
  s = gsub(s, "%%(%d)", function(d) local a = args[tonumber(d)] if a == nil then return "" end return tostring(a) end)
  s = gsub(s, "\\n", "\n")
  return s
end
M.T = T

-- Langue des textes (code de M.LANGUAGES) ; les textes deja lus sont oublies
function M.setLanguage(code)
  if not M.LANGUAGES[code] then code = "EN" end
  if code ~= LANG then MSG, MSGEN = nil, nil end
  LANG = code
end

-- Oublie les textes lus (memoire) : ils seront relus au besoin
function M.freeTexts()
  MSG, MSGEN = nil, nil
end

---------------------------------------------------------------------------------------------------
-- Polices : de la plus grande a la plus petite. THIN = police maigre, epaissie a l'affichage.
-- Les tailles en pixels dependent de l'ecran (trois jeux de polices dans le firmware).
---------------------------------------------------------------------------------------------------
local FONTS, THIN, FI = {}, {}, {}
local function addFont(f, thin)
  if f ~= nil then
    FONTS[#FONTS + 1] = f
    THIN[#FONTS] = thin
    FI[f] = #FONTS
  end
end
addFont(XXLSIZE, false)   -- 64 gras : chiffre du temoin de groupe
addFont(XLSIZE, false)    -- 48 gras
addFont(DBLSIZE, false)   -- 32 gras
addFont(MIDSIZE, true)    -- 24
addFont(BOLD, false)      -- 16 gras
addFont(0, true)          -- 16
addFont(SMLSIZE, true)    -- 13
M.FONTS, M.THIN, M.NFONTS = FONTS, THIN, #FONTS
-- Les 5 paliers des libelles des boutons : tres grand, grand, moyen, petit, minuscule
local TIERS = {}
for _, f in ipairs({ XLSIZE, DBLSIZE, MIDSIZE, BOLD, SMLSIZE }) do
  if f ~= nil and FI[f] then TIERS[#TIERS + 1] = FI[f] end
end
M.TIERS = TIERS
local TITLEFONT = FI[BOLD or -1] or #FONTS     -- titre : palier "petit"
local PICW = (lcd and lcd.sizeText) and lcd.sizeText("PWM", FONTS[FI[MIDSIZE or -1] or #FONTS]) or 0   -- largeur maxi d'un pictogramme
local STAFROM = FI[XLSIZE or -1] or 1          -- tableau d'etat : de la 48 px a la plus petite

-- Encre verticale de chaque caractere (codes 32 a 95) des polices des libelles, tiree des donnees des
-- polices du firmware : premiere rangee encree et rangee qui suit la derniere, comptees depuis le haut
-- de la boite du texte, + 48. Sert a savoir exactement jusqu'ou les lettres approchent des bouts
-- arrondis d'une case. Chaque ligne : hauteur de ligne, largeur du texte temoin SIG, hauts, bas, pour
-- les trois jeux de polices (ecrans 480 px de large, 320x240, 800x480). Une police qui ne correspond
-- a aucune ligne (autre langue) est traitee comme si l'encre occupait toute la hauteur de ligne.
local SIG = "MW1_%"
local INK_XL = {
  { 51, 168, "06460664116;RFP66666666666>>=A>66666666666666666666666666660606W",
    "0XAX]XXAccKUaLX\\XXXXXXXXXXXbUQUXcXXXXXXXXXXXXXXXX^XXXXXXXXX`\\`G]" },
  { 42, 133, "054505542259LBK55555555555<<;><55555555555555555555555555550505P",
    "0Q?QUQQ?ZZFNXGQSQQQQQQQQQQQYOKOQYQQQQQQQQQQQQQQQQVQQQQQQQQQWSWCU" },
  { 71, 232, "08681776338@`O^87877887877DDCHD79887888788888887878788888880808g",
    "0iHhoiiHwwUctWilihhihiihihivd^diwhhihhhihhihhhhihqhihihhhhhslsPo" },
}
local INK_DBL = {
  { 40, 112, "09795997669<KCJ99999999999>>=?>98999999999999999999999999994949N",
    "0O@OROO@WWGMUGOROOOOOOOOOOOUMJMOUOOOOOOOOOOOOOOOOSOOOOOOOOOTRTDR" },
  { 33, 87, "07775777557:GAF77777777777<<;=<77777777777777777777777777774748J",
    "0J>JMJJ>PPCHODJKJJJJJJJJJJJOIFIJOJJJJJJJJJJJJJJJJNJJJJJJJJJNKNAM" },
  { 55, 156, "0;:;6;;:77;@VJT;;;;;;;;;;;CCBEC;;;;;;;;;;;;;;;;;;;;;;;;;;;;6;6;[",
    "0[F[`[[FeeOXdP[^[[[[[[[[[[[dYTY[d[[[[[[[[[[[[[[[[a[[[[[[[[[b^bK`" },
}
local INK_MID = {
  { 29, 85, "065626653368D?D66666666666:::;:66666666666666666666666666664645G",
    "0G;GIGG;MM@EJAGIGGGGGGGGGGGKEBEGLGGGGGGGGGGGGGGGGJGGGGGGGGGKIK>I" },
  { 23, 68, "054525543357@;@555555555558888855555555555555555555555555552524A",
    "0B9BDBB9GG=AE>BDBBBBBBBBBBBEA?ABFBBBBBBBBBBBBBBBBEBBBBBBBBBFDF;D" },
  { 42, 116, "09895998669=MEM99999999999???@?99999999999999999999999999995959P",
    "0QAQTQQ@YYGOVHQSQQQQQQQQQQQVNJNQXQQQQQQQQQQQQQQQQUQQQQQQQQQVSVES" },
}
local INK_BOLD = {
  { 20, 56, "044424442246>:=444444444447768744444444444444444444444444442424@",
    "0@9@B@@9DD<?C<@A@@@@@@@@@@@D?=?@C@@@@@@@@@@@@@@@@B@@@@@@@@@CAC:B" },
  { 17, 45, "043424432245;7;444444444446667644444444444444444444444444441413<",
    "0=7=>==7@@:<?:=>===========@=;==@================?=========@>@8?" },
  { 27, 77, "054525543357B<A55555555555999;955555555555555555555555555553535D",
    "0E:EGEE:JJ?CI?EFEEEEEEEEEEEIDBDEJEEEEEEEEEEEEEEEEHEEEEEEEEEIFI=G" },
}
local INK_SML = {
  { 17, 46, "043424432245<9;444444444446666644444444444444444444444444442423=",
    "0=7=>==7@@:<@:=>===========?<;<=@================?=========?>?8>" },
  { 14, 36, "033313332234:79333333333335556533333333333333333333333333332323;",
    "0;6;<;;6>>8:=8;<;;;;;;;;;;;=:9:;=;;;;;;;;;;;;;;;;=;;;;;;;;;=<=7<" },
  { 23, 63, "054525543357@;@555555555558888855555555555555555555555555552524A",
    "0B9BDBB9GG=AE>BDBBBBBBBBBBBEA?ABFBBBBBBBBBBBBBBBBEBBBBBBBBBFDF;D" },
}

local INKS = {}
for i = 1, #FONTS do
  local f = FONTS[i]
  if f == XLSIZE then INKS[i] = INK_XL
  elseif f == DBLSIZE then INKS[i] = INK_DBL
  elseif f == MIDSIZE then INKS[i] = INK_MID
  elseif f == BOLD then INKS[i] = INK_BOLD
  elseif f == SMLSIZE then INKS[i] = INK_SML end
end
local INKT, INKB = {}, {}     -- par index de police : table reconnue (false : aucune)
local INKA, INKZ = {}, {}     -- par index de police : haut et bas de l'encre par code de caractere (remplis a l'usage)
local INKC, INKN = {}, 0      -- resultats deja calcules (texte et police -> haut * 256 + bas), et leur nombre
local INKMAX = 300            -- au-dela, le cache est vide (memoire bornee quel que soit le fichier)

-- Rangees encrees d'un texte dans la police fi, depuis le haut de sa boite : premiere, et celle qui
-- suit la derniere. Sans table reconnue ou avec un caractere hors 32..95 : toute la hauteur de ligne.
local function inkRows(txt, fi, th)
  local cache = INKC[fi]
  if cache then
    local v = cache[txt]
    if v then return floor(v / 256), v % 256 end
  else
    cache = {}
    INKC[fi] = cache
  end
  local T = INKT[fi]
  if T == nil then
    T = false
    INKB[fi] = false
    local cand = INKS[fi]
    if cand then
      local tw, h = lcd.sizeText(SIG, FONTS[fi])
      for k = 1, #cand do
        local c = cand[k]
        if c[1] == h and c[2] == tw then
          T = c[3]
          INKB[fi] = c[4]
          break
        end
      end
    end
    INKT[fi] = T
  end
  local top, bot = 0, th
  if T then
    -- valeurs par caractere, lues dans les tables de la police au premier usage de chaque caractere
    local TA, TB = INKA[fi], INKZ[fi]
    if not TA then
      TA, TB = {}, {}
      INKA[fi], INKZ[fi] = TA, TB
    end
    top, bot = 1000, 0
    for i = 1, #txt do
      local c = byte(txt, i)
      local a = TA[c]
      if not a then
        if c < 32 or c > 95 then
          top, bot = 0, th
          break
        end
        a = byte(T, c - 31) - 48
        TA[c], TB[c] = a, byte(INKB[fi], c - 31) - 48
      end
      if c ~= 32 then
        if a < top then top = a end
        local b = TB[c]
        if b > bot then bot = b end
      end
    end
    if bot == 0 then top = 0 end        -- que des espaces
  end
  if INKN >= INKMAX then
    INKC, INKN = {}, 0
    cache = {}
    INKC[fi] = cache
  end
  cache[txt] = top * 256 + bot
  INKN = INKN + 1
  return top, bot
end

-- Hauteur de la barre de titre selon l'ecran (firmware : 45 px a l'echelle de l'ecran). La zone
-- d'un ecran en disposition 1 x 1 avec barre de titre fait la largeur de l'ecran et sa hauteur
-- moins cette barre.
local TOPBAR = { [480320] = 45, [480272] = 45, [320240] = 36, [800480] = 62 }

-- Taille de la zone attendue (ecran 1 x 1 avec barre de titre), ou nil et un message
function M.screen()
  local W, H = LCD_W, LCD_H
  local tb = (type(W) == "number" and type(H) == "number") and TOPBAR[W * 1000 + H] or nil
  if not tb then return nil, T("SCREEN_UNSUPPORTED", tostring(W), tostring(H)) end
  return W, H - tb
end

-- Mode tactile (TOUCH = ON, widget seul sur toute la vue : disposition "App mode" d'EdgeTX) : le widget
-- dessine lui-meme la barre du haut et les trims, aux places et tailles qu'EdgeTX leur donne (sources
-- d'EdgeTX 2.12 : topbar, view_main_decoration, trims), et le reste a la place de la zone des widgets.
local function lsc(W, x)               -- LAYOUT_SCALE d'EdgeTX selon la largeur de l'ecran
  if W == 320 then return floor((x * 8 + 5) / 10) end
  if W == 800 then return floor((x * 11 + 4) / 8) end
  return x
end
M.DEFZONES = { { t = "RADIO", w = 1 }, { t = "PAGE", w = 1 }, { t = "TIME", w = 1 } }

-- Nombre d'unites de la barre du haut (zones de largeur 1) pour un ecran de largeur W
function M.topbarUnits(W)
  local zw = lsc(W, (W >= 800) and 74 or 70)
  return floor((W - lsc(W, 47) - 1 + floor(zw / 2)) / zw)
end

-- Geometrie de la vue en mode tactile, pour un ecran W x H :
--   G.tb hauteur de la barre ; G.z[i] = { x, y, l, h } de chaque zone ; G.cx, G.cy, G.cw, G.ch zone du
--   contenu (pages, tableau d'etat, Footer) ; G.tr[1..4] = { x, y, l, h } des trims T1..T4 (si TRIMS = ON) ;
--   G.icon cote du curseur d'un trim, G.bar epaisseur de sa barre, G.hw longueur d'un trim.
function M.appGeom(cfg, W, H)
  local tb = TOPBAR[W * 1000 + H]
  if not tb then return nil end
  local zw, tiny, three = lsc(W, (W >= 800) and 74 or 70), lsc(W, 2), lsc(W, 3)
  local G = { tb = tb, z = {} }
  local x = lsc(W, 47) + 1
  local zs = cfg.zones or M.DEFZONES
  for i = 1, #zs do
    local l = (zs[i].w - 1) * (zw + tiny) + zw
    if x + l > W then l = W - x end
    G.z[i] = { x, three, l, tb - 2 * three }
    x = x + zs[i].w * (zw + tiny)
  end
  if cfg.trims then
    local mask = floor(lsc(W, 15) / 2) * 2 + 1
    local icon = mask + 2
    local slider = (W == 320) and 96 or (floor((lsc(W, 160) + 1) / 2) * 2)
    local hw, pad = slider + icon, lsc(W, 8)
    G.icon, G.bar, G.hw = icon, mask - 2 * lsc(W, 4), hw
    G.cx, G.cy, G.cw, G.ch = icon + pad, tb + pad, W - 2 * icon - 2 * pad, H - tb - icon - 2 * pad
    local ym = floor((H - hw) / 2)
    -- T1 horizontal droit, T2 vertical droit, T3 vertical gauche, T4 horizontal gauche
    G.tr = { { W - hw, H - icon, hw, icon }, { W - icon, ym, icon, hw }, { 0, ym, icon, hw }, { 0, H - icon, hw, icon } }
  else
    G.cx, G.cy, G.cw, G.ch = 0, tb, W, H - tb
  end
  return G
end

-- message pour une valeur refusee
local function badValue(what, v, expected)
  return T("BAD_VALUE", what, expected, tostring(v))
end

-- Couleurs nommees (rouge, vert, bleu sur 0..255). Toute autre couleur : 6 chiffres hexa RRGGBB.
local COLORS = {
  RED     = { 255, 0, 0 },
  GREEN   = { 0, 255, 0 },
  BLUE    = { 0, 0, 255 },
  ORANGE  = { 255, 136, 0 },
  AMBER   = { 255, 170, 0 },
  YELLOW  = { 255, 255, 0 },
  CYAN    = { 0, 255, 255 },
  PURPLE  = { 128, 0, 255 },
  MAGENTA = { 255, 0, 255 },
  PINK    = { 255, 64, 128 },
  WHITE   = { 255, 255, 255 },
  BLACK   = { 0, 0, 0 },
  OFF     = { 0, 0, 0 },
  RM_BLUE = { 16, 92, 152 },   -- bleu d'origine des boutons RadioMaster
}

local function trim(s)
  return (match(s, "^%s*(.-)%s*$"))
end

-- Nombre de caracteres d'un texte UTF-8 (les octets de suite 10xxxxxx ne comptent pas)
local function nchar(s)
  local n = 0
  for i = 1, #s do
    local c = byte(s, i)
    if c < 128 or c >= 192 then n = n + 1 end
  end
  return n
end

-- Couleur lue, ou nil et un message (nil sans message : ce n'est pas une couleur)
local function color(s)
  if not s or s == "" then return nil end
  local u = upper(s)
  local c = COLORS[u]
  if c then return c end
  if #u == 6 and not find(u, "[^0-9A-F]") then
    local n = tonumber(u, 16)
    return { floor(n / 65536), floor(n / 256) % 256, n % 256 }
  end
  return nil
end

-- YES / NO strict ; retourne true/false, ou nil et un message
local function yesno(k, v)
  local u = upper(v)
  if u == "YES" then return true end
  if u == "NO" then return false end
  return nil, badValue(k, v, T("OR2", "YES", "NO"))
end

-- Clignotement d'une case d'etat : BLINK=YES (0,5 s / 0,5 s), BLINK=NO (fixe), BLINK=0.4 (0,4 s /
-- 0,4 s), BLINK=0.7/0.3 (0,7 s allume, 0,3 s eteint). Retourne les durees en 1/100 s, false si
-- fixe, ou nil et un message.
local function blink(v)
  local u = upper(trim(v))
  if u == "YES" then return 50, 50 end
  if u == "NO" or u == "0" then return false end
  local a, b = match(u, "^([%d%.]+)%s*/%s*([%d%.]+)$")
  if not a then a = match(u, "^([%d%.]+)$") b = a end
  a, b = tonumber(a), tonumber(b)
  if not a or not b or a < 0.1 or a > 10 or b < 0.1 or b > 10 then
    return nil, T("BLINK_STATUS")
  end
  return floor(a * 100 + 0.5), floor(b * 100 + 0.5)
end

-- Etat du moteur compacte dans un seul entier
-- page, nombre de pages, etats et defauts des boutons de la page, statut, menu Footer affiche (1) ou non (0),
-- radio verrouillee (1) ou non (0)
function M.unpack(v)
  if type(v) ~= "number" or v < 0 then return 0, 0, 0, 0, 0, 0, 0 end
  return v % 16, floor(v / 16) % 16, floor(v / 256) % 64, floor(v / 16384) % 64, floor(v / 1048576) % 4,
         floor(v / 4194304) % 2, floor(v / 8388608) % 2
end

-- Nom d'inter du fichier -> index EdgeTX.
-- Position : "^" ou fleche haut = haut, "-" = milieu, "_" ou fleche bas = bas.  "!" devant = inverse.
function M.switch(name)
  if not name or name == "" then return nil end
  local s = string.gsub(name, "\226\134\145", "^")
  s = string.gsub(s, "\226\134\147", "_")
  local last = sub(s, -1)
  if last == "^" then
    s = sub(s, 1, -2) .. CHAR_UP
  elseif last == "_" then
    s = sub(s, 1, -2) .. CHAR_DOWN
  end
  return getSwitchIndex(s)
end

-- Chemin du fichier de parametrage du modele courant
function M.configPath()
  local name = ""
  local info = model.getInfo()
  if info and info.name then name = trim(info.name) end
  if name == "" then name = "defaut" end
  name = string.gsub(name, "[^%w_%-]", "_")
  return M.DIR .. name .. ".txt"
end

-- Lit un fichier (32 Ko au plus). Retourne son contenu, et true s'il est plus long (contenu tronque).
function M.readFile(path)
  local f = io.open(path, "r")
  if not f then return nil end
  local parts, n, more = {}, 0, false
  while true do
    local s = io.read(f, 512)
    if not s or #s == 0 then break end
    if n >= M.MAXFILE then
      more = true                         -- il reste des donnees : le fichier depasse la limite
      break
    end
    n = n + 1
    parts[n] = s
  end
  io.close(f)
  return table.concat(parts), more
end

---------------------------------------------------------------------------------------------------
-- Lecture ligne par ligne
---------------------------------------------------------------------------------------------------

-- Pictogramme : texte <livre>P<livre>NOM<livre>P<livre>, le signe livre ecrit en UTF-8 (2 octets) ou en ANSI (1 octet).
-- Retourne la cle "#NOM_ON" ou "#NOM_OFF" (un "#" ne peut pas venir du fichier : il y commence un commentaire),
-- false si le texte n'est pas un pictogramme, ou nil et un message.
local PICSET = {}
for n in string.gmatch(M.PICNAMES, "%S+") do PICSET[n] = true end
local PICMARK = "\194?\163P\194?\163"
local function picto(txt)
  if not find(txt, "\163P") then return false end
  local name = match(txt, "^" .. PICMARK .. "([%u%d_]+)" .. PICMARK .. "$")
  if not name then return nil, T("PIC_ONLY_CODE", txt) end
  local base, v = match(name, "^(.+)_ON$"), "ON"
  if not base then base, v = match(name, "^(.+)_OFF$"), "OFF" end
  if base and PICSET[base] then return "#" .. base .. "_" .. v end
  if PICSET[name] then return "#" .. name .. "_ON" end
  return nil, T("PIC_UNKNOWN", name)
end
M.picto = picto

-- SWn = annonce, texte, sorties, couleur ON, couleur OFF, options
--   -> bouton, ou false (inutilise)

local function parseButton(v)
  local f, n = {}, 0
  for x in string.gmatch(v .. ",", "%s*(.-)%s*,") do
    if n >= M.MAXFIELDS then return nil, T("BTN_TOO_MANY_FIELDS", M.MAXFIELDS) .. T("BTN_FORMAT") end
    n = n + 1
    f[n] = x
  end
  local name = f[1] or ""
  local un = upper(name)
  if un == "" or un == "NONE" or un == "-" then return false end
  if un == "GLOBAL" then return nil, T("GLOBAL_NAME") end      -- reste d'un ancien format : refus clair
  if find(name, "[%s=/]") then return nil, T("BTN_BAD_SOUND", name) .. T("BTN_FORMAT") end

  -- texte affiche : 2e champ (sans texte : le nom de l'annonce)
  local txt = f[2] or ""
  if find(txt, "=") or match(upper(txt), "^L%d+$") then
    return nil, T("BTN_FIELD2_TEXT", txt) .. T("BTN_FORMAT")
  end
  txt = (txt ~= "" and txt ~= "-") and upper(txt) or un
  local pic, pe = picto(txt)
  if pic == nil then return nil, pe end
  if pic then txt = pic end

  local outs = {}
  local b = { name = name, label = txt, snd = name, outs = outs, onC = COLORS.GREEN, def = false }

  -- sorties : L01  GV1=60  GV2=-40  GV5=100/0  (ou "-" pour aucune)
  local no = 0
  for tok in string.gmatch(f[3] or "", "%S+") do
    local ut = upper(tok)
    if ut == "PAGE_PREV" or ut == "PAGE_NEXT" then
      -- tourne les pages (boutons MOMENTARY du [FOOTER_MENU] seulement, verifie a l'assemblage)
      if b.nav then return nil, T("NAV_OUT_ONCE") end
      b.nav = (ut == "PAGE_NEXT") and 1 or -1
    elseif tok ~= "-" then
      if no >= M.MAXOUTS then return nil, T("BTN_MAX_OUTS", M.MAXOUTS) end
      local ls = match(tok, "^[Ll](%d+)$")
      no = no + 1
      if ls then
        ls = tonumber(ls)
        if ls < 1 or ls > 64 then return nil, T("LS_RANGE", tok) end
        outs[no] = { ls = ls - 1 }
      else
        local p, g, a, o = match(tok, "^(%a%a)(%d+)=(%-?%d+)/(%-?%d+)$")
        if not p then p, g, a = match(tok, "^(%a%a)(%d+)=(%-?%d+)$") end
        p = p and upper(p)
        if p ~= "GV" then return nil, T("BTN_BAD_OUT", tok) .. T("BTN_FORMAT") end
        g = tonumber(g)
        a = tonumber(a)
        o = o and tonumber(o) or nil
        if g < 1 or g > 15 then return nil, T("GV_RANGE", tok) end
        if a < -1024 or a > 1024 or (o and (o < -1024 or o > 1024)) then
          return nil, T("GV_VALUE_RANGE", tok)
        end
        outs[no] = { gv = g - 1, on = a, off = o }
      end
    end
  end

  -- couleur ON (4e champ), couleur OFF (5e champ, ou "-" : LED_OFF et case neutre), options
  if f[4] and f[4] ~= "" and f[4] ~= "-" then
    local c, e = color(f[4])
    if not c then return nil, e or (T("BTN_BAD_ON_COLOR", f[4]) .. T("BTN_FORMAT")) end
    b.onC = c
  end
  for i = 5, n do
    local x = f[i]
    if x ~= "" and not (i == 5 and x == "-") then
      local ux = upper(x)
      local c, ce = color(x)
      if ce then return nil, ce end
      if c then
        if i ~= 5 then return nil, T("BTN_EXTRA_COLOR", x) .. T("BTN_FORMAT") end
        b.offC = c
        b.offShow = true             -- couleur OFF donnee : la case inactive la montre aussi
      elseif ux == "DEFAULT" then
        b.def = true
      elseif ux == "MUTE" then
        b.snd = nil
      elseif ux == "LOCK" then
        b.lock = true
      else
        local k, val = match(x, "^(%a[%w_]*)%s*=%s*(.+)$")
        if not k then return nil, T("BTN_BAD_OPTION", x) .. T("BTN_FORMAT") end
        k = upper(k)
        if k == "TEXT_OFF" then
          local lo = upper(val)
          local p2, e2 = picto(lo)
          if p2 == nil then return nil, e2 end
          b.labelOff = p2 or lo
        elseif k == "SOUND_OFF" then
          b.sndOff = val
        elseif k == "POPUP" then
          -- fenetre d'information affichee par le widget a chaque appui (texte tel quel, sans majuscules forcees)
          val = trim(val)
          if nchar(val) > M.MAXPOPUP then return nil, T("POPUP_TOO_LONG", M.MAXPOPUP) end
          b.popup = val
        elseif k == "BLINK" then
          -- BLINK=ACTIVE / INACTIVE / NO, suivi ou non des durees : BLINK=ACTIVE 0.7/0.3
          local w, rest = match(trim(val), "^(%a+)%s*(.*)$")
          w = w and upper(w)
          if w == "NO" then
            if rest ~= "" then return nil, T("BLINK_NO_DURATION") end
          elseif w == "ACTIVE" or w == "INACTIVE" then
            local a, e = 50, 50
            if rest ~= "" then
              a, e = blink(rest)
              if not a then return nil, e or T("BLINK_ZERO", w) end
            end
            b.bOn, b.bOff, b.bLow = a, e, (w == "INACTIVE")
          else
            return nil, T("BLINK_BUTTON")
          end
        else
          return nil, T("BTN_UNKNOWN_OPTION", x)
        end
      end
    end
  end

  if b.bLow and not b.offShow then
    return nil, T("BLINK_INACTIVE_OFF")
  end
  if not pic and nchar(b.label) > M.MAXLABEL then
    return nil, T("LABEL_TOO_LONG", M.MAXLABEL, b.label)
  end
  if b.labelOff and byte(b.labelOff, 1) ~= 35 and nchar(b.labelOff) > M.MAXLABEL then
    return nil, T("TEXT_TOO_LONG", M.MAXLABEL, b.labelOff)
  end
  return b
end

-- "GROUP = SW1 SW2 SW3 : RADIO". ftr : section [FOOTER_MENU] (un seul bouton par groupe, type MOMENTARY permis)
local function parseGroup(v, ftr)
  local list, kind = match(v, "^(.-)%s*:%s*(.-)$")
  if not list then list, kind = v, "RADIO" end
  kind = upper(kind)
  if ftr then
    if kind ~= "RADIO" and kind ~= "MOMENTARY" then return nil, badValue(T("FTR_BTN_TYPE"), kind, T("OR2", "RADIO", "MOMENTARY")) end
  elseif kind ~= "RADIO" and kind ~= "EXCLUSIVE" then
    return nil, badValue(T("GROUP_TYPE"), kind, T("OR2", "RADIO", "EXCLUSIVE"))
  end
  local idx, n = {}, 0
  for tok in string.gmatch(list, "%S+") do
    local d = match(upper(tok), "^S?W?(%d)$")
    d = d and tonumber(d)
    if not d or d < 1 or d > M.NB then return nil, T("GROUP_UNKNOWN_BTN", tok) end
    -- les boutons d'un groupe se suivent (le widget dessine le groupe d'un seul tenant)
    if n > 0 and d ~= idx[n] + 1 then return nil, T("GROUP_CONSECUTIVE") end
    n = n + 1
    idx[n] = d
  end
  if n < 1 then return nil, T("GROUP_EMPTY") end
  if ftr and n > 1 then return nil, T("FTR_NO_GROUP") end
  return { idx = idx, kind = kind }
end

-- Position 1 a 6 du selecteur 6 positions, d'apres sa valeur (-1024 a 1024 en 6 crans)
function M.sixPos(v)
  if type(v) ~= "number" then return nil end
  local p = floor((v + 1024) * 5 / 2048 + 0.5) + 1
  if p < 1 then p = 1 elseif p > 6 then p = 6 end
  return p
end

-- Position actuelle du selecteur 6 positions resolu (cfg.six), ou nil
function M.sixNow(six)
  if six.id then return M.sixPos(getValue(six.id)) end
  local pos = six.pos
  if pos then
    for n = 1, 6 do
      if getSwitchValue(pos[n]) == true then return n end
    end
  end
  return nil
end

-- Nombre entier de lo a hi, ou nil et un message
local function int(k, v, lo, hi)
  local n = tonumber(v)
  if not n or n ~= floor(n) or n < lo or n > hi then return nil, T("INT_RANGE", k, lo, hi, v) end
  return n
end

local function parseGeneral(cfg, k, v)
  if k == "PAGE_PREV" then cfg.prev = v
  elseif k == "PAGE_NEXT" then cfg.next = v
  elseif k == "BUTTONS" then
    -- Ordre des boutons de fonction, et boutons absents ("-", en fin de ligne) pour une radio qui en
    -- a moins de 6. Seuls les boutons de fonction SW1..SW6 sont acceptes : un inter ou un selecteur
    -- reste en position et peut passer par une position intermediaire, ce qui declencherait des
    -- fonctions sans appui volontaire.
    local t, n = {}, 0
    for tok in string.gmatch(v, "%S+") do
      n = n + 1
      if n > M.NB then break end
      local u = upper(tok)
      if u == "-" or u == "NONE" then
        t[n] = "-"
      elseif match(u, "^SW[1-6]$") then
        if n > 1 and t[n - 1] == "-" then
          return T("BUTTONS_ABSENT_END")
        end
        t[n] = u
      else
        return T("BUTTONS_REFUSED", tok)
      end
    end
    if n ~= M.NB then
      return T("BUTTONS_COUNT", M.NB)
    end
    if t[1] == "-" then return T("BUTTONS_ONE") end
    for i = 1, M.NB do
      for j = i + 1, M.NB do
        if t[i] ~= "-" and t[i] == t[j] then return T("TWICE", "BUTTONS", t[i]) end
      end
    end
    cfg.btnSrc = t
  elseif k == "PAGE_COUNTER_GV" then
    local g, e = int(k, v, 1, 15)
    if not g then return e end
    cfg.counter = g - 1
  elseif k == "SOUND_DIR" then
    cfg.sounds = (sub(v, -1) == "/") and v or (v .. "/")
  elseif k == "MUTE" then cfg.mute = (v ~= "") and v or nil
  elseif k == "ANNOUNCE_PAGE" or k == "SHADOW" then
    local y, e = yesno(k, v)
    if y == nil then return e end
    if k == "SHADOW" then cfg.shadow = y else cfg.annPage = y end
  elseif k == "EMPTY_TEXT" then
    if nchar(v) > M.MAXLABEL then return T("MAX_CHARS", "EMPTY_TEXT", M.MAXLABEL) end
    cfg.empty = upper(v)
  elseif k == "LED_OFF" then
    local c, e = color(v)
    if not c then return e or T("UNKNOWN_COLOR", v) end
    cfg.ledOff = c
  elseif k == "STARTUP" then
    local u = upper(v)
    if u ~= "MEMORY" and u ~= "DEFAULT" then return badValue(k, v, T("OR2", "MEMORY", "DEFAULT")) end
    cfg.start = u
  elseif k == "HIGHLIGHT" then
    local u = upper(v)
    if u ~= "FILL" and u ~= "FRAME" and u ~= "NONE" then return badValue(k, v, T("OR3", "FILL", "FRAME", "NONE")) end
    cfg.hl = u
  elseif k == "INDICATOR_STYLE" then
    local u = upper(v)
    if u ~= "FILL" and u ~= "FRAME" then return badValue(k, v, T("OR2", "FILL", "FRAME")) end
    cfg.digit = u
  elseif k == "GROUP_INDICATOR_MAIN" then
    local u = upper(v)
    if u ~= "ON" and u ~= "OFF" then return badValue(k, v, T("OR2", "ON", "OFF")) end
    cfg.indMain = u
  elseif k == "SIXPOS" then
    -- selecteur 6 positions (TX16S, T16, T18) a la place de SW1..SW6 : source lue, ex. 6POS
    local u = upper(v)
    if u == "" or u == "OFF" or u == "NONE" then cfg.six = nil
    elseif #v > 20 or match(v, "%s") then return T("SIXPOS_SYNTAX")
    else cfg.six = { src = v } end
  elseif k == "SIXPOS_APPLY" then
    cfg.sixApply = (v ~= "") and v or nil
  elseif k == "TOUCH" or k == "TRIMS" then
    local u = upper(v)
    if u ~= "ON" and u ~= "OFF" then return badValue(k, v, T("OR2", "ON", "OFF")) end
    if k == "TOUCH" then cfg.touch = (u == "ON") else cfg.trims = (u == "ON") end
  elseif k == "LANGUAGE" then
    local u = upper(v)
    if not M.LANGUAGES[u] then
      return T("BAD_LANGUAGE", v)
    end
    cfg.lang = u
  elseif k == "LOCK_ARMED" then
    -- voie qui dit que le drone est arme : "CH5 > 50" (arme au-dessus de 50 %) ou "CH5 < -50"
    local ch, op, thr = match(v, "^[Cc][Hh](%d+)%s*([<>])%s*(%-?%d+)$")
    ch, thr = tonumber(ch), tonumber(thr)
    if not ch or ch < 1 or ch > 32 or thr < -100 or thr > 100 then
      return T("LOCK_ARMED_SYNTAX")
    end
    cfg.lockArm = { ch = ch, gt = (op == ">"), thr = thr }
  elseif k == "LOCK_TOUCH" then
    local n = match(v, "^[Ll](%d+)$")
    n = tonumber(n)
    if not n or n < 1 or n > 64 then return T("LOCK_TOUCH_SYNTAX") end
    cfg.lockLs = n - 1
  elseif k == "LOCK_TEXT" then
    if v == "" or nchar(v) > M.MAXLOCKTEXT then return T("LOCK_TEXT_LEN", M.MAXLOCKTEXT) end
    cfg.lockText = v
  elseif k == "POPUP_TIME" then
    local d = tonumber(v)
    if not d or d < 0.5 or d > 10 then return T("POPUP_TIME_RANGE") end
    cfg.popT = floor(d * 100 + 0.5)
  elseif k == "ANNOUNCE_DELAY" or k == "ANNOUNCE_PAGE_DELAY" then
    local d = tonumber(v)
    if not d or d < 0 or d > 5 then return T("DELAY_RANGE", k) end
    if k == "ANNOUNCE_DELAY" then
      cfg.annDelay = floor(d * 100 + 0.5)
    else
      cfg.annDelayPage = floor(d * 100 + 0.5)
    end
  else
    return T("UNKNOWN_PARAM", k)
  end
  return nil
end

-- Section [STATUS] : "CELLS = 6", "MAX_COLUMNS = 3", "Sn = CH11" puis une ligne par valeur
-- "Sn = valeur, annonce, texte, affichage, couleur, BLINK="
local function parseStatus(st, cfg, k, v)
  if k == "CELLS" then
    local n, e = int(k, v, 1, M.MAXCELLS)
    if not n then return e end
    cfg.cells, cfg.cellsLn = n, st.ln
    return nil
  elseif k == "MAX_COLUMNS" then
    local n, e = int(k, v, 1, M.MAXCELLS)
    if not n then return e end
    cfg.scols = n
    return nil
  end
  local n = match(k, "^S(%d+)$")
  n = n and tonumber(n)
  if not n then
    return T("UNKNOWN_PARAM", k)
  end
  if n < 1 or n > M.MAXCELLS then return T("CELL_RANGE", M.MAXCELLS, k) end
  local cell = cfg.status[n]
  local ch = match(upper(v), "^CH(%d+)$")
  if ch then
    ch = tonumber(ch)
    if ch < 1 or ch > 32 then return T("CH_RANGE", v) end
    if cell then return T("CELL_CH_TWICE", n) end
    cfg.status[n] = { ch = ch, vals = {}, ln = st.ln }
    cfg.nstatus = cfg.nstatus + 1
    return nil
  end
  if not cell then return T("CELL_CH_FIRST", n) end
  local f, nf = {}, 0
  for x in string.gmatch(v .. ",", "%s*(.-)%s*,") do
    if nf >= 6 then return T("CELL_TOO_MANY_FIELDS") end
    nf = nf + 1
    f[nf] = x
  end
  local val = tonumber(f[1])
  if not val or val < -150 or val > 150 then return T("CELL_BAD_VALUE", f[1] or "") end
  local name = f[2] or ""
  local txt = upper(f[3] or "")
  if txt == "" then
    txt = (name ~= "" and name ~= "-") and upper(name) or cfg.statusDef
  end
  if nchar(txt) > M.MAXLABEL then return T("TEXT_TOO_LONG", M.MAXLABEL, txt) end
  local mode = upper(f[4] or "")
  if mode == "" then mode = "NONE" end
  if mode ~= "FILL" and mode ~= "FRAME" and mode ~= "NONE" then return badValue(T("CELL_DISPLAY"), mode, T("OR3", "FILL", "FRAME", "NONE")) end
  local col = COLORS.WHITE
  if f[5] and f[5] ~= "" then
    local c, e = color(f[5])
    if not c then return e or T("UNKNOWN_COLOR", f[5]) end
    col = c
  elseif mode ~= "NONE" then
    return T("CELL_COLOR_MISSING", mode)
  end
  local bOn, bOff
  if f[6] and f[6] ~= "" then
    local bk, bv = match(f[6], "^(%a+)%s*=%s*(.+)$")
    if not bk or upper(bk) ~= "BLINK" then return T("CELL_FIELD6", f[6]) end
    local a, e = blink(bv)
    if a == nil then return e end
    if a then
      if mode == "NONE" then return T("CELL_BLINK_NONE") end
      bOn, bOff = a, e
    end
  end
  if #cell.vals >= 12 then return T("CELL_MAX_VALUES", 12) end
  cell.vals[#cell.vals + 1] = { v = val, txt = txt, mode = mode, col = col, bOn = bOn, bOff = bOff, ln = st.ln }
  return nil
end

-- Section [TELEMETRY] : l'etat demande par une voie est-il confirme par un capteur ? Reglages communs
-- "FAIL_SOUND = annonce" et "FAIL_DELAY = secondes", puis pour chaque voie suivie "CHn = capteur, annonce, delai"
-- (annonce et delai propres, facultatifs) et une ligne par valeur "CHn = valeur, test". Tests :
--   ARMED / DISARMED : etat d'armement lu dans le mode de vol (capteur FM) ; IS a b : le texte est l'un de
--   ceux-la ; NOT a b : aucun de ceux-la ; > n, < n : valeur du capteur. Rien ou "-" : pas de test.
local TOP = { ARMED = 1, DISARMED = 2, IS = 3, NOT = 4 }
local function parseTest(x)
  local op, rest = match(x, "^([<>])%s*(%-?[%d%.]+)$")
  if op then
    local n = tonumber(rest)
    return n and { op = (op == ">") and 5 or 6, n = n }
  end
  op, rest = match(upper(x), "^(%u+)%s*(.*)$")
  op = op and TOP[op]
  if not op then return nil end
  if op <= 2 then return (rest == "") and { op = op } or nil end
  local set, n = {}, 0
  for w in string.gmatch(rest, "%S+") do
    set[w] = true
    n = n + 1
  end
  return (n > 0 and n <= 8) and { op = op, set = set } or nil
end

local function teleDelay(k, v)
  local d = tonumber(v)
  if not d or d < 0.5 or d > 20 then return nil, T("TELE_DELAY", k) end
  return floor(d * 100 + 0.5)
end

local function parseTele(st, cfg, k, v)
  local te = cfg.tele
  if k == "FAIL_SOUND" then
    te.snd = (v ~= "" and v ~= "-") and v or nil
    return nil
  elseif k == "FAIL_DELAY" then
    local d, e = teleDelay(k, v)
    if not d then return e end
    te.delay = d
    return nil
  end
  local ch = tonumber(match(k, "^CH(%d+)$"))
  if not ch then return T("UNKNOWN_PARAM", k) end
  if ch < 1 or ch > 32 then return T("CH_RANGE", k) end
  local f, nf = {}, 0
  for x in string.gmatch(v .. ",", "%s*(.-)%s*,") do
    nf = nf + 1
    f[nf] = x
  end
  local c
  for i = 1, #te do
    if te[i].ch == ch then c = te[i] end
  end
  local val = tonumber(f[1])
  if not val then
    -- capteur de la voie
    if c then return T("TWICE", "[TELEMETRY]", k) end
    if f[1] == "" or #f[1] > 6 or nf > 3 then return T("TELE_SENSOR", k) end
    if #te >= M.MAXCELLS then return T("TELE_MAX", M.MAXCELLS) end
    c = { ch = ch, src = f[1], vals = {}, ln = st.ln }
    if f[2] and f[2] ~= "" and f[2] ~= "-" then c.snd = f[2] end
    if f[3] and f[3] ~= "" and f[3] ~= "-" then
      local d, e = teleDelay(k, f[3])
      if not d then return e end
      c.delay = d
    end
    te[#te + 1] = c
    return nil
  end
  if not c then return T("TELE_SENSOR", k) end
  if val < -150 or val > 150 then return T("CELL_BAD_VALUE", f[1]) end
  if #c.vals >= 12 then return T("CELL_MAX_VALUES", 12) end
  local q
  if f[2] and f[2] ~= "" and f[2] ~= "-" then q = parseTest(f[2]) end
  if nf > 2 or (not q and f[2] and f[2] ~= "" and f[2] ~= "-") then return T("TELE_TEST", v) end
  c.vals[#c.vals + 1] = { v = val, q = q }
  return nil
end

-- Traite une ligne du fichier. Retourne nil, ou un message d'erreur.
-- Section [TOPBAR] : barre du haut dessinee par le widget en mode tactile (TOUCH = ON, vue en plein ecran).
-- Une ligne par zone, de gauche a droite : "ZONE = type, largeur, ..." (largeur en unites de la barre
-- d'EdgeTX). Exemple de chaque type, pour les messages :
local ZEX = { PAGE = "PAGE, 1", TIME = "TIME, 1", RADIO = "RADIO, 1", VALUE = "VALUE, 1, tx-voltage, BAT",
              TIMER = "TIMER, 1, 1", TEXT = "TEXT, 2, TINYWHOOP, WHITE",
              SWITCH = "SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464" }
local ZMAX = { PAGE = 2, TIME = 2, RADIO = 2, VALUE = 4, TIMER = 3, TEXT = 4, SWITCH = 7 }   -- champs maxi
local ZMIN = { PAGE = 2, TIME = 2, RADIO = 2, VALUE = 3, TIMER = 2, TEXT = 3, SWITCH = 7 }   -- champs mini

local function zoneText(t, v)
  if nchar(v) > M.MAXZTEXT then return nil, T("TOPBAR_TEXT", t, M.MAXZTEXT) end
  return v
end

-- couleur de zone : nom, RRGGBB, ou "-" / vide (couleur par defaut)
local function zoneColor(v)
  if v == "" or v == "-" then return false end
  local c, e = color(v)
  if not c then return nil, e or T("UNKNOWN_COLOR", v) end
  return c
end

local function parseZone(cfg, v)
  local f = {}
  for x in string.gmatch(v .. ",", "([^,]*),") do f[#f + 1] = trim(x) end
  local t = upper(f[1] or "")
  if not ZEX[t] then return T("TOPBAR_TYPE", f[1] or "") end
  local bad = T("TOPBAR_FORMAT", t, ZEX[t])
  if #f < ZMIN[t] or #f > ZMAX[t] then return bad end
  local w = tonumber(f[2])
  if not w or w ~= floor(w) or w < 1 or w > 7 then return T("TOPBAR_WIDTH", 7, f[2]) end
  local z = { t = t, w = w }
  local e
  if t == "VALUE" then
    if f[3] == "" or find(f[3], "%s") or #f[3] > 20 then return bad end
    z.src = f[3]
    z.label, e = zoneText(t, f[4] or "")
    if not z.label then return e end
    if z.label == "" then z.label = f[3] end
  elseif t == "TIMER" then
    local n = tonumber(f[3] or "1")
    if not n or n ~= floor(n) or n < 1 or n > 3 then return bad end
    z.n = n
  elseif t == "TEXT" then
    z.text, e = zoneText(t, f[3])
    if not z.text then return e end
    z.col, e = zoneColor(f[4] or "")
    if z.col == nil then return e end
  elseif t == "SWITCH" then
    if f[3] == "" then return bad end
    z.sw = f[3]
    z.on, e = zoneText(t, f[4]); if not z.on then return e end
    z.cOn, e = zoneColor(f[5]); if z.cOn == nil then return e end
    z.off, e = zoneText(t, f[6]); if not z.off then return e end
    z.cOff, e = zoneColor(f[7]); if z.cOff == nil then return e end
  end
  local zs = cfg.zones
  if #zs >= M.MAXZONES then return T("TOPBAR_FULL", M.MAXZONES, #zs + 1) end
  zs[#zs + 1] = z
  return nil
end

local function parseLine(st, line)
  -- garde-fou : une ligne demesuree (fichier qui n'est pas un texte) n'est pas analysee
  if #line > M.MAXLINE then return T("LINE_TOO_LONG", M.MAXLINE) end
  local c = find(line, "#", 1, true)
  if c == 1 then return nil end
  if c then line = sub(line, 1, c - 1) end
  line = trim(line)
  if line == "" then return nil end
  local cfg = st.cfg

  local s = match(line, "^%[(.-)%]$")
  if s then
    local sec = upper(trim(s))
    st.sec = sec
    if sec == "GENERAL" then
      st.cur = nil
    elseif sec == "STATUS" then
      st.cur = nil
    elseif sec == "TELEMETRY" then
      if cfg.tele then return T("ONE_SECTION", "[TELEMETRY]") end
      cfg.tele = { delay = 300 }
      st.cur = nil
    elseif sec == "TOPBAR" then
      if cfg.zones then return T("ONE_SECTION", "[TOPBAR]") end
      cfg.zones = {}
      st.cur = nil
    elseif sec == "FOOTER_MENU" then
      if cfg.ftr then return T("ONE_SECTION", "[FOOTER_MENU]") end
      st.cur = { name = "", btn = {}, grp = {}, ln = st.ln, ftr = true }
      cfg.ftr = st.cur
    elseif sec == "PAGE" then
      if #cfg.pages >= M.MAXPAGES then return M.MAXPAGES .. " pages maximum" end
      st.cur = { name = "", btn = {}, grp = {}, ln = st.ln, num = #cfg.pages + 1 }
      cfg.pages[#cfg.pages + 1] = st.cur
    else
      return T("UNKNOWN_SECTION", s)
    end
    return nil
  end

  local k, v = match(line, "^([^=]-)%s*=%s*(.*)$")
  local sec = st.sec
  if not k or not sec then return T("LINE_NOT_UNDERSTOOD") end
  k = upper(k)
  if sec == "GENERAL" then return parseGeneral(cfg, k, v) end
  if sec == "STATUS" then return parseStatus(st, cfg, k, v) end
  if sec == "TELEMETRY" then return parseTele(st, cfg, k, v) end
  if sec == "TOPBAR" then
    if k ~= "ZONE" then return T("UNKNOWN_PARAM", k) end
    return parseZone(cfg, v)
  end

  local cur = st.cur
  local d = match(k, "^SW(%d)$")
  d = d and tonumber(d)
  if d and d >= 1 and d <= M.NB then
    if cur.btn[d] ~= nil then return T("SW_TWICE", d) end
    local b, e = parseButton(v)
    if b == nil then return e end
    if b then b.ln = st.ln end
    cur.btn[d] = b
  elseif k == "GROUP" then
    local g, e = parseGroup(v, sec == "FOOTER_MENU")
    if not g then return e end
    g.ln = st.ln
    cur.grp[#cur.grp + 1] = g
  elseif sec == "PAGE" and k == "NAME" then
    if nchar(v) > M.MAXTITLE then return T("MAX_CHARS", "NAME", M.MAXTITLE) end
    cur.name = v
  elseif sec == "PAGE" and k == "SOUND" then
    cur.sound = (v ~= "") and v or nil
  elseif sec == "PAGE" and k == "TITLE" then
    local y, e = yesno(k, v)
    if y == nil then return e end
    cur.title = y
  elseif sec == "PAGE" and k == "GROUP_INDICATOR" then
    local u = upper(v)
    if u ~= "ON" and u ~= "OFF" and u ~= "MAIN" then return badValue(k, v, T("OR3", "ON", "OFF", "MAIN")) end
    cur.ind = u
  elseif (sec == "PAGE" or sec == "FOOTER_MENU") and k == "MAX_COLUMNS" then
    local n, e = int(k, v, 1, M.NB)
    if not n then return e end
    cur.cols, cur.colsLn = n, st.ln
  elseif sec == "FOOTER_MENU" and k == "SWITCH" then
    if v == "" then return T("FTR_SWITCH_EMPTY") end
    cur.sw = v
  elseif sec == "FOOTER_MENU" and k == "MOMENTARY_TIME" then
    local d = tonumber(v)
    if not d or d < 0.1 or d > 5 then return T("MOMENTARY_TIME_RANGE") end
    cur.mt = floor(d * 100 + 0.5)
  else
    return T("UNKNOWN_PARAM", k)
  end
  return nil
end

---------------------------------------------------------------------------------------------------
-- Assemblage et verifications
---------------------------------------------------------------------------------------------------

-- Designation d'une page dans les messages : "page 3 (MODES)"
local function pageRef(pg)
  if pg.ftr then return "[FOOTER_MENU]" end
  if pg.name ~= "" then return T("PAGE_NAMED", pg.num, pg.name) end
  return T("PAGE_NUM", pg.num)
end
M.pageRef = pageRef

-- Relie les groupes et les boutons d'une section (une page ou le menu Footer)
local function link(cfg, owner)
  local buttons, groups = cfg.buttons, cfg.groups
  local btn = owner.btn
  for k = 1, #owner.grp do
    local g = owner.grp[k]
    local grp = { kind = g.kind, m = {} }
    local single = (#g.idx == 1)       -- groupe d'un seul bouton = bouton seul (2POS), pas de groupe a creer
    for j = 1, #g.idx do
      local i = g.idx[j]
      local b = btn[i]
      if type(b) ~= "table" then return T("LINE", g.ln) .. T("GROUP_SW_UNDEFINED", i) end
      if b.grp or b.single then return T("LINE", g.ln) .. T("GROUP_SW_TWICE", i) end
      if single then
        b.single = true
        if g.kind == "MOMENTARY" then b.mom = true end
      else
        if b.labelOff then return T("LINE", b.ln) .. T("TEXT_OFF_SINGLE") end
        b.grp = grp
        grp.m[j] = b
      end
    end
    if not single then groups[#groups + 1] = grp end
  end
  if owner.sound and #cfg.sounds + #owner.sound + 4 > M.MAXPATH then
    return T("LINE", owner.ln) .. T("PAGE_SOUND_PATH", M.MAXPATH, cfg.sounds .. owner.sound .. ".wav")
  end
  if owner.title and owner.name == "" then
    return pageRef(owner) .. T("COMMA_LINE", owner.ln) .. T("TITLE_NEEDS_NAME")
  end
  for i = 1, M.NB do
    local b = btn[i]
    if type(b) == "table" then
      if b.nav and not b.mom then
        return T("LINE", b.ln) .. T("NAV_OUT_MOMENTARY")
      end
      if b.lock then
        -- le cadenas : un bouton seul, sans sortie ni DEFAULT, donc toujours ferme (inactif) au demarrage
        if b.grp or b.mom then return T("LINE", b.ln) .. T("LOCK_SINGLE") end
        if #b.outs > 0 then return T("LINE", b.ln) .. T("LOCK_NO_OUT") end
        if b.def then return T("LINE", b.ln) .. T("LOCK_NO_DEFAULT") end
      end
      if b.mom then
        if b.def then return T("LINE", b.ln) .. T("MOM_NO_DEFAULT") end
        if b.bOn then return T("LINE", b.ln) .. T("MOM_NO_BLINK") end
      end
      b.offC = b.offC or cfg.ledOff
      local snd = b.snd or ""
      if b.sndOff and #b.sndOff > #snd then snd = b.sndOff end
      if snd ~= "" and #cfg.sounds + #snd + 4 > M.MAXPATH then
        return T("LINE", b.ln) .. T("SOUND_PATH", M.MAXPATH, cfg.sounds .. snd .. ".wav")
      end
      buttons[#buttons + 1] = b
    else
      btn[i] = nil
    end
  end
  return nil
end

-- Chaque inter logique / variable globale n'a qu'un seul proprietaire ; cases d'etat dans CELLS
-- Mode 6 positions : les 6 positions sont les boutons. Chaque page n'a qu'un groupe RADIO, qui reunit
-- tous ses boutons (une position allumee a la fois) ; pas de menu Footer, pas de cadenas.
local function checkSix(cfg)
  if not cfg.six then
    if cfg.sixApply then return T("SIX_APPLY_NEEDS") end
    return nil
  end
  if cfg.ftr then return T("SIX_FOOTER") end
  if cfg.btnSrc then return T("SIX_BUTTONS") end
  if cfg.lockArm then return T("SIX_LOCK") end
  for k = 1, #cfg.pages do
    local pg, g0 = cfg.pages[k], nil
    for i = 1, M.NB do
      local b = pg.btn[i]
      if type(b) == "table" then
        if not b.grp or b.grp.kind ~= "RADIO" then return pageRef(pg) .. T("COMMA_LINE", b.ln) .. T("SIX_RADIO") end
        if g0 and b.grp ~= g0 then return pageRef(pg) .. T("COMMA_LINE", b.ln) .. T("SIX_ONE_GROUP") end
        g0 = b.grp
      end
    end
  end
  return nil
end

local function checkOutputs(cfg)
  local e6 = checkSix(cfg)
  if e6 then return e6 end
  local lsOwner, gvOwner, gvOff = {}, {}, {}
  local buttons, groups = cfg.buttons, cfg.groups
  -- Boutons lies : des boutons hors groupe (pages et menu Footer) qui ont exactement les memes sorties
  -- partagent un seul etat (un appui sur l'un agit sur tous). Signature des sorties, dans n'importe quel ordre.
  local bySig = {}
  for k = 1, #buttons do
    local b = buttons[k]
    local tk = {}
    for j = 1, #b.outs do
      local o = b.outs[j]
      tk[j] = o.ls and ("L" .. o.ls) or ("G" .. o.gv .. "=" .. tostring(o.on) .. "/" .. tostring(o.off))
    end
    table.sort(tk)
    b.lsig = table.concat(tk, ";")
    b.link, b.lead = nil, nil
    if not b.grp and b.lsig ~= "" then
      local l = bySig[b.lsig]
      if l then
        if l[1].mom ~= b.mom then return T("LINE", b.ln) .. T("LINK_MOM") end
        l[#l + 1] = b
        b.link, b.lead = l, l[1]
      else
        bySig[b.lsig] = { b }
      end
    end
  end
  for k = 1, #buttons do
    local b = buttons[k]
    if b.lead then b.lead.link = b.link end
  end
  for k = 1, #buttons do
    local b = buttons[k]
    local sig = ""
    local me = b.lead or b
    for j = 1, #b.outs do
      local o = b.outs[j]
      if o.ls then
        local w = lsOwner[o.ls]
        if w and w ~= me then
          if b.grp or w.grp then return T("LINE", b.ln) .. T("LS_USED", o.ls + 1) end
          return T("LINE", b.ln) .. T("LINK_RULE", "L" .. (o.ls + 1))
        end
        lsOwner[o.ls] = me
        sig = sig .. "L" .. o.ls .. ";"
      else
        local gv = o.gv
        local own = b.grp or me
        if gvOwner[gv] and gvOwner[gv] ~= own then
          if not b.grp and not gvOwner[gv].m then return T("LINE", b.ln) .. T("LINK_RULE", "GV" .. (gv + 1)) end
          return T("LINE", b.ln) .. T("GV_USED", gv + 1)
        end
        gvOwner[gv] = own
        if o.off == nil then
          if not (b.grp and b.grp.kind == "RADIO") then
            return T("LINE", b.ln) .. T("GV_TWO_VALUES", gv + 1)
          end
        elseif gvOff[gv] ~= nil and gvOff[gv] ~= o.off then
          return T("LINE", b.ln) .. T("GV_SAME_OFF", gv + 1)
        else
          gvOff[gv] = o.off
        end
        sig = sig .. "G" .. gv .. "=" .. o.on .. ";"
      end
    end
    b.sig = sig
  end
  for k = 1, #groups do
    local m = groups[k].m
    for i = 1, #m do
      for j = i + 1, #m do
        if m[i].sig ~= "" and m[i].sig == m[j].sig then
          return T("LINE", m[j].ln) .. T("GROUP_SAME_OUTS")
        end
      end
    end
  end
  -- verrouillage : un seul cadenas (option LOCK), et LOCK_ARMED avec lui
  for k = 1, #buttons do
    local b = buttons[k]
    if b.lock then
      if cfg.lockBtn then return T("LINE", b.ln) .. T("LOCK_ONE") end
      cfg.lockBtn = b
    end
  end
  if cfg.lockBtn and not cfg.lockArm then
    return T("LINE", cfg.lockBtn.ln) .. T("LOCK_NEEDS_ARMED")
  end
  if cfg.lockArm and not cfg.lockBtn then return T("LOCK_NO_BUTTON") end
  if cfg.lockLs then
    if not cfg.lockArm then return T("LOCK_TOUCH_NEEDS") end
    if lsOwner[cfg.lockLs] then return T("LOCK_TOUCH_USED", cfg.lockLs + 1) end
  end
  if cfg.counter and gvOwner[cfg.counter] then
    return T("COUNTER_USED", cfg.counter + 1)
  end
  for n = cfg.cells + 1, M.MAXCELLS do
    local cell = cfg.status[n]
    if cell then
      return T("LINE", cell.ln) .. T("CELL_BEYOND", n, cfg.cells)
    end
  end
  -- telemetrie : une case du tableau d'etat montre le signe de sa voie ; chemins des annonces d'echec
  local te = cfg.tele
  if te then
    if te.snd and #cfg.sounds + #te.snd + 4 > M.MAXPATH then
      return T("SOUND_PATH", M.MAXPATH, cfg.sounds .. te.snd .. ".wav")
    end
    for i = 1, #te do
      local c = te[i]
      if c.snd and #cfg.sounds + #c.snd + 4 > M.MAXPATH then
        return T("LINE", c.ln) .. T("SOUND_PATH", M.MAXPATH, cfg.sounds .. c.snd .. ".wav")
      end
      for n = 1, M.MAXCELLS do
        local cell = cfg.status[n]
        if cell and cell.ch == c.ch then cell.tw = i end
      end
    end
  end
  return nil
end

-- Type d'un bouton de fonction (inter parametrable SWn) : 1 = momentane, 2 = a memoire (2POS),
-- nil = inconnu (firmware sans getSwitchInfo, ou reponse inattendue).
local function cfsType(name)
  if not (getSwitchInfo and getSourceIndex) then return nil end
  local ok, t = pcall(function()
    local si = getSourceIndex(name)
    if type(si) ~= "number" or si < 0 then return nil end
    local info = getSwitchInfo(si)
    if type(info) == "table" and info.isCustomisableSwitch == true then return info.type end
    return nil
  end)
  if ok then return t end
  return nil
end

-- Trim horizontal du manche droit, quelle que soit la langue de la radio.
-- Les trims sont les seules positions d'inter qui vont par paires "x-" / "x+" ; le firmware les
-- range toujours dans l'ordre direction, profondeur, gaz, ailerons (puis les trims auxiliaires).
-- Le manche droit commande horizontalement les ailerons (modes 1 et 2) ou la direction (modes 3 et 4).
-- Retourne les index des deux sens (gauche, droite), ou nil si la radio ne permet pas de le savoir.
-- Trims de la radio : index du premier inter de trim (le "-" du trim de direction), ou nil.
-- Les trims se suivent par paires "-" "+" dans l'ordre des manches : Rud, Ele, Thr, Ail.
local function trimBase()
  if not (switches and getSwitchName and getStickMode) then return nil end
  local l1 = getSwitchIndex("L01")
  if type(l1) ~= "number" or l1 < 2 then return nil end
  local pi, pn
  for idx, name in switches(1, l1 - 1) do
    if pi == idx - 1 and sub(name, -1) == "+" and sub(pn, -1) == "-" and sub(name, 1, -2) == sub(pn, 1, -2) then
      return pi
    end
    pi, pn = idx, name
  end
  return nil
end

-- Manche (0 Rud, 1 Ele, 2 Thr, 3 Ail) du trim place en Tn sur la radio, selon le mode (1 a 4) :
--   T1 horizontal droit, T2 vertical droit, T3 vertical gauche, T4 horizontal gauche
local TRIMPOS = { { 3, 3, 0, 0 }, { 2, 1, 2, 1 }, { 1, 2, 1, 2 }, { 0, 0, 3, 3 } }

-- Manche (0 a 3) du trim place en Tn, pour le mode de pilotage "mode" (1 a 4), ou nil
function M.trimStick(n, mode)
  local r = TRIMPOS[n]
  return r and r[mode]
end

-- Paire d'inters ("-", "+") du trim Tn (n = 1 a 4), quelle que soit la langue de la radio, ou nil
local function trimPair(n)
  local first = trimBase()
  if not first then return nil end
  local mode = getStickMode()
  if type(mode) ~= "number" or mode < 1 or mode > 4 then return nil end
  local a = first + 2 * TRIMPOS[n][mode]
  local na, nb = getSwitchName(a), getSwitchName(a + 1)
  if not (na and nb and sub(na, -1) == "-" and sub(nb, -1) == "+" and sub(na, 1, -2) == sub(nb, 1, -2)) then return nil end
  -- radio sans manches croises (volant et gachette) : ses trims s'appellent deja "T1".."T5"
  if match(na, "^T%d+%-$") then return nil end
  return a, a + 1
end

-- Trim horizontal du manche droit (T1) : page precedente, page suivante
local function rightTrim() return trimPair(1) end

-- Vrai si l'inter d'index idx est un sens de trim ("x-" ou "x+", par paire, avant les inters logiques) :
-- radio verrouillee, le moteur ne tient plus compte des trims qu'EdgeTX Switcher utilise.
function M.isTrim(idx)
  if not (getSwitchName and getSwitchIndex) or type(idx) ~= "number" then return false end
  local l1 = getSwitchIndex("L01")
  if type(l1) ~= "number" or idx >= l1 or idx < 1 then return false end
  local n = getSwitchName(idx)
  if type(n) ~= "string" or #n < 2 then return false end
  local last, base = sub(n, -1), sub(n, 1, -2)
  if last == "-" then return getSwitchName(idx + 1) == base .. "+" end
  if last == "+" then return getSwitchName(idx - 1) == base .. "-" end
  return false
end

-- Un inter du fichier -> index EdgeTX verifie. "what" = le parametre concerne, pour le message.
local function namedSwitch(what, name)
  local idx = M.switch(name)
  if not idx then
    -- T1- .. T4+ : trim designe par sa place sur la radio (comme sur le boitier), sans dependre de la
    -- langue de la radio ni du mode ; un inter qui porte vraiment ce nom reste prioritaire
    local n, dir = match(name, "^[Tt]([1-4])([%-+])$")
    if n then
      local a, b = trimPair(tonumber(n))
      idx = a and ((dir == "-") and a or b)
    end
  end
  if not idx then return nil, T("SW_NOT_FOUND", what, name) end
  if getSwitchValue(idx) == nil then
    return nil, T("SW_UNAVAILABLE", what, name)
  end
  return idx
end

-- Traduit les noms d'inters en index EdgeTX, et verifie que les variables globales existent.
-- "engine" : appel du moteur. Lui seul a besoin du type des boutons et du trim par defaut ; le
-- widget s'en passe (il affiche les erreurs du moteur), ce qui garde son chargement leger.
local function resolve(cfg, engine)
  -- barre du haut du mode tactile : largeur totale selon l'ecran, inters des zones SWITCH
  if cfg.touch and cfg.zones then
    local u, n = M.topbarUnits(LCD_W), 0
    for i = 1, #cfg.zones do n = n + cfg.zones[i].w end
    if n > u then return T("TOPBAR_FULL", u, n) end
    for i = 1, #cfg.zones do
      local z = cfg.zones[i]
      if z.t == "SWITCH" then
        local idx, e = namedSwitch("ZONE = SWITCH", z.sw)
        if not idx then return e end
        z.idx = idx
      end
    end
  end
  -- le nombre de variables globales depend de la radio (9 ou 15) : on interroge le firmware
  local getGV = model.getGlobalVariable
  if cfg.counter and getGV(cfg.counter, 0) == nil then
    return T("COUNTER_NO_GV", cfg.counter + 1)
  end
  local buttons = cfg.buttons
  for k = 1, #buttons do
    local outs = buttons[k].outs
    for j = 1, #outs do
      local gv = outs[j].gv
      if gv and getGV(gv, 0) == nil then
        return T("LINE", buttons[k].ln) .. T("GV_NOT_ON_RADIO", gv + 1)
      end
    end
  end

  -- Les boutons : les boutons de fonction SW1..SW6 de la radio, dans l'ordre de la ligne BUTTONS
  -- s'il y en a une ("-" en fin de ligne : pas de bouton a cet emplacement).
  --   sw[i]    index de l'inter lu (false : pas de bouton)
  --   swAny[i] true : chaque changement d'etat est un appui (bouton 2POS, a memoire)
  --            false : seul l'enfoncement est un appui (bouton Toggle, momentane)
  --   led[i]   nom du bouton dont la LED est pilotee (false : aucun)
  --   nbtn     nombre de boutons (emplacements 1 a nbtn)
  local src = cfg.btnSrc
  local setLed = setCFSLedColor
  cfg.sw, cfg.swAny, cfg.led, cfg.nbtn = {}, {}, {}, 0
  if cfg.six then
    -- 6 positions : aucun bouton de fonction lu, aucune LED pilotee (la radio montre la position)
    -- la source (valeur en 6 crans), sinon ses 6 positions d'inter (nom suivi de 1 a 6)
    local fi = getFieldInfo and getFieldInfo(cfg.six.src)
    if fi and fi.id then
      cfg.six.id = fi.id
    else
      local pos = {}
      for n = 1, 6 do
        pos[n] = M.switch(cfg.six.src .. n)
        if not pos[n] or getSwitchValue(pos[n]) == nil then return T("SIXPOS_UNKNOWN", cfg.six.src) end
      end
      cfg.six.pos = pos
    end
    if cfg.sixApply then
      local idx, e = namedSwitch("SIXPOS_APPLY", cfg.sixApply)
      if not idx then return e end
      cfg.six.apply = idx
    end
    for i = 1, M.NB do cfg.sw[i], cfg.swAny[i], cfg.led[i] = false, false, false end
    cfg.nbtn = M.NB
  end
  for i = 1, cfg.six and 0 or M.NB do
    local tok = src and src[i] or ("SW" .. i)
    cfg.sw[i], cfg.swAny[i], cfg.led[i] = false, false, false
    if tok ~= "-" then
      local n = sub(tok, 3)
      -- bouton de fonction : on lit sa position basse (allume)
      local idx = M.switch("SW" .. n .. "_")
      if not idx then
        if src then return T("BUTTONS_NO_SW", n) end
        return T("RADIO_NO_SW", n)
      end
      if getSwitchValue(idx) == nil then
        return T("SW_DISABLED", n)
      end
      cfg.sw[i], cfg.swAny[i], cfg.led[i] = idx, true, "SW" .. n
      cfg.nbtn = i
      if engine then
        local ty = cfsType("SW" .. n)
        if ty == 1 then cfg.swAny[i] = false end
        -- Sans LEDs pilotables par le script, la LED suit l'etat du bouton dans le firmware : en
        -- 2POS elle resterait allumee un appui sur deux, sans rapport avec la fonction. En Toggle
        -- elle ne s'allume que pendant l'appui. Type illisible : refuse aussi (aucun doute permis).
        if not setLed and ty ~= 1 then
          return T("SW_NEEDS_TOGGLE", n)
        end
      end
    end
  end
  -- un bouton decrit dans une page doit exister sur la radio
  for i = cfg.nbtn + 1, M.NB do
    for k = 1, #cfg.pages + 1 do
      local pg = cfg.pages[k] or cfg.ftr
      local b = pg and pg.btn[i]
      if type(b) == "table" then
        return T("LINE", b.ln) .. T("SW_NO_BUTTON", i)
      end
    end
  end

  -- Changement de page : PAGE_PREV et PAGE_NEXT donnent chacun 1 a MAXNAV inters, separes par une virgule
  -- (ou un espace). AUTO : le trim horizontal du manche droit, dans le bon sens. Ligne absente : aucune
  -- commande (les fleches du menu Footer sont la facon principale de tourner les pages ; un trim n'est
  -- jamais pris sans avoir ete choisi, car il peut servir au pilotage).
  -- Chaque inter n'est cite qu'une fois, et jamais dans les deux listes.
  if cfg.counter == nil then
    local lists, autos = {}, {}
    for d = 1, 2 do
      local what = (d == 1) and "PAGE_PREV" or "PAGE_NEXT"
      local v = (d == 1) and cfg.prev or cfg.next
      local t, auto = {}, false
      if v ~= nil then
        local n = 0
        for tok in string.gmatch(v, "[^,%s]+") do
          n = n + 1
          if n > M.MAXNAV then return T("NAV_MAX", what, M.MAXNAV) end
          if upper(tok) == "AUTO" then
            if auto then return T("TWICE", what, "AUTO") end
            auto = true
          else
            local idx, e = namedSwitch(what, tok)
            if not idx then return e end
            for j = 1, #t do
              if t[j] == idx then return T("TWICE", what, tok) end
            end
            t[#t + 1] = idx
          end
        end
        if n == 0 then return T("NAV_EMPTY", what) end
      end
      lists[d], autos[d] = t, auto
    end
    if engine and #cfg.pages > 1 and (autos[1] or autos[2]) then
      local a, b = rightTrim()
      if not a or getSwitchValue(a) == nil or getSwitchValue(b) == nil then
        return T("NAV_NO_TRIM")
      end
      for d = 1, 2 do
        if autos[d] then
          local idx = (d == 1) and a or b
          local t = lists[d]
          for j = 1, #t do
            if t[j] == idx then
              return T("NAV_AUTO_DUP", (d == 1) and "PAGE_PREV" or "PAGE_NEXT", tostring(getSwitchName(idx)))
            end
          end
          t[#t + 1] = idx
        end
      end
    end
    for i = 1, #lists[1] do
      for j = 1, #lists[2] do
        if lists[1][i] == lists[2][j] then
          return T("NAV_BOTH", tostring(getSwitchName(lists[1][i])))
        end
      end
    end
    cfg.prevList, cfg.nextList = lists[1], lists[2]
    -- plusieurs pages sans aucun moyen de les tourner (ni PAGE_PREV / PAGE_NEXT, ni fleche du menu Footer,
    -- ni mode tactile) : le widget le signale au demarrage, sans bloquer
    if #cfg.pages > 1 and #lists[1] == 0 and #lists[2] == 0 and not autos[1] and not autos[2] and not cfg.touch then
      local nav = false
      local f = cfg.ftr
      if f and f.btn then
        for i = 1, 6 do
          if f.btn[i] and f.btn[i].nav then nav = true end
        end
      end
      cfg.noNav = not nav
    end
  end

  -- Verrouillage de l'ecran tactile : l'inter logique doit etre Bistable et non persistant (au demarrage
  -- la radio n'est jamais verrouillee, meme si le moteur ne demarre pas)
  if engine and cfg.lockLs and model.getLogicalSwitch and LS_FUNC_STICKY then
    local ok, ls = pcall(model.getLogicalSwitch, cfg.lockLs)
    if not ok or type(ls) ~= "table" or ls.func ~= LS_FUNC_STICKY then
      return T("LOCK_TOUCH_STICKY", cfg.lockLs + 1)
    end
    if ls.persistent == true then
      return T("LOCK_TOUCH_PERSIST", cfg.lockLs + 1)
    end
  end
  if cfg.lockArm and not (getValue and MIXSRC_CH1) then return T("LOCK_NO_GETVALUE") end

  -- Menu Footer : l'inter qui l'affiche (SF_ par defaut), forcement un inter momentane (ou un trim, ou un
  -- inter logique). Seul le moteur le lit.
  local ftr = cfg.ftr
  if engine and ftr then
    local what = "[FOOTER_MENU] SWITCH"
    local list, n = {}, 0
    for name in string.gmatch(ftr.sw or "SF_", "[^,%s]+") do
      n = n + 1
      if n > M.MAXNAV then return T("NAV_MAX", what, M.MAXNAV) end
      local idx, e = namedSwitch(what, name)
      if not idx then return e end
      for j = 1, #list do
        if list[j] == idx then return T("TWICE", what, name) end
      end
      -- nom de l'inter sans "!" ni position, pour connaitre son type
      local base = string.gsub(name, "^!", "")
      base = string.gsub(base, "\226\134[\145\147]$", "")
      base = string.gsub(base, "[%^%-_]$", "")
      if getSwitchInfo and getSourceIndex then
        local ok, info = pcall(function()
          local si = getSourceIndex(base)
          if type(si) ~= "number" or si < 0 then return nil end
          return getSwitchInfo(si)
        end)
        if ok and type(info) == "table" then
          if info.isCustomisableSwitch == true then
            return T("FTR_SWITCH_CFS", what, name)
          end
          if info.type ~= 1 then
            return T("FTR_SWITCH_MOMENTARY", what, base)
          end
        end
      end
      for d = 1, 2 do
        local t = (d == 1) and cfg.prevList or cfg.nextList
        for j = 1, t and #t or 0 do
          if t[j] == idx then return T("FTR_SWITCH_NAV", what, name) end
        end
      end
      list[n] = idx
    end
    if n == 0 then return T("FTR_SWITCH_EMPTY") end
    cfg.ftrList = list
    cfg.momT = ftr.mt or 30
  end
  if cfg.mute then
    local idx, e = namedSwitch("MUTE", cfg.mute)
    if not idx then return e end
    cfg.muteIdx = idx
  end
  -- trims parmi les inters de page et du menu Footer : sans effet quand la radio est verrouillee
  local ts = {}
  local ls = { cfg.prevList, cfg.nextList, cfg.ftrList }
  for k = 1, 3 do
    local l = ls[k]
    for j = 1, l and #l or 0 do
      if M.isTrim(l[j]) then ts[l[j]] = true end
    end
  end
  cfg.trimSet = ts
  return nil
end

---------------------------------------------------------------------------------------------------
-- Mise en page. Calculee ici pour que le moteur la verifie au chargement (un fichier dont une page
-- ne tient pas a l'ecran est refuse : le moteur ne commande alors rien) et que le widget dessine
-- exactement ce qui a ete verifie.
---------------------------------------------------------------------------------------------------

-- Hauteur maxi d'une ligne de cases : 54 px sur un ecran de 480 px de large
local function capH(W) return floor(W * 9 / 80) end

-- Le texte tient-il dans la largeur w et la hauteur h avec la police fi ?
local function fits(sizeText, txt, fi, w, h)
  local tw, th = sizeText(txt, FONTS[fi])
  return tw <= w and th * 0.66 <= h, tw, th
end

-- Plus grande police (a partir de l'index from) ou le texte tient ; position du texte centre dans
-- le rectangle (x, y, bw, bh). Retourne aussi false si meme la plus petite ne convient pas.
function M.place(txt, x, y, bw, bh, w, h, from)
  local sizeText = lcd.sizeText
  local fi, tw, th, ok = #FONTS, 0, 0, false
  for i = from, #FONTS do
    ok, tw, th = fits(sizeText, txt, i, w, h)
    fi = i
    if ok then break end
  end
  return fi, x + floor((bw - tw) / 2), y + floor(bh / 2 - th * 0.47 + 0.5), ok
end

-- Tableau d'etat (commun a toutes les pages) : cases, hauteur de ligne, police unique (la plus
-- grande ou TOUS les textes parametres tiennent). Retourne S, ou nil et un message.
-- S.h = hauteur occupee en bas de la zone (0 sans tableau d'etat).
function M.statusLayout(cfg, W, H)
  local S = { n = 0, rows = 0, rs = 0, h = 0, x = {}, y = {}, w = {}, x0 = {}, y0 = {}, bw = {}, bh = {}, fi = STAFROM }
  if cfg.nstatus == 0 then return S end
  local n = cfg.cells
  local cols = cfg.scols
  if cols > n then cols = n end
  local rows = ceil(n / cols)
  local rs = floor((H - SEP) / (rows + 2))     -- place reservee a 2 lignes de boutons au moins
  local cap = capH(W)
  if rs > cap then rs = cap end
  local where = T("STATUS_REF", n, cfg.scols)
  if rs < MINRH then
    return nil, T("STATUS_ROWS", where, rows, W, H)
  end
  local cw = floor(W / cols)
  if cw < MINCW then
    return nil, T("STATUS_NARROW", where, cw)
  end
  local ytop = H - rows * rs
  S.n, S.rows, S.cols, S.rs, S.h, S.ytop = n, rows, cols, rs, rows * rs, ytop
  for i = 1, n do
    local col = (i - 1) % cols
    local x, cwi = col * cw, (col < cols - 1) and cw or (W - (cols - 1) * cw)
    local y = ytop + floor((i - 1) / cols) * rs
    S.x[i], S.y[i], S.w[i] = x, y, cwi
    -- cadre de la case : traits a cheval sur les limites des cases (aucune marge entre elles)
    local x0, y0, x1, y1 = x - 1, y - 1, x + cwi, y + rs
    if x0 < 0 then x0 = 0 end
    if y0 < 0 then y0 = 0 end
    if x1 > W - 1 then x1 = W - 1 end
    if y1 > H - 1 then y1 = H - 1 end
    S.x0[i], S.y0[i], S.bw[i], S.bh[i] = x0, y0, x1 - x0 + 1, y1 - y0 + 1
  end
  -- police : la plus grande ou tous les textes tiennent dans leur case
  local sizeText = lcd.sizeText
  local status = cfg.status
  -- Les polices vont de la plus large a la plus etroite : un texte qui tient dans une police tient
  -- dans les suivantes. On descend donc d'une police a chaque texte qui ne tient pas, sans revenir
  -- sur les textes deja verifies (cout : textes + polices, et non leur produit).
  local fi = STAFROM
  local h = rs - 2 * BORDER
  for i = 1, n do
    local cell = status[i]
    if cell then
      local vals, w = cell.vals, S.w[i] - 1
      for k = 1, #vals do
        while not fits(sizeText, vals[k].txt, fi, w, h) do
          if fi >= #FONTS then
            return nil, T("LINE", vals[k].ln) .. T("STATUS_TEXT_WIDE", vals[k].txt, i)
          end
          fi = fi + 1
        end
      end
    end
  end
  S.fi = fi
  return S
end

-- Libelle txt dans la case k de la mise en page L, avec la police fi : le texte tient-il (sans toucher
-- les traits ni les bouts arrondis), et ou le placer. Le meme calcul sert au choix de la police d'une
-- page (ici) et au dessin (widget) : ce qui a ete verifie est exactement ce qui est dessine.
-- Retourne : tient (bool), largeur du texte, y du texte, largeurs retirees a gauche et a droite par
-- les arrondis a la hauteur de l'encre.
function M.labelGeom(L, k, txt, fi)
  local by, bw, bh = L.by[k], L.bw[k], L.bh[k]
  local wmax = bw - 2 * (BORDER + 1)
  local tw, ty, yt, yb
  if byte(txt, 1) == 35 then
    -- pictogramme ("#NOM_ON") : carre de cote L.ps, centre dans la case, quelle que soit la police
    tw = L.ps
    if tw < MINPIC or tw > wmax then return false, tw end
    ty = by + floor((bh - tw) / 2)
    yt, yb = ty, ty + tw - 1
  else
    local th
    tw, th = lcd.sizeText(txt, FONTS[fi])
    if tw > wmax then return false, tw end          -- trop large meme sans arrondi : inutile d'aller plus loin
    ty = by + floor(bh / 2 - th * 0.47 + 0.5)
    local top, bot = inkRows(txt, fi, th)
    if bot == 0 then return true, tw, ty, 0, 0 end  -- que des espaces
    yt, yb = ty + top, ty + bot - 1                  -- premiere et derniere rangees encrees
  end
  local ok = true
  local il, ir = 0, 0
  if yt < by + BORDER or yb > by + bh - 1 - BORDER then ok = false end
  if L.rl[k] or L.rr[k] then
    -- un bout arrondi retire, a la hauteur de l'encre la plus eloignee du centre, la largeur de l'arc
    local R = L.rad[k]
    local cy = by + (bh - 1) / 2
    local dy = cy - yt
    if yb - cy > dy then dy = yb - cy end
    dy = dy + 0.5
    local ins = R
    if dy < R then ins = R - sqrt(R * R - dy * dy) end
    if L.rl[k] then il = ins end
    if L.rr[k] then ir = ins end
  end
  if tw > wmax - ceil(il) - ceil(ir) then ok = false end
  return ok, tw, ty, il, ir
end

-- Cote des pictogrammes pour une hauteur de ligne rh : la hauteur libre d'une case de bouton seul, au
-- plus la largeur de "PWM" en police moyenne ; le meme pour toutes les cases d'une mise en page
function M.picSide(rh)
  local ps = rh - 2 * GAPY - 2 * BORDER - 2 * PICPAD
  if ps > PICW then ps = PICW end
  return ps
end

-- Designation d'un texte de bouton dans les messages
local function textRef(txt)
  if byte(txt, 1) == 35 then return T("REF_PICTO", sub(txt, 2)) end
  return T("REF_TEXT", txt)
end

-- Rectangle d'une case. Un bord "detache" est rentre de quelques pixels, un bord normal est a cheval
-- sur la limite de la case (il se confond avec celui de la case voisine).
local function box(L, k, x, y, w, h, dl, dr, dt, db)
  local x0 = dl and (x + GAPX) or (x - 1)
  local x1 = dr and (x + w - GAPX - 1) or (x + w)
  local y0 = dt and (y + GAPY) or (y - 1)
  local y1 = db and (y + h - GAPY - 1) or (y + h)
  if x0 < 0 then x0 = 0 end
  if y0 < 0 then y0 = 0 end
  if x1 > L.W - 1 then x1 = L.W - 1 end
  if y1 > L.y0 + L.rows * L.rh - 1 then y1 = L.y0 + L.rows * L.rh - 1 end
  L.bx[k], L.by[k], L.bw[k], L.bh[k] = x0, y0, x1 - x0 + 1, y1 - y0 + 1
end

-- Cases des boutons d'une page pour une hauteur de ligne rh : rectangles, arrondis, cotes, temoins
-- de groupe, et palier de police des libelles (le plus grand ou tous les textes de la page tiennent
-- dans leur case). Retourne L, ou nil et un message.
-- yoff : haut de la premiere ligne de cases (0 pour une page ; le menu Footer est cale en bas de la zone)
local function buildPage(cfg, pg, W, H, rh, cols, rows, useInd, hasArc, onlyTier, yoff)
  yoff = yoff or 0
  local nb = cfg.nbtn
  local btn = pg.btn
  local sq = useInd and rh or 0          -- case carree du temoin de groupe
  local cw = floor((W - sq) / cols)
  -- cote des pictogrammes : la hauteur libre d'une case de bouton seul, au plus la largeur de "PWM" en
  -- police moyenne ; le meme pour toutes les cases de la page
  local ps = M.picSide(rh)
  local L = {
    W = W, H = H, rh = rh, sq = sq, rows = rows, cols = cols, nb = nb, ind = useInd, ps = ps, y0 = yoff,
    bx = {}, by = {}, bw = {}, bh = {}, row = {}, col = {},
    rad = {}, rl = {}, rr = {}, ls = {}, rs = {},       -- arrondis et nature des cotes
    dgrp = {}, derr = {}, dmem = {},                    -- par ligne : groupe qui y commence, erreur, membres
    geo = {},                                           -- par case : libelles deja places (police, largeur, y, arrondis)
  }
  if cw < MINCW then return nil, T("CELLS_NARROW", cw) end
  local lw = W - sq - (cols - 1) * cw
  -- premier bouton de chaque groupe sur cette page (pour le temoin de groupe)
  local first = {}
  for i = 1, nb do
    local b = btn[i]
    local g = b and b.grp
    if g and not first[g] then first[g] = i end
  end
  for i = 1, nb do
    local row = floor((i - 1) / cols) + 1
    local col = (i - 1) % cols
    L.row[i], L.col[i] = row, col
    local x = sq + col * cw
    local y = yoff + (row - 1) * rh
    local cwi = (col < cols - 1) and cw or lw
    local b = btn[i]
    local g = b and b.grp
    if g then
      -- Debut / fin du troncon de groupe : le bouton precedent / suivant n'est pas du meme groupe.
      -- (Un groupe peut etre coupe par un bouton qui n'en fait pas partie : chaque troncon est
      -- alors ferme et arrondi comme un groupe entier.)
      local p, n = btn[i - 1], (i < nb) and btn[i + 1] or nil
      local st = not (p and p.grp == g)
      local en = not (n and n.grp == g)
      box(L, i, x, y, cwi, rh, st, en, false, false)
      -- cote gauche : arrondi au debut du groupe, pointilles sinon (y compris en debut de ligne
      -- quand le groupe vient de la ligne du dessus) ; cote droit : arrondi en fin de groupe,
      -- pointilles en fin de ligne quand le groupe continue dessous, sinon rien (la case suivante
      -- trace les pointilles)
      L.rl[i], L.rr[i] = st, en
      L.ls[i] = st and 0 or 1
      L.rs[i] = en and 0 or ((col == cols - 1) and 1 or 2)
      if useInd and first[g] == i then
        if L.dgrp[row] then L.derr[row] = true end
        L.dgrp[row] = g
        local mem = {}
        for k = 1, nb do
          if btn[k] and btn[k].grp == g then mem[#mem + 1] = k end
        end
        L.dmem[row] = mem
      end
    else
      box(L, i, x, y, cwi, rh, true, true, true, true)        -- bouton seul ou inutilise
      L.rl[i], L.rr[i], L.ls[i], L.rs[i] = true, true, 0, 0
    end
    -- rayon des extremites = moitie de la hauteur ; coins carres si la case est trop petite pour
    -- un cadre arrondi ou si le firmware ne sait pas tracer d'arc
    local r = floor(L.bh[i] / 2)
    L.rad[i] = r
    if not hasArc or r < FRAME + 2 or L.bw[i] < 2 * r + 2 then L.rl[i], L.rr[i] = false, false end
  end
  if useInd then
    -- cases carrees (index 7 et 8) : detachees de la case de droite
    for row = 1, rows do box(L, 6 + row, 0, yoff + (row - 1) * rh, sq, rh, false, true, false, false) end
  end
  -- palier de police des libelles : le plus grand ou tous les textes de la page tiennent
  -- Meme principe que pour le tableau d'etat : on descend d'un palier a chaque texte qui ne tient
  -- pas, sans revenir sur les cases deja verifiees.
  -- onlyTier : seul ce palier est essaye (pas de descente) ; nil si un texte n'y tient pas
  local empty = cfg.empty
  local t = onlyTier or 1
  local fi = TIERS[t]
  local labelGeom = M.labelGeom
  local geo = L.geo
  for i = 1, nb do
    local b = btn[i]
    local t1, t2
    if b then t1, t2 = b.label, b.labelOff else t1 = (empty ~= "") and empty or nil end
    local g = {}
    geo[i] = g
    for k = 1, 2 do
      local txt = (k == 1) and t1 or t2
      while txt do
        local ok, tw, ty, il, ir = labelGeom(L, i, txt, fi)
        if ok then
          g[txt] = { fi, tw, ty, il, ir }           -- resultat garde pour le dessin (meme police, meme case)
          break
        end
        if onlyTier then return nil end
        if t >= #TIERS then
          return nil, T("LABEL_NO_FIT", textRef(txt), i)
        end
        t = t + 1
        fi = TIERS[t]
      end
    end
  end
  L.lab, L.tier = fi, t
  return L
end

-- Coupe un texte pour qu'il tienne dans la largeur w (police fi), en terminant par "..." ; ne coupe
-- jamais au milieu d'un caractere accentue (UTF-8). Recherche par dichotomie : 7 mesures environ pour
-- un nom de 50 caracteres, au lieu d'une par caractere retire.
local function cutText(sizeText, txt, fi, w)
  local f = FONTS[fi]
  if sizeText(txt, f) <= w then return txt end
  -- debut de caractere a la position i ou avant (un octet 10xxxxxx est la suite d'un caractere)
  local function start(i)
    while i > 1 do
      local c = byte(txt, i)
      if c < 128 or c >= 192 then break end
      i = i - 1
    end
    return i
  end
  -- plus grand n (octets gardes, fin de caractere) tel que txt[1..n] .. "..." tienne
  local lo, hi = 0, #txt          -- lo tient toujours (texte vide), hi ne tient pas
  while hi - lo > 1 do
    local mid = start(floor((lo + hi) / 2) + 1) - 1      -- fin du caractere qui precede
    if mid <= lo then mid = start(hi) - 1 end
    if mid <= lo then break end
    local s = match(sub(txt, 1, mid), "^(.-)%s*$") .. "..."
    if sizeText(s, f) <= w then lo = mid else hi = mid end
  end
  return match(sub(txt, 1, lo), "^(.-)%s*$") .. "..."
end

-- Mise en page complete d'une page dans une zone W x H, avec le tableau d'etat S.
-- Retourne L, ou nil et un message qui designe la page et la cause.
-- info (facultatif) : decisions memorisees pour cette page et cette zone (palier de police, hauteur
-- des lignes, titre). Remplie au premier calcul ; ensuite, seul le palier retenu est verifie, ce qui
-- evite de refaire la recherche du palier et le second calcul du titre a chaque changement de page.
-- Colonnes et lignes de boutons d'une page (ou du menu Footer), ou nil et un message
local function grid(cfg, pg, where)
  local nb = cfg.nbtn
  if nb < 1 then return nil, T("NO_BUTTON", where) end
  local cols = pg.cols or 3
  if cols > nb then cols = nb end
  local rows = ceil(nb / cols)
  if rows > 2 then
    return nil, where .. T("COMMA_LINE", pg.colsLn) .. T("COLS_ROWS", pg.cols, rows, ceil(nb / 2), nb)
  end
  return cols, rows
end

-- Hauteur des lignes de boutons : la meme sur toutes les pages et dans le menu Footer (place de 2 lignes)
local function rowHeight(S, W, H)
  local rh
  if S.n > 0 then rh = floor((H - SEP - S.h) / 2) else rh = floor(H / 2) end
  local cap = capH(W)
  if rh > cap then rh = cap end
  return rh
end

-- Mise en page du menu Footer : comme une page, sans temoin de groupe ni titre, avec la hauteur de
-- ligne commune, cale en bas de la zone (a la place du tableau d'etat). Retourne L, ou nil et un message.
-- info : comme pour pageLayout.
function M.footerLayout(cfg, S, W, H, info)
  local pg = cfg.ftr
  local where = "[FOOTER_MENU]"
  local cols, rows = grid(cfg, pg, where)
  if not cols then return nil, rows end
  local hasArc = (lcd.drawAnnulus ~= nil)
  local L, e
  if info and info.tier and info.W == W and info.H == H then
    L = buildPage(cfg, pg, W, H, info.rh, cols, rows, false, hasArc, info.tier, H - rows * info.rh)
  end
  if not L then
    local rh = rowHeight(S, W, H)
    if rh < MINRH then return nil, T("ROWS_NO_FIT", where) end
    L, e = buildPage(cfg, pg, W, H, rh, cols, rows, false, hasArc, nil, H - rows * rh)
    if not L then return nil, T("PAGE_NO_FIT", where, e, cols) end
    if info then info.W, info.H, info.tier, info.rh = W, H, L.tier, L.rh end
  end
  L.ftr = true
  return L
end

function M.pageLayout(cfg, S, page, W, H, info)
  local pg = cfg.pages[page]
  local where = pageRef(pg)
  local cols, rows = grid(cfg, pg, where)
  if not cols then return nil, rows end
  local nb = cfg.nbtn
  -- temoins de groupe : ON / OFF, ou MAIN (reglage general) ; une seule ligne : jamais
  local ind = pg.ind or "MAIN"
  if ind == "MAIN" then ind = cfg.indMain end
  local useInd = false
  if ind == "ON" and rows > 1 then
    for i = 1, nb do
      if pg.btn[i] and pg.btn[i].grp then useInd = true break end
    end
  end
  local hasArc = (lcd.drawAnnulus ~= nil)
  if info and info.tier and info.W == W and info.H == H then
    local L = buildPage(cfg, pg, W, H, info.rh, cols, rows, useInd, hasArc, info.tier)
    if L then
      L.page = page
      L.title, L.tfi, L.tx, L.ty = info.title, TITLEFONT, info.tx, info.ty
      return L
    end
  end
  local rh = rowHeight(S, W, H)
  if rh < MINRH then return nil, T("ROWS_NO_FIT", where) end
  local L, e = buildPage(cfg, pg, W, H, rh, cols, rows, useInd, hasArc)
  if not L then return nil, T("PAGE_NO_FIT", where, e, cols) end
  L.page = page
  -- titre : nom de la page, police "petit", centre entre les deux tableaux. Il ne fait jamais
  -- baisser la police des boutons ; s'il ne tient pas, il n'est pas affiche (sans erreur).
  if pg.title then
    local sizeText = lcd.sizeText
    local _, th = sizeText("A", FONTS[TITLEFONT])
    local need = th + 2 * TMARGIN
    local bottom = H - S.h                  -- haut du tableau d'etat (ou bas de la zone)
    local LT = L
    if bottom - rows * rh < need then
      -- lignes de boutons un peu moins hautes pour faire la place du titre, si la police des
      -- libelles ne baisse pas. Le palier est recherche a nouveau : des lignes moins hautes
      -- reduisent aussi le carre des temoins, donc les cases peuvent s'elargir.
      local rh2 = floor((bottom - need) / rows)
      if rh2 > rh then rh2 = rh end
      LT = nil
      if rh2 >= MINRH then
        local L2 = buildPage(cfg, pg, W, H, rh2, cols, rows, useInd, hasArc)
        if L2 and L2.tier <= L.tier then
          L2.page = page
          LT = L2
        end
      end
    end
    if LT then
      local txt = cutText(sizeText, pg.name, TITLEFONT, W - 2 * TSIDE)
      local tw = sizeText(txt, FONTS[TITLEFONT])
      local top = LT.rows * LT.rh
      LT.title, LT.tfi = txt, TITLEFONT
      LT.tx = floor((W - tw) / 2)
      LT.ty = top + floor((bottom - top - th) / 2)
      L = LT
    end
  end
  if info then
    info.W, info.H, info.tier, info.rh = W, H, L.tier, L.rh
    info.title, info.tx, info.ty = L.title, L.tx, L.ty
  end
  return L
end

---------------------------------------------------------------------------------------------------
-- Chargement par etapes : un widget n'a droit qu'a 20 000 instructions Lua par appel, le
-- chargement est donc decoupe. Le moteur, lui, enchaine toutes les etapes d'un coup (M.load).
---------------------------------------------------------------------------------------------------

local function fail(st, msg)
  st.err = st.path .. " - " .. msg
  st.cfg = nil
  st.iter = nil
  st.phase = 0
  return true
end

function M.begin()
  local st = { path = M.configPath(), phase = 1, ln = 0, k = 0 }
  local text, more = M.readFile(st.path)
  local err
  -- langue des messages : lue avant tout le reste (meme dans un fichier trop long, sur sa partie lue),
  -- pour que toutes les erreurs du fichier soient deja traduites
  if text then
    local lang = match("\n" .. text, "\n[ \t]*LANGUAGE[ \t]*=[ \t]*(%a+)")
    M.setLanguage(lang and upper(lang) or "EN")
  end
  if not text then
    err = T("FILE_MISSING", st.path)
  elseif more then
    err = st.path .. " - " .. T("FILE_TOO_BIG", floor(M.MAXFILE / 2))
  else
    local b1, b2 = byte(text, 1, 2)
    if (b1 == 255 and b2 == 254) or (b1 == 254 and b2 == 255) or find(sub(text, 1, 64), "\0", 1, true) then
      err = st.path .. " - " .. T("FILE_NOT_TEXT")
    end
  end
  if err then
    st.err = err
    st.phase = 0
    return st
  end
  if sub(text, 1, 3) == "\239\187\191" then text = sub(text, 4) end   -- BOM UTF-8
  st.iter = string.gmatch(text .. "\n", "(.-)\r?\n")
  st.cfg = {
    prev = nil, next = nil, counter = nil,
    sounds = "/SOUNDS/" .. M.LANGUAGES[LANG] .. "/", mute = nil, annPage = true, start = "MEMORY",
    ledOff = COLORS.RM_BLUE, hl = "FILL", digit = "FILL", shadow = true, empty = T("DEF_EMPTY"), annDelay = 60, annDelayPage = 30, popT = 300,
    indMain = "ON", lockText = T("DEF_LOCK"), statusDef = T("DEF_STATUS"), lang = LANG,
    pages = {}, buttons = {}, groups = {}, status = {}, nstatus = 0, cells = 6, scols = 3, touch = false, trims = false,
  }
  return st
end

-- Avance le chargement. Retourne true quand c'est fini : st.cfg contient alors le parametrage,
-- ou st.err le message d'erreur.
-- Un appel lit au plus n lignes ET au plus "budget" unites de travail (1 par ligne, plus 1 par
-- tranche de 16 caracteres pour une ligne qui n'est pas un commentaire) : le cout d'un appel reste
-- borne quel que soit le contenu du fichier, tres en dessous de la limite imposee aux widgets.
-- Le moteur (st.engine) verifie en plus la mise en page de chaque page (phase 5).
function M.step(st, n, budget)
  local phase = st.phase
  if phase == 1 then
    -- lecture du fichier
    local iter = st.iter
    local work = 0
    budget = budget or 60
    for _ = 1, n do
      local line = iter()
      if line == nil then
        st.iter = nil
        st.phase = 2
        return false
      end
      st.ln = st.ln + 1
      work = work + 1
      if byte(line, 1) ~= 35 then work = work + floor(#line / 16) end      -- 35 = "#"
      local e = parseLine(st, line)
      if e then return fail(st, T("LINE", st.ln) .. e) end
      if work >= budget then return false end
    end
    return false
  elseif phase == 2 then
    -- assemblage : une page par appel, puis le menu Footer
    local cfg = st.cfg
    local k = st.k
    local owner
    if k == 0 then
      if #cfg.pages == 0 then return fail(st, T("NO_PAGE")) end
    else
      owner = cfg.pages[k] or cfg.ftr
    end
    if owner then
      local e = link(cfg, owner)
      if e then return fail(st, e) end
    end
    st.k = k + 1
    if st.k > #cfg.pages + 1 then st.phase = 3 end
    return false
  elseif phase == 3 then
    local e = checkOutputs(st.cfg)
    if e then return fail(st, e) end
    st.phase = 4
    return false
  elseif phase == 4 then
    local e = resolve(st.cfg, st.engine)
    if e then return fail(st, e) end
    -- nombre de lignes de boutons de chaque page et du menu Footer (verifie aussi par le widget)
    local cfg = st.cfg
    for k = 1, #cfg.pages + 1 do
      local pg = cfg.pages[k] or cfg.ftr
      if pg then
        local c, ge = grid(cfg, pg, pageRef(pg))
        if not c then return fail(st, ge) end
      end
    end
    if st.engine then
      st.phase = 5
      st.k = 0
      return false
    end
    st.cfg.path = st.path
    st.phase = 0
  elseif phase == 5 then
    -- mise en page, verifiee pour un ecran 1 x 1 avec barre de titre : tableau d'etat, puis une page par appel
    local cfg = st.cfg
    if st.k == 0 then
      if not (lcd and lcd.sizeText) then return fail(st, T("COLOR_SCREEN")) end
      local W, H = M.screen()
      if not W then return fail(st, H) end
      if st.pass == 2 then
        -- deuxieme passage : la zone du contenu du mode tactile avec trims (plus petite que la vue 1 x 1)
        local G = M.appGeom(cfg, LCD_W, LCD_H)
        W, H = G.cw, G.ch
      end
      local S, e = M.statusLayout(cfg, W, H)
      if not S then return fail(st, e) end
      st.W, st.H, st.S = W, H, S
    else
      local L, e
      if st.k <= #cfg.pages then
        L, e = M.pageLayout(cfg, st.S, st.k, st.W, st.H)
        -- bas des lignes de boutons de la page la plus haute (le menu Footer ne doit pas les recouvrir)
        if L and L.rows * L.rh > (st.top or 0) then st.top, st.topPage = L.rows * L.rh, st.k end
      else
        L, e = M.footerLayout(cfg, st.S, st.W, st.H)
        if L and L.y0 < st.top + SEP then
          e = T("FTR_OVERLAP", L.rows, pageRef(cfg.pages[st.topPage]))
          L = nil
        end
      end
      if not L then return fail(st, e) end
      if st.k >= #cfg.pages + (cfg.ftr and 1 or 0) then
        st.S = nil
        if cfg.touch and cfg.trims and st.pass ~= 2 then
          st.pass, st.k, st.top = 2, 0, nil
          return false
        end
        st.phase = 0
        cfg.path = st.path
        return true
      end
    end
    st.k = st.k + 1
    return false
  end
  return true
end

-- Le parametrage est lu : la partie de la bibliotheque qui lit le fichier est rendue a la memoire. Il reste la mise en
-- page, les textes des messages et ce que les widgets relisent. (M.begin absent : la bibliotheque est a recharger.)
function M.dropReader()
  M.begin, M.step, M.load, M.configPath, M.setLanguage, M.switch, M.picto = nil, nil, nil, nil, nil, nil, nil
  M.pageRef, M.isTrim, M.PICNAMES = nil, nil, nil
end

-- Chargement complet en un appel (moteur). Retourne cfg, ou nil + message d'erreur.
function M.load()
  local st = M.begin()
  st.engine = true
  while not M.step(st, 1000, 100000) do end
  return st.cfg, st.err
end

return M
