-- swpage.lua : moteur SwPage - six boutons sur plusieurs pages (EdgeTX 2.12+, radios a ecran couleur)
-- Script de FONCTION SPECIALE : Inter ON, Action "Script Lua", parametre "swpage", Repeter "Actif" (On).
-- A placer dans /SCRIPTS/FUNCTIONS/swpage.lua (nom de 6 caracteres maximum).
--
-- Ce script tourne en permanence (20 fois par seconde), quel que soit l'ecran affiche :
--  * le trim du manche droit (ou les inters PAGE_PREV / PAGE_NEXT) tourne les pages (cycliques) ;
--  * un appui sur l'un des 6 boutons de fonction (SW1..SW6) agit sur le
--    bouton de la page affichee, ou sur celui du menu Footer tant que son inter (SF) est actif ;
--    l'etat des boutons des autres pages reste memorise et actif ;
--  * il pilote les sorties (inters logiques bistables, variables globales), les LEDs et les annonces ;
--  * il publie page et etats pour les widgets SwPage / SwPgNum.
-- Tout le parametrage est dans /SCRIPTS/SWPAGE/<nom du modele>.txt : rien n'est a modifier ici.
--
-- Robustesse : chaque cycle est protege (pcall) : une erreur ne remonte jamais au firmware (qui
-- arreterait le script), elle est signalee aux widgets et ecrite dans erreur.log. Aucune table ni
-- chaine n'est creee pendant un cycle sans appui.

local LIBFILE = "/SCRIPTS/SWPAGE/swlib.lua"
local ERRFILE = "/SCRIPTS/SWPAGE/error.log"
local SETTLE  = 25      -- delai (x10 ms) avant de verifier qu'une sortie a bien pris sa valeur
local RETRY   = 3       -- nombre de re-ecritures avant de signaler un defaut sur un bouton
local LEDTICK = 100     -- re-ecriture periodique des LEDs (x10 ms)
local VSTEP   = 2       -- boutons inactifs dont les sorties sont verifiees a chaque cycle (a tour de role)

local lib, cfg
local SHM_STATE, SHM_BEAT = 15, 16
local status = 1                 -- 0 = OK, 1 = erreur de parametrage, 2 = erreur d'execution
local page = 1
local prev = {}                  -- dernier etat lu des 6 boutons
local sixPrev, sixApplyPrev = nil, false  -- selecteur 6 positions : derniere position lue, inter SIXPOS_APPLY
local chg, up = {}, {}
local navP, navN = false, false
local gvLast = 0
local queue, qn = {}, 0          -- ecritures d'inters bistables en attente
local ledKey = {}
local tLed = 0
local beat = 0
local muted = false
local pend, np = {}, 0           -- annonces en attente
local logged = false
local vlist, vi = {}, 0          -- boutons ayant des sorties a verifier, et le suivant a verifier
local dirty = true               -- LEDs et etats publies a recalculer
local mask, fmask = 0, 0         -- etats et defauts des 6 boutons de la page affichee
local ftrOn = false              -- menu Footer affiche (son inter est actif)
local maskF, fmaskF = 0, 0       -- etats et defauts des boutons du menu Footer
local SHM_FOOT = 14
local SHM_CMD = 13               -- commandes du tactile envoyees par le widget (numero * 16 + code)
local SHM_POP = 12               -- fenetre d'information a afficher par le widget (numero * 16 + Footer 8 + bouton)
local popSeq = 0                 -- numero de la derniere fenetre demandee
local cmdLast = 0                -- derniere commande traitee
local navSync = false             -- vrai : reprendre l'etat des inters de page sans changer de page
local locked = false             -- radio verrouillee : drone arme et cadenas ferme
local moms = {}                  -- boutons MOMENTARY du menu Footer
local now = 0                    -- heure du cycle (x10 ms) : lue et controlee une seule fois par cycle

local function log(e)
  if logged then return end
  logged = true
  pcall(function()
    local f = io.open(ERRFILE, "w")
    if f then
      io.write(f, tostring(e) .. "\n")
      io.close(f)
    end
  end)
end

---------------------------------------------------------------------------------------------------
-- Sorties
---------------------------------------------------------------------------------------------------

-- Inter logique bistable : la demande passe par un tampon de 8 messages lu 10 fois par seconde
local function sticky(ls, on)
  for i = 1, qn do
    if queue[i][1] == ls then
      queue[i][2] = on
      return
    end
  end
  qn = qn + 1
  queue[qn] = { ls, on }
end

local function flush()
  local i = 1
  while i <= qn do
    if setStickySwitch(queue[i][1], queue[i][2]) then break end   -- tampon plein : au prochain cycle
    i = i + 1
  end
  if i > 1 then
    local k = 0
    for j = i, qn do
      k = k + 1
      queue[k] = queue[j]
    end
    for j = k + 1, qn do queue[j] = nil end
    qn = k
  end
end

local function setGV(gv, v)
  if model.getGlobalVariable(gv, 0) ~= v then model.setGlobalVariable(gv, 0, v) end
end

local function anyOn(g)
  local m = g.m
  for i = 1, #m do
    if m[i].on then return true end
  end
  return false
end

-- Ecrit les sorties d'un bouton
local function apply(b, on)
  local outs = b.outs
  local grpOn = (not on) and b.grp and anyOn(b.grp)
  for i = 1, #outs do
    local o = outs[i]
    if o.ls then
      sticky(o.ls, on)
    elseif on then
      setGV(o.gv, o.on)
    elseif o.off and not grpOn then
      setGV(o.gv, o.off)
    end
  end
  b.tW = now
end

-- Etat reel lu sur les sorties : true / false, ou nil si le bouton n'a pas de sortie
local function actual(b)
  local outs = b.outs
  if #outs == 0 then return nil end
  for i = 1, #outs do
    local o = outs[i]
    if o.ls then
      if not getLogicalSwitchValue(o.ls) then return false end
    elseif model.getGlobalVariable(o.gv, 0) ~= o.on then
      return false
    end
  end
  return true
end

-- Les sorties correspondent-elles a l'etat voulu ?
local function consistent(b)
  local outs = b.outs
  local grpOn = (not b.on) and b.grp and anyOn(b.grp)
  for i = 1, #outs do
    local o = outs[i]
    if o.ls then
      if getLogicalSwitchValue(o.ls) ~= b.on then return false end
    elseif b.on then
      if model.getGlobalVariable(o.gv, 0) ~= o.on then return false end
    elseif o.off and not grpOn then
      if model.getGlobalVariable(o.gv, 0) ~= o.off then return false end
    end
  end
  return true
end

-- Etat a afficher : l'etat voulu, ou l'etat reel si la sortie refuse d'obeir
local function shown(b)
  if b.fault then return actual(b) == true end
  return b.on
end

-- Le moteur fait autorite : une sortie modifiee ailleurs (ex. "Reinitialiser le vol") est retablie
local function verify(b, t)
  if (t - b.tW) < SETTLE then return end
  if consistent(b) then
    b.retry = 0
    if b.fault then
      b.fault = false
      dirty = true
    end
  elseif b.retry < RETRY then
    b.retry = b.retry + 1
    apply(b, b.on)
  else
    b.fault = true
    dirty = true                 -- en defaut, l'affichage suit l'etat reel de la sortie
  end
end

---------------------------------------------------------------------------------------------------
-- Annonces, pages, appuis
---------------------------------------------------------------------------------------------------

-- Annonce differee : une seule annonce en attente par groupe (ou par bouton seul). Tout nouvel
-- appui dans le meme groupe remplace l'annonce en attente et relance le delai : apres une serie
-- d'appuis rapides, seule la derniere fonction choisie est dite.
-- name = chemin complet du fichier son (prepare au demarrage), ou nil ; num = numero a dire, ou nil.
local function say(key, name, num)
  local e
  for i = 1, np do
    if pend[i].key == key then e = pend[i] end
  end
  if not e then
    np = np + 1
    e = pend[np]
    if not e then
      e = {}
      pend[np] = e
    end
    e.key = key
  end
  e.name = name
  e.num = num
  e.d = (key == cfg.pages) and cfg.annDelayPage or cfg.annDelay     -- delai propre aux pages
  e.t = now
end

local function speak(t)
  local i = 1
  while i <= np do
    local e = pend[i]
    if (t - e.t) >= e.d then
      if not muted then
        if e.name then
          pcall(playFile, e.name)
        elseif e.num then
          pcall(playNumber, e.num, 0)
        end
      end
      pend[i] = pend[np]             -- retire l'entree (l'objet est garde pour reemploi)
      pend[np] = e
      np = np - 1
    else
      i = i + 1
    end
  end
end

local function setPage(p)
  local n = #cfg.pages
  if n < 2 then return end
  page = (p - 1) % n + 1
  dirty = true
  local pg = cfg.pages[page]
  if pg.sp then
    say(cfg.pages, pg.sp, nil)
  elseif cfg.annPage then
    say(cfg.pages, nil, page)
  end
end

-- Boutons lies (memes sorties, hors groupe) : ils suivent l'etat du bouton qui vient de changer
local function follow(b)
  local l = b.link
  if not l then return end
  for k = 1, #l do
    local o = l[k]
    if o ~= b then
      o.on = b.on
      o.tEnd = b.tEnd
      o.retry = 0
      o.fault = false
    end
  end
end

-- Menu Footer : bouton seul (chaque appui inverse l'etat) ou MOMENTARY (chaque appui donne une impulsion
-- de MOMENTARY_TIME ; un nouvel appui pendant l'impulsion la prolonge, et tourne encore une page)
-- Fenetre d'information (option POPUP=) : le widget l'affiche au-dessus de tout, en meme temps que l'action
local function pop(b, ftr, i)
  if not b.popup then return end
  popSeq = popSeq % 2000 + 1
  setShmVar(SHM_POP, popSeq * 16 + (ftr and 8 or 0) + i)
end

local function pressFooter(i)
  local b = cfg.ftr.btn[i]
  if not b then return end
  dirty = true
  pop(b, true, i)
  b.retry = 0
  b.fault = false
  if b.mom then
    if not b.on then
      b.on = true
      apply(b, true)
    end
    b.tEnd = now + cfg.momT
    follow(b)
    if b.nav then setPage(page + b.nav) end
    say(b, b.sp, nil)
    return
  end
  b.on = not b.on
  apply(b, b.on)
  follow(b)
  if b.on then say(b, b.sp, nil) else say(b, b.spOff, nil) end
end

-- Menu Footer : affiche tant que l'un de ses inters (1 a 6) est actif
local function ftrHeld()
  local list, tr = cfg.ftrList, cfg.trimSet
  for j = 1, #list do
    local s = list[j]
    -- radio verrouillee : les trims ne comptent plus (ceux de pilotage restent a EdgeTX)
    if not (locked and tr[s]) and getSwitchValue(s) == true then return true end
  end
  return false
end

-- Fin des impulsions : a leur echeance, ou toutes des que le menu Footer disparait
local function endPulses(t, all)
  for k = 1, #moms do
    local b = moms[k]
    if b.on and (all or (t - b.tEnd) >= 0) then
      b.on = false
      apply(b, false)
      follow(b)
      if b.spOff then say(b, b.spOff, nil) end
      dirty = true
    end
  end
end

-- Position du selecteur 6 positions : sa valeur (6 crans de -1024 a 1024), sinon ses 6 positions d'inter
local function sixNow(six)
  if six.id then
    local v = getValue(six.id)
    if type(v) ~= "number" then return nil end
    local p = math.floor((v + 1024) * 5 / 2048 + 0.5) + 1
    if p < 1 then p = 1 elseif p > 6 then p = 6 end
    return p
  end
  local pos = six.pos
  for n = 1, 6 do
    if getSwitchValue(pos[n]) == true then return n end
  end
  return nil
end

local function press(i)
  if ftrOn then return pressFooter(i) end
  local b = cfg.pages[page].btn[i]
  if not b then return end                    -- bouton inutilise sur cette page
  local g = b.grp
  dirty = true
  pop(b, false, i)
  b.retry = 0
  b.fault = false
  if not g then
    -- bouton independant : chaque appui inverse l'etat
    b.on = not b.on
    apply(b, b.on)
    follow(b)
    if b.on then say(b, b.sp, nil) else say(b, b.spOff, nil) end
    return
  end
  local m = g.m
  for k = 1, #m do
    m[k].retry = 0
    m[k].fault = false
  end
  if b.on then
    if g.kind == "EXCLUSIVE" then
      b.on = false
      apply(b, false)
      say(g, b.spOff, nil)
    else
      apply(b, true)                          -- deja actif : sortie reaffirmee + rappel vocal
      say(g, b.sp, nil)
    end
  else
    b.on = true
    apply(b, true)                            -- la nouvelle sortie d'abord...
    for k = 1, #m do
      local o = m[k]
      if o ~= b and o.on then
        o.on = false
        apply(o, false)                       -- ...puis l'ancienne : jamais "aucune sortie active"
      end
    end
    say(g, b.sp, nil)
  end
end

---------------------------------------------------------------------------------------------------
-- LEDs et publication vers les widgets
---------------------------------------------------------------------------------------------------

-- Etats et defauts des 6 boutons d'une page (ou du menu Footer) ; LEDs mises a jour si led est vrai
-- (seulement ce qui change)
local function scan(pg, led, force)
  local names, setLed = cfg.led, setCFSLedColor
  local w = 1
  local m, f = 0, 0
  for i = 1, 6 do
    local b = pg.btn[i]
    local r, g, bl = 0, 0, 0
    if b then
      local c = b.offC
      if shown(b) then
        c = b.onC
        m = m + w
      end
      if b.fault then f = f + w end
      r, g, bl = c[1], c[2], c[3]
    end
    w = w + w
    -- LED : seulement pour un bouton de fonction, et si la radio sait en piloter la couleur
    local name = names[i]
    local key = r * 65536 + g * 256 + bl
    if led and name and setLed and (force or ledKey[i] ~= key) then
      setLed(name, r, g, bl)
      ledKey[i] = key
    end
  end
  return m, f
end

-- Etats publies : ceux de la page (toujours dessinee en haut) et ceux du menu Footer ; les LEDs suivent
-- le menu que commandent les boutons (le Footer tant qu'il est affiche)
local function leds(force)
  mask, fmask = scan(cfg.pages[page], not ftrOn, force)
  if ftrOn then
    maskF, fmaskF = scan(cfg.ftr, true, force)
  end
end

local function publish()
  local n, p = 0, 0
  if cfg then
    n = #cfg.pages
    p = page
  end
  setShmVar(SHM_STATE, p + n * 16 + mask * 256 + fmask * 16384 + status * 1048576 + (ftrOn and 4194304 or 0)
            + (locked and 8388608 or 0))
  setShmVar(SHM_FOOT, ftrOn and (maskF + fmaskF * 64) or 0)
  beat = (beat + 1) % 30000
  setShmVar(SHM_BEAT, beat)
end

---------------------------------------------------------------------------------------------------
-- Etat initial : on repart de ce que les sorties ont memorise
---------------------------------------------------------------------------------------------------

local function initState()
  local t = getTime()
  now = t
  local force = (cfg.start == "DEFAULT")
  local buttons, groups = cfg.buttons, cfg.groups
  -- chemins des sons : composes une fois pour toutes, pas a chaque annonce
  local snd = cfg.sounds
  for i = 1, #cfg.pages do
    local pg = cfg.pages[i]
    pg.sp = pg.sound and (snd .. pg.sound .. ".wav") or nil
  end
  for i = 1, #buttons do
    local b = buttons[i]
    b.sp = b.snd and (snd .. b.snd .. ".wav") or nil
    b.spOff = b.sndOff and (snd .. b.sndOff .. ".wav") or nil
    b.retry = 0
    b.fault = false
    b.tW = t
    if b.mom then
      b.on = false                            -- MOMENTARY : toujours inactif au repos
      b.tEnd = t
    elseif not b.grp then
      local a = actual(b)
      if force or a == nil then b.on = b.def else b.on = a end
    end
  end
  for i = 1, #groups do
    local g = groups[i]
    local m = g.m
    local act = nil
    if not force then
      for k = 1, #m do
        if not act and actual(m[k]) == true then act = m[k] end
      end
    end
    if not act then
      for k = 1, #m do
        if not act and m[k].def then act = m[k] end
      end
      if not act and g.kind == "RADIO" then act = m[1] end
    end
    for k = 1, #m do m[k].on = (m[k] == act) end
  end
  -- boutons lies : un seul etat ; actif si l'un d'eux l'est (sortie deja active, ou DEFAULT)
  for i = 1, #buttons do
    local b = buttons[i]
    if b.link and b.link[1] == b and not b.mom then
      local on = false
      for k = 1, #b.link do on = on or b.link[k].on end
      b.on = on
      follow(b)
    end
  end
  -- on n'ecrit que ce qui differe, boutons actifs d'abord
  for pass = 1, 2 do
    for i = 1, #buttons do
      local b = buttons[i]
      if b.on == (pass == 1) and not consistent(b) then apply(b, b.on) end
    end
  end
  vlist, vi = {}, 0
  moms = {}
  for i = 1, #buttons do
    if #buttons[i].outs > 0 then vlist[#vlist + 1] = buttons[i] end
    if buttons[i].mom then moms[#moms + 1] = buttons[i] end
  end
end

---------------------------------------------------------------------------------------------------
-- Cycle
---------------------------------------------------------------------------------------------------

-- Verrouillage : drone arme (voie LOCK_ARMED) et cadenas ferme (bouton LOCK inactif). Desarmer deverrouille
-- toujours. L'inter logique LOCK_TOUCH (fonction speciale "Non tactile") suit cet etat.
local function lockState()
  local a = cfg.lockArm
  local v = getValue(MIXSRC_CH1 + a.ch - 1)
  if type(v) ~= "number" then return locked end      -- voie illisible : l'etat ne change pas (jamais ouvert en vol)
  local pct = v * 100 / 1024
  local armed
  if a.gt then armed = pct > a.thr else armed = pct < a.thr end
  return armed and not cfg.lockBtn.on
end

-- Suivi du verrouillage, avant les appuis : un appui dans le cycle ou la radio se verrouille est ignore. Il tourne a
-- part du reste (son propre pcall) : meme si le cycle echoue, desarmer rend toujours l'ecran tactile.
local function lockCycle()
  local l = lockState()
  if l ~= locked then
    locked = l
    dirty = true
    navSync = true                            -- etat des inters de page repris sans appui
    if cfg.lockLs then sticky(cfg.lockLs, l) end
  end
end

local function cycle()
  flush()
  local t = getTime()
  if type(t) ~= "number" then error("getTime", 0) end   -- jamais d'heure fausse gardee dans un bouton
  now = t
  muted = false
  if cfg.muteIdx and getSwitchValue(cfg.muteIdx) then muted = true end

  -- menu Footer : il s'affiche tant que son inter est actif. Les appuis sont attribues au Footer ou a la
  -- page selon cet etat au moment de l'appui ; quand il disparait, les impulsions en cours s'arretent.
  if cfg.ftrList then
    local h = ftrHeld()
    if h ~= ftrOn then
      ftrOn = h
      dirty = true
      if not h then endPulses(t, true) end
    end
    if #moms > 0 then endPulses(t, false) end
  end

  -- changement de page
  if cfg.counter then
    local v = model.getGlobalVariable(cfg.counter, 0)
    if v ~= gvLast then
      setPage(page + (v - gvLast))
      gvLast = v
      if v > 900 or v < -900 then
        model.setGlobalVariable(cfg.counter, 0, 0)
        gvLast = 0
      end
    end
  else
    -- chaque sens peut avoir plusieurs inters : il est actif si l'un d'eux l'est
    -- radio verrouillee : les trims ne tournent plus les pages
    local p, n = false, false
    local pl, nl, tr = cfg.prevList, cfg.nextList, cfg.trimSet
    for k = 1, #pl do
      local s = pl[k]
      if not (locked and tr[s]) and getSwitchValue(s) then p = true end
    end
    for k = 1, #nl do
      local s = nl[k]
      if not (locked and tr[s]) and getSwitchValue(s) then n = true end
    end
    if navSync then
      navSync = false                         -- juste apres un verrouillage / deverrouillage : pas d'appui
    elseif n and not navN and not p then
      setPage(page + 1)
    elseif p and not navP and not n then
      setPage(page - 1)
    end
    navP, navN = p, n
  end

  -- commandes du tactile (widget en plein ecran) : appui sur un bouton (code 1 a 6) ou page precedente /
  -- suivante (7 / 8), toutes sans effet si la radio est verrouillee. Une commande par cycle de 50 ms, comme un appui.
  if getShmVar then
    local c = getShmVar(SHM_CMD)
    if type(c) == "number" and c ~= cmdLast then
      cmdLast = c
      local code = c % 16
      -- radio verrouillee : aucune commande du widget n'a d'effet (ni bouton, ni page) ; elle n'est pas gardee
      if locked then
      elseif code >= 1 and code <= 6 then
        press(code)
      elseif code == 7 or code == 8 then
        -- page precedente / suivante (touches PAGE de la radio, glissement du doigt)
        setPage(page + ((code == 8) and 1 or -1))
      end
    end
  end

  -- appuis. Bouton de fonction 2POS (a memoire) : tout changement d'etat est un appui.
  -- Bouton momentane ou autre inter : seul le passage a l'etat actif est un appui.
  local nb = 0
  local sw, swAny = cfg.sw, cfg.swAny
  for i = 1, 6 do
    local s = sw[i]
    if s then
      local cur = getSwitchValue(s)
      if cur ~= nil and cur ~= prev[i] then
        if prev[i] ~= nil and (cur or swAny[i]) then
          nb = nb + 1
          chg[nb] = i
          up[nb] = cur
        end
        prev[i] = cur
      end
    end
  end
  -- selecteur 6 positions : une nouvelle position est un appui sur ce bouton ; l'inter SIXPOS_APPLY
  -- applique la position actuelle a la page (utile apres un changement de page)
  local six = cfg.six
  if six then
    local p = sixNow(six)
    if p then
      if p ~= sixPrev then
        if sixPrev then nb = nb + 1; chg[nb] = p; up[nb] = true end
        sixPrev = p
      end
    end
    if six.apply then
      local a = getSwitchValue(six.apply) == true
      if a and not sixApplyPrev and sixPrev then nb = nb + 1; chg[nb] = sixPrev; up[nb] = true end
      sixApplyPrev = a
    end
  end
  if locked then
    nb = 0                                    -- radio verrouillee : les appuis sont lus, mais sans effet
  end
  if nb == 1 then
    press(chg[1])
  elseif nb > 1 then
    -- plusieurs boutons appuyes dans le meme cycle de 50 ms : chaque appui compte, aucun n'est perdu.
    -- Les inters qui s'eteignent sont traites d'abord, ceux qui s'allument ensuite : dans un groupe
    -- de la page, le resultat reste le bon meme si SW1..SW6 etaient restes dans un groupe EdgeTX.
    for k = 1, nb do
      if not up[k] then press(chg[k]) end
    end
    for k = 1, nb do
      if up[k] then press(chg[k]) end
    end
  end

  -- verification des sorties : les boutons actifs a chaque cycle (une sortie active effacee, par
  -- exemple par "Reinitialiser le vol", est retablie aussitot), les autres a tour de role
  local nbt = #vlist
  for i = 1, nbt do
    local b = vlist[i]
    if b.on then verify(b, t) end
  end
  for _ = 1, (nbt < VSTEP) and nbt or VSTEP do
    vi = vi % nbt + 1
    verify(vlist[vi], t)
  end
  flush()
  if np > 0 then speak(t) end

  -- LEDs et etats publies : quand quelque chose a change, et une fois par seconde par securite
  local force = (t - tLed) >= LEDTICK
  if dirty or force then
    if force then
      tLed = t
      -- inter logique du verrouillage : reaffirme une fois par seconde s'il a ete modifie ailleurs
      if cfg.lockLs and getLogicalSwitchValue(cfg.lockLs) ~= locked then sticky(cfg.lockLs, locked) end
    end
    dirty = false
    leds(force)
  end
end

local function init()
  cfg = nil
  status = 1
  page = 1
  queue, qn = {}, 0
  ledKey = {}
  prev = {}
  navP, navN = false, false
  tLed = 0
  vlist, vi = {}, 0
  pend, np = {}, 0
  dirty = true
  mask, fmask = 0, 0
  ftrOn = false
  locked = false
  maskF, fmaskF = 0, 0
  moms = {}
  logged = false
  local ok, e = pcall(function()
    if not (getSwitchIndex and getSwitchValue and setStickySwitch and getLogicalSwitchValue and setShmVar
            and model and model.getGlobalVariable and model.setGlobalVariable) then
      error("EdgeTX 2.12 or newer is required", 0)       -- avant la bibliotheque : pas encore de langue
    end
    local chunk, lerr = loadScript(LIBFILE)
    if not chunk then error("library missing or unreadable: " .. LIBFILE .. " " .. tostring(lerr or ""), 0) end
    lib = chunk()
    SHM_STATE, SHM_BEAT, SHM_FOOT, SHM_CMD = lib.SHM_STATE, lib.SHM_BEAT, lib.SHM_FOOT, lib.SHM_CMD
    SHM_POP = lib.SHM_POP or SHM_POP
    setShmVar(SHM_POP, 0)            -- aucune fenetre en attente au demarrage
    local c, err = lib.load()
    if not c then error(err, 0) end
    cfg = c
    initState()
    for i = 1, 6 do
      if cfg.sw[i] then prev[i] = getSwitchValue(cfg.sw[i]) end
    end
    sixPrev, sixApplyPrev = nil, false
    if cfg.six then
      -- la position au demarrage n'est pas un appui : la page garde son etat memorise
      sixPrev = sixNow(cfg.six)
      if cfg.six.apply then sixApplyPrev = getSwitchValue(cfg.six.apply) == true end
    end
    if cfg.counter then gvLast = model.getGlobalVariable(cfg.counter, 0) end
    cmdLast = getShmVar and getShmVar(SHM_CMD) or 0      -- une commande d'avant le demarrage est ignoree
    if cfg.ftrList then ftrOn = ftrHeld() end
    if cfg.lockArm then
      locked = lockState()
      if cfg.lockLs then sticky(cfg.lockLs, locked) end   -- toujours ecrit au demarrage
    end
    leds(true)
  end)
  if ok then
    status = 0
  else
    cfg = nil
    log(e)
  end
  -- la bibliotheque ne sert qu'au chargement : liberee ensuite (le parametrage lu n'en depend pas)
  lib = nil
  collectgarbage()
  pcall(publish)
end

local function run()
  if cfg then
    local okL, eL = true, nil
    if cfg.lockArm then okL, eL = pcall(lockCycle) end
    local ok, e = pcall(cycle)
    if ok and not okL then ok, e = false, eL end
    if ok then
      status = 0
    else
      status = 2
      log(e)
    end
  end
  pcall(publish)
end

-- "background" est appele par le firmware a la place de "run" quand la fonction speciale n'est pas
-- en repetition permanente ou que son inter est inactif : le moteur tourne dans tous les cas.
return { init = init, run = run, background = run }
