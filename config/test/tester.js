/* the test shared by the two pages (src/tester.js), without a screen:
   - bringing a channel to a value moves the real controls of the model, and only says "done" when it is so;
   - looking for the way never disturbs the radio under test;
   - a model changed during the test: the controls and the states stay, only what was changed moves;
   - switches by their names in the buttons file, padlock of the momentary ones, forced channels, tracks. */
'use strict';
const fs = require('fs'), {FIXT} = require('./paths.js'), {make, BASE, RADIO, objOf, arr, LK, ED} = require('./linkcases.js'), SIM = require('../src/modelsim.js'), TESTER = require('../src/tester.js');
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c){ bad++; if (bad < 25) console.log('FAIL', m); } };
const rd = (f) => fs.readFileSync(FIXT + f, 'latin1'), OWN = rd('user_20261215/radio_model1.yml');
const test = (model, radio) => { const T = TESTER.create(SIM, LK); T.setReader(objOf); T.load(model, radio === undefined ? RADIO : radio); T.step(40); return T; };
const near = (vals) => (a, b) => { const q = (x) => vals.reduce((m, v) => Math.abs(v - x) < Math.abs(m - x) ? v : m); return q(a) === q(b); };
const arm = (a, b) => (a > 50) === (b > 50), hw = (T, s) => T.sim.state().hw[T.sim.model.swNames.indexOf(s)];
let seed = 7; const rnd = (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % k; };

/* 1. arming, as a pilot does it: throttle low, SE down, SF pressed then let go; disarmed by SE alone */
for (const [nm, m] of [['reference', BASE], ['user', OWN]]){
  const T = test(m); ok(T.pct(4) < 50, nm + ': disarmed at start');
  ok(T.go(4, 100, arm) === 'done' && T.pct(4) > 50, nm + ': armed'); T.step(300); ok(T.pct(4) > 50, nm + ': stays armed');
  ok(T.ui.sticks.Thr === -100 && hw(T, 'SE') === 2 && hw(T, 'SF') === 0 && !Object.values(T.ui.lock).some(Boolean), nm + ': throttle low, SE down, SF let go');
  ok(T.go(4, 100, arm) === 'same', nm + ': already armed, nothing moves');
  ok(T.go(4, 0, arm) === 'done' && T.pct(4) < 50 && hw(T, 'SE') === 0, nm + ': disarmed by SE');
  T.sim.setStick('Thr', 0); T.ui.sticks.Thr = 0; T.step(30); ok(T.go(4, 100, arm) === 'done' && T.pct(4) > 50, nm + ': armed again from a throttle in the middle');
}
/* 2. the status channels of the user: two switches together, a momentary one held (padlock), the same switch again */
{ const T = test(OWN); ok(T.go(6, 100, near([0, 100])) === 'done' && T.pct(6) > 50, 'turtle: on'); ok(T.ui.lock['sw:' + T.sim.model.swNames.indexOf('SF')] === true && hw(T, 'SB') === 2, 'turtle: SB down and SF held, its padlock closed');
  ok(T.go(6, 0, near([0, 100])) === 'done' && T.pct(6) < 50 && !Object.values(T.ui.lock).some(Boolean), 'turtle off: SF let go first');
  for (const v of [100, 0, -100, 100]) ok(T.go(5, v, near([-100, 0, 100])) === 'done' && Math.round(T.pct(5)) === v, 'flight mode ' + v); ok(hw(T, 'SA') === 2, 'by SA');
  const k0 = T.sim.state().hw.join(); ok(T.go(11, 100, near([0, 100])) === 'forced' && Math.round(T.pct(11)) === 100 && T.forced.has(11) && T.sim.state().hw.join() === k0, 'a channel no control moves: forced, and no switch moved for nothing');
  T.step(500); ok(Math.round(T.pct(11)) === 100, 'forced: it holds'); ok(T.go(11, 0, near([0, 100])) === 'done' && !T.forced.size && Math.round(T.pct(11)) === 0, 'back to its own value: no longer forced');
  T.force(5, 33); ok(Math.round(T.pct(5)) === 33, 'forced value'); T.setOn('SA^', true); ok(Math.round(T.pct(5)) === -100 && !T.forced.size, 'the model moves the channel: the forced value goes'); T.force(13, 60); T.reset(); ok(!T.forced.size && Math.round(T.pct(13)) === 0, 'reset: nothing forced'); }
/* 3. sticks and pots: any value, both directions */
{ const T = test(BASE); for (const c of [0, 1, 3]) for (const v of [-100, -63, 0, 7, 40, 100]){ ok(T.go(c, v) === 'done' && Math.abs(T.pct(c) - v) <= 1, 'CH' + (c + 1) + ' to ' + v + ' : ' + T.pct(c).toFixed(1)); }
  const rev = ED.apply(BASE, [], {sections:{limitData:Object.assign({}, objOf(BASE).limitData, {0:{min:'0', max:'0', ppmCenter:'0', offset:'0', symetrical:'0', revert:'1', curve:'0', name:''}})}}); ok(rev.ok, 'reversed CH1'); const R = test(rev.text); for (const v of [-80, 35]){ R.go(0, v); ok(Math.abs(R.pct(0) - v) <= 1, 'reversed, to ' + v + ' : ' + R.pct(0).toFixed(1)); }
  ok(T.go(2, -70) === 'done' && Math.abs(T.pct(2) + 70) <= 1.5, 'the limited throttle too'); ok(T.go(2, 100) === 'done' && T.ui.sticks.Thr === 100 && T.pct(2) < 100, 'beyond its limit: the stick at its end'); }
/* 4. random files: every linked channel is brought to every value of its buttons by pressing the right one */
let moves = 0; const J = (x) => JSON.stringify(x, (k, v) => typeof v === 'bigint' ? String(v) : v);
for (let k = 1; k <= 60; k++){
  const c = make(k), T = test(c.model); for (const x of c.links){ T.write(LK.outsAt(x.u, x.v.none === null ? 0 : -1)); T.step(30); }   /* the outputs the script writes at the start */
  for (const x of c.links){
    const bs = x.u.states.map((s, i) => ({i, out:LK.outsAt(x.u, i)})), vals = x.v.values.concat(x.v.none === null ? [] : [x.v.none]); if (new Set(vals).size < vals.length) continue;
    for (const i of [...x.v.values.keys()].sort(() => rnd(2) - 0.5)){
      const r = T.go(x.ch, x.v.values[i], near(vals), bs); moves++; ok(r === 'same' || (r && r.btn && r.btn.i === i), 'seed ' + k + ' ' + x.u.id + ' value ' + x.v.values[i] + ' → ' + JSON.stringify(r));
      if (r && r.btn){ T.write(r.btn.out); T.step(30); } ok(Math.abs(T.pct(x.ch) - x.v.values[i]) <= 0.2, 'seed ' + k + ' channel at ' + T.pct(x.ch) + ' for ' + x.v.values[i]); }
  }
}
ok(moves > 300, 'enough moves ' + moves);
/* 5. looking for the way changes nothing: the radio goes on exactly as its twin that was left alone */
for (const m of [BASE, OWN, rd('sim_logic.yml'), rd('sim_mixer.yml')]) for (let k = 0; k < 6; k++){
  const A = test(m), B = test(m); for (const T of [A, B]){ let s2 = 100 + k; const q = (z) => { s2 = (Math.imul(s2, 1103515245) + 12345) >>> 0; return (s2 >>> 8) % z; }; for (let i = 0; i < 6; i++){ T.sim.model.isFs[i] ? T.sim.setFs(i, !!q(2)) : T.sim.setSwitch(i, T.sim.model.swType[i] === '3POS' ? q(3) : 2 * q(2)); T.sim.setStick(['Rud', 'Ele', 'Thr', 'Ail'][q(4)], q(2048) - 1024); T.step(7 + q(40)); } }
  for (let c = 0; c < 12; c++){ A.lever(c); A.reach(c, (v) => v > 300 + k, []); A.reach(c, () => false, []); }
  let same = true; for (let j = 0; j < 60 && same; j++){ same = J(A.sim.save()) === J(B.sim.save()); A.step(5); B.step(5); } ok(same, 'the search left the radio as it was, case ' + k);
}
/* 6. the model changed during the test: what was not touched stays, states included */
{ const T = test(OWN); T.go(4, 100, arm); T.sim.setStick('Ail', 300); T.ui.sticks.Ail = 29; T.setOn('SF_', true); T.step(30); const a = T.outs(), l = T.sim.state().ls.join();
  const o = objOf(OWN), mix = arr(o.mixData).map(x => +x.destCh === 7 ? Object.assign({}, x, {weight:'-50'}) : x), r = ED.apply(OWN, [], {sections:{mixData:mix}}); ok(r.ok, 'CH8 changed');
  ok(T.load(r.text, RADIO) === true && T.load(r.text, RADIO) === false, 'the changed model is taken, once'); T.step(30); const b = T.outs();
  ok(b[4] === a[4] && T.pct(4) > 50, 'still armed'); ok(a.every((v, c) => c === 7 || v === b[c]) && T.sim.state().ls.join() === l, 'the other channels and the logical switches as they were'); ok(T.ui.lock['sw:' + T.sim.model.swNames.indexOf('SF')] === true && hw(T, 'SF') === 2 && T.ui.sticks.Ail === 29, 'switches, padlock and sticks as they were');
  T.load(OWN, RADIO, {fresh:true}); ok(T.pct(4) < 50 && !Object.keys(T.ui.lock).length, 'another set: starts afresh');
  /* a logical switch whose own settings change starts again, the others keep their state */
  T.go(4, 100, arm); const L = Object.assign({}, o.logicalSw), r2 = ED.apply(OWN, [{n:16, ls:Object.assign(ED.lsFromFile(L[15]), {b:'-80'})}]); ok(r2.ok, 'L16 changed'); T.load(r2.text, RADIO); T.step(20); ok(T.pct(4) > 50, 'armed through a change of L16'); }
/* 7. names of the buttons file */
{ const T = test(BASE); const at = (s) => [s + '^', s + '-', s + '_'].map(x => T.isOn(x));
  ok(JSON.stringify(at('SA')) === '[true,false,false]', 'SA up'); ok(T.setOn('SA-', true) && JSON.stringify(at('SA')) === '[false,true,false]', 'SA middle'); ok(T.setOn('SA-', false) && !T.isOn('SA-'), 'SA no longer in the middle'); ok(T.setOn('!SA^', true) && !T.isOn('SA^') && T.setOn('!SA^', false) && T.isOn('SA^'), 'with !');
  ok(!T.canSet('SE-') && T.canSet('SE_') && T.canSet('T1+') && !T.canSet('L09') && !T.canSet('SZ_') && !T.canSet('') && T.named('L09').n === 8, 'what can be moved by hand');
  ok(T.setOn('SF_', true) && T.ui.lock['sw:5'] === true && T.setOn('SF_', false) && !T.ui.lock['sw:5'], 'SF: held by its padlock'); ok(T.isOn('L16') === (T.sim.state().ls[15]) && !T.setOn('L16', true), 'a logical switch is only read');
  for (let md = 0; md < 4; md++){ const Q = test(BASE, RADIO.replace(/stickMode: \d/, 'stickMode: ' + md)); for (let p = 1; p <= 4; p++){ Q.setOn('T' + p + '+', true); const i = [0, 1, 2, 3].filter(x => Q.sim.trimKey(x, true)); ok(i.length === 1 && i[0] === TESTER.TRIMPOS[p - 1][md], 'mode ' + (md + 1) + ' T' + p); ok(Q.isOn(['Rud', 'Ele', 'Thr', 'Ail'][i[0]] + '+') && Q.ui.lock['tr:' + i[0] + ':1'], 'the same trim by its stick'); Q.setOn('T' + p + '+', false); } } }
/* 8. tracks of the special functions */
{ const fn = (d, sw) => ({swtch:sw, func:'PLAY_TRACK', def:d}); const o = objOf(BASE), cf = Object.assign({}, o.customFn, {40:fn('hello,1,1x', 'SA2'), 41:fn('again,1,2', 'SA2'), 42:fn('start,1,!1x', 'SA0'), 43:fn('off,0,1x', 'SA2')});
  const y = Object.entries(cf), text = BASE.replace(/customFn: \r\n(?:   .*\r\n)+/, 'customFn: \r\n' + y.map(([i, f]) => '   ' + i + ':\r\n      swtch: "' + f.swtch + '"\r\n      func: ' + f.func + '\r\n      def: "' + f.def + '"\r\n').join('')), T = test(text);
  ok(T.tracks(1000).join() === '', 'at the start: a "!1x" track stays silent'); T.setOn('SA_', true); ok(T.tracks(1100).join() === 'hello,again', 'switch on: played once'); ok(T.tracks(1200).join() === '' && T.tracks(3200).join() === 'again' && T.tracks(3300).join() === '', 'the one repeated every 2 s'); T.setOn('SA^', true); ok(T.tracks(3400).join() === 'start', 'later, the "!1x" track is heard'); T.setOn('SA_', true); ok(T.tracks(3500).join() === 'hello,again', 'and again'); }
/* 9. no radio.yml, no model, unreadable model */
{ const T = test(BASE, null); ok(T.go(4, 100, arm) === 'done' && T.pct(4) > 50, 'without radio.yml'); T.drop(); ok(!T.sim && !T.isOn('SA_') && !T.canSet('SA_') && T.tracks(1).length === 0, 'no model: nothing on'); }
console.log(bad ? bad + ' / ' + n + ' FAIL' : 'shared test: ' + n + ' checks, ' + moves + ' values reached OK'); process.exit(bad ? 1 : 0);
