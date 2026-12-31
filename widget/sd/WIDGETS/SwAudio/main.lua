-- SwAudio : widget "AUDIO ON / AUDIO OFF" d'EdgeTX Switcher, prevu pour la barre de titre
-- A placer dans /WIDGETS/SwAudio/main.lua
--
-- Dit si les annonces d'EdgeTX Switcher sont coupees par l'inter de l'option MUTE du fichier de parametrage.
-- L'etat vient du moteur /SCRIPTS/FUNCTIONS/swpage.lua ; ce widget ne lit aucun fichier.
--   vert, AUDIO ON : annonces      rouge, AUDIO OFF : annonces coupees      gris, AUDIO - : le moteur ne tourne pas ou signale une erreur
--
-- Rien n'est recalcule ni redessine tant que l'affichage ne change pas (objets LVGL d'EdgeTX). Avec un fichier
-- /WIDGETS/SwPage/classic.txt, le dessin se fait a chaque fois, avec lcd.

local SHM_STATE, SHM_BEAT = 15, 16      -- memes numeros que dans /SCRIPTS/SWPAGE/swlib.lua

local floor = math.floor

local LV = false                        -- vrai : dessin retenu
if lvgl and lvgl.label and lvgl.rectangle then
  local f = io.open("/WIDGETS/SwPage/classic.txt", "r")
  if f then io.close(f) else LV = true end
end

local FONTS = {}
for _, f in ipairs({ MIDSIZE or false, BOLD or false, SMLSIZE or false }) do
  if f then FONTS[#FONTS + 1] = f end
end

local GREEN, RED_, GREY = lcd.RGB(46, 125, 50), lcd.RGB(198, 40, 40), lcd.RGB(96, 106, 120)
local TEXT = WHITE or lcd.RGB(255, 255, 255)

local function create(zone, options)
  return { zone = zone, options = options, beat = -1, tBeat = getTime(), key = -1, zw = 0, zh = 0 }
end

local function update(w, options)
  w.options = options
  w.key = -1
end

-- Le plus gros texte qui tient : sur une ligne, sinon sur deux. La taille est celle du mot le plus long, OFF : elle ne
-- change pas quand on coupe les annonces
local function compose(w, zw, zh, word)
  local one = "AUDIO " .. word
  local n = #FONTS
  for i = 1, n do
    local tw, th = lcd.sizeText("AUDIO OFF", FONTS[i])
    if tw <= zw - 8 and th * 0.8 <= zh and (FONTS[i] ~= SMLSIZE or zh < th * 1.6) then
      tw = lcd.sizeText(one, FONTS[i])
      w.lines = { { floor((zw - tw) / 2), floor(zh / 2 - th * 0.47 + 0.5), one, FONTS[i] } }
      return
    end
  end
  for i = 1, n do
    local wa, th = lcd.sizeText("AUDIO", FONTS[i])
    local wb = lcd.sizeText(word, FONTS[i])
    if i == n or ((wa > wb and wa or wb) <= zw - 4 and th * 1.6 <= zh) then
      local step = floor(th * 0.86)
      local y = floor((zh - step - th) / 2 + 0.5)
      w.lines = { { floor((zw - wa) / 2), y, "AUDIO", FONTS[i] }, { floor((zw - wb) / 2), y + step, word, FONTS[i] } }
      return
    end
  end
end

local function draw(w)
  local z = w.zone
  local t = getTime()
  local bt = getShmVar(SHM_BEAT)
  if bt ~= w.beat then
    w.beat = bt
    w.tBeat = t
  end
  -- 0 : moteur arrete, 1 : annonces, 2 : annonces coupees
  local key = 1
  local v = getShmVar(SHM_STATE)
  if (t - w.tBeat) > 150 or type(bt) ~= "number" or type(v) ~= "number" or floor(v / 1048576) % 4 ~= 0 then
    key = 0
  elseif bt >= 65536 then
    key = 2
  end

  if key ~= w.key or z.w ~= w.zw or z.h ~= w.zh then
    w.key, w.zw, w.zh = key, z.w, z.h
    w.col = (key == 0) and GREY or (key == 1) and GREEN or RED_
    compose(w, z.w, z.h, (key == 0) and "-" or (key == 1) and "ON" or "OFF")
    if LV then
      if w.box then
        w.box:set({ x = 0, y = 0, w = z.w, h = z.h, color = w.col })
      else
        w.box = lvgl.rectangle({ x = 0, y = 0, w = z.w, h = z.h, color = w.col, filled = true })
      end
      w.o = w.o or {}
      for i = 1, 2 do
        local l = w.lines[i]
        if l then
          local p = { x = l[1], y = l[2], text = l[3], font = l[4], color = TEXT }
          if w.o[i] then
            w.o[i]:set(p)
            w.o[i]:show()
          else
            w.o[i] = lvgl.label(p)
          end
        elseif w.o[i] then
          w.o[i]:hide()
        end
      end
    end
  end

  if not LV then
    lcd.drawFilledRectangle(0, 0, z.w, z.h, w.col)
    for i = 1, #w.lines do
      local l = w.lines[i]
      lcd.drawText(l[1], l[2], l[3], l[4] + TEXT)
    end
  end
end

local function refresh(w, event, touchState)
  -- protege : une erreur ne remonte jamais au firmware (qui desactiverait le widget)
  if not pcall(draw, w) then w.key = -1 end
end

local function background(w)
end

return { name = "SwAudio", options = {}, create = create, update = update, refresh = refresh, background = background, useLvgl = LV }
