-- SwPgNum : widget "page courante / nombre de pages" de SwPage, prevu pour la barre de titre
-- A placer dans /WIDGETS/SwPgNum/main.lua
--
-- Affiche par exemple "1/2". Les valeurs viennent du moteur /SCRIPTS/FUNCTIONS/swpage.lua ;
-- ce widget ne lit aucun fichier et fonctionne sur n'importe quel ecran.
--   "-/-" : le moteur ne tourne pas          "ERR" : le moteur signale une erreur
--
-- Le texte et sa position ne sont recalcules que lorsque l'affichage change. Dessin retenu : la radio garde le texte a
-- l'ecran (objet LVGL d'EdgeTX), il n'est redessine que s'il change. Avec un fichier /WIDGETS/SwPage/classic.txt, il l'est
-- a chaque fois, avec lcd.drawText.

local SHM_STATE, SHM_BEAT = 15, 16      -- memes numeros que dans /SCRIPTS/SWPAGE/swlib.lua

local floor = math.floor

local LV = false                        -- vrai : dessin retenu
if lvgl and lvgl.label then
  local f = io.open("/WIDGETS/SwPage/classic.txt", "r")
  if f then io.close(f) else LV = true end
end

local FONTS = {}
local function addFont(f)
  if f ~= nil then FONTS[#FONTS + 1] = f end
end
addFont(DBLSIZE)
addFont(MIDSIZE)
addFont(BOLD)
addFont(0)
addFont(SMLSIZE)

-- couleurs du theme (repli sur le blanc si une constante manquait)
local C_TEXT = COLOR_THEME_PRIMARY2 or WHITE or 0
local C_OFF  = COLOR_THEME_DISABLED or C_TEXT
local C_ERR  = COLOR_THEME_WARNING or C_TEXT

local function create(zone, options)
  return { zone = zone, options = options, beat = -1, tBeat = getTime(), key = -1, txt = nil, zw = 0, zh = 0 }
end

local function update(w, options)
  w.options = options
  w.key = -1
end

local function draw(w)
  local z = w.zone
  local t = getTime()
  local bt = getShmVar(SHM_BEAT)
  if bt ~= w.beat then
    w.beat = bt
    w.tBeat = t
  end
  local v = getShmVar(SHM_STATE)
  if type(v) ~= "number" or v < 0 then v = 0 end

  -- cle de ce qui est affiche : -2 moteur arrete, -3 erreur, sinon page + 16 x nombre de pages
  local key
  if (t - w.tBeat) > 150 then
    key = -2
  elseif floor(v / 1048576) % 4 ~= 0 then
    key = -3
  else
    key = v % 256
    if key % 16 < 1 then                     -- demarrage : rien a afficher pour l'instant
      if w.o and w.key ~= 0 then w.o:hide() end
      w.key = 0
      return
    end
  end

  if key ~= w.key or z.w ~= w.zw or z.h ~= w.zh then
    w.key, w.zw, w.zh = key, z.w, z.h
    if key == -2 then
      w.txt, w.col = "-/-", C_OFF
    elseif key == -3 then
      w.txt, w.col = "ERR", C_ERR
    else
      w.txt, w.col = (key % 16) .. "/" .. floor(key / 16), C_TEXT
    end
    -- plus grande police qui tient dans la zone
    local fi, tw, th = #FONTS, 0, 0
    for i = 1, #FONTS do
      tw, th = lcd.sizeText(w.txt, FONTS[i])
      fi = i
      if tw <= z.w - 2 and th * 0.66 <= z.h - 2 then break end
    end
    w.flags = FONTS[fi] + w.col
    w.x = floor((z.w - tw) / 2)
    w.y = floor(z.h / 2 - th * 0.47 + 0.5)
    if LV then
      local p = { x = w.x, y = w.y, text = w.txt, font = FONTS[fi], color = w.col }
      if w.o then
        w.o:set(p)
        w.o:show()
      else
        w.o = lvgl.label(p)
      end
    end
  end

  if not LV then lcd.drawText(w.x, w.y, w.txt, w.flags) end
end

local function refresh(w, event, touchState)
  -- protege : une erreur ne remonte jamais au firmware (qui desactiverait le widget)
  if not pcall(draw, w) then w.key = -1 end
end

local function background(w)
end

return { name = "SwPgNum", options = {}, create = create, update = update, refresh = refresh, background = background, useLvgl = LV }
