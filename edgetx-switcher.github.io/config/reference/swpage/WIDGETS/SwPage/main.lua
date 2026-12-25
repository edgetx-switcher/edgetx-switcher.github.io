-- SwPage : widget "tableau des boutons" (EdgeTX 2.12+, radios a ecran couleur)
-- A placer dans /WIDGETS/SwPage/main.lua
--
-- Affichage seul : la page et les etats viennent du moteur /SCRIPTS/FUNCTIONS/swpage.lua,
-- les libelles et couleurs du fichier /SCRIPTS/SWPAGE/<nom du modele>.txt.
--
--   [ 1 ][ PCENT_1 | PCENT_2 | PCENT_3 ]       ligne 1 : boutons 1 a 3 (MAX_COLUMNS = 3)
--   [ 6 ][  FM-1   |  FM-2   |  FM-3   ]       ligne 2 : boutons 4 a 6
--              Nom de la page                  titre (TITLE = YES)
--   [ DISARMED ][ HORIZON ][ AIRM_OFF ]        tableau d'etat (CELLS, MAX_COLUMNS de [STATUS])
--   [ TORT_OFF ][ BUZZ_OFF ][  25MW   ]
--
--  * Le temoin de groupe (case carree de gauche) n'existe que sur une ligne ou un groupe COMMENCE :
--    il donne le numero du bouton actif de ce groupe (meme si ce bouton est sur l'autre ligne).
--    Sans aucun temoin sur la page, les boutons prennent toute la largeur.
--  * Les boutons d'un groupe se touchent. Seuls le bord gauche du PREMIER bouton du groupe et le bord
--    droit du DERNIER sont detaches : un groupe qui continue sur l'autre ligne n'a pas de retrait a
--    l'endroit ou il passe a la ligne.
--  * Un bouton seul (hors groupe) a une case detachee sur ses 4 cotes.
--  * Deux groupes qui commencent sur la meme ligne : "E" rouge dans le temoin.
--  * Debut et fin de groupe (et bouton seul) : extremites en demi-cercle. Les separations a
--    l'interieur d'un groupe sont en pointilles.
--  * Menu Footer (tant que son inter est actif) : il remplace le tableau d'etat, cale en bas de la zone,
--    sur toutes les pages ; les lignes de boutons de la page restent affichees. Un bouton MOMENTARY au
--    repos a une case en pointilles.
--  * Un texte de bouton peut etre un pictogramme (dessine ici, a partir des formes de PICDEF).
--
-- La mise en page (cases, polices, titre) est calculee par la bibliotheque, la meme que celle que
-- le moteur a verifiee au chargement. Le widget exige un ecran en disposition 1 x 1 avec barre de
-- titre (ou le plein ecran).
-- Mode tactile (TOUCH = ON) : seul sur une vue en disposition "App mode", il dessine aussi la barre du
-- haut ([TOPBAR]) et les trims (TRIMS = ON) ; un appui long sur l'ecran donne le plein ecran, ou le
-- toucher des cases et les touches de la radio sont envoyes au moteur (variable partagee SHM_CMD).
--
-- Robustesse : tout le dessin est protege (pcall) et reste tres en dessous de la limite de
-- 20 000 instructions Lua par appel imposee aux widgets ; aucune taille negative ou nulle n'est
-- passee aux fonctions lcd.

local LIBFILE = "/SCRIPTS/SWPAGE/swlib.lua"
local PADY    = 3      -- marge verticale mini du chiffre du temoin
local DARKEN  = 0.7    -- assombrissement de la couleur LED pour le fond d'une case active
local DASH    = 4      -- separations interieures d'un groupe : traits de 4 px...
local DOTGAP  = 3      -- ...espaces de 3 px, de 2 px de large (la largeur du trait plein)
local LINES   = 30     -- lignes du fichier de parametrage lues par rafraichissement (limite d'instructions)
local BORDER, FRAME = 2, 4

local floor, ceil, sqrt = math.floor, math.ceil, math.sqrt
local byte, sub, match, gmatch = string.byte, string.sub, string.match, string.gmatch
-- fonctions de dessin en variables locales : un acces direct au lieu de deux recherches par appel
local dFill, dRect, dText, dAnn = lcd.drawFilledRectangle, lcd.drawRectangle, lcd.drawText, lcd.drawAnnulus
local dTri, dCirc = lcd.drawFilledTriangle, lcd.drawFilledCircle
local SIX_MARK = lcd.RGB(255, 196, 0)       -- repere de la position physique du selecteur 6 positions
local fillRect, drawRect = dFill, dRect
local drawText, sizeText = dText, lcd.sizeText
local annulus = dAnn
local fillTri, fillCircle = dTri, dCirc

-- Origine du dessin. En mode tactile (vue en plein ecran), le contenu (pages, tableau d'etat, Footer)
-- est dessine dans la zone qu'EdgeTX donnerait aux widgets, sous la barre du haut et entre les trims :
-- les fonctions de dessin sont alors remplacees par des versions decalees. A l'origine (0, 0), ce
-- sont les fonctions du firmware elles-memes (aucun cout supplementaire).
local OX, OY = 0, 0
local function origin(x, y)
  if x == OX and y == OY then return end
  OX, OY = x, y
  if x == 0 and y == 0 then
    fillRect, drawRect, drawText, annulus, fillTri, fillCircle = dFill, dRect, dText, dAnn, dTri, dCirc
    return
  end
  fillRect = function(a, b, c, d, f) return dFill(a + OX, b + OY, c, d, f) end
  drawRect = function(a, b, c, d, f, t) return dRect(a + OX, b + OY, c, d, f, t) end
  drawText = function(a, b, c, f) return dText(a + OX, b + OY, c, f) end
  annulus = function(a, b, r1, r2, a1, a2, f) return dAnn(a + OX, b + OY, r1, r2, a1, a2, f) end
  fillTri = function(a, b, c, d, e, g, f) return dTri(a + OX, b + OY, c + OX, d + OY, e + OX, g + OY, f) end
  fillCircle = function(a, b, r, f) return dCirc(a + OX, b + OY, r, f) end
end
local lib
local FONTS, THIN, NFONTS                -- polices de la bibliotheque (de la plus grande a la plus petite)

local POW = { 1, 2, 4, 8, 16, 32 }
local DIGIT = { "1", "2", "3", "4", "5", "6" }

-- Vide avant et apres l'encre de chaque caractere (codes 32 a 95), en pixels + 48, tire des donnees
-- des polices du firmware. Sert a centrer l'ENCRE d'un libelle et non sa boite (en 24 px, "1" a
-- 5 px de vide a droite, "P" 1 px a gauche).
-- Une table par police pouvant servir aux libelles, pour les trois jeux de polices d'EdgeTX :
-- ecrans 480 px de large (standard), 320x240 (petit), 800x480 (grand).
-- Chaque ligne : hauteur de ligne, largeur du texte temoin SIG, vides a gauche, vides a droite.
-- Une police qui ne correspond a aucune ligne (autre langue, autre firmware) est centree sur sa
-- boite, sans correction.
local SIG = "MW1_%"
local BEAR_H = {
  { 51, 168, "021122112001022/231112212221132110323332330333323131020000120010",
    "<21121111201333029221222223223111/21110233300331111213/01010.21/" },
  { 42, 133, "021111112001022/131111111121122010212221220222212121020000120000",
    "9111110001011220171211111221221110111012222/1221110112000010/210" },
  { 71, 232, "042223224101134/352213313241143120424443441444424242130100230010",
    "@3103302130234413<231222334244222/212113444/1443231213010010.31/" },
}
local BEAR_D = {
  { 40, 112, "011111101000011/121101101110021010212221220222212121010000110000",
    "8200110001012110150100001111111110111011212/0221110101000000/20/" },
  { 33, 87, "010011001000011/120001101110011000111111110111111110010000010000",
    "610000/001/1111/040000000011110000100001111/0110000000/00/00/10/" },
  { 55, 156, "021112112001022/231112212121122010212222230222212121020000120000",
    ";210120102012230171101111222221110112102233/1321110102010/10/200" },
}
local BEAR_L = {
  { 29, 85, "0111111110000010121101101110011010111111120111111110010000110000",
    "6110110101011010151211111211111010111101121/0211010002000/0/0100" },
  { 23, 68, "0111100010000010110001101010011000111111110111111110010000010000",
    "510010000101101014110111111010000/10001121100121010000000/000100" },
  { 42, 116, "0221111120010020121102211120122110212221220222212121020000120010",
    "8220210102012021271211212221221110222102322012321201110010100210" },
}
local BEAR_B = {
  { 20, 56, "000000000000000/010000000000010000101110110111101010000000000000",
    "4000000001/01010020000000010000000010000011/0100000001/0000//00/" },
  { 17, 45, "000000000000000/010000000000000000000000000000000000000000000000",
    "31000000010000100100/0000010100000000/00010/000000/0010///000100" },
  { 27, 77, "010001001000011/110001101010011000101111110111101010010000010000",
    "610010/101000110141101111111110010000001111/0110000101/00000/100" },
}
local BEAR_S = {
  { 21, 56, "0110000010000010010001100010011000101110110111101010010000010000",
    "4100000101000/1003010000011011010/001001011/010000010000001/000/" },
  { 17, 46, "0100000000000000010000000000000000101110110111101010000000000000",
    "300001/0/10010000200/0000000100000001001010/0000000000/0000//000" },
  { 27, 77, "0111111110000010111101101110011010111111110111111110010000010000",
    "511000010101001004010000011111101/10010121100121010001000/000100" },
}
local BEAR_X = {
  { 17, 46, "0100000000000000010000000000000000101110110111101010000000000000",
    "300001/0/10010000200/0000000100000001001010/0000000000/0000//000" },
  { 14, 36, "0000000000000000000000000000000000000000000000000000000000000000",
    "310/00/0/1/00010020100000100010000001000011//100000001/00000/100" },
  { 23, 63, "0111000010000010110001100010011000111111110111111010010000010000",
    "411000/001001010030100000101110100011001111/0110000101/00000/11/" },
}
local BEARS = {}          -- par index de police : tables candidates
local BEARL, BEARR = {}, {}   -- par index de police : table reconnue (false : aucune), remplie au premier usage

local function initFonts()
  FONTS, THIN, NFONTS = lib.FONTS, lib.THIN, lib.NFONTS
  for i = 1, NFONTS do
    local f = FONTS[i]
    if f == XLSIZE then BEARS[i] = BEAR_H
    elseif f == DBLSIZE then BEARS[i] = BEAR_D
    elseif f == MIDSIZE then BEARS[i] = BEAR_L
    elseif f == BOLD then BEARS[i] = BEAR_B
    elseif f == 0 then BEARS[i] = BEAR_S
    elseif f == SMLSIZE then BEARS[i] = BEAR_X end
  end
end

-- Tables de la police d'index fi : (vides a gauche, vides a droite), ou false si elle n'est pas reconnue
local function bearings(fi)
  local l = BEARL[fi]
  if l == nil then
    l = false
    BEARR[fi] = false
    local cand = BEARS[fi]
    if cand then
      local tw, th = sizeText(SIG, FONTS[fi])
      for k = 1, #cand do
        local c = cand[k]
        if c[1] == th and c[2] == tw then
          l = c[3]
          BEARR[fi] = c[4]
          break
        end
      end
    end
    BEARL[fi] = l
  end
  return l, BEARR[fi]
end

---------------------------------------------------------------------------------------------------
-- Pictogrammes. Formes dessinees dans un carre de 100 x 100 (y vers le bas), mises a l'echelle du cote
-- du pictogramme. Trois parties separees par "|" : forme pleine (NOM_ON) | forme en contour (NOM_OFF) |
-- details de la forme pleine dessines en couleur contrastee. ">NOM MX" : forme NOM en miroir (MX) ou
-- tournee vers le haut (RU) ou le bas (RD).
--   T x1 y1 x2 y2 x3 y3      triangle plein          R x y l h        rectangle plein
--   F cx cy x1 y1 ... xn yn  polygone plein (en eventail depuis le point cx cy, vu de tous ses sommets)
--   C cx cy r                disque                  A cx cy r1 r2 a0 a1   anneau (angles : 0 = haut, sens horaire)
--   W x1 y1 x2 y2 e          trait d'epaisseur e     L x1 y1 ... xn yn     contour ferme (trait fin)
--   O cx cy r                cercle (trait fin)
---------------------------------------------------------------------------------------------------
local PICDEF = {
  ARROW_R  = "R 4 31 46 38;T 46 4 96 50 46 96|L 4 31 46 31 46 4 96 50 46 96 46 69 4 69",
  ARROW_L  = ">ARROW_R MX",
  ARROW_U  = ">ARROW_R RU",
  ARROW_D  = ">ARROW_R RD",
  NEXT     = "T 6 6 68 50 6 94;R 74 6 20 88|L 6 6 68 50 6 94;L 74 6 94 6 94 94 74 94",
  PREV     = ">NEXT MX",
  PLAY     = "T 16 4 94 50 16 96|L 16 4 94 50 16 96",
  PAUSE    = "R 18 12 22 76;R 60 12 22 76|L 18 12 40 12 40 88 18 88;L 60 12 82 12 82 88 60 88",
  SQUARE   = "R 14 14 72 72|L 14 14 86 14 86 86 14 86",
  CIRCLE   = "C 50 50 40|O 50 50 40",
  TRIANGLE = "T 50 10 92 86 8 86|L 50 10 92 86 8 86",
  STAR     = "F 50 54 50 8 61 39 94 40 68 60 77 91 50 73 23 91 32 60 6 40 39 39|L 50 8 61 39 94 40 68 60 77 91 50 73 23 91 32 60 6 40 39 39",
  PLUS     = "R 40 10 20 80;R 10 40 80 20|L 40 10 60 10 60 40 90 40 90 60 60 60 60 90 40 90 40 60 10 60 10 40 40 40",
  MINUS    = "R 8 36 84 28|L 8 36 92 36 92 64 8 64",
  CROSS    = "W 18 18 82 82 17;W 82 18 18 82 17|L 18 30 30 18 50 38 70 18 82 30 62 50 82 70 70 82 50 62 30 82 18 70 38 50",
  CHECK    = "F 41 66 10 52 23 39 41 57 77 21 90 34 41 83|L 10 52 23 39 41 57 77 21 90 34 41 83",
  PARAM    = "A 50 50 12 32 0 180;A 50 50 12 32 180 360;R 42 6 16 16;R 42 78 16 16;R 6 42 16 16;R 78 42 16 16;" ..
             "T 64 75 75 87 87 75;T 64 75 87 75 75 64;T 25 64 13 75 25 87;T 25 64 25 87 36 75;T 36 25 25 13 13 25;T 36 25 13 25 25 36;T 75 36 87 25 75 13;T 75 36 75 13 64 25|" ..
             "A 50 50 24 32 0 180;A 50 50 24 32 180 360;R 42 6 16 16;R 42 78 16 16;R 6 42 16 16;R 78 42 16 16;" ..
             "T 64 75 75 87 87 75;T 64 75 87 75 75 64;T 25 64 13 75 25 87;T 25 64 25 87 36 75;T 36 25 25 13 13 25;T 36 25 13 25 25 36;T 75 36 87 25 75 13;T 75 36 75 13 64 25",
  BOLT     = "T 62 4 22 58 60 48;T 38 96 78 42 40 52|L 62 4 22 58 40 53 38 96 78 42 60 47",
  BATTERY  = "R 8 26 78 48;R 86 40 8 20|L 8 26 86 26 86 74 8 74;R 86 40 8 20",
  POWER    = "A 50 54 26 38 30 330;R 43 4 14 46|A 50 54 32 38 30 330;R 46 4 8 46",
  SOUND    = "R 10 36 18 28;F 39 50 28 36 50 14 50 86 28 64;A 52 50 18 25 45 135;A 52 50 32 39 45 135|" ..
             "L 10 36 28 36 50 14 50 86 28 64 10 64;A 52 50 18 25 45 135;A 52 50 32 39 45 135",
  MUTE     = "R 10 36 18 28;F 39 50 28 36 50 14 50 86 28 64;W 62 34 90 66 9;W 90 34 62 66 9|" ..
             "L 10 36 28 36 50 14 50 86 28 64 10 64;W 62 34 90 66 9;W 90 34 62 66 9",
  WARNING  = "T 50 6 96 90 4 90|L 50 6 96 90 4 90;R 45 34 10 30;C 50 76 6|R 45 34 10 30;C 50 76 6",
  HOME     = "F 50 56 50 8 94 48 80 48 80 92 20 92 20 48 6 48|L 50 8 94 48 80 48 80 92 20 92 20 48 6 48",
  LOCK     = "A 50 40 16 26 270 360;A 50 40 16 26 0 90;R 24 40 10 12;R 66 40 10 12;R 14 50 72 42|" ..
             "A 50 40 16 26 270 360;A 50 40 16 26 0 90;R 24 40 10 12;R 66 40 10 12;L 14 50 86 50 86 92 14 92|C 50 66 7;R 46 66 8 14",
  UNLOCK   = "A 50 26 16 26 270 360;A 50 26 16 26 0 90;R 24 26 10 26;R 66 26 10 8;R 14 52 72 40|" ..
             "A 50 26 16 26 270 360;A 50 26 16 26 0 90;R 24 26 10 26;R 66 26 10 8;L 14 52 86 52 86 92 14 92|C 50 68 7;R 46 68 8 12",
  FLAG     = "R 14 8 8 86;F 40 32 22 10 86 10 70 32 86 54 22 54|R 14 8 8 86;L 22 10 86 10 70 32 86 54 22 54",
  MENU     = "R 12 16 76 14;R 12 43 76 14;R 12 70 76 14|R 12 20 76 6;R 12 47 76 6;R 12 74 76 6",
}
local PICS = {}               -- dessins prets ("#NOM_ON" -> cote -> operations). Prepares avant le premier
                              -- affichage pour tous les pictogrammes du fichier (leur nombre est donc borne)

local function tfPoint(kind, x, y)
  if kind == "MX" then return 100 - x, y end
  if kind == "RU" then return y, 100 - x end
  if kind == "RD" then return 100 - y, x end
  return x, y
end

-- Operations de dessin d'un pictogramme de cote s, relatives a son coin haut gauche :
-- { 1, triangle } { 2, rectangle } { 3, disque } { 4, anneau }. Retourne la liste, et celle des details
-- en couleur contrastee.
local function buildPic(key, s)
  local name, v = match(key, "^#(.+)_(O[NF]F?)$")
  local def = PICDEF[name]
  local kind
  local ref, k2 = match(def, "^>(%S+) (%S+)$")
  if ref then def, kind = PICDEF[ref], k2 end
  local fillS, lineS, kS = match(def .. "||", "^([^|]*)|([^|]*)|([^|]*)")
  local sc = (s - 1) / 100
  local T = floor(s / 12 + 0.5)
  if T < 2 then T = 2 end
  local function P(a) return floor(a * sc + 0.5) end
  local function quad(ops, x1, y1, x2, y2, e)
    -- trait de (x1, y1) a (x2, y2), d'epaisseur e pixels (coordonnees en pixels, non arrondies)
    local dx, dy = x2 - x1, y2 - y1
    local len = sqrt(dx * dx + dy * dy)
    if len < 0.5 then return end
    local h = e / 2
    if dx == 0 or dy == 0 then
      -- trait horizontal ou vertical : un rectangle (un seul dessin, au lieu d'un triangle par rangee)
      local xa, xb, ya, yb = x1, x2, y1, y2
      if xb < xa then xa, xb = xb, xa end
      if yb < ya then ya, yb = yb, ya end
      if dy == 0 then ya, yb = ya - h, ya + h else xa, xb = xa - h, xa + h end
      local x0, y0 = floor(xa + 0.5), floor(ya + 0.5)
      local w, hh = floor(xb + 0.5) - x0, floor(yb + 0.5) - y0
      if w < 1 then w = 1 end
      if hh < 1 then hh = 1 end
      ops[#ops + 1] = { 2, x0, y0, w, hh }
      return
    end
    local nx, ny = -dy / len * h, dx / len * h
    local ax, ay = floor(x1 + nx + 0.5), floor(y1 + ny + 0.5)
    local bx, by = floor(x2 + nx + 0.5), floor(y2 + ny + 0.5)
    local cx, cy = floor(x2 - nx + 0.5), floor(y2 - ny + 0.5)
    local qx, qy = floor(x1 - nx + 0.5), floor(y1 - ny + 0.5)
    ops[#ops + 1] = { 1, ax, ay, bx, by, cx, cy }
    ops[#ops + 1] = { 1, ax, ay, cx, cy, qx, qy }
  end
  local function parse(src, ops)
    for el in gmatch(src, "[^;]+") do
      local c = match(el, "^%s*(%a)")
      local n, m = {}, 0
      for num in gmatch(sub(el, 2), "%-?%d+") do
        m = m + 1
        n[m] = tonumber(num)
      end
      if c == "A" then
        local cx, cy = tfPoint(kind, n[1], n[2])
        local a0, a1 = n[5], n[6]
        if kind == "MX" then a0, a1 = 360 - n[6], 360 - n[5] end
        local r1, r2 = P(n[3]), P(n[4])
        if r2 <= r1 then r2 = r1 + 1 end
        ops[#ops + 1] = { 4, P(cx), P(cy), r1, r2, a0, a1 }
      elseif c == "R" then
        local xa, ya = tfPoint(kind, n[1], n[2])
        local xb, yb = tfPoint(kind, n[1] + n[3], n[2] + n[4])
        if xb < xa then xa, xb = xb, xa end
        if yb < ya then ya, yb = yb, ya end
        local x0, y0 = P(xa), P(ya)
        local w, h = P(xb) - x0, P(yb) - y0
        if w < 1 then w = 1 end
        if h < 1 then h = 1 end
        ops[#ops + 1] = { 2, x0, y0, w, h }
      elseif c == "C" or c == "O" then
        local cx, cy = tfPoint(kind, n[1], n[2])
        local r = P(n[3])
        if c == "C" then
          ops[#ops + 1] = { 3, P(cx), P(cy), r }
        else
          local r1 = r - T
          if r1 < 0 then r1 = 0 end
          ops[#ops + 1] = { 4, P(cx), P(cy), r1, r, 0, 180 }
          ops[#ops + 1] = { 4, P(cx), P(cy), r1, r, 180, 360 }
        end
      elseif c == "W" then
        local x1, y1 = tfPoint(kind, n[1], n[2])
        local x2, y2 = tfPoint(kind, n[3], n[4])
        quad(ops, x1 * sc, y1 * sc, x2 * sc, y2 * sc, n[5] * sc)
      else
        -- T, F, L : une suite de points
        local px, py = {}, {}
        local first = (c == "F") and 3 or 1
        if c == "F" then
          local cx, cy = tfPoint(kind, n[1], n[2])
          px[0], py[0] = P(cx), P(cy)
        end
        local np = 0
        for i = first, m - 1, 2 do
          local x, y = tfPoint(kind, n[i], n[i + 1])
          np = np + 1
          px[np], py[np] = x * sc, y * sc
        end
        if c == "T" then
          ops[#ops + 1] = { 1, P(px[1] / sc), P(py[1] / sc), P(px[2] / sc), P(py[2] / sc), P(px[3] / sc), P(py[3] / sc) }
        elseif c == "F" then
          for i = 1, np do
            local j = (i % np) + 1
            ops[#ops + 1] = { 1, px[0], py[0], floor(px[i] + 0.5), floor(py[i] + 0.5), floor(px[j] + 0.5), floor(py[j] + 0.5) }
          end
        else
          -- contour ferme : un trait par cote, un carre a chaque sommet pour fermer les angles
          local h = floor(T / 2)
          for i = 1, np do
            local j = (i % np) + 1
            quad(ops, px[i], py[i], px[j], py[j], T)
            ops[#ops + 1] = { 2, floor(px[i] + 0.5) - h, floor(py[i] + 0.5) - h, T, T }
          end
        end
      end
    end
  end
  local ops, kops = {}, {}
  parse((v == "OFF") and lineS or fillS, ops)
  if v ~= "OFF" then parse(kS, kops) end
  return ops, kops
end

local function drawOps(ops, x, y, col)
  for i = 1, #ops do
    local o = ops[i]
    local c = o[1]
    if c == 1 then
      fillTri(x + o[2], y + o[3], x + o[4], y + o[5], x + o[6], y + o[7], col)
    elseif c == 2 then
      fillRect(x + o[2], y + o[3], o[4], o[5], col)
    elseif c == 3 then
      fillCircle(x + o[2], y + o[3], o[4], col)
    else
      annulus(x + o[2], y + o[3], o[4], o[5], o[6], o[7], col)
    end
  end
end

-- Dessin pret du pictogramme "#NOM_ON" de cote s (construit au premier appel)
local function ensurePic(key, s)
  local ck = PICS[key]
  if not ck then
    ck = {}
    PICS[key] = ck
  end
  local d = ck[s]
  if not d then
    local ops, kops = buildPic(key, s)
    d = { ops, kops }
    ck[s] = d
  end
  return d
end

-- Pictogramme "#NOM_ON" de cote s, coin haut gauche (x, y), couleur col ; ombre noire si demandee
local function picture(key, s, x, y, col, shadow)
  local d = ensurePic(key, s)
  if shadow then drawOps(d[1], x + 1, y + 1, BLACK) end
  drawOps(d[1], x, y, col)
  if #d[2] > 0 then drawOps(d[2], x, y, (col == BLACK) and WHITE or BLACK) end
end

local function put(txt, fi, tx, ty, col, shadow)
  local f = FONTS[fi]
  local thin = THIN[fi]
  if shadow then
    drawText(tx + 1, ty + 1, txt, f + BLACK)
    if thin then drawText(tx + 2, ty + 1, txt, f + BLACK) end
  end
  drawText(tx, ty, txt, f + col)
  if thin then drawText(tx + 1, ty, txt, f + col) end
end

local function message(w, txt)
  origin(0, 0)
  local z = w.zone
  local zw, zh = z.w, z.h
  if zw < 1 or zh < 1 then return end
  fillRect(0, 0, zw, zh, BLACK)
  if zw > 16 and zh > 8 then lcd.drawTextLines(4, 2, zw - 8, zh - 4, txt, SMLSIZE + WHITE) end
end

-- Cotes d'une case : 0 = trait plein, 1 = pointilles (interieur d'un groupe), 2 = rien (trace par la voisine)
-- Les cotes arrondis (debut / fin de groupe, bouton seul) sont des demi-cercles ("pilule").
--
-- Geometrie du firmware (LVGL, verifiee en compilant son moteur de dessin) : un arc de rayon r et de
-- centre (cx, cy) occupe les colonnes cx - r .. cx + r - 1 et les rangees cy - r .. cy + r - 1, soit
-- 2r pixels ; la moitie gauche va de cx - r a cx - 1, la moitie droite de cx a cx + r - 1.
-- Angles : 0 = haut, sens horaire (180..360 = moitie gauche, 0..180 = moitie droite).

-- Pointilles verticaux de ya a yb (inclus) : traits de DASH px espaces de DOTGAP px
local function dashes(x, ya, yb, col)
  local step = DASH + DOTGAP
  local last = yb - DASH + 1                       -- dernier depart possible d'un trait entier
  for yy = ya, last, step do
    fillRect(x, yy, BORDER, DASH, col)
  end
  if last >= ya then ya = ya + (floor((last - ya) / step) + 1) * step end
  if ya <= yb then fillRect(x, ya, BORDER, yb - ya + 1, col) end      -- dernier trait, raccourci
end

-- Pointilles horizontaux de xa a xb (inclus), sur BORDER rangees a partir de y
local function hdashes(xa, xb, y, col)
  local step = DASH + DOTGAP
  local last = xb - DASH + 1
  for xx = xa, last, step do
    fillRect(xx, y, DASH, BORDER, col)
  end
  if last >= xa then xa = xa + (floor((last - xa) / step) + 1) * step end
  if xa <= xb then fillRect(xa, y, xb - xa + 1, BORDER, col) end
end

-- Pointilles le long d'un quart de cercle de rayon r : angles (debut, fin) de chaque trait dans un quart
-- de 0 a 90 degres, calcules une fois par rayon (traits et espaces de la longueur des pointilles droits)
local ARCS = {}
local function arcDashes(r)
  local a = ARCS[r]
  if not a then
    a = {}
    local rm = r - BORDER / 2
    local n = floor(math.pi / 2 * rm / (DASH + DOTGAP) + 0.5)
    if n < 1 then n = 1 end
    local seg = 90 / n
    local da = seg * DASH / (DASH + DOTGAP)
    for j = 0, n - 1 do
      local a0 = floor(j * seg + (seg - da) / 2 + 0.5)
      local a1 = floor(j * seg + (seg + da) / 2 + 0.5)
      if a1 <= a0 then a1 = a0 + 1 end
      a[#a + 1] = a0
      a[#a + 1] = a1
    end
    ARCS[r] = a
  end
  return a
end

-- Contour en pointilles d'une case (bouton MOMENTARY au repos), arrondis compris
local function dashedOutline(x, y, w, h, r, rl, rr, col)
  local x1, y1 = x + w - 1, y + h - 1
  local xa, xb = x, x1
  local cy, cyb = y + r, y1 - r + 1
  if rl or rr then
    local a = arcDashes(r)
    local na = #a
    local ends = (rl and 1 or 0) + (rr and 2 or 0)
    for e = 1, 2 do
      if ends == e or ends == 3 then
        -- extremite gauche (e = 1) : quarts 180..270 (bas) et 270..360 (haut) ; droite : 0..90 (haut) et 90..180 (bas)
        local cx = (e == 1) and (x + r) or (x1 - r + 1)
        local qa, qb = 270, 180
        if e == 2 then qa, qb = 0, 90 end
        for j = 1, na, 2 do
          annulus(cx, cy, r - BORDER, r, qa + a[j], qa + a[j + 1], col)
          annulus(cx, cyb, r - BORDER, r, qb + a[j], qb + a[j + 1], col)
        end
      end
    end
  end
  if rl then xa = x + r else dashes(x, y, y1, col) end
  if rr then xb = x1 - r else dashes(x1 - BORDER + 1, y, y1, col) end
  if xb >= xa then
    hdashes(xa, xb, y, col)
    hdashes(xa, xb, y1 - BORDER + 1, col)
  end
end

-- Extremite arrondie d'une case (x..x1, y..y1) de rayon r = moitie de la hauteur :
--   th > 0 : demi-anneau d'epaisseur th (contour ou cadre)
--   th = 0 : demi-disque (fond), 1 px en retrait du bord exterieur pour rester sous le contour
local function cap(x, y, x1, y1, r, th, left, col)
  local ro, ri = r, r - th
  if th == 0 then ro, ri = r - 1, 0 end
  local cy, cyb = y + r, y1 - r + 1
  local cx, a = x1 - r + 1, 0
  if left then cx, a = x + r, 180 end
  if cy == cyb then
    annulus(cx, cy, ri, ro, a, a + 180, col)            -- hauteur paire : un seul demi-cercle
  else
    -- hauteur impaire : deux quarts de cercle et, entre eux, la rangee du milieu
    local n = ro - ri
    if left then
      annulus(cx, cy, ri, ro, 270, 360, col)
      annulus(cx, cyb, ri, ro, 180, 270, col)
      fillRect(cx - ro, cy, n, 1, col)
    else
      annulus(cx, cy, ri, ro, 0, 90, col)
      annulus(cx, cyb, ri, ro, 90, 180, col)
      fillRect(cx + ri, cy, n, 1, col)
    end
  end
end

-- Fond d'une case, avec ses arrondis
local function shape(x, y, w, h, r, rl, rr, col)
  local x1, y1 = x + w - 1, y + h - 1
  local xa, xb = x, x1
  if rl then
    cap(x, y, x1, y1, r, 0, true, col)
    xa = x + r
  end
  if rr then
    cap(x, y, x1, y1, r, 0, false, col)
    xb = x1 - r
  end
  fillRect(xa, y, xb - xa + 1, h, col)
end

-- Contour d'une case (epaisseur th), avec ses arrondis et ses cotes pleins / pointilles / absents
local function outline(x, y, w, h, r, rl, rr, ls, rs, th, col)
  local x1, y1 = x + w - 1, y + h - 1
  local xa, xb = x, x1
  if rl then
    cap(x, y, x1, y1, r, th, true, col)
    xa = x + r
  elseif ls == 0 then
    fillRect(x, y, th, h, col)
  elseif ls == 1 then
    dashes(x, y + th, y1 - th, col)
  end
  if rr then
    cap(x, y, x1, y1, r, th, false, col)
    xb = x1 - r
  elseif rs == 0 then
    fillRect(x1 - th + 1, y, th, h, col)
  elseif rs == 1 then
    dashes(x1 - BORDER + 1, y + th, y1 - th, col)
  end
  fillRect(xa, y, xb - xa + 1, th, col)
  fillRect(xa, y1 - th + 1, xb - xa + 1, th, col)
end

-- Position (memorisee) d'un libelle dans la case k, avec la police de la page : la bibliotheque donne
-- la place libre entre les traits et les arrondis (le calcul qui a servi a choisir la police), le
-- widget centre l'ENCRE des lettres dans cette place.
local function label(L, k, txt)
  local c = L.pl[k]
  local p = c[txt]
  if not p then
    p = {}
    local fi = L.lab
    local tw, ty, il, ir
    local g = L.geo[k] and L.geo[k][txt]
    if g and g[1] == fi then
      tw, ty, il, ir = g[2], g[3], g[4], g[5]               -- deja calcule pendant la mise en page
    else
      local _
      _, tw, ty, il, ir = lib.labelGeom(L, k, txt, fi)
    end
    local cl = L.bx[k] + BORDER + il
    local cr = L.bx[k] + L.bw[k] - 1 - BORDER - ir
    local lb, rb = 0, 0
    if byte(txt, 1) == 35 then
      -- pictogramme : carre de cote tw centre entre les traits et les arrondis
      p[1], p[2], p[3] = fi, floor((cl + cr + 1 - tw) / 2 + 0.5), ty
      c[txt] = p
      return p
    end
    if #txt > 0 then
      local bl, br = bearings(fi)
      if bl then
        local c1, c2 = byte(txt, 1), byte(txt, #txt)
        if c1 >= 32 and c1 <= 95 then lb = byte(bl, c1 - 31) - 48 end
        if c2 >= 32 and c2 <= 95 then rb = byte(br, c2 - 31) - 48 end
      end
    end
    if THIN[fi] then rb = rb - 1 end      -- police doublee d'1 px a droite (voir put)
    p[1] = fi
    p[2] = floor((cl + cr + 1 - (tw - lb - rb)) / 2 + 0.5) - lb
    p[3] = ty
    c[txt] = p
  end
  return p
end

-- Couleurs des cases d'une mise en page (page ou menu Footer)
local function colorize(L, btn)
  L.pl = {}
  L.fill, L.edge, L.dark = {}, {}, {}
  L.fillOff, L.edgeOff, L.darkOff = {}, {}, {}           -- couleur OFF (seulement si donnee sur la ligne)
  L.dg = { {}, {} }                                      -- textes des temoins, par ligne
  for i = 1, L.nb do
    L.pl[i] = {}
    local b = btn[i]
    if b then
      local c = b.onC
      local rd, gr, bl = floor(c[1] * DARKEN), floor(c[2] * DARKEN), floor(c[3] * DARKEN)
      L.fill[i] = lcd.RGB(rd, gr, bl)
      L.edge[i] = lcd.RGB(c[1], c[2], c[3])
      L.dark[i] = (0.299 * rd + 0.587 * gr + 0.114 * bl) > 150      -- fond clair : texte noir
      if b.offShow then
        c = b.offC
        rd, gr, bl = floor(c[1] * DARKEN), floor(c[2] * DARKEN), floor(c[3] * DARKEN)
        L.fillOff[i] = lcd.RGB(rd, gr, bl)
        L.edgeOff[i] = lcd.RGB(c[1], c[2], c[3])
        L.darkOff[i] = (0.299 * rd + 0.587 * gr + 0.114 * bl) > 150
      end
    end
  end
  return L
end

-- Mise en page d'une page : celle de la bibliotheque, plus les couleurs des cases
local function layout(w, page)
  local z, cfg = w.Z, w.cfg
  local info = w.info[page]
  if not info then
    info = {}
    w.info[page] = info
  end
  local L, e = lib.pageLayout(cfg, w.S, page, z.w, z.h, info)
  if not L then
    w.L = { page = page, W = z.w, H = z.h, err = e }
    return w.L
  end
  w.L = colorize(L, cfg.pages[page].btn)
  return w.L
end

-- Mise en page du menu Footer (la meme sur toutes les pages)
local function footerLayout(w)
  local z, cfg = w.Z, w.cfg
  local L, e = lib.footerLayout(cfg, w.S, z.w, z.h, w.finfo)
  if not L then
    w.FTL = { W = z.w, H = z.h, err = e }
  else
    w.FTL = colorize(L, cfg.ftr.btn)
  end
  return w.FTL
end

-- Tableau d'etat (en bas de la zone, identique sur toutes les pages)
-- alarm : menu Footer affiche par-dessus le tableau d'etat. Seules les cases qui clignotent sont alors
-- dessinees, et seulement pendant leur phase allumee, sur un fond noir qui masque le Footer a cet endroit
local TMARK = { "#CHECK_ON", "#CROSS_ON" }
local TCOL = { lcd.RGB(40, 230, 70), lcd.RGB(255, 60, 60) }
local function statusDraw(w, t, alarm)
  local cfg = w.cfg
  -- telemetrie : 2 bits par voie suivie (0 rien, 1 etat confirme, 2 non confirme)
  local tm = cfg.tele and getShmVar and getShmVar(lib.SHM_TELE) or 0
  if type(tm) ~= "number" or tm < 0 then tm = 0 end
  local S = w.S
  local rs, fi = S.rs, S.fi
  local shadow = cfg.shadow
  local status = cfg.status
  local pl = S.pl
  for i = 1, S.n do
    local x0, y0, bw, bh = S.x0[i], S.y0[i], S.bw[i], S.bh[i]
    local cell = status[i]
    local best
    if cell then
      -- valeur parametree la plus proche de la valeur actuelle de la voie
      local v = getValue(MIXSRC_CH1 + cell.ch - 1)
      if type(v) ~= "number" then v = 0 end
      local pct = v * 100 / 1024
      local vals = cell.vals
      local dmin
      for k = 1, #vals do
        local d = vals[k].v - pct
        if d < 0 then d = -d end
        if not dmin or d < dmin then
          dmin = d
          best = vals[k]
        end
      end
    end
    local txt = cell and (best and best.txt or cfg.statusDef)
    local mode = best and best.mode or "NONE"
    -- clignotement : pendant la phase eteinte, la case est dessinee sans fond ni cadre colore
    if best and best.bOn and (t % (best.bOn + best.bOff)) >= best.bOn then mode = "NONE" end
    if not alarm or (mode ~= "NONE" and best.bOn) then
    if alarm then fillRect(x0, y0, bw, bh, BLACK) end
    local dark = false
    if mode ~= "NONE" and not best.edge then
      local c = best.col
      local r, g, bl = floor(c[1] * DARKEN), floor(c[2] * DARKEN), floor(c[3] * DARKEN)
      best.fill = lcd.RGB(r, g, bl)
      best.edge = lcd.RGB(c[1], c[2], c[3])
      best.dark = (0.299 * r + 0.587 * g + 0.114 * bl) > 150
    end
    if mode == "FILL" then
      fillRect(x0, y0, bw, bh, best.fill)
      dark = best.dark
    end
    drawRect(x0, y0, bw, bh, BLACK, BORDER)
    if mode == "FRAME" then drawRect(x0, y0, bw, bh, best.edge, FRAME) end
    if txt then
      local c = pl[i]
      local p = c[txt]
      if not p then
        local tw, th = sizeText(txt, FONTS[fi])
        p = { fi, S.x[i] + floor((S.w[i] - tw) / 2), S.y[i] + floor(rs / 2 - th * 0.47 + 0.5) }
        c[txt] = p
      end
      if dark then
        put(txt, fi, p[2], p[3], BLACK, false)
      else
        put(txt, fi, p[2], p[3], WHITE, shadow)
      end
    end
    end
  end
  -- signes de la telemetrie, par-dessus les cases : petite coche verte ou petite croix rouge sur un disque noir,
  -- dans le coin (pas sur les alarmes montrees par-dessus le menu Footer)
  if tm > 0 and not alarm then
    for i = 1, S.n do
      local cell = status[i]
      local m = cell and cell.tw and floor(tm / 4 ^ (cell.tw - 1)) % 4 or 0
      if m == 1 or m == 2 then
        local bw = S.bw[i]
        local r = floor((rs < bw / 3 and rs or bw / 3) * 0.14)
        if r < 5 then r = 5 end
        local cx, cy = S.x0[i] + bw - r - 2, S.y0[i] + r + 2
        fillCircle(cx, cy, r + 1, WHITE)
        fillCircle(cx, cy, r, BLACK)
        picture(TMARK[m], 2 * r - 2, cx - r + 1, cy - r + 1, TCOL[m], false)
      end
    end
  end
end

-- Temoin de groupe d'une ligne : numero du bouton actif du groupe qui commence sur cette ligne
local function digitCell(w, L, row, mask)
  if not L.dgrp[row] then return end
  local k = 6 + row
  local x, y, bw, bh = L.bx[k], L.by[k], L.bw[k], L.bh[k]
  local cfg = w.cfg
  -- code = bits des boutons actifs du groupe (64 = erreur : deux groupes sur la ligne)
  local act, code = 0, 0
  local mem = L.dmem[row]
  if L.derr[row] then
    code = 64
  else
    for j = 1, #mem do
      local i = mem[j]
      if floor(mask / POW[i]) % 2 == 1 then
        code = code + POW[i]
        act = (act == 0) and i or -1
      end
    end
  end
  local fondo = (cfg.digit == "FILL") and act > 0
  if fondo then fillRect(x, y, bw, bh, L.fill[act]) end
  drawRect(x, y, bw, bh, BLACK, BORDER)
  if act > 0 and not fondo then drawRect(x, y, bw, bh, L.edge[act], FRAME) end
  if code == 0 then return end
  -- texte et position : calcules une seule fois par combinaison (aucune chaine creee a l'affichage)
  local d = L.dg[row][code]
  if not d then
    local txt = "E"
    if code ~= 64 then
      txt = ""
      for j = 1, #mem do
        if floor(code / POW[mem[j]]) % 2 == 1 then txt = txt .. DIGIT[mem[j]] end
      end
    end
    d = {}
    d[1], d[2], d[3] = lib.place(txt, x, y, bw, bh, bw - 2 * BORDER - 2, bh - 2 * PADY - BORDER, 1)
    d[4] = txt
    L.dg[row][code] = d
  end
  if code == 64 then
    put(d[4], d[1], d[2], d[3], RED, cfg.shadow)
  elseif fondo and L.dark[act] then
    put(d[4], d[1], d[2], d[3], BLACK, false)
  else
    put(d[4], d[1], d[2], d[3], WHITE, cfg.shadow)
  end
end

-- Cases des boutons d'une mise en page L (page ou menu Footer) : fonds, contours, textes ou
-- pictogrammes, cadres colores
local function cells(w, L, btn, mask, fault, t)
  local cfg = w.cfg
  local hl = cfg.hl
  local shadow = cfg.shadow
  local nb = L.nb
  local bx, by, bw, bh, rad, rl, rr = L.bx, L.by, L.bw, L.bh, L.rad, L.rl, L.rr

  -- 1re passe : couleur montree par chaque case. HI = c'est la couleur ON (dessinee par-dessus les
  -- couleurs OFF voisines). INK = couleur d'un pictogramme hors fond colore.
  local FL, ED, DK, HI, ON, INK = w.FL, w.ED, w.DK, w.HI, w.ON, w.INK
  local fondo, cadre = (hl == "FILL"), (hl == "FRAME")
  for i = 1, nb do
    local b = btn[i]
    local c, hi = nil, false
    local on = floor(mask / POW[i]) % 2 == 1
    ON[i] = on
    DK[i] = false
    INK[i] = WHITE
    if b then
      -- couleur montree : ON si actif, sinon OFF si elle est donnee sur la ligne du bouton.
      -- Clignotement (phase eteinte) : BLINK=ACTIVE, actif -> aspect inactif ; BLINK=INACTIVE, inactif -> sans couleur
      -- MOMENTARY au repos : case en pointilles, sans couleur (le pictogramme prend la couleur OFF)
      local off = b.bOn and (on ~= b.bLow) and (t % (b.bOn + b.bOff)) >= b.bOn
      if on and not off then
        hi = true
        INK[i] = L.edge[i]
        if fondo then c = L.fill[i] DK[i] = L.dark[i] elseif cadre then c = L.edge[i] end
      elseif L.edgeOff[i] and not (off and not on) then
        INK[i] = L.edgeOff[i]
        if not b.mom then
          if fondo then c = L.fillOff[i] DK[i] = L.darkOff[i] elseif cadre then c = L.edgeOff[i] end
        end
      end
    end
    FL[i] = fondo and c or false
    ED[i] = cadre and c or false
    HI[i] = hi
  end

  -- fonds : couleurs OFF d'abord, couleur ON ensuite (elle l'emporte la ou deux cases se touchent)
  if fondo then
    for pass = 1, 2 do
      for i = 1, nb do
        if FL[i] and HI[i] == (pass == 2) then
          shape(bx[i], by[i], bw[i], bh[i], rad[i], rl[i], rr[i], FL[i])
        end
      end
    end
  end

  -- contours noirs, pointilles, textes
  local col = L.col
  for i = 1, nb do
    local b = btn[i]
    local x, y, w0, h0 = bx[i], by[i], bw[i], bh[i]
    -- pas de pointilles sur un fond : ni celui de la case, ni celui de sa voisine de gauche
    local ls, rs = L.ls[i], L.rs[i]
    if ls == 1 and (FL[i] or (col[i] > 0 and FL[i - 1])) then ls = 2 end
    if rs == 1 and FL[i] then rs = 2 end
    if b and b.mom and not ON[i] then
      dashedOutline(x, y, w0, h0, rad[i], rl[i], rr[i], BLACK)
    else
      outline(x, y, w0, h0, rad[i], rl[i], rr[i], ls, rs, BORDER, BLACK)
    end
    if not b then
      -- bouton inutilise
      if cfg.empty ~= "" then
        local p = label(L, i, cfg.empty)
        put(cfg.empty, p[1], p[2], p[3], LIGHTGREY, shadow)
      end
    else
      -- un bouton seul peut avoir un texte different quand il est inactif
      local txt = b.label
      if b.labelOff and not ON[i] then txt = b.labelOff end
      local p = label(L, i, txt)
      if byte(txt, 1) == 35 then
        -- pictogramme : sur un fond colore, comme un texte ; sinon de la couleur de l'etat du bouton
        local ink = FL[i] and (DK[i] and BLACK or WHITE) or INK[i]
        picture(txt, L.ps, p[2], p[3], ink, shadow and ink ~= BLACK)
      elseif DK[i] then
        put(txt, p[1], p[2], p[3], BLACK, false)
      else
        put(txt, p[1], p[2], p[3], WHITE, shadow)
      end
      if floor(fault / POW[i]) % 2 == 1 then
        -- la sortie de ce bouton n'obeit pas (inter logique non bistable, GV modifiee ailleurs...)
        local ix = rl[i] and rad[i] or 6
        local iw = w0 - ix - (rr[i] and rad[i] or 6)
        if iw > 12 and h0 > 20 then
          drawRect(x + ix, y + 6, iw, h0 - 12, RED, 3)
          drawText(x + ix + 5, y + 8, "!", BOLD + RED)
        end
      end
    end
  end

  -- cadres colores : traces en dernier, rien ne les recouvre (ni pointilles, ni trait d'une case
  -- voisine) ; couleurs OFF d'abord, couleur ON ensuite
  if cadre then
    for pass = 1, 2 do
      for i = 1, nb do
        if ED[i] and HI[i] == (pass == 2) then
          outline(bx[i], by[i], bw[i], bh[i], rad[i], rl[i], rr[i], 0, 0, FRAME, ED[i])
        end
      end
    end
  end
end

---------------------------------------------------------------------------------------------------
-- Mode tactile (TOUCH = ON, vue en plein ecran) : barre du haut, trims, retour du toucher
---------------------------------------------------------------------------------------------------
local C_HDR, C_TXT, C_DIM, C_KEY       -- couleurs du theme (barre du haut, textes), et du coin "tactile"
local TBF                               -- polices de la barre du haut, de la plus grande a la plus petite
local UNITS = { [1] = "V", [2] = "A", [3] = "mA", [4] = "kt", [5] = "m/s", [6] = "ft/s", [7] = "km/h", [8] = "mph",
                [9] = "m", [10] = "ft", [11] = "\194\176C", [12] = "\194\176F", [13] = "%", [14] = "mAh", [15] = "W",
                [16] = "mW", [17] = "dB", [18] = "rpm", [19] = "g", [20] = "\194\176", [25] = "Hz", [26] = "ms",
                [27] = "us", [28] = "km", [29] = "dBm" }
local TRIMSRC = { "trim-rud", "trim-ele", "trim-thr", "trim-ail" }   -- manche 0..3 -> source du trim

local function appColors()
  C_HDR = COLOR_THEME_SECONDARY1 or lcd.RGB(16, 92, 152)
  C_TXT = COLOR_THEME_PRIMARY2 or WHITE
  C_DIM = COLOR_THEME_DISABLED or lcd.RGB(150, 150, 150)
  C_KEY = lcd.RGB(255, 196, 0)
  TBF = {}
  for _, f in ipairs({ DBLSIZE, MIDSIZE, BOLD, 0, SMLSIZE }) do
    if f then TBF[#TBF + 1] = f end
  end
end

-- plus grande police de la barre ou txt tient dans l x h ; retourne police, largeur, hauteur
local function fitTB(txt, l, h, from)
  local f, tw, th
  for i = from or 1, #TBF do
    f = TBF[i]
    tw, th = sizeText(txt, f)
    if tw <= l and th * 0.7 <= h then return f, tw, th end
  end
  return f, tw, th
end

-- texte centre dans un rectangle, police choisie une fois par texte (cache c)
local function centered(c, txt, x, y, l, h, col, from)
  if c.t ~= txt or c.l ~= l then
    c.t, c.l = txt, l
    c.f, c.w, c.h = fitTB(txt, l - 4, h, from)
  end
  dText(x + floor((l - c.w) / 2), y + floor(h / 2 - c.h * 0.47 + 0.5), txt, c.f + col)
end

local function rgbOf(z, k, c)
  if not c then return nil end
  z[k] = z[k] or lcd.RGB(c[1], c[2], c[3])
  return z[k]
end

-- libelle en petit en haut, valeur dessous (zones VALUE et TIMER)
local function labelled(z, label, txt, x, y, l, h)
  dText(x + 2, y, label, SMLSIZE + C_DIM)
  local c = z.c
  if c.t ~= txt or c.l ~= l then
    c.t, c.l = txt, l
    c.f, c.w, c.h = fitTB(txt, l - 4, h - 12, 2)
  end
  dText(x + l - 2 - c.w, y + h - c.h + 2, txt, c.f + C_TXT)
end

local function valueText(z)
  local v = getValue(z.src)
  if type(v) ~= "number" then return "---" end
  local s = z.src
  if s == "tx-voltage" then return string.format("%.1fV", v) end
  if match(s, "^[Cc][Hh]%d+$") then return floor(v / 10.24 + 0.5) .. "%" end
  if z.unit == nil then
    local fi = getFieldInfo and getFieldInfo(s)
    z.unit = fi and UNITS[fi.unit] or ""
  end
  if v == floor(v) then return string.format("%d%s", v, z.unit) end
  return string.format("%.1f%s", v, z.unit)
end

local function timerText(z)
  local tm = model.getTimer and model.getTimer(z.n - 1)
  if not tm then return "TMR" .. z.n, "--:--" end
  local v = tm.value or 0
  local neg = v < 0
  if neg then v = -v end
  local h, m, sec = floor(v / 3600), floor(v / 60) % 60, v % 60
  local txt = (h > 0) and string.format("%d:%02d:%02d", h, m, sec) or string.format("%02d:%02d", m, sec)
  return (tm.name and tm.name ~= "") and tm.name or ("TMR" .. z.n), neg and ("-" .. txt) or txt
end

-- etat radio : barres de signal et batterie de la radio
local function radioInfo(w, x, y, l, h)
  local rssi = getRSSI and getRSSI() or 0
  local bw = floor(l * 0.06)
  if bw < 3 then bw = 3 end
  for i = 1, 5 do
    local bh = floor(h * 0.14 * i)
    dFill(x + 3 + (i - 1) * (bw + 2), y + h - 6 - bh, bw, bh, (rssi > (i - 1) * 20) and C_TXT or C_DIM)
  end
  local gs = w.gs
  if gs == nil then
    gs = getGeneralSettings and getGeneralSettings() or false
    w.gs = gs
  end
  local v = getValue("tx-voltage")
  local pct = 0
  if gs and type(v) == "number" and gs.battMax and gs.battMin and gs.battMax > gs.battMin then
    pct = (v - gs.battMin) / (gs.battMax - gs.battMin)
    if pct < 0 then pct = 0 elseif pct > 1 then pct = 1 end
  end
  local bx = x + 6 + 5 * (bw + 2)
  local bl = x + l - 5 - bx
  local bh = floor(h * 0.4)
  local by = y + h - 6 - bh
  if bl > 10 then
    dRect(bx, by, bl, bh, C_TXT)
    dFill(bx + bl, by + floor(bh / 4), 2, bh - 2 * floor(bh / 4), C_TXT)
    local fl = floor((bl - 4) * pct + 0.5)
    if fl > 0 then
      dFill(bx + 2, by + 2, fl, bh - 4, (pct > 0.5) and lcd.RGB(0, 200, 60) or (pct > 0.2) and lcd.RGB(255, 160, 0) or lcd.RGB(255, 40, 40))
    end
  end
end

-- barre du haut : fond, puis chaque zone
local function topBar(w, page, n)
  local G, cfg = w.G, w.cfg
  dFill(0, 0, LCD_W, G.tb, C_HDR)
  local zs = cfg.zones or lib.DEFZONES
  for i = 1, #zs do
    local z, r = zs[i], G.z[i]
    local x, y, l, h = r[1], r[2], r[3], r[4]
    if l > 4 then
      z.c = z.c or {}
      local t = z.t
      if t == "PAGE" then
        centered(z.c, (page > 0) and (page .. "/" .. n) or "-/-", x, y, l, h, C_TXT)
        if w.full and select(7, lib.unpack(getShmVar and getShmVar(lib.SHM_STATE))) ~= 1 then
          -- coin replie : le tactile est actif (pas quand la radio est verrouillee)
          local k = floor(h * 0.3)
          dTri(x + l - 1 - k, y, x + l - 1, y, x + l - 1, y + k, C_KEY)
        end
      elseif t == "TIME" then
        local d = getDateTime()
        local tt = string.format("%02d:%02d", d.hour, d.min)
        local c = z.c
        if c.l ~= l then
          c.l = l
          c.f, c.w, c.h = fitTB("00:00", l - 4, h - 12, 2)
        end
        local tw = sizeText(tt, c.f)
        dText(x + floor((l - tw) / 2), y - 2, tt, c.f + C_TXT)
        local dd = string.format("%02d/%02d", d.day, d.mon)
        local dw = sizeText(dd, SMLSIZE)
        dText(x + floor((l - dw) / 2), y + h - 14, dd, SMLSIZE + C_DIM)
      elseif t == "RADIO" then
        radioInfo(w, x, y, l, h)
      elseif t == "VALUE" then
        labelled(z, z.label, valueText(z), x, y, l, h)
      elseif t == "TIMER" then
        local lab, txt = timerText(z)
        labelled(z, lab, txt, x, y, l, h)
      elseif t == "TEXT" then
        centered(z.c, z.text, x, y, l, h, rgbOf(z, "lc", z.col) or C_TXT)
      elseif t == "SWITCH" then
        local on = getSwitchValue(z.idx)
        local bg = on and rgbOf(z, "lOn", z.cOn) or (not on) and rgbOf(z, "lOff", z.cOff)
        if bg then dFill(x, y, l, h, bg) end
        centered(z.c, on and z.on or z.off, x, y, l, h, WHITE, 3)
      end
    end
  end
end

-- trims, a la maniere d'EdgeTX : barre, et curseur a la place de la valeur
local function trims(w)
  local G = w.G
  local mode = getStickMode and getStickMode() or 2
  local icon, bar, hw = G.icon, G.bar, G.hw
  for n = 1, 4 do
    local st = lib.trimStick(n, mode)
    local v = st and getValue(TRIMSRC[st + 1])
    local r = G.tr[n]
    local x, y = r[1], r[2]
    local vert = (n == 2 or n == 3)
    if type(v) == "number" then
      v = v / 8
      local mx = (v > 125 or v < -125) and 500 or 125
      if v > mx then v = mx elseif v < -mx then v = -mx end
      local half = floor(icon / 2)
      local px, py
      if vert then
        dFill(x + floor((icon - bar) / 2), y + half, bar, hw - icon + 1, C_HDR)
        px, py = x, y + floor((hw - icon) * (mx - v) / (2 * mx) + 0.5)
      else
        dFill(x + half, y + floor((icon - bar) / 2), hw - icon + 1, bar, C_HDR)
        px, py = x + floor((hw - icon) * (v + mx) / (2 * mx) + 0.5), y
      end
      dFill(px, py, icon, icon, (v ~= 0) and C_KEY or C_TXT)
      dRect(px, py, icon, icon, C_HDR)
      local q = floor(icon / 3)
      dFill(px + 3, py + q, icon - 6, 1, C_HDR)
      dFill(px + 3, py + icon - 1 - q, icon - 6, 1, C_HDR)
    end
  end
end

-- toucher : case touchee (pages, ou menu Footer quand il est affiche) ; retourne le numero du bouton
local function hit(w, x, y, ftrBit)
  local L = (ftrBit == 1) and w.FTL or w.L
  if not L or L.err or not L.bx then return nil end
  local btn = (ftrBit == 1) and (w.cfg.ftr and w.cfg.ftr.btn) or (w.cfg.pages[L.page] and w.cfg.pages[L.page].btn)
  for i = 1, 6 do
    local bx = L.bx[i]
    if bx and btn and btn[i] and x >= bx - 3 and x < bx + L.bw[i] + 3 and y >= L.by[i] - 3 and y < L.by[i] + L.bh[i] + 3 then
      return i
    end
  end
  return nil
end

local function send(w, code)
  w.seq = (w.seq or 0) % 2047 + 1
  setShmVar(lib.SHM_CMD, w.seq * 16 + code)
end

local function toast(w, txt, d)
  w.toast, w.toastEnd = txt, getTime() + d
end

-- evenements du plein ecran : toucher et touches
local function touch(w, event, ts)
  local _, _, _, _, _, ftrBit, lockBit = lib.unpack(getShmVar(lib.SHM_STATE))
  local G = w.G
  if lockBit == 1 then
    -- radio verrouillee : le widget reste en plein ecran mais ne reagit plus a rien (ni toucher, ni touches)
    w.tp = nil
    return
  end
  if ts then
    local x, y = (ts.x or 0) - G.cx, (ts.y or 0) - G.cy
    if event == EVT_TOUCH_FIRST then
      local i = hit(w, x, y, ftrBit)
      w.tp = i and { i = i, f = ftrBit, t = getTime() } or nil
    elseif event == EVT_TOUCH_TAP then
      local i = hit(w, x, y, ftrBit)
      if i then
        send(w, i)
        if playHaptic then playHaptic(12, 0) end
        w.tp = { i = i, f = ftrBit, t = getTime(), done = true }
      end
    elseif event == EVT_TOUCH_SLIDE then
      if ts.swipeLeft or ts.swipeRight then
        send(w, ts.swipeLeft and 8 or 7)
        w.tp = nil
      elseif w.tp and hit(w, x, y, ftrBit) ~= w.tp.i then
        w.tp = nil
      end
    end
    return
  end
  if event == EVT_VIRTUAL_NEXT_PAGE or event == EVT_VIRTUAL_NEXT then
    send(w, 8)
  elseif event == EVT_VIRTUAL_PREV_PAGE or event == EVT_VIRTUAL_PREV then
    send(w, 7)
  elseif event == EVT_SYS_FIRST or event == EVT_MODEL_FIRST or event == EVT_TELEM_FIRST then
    -- touche d'un menu de la radio : le tactile se coupe, la radio repond des l'appui suivant
    if lcd.exitFullScreen then lcd.exitFullScreen() end
  end
end

-- par-dessus tout : surlignage de la case touchee, puis message bref
local function overlays(w, t)
  local tp = w.tp
  if tp then
    local L = (tp.f == 1) and w.FTL or w.L
    if (t - tp.t) > (tp.done and 25 or 60) or not L or not L.bx or not L.bx[tp.i] then
      w.tp = nil
    else
      local G = w.G
      dRect(G.cx + L.bx[tp.i] - 2, G.cy + L.by[tp.i] - 2, L.bw[tp.i] + 4, L.bh[tp.i] + 4, WHITE, 3)
    end
  end
  if w.toast then
    if t > w.toastEnd then
      w.toast = nil
    else
      local G = w.G
      local tw, th = sizeText(w.toast, MIDSIZE)
      local bl, bh = tw + 28, th + 12
      local bx, by = G.cx + floor((G.cw - bl) / 2), G.cy + floor(G.ch * 0.42 - bh / 2)
      dFill(bx, by, bl, bh, BLACK)
      dRect(bx, by, bl, bh, C_KEY, 2)
      dText(bx + 14, by + 6, w.toast, MIDSIZE + WHITE)
    end
  end
end

-- Fenetre d'information d'un bouton (option POPUP=) : demandee par le moteur a chaque appui (variable
-- partagee SHM_POP), affichee au-dessus de tout pendant POPUP_TIME (3 s par defaut), avec en petit le
-- numero de version d'EdgeTX Switcher. Le texte est coupe en lignes une seule fois, pas a chaque affichage.
local POP_BG, POP_DIM = lcd.RGB(24, 28, 36), lcd.RGB(150, 160, 175)
local function popWrap(txt, f, maxw)
  local lines, cur = {}, ""
  for word in gmatch(txt, "%S+") do
    local try = (cur == "") and word or (cur .. " " .. word)
    if cur ~= "" and sizeText(try, f) > maxw then
      lines[#lines + 1] = cur
      cur = word
    else
      cur = try
    end
  end
  if cur ~= "" then lines[#lines + 1] = cur end
  return lines
end
local function popup(w, z, page, t)
  local v = getShmVar(lib.SHM_POP)
  if type(v) ~= "number" or v < 0 then v = 0 end
  if w.popV == nil then w.popV = v end           -- demarrage du widget : une demande ancienne ne s'affiche pas
  if v ~= w.popV then
    w.popV = v
    w.pop = nil
    if v > 0 then
      local i = v % 8
      local sec = (floor(v / 8) % 2 == 1) and w.cfg.ftr or w.cfg.pages[page]
      local b = sec and sec.btn and sec.btn[i]
      if b and b.popup then w.pop = { txt = b.popup, tEnd = t + (w.cfg.popT or 300) } end
    end
  end
  local p = w.pop
  if not p then return end
  if t >= p.tEnd then
    w.pop = nil
    return
  end
  if not p.box or p.zw ~= z.w or p.zh ~= z.h then
    -- police : la plus grande (24, puis 16 gras, puis 13) ou le texte tient en 3 lignes
    local bw = floor(z.w * 0.86)
    local fi, lines
    for _, f in ipairs({ MIDSIZE, BOLD, SMLSIZE }) do
      fi = nil
      for k = 1, NFONTS do if FONTS[k] == f then fi = k end end
      if fi then
        lines = popWrap(p.txt, f, bw - 20)
        if #lines <= 3 then break end
      end
    end
    fi = fi or NFONTS
    local _, lh = sizeText("Ag", FONTS[fi])
    local ver = "EdgeTX Switcher " .. lib.VERSION
    local vw, vh = sizeText(ver, SMLSIZE)
    local bh = #lines * lh + vh + 22
    if bh > z.h - 4 then bh = z.h - 4 end
    p.box = { floor((z.w - bw) / 2), floor((z.h - bh) / 2), bw, bh, fi, lh, lines, ver, vw }
    p.zw, p.zh = z.w, z.h
  end
  local q = p.box
  local x, y, bw, bh, fi, lh, lines, ver, vw = q[1], q[2], q[3], q[4], q[5], q[6], q[7], q[8], q[9]
  fillRect(x + 3, y + 3, bw, bh, BLACK)          -- ombre
  fillRect(x, y, bw, bh, POP_BG)
  drawRect(x, y, bw, bh, WHITE)
  drawRect(x + 1, y + 1, bw - 2, bh - 2, WHITE)
  local f = FONTS[fi]
  for k = 1, #lines do
    local tw = sizeText(lines[k], f)
    put(lines[k], fi, x + floor((bw - tw) / 2), y + 8 + (k - 1) * lh, WHITE, false)
  end
  drawText(x + bw - vw - 8, y + bh - 17, ver, SMLSIZE + POP_DIM)
end

local function draw(w)
  local cfg = w.cfg

  -- le moteur est-il vivant ?
  local t = getTime()
  local bt = getShmVar(lib.SHM_BEAT)
  if bt ~= w.beat then
    w.beat = bt
    w.tBeat = t
  end
  if (t - w.tBeat) > 150 then
    w.mStop = w.mStop or ("SwPage - " .. lib.T("W_ENGINE_STOPPED"))
    message(w, w.mStop)
    return
  end

  local page, n, mask, fault, status, ftrBit, lockBit = lib.unpack(getShmVar(lib.SHM_STATE))
  if status ~= 0 then
    -- le message est lu sur la carte SD et compose au plus une fois toutes les 2 s, pas a chaque affichage
    if not w.emsg or (t - w.emsgT) > 200 then
      w.emsg = "SwPage - " .. lib.T("W_ENGINE_ERROR") .. "\n" .. string.sub(lib.readFile(lib.ERRFILE) or "", 1, 300)
      w.emsgT = t
    end
    message(w, w.emsg)
    return
  end
  if page < 1 then return end          -- demarrage : rien a afficher pour l'instant
  if page > #cfg.pages then
    w.mChanged = w.mChanged or ("SwPage - " .. lib.T("W_CONFIG_CHANGED"))
    message(w, w.mChanged)
    return
  end

  -- zone : ecran 1 x 1 avec barre de titre, ou plein ecran
  local z = w.zone
  if w.zw ~= z.w or w.zh ~= z.h then
    w.zw, w.zh = z.w, z.h
    w.L, w.S, w.FTL, w.lk, w.zerr, w.G, w.Z = nil, nil, nil, nil, nil, nil, z
    local W, H1 = lib.screen()
    if not W then
      w.zerr = "SwPage - " .. H1
    elseif z.w ~= W or (z.h ~= H1 and z.h ~= LCD_H) then
      w.zerr = "SwPage - " .. lib.T("W_LAYOUT_1X1", z.w, z.h, W, H1)
    elseif cfg.touch and z.h == LCD_H then
      -- mode tactile : le widget occupe toute la vue (disposition "App mode") ; il dessine la barre du
      -- haut et les trims, et le contenu va dans la zone qu'EdgeTX donnerait aux widgets
      local G = lib.appGeom(cfg, LCD_W, LCD_H)
      if G then
        w.G = G
        w.Z = { x = 0, y = 0, w = G.cw, h = G.ch }
      end
    end
  end
  z = w.Z
  if w.zerr then
    message(w, w.zerr)
    return
  end
  if not w.S then
    -- tableau d'etat (police : tous les textes parametres sont mesures) : calcule seul dans son
    -- appel, pour ne jamais s'ajouter au cout du premier affichage d'une page
    local S, e = lib.statusLayout(cfg, z.w, z.h)
    if not S then
      w.S = { err = e }
    else
      S.pl = {}
      for i = 1, S.n do S.pl[i] = {} end
      w.S = S
    end
    w.info, w.pre = {}, 1
    return
  end
  if w.S.err then
    message(w, "SwPage - " .. w.S.err)
    return
  end
  if w.pre <= #cfg.pages + 1 then
    -- decisions de mise en page de chaque page (palier de police, titre) : une page par appel, avant
    -- le premier affichage, pour qu'un changement de page n'ait plus qu'a verifier le palier retenu
    local k = w.pre
    w.pre = k + 1
    local info = {}
    if k <= #cfg.pages then
      w.info[k] = info
      lib.pageLayout(cfg, w.S, k, z.w, z.h, info)
    else
      w.finfo, w.FTL = info, nil
      if cfg.ftr then lib.footerLayout(cfg, w.S, z.w, z.h, info) end
      -- pictogrammes du fichier, a chaque cote utilise : prepares ensuite, un par appel, pour qu'aucun
      -- affichage n'ait a en construire plusieurs (limite d'instructions par appel)
      local q, seen = {}, {}
      for k2 = 1, #cfg.pages + 1 do
        local pg = cfg.pages[k2] or cfg.ftr
        local inf = (k2 <= #cfg.pages) and w.info[k2] or w.finfo
        if pg and inf and inf.rh then
          local side = lib.picSide(inf.rh)
          for i = 1, 6 do
            local b = pg.btn[i]
            if b then
              for j = 1, 2 do
                local txt = (j == 1) and b.label or b.labelOff
                if txt and byte(txt, 1) == 35 and not seen[txt .. side] then
                  seen[txt .. side] = true
                  q[#q + 1] = txt
                  q[#q + 1] = side
                end
              end
            end
          end
        end
      end
      w.pq, w.pqi = q, 1
    end
    return
  end
  if w.pq and w.pqi <= #w.pq then
    ensurePic(w.pq[w.pqi], w.pq[w.pqi + 1])
    w.pqi = w.pqi + 2
    if w.pqi > #w.pq then w.pq = nil end
    return
  end
  local ftr = ftrBit == 1 and cfg.ftr
  if ftr and not w.FTL then
    -- menu Footer : sa mise en page est faite seule dans son appel (comme le premier affichage d'une page)
    footerLayout(w)
    return
  end
  local L = w.L
  if not L or L.page ~= page then L = layout(w, page) end
  if L.err then
    message(w, "SwPage - " .. L.err)
    return
  end
  local F = ftr and w.FTL
  if F and F.err then
    message(w, "SwPage - " .. F.err)
    return
  end
  if w.G then
    -- mode tactile : barre du haut et trims, puis le contenu dans la zone des widgets
    topBar(w, page, n)
    if cfg.trims then trims(w) end
    origin(w.G.cx, w.G.cy)
  end
  -- en bas : le menu Footer s'il est affiche, sinon le tableau d'etat
  if not F and w.S.n > 0 then statusDraw(w, t) end
  -- titre : seulement s'il reste entierement au-dessus du menu Footer
  if L.title and lockBit == 0 then
    if not L.tbot then
      local _, th = sizeText(L.title, FONTS[L.tfi])
      L.tbot = L.ty + th
    end
    if not F or L.tbot <= F.y0 then put(L.title, L.tfi, L.tx, L.ty, WHITE, cfg.shadow) end
  end
  cells(w, L, cfg.pages[page].btn, mask, fault, t)
  -- selecteur 6 positions : repere jaune sur la case de la position physique quand ce n'est pas le bouton
  -- actif (apres un changement de page, il faut passer par une autre position, ou l'inter SIXPOS_APPLY)
  local six = cfg.six
  if six and not F and lockBit == 0 then
    local p = lib.sixNow(six)
    if p and cfg.pages[page].btn[p] and L.bx[p] and floor(mask / POW[p]) % 2 == 0 then
      local r = math.max(3, floor(math.min(L.bw[p], L.bh[p]) * 0.09))
      local x, y = L.bx[p] + L.bw[p] - r - 4, L.by[p] + r + 4
      fillCircle(x, y, r + 1, BLACK)
      fillCircle(x, y, r, SIX_MARK)
    end
  end
  if L.ind then
    for row = 1, L.rows do digitCell(w, L, row, mask) end
  end
  if F then
    local v = getShmVar(lib.SHM_FOOT)
    if type(v) ~= "number" or v < 0 then v = 0 end
    cells(w, F, cfg.ftr.btn, v % 64, floor(v / 64) % 64, t)
    -- alarmes du tableau d'etat (cases qui clignotent) : par-dessus le Footer, pendant leur phase allumee
    if w.S.n > 0 then statusDraw(w, t, true) end
  end
  if lockBit == 1 then
    -- radio verrouillee : texte au milieu, entre les boutons de la page et le tableau d'etat, dans la
    -- plus grande police ou il tient en largeur ; il deborde sur les cases s'il le faut. Sa place ne
    -- depend pas du menu Footer : le texte ne bouge pas quand le menu s'affiche ou disparait
    local lk = w.lk
    if not lk then
      local txt = cfg.lockText
      local tiers = lib.TIERS
      local fi, tw, th
      -- la tres grande police du firmware n'a que les caracteres ASCII : un texte accentue (ou dans une
      -- autre ecriture) commence au palier suivant
      local k0 = string.find(txt, "[\128-\255]") and 2 or 1
      for k = k0, #tiers do
        fi = tiers[k]
        tw, th = sizeText(txt, FONTS[fi])
        if tw <= z.w - 8 then break end
      end
      lk = { txt, fi, floor((z.w - tw) / 2), th }
      if lk[3] < 0 then lk[3] = 0 end
      w.lk = lk
    end
    local ytop = L.rows * L.rh
    local ybot = z.h - w.S.h
    local y = floor((ytop + ybot) / 2 - lk[4] * 0.47 + 0.5)
    if y + lk[4] > z.h then y = z.h - lk[4] end
    if y < 0 then y = 0 end
    put(lk[1], lk[2], lk[3], y, RED, true)
  end
  if cfg.noNav and not w.navWarned then
    -- plusieurs pages et rien pour les tourner : dit une fois, dans la fenetre d'information
    w.navWarned = true
    w.pop = { txt = lib.T("W_NO_NAV"), tEnd = t + 600 }
  end
  popup(w, z, page, t)
end

local function create(zone, options)
  local w = { zone = zone, options = options, beat = -1, tBeat = getTime(), FL = {}, ED = {}, DK = {}, HI = {}, ON = {}, INK = {} }
  local ok, e = pcall(function()
    if not (getShmVar and getValue and MIXSRC_CH1 and fillRect and drawRect and sizeText and lcd.drawTextLines and lcd.RGB
            and fillTri and fillCircle) then
      error("EdgeTX 2.12 or newer is required", 0)       -- avant la bibliotheque : pas encore de langue
    end
    if not lib then
      local chunk, lerr = loadScript(LIBFILE)
      if not chunk then error("library missing or unreadable: " .. LIBFILE .. " " .. tostring(lerr or ""), 0) end
      lib = chunk()
      initFonts()
    end
    w.st = lib.begin()               -- la lecture du fichier se poursuit dans refresh(), par petites etapes
    appColors()
    local c0 = getShmVar(lib.SHM_CMD)
    w.seq = (type(c0) == "number" and c0 > 0) and floor(c0 / 16) or 0
  end)
  if not ok then w.err = "SwPage - " .. tostring(e) end
  return w
end

local function update(w, options)
  w.options = options
  w.L, w.S, w.FTL, w.zw = nil, nil, nil, nil
end

local function refresh(w, event, touchState)
  local st = w.st
  if st then
    -- chargement du parametrage en cours
    local ok, done = pcall(lib.step, st, LINES)
    if not ok then
      w.st = nil
      w.err = "SwPage - " .. tostring(done)
    elseif done then
      w.st = nil
      w.cfg = st.cfg
      if st.err then w.err = "SwPage - " .. st.err end
      lib.freeTexts()                -- textes relus seulement si un message est a afficher
    end
    w.tBeat = getTime()
    return
  end
  if not w.cfg then
    message(w, w.err or "SwPage - error")
    return
  end
  if w.G or (w.cfg.touch and w.zone.h == LCD_H) then
    -- mode tactile : le widget recoit des evenements seulement en plein ecran (appui long sur la vue)
    local full = event ~= nil
    if full ~= w.full then
      if w.full ~= nil or full then toast(w, lib.T(full and "W_TOUCH_ON" or "W_TOUCH_OFF"), 200) end
      if full and playHaptic then playHaptic(30, 0) end
      if not full then w.tp = nil end
      w.full = full
    end
    if not full and not w.hinted and w.G then
      w.hinted = true
      toast(w, lib.T("W_TOUCH_HINT"), 300)
    end
    if full and event ~= 0 and w.G then pcall(touch, w, event, touchState) end
  end
  local ok, e = pcall(draw, w)
  origin(0, 0)
  if ok and w.G and w.cfg then pcall(overlays, w, getTime()) end
  if not ok then
    -- erreur inattendue : affichee, sans jamais remonter au firmware (qui desactiverait le widget)
    w.L, w.S, w.FTL, w.zw = nil, nil, nil, nil
    pcall(message, w, "SwPage - " .. tostring(e))
  end
end

local function background(w)
end

return { name = "SwPage", options = {}, create = create, update = update, refresh = refresh, background = background }
