/* The mixer of the editor (src/modelsim.js) against the firmware itself:
   - 96 scenarios recorded from EdgeTX 2.12.5 (TX15) compiled from its sources (tools/oracle/record.js), on the
     user's TinyWhoop and three test models that use every function the engine computes, with three radios
     (stick modes 1, 2 and 4, global functions): 6720 states, each one 32 outputs + 64 logical switches + flight mode
     + 15 global variables, must be identical;
   - a few readable checks of the user's model (arming chain, sticks, switches). */
const fs = require('fs'), zlib = require('zlib');
const {FIXT} = require('./paths.js');
const MS = require('../src/modelsim.js');
let bad = 0; const ok = (c, w) => { if (!c){ bad++; console.log('FAIL -', w); } else console.log('ok -', w); };
const rd = (f) => fs.readFileSync(FIXT + f, 'latin1');

function replay(file){
  const ref = JSON.parse(zlib.gunzipSync(fs.readFileSync(FIXT + file)));
  const per = {};
  let states = 0, diff = 0;
  for (const run of ref.runs){
    const mt = (run.variant || []).reduce((x, [re, to]) => x.replace(new RegExp(re, 'm'), to), rd(run.model)), rt = rd(run.radio);
    let s = null; const got = [];
    for (const l of run.lines){
      const p = l.split(' ');
      if (p[0] === 'reset') s = MS.create(mt, rt, run.variant ? {keyFilter:1} : null);
      else if (p[0] === 'ana') s.setAnalog(+p[1], +p[2]);
      else if (p[0] === 'sw') s.setSwitch(+p[1], +p[2] + 1);
      else if (p[0] === 'fs') s.setFs(+p[1], +p[2]);
      else if (p[0] === 'trim') s.setTrim(+p[1], +p[2], +p[3]);
      else if (p[0] === 'sticky') s.setStickySwitch(+p[1], +p[2] === 1);
      else if (p[0] === 'gvset') s.setGlobalVariable(+p[1], +p[2], +p[3]);
      else if (p[0] === 'trimkey') s.setTrimKey(+p[1], +p[2] === 1, +p[3] === 1);
      else if (p[0] === 'step' || p[0] === 'stept') s.step(+p[1]);
      else if (p[0] === 'dumpt'){ let x = 'T'; for (let f = 0; f < 9; f++) for (let i = 0; i < 4; i++) x += ' ' + s.trimValue(f, i); got.push(x); }
      else if (p[0] === 'dump'){ const st = s.state(); got.push('D fm=' + st.fm + ' ch=' + st.out.join(',') + ' ls=' + st.ls.map(x => x ? 1 : 0).join('') + ' gv=' + st.gv.join(',')); }
    }
    const key = run.model + ' + ' + run.radio; per[key] = per[key] || [0, 0];
    for (let i = 0; i < run.dumps.length; i++){
      states++; per[key][0]++;
      if (run.dumps[i] !== got[i]){ diff++; per[key][1]++; if (diff <= 3) console.log('  firmware ' + run.dumps[i] + '\n  engine   ' + got[i]); }
    }
  }
  return {per, states, diff};
}
let {per, states, diff} = replay('sim_reference.json.gz');
for (const [k, v] of Object.entries(per)) ok(v[1] === 0, k + ': ' + v[0] + ' states identical to the firmware' + (v[1] ? ' (' + v[1] + ' different)' : ''));
ok(states === 6720 && diff === 0, 'all ' + states + ' firmware states reproduced exactly');
/* Lua (EdgeTX Switcher): setStickySwitch and model.setGlobalVariable, through the same buffer as the firmware */
({per, states, diff} = replay('lua_reference.json.gz'));
for (const [k, v] of Object.entries(per)) ok(v[1] === 0, 'Lua, ' + k + ': ' + v[0] + ' states identical to the firmware' + (v[1] ? ' (' + v[1] + ' different)' : ''));
ok(states === 3360 && diff === 0, 'Lua: all ' + states + ' firmware states reproduced exactly (setStickySwitch, setGlobalVariable)');

/* the trim buttons, held and released: the value of every trim in every flight mode, and what follows */
({per, states, diff} = replay('trims_reference.json.gz'));
for (const [k, v] of Object.entries(per)) ok(v[1] === 0, 'trims, ' + k + ': ' + v[0] + ' states identical to the firmware' + (v[1] ? ' (' + v[1] + ' different)' : ''));
ok(states >= 6000 && diff === 0, 'trims: all ' + states + ' firmware states reproduced exactly (each trim step, extended trims, throttle trim, trim on a global variable, trim buttons as switches)');

/* the user's TinyWhoop, step by step */
const s = MS.create(rd('tinywhoop_20261213.yml'), rd('radio_20261213.yml'));
const M = s.model, sw = (n) => M.swNames.indexOf(n);
const st = () => s.state();
s.step(5);
ok(st().out[4] === 0 && !st().ls[8], 'start: CH5 ARM at 0, L9 off');
s.setStick('Thr', -1000); s.setSwitch(sw('SE'), 2); s.setSwitch(sw('SF'), 2); s.step(20);
ok(st().ls[15] && st().ls[7] && st().ls[8] && st().out[4] === 1024, 'gas low (L16) + SE down + SF pressed: L8, then L9 Sticky, CH5 ARM = 100 %');
s.setSwitch(sw('SF'), 0); s.setStick('Thr', 0); s.step(20);
ok(st().ls[8] && st().out[4] === 1024, 'SF released, gas up: still armed (Sticky)');
s.setSwitch(sw('SE'), 0); s.step(20);
ok(!st().ls[8] && st().out[4] === 0, 'SE up: disarmed');
s.setStick('Ail', 512); s.step(2);
ok(st().out[0] === 512, 'Ail at 50 %: CH1 at 512 (AETR)');
ok(MS.timerValue2lsw(MS.lswTimerValue(-120)) === -120 && MS.lswTimerValue(timerValue(25)) === 25, 'logical switch times: firmware encoding both ways');
function timerValue(t){ return MS.timerValue2lsw(t); }

/* extended trims: from EdgeTX 2.12.6 on, the button held stops at the normal limit, then goes on once pressed again; before, it ran on */
{ const run = (ver) => { const q = MS.create('semver: ' + ver + '\nheader: \n   name: "T"\nextendedTrims: 1\ntrimInc: 1\n', null), hold = (up, n) => { q.setTrimKey(1, up, true); q.step(n); q.setTrimKey(1, up, false); q.step(20); return q.trimValue(0, 1); }; return [hold(true, 3000), hold(true, 3000), hold(false, 3000), hold(false, 3000), hold(false, 3000)].join(); };
  ok(run('2.12.6') === '128,512,-128,-512,-512', 'extended trims, EdgeTX 2.12.6: ' + run('2.12.6')); ok(run('2.12.5').split(',')[0] === '512' && run('2.11.9').split(',')[0] === '512' && run('3.0.0') === run('2.12.6'), 'and before: ' + run('2.12.5')); }

/* the special functions as the radio reads them, with the files of the first versions; the buttons of EdgeTX 2.10 and 2.11; positions that are not switches */
{ const Y = require('../src/etxyaml.js'), cd = (f, d) => { const z = Y.cfDef(f, d); return [z.p.join('+'), z.active ? 1 : 0, z.repeat].join(); };
  ok([['PLAY_TRACK', 'armed,1,1x', 'armed,1,1x'], ['PLAY_TRACK', 'armed,0,5', 'armed,0,5'], ['PLAY_TRACK', 'armed,1x', 'armed,1,1x'], ['PLAY_TRACK', 'armed', 'armed,1,'], ['PLAY_SOUND', 'Bp1,4', 'Bp1,1,4'], ['PLAY_SCRIPT', 'x,0,On', 'x,0,On'], ['SET_TIMER', 'Tmr1,30,0', 'Tmr1+30,0,'], ['ADJUST_GVAR', '2,Cst,-33,1', '2+Cst+-33,1,'], ['VARIO', '0', ',0,'], ['LOGS', '10,1', '10,1,']].every(([f, d, w]) => cd(f, d) === w), 'special functions: parameters, in use, repetition');
  const old = Y.oldButtons({functionSwitchConfig:String(2 | 1 << 2 | 2 << 4 | 2 << 6), functionSwitchStartConfig:String(1 | 0 << 2 | 2 << 4), functionSwitchGroup:String(1 | 1 << 2 | 1 << 13), functionSwitchLogicalState:'5'});
  ok(old.SW1.type === '2POS' && old.SW2.type === 'TOGGLE' && old.SW5.type === 'NONE' && old.SW1.start === 'START_OFF' && old.SW2.start === 'START_ON' && old.SW3.start === 'START_PREVIOUS' && old.SW1.group === '1' && old.SW3.group === '0' && old.SW1.state === '1' && old.SW2.state === '0' && old.SW3.state === '1', 'buttons of EdgeTX 2.10 and 2.11: ' + JSON.stringify(old));
  const cut = rd('tinywhoop_20261213.yml').replace(/\r\n/g, '\n').replace(/^customSwitches:[^\n]*\n(?:[ \t]+[^\n]*\n)*/m, '').replace(/^cfsGroupOn:[^\n]*\n(?:[ \t]+[^\n]*\n)*/m, '') + 'functionSwitchConfig: 2730\nfunctionSwitchStartConfig: 1365\nfunctionSwitchGroup: ' + (1 | 1 << 2 | 1 << 4 | 1 << 13) + '\nfunctionSwitchLogicalState: 0\n', q = MS.create(cut, rd('radio_20261213.yml')), at = (n) => q.model.swNames.indexOf('SW' + n), on = () => [1, 2, 3, 4, 5, 6].map(n => q.state().cfs[at(n)] ? 1 : 0).join('');
  ok(q.model.isFs[at(1)] && q.model.groupOn[1] && !q.model.groupOn[2], 'they are buttons in the simulation'); q.pressFs(at(2), true); q.pressFs(at(5), true); const a1 = on(); q.pressFs(at(3), true); q.pressFs(at(3), false); q.pressFs(at(5), false); ok(a1 === '010010' && on() === '001000', 'a group always on, a button on its own: ' + a1 + ' ' + on());
  ok(q.source('GR1') === 1024 && (q.pressFs(at(1), true), q.source('GR1')) === -1024, 'the group as a source');
  q.setTrimKey(2, true, true); ok(q.on('TR3+') && q.on('TrimThrUp') && !q.on('TR3-') && !q.on('!TR3+'), 'a trim pressed, by its two names'); q.setTrimKey(2, true, false);
  ok(q.on('T1') && !q.on('TELEMETRY_STREAMING') && q.on('FM0') && q.on('ON') && !q.on('!ON'), 'a sensor never received counts as on'); q.setTele(true); q.step(10); q.setTele(false); q.step(1000); const s1 = q.on('T1'); q.step(1100); ok(s1 && !q.on('T1'), 'and goes off 20 s after the link is lost');
  q.step(300); const still = q.on('RADIO_ACTIVITY'); q.setSwitch(at(1) >= 0 ? 0 : 0, 2); q.step(2); ok(!still && q.on('RADIO_ACTIVITY'), 'radio activity: on as soon as something moves'); }

console.log(bad ? bad + ' FAIL' : 'all simulation tests OK');
process.exit(bad ? 1 : 0);
