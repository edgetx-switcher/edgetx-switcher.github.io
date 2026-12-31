/* 0.24.0: the EdgeTX model made for a structure that has none: what the radio makes with « Create model » (test/fixtures/newmodel_fw.yml,
   written by the firmware 2.12.5, command newmodel of tools/oracle/zz_oracle.cpp), less what belongs to one radio; EdgeTX Switcher can then
   put in it what it needs. The model chosen on the radio, as its settings say it, is tested with the pages (ui50 whole) */
const fs = require('fs'), {REF, FIXT} = require('./paths.js');
const U = require('../src/core.js'), M = require('../src/model.js'), Y = require('../src/etxyaml.js');
let bad = 0; const ok = (c, w) => { if (!c){ bad++; console.log('FAIL -', w); } else console.log('ok -', w); };
const N = new Function(fs.readFileSync(__dirname + '/../src/newmodel.js', 'utf8') + '\nreturn NEWMODEL;')(), fw = fs.readFileSync(FIXT + 'newmodel_fw.yml', 'utf8'), mine = N.text('MODEL01', '2.12.5');
const blocks = (t) => { const o = {}; let k = ''; for (const l of t.split('\r\n')){ const m = /^([A-Za-z]\w*):(.*)$/.exec(l); if (m){ k = m[1]; o[k] = m[2]; } else if (k) o[k] += '\n' + l; } return o; };
const a = blocks(mine), b = blocks(fw);
for (const k of Object.keys(a)) ok(a[k].trim() === (b[k] || '').trim(), 'as the radio writes it: ' + k);
const left = Object.keys(b).filter(k => !(k in a));
/* left out: the switches of one radio, and settings at their default value */
const zero = (v) => /^\s*("?0*"?|GLOBAL|NONE|none|JOYSTICK|WARN_OFF)?\s*$/.test(v);
ok(left.filter(k => !zero(b[k])).sort().join() === 'cfsGroupOn,customSwitches,switchWarning', 'left out: only the switches of one radio, and defaults: ' + left.filter(k => !zero(b[k])));
const R = Y.read(mine, {kind:'model'}); ok(R.known && !Y.serious(R.issues).length, 'a model the editor reads without a remark');
const tiny = U.parse(fs.readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8')), radio = fs.readFileSync(FIXT + 'radio.yml', 'utf8');
const p = M.plan(tiny, U, mine, {radioYml:radio}), out = M.apply(mine, p.changes); ok(p.changes.length > 8 && !p.issues.some(i => i.sev === 'error') && M.verify(mine, out, p.changes), 'EdgeTX Switcher puts in it what it needs (' + p.changes.length + ' changes)');
ok(!/moduleData/.test(mine) && !/disableThrottleWarning: 1/.test(mine), 'no RF module; the throttle warning at start stays on');
ok(N.okName('Racer 5') && N.okName('A_b+c.#-') && !N.okName('') && !N.okName('Modèle') && !N.okName('a"b') && !N.okName('x'.repeat(16)), 'names the radio takes');
/* 0.25.0: what it takes from a model of the project: the RF module, the screen of the buttons, the top bar; never what belongs to the other craft */
for (const f of ['model1.yml', 'user_20261215/companion_model1.yml', 'tinywhoop_struct_20261214.yml']){
  let d = fs.readFileSync(FIXT + f, 'utf8').replace(/^(\s+failsafeMode:).*$/gm, '$1 HOLD').replace(/^(\s+crsfArmingMode:).*$/gm, '$1 1').replace(/^(\s+crsfArmingTrigger:).*$/gm, '$1 "SE2"'); const x = N.text('Neuf', '2.12.5', d), q = Y.read(x, {kind:'model'}), L = N.lend(d), ty = (s) => (/^moduleData:[\s\S]*?\btype: (TYPE_\w+)/m.exec(s) || [])[1], page = (s) => /["\s]SwPage\b/.test(s);
  ok(q.known && !Y.serious(q.issues).length && M.read(x).name === 'Neuf', f + ': a model without a remark'); ok(/failsafeMode: HOLD/.test(d) && !/failsafeMode: HOLD|"SE2"|crsfArmingMode: 1/.test(x), f + ': neither the failsafe nor the arming switch of the other craft');
  ok(L.module.length > 1 && ty(d) && ty(x) === ty(d), f + ': the same RF module: ' + ty(x)); ok(page(x) === page(d), f + ': the screen of the buttons ' + (page(d) ? 'comes too' : 'is not invented'));
  ok(!/destCh: ([4-9]|\d\d)/.test(x) && !/^(logicalSw|customFn|limitData|flightModeData|gvars|timers):/m.test(x), f + ': none of its channels, switches nor functions');
}
if (bad) process.exit(1); console.log('OK newmodel');
