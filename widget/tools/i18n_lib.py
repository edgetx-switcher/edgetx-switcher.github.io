import os as _os
_W = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
_ETX = _os.environ.get('EDGETX_SRC', _os.path.join(_W, 'third_party', 'edgetx'))
# Conversion des messages de swlib.lua en cles traduites (execution unique).
# Chaque entree : (ancien code, nouveau code). Le catalogue FR/EN est dans catalog.py.
import sys
p = _os.path.join(_W, 'sd/SCRIPTS/SWPAGE/swlib.lua')
s = open(p, encoding='latin-1').read()
R = [
# badValue / yesno / blink / int
('''local function badValue(what, v, expected)
  return what .. " = " .. expected .. " (lu : " .. tostring(v) .. ")"
end''', '''local function badValue(what, v, expected)
  return T("BAD_VALUE", what, expected, tostring(v))
end'''),
('return nil, badValue(k, v, "YES ou NO")', 'return nil, badValue(k, v, T("OR2", "YES", "NO"))'),
('return nil, "BLINK = YES, NO, ou durees allume/eteint en secondes de 0.1 a 10 (ex. BLINK=0.7/0.3)"', 'return nil, T("BLINK_STATUS")'),
('if not tb then return nil, "ecran " .. tostring(W) .. " x " .. tostring(H) .. " non pris en charge" end',
 'if not tb then return nil, T("SCREEN_UNSUPPORTED", tostring(W), tostring(H)) end'),
('if not name then return nil, "pictogramme : le texte ne doit contenir que son code (lu : " .. txt .. ")" end',
 'if not name then return nil, T("PIC_ONLY_CODE", txt) end'),
('return nil, "pictogramme inconnu : " .. name .. " (voir la liste dans la documentation)"', 'return nil, T("PIC_UNKNOWN", name)'),
('local FORMAT = " (format : SWn = annonce, texte, sorties, couleur ON, couleur OFF, options)"', ''),
('if n >= M.MAXFIELDS then return nil, "trop de champs (" .. M.MAXFIELDS .. " au plus)" .. FORMAT end',
 'if n >= M.MAXFIELDS then return nil, T("BTN_TOO_MANY_FIELDS", M.MAXFIELDS) .. T("BTN_FORMAT") end'),
('if find(name, "[%s=/]") then return nil, "nom d\'annonce non compris : " .. name .. FORMAT end',
 'if find(name, "[%s=/]") then return nil, T("BTN_BAD_SOUND", name) .. T("BTN_FORMAT") end'),
('return nil, "le 2e champ est le texte affiche, pas une sortie : " .. txt .. FORMAT', 'return nil, T("BTN_FIELD2_TEXT", txt) .. T("BTN_FORMAT")'),
('if b.nav then return nil, "PAGE_PREV ou PAGE_NEXT : une seule fois par bouton" end', 'if b.nav then return nil, T("NAV_OUT_ONCE") end'),
('if no >= M.MAXOUTS then return nil, M.MAXOUTS .. " sorties au plus par bouton" end', 'if no >= M.MAXOUTS then return nil, T("BTN_MAX_OUTS", M.MAXOUTS) end'),
('if ls < 1 or ls > 64 then return nil, "inter logique hors limites : " .. tok end', 'if ls < 1 or ls > 64 then return nil, T("LS_RANGE", tok) end'),
('if p ~= "GV" then return nil, "sortie non comprise : " .. tok .. FORMAT end', 'if p ~= "GV" then return nil, T("BTN_BAD_OUT", tok) .. T("BTN_FORMAT") end'),
('if g < 1 or g > 15 then return nil, "variable globale hors limites : " .. tok end', 'if g < 1 or g > 15 then return nil, T("GV_RANGE", tok) end'),
('return nil, "valeur hors limites (-1024..1024) : " .. tok', 'return nil, T("GV_VALUE_RANGE", tok)'),
('if not c then return nil, e or ("couleur ON inconnue : " .. f[4] .. FORMAT) end', 'if not c then return nil, e or (T("BTN_BAD_ON_COLOR", f[4]) .. T("BTN_FORMAT")) end'),
('if i ~= 5 then return nil, "couleur en trop : " .. x .. FORMAT end', 'if i ~= 5 then return nil, T("BTN_EXTRA_COLOR", x) .. T("BTN_FORMAT") end'),
('if not k then return nil, "couleur ou option inconnue : " .. x .. FORMAT end', 'if not k then return nil, T("BTN_BAD_OPTION", x) .. T("BTN_FORMAT") end'),
('if rest ~= "" then return nil, "BLINK=NO ne prend pas de duree" end', 'if rest ~= "" then return nil, T("BLINK_NO_DURATION") end'),
('if not a then return nil, e or "BLINK=" .. w .. " : duree nulle (durees avec un POINT : 0.5, pas 0,5 ; fixe : BLINK=NO)" end',
 'if not a then return nil, e or T("BLINK_ZERO", w) end'),
('return nil, "bouton : BLINK=ACTIVE (actif), BLINK=INACTIVE (inactif) ou BLINK=NO, avec ou sans durees (ex. BLINK=ACTIVE 0.7/0.3)"', 'return nil, T("BLINK_BUTTON")'),
('return nil, "option inconnue : " .. x', 'return nil, T("BTN_UNKNOWN_OPTION", x)'),
('return nil, "BLINK=INACTIVE fait clignoter la couleur OFF : la donner en 5e champ"', 'return nil, T("BLINK_INACTIVE_OFF")'),
('return nil, "texte affiche de plus de " .. M.MAXLABEL .. " caracteres : " .. b.label', 'return nil, T("LABEL_TOO_LONG", M.MAXLABEL, b.label)'),
('return nil, "texte de plus de " .. M.MAXLABEL .. " caracteres : " .. b.labelOff', 'return nil, T("TEXT_TOO_LONG", M.MAXLABEL, b.labelOff)'),
('if kind ~= "RADIO" and kind ~= "MOMENTARY" then return nil, badValue("[FOOTER_MENU] : type de bouton", kind, "RADIO ou MOMENTARY") end',
 'if kind ~= "RADIO" and kind ~= "MOMENTARY" then return nil, badValue(T("FTR_BTN_TYPE"), kind, T("OR2", "RADIO", "MOMENTARY")) end'),
('return nil, badValue("type de groupe", kind, "RADIO ou EXCLUSIVE")', 'return nil, badValue(T("GROUP_TYPE"), kind, T("OR2", "RADIO", "EXCLUSIVE"))'),
('if not d or d < 1 or d > M.NB then return nil, "bouton inconnu dans le groupe : " .. tok end', 'if not d or d < 1 or d > M.NB then return nil, T("GROUP_UNKNOWN_BTN", tok) end'),
('if n > 0 and d ~= idx[n] + 1 then return nil, "les boutons d\'un groupe doivent se suivre (ex. SW2 SW3 SW4)" end', 'if n > 0 and d ~= idx[n] + 1 then return nil, T("GROUP_CONSECUTIVE") end'),
('if n < 1 then return nil, "groupe vide" end', 'if n < 1 then return nil, T("GROUP_EMPTY") end'),
('if ftr and n > 1 then return nil, "[FOOTER_MENU] : pas de groupe de plusieurs boutons (une ligne GROUP par bouton, ex. GROUP = SW1 : MOMENTARY)" end',
 'if ftr and n > 1 then return nil, T("FTR_NO_GROUP") end'),
('if not n or n ~= floor(n) or n < lo or n > hi then return nil, k .. " = nombre entier de " .. lo .. " a " .. hi .. " (lu : " .. v .. ")" end',
 'if not n or n ~= floor(n) or n < lo or n > hi then return nil, T("INT_RANGE", k, lo, hi, v) end'),
('return "BUTTONS : les boutons absents (-) doivent etre en fin de ligne (ex. BUTTONS = SW1 SW2 SW3 SW4 - -)"', 'return T("BUTTONS_ABSENT_END")'),
('return "BUTTONS : " .. tok .. " refuse, seuls les boutons de fonction SW1 a SW6 (ou - pour un bouton absent) sont acceptes"', 'return T("BUTTONS_REFUSED", tok)'),
('return "BUTTONS : " .. M.NB .. " boutons attendus, separes par un espace (\\"-\\" pour un bouton absent)"', 'return T("BUTTONS_COUNT", M.NB)'),
('if t[1] == "-" then return "BUTTONS : au moins un bouton" end', 'if t[1] == "-" then return T("BUTTONS_ONE") end'),
('if t[i] ~= "-" and t[i] == t[j] then return "BUTTONS : " .. t[i] .. " est cite deux fois" end', 'if t[i] ~= "-" and t[i] == t[j] then return T("TWICE", "BUTTONS", t[i]) end'),
('if nchar(v) > M.MAXLABEL then return "EMPTY_TEXT : " .. M.MAXLABEL .. " caracteres maximum" end', 'if nchar(v) > M.MAXLABEL then return T("MAX_CHARS", "EMPTY_TEXT", M.MAXLABEL) end'),
('if not c then return e or ("couleur inconnue : " .. v) end', 'if not c then return e or T("UNKNOWN_COLOR", v) end'),
('if u ~= "MEMORY" and u ~= "DEFAULT" then return badValue(k, v, "MEMORY ou DEFAULT") end', 'if u ~= "MEMORY" and u ~= "DEFAULT" then return badValue(k, v, T("OR2", "MEMORY", "DEFAULT")) end'),
('if u ~= "FILL" and u ~= "FRAME" and u ~= "NONE" then return badValue(k, v, "FILL, FRAME ou NONE") end', 'if u ~= "FILL" and u ~= "FRAME" and u ~= "NONE" then return badValue(k, v, T("OR3", "FILL", "FRAME", "NONE")) end'),
('if u ~= "FILL" and u ~= "FRAME" then return badValue(k, v, "FILL ou FRAME") end', 'if u ~= "FILL" and u ~= "FRAME" then return badValue(k, v, T("OR2", "FILL", "FRAME")) end'),
('if u ~= "ON" and u ~= "OFF" then return badValue(k, v, "ON ou OFF") end', 'if u ~= "ON" and u ~= "OFF" then return badValue(k, v, T("OR2", "ON", "OFF")) end'),
('return "LOCK_ARMED = voie, > ou <, seuil en % de -100 a 100 (ex. LOCK_ARMED = CH5 > 50)"', 'return T("LOCK_ARMED_SYNTAX")'),
('if not n or n < 1 or n > 64 then return "LOCK_TOUCH = inter logique de L1 a L64 (ex. LOCK_TOUCH = L60)" end', 'if not n or n < 1 or n > 64 then return T("LOCK_TOUCH_SYNTAX") end'),
('if v == "" or nchar(v) > M.MAXLOCKTEXT then return "LOCK_TEXT : 1 a " .. M.MAXLOCKTEXT .. " caracteres" end', 'if v == "" or nchar(v) > M.MAXLOCKTEXT then return T("LOCK_TEXT_LEN", M.MAXLOCKTEXT) end'),
('if not d or d < 0 or d > 5 then return k .. " entre 0 et 5 secondes (avec un point : 0.6)" end', 'if not d or d < 0 or d > 5 then return T("DELAY_RANGE", k) end'),
('if n < 1 or n > M.MAXCELLS then return "cases S1 a S" .. M.MAXCELLS .. " : " .. k end', 'if n < 1 or n > M.MAXCELLS then return T("CELL_RANGE", M.MAXCELLS, k) end'),
('if ch < 1 or ch > 32 then return "voie hors limites : " .. v end', 'if ch < 1 or ch > 32 then return T("CH_RANGE", v) end'),
('if cell then return "S" .. n .. " : voie definie deux fois" end', 'if cell then return T("CELL_CH_TWICE", n) end'),
('if not cell then return "S" .. n .. " : indiquer d\'abord la voie (ex. S" .. n .. " = CH5)" end', 'if not cell then return T("CELL_CH_FIRST", n) end'),
('if nf >= 6 then return "trop de champs (valeur, annonce, texte, affichage, couleur, BLINK=)" end', 'if nf >= 6 then return T("CELL_TOO_MANY_FIELDS") end'),
('if not val or val < -150 or val > 150 then return "valeur de voie non comprise (-150..150) : " .. (f[1] or "") end', 'if not val or val < -150 or val > 150 then return T("CELL_BAD_VALUE", f[1] or "") end'),
('txt = (name ~= "" and name ~= "-") and upper(name) or "DEFAUT"', 'txt = (name ~= "" and name ~= "-") and upper(name) or cfg.statusDef'),
('if nchar(txt) > M.MAXLABEL then return "texte de plus de " .. M.MAXLABEL .. " caracteres : " .. txt end', 'if nchar(txt) > M.MAXLABEL then return T("TEXT_TOO_LONG", M.MAXLABEL, txt) end'),
('if mode ~= "FILL" and mode ~= "FRAME" and mode ~= "NONE" then return badValue("affichage", mode, "FILL, FRAME ou NONE") end',
 'if mode ~= "FILL" and mode ~= "FRAME" and mode ~= "NONE" then return badValue(T("CELL_DISPLAY"), mode, T("OR3", "FILL", "FRAME", "NONE")) end'),
('if not c then return e or ("couleur inconnue : " .. f[5]) end', 'if not c then return e or T("UNKNOWN_COLOR", f[5]) end'),
('return "couleur manquante apres " .. mode', 'return T("CELL_COLOR_MISSING", mode)'),
('if not bk or upper(bk) ~= "BLINK" then return "6e champ non compris (BLINK=...) : " .. f[6] end', 'if not bk or upper(bk) ~= "BLINK" then return T("CELL_FIELD6", f[6]) end'),
('if mode == "NONE" then return "BLINK sans effet avec l\'affichage NONE" end', 'if mode == "NONE" then return T("CELL_BLINK_NONE") end'),
('if #cell.vals >= 12 then return "12 valeurs maximum par case" end', 'if #cell.vals >= 12 then return T("CELL_MAX_VALUES", 12) end'),
('if #line > M.MAXLINE then return "ligne de plus de " .. M.MAXLINE .. " caracteres" end', 'if #line > M.MAXLINE then return T("LINE_TOO_LONG", M.MAXLINE) end'),
('if cfg.glob then return "une seule section [GLOBAL]" end', 'if cfg.glob then return T("ONE_SECTION", "[GLOBAL]") end'),
('if cfg.ftr then return "une seule section [FOOTER_MENU]" end', 'if cfg.ftr then return T("ONE_SECTION", "[FOOTER_MENU]") end'),
('return "section inconnue [" .. s .. "]"', 'return T("UNKNOWN_SECTION", s)'),
('if not k or not sec then return "ligne non comprise" end', 'if not k or not sec then return T("LINE_NOT_UNDERSTOOD") end'),
('if cur.btn[d] ~= nil then return "SW" .. d .. " defini deux fois" end', 'if cur.btn[d] ~= nil then return T("SW_TWICE", d) end'),
('if b == "G" and sec ~= "PAGE" then return "GLOBAL interdit dans [" .. sec .. "]" end', 'if b == "G" and sec ~= "PAGE" then return T("GLOBAL_FORBIDDEN", sec) end'),
('if nchar(v) > M.MAXTITLE then return "NAME : " .. M.MAXTITLE .. " caracteres maximum" end', 'if nchar(v) > M.MAXTITLE then return T("MAX_CHARS", "NAME", M.MAXTITLE) end'),
('if u ~= "ON" and u ~= "OFF" and u ~= "MAIN" then return badValue(k, v, "ON, OFF ou MAIN") end', 'if u ~= "ON" and u ~= "OFF" and u ~= "MAIN" then return badValue(k, v, T("OR3", "ON", "OFF", "MAIN")) end'),
('if v == "" then return "SWITCH : inter qui affiche le menu Footer (ex. SWITCH = SF_)" end', 'if v == "" then return T("FTR_SWITCH_EMPTY") end'),
('if not d or d < 0.1 or d > 5 then return "MOMENTARY_TIME entre 0.1 et 5 secondes (avec un point : 0.3)" end', 'if not d or d < 0.1 or d > 5 then return T("MOMENTARY_TIME_RANGE") end'),
('''  if pg.ftr then return "[FOOTER_MENU]" end
  if pg.num then
    if pg.name ~= "" then return "page " .. pg.num .. " (" .. pg.name .. ")" end
    return "page " .. pg.num
  end''', '''  if pg.ftr then return "[FOOTER_MENU]" end
  if pg.num then
    if pg.name ~= "" then return T("PAGE_NAMED", pg.num, pg.name) end
    return T("PAGE_NUM", pg.num)
  end'''),
('if type(b) ~= "table" then return "ligne " .. g.ln .. " : SW" .. i .. " du groupe n\'est pas defini dans cette section" end', 'if type(b) ~= "table" then return T("LINE", g.ln) .. T("GROUP_SW_UNDEFINED", i) end'),
('if b.grp or b.single then return "ligne " .. g.ln .. " : SW" .. i .. " est deja dans un groupe" end', 'if b.grp or b.single then return T("LINE", g.ln) .. T("GROUP_SW_TWICE", i) end'),
('if b.labelOff then return "ligne " .. b.ln .. " : TEXT_OFF est reserve aux boutons seuls" end', 'if b.labelOff then return T("LINE", b.ln) .. T("TEXT_OFF_SINGLE") end'),
('return "ligne " .. owner.ln .. " : chemin du son de la page trop long pour la radio (" .. M.MAXPATH .. " caracteres maximum) : " .. cfg.sounds .. owner.sound .. ".wav"',
 'return T("LINE", owner.ln) .. T("PAGE_SOUND_PATH", M.MAXPATH, cfg.sounds .. owner.sound .. ".wav")'),
('return pageRef(owner) .. ", ligne " .. owner.ln .. " : TITLE = YES demande un nom de page (NAME = ...)"', 'return pageRef(owner) .. T("COMMA_LINE", owner.ln) .. T("TITLE_NEEDS_NAME")'),
('return "ligne " .. b.ln .. " : PAGE_PREV / PAGE_NEXT en sortie : seulement pour un bouton MOMENTARY du [FOOTER_MENU]"', 'return T("LINE", b.ln) .. T("NAV_OUT_MOMENTARY")'),
('if b.grp or b.mom then return "ligne " .. b.ln .. " : LOCK est reserve a un bouton seul (ni groupe, ni MOMENTARY)" end', 'if b.grp or b.mom then return T("LINE", b.ln) .. T("LOCK_SINGLE") end'),
('if #b.outs > 0 then return "ligne " .. b.ln .. " : LOCK : le cadenas n\'a pas de sortie (il est toujours ferme au demarrage)" end', 'if #b.outs > 0 then return T("LINE", b.ln) .. T("LOCK_NO_OUT") end'),
('if b.def then return "ligne " .. b.ln .. " : LOCK : DEFAULT non permis (le cadenas est toujours ferme au demarrage)" end', 'if b.def then return T("LINE", b.ln) .. T("LOCK_NO_DEFAULT") end'),
('if b.def then return "ligne " .. b.ln .. " : DEFAULT sans objet pour un bouton MOMENTARY (toujours inactif au repos)" end', 'if b.def then return T("LINE", b.ln) .. T("MOM_NO_DEFAULT") end'),
('if b.bOn then return "ligne " .. b.ln .. " : BLINK non permis pour un bouton MOMENTARY" end', 'if b.bOn then return T("LINE", b.ln) .. T("MOM_NO_BLINK") end'),
('return "ligne " .. b.ln .. " : chemin du son trop long pour la radio (" .. M.MAXPATH .. " caracteres maximum) : " .. cfg.sounds .. snd .. ".wav"',
 'return T("LINE", b.ln) .. T("SOUND_PATH", M.MAXPATH, cfg.sounds .. snd .. ".wav")'),
('if b == "G" then return "ligne " .. owner.ln .. " : SW" .. i .. " = GLOBAL mais absent de [GLOBAL]" end', 'if b == "G" then return T("LINE", owner.ln) .. T("GLOBAL_MISSING", i) end'),
('return "ligne " .. owner.ln .. " : SW" .. i .. " = GLOBAL mais absent de [GLOBAL]"', 'return T("LINE", owner.ln) .. T("GLOBAL_MISSING", i)'),
('if lsOwner[o.ls] then return "ligne " .. b.ln .. " : L" .. (o.ls + 1) .. " est deja utilise par un autre bouton (voir [GLOBAL])" end', 'if lsOwner[o.ls] then return T("LINE", b.ln) .. T("LS_USED", o.ls + 1) end'),
('return "ligne " .. b.ln .. " : GV" .. (gv + 1) .. " est deja utilisee par un autre bouton ou groupe"', 'return T("LINE", b.ln) .. T("GV_USED", gv + 1)'),
('return "ligne " .. b.ln .. " : GV" .. (gv + 1) .. " doit avoir deux valeurs ON/OFF (ex. GV" .. (gv + 1) .. "=100/0)"', 'return T("LINE", b.ln) .. T("GV_TWO_VALUES", gv + 1)'),
('return "ligne " .. b.ln .. " : GV" .. (gv + 1) .. " : la valeur OFF doit etre la meme pour tout le groupe"', 'return T("LINE", b.ln) .. T("GV_SAME_OFF", gv + 1)'),
('return "ligne " .. m[j].ln .. " : deux boutons du meme groupe ont exactement les memes sorties"', 'return T("LINE", m[j].ln) .. T("GROUP_SAME_OUTS")'),
('if cfg.lockBtn then return "ligne " .. b.ln .. " : un seul bouton avec l\'option LOCK" end', 'if cfg.lockBtn then return T("LINE", b.ln) .. T("LOCK_ONE") end'),
('return "ligne " .. cfg.lockBtn.ln .. " : l\'option LOCK demande LOCK_ARMED dans [GENERAL] (ex. LOCK_ARMED = CH5 > 50)"', 'return T("LINE", cfg.lockBtn.ln) .. T("LOCK_NEEDS_ARMED")'),
('if cfg.lockArm and not cfg.lockBtn then return "LOCK_ARMED : aucun bouton n\'a l\'option LOCK (le cadenas)" end', 'if cfg.lockArm and not cfg.lockBtn then return T("LOCK_NO_BUTTON") end'),
('if not cfg.lockArm then return "LOCK_TOUCH demande LOCK_ARMED et un bouton avec l\'option LOCK" end', 'if not cfg.lockArm then return T("LOCK_TOUCH_NEEDS") end'),
('if lsOwner[cfg.lockLs] then return "LOCK_TOUCH : L" .. (cfg.lockLs + 1) .. " est deja utilise par un bouton" end', 'if lsOwner[cfg.lockLs] then return T("LOCK_TOUCH_USED", cfg.lockLs + 1) end'),
('return "PAGE_COUNTER_GV : GV" .. (cfg.counter + 1) .. " est deja utilisee par un bouton"', 'return T("COUNTER_USED", cfg.counter + 1)'),
('return "ligne " .. cell.ln .. " : S" .. n .. " depasse le nombre de cases du tableau d\'etat (CELLS = " .. cfg.cells .. ")"', 'return T("LINE", cell.ln) .. T("CELL_BEYOND", n, cfg.cells)'),
('if not idx then return nil, what .. " : inter introuvable sur cette radio : " .. name end', 'if not idx then return nil, T("SW_NOT_FOUND", what, name) end'),
('return nil, what .. " : inter indisponible (desactive ou non configure dans la radio ou le modele) : " .. name', 'return nil, T("SW_UNAVAILABLE", what, name)'),
('return "PAGE_COUNTER_GV : GV" .. (cfg.counter + 1) .. " n\'existe pas sur cette radio"', 'return T("COUNTER_NO_GV", cfg.counter + 1)'),
('return "ligne " .. buttons[k].ln .. " : GV" .. (gv + 1) .. " n\'existe pas sur cette radio"', 'return T("LINE", buttons[k].ln) .. T("GV_NOT_ON_RADIO", gv + 1)'),
('if src then return "BUTTONS : cette radio n\'a pas de bouton SW" .. n end', 'if src then return T("BUTTONS_NO_SW", n) end'),
('return "cette radio n\'a pas de bouton SW" .. n .. " : SwPage ne fonctionne qu\'avec les boutons de fonction SW1 a SW6 (s\'il en manque, voir BUTTONS dans [GENERAL])"', 'return T("RADIO_NO_SW", n)'),
('return "bouton SW" .. n .. " desactive dans le modele : regler son type (Configuration > Inters parametrables)"', 'return T("SW_DISABLED", n)'),
('return "bouton SW" .. n .. " : regler son type sur Toggle (Configuration > Inters parametrables), cette radio ne laisse pas le script piloter les LEDs"', 'return T("SW_NEEDS_TOGGLE", n)'),
('return "ligne " .. b.ln .. " : SW" .. i .. " n\'a pas de bouton sur cette radio (voir BUTTONS dans [GENERAL])"', 'return T("LINE", b.ln) .. T("SW_NO_BUTTON", i)'),
('if n > M.MAXNAV then return what .. " : " .. M.MAXNAV .. " inters au plus" end', 'if n > M.MAXNAV then return T("NAV_MAX", what, M.MAXNAV) end'),
('if auto then return what .. " : AUTO est cite deux fois" end', 'if auto then return T("TWICE", what, "AUTO") end'),
('if t[j] == idx then return what .. " : " .. tok .. " est cite deux fois" end', 'if t[j] == idx then return T("TWICE", what, tok) end'),
('if n == 0 then return what .. " : indiquer au moins un inter, ou AUTO" end', 'if n == 0 then return T("NAV_EMPTY", what) end'),
('return "PAGE_PREV / PAGE_NEXT : trim du manche droit introuvable sur cette radio, ecrire le nom des deux trims (ex. PAGE_PREV = Ail-)"', 'return T("NAV_NO_TRIM")'),
('return ((d == 1) and "PAGE_PREV" or "PAGE_NEXT") .. " : AUTO designe un inter deja cite (" .. tostring(getSwitchName(idx)) .. ")"', 'return T("NAV_AUTO_DUP", (d == 1) and "PAGE_PREV" or "PAGE_NEXT", tostring(getSwitchName(idx)))'),
('return "PAGE_PREV et PAGE_NEXT : le meme inter dans les deux listes (" .. tostring(getSwitchName(lists[1][i])) .. ")"', 'return T("NAV_BOTH", tostring(getSwitchName(lists[1][i])))'),
('''    local name = "LOCK_TOUCH : L" .. (cfg.lockLs + 1)
    if not ok or type(ls) ~= "table" or ls.func ~= LS_FUNC_STICKY then
      return name .. " doit etre un inter logique de type Bistable (Inters logiques du modele)"
    end
    if ls.persistent == true then
      return name .. " : decocher Persistant (la radio ne doit jamais demarrer verrouillee)"
    end''', '''    if not ok or type(ls) ~= "table" or ls.func ~= LS_FUNC_STICKY then
      return T("LOCK_TOUCH_STICKY", cfg.lockLs + 1)
    end
    if ls.persistent == true then
      return T("LOCK_TOUCH_PERSIST", cfg.lockLs + 1)
    end'''),
('if cfg.lockArm and not (getValue and MIXSRC_CH1) then return "LOCK_ARMED : lecture des voies impossible sur ce firmware" end', 'if cfg.lockArm and not (getValue and MIXSRC_CH1) then return T("LOCK_NO_GETVALUE") end'),
('return what .. " : " .. name .. " est un bouton de fonction, il ne peut pas afficher le menu Footer (ex. SWITCH = SF_)"', 'return T("FTR_SWITCH_CFS", what, name)'),
('return what .. " : " .. base .. " doit etre un inter momentane (type Toggle dans le materiel de la radio), ou un trim"', 'return T("FTR_SWITCH_MOMENTARY", what, base)'),
('if t[j] == idx then return what .. " : " .. name .. " sert deja a tourner les pages (PAGE_PREV / PAGE_NEXT)" end', 'if t[j] == idx then return T("FTR_SWITCH_NAV", what, name) end'),
('''  local where = "[STATUS] (CELLS = " .. n .. ", MAX_COLUMNS = " .. cfg.scols .. ")"''', '''  local where = T("STATUS_REF", n, cfg.scols)'''),
('return nil, where .. " : " .. rows .. " lignes de cases ne tiennent pas sur cet ecran (" .. W .. " x " .. H .. ") : moins de cases ou plus de cases par ligne"', 'return nil, T("STATUS_ROWS", where, rows, W, H)'),
('return nil, where .. " : cases trop etroites (" .. cw .. " px) sur cet ecran : moins de cases par ligne"', 'return nil, T("STATUS_NARROW", where, cw)'),
('return nil, "ligne " .. vals[k].ln .. " : texte " .. vals[k].txt .. " trop large pour la case S" .. i .. " sur cet ecran, meme en petite police : texte plus court ou moins de cases par ligne"', 'return nil, T("LINE", vals[k].ln) .. T("STATUS_TEXT_WIDE", vals[k].txt, i)'),
('''  if byte(txt, 1) == 35 then return "le pictogramme " .. sub(txt, 2) end
  return "le texte " .. txt''', '''  if byte(txt, 1) == 35 then return T("REF_PICTO", sub(txt, 2)) end
  return T("REF_TEXT", txt)'''),
('if cw < MINCW then return nil, "cases trop etroites (" .. cw .. " px)" end', 'if cw < MINCW then return nil, T("CELLS_NARROW", cw) end'),
('return nil, textRef(txt) .. " (SW" .. i .. ") ne tient pas dans sa case, meme en petite police"', 'return nil, T("LABEL_NO_FIT", textRef(txt), i)'),
('if nb < 1 then return nil, where .. " : aucun bouton" end', 'if nb < 1 then return nil, T("NO_BUTTON", where) end'),
('''    return nil, where .. ", ligne " .. pg.colsLn .. " : MAX_COLUMNS = " .. pg.cols .. " donne " .. rows ..
      " lignes de boutons, 2 au plus : MAX_COLUMNS = " .. ceil(nb / 2) .. " au moins avec " .. nb .. " boutons"''',
 '''    return nil, where .. T("COMMA_LINE", pg.colsLn) .. T("COLS_ROWS", pg.cols, rows, ceil(nb / 2), nb)'''),
('if rh < MINRH then return nil, where .. " : les lignes de boutons ne tiennent pas sur cet ecran" end', 'if rh < MINRH then return nil, T("ROWS_NO_FIT", where) end', 2),
('if not L then return nil, where .. " : " .. e .. " (MAX_COLUMNS = " .. cols .. ") : texte plus court ou MAX_COLUMNS plus petit" end', 'if not L then return nil, T("PAGE_NO_FIT", where, e, cols) end', 2),
('''  st.err = st.path .. " - " .. msg''', '''  st.err = st.path .. " - " .. msg'''),
('err = "Fichier absent : " .. st.path', 'err = T("FILE_MISSING", st.path)'),
('err = st.path .. " - fichier de plus de " .. floor(M.MAXFILE / 2) .. " Ko : le raccourcir (retirer des commentaires)"', 'err = st.path .. " - " .. T("FILE_TOO_BIG", floor(M.MAXFILE / 2))'),
('err = st.path .. " - le fichier n\'est pas un texte simple : l\'enregistrer en UTF-8 ou ANSI"', 'err = st.path .. " - " .. T("FILE_NOT_TEXT")'),
('if e then return fail(st, "ligne " .. st.ln .. " : " .. e) end', 'if e then return fail(st, T("LINE", st.ln) .. e) end'),
('if #cfg.pages == 0 then return fail(st, "aucune section [PAGE]") end', 'if #cfg.pages == 0 then return fail(st, T("NO_PAGE")) end'),
('if not (lcd and lcd.sizeText) then return fail(st, "ecran couleur necessaire") end', 'if not (lcd and lcd.sizeText) then return fail(st, T("COLOR_SCREEN")) end'),
('''          e = "[FOOTER_MENU] : ses " .. L.rows .. " lignes recouvriraient les boutons de la " .. pageRef(cfg.pages[st.topPage]) ..
              " sur cet ecran : MAX_COLUMNS plus grand dans [FOOTER_MENU] (une seule ligne)"''',
 '''          e = T("FTR_OVERLAP", L.rows, pageRef(cfg.pages[st.topPage]))'''),
]
for item in R:
    old, new = item[0], item[1]
    cnt = item[2] if len(item) > 2 else 1
    n = s.count(old)
    if n != cnt:
        print('MISMATCH', n, cnt, old[:100]); sys.exit(1)
    s = s.replace(old, new)
open(p, 'w', encoding='latin-1').write(s)
print('ok', len(R))
