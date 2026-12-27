"""Mesure des allocations memoire du moteur et du widget au repos, fonctions du firmware remplacees
par des equivalents Lua purs (pour ne compter que le code de SwPage)."""
import os
from harness import Sim, TWIN
import test_swpage as T

STUBS = '''
local t = %d
local LSF = %d
getTime = function() return t end
TICK = function() t = t + 5 end
getSwitchValue = function(i)
  local a = i < 0 and -i or i
  local v
  if a >= LSF then v = LSV[a - LSF] else v = SWV[a] end
  if v == nil then return nil end
  if i < 0 then return not v end
  return v
end
getLogicalSwitchValue = function(i) return LSV[i] end
setStickySwitch = function(i, v) LSV[i] = v and true or false return false end
model.getGlobalVariable = function(i, fm) return GVV[i] end
model.setGlobalVariable = function(i, fm, v) GVV[i] = v end
local shm = {}
setShmVar = function(i, v) shm[i] = v end
getShmVar = function(i) return shm[i] or 0 end
setCFSLedColor = function() return true end
playFile = function() end
playNumber = function() end
MEASURE = function(f, n)
  collectgarbage() collectgarbage("stop")
  local a = collectgarbage("count")
  for _ = 1, n do TICK() f() end
  local b = collectgarbage("count")
  collectgarbage("restart")
  return (b - a) * 1024
end
'''


def engine_alloc(cfg_text, cycles=2000, hold=()):
    s = Sim(T.sd_with(cfg_text)); s.boot()
    for h in hold:
        s.radio.set_sw(h, True)
    s.step(60)
    lua = s.eng_state.lua
    lua.globals().ENGINE_RUN = s.engine.run
    R = s.radio
    lua.execute('SWV, LSV, GVV = {}, {}, {}')
    for k, v in R.sw.items(): lua.execute('SWV[%d] = %s' % (k, 'true' if v else 'false'))
    for i, v in enumerate(R.ls): lua.execute('LSV[%d] = %s' % (i, 'true' if v else 'false'))
    for i, v in enumerate(R.gv): lua.execute('GVV[%d] = %d' % (i, v))
    lua.execute(STUBS % (R.t, R.ls_first))
    lua.eval('MEASURE(ENGINE_RUN, 50)')
    return [lua.eval('MEASURE(ENGINE_RUN, %d)' % n) for n in (0, 1, cycles)]


def widget_alloc(cfg_text, frames=2000, press=(), hold=(), retained=False):
    """Octets alloues par le widget pour 0 / 1 (300 en dessin retenu) / frames affichages en regime etabli (hold : inters
    maintenus actifs, ex. l'inter du menu Footer). retained : en dessin retenu (voir lvfake.py)."""
    s = Sim(T.sd_with(cfg_text)); s.boot(); s.step(10)
    for p in press:
        s.press(p)
    for h in hold:
        s.radio.set_sw(h, True)
    s.step(30)
    W = s.wid_state
    lua = W.lua
    # fonctions de dessin sans effet, en Lua pur, installees AVANT le chargement du widget
    lua.execute('lcd.drawFilledRectangle = function() end lcd.drawRectangle = function() end '
                'lcd.drawText = function() end lcd.drawAnnulus = function() end lcd.drawTextLines = function() end '
                'lcd.drawFilledTriangle = function() end lcd.drawFilledCircle = function() end')
    twin, TWIN[0] = TWIN[0], retained
    m = W.load('/WIDGETS/SwPage/main.lua')
    TWIN[0] = twin
    w, _, _ = T.load_widget(W, m, 480, 275)
    assert w.err is None, w.err
    for _ in range(12 if retained else 2):
        m.refresh(w, None, None)
    if retained:                             # la suite sur l'etat Lua du widget en dessin retenu, seul
        lua, w, m = m.st.lua, m.sw, m.m
    g = lua.globals()
    g.REFRESH, g.WOBJ = m.refresh, w
    R = s.radio
    lua.execute('SWV, LSV, GVV = {}, {}, {}')
    lua.execute('model = model or {}')
    lua.execute(STUBS % (R.t, R.ls_first))
    lua.execute('local st, beat = %d, 0 getShmVar = function(i) if i == 16 then beat = beat + 1 return beat end return st end '
                'getValue = function(i) return 0 end FRAME = function() REFRESH(WOBJ, nil, nil) end' % R.shm[14])
    lua.eval('MEASURE(FRAME, 50)')
    # en dessin retenu, la pile d'appels peut encore grandir une fois apres les premiers affichages : 300 contre frames
    return [lua.eval('MEASURE(FRAME, %d)' % n) for n in (0, 300 if retained else 1, frames)]


if __name__ == '__main__':
    USER = open(os.path.join(T.SD_SRC, 'SCRIPTS/SWPAGE/TinyWhoop.txt'), encoding='utf-8').read()
    print('moteur : octets alloues pour 0 / 1 / 2000 cycles au repos :', engine_alloc(USER))
    print('widget : octets alloues pour 0 / 1 / 2000 affichages :', widget_alloc(USER, 2000, (2, 5)))
