/* Test models for the comparison with the firmware: together they use every function the engine computes.
   Written in the radio's own layout (checked against the EdgeTX 2.12 TX15 format), into test/fixtures/sim_*.yml.
   node tools/oracle/models.js */
'use strict';
const fs = require('fs'), path = require('path');
const Y = require('../../src/etxyaml.js');
const OUT = path.join(__dirname, '..', '..', 'test', 'fixtures');
const q = (s) => '"' + s + '"';
/* object -> firmware YAML: {__list:[...]} = "-" list, numeric keys = indexed elements */
function yaml(o){
  const out = [];
  const walk = (obj, ind) => {
    for (const [k, v] of Object.entries(obj)){
      if (v && typeof v === 'object' && Array.isArray(v)){
        out.push(' '.repeat(ind) + k + ': ');
        for (const e of v){ out.push(' '.repeat(ind + 1) + '-'); walk(e, ind + 3); }
      } else if (v && typeof v === 'object'){
        out.push(' '.repeat(ind) + k + ': ');
        for (const [ek, ev] of Object.entries(v)){
          if (/^\d+$/.test(ek) && ev && typeof ev === 'object'){ out.push(' '.repeat(ind + 3) + ek + ':'); walk(ev, ind + 6); }
          else walk({[ek]:ev}, ind + 3);
        }
      } else out.push(' '.repeat(ind) + k + ': ' + v);
    }
  };
  walk(o, 0);
  return out.join('\r\n') + '\r\n';
}
const mix = (o) => Object.assign({destCh:0, srcRaw:q('MAX'), carryTrim:1, mixWarn:0, mltpx:'ADD', delayPrec:0, speedPrec:0, flightModes:'000000000', weight:100, offset:0, swtch:q('NONE'), delayUp:0, delayDown:0, speedUp:0, speedDown:0, name:q('')}, o);
const expo = (o) => Object.assign({mode:3, scale:0, trimSource:0, srcRaw:q('Rud'), weight:100, offset:0, swtch:q('NONE'), curve:{type:1, value:0}, chn:0, flightModes:'000000000', name:q('')}, o);
const ls = (func, def, o) => Object.assign({func, def:q(def), andsw:q('NONE'), lsPersist:0, lsState:0, delay:0, duration:0}, o || {});
const head = (name) => ({semver:'2.12.5', header:{name:q(name), bitmap:q(''), labels:q('')}, noGlobalFunctions:0, thrTrim:0, trimInc:0, displayTrims:0, ignoreSensorIds:0, showInstanceIds:0,
  disableThrottleWarning:0, enableCustomThrottleWarning:0, customThrottleWarningPosition:0, beepANACenter:0, extendedLimits:1, extendedTrims:0, throttleReversed:0, checklistInteractive:0});

/* ---------- A: logical switches, flight modes, global variables, special functions ---------- */
const A = Object.assign(head('SimLogic'), {
  flightModeData:{
    0:{trim:{0:{value:0, mode:0}, 1:{value:0, mode:0}, 2:{value:0, mode:0}, 3:{value:0, mode:0}}, name:q('base'), swtch:q('NONE'), fadeIn:0, fadeOut:0, gvars:{0:{val:40}, 1:{val:-25}, 2:{val:7}, 3:{val:0}, 4:{val:100}}},
    1:{trim:{0:{value:0, mode:0}, 1:{value:0, mode:3}, 2:{value:0, mode:31}, 3:{value:0, mode:2}}, name:q('fm1'), swtch:q('SA2'), fadeIn:5, fadeOut:10, gvars:{0:{val:-60}, 1:{val:1026}, 2:{val:300}}},
    2:{trim:{0:{value:0, mode:4}, 1:{value:0, mode:0}, 2:{value:0, mode:18}, 3:{value:0, mode:5}}, name:q('fm2'), swtch:q('L30'), fadeIn:0, fadeOut:0, gvars:{0:{val:1027}, 1:{val:-1000}}},
    3:{trim:{0:{value:0, mode:6}, 1:{value:0, mode:6}, 2:{value:0, mode:6}, 3:{value:0, mode:6}}, name:q('fm3'), swtch:q('!SB0'), fadeIn:20, fadeOut:3, gvars:{0:{val:1025}, 2:{val:-7}}}},
  mixData:[
    mix({destCh:0, srcRaw:q('Thr'), weight:'gv(0)', offset:'gv(1)'}),
    mix({destCh:1, srcRaw:q('ls(1)'), weight:50}), mix({destCh:1, srcRaw:q('ls(2)'), weight:25}), mix({destCh:1, srcRaw:q('ls(3)'), weight:12}),
    mix({destCh:2, srcRaw:q('ls(4)'), weight:50}), mix({destCh:2, srcRaw:q('ls(5)'), weight:25}), mix({destCh:2, srcRaw:q('ls(6)'), weight:12}),
    mix({destCh:3, srcRaw:q('ls(7)'), weight:50}), mix({destCh:3, srcRaw:q('ls(8)'), weight:25}), mix({destCh:3, srcRaw:q('ls(9)'), weight:12}),
    mix({destCh:4, srcRaw:q('ls(10)'), weight:50}), mix({destCh:4, srcRaw:q('ls(11)'), weight:25}), mix({destCh:4, srcRaw:q('ls(12)'), weight:12}),
    mix({destCh:5, srcRaw:q('gv(2)'), weight:100}), mix({destCh:6, srcRaw:q('gv(3)'), weight:100}), mix({destCh:7, srcRaw:q('gv(4)'), weight:'-GV3'}),
    mix({destCh:8, srcRaw:q('Ail'), weight:100, swtch:q('FM1')}), mix({destCh:8, srcRaw:q('Ele'), weight:100, mltpx:'REPL', swtch:q('FM2')}), mix({destCh:8, srcRaw:q('MAX'), weight:-30, flightModes:'000100000'}),
    mix({destCh:9, srcRaw:q('T1'), weight:100}), mix({destCh:9, srcRaw:q('T2'), weight:100}), mix({destCh:10, srcRaw:q('T3'), weight:100}), mix({destCh:10, srcRaw:q('T4'), weight:100}),
    mix({destCh:11, srcRaw:q('SA'), weight:100}), mix({destCh:12, srcRaw:q('SF'), weight:100}), mix({destCh:13, srcRaw:q('SE'), weight:-100})],
  logicalSw:{
    0:ls('FUNC_VPOS', 'Thr,0'), 1:ls('FUNC_VNEG', 'Ail,-50', {andsw:q('SB0')}), 2:ls('FUNC_VEQUAL', 'gv(2),7'), 3:ls('FUNC_VALMOSTEQUAL', 'Ele,30'), 4:ls('FUNC_APOS', 'Rud,60', {delay:5}),
    5:ls('FUNC_ANEG', 'Rud,20', {duration:8}), 6:ls('FUNC_AND', 'SA0,!SB2', {delay:3, duration:12}), 7:ls('FUNC_OR', 'L1,SC1'), 8:ls('FUNC_XOR', 'SD2,L2'),
    9:ls('FUNC_EDGE', 'SC2,3,<'), 10:ls('FUNC_EDGE', 'SC0,0,-'), 11:ls('FUNC_EDGE', 'SD0,5,20'),
    12:ls('FUNC_EQUAL', 'Ail,Ele'), 13:ls('FUNC_GREATER', 'I0,ch(0)'), 14:ls('FUNC_LESS', 'gv(0),gv(1)'),
    15:ls('FUNC_DIFFEGREATER', 'Ail,10'), 16:ls('FUNC_DIFFEGREATER', 'Ele,-15'), 17:ls('FUNC_ADIFFEGREATER', 'Rud,25', {andsw:q('!SD2')}),
    18:ls('FUNC_TIMER', '5,10'), 19:ls('FUNC_TIMER', '1,3', {andsw:q('SC2')}), 20:ls('FUNC_STICKY', 'SA0,SB2'), 21:ls('FUNC_STICKY', 'L19,SD2', {lsPersist:1, lsState:1}),
    22:ls('FUNC_STICKY', 'SC0,NONE', {duration:15}), 23:ls('FUNC_STICKY', 'NONE,SA2', {lsPersist:1, lsState:1}), 24:ls('FUNC_AND', 'L26,SB0'), 25:ls('FUNC_OR', 'L25,SE2'),
    26:ls('FUNC_VPOS', 'P1,-20', {delay:2, duration:2}), 27:ls('FUNC_VNEG', 'ls(1),0'), 28:ls('FUNC_VPOS', 'ch(5),100'), 29:ls('FUNC_AND', 'SD2,SC0'),
    30:ls('FUNC_EDGE', 'SB2,0,<'), 31:ls('FUNC_VPOS', 'SF,0'), 32:ls('FUNC_VPOS', 'Tmr1,0'), 33:ls('FUNC_AND', 'ONE,ON'), 34:ls('FUNC_OR', 'FM1,FM3'), 35:ls('FUNC_VEQUAL', 'T1,0')},
  customFn:{
    0:{swtch:q('SD2'), func:'OVERRIDE_CHANNEL', def:q('3,40,1')}, 1:{swtch:q('L21'), func:'OVERRIDE_CHANNEL', def:q('4,-75,0')},
    2:{swtch:q('SC2'), func:'ADJUST_GVAR', def:q('3,Cst,-55,1')}, 3:{swtch:q('SB1'), func:'ADJUST_GVAR', def:q('4,IncDec,-7,1')},
    4:{swtch:q('SA1'), func:'ADJUST_GVAR', def:q('3,GVar,gv(0),1')}, 5:{swtch:q('SE2'), func:'ADJUST_GVAR', def:q('2,Src,P2,1')},
    6:{swtch:q('ON'), func:'OVERRIDE_CHANNEL', def:q('12,25,1')}},
  gvars:{0:{name:q('G1'), min:0, max:0, popup:0, prec:0, unit:0}, 1:{name:q('G2'), min:24, max:0, popup:0, prec:1, unit:0}, 2:{name:q('G3'), min:1000, max:1000, popup:0, prec:0, unit:1}, 4:{name:q('G5'), min:0, max:924, popup:0, prec:1, unit:0}}
});

/* ---------- B: inputs, curves, mixer, outputs ---------- */
const curvesB = {0:{type:0, smooth:0, points:0, name:q('C1')}, 1:{type:0, smooth:1, points:-2, name:q('C2')}, 2:{type:1, smooth:0, points:0, name:q('C3')}, 3:{type:1, smooth:1, points:2, name:q('C4')}};
const ptsVals = [-100, -40, 0, 70, 100, /* C2: 3 pts */ -80, 20, 90, /* C3 custom 5: y then 3 x */ 100, 60, 0, -60, -100, -70, 10, 55, /* C4 custom 7 smooth: y then 5 x */ -100, -90, -20, 0, 30, 95, 100, -80, -45, 0, 40, 75];
const pointsB = {}; ptsVals.forEach((v, i) => { pointsB[i] = {val:v}; });
const B = Object.assign(head('SimMixer'), {extendedTrims:1, thrTrim:1,
  flightModeData:{0:{trim:{0:{value:30, mode:0}, 1:{value:-50, mode:0}, 2:{value:20, mode:0}, 3:{value:-12, mode:0}}, name:q(''), swtch:q('NONE'), fadeIn:0, fadeOut:0, gvars:{0:{val:35}, 1:{val:-800}, 2:{val:2}}},
    1:{trim:{0:{value:5, mode:3}, 1:{value:0, mode:0}, 2:{value:-40, mode:2}, 3:{value:0, mode:0}}, name:q('f1'), swtch:q('SE0'), fadeIn:0, fadeOut:0, gvars:{}}},
  gvars:{0:{name:q('A'), min:0, max:0, popup:0, prec:0, unit:0}, 1:{name:q('B'), min:0, max:0, popup:0, prec:1, unit:0}},
  expoData:[
    expo({srcRaw:q('Rud'), chn:0, curve:{type:1, value:40}, weight:80, offset:5}), expo({srcRaw:q('Ele'), chn:1, mode:2, curve:{type:1, value:-60}}), expo({srcRaw:q('Ele'), chn:1, mode:1, weight:50, curve:{type:3, value:1}}),
    expo({srcRaw:q('Thr'), chn:2, trimSource:1}), expo({srcRaw:q('Ail'), chn:3, curve:{type:2, value:3}, weight:'gv(0)'}), expo({srcRaw:q('P1'), chn:4, swtch:q('SA0'), trimSource:-2, curve:{type:3, value:-3}}),
    expo({srcRaw:q('P1'), chn:4, weight:-100, offset:'gv(1)'}), expo({srcRaw:q('P2'), chn:5, curve:{type:3, value:4}, flightModes:'010000000'}), expo({srcRaw:q('Rud'), chn:6, trimSource:-4, curve:{type:2, value:5}}),
    expo({srcRaw:q('Thr'), chn:7, curve:{type:3, value:2}, weight:120}), expo({srcRaw:q('Ail'), chn:8, curve:{type:2, value:6}})],
  mixData:[
    mix({destCh:0, srcRaw:q('I0'), carryTrim:0}), mix({destCh:0, srcRaw:q('I1'), weight:50, mltpx:'MUL'}), mix({destCh:0, srcRaw:q('P2'), weight:30, curve:{type:0, value:40}}),
    mix({destCh:1, srcRaw:q('Ele'), carryTrim:0, weight:110, curve:{type:1, value:30}}), mix({destCh:1, srcRaw:q('!Ail'), weight:-40, curve:{type:0, value:-55}, offset:15}),
    mix({destCh:2, srcRaw:q('Thr'), carryTrim:0, weight:100}),
    mix({destCh:3, srcRaw:q('ch(0)'), weight:100}), mix({destCh:3, srcRaw:q('ch(5)'), weight:50}), mix({destCh:3, srcRaw:q('!ch(2)'), weight:25, mltpx:'ADD'}),
    mix({destCh:4, srcRaw:q('I3'), weight:100, delayUp:5, delayDown:12, swtch:q('SA2')}), mix({destCh:4, srcRaw:q('I2'), weight:100, delayUp:30, delayDown:7, delayPrec:1, swtch:q('!SB0'), mltpx:'REPL'}),
    mix({destCh:5, srcRaw:q('Ail'), weight:100, speedUp:10, speedDown:25}), mix({destCh:5, srcRaw:q('SC'), weight:60, speedUp:40, speedDown:5, speedPrec:1, swtch:q('SD2'), mltpx:'MUL'}),
    mix({destCh:6, srcRaw:q('MAX'), weight:100, swtch:q('SB2'), speedUp:15, speedDown:15}), mix({destCh:6, srcRaw:q('MIN'), weight:50, flightModes:'100000000'}),
    mix({destCh:7, srcRaw:q('I4'), weight:'gv(1)', offset:'-GV1', curve:{type:3, value:3}}), mix({destCh:7, srcRaw:q('I5'), weight:75, mltpx:'MUL', curve:{type:2, value:2}}),
    mix({destCh:8, srcRaw:q('I6'), weight:100}), mix({destCh:8, srcRaw:q('I7'), weight:100}), mix({destCh:9, srcRaw:q('I8'), weight:100}),
    mix({destCh:10, srcRaw:q('ch(11)'), weight:100}), mix({destCh:11, srcRaw:q('Rud'), weight:100, carryTrim:0, curve:{type:3, value:-2}}),
    mix({destCh:12, srcRaw:q('T1'), weight:100}), mix({destCh:12, srcRaw:q('SD'), weight:40, mltpx:'ADD', delayUp:8, delayDown:3}),
    mix({destCh:13, srcRaw:q('Ele'), weight:100}), mix({destCh:14, srcRaw:q('Ail'), weight:100}), mix({destCh:15, srcRaw:q('Rud'), weight:100})],
  limitData:{0:{min:-200, max:100, ppmCenter:0, offset:150, symetrical:0, revert:0, curve:0, name:q('')}, 1:{min:0, max:-300, ppmCenter:0, offset:-80, symetrical:1, revert:1, curve:0, name:q('')},
    2:{min:'GV1', max:'-GV2', ppmCenter:0, offset:'GV3', symetrical:0, revert:0, curve:0, name:q('')}, 3:{min:-500, max:500, ppmCenter:0, offset:0, symetrical:0, revert:0, curve:2, name:q('')},
    5:{min:0, max:0, ppmCenter:0, offset:0, symetrical:0, revert:0, curve:-4, name:q('')}, 13:{min:-400, max:400, ppmCenter:0, offset:300, symetrical:0, revert:1, curve:0, name:q('')},
    14:{min:-1000, max:500, ppmCenter:0, offset:-1000, symetrical:0, revert:0, curve:0, name:q('')}, 15:{min:0, max:0, ppmCenter:0, offset:900, symetrical:1, revert:0, curve:0, name:q('')}},
  curves:curvesB, points:pointsB
});
/* C: throttle reversed, other throttle trim, idle trim off */
const C = JSON.parse(JSON.stringify(B)); C.header.name = q('SimThrRev'); C.throttleReversed = 1; C.thrTrim = 0; C.extendedTrims = 0; C.thrTrimSw = 3;

let bad = 0;
for (const [f, o] of [['sim_logic.yml', A], ['sim_mixer.yml', B], ['sim_thrrev.yml', C]]){
  const txt = yaml(o), r = Y.read(txt, {board:'tx15'});
  if (r.issues.length || !r.roundTrip){ bad++; console.log(f, 'NOT in the radio format', r.roundTrip, JSON.stringify(r.issues.slice(0, 5))); }
  fs.writeFileSync(path.join(OUT, f), txt, 'latin1');
  console.log(f, txt.length, 'octets', r.issues.length ? '' : 'format OK');
}
process.exit(bad ? 1 : 0);
