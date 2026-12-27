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
const CFS = {st16:12}, LF = typeof LUAFN !== 'undefined' ? LUAFN : require('./luafn.js');
const count = (b) => { const l = LAYOUT[b]; return !l ? 0 : l.one ? 1 : l.n * 2; };

/* the functions that light the LEDs, in the order of the radio: {name, once, off, k, i} */
function functions(sim, mixes){ return LF.scripts(sim, mixes, true).filter(f => f.led && !f.over).map(f => ({name:f.name, led:true, once:f.once, off:f.off, k:f.kind === 'gf' ? 'radio' : 'model', i:f.i})); }

/* DATA: LEDDATA (engine and scripts of EdgeTX) */
/* say(x): a sound a script asks for */
function create(DATA, say){
  let S = null, list = [], board = '', led = [], buf = [], sim = null, now = 0, missing = [], errors = [], rev = 0, ver = '2.12.5';
  const off = (n) => Array.from({length:n}, () => [0, 0, 0]);
  /* one Lua state for all of them, with everything the radio gives to a script (luafn.js) */
  function open(o){
    const nb = count(board), nc = CFS[board] || 6; S = LF.state(DATA, LF.host(sim, Object.assign({}, o, {time:() => now, version:ver, board, leds:nb + nc, bling:nb, fx:say || (() => {}), led:{
      set(i, r, g, b){ if (i < nb) buf[i] = [r, g, b]; return true; },   /* the buttons keep the colours of EdgeTX Switcher */
      apply(){ for (let i = 0; i < nb; i++) led[i] = buf[i]; }}})));   /* a colour is a new array each time it is written */
  }
  const err = (f, m) => { f.dead = true; if (!errors.some(e => e.name === f.name)) errors.push({name:f.name, msg:m}); };
  function call(f, what){ if (f.dead || !S) return; f.s.run(what); if (f.s.err) err(f, f.s.err); }
  /* s: the simulator (modelsim.js), b: the board, version: that of EdgeTX in the files ("2.12.5"), text(name): the script, null when the SD card does not have it.
     keep: the same radio goes on (a setting was changed): the LEDs keep their colour while the scripts start again. o: what luafn.js needs besides (lang, file, trims…) */
  function load(s, b, text, keep, version, o){
    sim = s; ver = /^\d+\.\d+\.\d+/.test(version || '') ? version : '2.12.5'; if (!keep || b !== board || !led.length){ led = off(count(b)); buf = off(count(b)); rev++; } board = b; S = null; missing = []; errors = [];
    list = count(b) ? functions(sim, (o || {}).mixes) : []; if (!list.length) return;
    open(o);
    for (const f of list){
      f.last = 0; const tx = text(f.name); if (tx === null || tx === undefined){ f.dead = true; if (!missing.includes(f.name)) missing.push(f.name); continue; }
      f.s = S.add(tx, f.name); if (f.s.err) err(f, f.s.err);
    }
    rev++;
  }
  /* one cycle of the scripts (every 50 ms); t: the clock of the radio, in 10 ms. true: the light is not the same after it
     (two scripts that write the same LEDs one after the other are not a change) */
  function cycle(t){
    if (!S || !sim) return false; now = t; const was = led.slice(), on = {model:sim.sfOn(), radio:sim.gfOn()};
    for (const f of list){
      if (f.off){ f.last = 0; continue; } const act = on[f.k][f.i]; if (!act) f.last = 0;
      if (act && (!f.last || !f.once)){ f.last = Math.max(1, t); call(f, 'run'); } else call(f, 'background');
    }
    const ch = led.some((c, i) => c !== was[i] && (c[0] !== was[i][0] || c[1] !== was[i][1] || c[2] !== was[i][2])); if (ch) rev++; return ch;
  }
  /* the same radio computed again after a change that does not touch these functions: the scripts go on */
  return {load, cycle, follow(s){ sim = s; if (S) S.follow(s); }, drop(){ S = null; sim = null; list = []; led = []; buf = []; missing = []; errors = []; rev++; },
    get led(){ return led; }, get buf(){ return buf; }, get rev(){ return rev; }, get missing(){ return missing; }, get errors(){ return errors; }, get list(){ return list; }, get active(){ return !!S && list.some(f => !f.dead); }};
}
return {create, functions, count, LAYOUT};
})();
if (typeof module !== 'undefined') module.exports = LEDS;
