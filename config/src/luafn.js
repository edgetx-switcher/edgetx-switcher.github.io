/* ===== LUAFN: the Lua scripts of a model, whoever wrote them =====
   Function scripts (/SCRIPTS/FUNCTIONS, special function "Lua Script") and mix scripts (/SCRIPTS/MIXES) run here as in EdgeTX 2.12,
   with the functions the radio gives them (api_general.cpp, api_model.cpp, interface.cpp).
   1. state: a Lua state with these functions; its host H tells what the radio is doing and receives what a script does.
   2. live: every script of the model, 20 times a second, on the radio under test: announcements, sounds, vibration, logical
      switches, variables and mix outputs, as on the radio.
   3. scan: what a script does for each position of each control and each logical switch it reads. It is found by running it:
      a control is moved, and the same start without the move is played beside it; what is heard only with the move is due to it.
      Then the same with a second control elsewhere: what is said only with both, and what the second one silences.
   A script that never ends, or that fails, is stopped and said so. No screen here: checked by test/luafn.js. ===== */
const LUAFN = (() => {
'use strict';
const MD = typeof LUAMDL !== 'undefined' ? LUAMDL : require('./luamdl.js'), STICK = {rud:'Rud', ele:'Ele', thr:'Thr', ail:'Ail'}, potName = MD.potName;
const UNITS = 'RAW VOLTS AMPS MILLIAMPS KTS METERS_PER_SECOND FEET_PER_SECOND KMH MPH METERS FEET CELSIUS FAHRENHEIT PERCENT MAH WATTS MILLIWATTS DB RPMS G DEGREE RADIANS MILLILITERS FLOZ MILLILITERS_PER_MINUTE HERTZ MS US KM DBM'.split(' ').concat('HOURS MINUTES SECONDS CELLS DATETIME GPS BITFIELD TEXT'.split(' ').map((n, i) => [n, 35 + i]));
const LSF = 'NONE VEQUAL VALMOSTEQUAL VPOS VNEG APOS ANEG AND OR XOR EDGE EQUAL GREATER LESS DIFFEGREATER ADIFFEGREATER TIMER STICKY'.split(' ');
const SFF = 'OVERRIDE_CHANNEL TRAINER INSTANT_TRIM RESET SET_TIMER ADJUST_GVAR VOLUME SET_FAILSAFE RANGECHECK BIND PLAY_SOUND PLAY_TRACK PLAY_VALUE PLAY_SCRIPT BACKGND_MUSIC BACKGND_MUSIC_PAUSE VARIO HAPTIC LOGS BACKLIGHT SCREENSHOT RACING_MODE DISABLE_TOUCH SET_SCREEN'.split(' ').concat([['PUSH_CUST_SWITCH', 26]]);
const COLORS = 'THEME_PRIMARY1 THEME_PRIMARY2 THEME_PRIMARY3 THEME_SECONDARY1 THEME_SECONDARY2 THEME_SECONDARY3 THEME_FOCUS THEME_EDIT THEME_ACTIVE THEME_WARNING THEME_DISABLED - - CUSTOM_COLOR BLACK WHITE LIGHTWHITE LIGHTGREY GREY DARKGREY RED DARKRED LIGHTRED GREEN DARKGREEN BRIGHTGREEN BLUE DARKBLUE CYAN YELLOW LIGHTBROWN DARKBROWN ORANGE MAGENTA'.split(' ');
/* the order of the channels chosen on the radio (templateSetup, input_mapping.cpp) */
const ORDER = [0xE4, 0xB4, 0xD8, 0x78, 0x9C, 0x6C, 0xE1, 0xB1, 0xC9, 0x39, 0x8D, 0x2D, 0xD2, 0x72, 0xC6, 0x36, 0x4E, 0x1E, 0x93, 0x63, 0x87, 0x27, 0x4B, 0x1B];
class Multi { constructor(l){ this.l = l; } }
const multi = (...l) => new Multi(l);

/* ---------- 1. a Lua state with what the radio gives to scripts ----------
   H: get(name) → value (undefined: no source of this name) · ls(n from 1) → bool · sw(token) → bool · time() in 10 ms · file(path) → text, null (absent) or
   undefined (not read yet: noted in wants) · fx({k, …}) what a script does · version, board, lang, mode (stick), name (model), swNames, swType, fm() · gv(i, fm), timer(i) · mdl: the model and the radio as scripts see them (luamdl.js) */
function state(DATA, H){
  let D = H.mdl || MD.build({}, {}, {swNames:H.swNames, swType:H.swType || (H.swNames || []).map(() => '3POS'), pots:['P1', 'P2']}, {board:H.board});
  const F = DATA.lua(), {lua, lauxlib:lx, lualib:ll, to_luastring:s8, to_jsstring:js} = F, L = lx.luaL_newstate(), wants = new Set(), reads = new Set(), other = new Set(), used = {mdl:false}, shm = H.shm || new Array(16).fill(0);
  let left = 0, dead = false;
  for (const [n, f] of [['_G', ll.luaopen_base], ['math', ll.luaopen_math], ['string', ll.luaopen_string], ['table', ll.luaopen_table]]) if (f){ lx.luaL_requiref(L, s8(n), f, 1); lua.lua_pop(L, 1); }
  const clear = (n) => { lua.lua_pushnil(L); lua.lua_setglobal(L, s8(n)); }; ['dofile', 'loadfile', 'collectgarbage'].forEach(clear);   /* as in the firmware: no os, no coroutine, no utf8, no debug, no methods on strings */
  const push = (L, v) => { if (v === null || v === undefined) lua.lua_pushnil(L); else if (typeof v === 'boolean') lua.lua_pushboolean(L, v); else if (typeof v === 'number'){ if (Number.isInteger(v)) lua.lua_pushinteger(L, v); else lua.lua_pushnumber(L, v); } else if (typeof v === 'string') lua.lua_pushstring(L, s8(v)); else if (typeof v.f === 'number') lua.lua_pushnumber(L, v.f);   /* {f}: a number with a point, even when it is whole */
    else { lua.lua_newtable(L); for (const [k, x] of Array.isArray(v) ? v.map((x, i) => [i + 1, x]) : Object.entries(v)){ push(L, k); push(L, x); lua.lua_settable(L, -3); } } };
  const arg = (L, i) => { switch (lua.lua_type(L, i)){ case lua.LUA_TNUMBER: return lua.lua_tonumber(L, i); case lua.LUA_TSTRING: return js(lua.lua_tostring(L, i)); case lua.LUA_TBOOLEAN: return lua.lua_toboolean(L, i); default: return null; } };
  /* want: what the radio insists on, argument by argument: i a whole number, s a text, x and f a number or a name, I a whole number or nothing. If not, the script stops there, as on the radio */
  const ask = (L, want) => { if (want === 'led'){ lx.luaL_checkinteger(L, 1); want = (lua.lua_tointeger(L, 1) & 255) >= (H.leds || 26) ? 'i' : 'iiii'; } for (let k = 0; k < want.length; k++){ const w = want[k], i = k + 1; if (w === 'i' || (w === 'I' && !lua.lua_isnoneornil(L, i)) || (w === 'x' && lua.lua_isnumber(L, i)) || (w === 'f' && lua.lua_type(L, i) === lua.LUA_TNUMBER)) lx.luaL_checkinteger(L, i); else if (w === 's' || w === 'x' || w === 'f') lx.luaL_checkstring(L, i); } };
  const wrap = (f, want) => (L) => { if (want) ask(L, want); const a = []; for (let i = 1, n = lua.lua_gettop(L); i <= n; i++) a.push(arg(L, i)); const r = f(...a); if (r === undefined) return 0; if (r instanceof Multi){ r.l.forEach(x => push(L, x)); return r.l.length; } push(L, r); return 1; };
  const WANT = {getValue:'x', getSourceValue:'x', getFieldInfo:'f', getSourceInfo:'f', getSourceIndex:'s', getSourceName:'i', getOutputValue:'i', getLogicalSwitchValue:'i', getSwitchIndex:'s', getSwitchName:'i', getSwitchValue:'i', getSwitchInfo:'i', getFlightMode:'I', playFile:'sI', playNumber:'iiII', playDuration:'iII', playTone:'iiiIII', playHaptic:'iiI', setStickySwitch:'i', getShmVar:'i', setShmVar:'ii', defaultStick:'i', defaultChannel:'i', setRGBLedColor:'led',
    M:{getTimer:'i', getLogicalSwitch:'i', getCustomFunction:'i', getCurve:'i', getOutput:'i', getFlightMode:'i', getSensor:'i', getModule:'i', getInputsCount:'i', getInput:'ii', getMixesCount:'i', getMix:'ii', getGlobalVariable:'ii', setGlobalVariable:'iii', getGlobalVariableDetails:'i', resetTimer:'i'}};
  const fn = (n, f) => { lua.lua_pushjsfunction(L, wrap(f, WANT[n])); lua.lua_setglobal(L, s8(n)); }, num = (n, v) => { push(L, v); lua.lua_setglobal(L, s8(n)); }, table = (n, o) => { lua.lua_newtable(L); for (const [k, f] of Object.entries(o)){ if (typeof f === 'function') lua.lua_pushjsfunction(L, wrap(f, WANT.M[k])); else push(L, f); lua.lua_setfield(L, -2, s8(k)); } lua.lua_setglobal(L, s8(n)); };
  const int = (x) => Math.floor(+x || 0), fx = (x) => { H.fx(x); };

  /* sources: by name, or by the number getFieldInfo gives */
  /* used.mdl: the script asked for something that comes from the model or from the settings: its analysis is worth for this model only */
  const mine = () => { used.mdl = true; return D; }, idOf = (x) => { if (typeof x === 'number') return Math.floor(x); const i = D.find(x === null ? '' : x); if (!i || i >= MD.SRC.telem) mine(); return i; }, low = (n) => n.toLowerCase(), isLs = (id) => id >= MD.SRC.ls && id < MD.SRC.ls + 64 ? 'L' + (id - MD.SRC.ls + 1) : '';
  const numTx = (x) => typeof x === 'string' && /^\s*-?(\d+\.?\d*|\.\d+)\s*$/.test(x) ? Math.floor(+x) : x;   /* getValue("128") reads the source 128 */
  const value = (x0) => { const x = numTx(x0), id = idOf(x), a = Math.abs(id), n = a ? D.nameOf(a) : '', v = n ? H.get(n) : undefined; if (isLs(a)) reads.add(isLs(a)); else if (n && v !== undefined && /^[a-z]+\d|^trim-|^s\w$|^s\w\d$|^(rud|ele|thr|ail|6pos|min|max|clock|tx-voltage)$/i.test(n) && !/^telem/.test(n)) reads.add(low(n)); else other.add(n || String(x === null ? '?' : x)); return v === undefined ? 0 : D.isFloat(a) && !(a >= MD.SRC.telem && H.live && !H.live()) ? {f:id < 0 ? -v : v} : id < 0 ? -v : v; };
  const swVal = (id) => { const tok = D.swTok(Math.abs(id)), m = /^L(\d+)$/.exec(tok); if (m) reads.add('L' + +m[1]); else if (/^(S[A-Z]|S[W-Z]\d|FL\d)[0-2]$/.test(tok)) reads.add(low(tok.slice(0, -1))); else if (tok !== 'ON') other.add(D.swLabel(Math.abs(id))); const v = !!H.sw(tok); return id < 0 ? !v : v; };
  const full = (p) => { p = String(p || ''); return p[0] === '/' ? p : '/SOUNDS/' + (H.lang || 'en') + '/' + p; };
  const read = (p) => { const x = H.file ? H.file(String(p)) : null; if (x === undefined){ wants.add(String(p)); return null; } return x; };

  fn('getTime', () => H.time()); fn('getValue', value); fn('getSourceValue', (x0) => { const x = numTx(x0), id = idOf(x), a = Math.abs(id); if (!id || H.get(D.nameOf(a)) === undefined) return undefined; const v = value(x); return a >= MD.SRC.telem && a < MD.SRC.end && H.live && !H.live() ? undefined : multi(v, true, true); });
  const info = (x) => { const id = idOf(x), n = typeof x === 'number' ? D.nameOf(id) : String(x); if (id <= 0 || !n){ other.add(String(x === null ? '?' : x)); return undefined; } if (isLs(id)) reads.add(isLs(id)); else if (id >= MD.SRC.sw && id < MD.SRC.group) reads.add(low(D.nameOf(id))); const r = {id, name:n, desc:typeof x === 'number' ? D.desc(id) : D.descOf(x, id)}, u = D.unit(id); if (u !== null) r.unit = u; return r; };
  fn('getFieldInfo', info); fn('getSourceInfo', info); fn('getSourceIndex', (n) => { const i = mine().srcByLabel(n); return i < 0 ? null : i; }); fn('getSourceName', (i) => { const k = int(i); return k < MD.SRC.end && mine().there(k) ? D.label(k) : null; }); fn('getOutputValue', (i) => { const k = int(i); if (k < 0 || k > 31) return 0; reads.add('ch' + (k + 1)); return H.out ? H.out(k) : value('ch' + (k + 1)); });
  fn('getLogicalSwitchValue', (i) => { const n = int(i) + 1; if (n < 1 || n > 64) return null; reads.add('L' + n); return !!H.ls(n); }); fn('getSwitchIndex', (s) => mine().swByLabel(s)); fn('getSwitchName', (i) => mine().swThere(int(i)) ? D.swLabel(int(i)) : null);
  fn('getSwitchValue', (i) => { const k = int(i); return k === 0 ? true : mine().swThere(k) ? swVal(k) : null; }); fn('getSwitchInfo', (i) => mine().switchInfo(int(i)));
  fn('__nsw', (last, i) => { mine(); for (let k = int(i) + 1; k <= int(last); k++) if (D.swThere(k)) return multi(k, D.swLabel(k)); return null; }); fn('__nsrc', (last, i) => { mine(); for (let k = int(i) + 1; k <= int(last); k++) if (D.there(k)) return multi(k, D.label(k)); return null; });
  fn('setStickySwitch', (i, on) => { fx({k:'ls', n:(int(i) & 63) + 1, on:!!on}); return H.sticky ? !!H.sticky(int(i) & 63, !!on) : false; }); fn('getShmVar', (i) => { const k = int(i); return k >= 1 && k <= 16 ? shm[k - 1] : null; }); fn('setShmVar', (i, v) => { const k = int(i); if (k >= 1 && k <= 16) shm[k - 1] = int(v); });
  fn('playFile', (p) => { fx({k:'file', v:full(p)}); }); fn('playNumber', (v, u, a) => { const d = {32:10, 48:100}[int(a) & 48] || 1; fx({k:'num', v:int(v) / d, u:int(u)}); }); fn('playDuration', (s) => { fx({k:'dur', v:int(s)}); }); fn('playTone', (f, l) => { fx({k:'tone', v:int(f), n:int(l)}); }); fn('playHaptic', (d) => { fx({k:'hap', v:int(d)}); }); fn('flushAudio', () => { fx({k:'hush'}); });
  fn('getDateTime', () => { other.add('getDateTime'); const d = H.date ? H.date() : new Date(2026, 0, 1, 12, 0, H.time() / 100 % 60 | 0); return {year:d.getFullYear(), mon:d.getMonth() + 1, day:d.getDate(), hour:d.getHours(), min:d.getMinutes(), sec:d.getSeconds(), hour12:d.getHours() % 12 || 12, suffix:d.getHours() < 12 ? 'am' : 'pm'}; }); fn('getRtcTime', () => { other.add('getRtcTime'); return 1767268800 + (H.time() / 100 | 0); });
  fn('getVersion', () => { const v = (/(\d+)\.(\d+)\.(\d+)/.exec(H.version || '') || [0, 2, 12, 5]).slice(1, 4).map(Number); return multi(v.join('.'), H.board || 'tx15', v[0], v[1], v[2], 'EdgeTX'); }); fn('getGeneralSettings', () => Object.assign(mine().general(), {voice:H.lang || 'en'}));
  fn('getGlobalTimer', () => ({gtimer:0, session:H.time() / 100 | 0, ttimer:0, tptimer:0})); fn('getRSSI', () => { other.add('RSSI'); const v = +H.get('RSSI') || +H.get('1RSS') || 0; return multi(v, 45, 42); }); fn('getFlightMode', (i) => { let f = i === undefined || i === null ? -1 : int(i); if (f < 0 || f > 8){ f = H.fm ? H.fm()[0] : 0; reads.add('fm'); } return multi(f, mine().fmName(f)); }); fn('getStickMode', () => (H.mode || 0) + 1); fn('getTxGPS', () => { other.add('GPS'); return {lat:0, lon:0, numsat:0, alt:0, speed:0, heading:0, hdop:0, fix:false}; }); fn('getRAS', () => { other.add('RAS'); return 0; }); fn('getTrainerStatus', () => 0);
  fn('getUsage', () => 0); fn('getCpuLoad', () => 10); fn('getAvailableMemory', () => 4e6); fn('getRotEncSpeed', () => 0); fn('getRotEncMode', () => 0); const ord = (c) => (ORDER[Math.min(H.order || 0, ORDER.length - 1)] >> (2 * c)) & 3; fn('defaultStick', (i) => ord(int(i))); fn('defaultChannel', (i) => { for (let c = 0; c < 4; c++) if (ord(c) === int(i)) return c; return null; }); fn('GREY', () => 0);
  for (const n of ['killEvents', 'screenshot', 'resetGlobalTimer', 'popupWarning', 'popupInput', 'popupConfirmation', 'setSerialBaudrate', 'serialWrite', 'serialSetPower', 'setIMU_X', 'setIMU_Y', 'multiBuffer', 'applyRGBLedColors']) fn(n, () => undefined);
  /* the lights: H.led (led.js), or nothing to light */
  const nled = H.leds || 26; fn('setRGBLedColor', (i, r, g, b) => { const k = int(i) & 255; return k >= nled ? false : H.led ? !!H.led.set(k, int(r) & 255, int(g) & 255, int(b) & 255) : true; }); fn('setCFSLedColor', () => true); if (H.led) fn('applyRGBLedColors', () => { H.led.apply(); return undefined; });
  for (const n of ['sportTelemetryPop', 'crossfireTelemetryPop', 'ghostTelemetryPop', 'serialRead', 'serialGetPower']) fn(n, () => { other.add(n); return null; }); for (const n of ['sportTelemetryPush', 'crossfireTelemetryPush', 'ghostTelemetryPush', 'accessTelemetryPush']) fn(n, () => false); fn('setTelemetryValue', () => false);
  const v3 = +(/^\d+/.exec(H.version || '') || [2])[0] >= 3; for (const [k, v] of Object.entries(Object.assign({FULLSCALE:1024, STDSIZE:0, XXLSIZE:1536, XLSIZE:1792, DBLSIZE:1280, MIDSIZE:1024, SMLSIZE:768, TINSIZE:512, BOLD:256, BLINK:4096, INVERS:1, VCENTER:2, VTOP:0, VBOTTOM:512, RIGHT:8, LEFT:0, CENTER:4, PREC1:32, PREC2:48, VALUE:0, SOURCE:1, REPLACE:2, MIXSRC_MIN:MD.SRC.min, MIXSRC_MAX:MD.SRC.max, MIXSRC_FIRST_INPUT:MD.SRC.input, MIXSRC_CH1:MD.SRC.ch, SWSRC_LAST:MD.SWS.on - 1, SWITCH_COUNT:MD.SWS.off, MAX_SENSORS:75, MAX_OUTPUT_CHANNELS:32, LIMIT_EXT_PERCENT:150, LIMIT_STD_PERCENT:100,
    SHADOWED:128, COLOR:7, BOOL:2, STRING:3, TIMER:5, TEXT_SIZE:4, ALIGNMENT:8, SWITCH:6, SLIDER:9, CHOICE:10, FILE:11, MENU_HEADER_HEIGHT:2949120, EVT_TOUCH_FIRST:9844, EVT_TOUCH_BREAK:8820, EVT_TOUCH_SLIDE:10356, EVT_TOUCH_TAP:9332, SOLID:255, DOTTED:85, LCD_W:(H.lcd || [480, 320])[0], LCD_H:(H.lcd || [480, 320])[1], PLAY_NOW:16, PLAY_BACKGROUND:32, TIMEHOUR:8192, LED_STRIP_LENGTH:H.leds || 26, BLING_LED_STRIP_LENGTH:v3 ? H.bling : undefined, CFS_LED_STRIP_LENGTH:v3 && H.bling !== undefined ? H.leds - H.bling : undefined, AM_RDO:1, AM_HID:2, AM_SYS:4, AM_DIR:16, AM_ARC:32},
    Object.fromEntries(Object.entries(MD.CH).map(([k, v]) => ['CHAR_' + k, v]))))) if (v !== undefined) num(k, v);
  const each = (l, p) => l.forEach((x, i) => Array.isArray(x) ? num(p + x[0], x[1]) : num(p + x, i)); each(UNITS, 'UNIT_'); each(LSF, 'LS_FUNC_'); each(SFF, 'FUNC_'); COLORS.forEach((n, i) => { if (n !== '-') num(/^THEME/.test(n) ? 'COLOR_' + n : n, i << 16); });
  /* the model: read as the radio gives it; what a script writes in it is only noted */
  const rd = {getTimer:(i) => reads.add('timer' + (int(i) + 1)), getLogicalSwitch:(i) => reads.add('L' + (int(i) + 1))}, M_ = {};
  for (const n of Object.keys(D.model)) M_[n] = (a, b) => { const r = mine().model[n](a, b); if (r && rd[n]) rd[n](a); return r; };
  Object.assign(M_, {getGlobalVariable:(i, f) => { const g = int(i); if (g < 0 || g > 14 || int(f) < 0 || int(f) > 8) return null; reads.add('gvar' + (g + 1)); return H.gv ? H.gv(g, int(f)) : 0; }, setGlobalVariable:(i, f, v) => { fx({k:'gv', n:int(i) + 1, fm:int(f), v:int(v)}); if (H.setGv) H.setGv(int(i), int(f), int(v)); }, resetTimer:() => undefined, setTimer:() => undefined, setGlobalVariableDetails:() => undefined});
  for (const n of ['setInfo', 'setModule', 'setFlightMode', 'insertInput', 'deleteInput', 'deleteInputs', 'deleteFlightModes', 'defaultInputs', 'insertMix', 'deleteMix', 'deleteMixes', 'setLogicalSwitch', 'setCustomFunction', 'setCurve', 'setOutput', 'resetSensor', 'setSwashRing']) M_[n] = () => { fx({k:'model', v:n}); return undefined; };
  table('model', M_); for (const n of ['dir', 'fstat', 'chdir', 'mkdir', 'del', 'rename']) fn(n, () => null);
  fn('__file', (p) => { other.add(String(p)); return read(p); });
  /* a script that never ends must not hide behind pcall */
  const guard = (n, k) => { lua.lua_pushjsfunction(L, (L) => { const top = lua.lua_gettop(L); let r; if (k){ lua.lua_pushvalue(L, 2); lua.lua_pushvalue(L, 1); lua.lua_remove(L, 1); lua.lua_remove(L, 1); lua.lua_insert(L, 1); lua.lua_insert(L, 1); r = lua.lua_pcall(L, top - 2, lua.LUA_MULTRET, 1); if (dead) lx.luaL_error(L, s8('CPU limit')); lua.lua_pushboolean(L, r === lua.LUA_OK); lua.lua_replace(L, 1); return lua.lua_gettop(L); }
    r = lua.lua_pcall(L, top - 1, lua.LUA_MULTRET, 0); if (dead) lx.luaL_error(L, s8('CPU limit')); lua.lua_pushboolean(L, r === lua.LUA_OK); lua.lua_insert(L, 1); return lua.lua_gettop(L); }); lua.lua_setglobal(L, s8(n)); }; guard('pcall', false); guard('xpcall', true);
  lua.lua_pushjsfunction(L, (L) => { const s = lua.lua_tostring(L, 1), n = lua.lua_tointeger(L, 2); if (s && s.length * n > 65536) lx.luaL_error(L, s8('memory limit')); lua.lua_pushvalue(L, lua.lua_upvalueindex(1)); lua.lua_insert(L, 1); lua.lua_call(L, lua.lua_gettop(L) - 1, 1); return 1; }); lua.lua_pop(L, 1);
  lua.lua_sethook(L, () => { if (--left < 0){ dead = true; lx.luaL_error(L, s8('CPU limit')); } }, lua.LUA_MASKCOUNT, 1000);
  const text = (code, name, env) => lx.luaL_loadbuffer(L, s8(String(code).replace(/^\uFEFF/, '')), null, s8('@' + name)), msg = () => { const s = lua.lua_tostring(L, -1); return s ? js(s) : '?'; };
  /* loadScript(path): another file of the card */
  lua.lua_pushjsfunction(L, (L) => { const p = arg(L, 1); let c = read(p); if (c === null && !/\.luac?$/i.test(String(p))) c = read(p + '.lua'); if (c === null){ lua.lua_settop(L, 0); lua.lua_pushnil(L); lua.lua_pushstring(L, s8('loadScript("' + (p === null ? 'nul' : p) + '", "' + (arg(L, 2) || 'bt') + '") error: File not found')); return 2; } const env = lua.lua_istable(L, 3); if (text(c, String(p).split('/').pop())){ lua.lua_pushnil(L); lua.lua_insert(L, -2); return 2; } if (env){ lua.lua_pushvalue(L, 3); lua.lua_setupvalue(L, -2, 1); } return 1; }); lua.lua_setglobal(L, s8('loadScript'));
  left = 50; const PRE = `math.pow = math.pow or function(a, b) return a ^ b end math.atan2 = math.atan2 or math.atan loadstring = nil getmetatable("").__index = nil
local lib = {} function require(n) if lib[n] then return lib[n] end local f, e = loadScript(string.gsub(n, "%.", "/") .. ".lua") if not f then error("module '" .. n .. "' not found:\\n\\tno file '" .. n .. ".lua'", 0) end lib[n] = f(n) or true return lib[n] end
do local M = 0xFFFFFFFF local function u(x) return x & M end bit32 = {bnot = function(a) return u(~a) end, lshift = function(a, n) return n > 31 and 0 or n < 0 and u(a) >> -n or u(a << n) end, rshift = function(a, n) return n > 31 and 0 or n < 0 and u(a << -n) or u(a) >> n end}
for k, f in pairs({band = function(a, b) return a & b end, bor = function(a, b) return a | b end, bxor = function(a, b) return a ~ b end}) do bit32[k] = function(a, ...) local r = a for _, x in ipairs({...}) do r = f(r, x) end return u(r) end end
bit32.btest = function(...) return bit32.band(...) ~= 0 end bit32.extract = function(a, n, w) if n < 0 or n + (w or 1) > 32 then error("trying to access non-existent bits", 2) end return (u(a) >> n) & ((1 << (w or 1)) - 1) end bit32.replace = function(a, v, n, w) local m = ((1 << (w or 1)) - 1) return u((a & ~(m << n)) | ((v & m) << n)) end bit32.arshift = function(a, n) if n > 31 then n = 31 end if n < 0 then return bit32.lshift(a, -n) end return n == 0 and a or a < 0 and ~(~a >> n) or a >> n end bit32.lrotate = function(a, n) n = n % 32 return u((a << n) | (u(a) >> (32 - n))) end bit32.rrotate = function(a, n) return bit32.lrotate(a, -n) end end
local rep, big = string.rep, 65536 string.rep = function(s, n, p) if (#s + #(p or "")) * (n or 0) > big then error("memory limit", 2) end return rep(s, n, p) end
local nop = setmetatable({}, {__index = function() return function() end end}) lcd = nop Bitmap = nop bitmap = nop lvgl = nop print = function() end
function loadfile(p, m, e) local f, x = loadScript(p, m, e) if not f and string.find(x, "not found", 1, true) then x = "cannot open " .. p end return f, x end function dofile(p) local f, e = loadfile(p) if not f then error(e, 0) end return f() end
function collectgarbage(o) if o == "count" then return 230.5 end return 0 end
math.sinh = function(x) return (math.exp(x) - math.exp(-x)) / 2 end math.cosh = function(x) return (math.exp(x) + math.exp(-x)) / 2 end math.tanh = function(x) return math.sinh(x) / math.cosh(x) end math.log10 = function(x) return math.log(x, 10) end math.ldexp = function(m, e) return m * 2.0 ^ e end
math.frexp = function(x) if x == 0 then return 0.0, 0 end local e = math.floor(math.log(math.abs(x), 2)) + 1 local m = x / 2.0 ^ e if math.abs(m) >= 1 then m = m / 2 e = e + 1 elseif math.abs(m) < 0.5 then m = m * 2 e = e - 1 end return m, e end
io = {} local F = {} F.__index = F
function io.open(p, m) m = m or "r" local c = nil if not string.find(m, "w") then c = __file(p) if c == nil and not string.find(m, "a") then return nil, "no file" end end return setmetatable({c = c or "", p = 1}, F) end
function io.read(f, n) if type(n) == "string" then local a = string.sub(f.c, f.p) if string.find(n, "a") then f.p = #f.c + 1 return a end local l = string.match(a, "^[^\\n]*") if f.p > #f.c then return nil end f.p = f.p + #l + 1 return l end local s = string.sub(f.c, f.p, f.p + (n or 1) - 1) f.p = f.p + #s return s end
function io.close() end function io.write(f) return f end function io.seek(f, a, b) f.p = (type(a) == "number" and a or b or 0) + 1 return 0 end function io.lines(p) local f = io.open(p) return function() return f and io.read(f, "l") end end
F.read = io.read F.close = io.close F.write = io.write F.seek = io.seek F.lines = function(f) return function() return io.read(f, "l") end end io.input = function() end io.output = function() end io.type = function(f) return getmetatable(f) == F and "file" or nil end
function switches(a, b) return __nsw, b or SWITCH_COUNT - 1, (a or -SWITCH_COUNT + 1) - 1 end function sources(a, b) return __nsrc, b or 508, (a or 0) - 1 end`;
  if (lx.luaL_dostring(L, s8(PRE))) throw new Error(msg()); lua.lua_settop(L, 0); other.clear();

  /* one script: {ok, err, ins, outs, run(what, args) → results} */
  function add(code, name){
    const S = {name, err:'', ref:0, ins:[], outs:[], stop:false}; left = 4000; dead = false; lua.lua_settop(L, 0);
    const fail = (e) => { S.err = dead ? 'CPU limit' : e; S.stop = true; lua.lua_settop(L, 0); return S; };
    if (text(code, name + '.lua') || lua.lua_pcall(L, 0, 1, 0)) return fail(msg()); if (!lua.lua_istable(L, -1)) return fail('return { run = … } ?');
    /* what a mix script takes and gives */
    const list = (k, f) => { lua.lua_getfield(L, 1, s8(k)); if (lua.lua_istable(L, -1)) for (let i = 1; i <= 6; i++){ lua.lua_rawgeti(L, -1, i); if (lua.lua_isnil(L, -1)){ lua.lua_pop(L, 1); break; } f(i); lua.lua_pop(L, 1); } lua.lua_settop(L, 1); };
    list('input', () => { const q = []; for (let j = 1; j <= 5; j++){ lua.lua_rawgeti(L, -1, j); q.push(arg(L, -1)); lua.lua_pop(L, 1); } S.ins.push({name:String(q[0] || ''), src:q[1] === 1, def:+q[4] || 0}); }); list('output', () => { S.outs.push(String(arg(L, -1) || '').slice(0, 6)); });
    lua.lua_getfield(L, 1, s8('run')); if (!lua.lua_isfunction(L, -1)) return fail('run ?'); lua.lua_pop(L, 1); S.ref = lx.luaL_ref(L, lua.LUA_REGISTRYINDEX);
    S.run = (what, args, nr) => { if (S.stop) return []; left = what === 'init' ? 4000 : 300; dead = false; lua.lua_settop(L, 0); lua.lua_rawgeti(L, lua.LUA_REGISTRYINDEX, S.ref); lua.lua_getfield(L, -1, s8(what)); if (!lua.lua_isfunction(L, -1)){ lua.lua_settop(L, 0); return []; }
      (args || []).forEach(v => push(L, v)); if (lua.lua_pcall(L, (args || []).length, nr || 0, 0)){ fail(msg()); return []; } const r = []; for (let i = 0; i < (nr || 0); i++) r.push(arg(L, i - (nr || 0))); lua.lua_settop(L, 0); return r; };
    S.run('init'); return S;
  }
  /* the radio goes on with another model, or with this one changed */
  const follow = (sim) => { const h = host(sim, {board:H.board, trims:H.trims, fname:H.fname}); for (const k of ['get', 'ls', 'sw', 'gv', 'setGv', 'sticky', 'fm', 'live', 'out', 'mdl', 'name', 'mode', 'order']) H[k] = h[k]; D = h.mdl; };
  return {add, wants, reads, other, used, shm, follow};
}

/* ---------- the scripts of a model ----------
   sim: the simulator. → [{kind:'sf' | 'gf' | 'mix', i, name, path, once, off}] in the order of the radio, which loads nine of them at most (MAX_SCRIPTS): mix scripts,
   functions of the model, functions of the radio, lights included; over: one too many. all: also swpage, the engine of EdgeTX Switcher, and the lights */
function scripts(sim, mixes, all){
  const out = []; for (const x of mixes || []) out.push({kind:'mix', i:x.i, name:x.name, path:'/SCRIPTS/MIXES/' + x.name + '.lua', inputs:x.inputs || [], label:x.label || ''});
  const add = (l, kind) => l.forEach((f, i) => { if (!f || (f.func !== 'PLAY_SCRIPT' && f.func !== 'RGB_LED')) return; const name = String((f.p || [])[0] || '').trim(), led = f.func === 'RGB_LED'; if (name) out.push({kind, i, name, led, path:(led ? '/SCRIPTS/RGBLED/' : '/SCRIPTS/FUNCTIONS/') + name + '.lua', once:String(f.p[2]) === '1x', off:!f.sw || !f.active}); });
  if (sim){ const e = sim.sfEnabled(); if (e.model) add(sim.model.sfs, 'sf'); if (e.radio) add(sim.model.gfs, 'gf'); }
  out.forEach((x, k) => { if (k >= 9) x.over = true; }); return all ? out : out.filter(x => !x.led && x.name.toLowerCase() !== 'swpage').map(x => { delete x.led; return x; });
}
/* mix scripts as the file of the model gives them */
function mixScripts(obj){
  return Object.entries((obj && obj.scriptsData) || {}).filter(([, s]) => s && String(s.file || '').trim()).map(([i, s]) => ({i:+i, name:String(s.file).trim(), label:String(s.name || '').trim(), inputs:Object.values(s.inputs || {}).map(q => { const u = (q && q.u) || q || {}; return u.source !== undefined ? {src:String(u.source)} : {v:+u.value || 0}; })}));
}
/* the model and the radio of the simulator, as scripts see them */
function mdlOf(sim, o, still){ const M = sim.model, z = {board:(o || {}).board, trims:(o || {}).trims, fname:(o || {}).fname}; return MD.build(M.raw, M.rawRadio, M, still ? z : Object.assign(z, {timer:(i) => sim.timer(i), lsState:(i) => sim.state().ls[i], trim:(f, i) => sim.ownTrim(f, i)})); }
/* what the radio under test gives to a script. tele: [{label, i}] sensors of the model */
function host(sim, o){
  const M = sim.model, st = () => sim.state(), pots = M.pots.map(p => potName(p, (o || {}).board)), prec = (i) => (M.gvars[i] && M.gvars[i].prec ? 10 : 1);
  const swv = (i, s) => M.swType[i] === 'NONE' ? undefined : M.isFs[i] ? (s.cfs[i] ? 1024 : -1024) : M.swType[i] === '3POS' ? [-1024, 0, 1024][s.hw[i]] : s.hw[i] ? 1024 : -1024;
  const H = Object.assign({time:() => 0, fx:() => {}, swNames:M.swNames, swType:M.swType, mode:Math.min(M.stickMode, 3), name:M.name || '', fm:() => [st().fm, ''], order:M.channelOrder || 0, ls:(n) => !!st().ls[n - 1], out:(k) => st().out[k], gv:(i, f) => sim.getGlobalVariable(i, f), setGv:(i, f, v) => sim.setGlobalVariable(i, f, v), sticky:(i, on) => sim.setStickySwitch(i, on),
    live:() => !!sim.tele().on}, o || {}); if (!H.mdl) H.mdl = mdlOf(sim, H);
  H.get = (n) => { const s = st(), k = String(n), q = k.toLowerCase(); let m; if (STICK[k]) return s.ana[sim.stickIndex(STICK[k])]; if ((m = /^(ch|ls|gvar|input|timer|lua|trn|cyc)(\d+)$/.exec(k))){ const i = +m[2] - 1; if (m[1] === 'ch') return i >= 0 && i < 32 ? sim.source('ch(' + i + ')') : undefined; if (m[1] === 'cyc') return sim.source('CYC' + +m[2]); if (m[1] === 'ls') return i < 64 ? (s.ls[i] ? 1024 : -1024) : undefined; if (i < 0 || i >= ({ch:32, ls:64, gvar:15, input:32, timer:3, lua:54, trn:16, cyc:3}[m[1]])) return undefined; if (m[1] === 'gvar') return s.gv[i] === undefined ? undefined : s.gv[i] / prec(i); if (m[1] === 'input') return sim.input(i); if (m[1] === 'timer') return sim.timer(i); if (m[1] === 'lua') return sim.source('lua(' + (i / 6 | 0) + ',' + i % 6 + ')'); return 0; }
    if ((m = /^trim-(rud|ele|thr|ail|t(\d))$/.exec(k))){ const i = m[2] ? +m[2] - 1 : ['rud', 'ele', 'thr', 'ail'].indexOf(m[1]); return m[2] && (i < 4 || i >= (H.trims || 4)) ? undefined : sim.trimState(i).v * 8; } if (k === 'min') return -1024; if (k === 'max') return 1024; if (k === 'clock'){ const d = H.date ? H.date() : null; return d ? d.getHours() * 60 + d.getMinutes() : 720; } if (k === 'tx-voltage') return 7.5;
    const p = pots.indexOf(k); if (p >= 0) return s.ana[4 + p]; const i = M.swNames.indexOf(k.toUpperCase()); if (i >= 0) return swv(i, s);
    const b = k.replace(/[-+]$/, ''), z = H.mdl.sens.findIndex(t => t && (t.label === k || t.label === b)); if (z >= 0){ const t = sim.tele(); return t.on ? (+t.v['tele(' + z + ')'] || 0) / Math.pow(10, H.mdl.sens[z].prec) : 0; } if (/^telem\d|^sm[a-f]$|^tilt[xy]$/.test(k)) return 0; return undefined; };
  H.sw = (tok) => sim.on(tok);
  return H;
}

/* ---------- 2. the scripts on the radio under test ----------
   say(x, script): what a script does, when it does it */
function live(DATA, say){
  let S = null, sim = null, list = [], now = 0, cur = null, H = null, quiet = false, acc = 0;
  /* list: from scripts(), each with its code (text), null when the card does not have it */
  function load(s, l, o){
    sim = s; list = []; S = null; now = 0; acc = 0; if (!sim || !l.length) return; H = host(sim, Object.assign({}, o, {time:() => now, fx:(x) => { if (cur && !quiet) say(x, cur); }})); S = state(DATA, H); quiet = true;
    for (const x of l){ const q = Object.assign({}, x, {last:0, err:'', outs:[]}); list.push(q); if (x.over) continue; if (x.code === null || x.code === undefined){ q.missing = true; continue; } cur = q; q.s = S.add(x.code, x.name); q.err = q.s.err; q.outs = q.s.outs; tell(H.mdl, q); } cur = null; quiet = false;
  }
  /* the outputs of a mix script bear the names the script gives them: the other scripts see them among the sources */
  const tell = (mdl, q) => { if (q.kind === 'mix' && q.s && !q.err) mdl.outs(q.i, q.outs); };
  function one(){
    now += 5; const on = {sf:sim.sfOn(), gf:sim.gfOn()};
    for (const q of list){ if (!q.s || q.s.stop) continue; cur = q;
      if (q.kind === 'mix'){ const a = q.s.ins.map((z, i) => { const v = q.inputs[i] || {}; return z.src ? (v.src && sim.source ? sim.source(v.src) : 0) : (+v.v || 0) + z.def; }), r = q.s.run('run', a, q.s.outs.length); if (r.length === q.s.outs.length) r.forEach((v, j) => { if (typeof v !== 'number') q.s.stop = !!(q.err = 'run: number ?'); else if (sim.setLua) sim.setLua(q.i, j, Math.trunc(v)); }); }
      else if (!q.off){ const act = !!on[q.kind][q.i]; if (!act) q.last = 0; if (act && (!q.last || !q.once)){ q.last = now; q.s.run('run'); } else q.s.run('background'); }
      if (q.s.err) q.err = q.s.err; } cur = null;
  }
  /* n: time gone by, in 10 ms; hush: nothing is said (start of the test) */
  function step(n, hush){ if (!S) return; quiet = !!hush; acc += n; let k = 0; while (acc >= 5 && k++ < 40){ acc -= 5; one(); } if (acc >= 5) acc = 0; quiet = false; }
  return {load, step, follow(s){ sim = s; if (S){ S.follow(s); list.forEach(q => tell(H.mdl, q)); } }, drop(){ S = null; sim = null; list = []; }, get list(){ return list; }, get wants(){ return S ? [...S.wants] : []; }, get on(){ return !!S && list.some(q => q.s && !q.s.stop); }};
}

/* ---------- 3. what a script does, control by control ----------
   ctls: [{n:'sa', pos:[[token, value], …]}] the first position is the one of rest; o.mix: the inputs given to a mix script ([{src} or {v}]).
   A generator: next() after next(), a few milliseconds each, value = the progress; at the end:
   {err, reads:[names], other:[what else it reads], ev:[{when:[tokens], say:[…], cut:[tokens], only:[tokens]}], idle:[…], start:[…], part} */
const key = (x) => x.k + ':' + (x.k === 'file' ? x.v : x.k === 'ls' ? 'L' + x.n + (x.on ? '=1' : '=0') : x.k === 'gv' ? 'GV' + x.n + '=' + x.v : x.k === 'model' ? x.v : '');
/* without a model: every logical switch exists, the switches are those of the list */
function ctlMdl(ctls, o){ const w = ctls.filter(c => /^(S[A-Z]|S[W-Z]\d|FL\d)$/.test(c.id)), L = {}; for (let i = 0; i < 64; i++) L[i] = {func:'FUNC_AND', def:'NONE,NONE'}; return MD.build({logicalSw:L, telemetrySensors:(o.tele || []).map(l => ({label:l}))}, {}, {swNames:w.map(c => c.id), swType:w.map(c => c.pos.length > 2 ? '3POS' : '2POS'), pots:ctls.filter(c => !w.includes(c)).map(c => c.id)}, {board:o.board, trims:o.trims}); }
function* scan(DATA, code, name, ctls, o){
  o = Object.assign({}, o || {}); if (!o.mdl) o.mdl = ctlMdl(ctls, o); const T0 = o.now ? o.now() : 0, items = new Map(ctls.map(c => [c.n, c])), LSI = (n) => ({n:'L' + n, ls:n, pos:[['!L' + n, false], ['L' + n, true]]}), reads = new Set(), other = new Set(), wants = new Set(), names = Object.fromEntries(ctls.map(c => [c.n, c]));
  let runs = 0, err = '', mdl = false;
  /* a run: the script starts with these positions, warms up, then they change */
  const run = (from, to, n) => {
    const v = {}, ls = new Set(), out = []; let t = 1000, rec = false; for (const c of ctls) v[c.n] = c.pos[0][1]; const put = (m) => { for (const [k, p] of Object.entries(m)){ const c = items.get(k); if (c.ls){ if (c.pos[p][1]) ls.add(c.ls); else ls.delete(c.ls); } else v[k] = c.pos[p][1]; } }; put(from);
    const H = {time:() => t, get:(k) => { const q = k.toLowerCase(); if (q in v) return v[q]; const m = /^ls(\d+)$/.exec(q); return m ? (ls.has(+m[1]) ? 1024 : -1024) : q === 'thr' || q === 'min' ? -1024 : q === 'max' ? 1024 : 0; }, ls:(k) => ls.has(k), mdl:o.mdl,
      /* positions: those of the list; no telemetry, no trim held, mode of flight 0 */
      sw:(tok) => { const m = /^L(\d+)$/.exec(tok); if (m) return ls.has(+m[1]); const c = names[tok.slice(0, -1).toLowerCase()], z = c && c.pos.find(p => p[0] === tok); return z ? z[1] === v[c.n] : tok === 'ON' || tok === 'FM0'; },
      fx:(x) => { if (rec) out.push(key(x)); }, file:o.file, lang:o.lang, version:o.version, board:o.board, mode:o.mode || 0, name:o.model || '', swNames:o.swNames || [], fm:() => [0, ''], gv:() => 0, timer:() => ({mode:0, start:0, value:0, countdownBeep:0, minuteBeep:false, persistent:0, name:''})};
    const S = state(DATA, H); rec = true; const s = S.add(code, name); const start = out.splice(0); const src = (x) => { const q = String(x || ''), no = q[0] === '!', b = no ? q.slice(1) : q, m = /^ls\((\d+)\)$/.exec(b), c = ctls.find(z => z.id === b); let r = 0; if (m){ reads.add('L' + +m[1]); r = ls.has(+m[1]) ? 1024 : -1024; } else if (c){ reads.add(c.n); r = v[c.n]; } else if (b === 'MAX') r = 1024; else if (b === 'Thr') r = -1024; else if (b) other.add(b); return no ? -r : r; };
    const go = (k) => { for (let i = 0; i < k && !s.stop; i++){ t += 5; s.run('run', o.mix ? s.ins.map((z, j) => { const q = o.mix[j] || {}; return z.src ? src(q.src) : (+q.v || 0) + z.def; }) : [], o.mix ? s.outs.length : 0); } };
    go(30); start.push(...out.splice(0)); put(to); go(n); runs++; for (const x of S.reads) reads.add(x); for (const x of S.other) other.add(x); for (const x of S.wants) wants.add(x); if (s.err) err = s.err; if (S.used.mdl) mdl = true; return {out, start, outs:s.outs}; };
  const r0 = run({}, {}, 300), done = () => ({err, reads:[...reads], other:[...other].filter(x => !/^\//.test(x)), files:[...other].filter(x => /^\//.test(x)), wants:[...wants], ev, idle:[...new Set(r0.out)], start:[...new Set(r0.start)], outs:r0.outs, part, runs, mdl}), ev = []; let part = false; if (err) return done(); yield 0;
  const base = new Map(), minus = (a, b) => { const n = b.slice(); return [...new Set(a.filter(x => { const k = n.indexOf(x); if (k >= 0){ n.splice(k, 1); return false; } return true; }))]; }, near = (c, p) => p > 0 ? p - 1 : 1, J = (m) => JSON.stringify(m);
  const test = (from, to, n) => { const k = J(from) + n; if (!base.has(k)) base.set(k, run(from, {}, n).out); return minus(run(from, to, n).out, base.get(k)); };
  const known = () => { for (const x of reads){ const m = /^L(\d+)$/.exec(x); if (m && !items.has(x)) items.set(x, LSI(+m[1])); } return [...reads].filter(x => items.has(x) && items.get(x).pos.length > 1).map(x => items.get(x)); };
  /* one control at a time, then two: what the second adds, what it silences. Again as long as the script reads something new */
  const one = new Map(), two = new Map(), lost = new Map(), seen = new Set(), E = (c, p) => ev.find(e => e.c === c.n && e.p === p), late = () => runs > 6000 || (o.now && o.now() - T0 > (o.budget || 30000));
  for (let more = true, k = 0; more && k < 4; k++){ more = false;
    for (const c of known()) if (!one.has(c.n)){ more = true; one.set(c.n, c.pos.map(() => [])); for (let p = 0; p < c.pos.length; p++){ const g = one.get(c.n)[p] = test({[c.n]:near(c, p)}, {[c.n]:p}, 200); if (g.length) ev.push({c:c.n, p, when:[c.pos[p][0]], say:g, cut:[], only:[]}); yield runs; if (err) return done(); } }
    for (const c of known()) for (const d of known()) if (c !== d && one.has(c.n) && one.has(d.n) && !seen.has(c.n + '|' + d.n)){ seen.add(c.n + '|' + d.n); more = true; for (let p = 0; p < c.pos.length; p++) for (let q = 1; q < d.pos.length; q++){
      if (late()){ part = true; continue; } const was = one.get(c.n)[p], g = test({[c.n]:near(c, p), [d.n]:q}, {[c.n]:p}, 60); yield runs; if (err) return done();
      const add = g.filter(x => !was.includes(x)); if (add.length){ const w = [c.pos[p][0], d.pos[q][0]], k2 = w.slice().sort().join(), e = two.get(k2); if (e) e.say = [...new Set(e.say.concat(add))]; else two.set(k2, {when:w, say:add, cut:[], only:[], m:[c, p, d, q]}); }
      for (const x of was) if (!g.includes(x)){ const k3 = c.n + '|' + p + '|' + d.n + '|' + x; (lost.get(k3) || lost.set(k3, []).get(k3)).push(q); } } } }
  /* what silences a thing said by two controls together */
  for (const e of two.values()){ const [c, p, d, q] = e.m; delete e.m; for (const z of known()) if (z !== c && z !== d){ const out = []; for (let r = 1; r < z.pos.length; r++){ if (late()){ part = true; continue; } const g = test({[c.n]:near(c, p), [d.n]:q, [z.n]:r}, {[c.n]:p}, 60); yield runs; if (!e.say.some(x => g.includes(x))) out.push(r); } if (out.length === z.pos.length - 1 && z.pos.length > 2) e.only.push(z.pos[0][0]); else out.forEach(r => e.cut.push(z.pos[r][0])); } }
  /* silenced everywhere else: heard only at rest; silenced at some positions: except there. A thing silenced alone keeps the others */
  for (const [k, l] of lost){ const [cn, p, dn, x] = [k.split('|')[0], +k.split('|')[1], k.split('|')[2], k.split('|').slice(3).join('|')], c = items.get(cn), d = items.get(dn), e0 = E(c, p); let e = ev.find(z => z.c === cn && z.p === p && z.x === x); if (!e){ if (e0.say.length === 1 && !e0.x){ e = e0; e.x = x; } else { e = {c:cn, p, x, when:e0.when.slice(), say:[x], cut:[], only:[]}; e0.say = e0.say.filter(z => z !== x); ev.push(e); } } if (l.length === d.pos.length - 1 && d.pos.length > 2) e.only.push(d.pos[0][0]); else l.forEach(q => e.cut.push(d.pos[q][0])); }
  for (let i = ev.length - 1; i >= 0; i--) if (!ev[i].say.length) ev.splice(i, 1); ev.push(...two.values()); ev.forEach(e => { delete e.c; delete e.p; delete e.x; }); return done();
}
/* the controls of a radio, as scan() takes them. ctls: those of WIRES.controls() */
function controls(ctls, board){
  const out = []; for (const c of ctls){ if (c.unit || c.trim !== undefined) continue; if (c.t === 'p') out.push({n:potName(c.id, board), id:c.id, pos:[-1024, 0, 1024].map((v, i) => [c.id + ':' + i, v])}); else if (c.t === '6' && c.pos && c.pos.length) out.push({n:potName(c.id, board), id:c.id, pos:c.pos.map((p, i) => [p.tok, -1024 + Math.round(2048 * i / 5)])}); else if (c.t === '2' || c.t === '3' || c.t === 'm') out.push({n:c.id.toLowerCase(), id:c.id, pos:c.t === '3' ? [[c.id + '0', -1024], [c.id + '1', 0], [c.id + '2', 1024]] : [[c.id + '0', -1024], [c.id + '2', 1024]]}); } return out;
}
return {potName, mdlOf, state, scripts, mixScripts, host, live, scan, controls, key};
})();
if (typeof module !== 'undefined') module.exports = LUAFN;
