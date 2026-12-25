/* The LEDs around the sticks (no screen here, checked by test/led.js against the firmware).
   The Lua scripts of the special functions "RGB leds" (/SCRIPTS/RGBLED/*.lua) run here as in EdgeTX 2.12: all of them in
   one Lua state, loaded in the order of the functions (those of the model, then those of the radio), then every 50 ms
   "run" of the functions whose switch is on, "background" of the others. The last one that writes a LED wins; a LED keeps
   its colour until a script changes it. */
const LEDS = (() => {
'use strict';
/* for each board of EdgeTX: LEDs around a stick, then for each stick its first LED, the way round (1: counterclockwise) and
   the angle of the first LED (0: right, 90: up), as in the hardware definitions of EdgeTX. one: a single colour for all */
const LAYOUT = {
  tx15:{n:10, l:[10, -1, 10], r:[0, -1, 190]}, gx15:{n:10, l:[10, 1, 350], r:[0, -1, 190]}, tx16smk3:{n:10, l:[10, 1, 350], r:[0, -1, 190]},
  gx10:{n:10, l:[0, 1, 100], r:[10, -1, 80]}, st16:{n:6, l:[0, -1, 330], r:[6, -1, 30]},
  t15pro:{one:true}, t22:{one:true}, t18h7:{one:true}};
const CFS = {st16:12}, MAX_SCRIPTS = 9, STICK = {rud:0, ele:1, thr:2, ail:3};
const count = (b) => { const l = LAYOUT[b]; return !l ? 0 : l.one ? 1 : l.n * 2; };

/* the functions that run a script, in the order of the radio: {name, led, repeat, on:() => bool} */
function functions(sim){
  const out = [], add = (list, k) => list.forEach((f, i) => {
    if (f.func !== 'RGB_LED' && f.func !== 'PLAY_SCRIPT') return; const name = String((f.p || [])[0] || '').trim(); if (!name) return;
    out.push({name, led:f.func === 'RGB_LED', once:(f.p[2] || 'On') !== 'On', off:!f.sw || f.p[1] === '0', k, i}); });
  if (!sim) return out; const e = sim.sfEnabled(); if (e.model) add(sim.model.sfs, 'model'); if (e.radio) add(sim.model.gfs, 'radio');
  return out.slice(0, MAX_SCRIPTS).filter(f => f.led);
}

/* DATA: LEDDATA (engine and scripts of EdgeTX) */
function create(DATA){
  let F = null, L = null, list = [], board = '', led = [], buf = [], sim = null, now = 0, left = 0, missing = [], errors = [], rev = 0, ver = [2, 12, 5];
  const off = (n) => Array.from({length:n}, () => [0, 0, 0]);
  /* what getValue(name) gives, from the radio under test */
  function value(name){
    const s = sim && sim.state(), n = String(name).toLowerCase(); let m; if (!s) return 0;
    if (n in STICK) return s.ana[sim.stickIndex(['Rud', 'Ele', 'Thr', 'Ail'][STICK[n]])];
    if ((m = /^ch(\d+)$/.exec(n)) && s.out[+m[1] - 1] !== undefined) return s.out[+m[1] - 1];
    if ((m = /^ls(\d+)$/.exec(n)) && s.ls[+m[1] - 1] !== undefined) return s.ls[+m[1] - 1] ? 1024 : -1024;
    if ((m = /^gvar(\d+)$/.exec(n)) && s.gv[+m[1] - 1] !== undefined) return s.gv[+m[1] - 1];
    const M = sim.model, p = M.pots.findIndex(x => (x === 'P1' ? 's1' : x === 'P2' ? 's2' : x.toLowerCase()) === n || x.toLowerCase() === n); if (p >= 0) return s.ana[4 + p];
    const i = M.swNames.indexOf(n.toUpperCase()); if (i >= 0 && M.swType[i] !== 'NONE') return M.isFs[i] ? (s.cfs[i] ? 1024 : -1024) : [-1024, 0, 1024][s.hw[i]];
    return 0;
  }
  function open(){
    F = F || DATA.lua(); const {lua, lauxlib:lx, lualib:ll, to_luastring:s8, to_jsstring:js} = F; L = lx.luaL_newstate();
    for (const [n, f] of [['_G', ll.luaopen_base], ['math', ll.luaopen_math], ['string', ll.luaopen_string], ['table', ll.luaopen_table], ['utf8', ll.luaopen_utf8]]){ lx.luaL_requiref(L, s8(n), f, 1); lua.lua_pop(L, 1); }
    for (const n of ['dofile', 'loadfile', 'load', 'print', 'collectgarbage']){ lua.lua_pushnil(L); lua.lua_setglobal(L, s8(n)); }
    const fn = (n, f) => { lua.lua_pushjsfunction(L, f); lua.lua_setglobal(L, s8(n)); }, num = (n, v) => { lua.lua_pushinteger(L, v); lua.lua_setglobal(L, s8(n)); }, bool = (v) => { lua.lua_pushboolean(L, v); return 1; }, int = (v) => { lua.lua_pushinteger(L, v); return 1; };
    const u8 = (i) => Math.floor(lx.luaL_checknumber(L, i)) & 255, nb = count(board), nc = CFS[board] || 6;
    num('LED_STRIP_LENGTH', nb + nc); if (ver[0] >= 3){ num('BLING_LED_STRIP_LENGTH', nb); num('CFS_LED_STRIP_LENGTH', nc); }   /* 2.12 gives the first one only: a moving dot also goes through the LEDs of the buttons */
    fn('getTime', () => int(now));
    fn('setRGBLedColor', () => { const i = u8(1); if (i >= nb + nc) return bool(false); const c = [u8(2), u8(3), u8(4)]; if (i < nb) buf[i] = c; return bool(true); });
    fn('applyRGBLedColors', () => { for (let i = 0; i < nb; i++) led[i] = buf[i]; return 0; });   /* a colour is a new array each time it is written */
    fn('setCFSLedColor', () => bool(true));                      /* the buttons keep the colours of EdgeTX Switcher */
    fn('getStickMode', () => int((sim ? Math.min(sim.model.stickMode, 3) : 1) + 1));
    fn('getValue', () => int(lua.lua_type(L, 1) === lua.LUA_TSTRING ? value(js(lua.lua_tostring(L, 1))) : 0));
    fn('getVersion', () => { for (const v of [ver.join('.'), board]) lua.lua_pushstring(L, s8(v)); for (const v of ver) lua.lua_pushinteger(L, v); lua.lua_pushstring(L, s8('EdgeTX')); return 6; });
    fn('getFlightMode', () => { lua.lua_pushinteger(L, sim ? sim.state().fm : 0); lua.lua_pushstring(L, s8('')); return 2; });
    fn('getLogicalSwitchValue', () => bool(!!(sim && sim.state().ls[lx.luaL_checkinteger(L, 1)])));
    /* a script that never ends is stopped here (the firmware goes on with it at each cycle, and the scripts after it wait) */
    lua.lua_sethook(L, () => { if (--left < 0) lx.luaL_error(L, s8('CPU limit')); }, lua.LUA_MASKCOUNT, 1000);
    left = 20; lx.luaL_dostring(L, s8('math.pow = math.pow or function(a, b) return a ^ b end math.atan2 = math.atan2 or math.atan unpack = unpack or table.unpack'));
  }
  const err = (f) => { const {lua, to_luastring:s8, to_jsstring:js} = F, m = js(lua.lua_tostring(L, -1) || s8('?')); lua.lua_settop(L, 0); f.dead = true; if (!errors.some(e => e.name === f.name)) errors.push({name:f.name, msg:m}); };
  function call(f, what){
    const {lua, to_luastring:s8} = F; if (f.dead || !L) return; left = 60; lua.lua_settop(L, 0);
    lua.lua_rawgeti(L, lua.LUA_REGISTRYINDEX, f.ref); lua.lua_getfield(L, -1, s8(what));
    if (lua.lua_isfunction(L, -1)){ if (lua.lua_pcall(L, 0, 0, 0)) err(f); } lua.lua_settop(L, 0);
  }
  /* s: the simulator (modelsim.js), b: the board, version: that of EdgeTX in the files ("2.12.5"), text(name): the script, null when the SD card does not have it.
     keep: the same radio goes on (a setting was changed): the LEDs keep their colour while the scripts start again */
  function load(s, b, text, keep, version){
    sim = s; ver = (/^(\d+)\.(\d+)\.(\d+)/.exec(version || '') || [0, 2, 12, 5]).slice(1, 4).map(Number); if (!keep || b !== board || !led.length){ led = off(count(b)); buf = off(count(b)); rev++; } board = b; L = null; missing = []; errors = [];
    list = count(b) ? functions(sim) : []; if (!list.length) return;
    open(); const {lua, lauxlib:lx, to_luastring:s8} = F;
    for (const f of list){
      f.last = 0; const tx = text(f.name); if (tx === null || tx === undefined){ f.dead = true; if (!missing.includes(f.name)) missing.push(f.name); continue; }
      left = 60; if (lx.luaL_loadbuffer(L, s8(String(tx)), null, s8('@' + f.name + '.lua')) || lua.lua_pcall(L, 0, 1, 0)){ err(f); continue; }
      if (!lua.lua_istable(L, -1)){ lua.lua_settop(L, 0); f.dead = true; errors.push({name:f.name, msg:'return { run = … } ?'}); continue; }
      f.ref = lx.luaL_ref(L, lua.LUA_REGISTRYINDEX); call(f, 'init');
    }
    rev++;
  }
  /* one cycle of the scripts (every 50 ms); t: the clock of the radio, in 10 ms. true: the light is not the same after it
     (two scripts that write the same LEDs one after the other are not a change) */
  function cycle(t){
    if (!L || !sim) return false; now = t; const was = led.slice(), on = {model:sim.sfOn(), radio:sim.gfOn()};
    for (const f of list){
      if (f.off){ f.last = 0; continue; } const act = on[f.k][f.i]; if (!act) f.last = 0;
      if (act && (!f.last || !f.once)){ f.last = Math.max(1, t); call(f, 'run'); } else call(f, 'background');
    }
    const ch = led.some((c, i) => c !== was[i] && (c[0] !== was[i][0] || c[1] !== was[i][1] || c[2] !== was[i][2])); if (ch) rev++; return ch;
  }
  /* the same radio computed again after a change that does not touch these functions: the scripts go on */
  return {load, cycle, value, follow(s){ sim = s; }, drop(){ L = null; sim = null; list = []; led = []; buf = []; missing = []; errors = []; rev++; },
    get led(){ return led; }, get buf(){ return buf; }, get rev(){ return rev; }, get missing(){ return missing; }, get errors(){ return errors; }, get list(){ return list; }, get active(){ return !!L && list.some(f => !f.dead); }};
}
return {create, functions, count, LAYOUT};
})();
if (typeof module !== 'undefined') module.exports = LEDS;
