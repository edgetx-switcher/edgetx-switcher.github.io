/* Checks "Connect a control to a need" (src/wires.js) against the firmware itself: seeded models, a few links each, switches, pots
   and throttle moved at random for random times (also very short ones); the 32 channels of the firmware must be those of the engine,
   which test/wires.js compares with what each link promises. Then the arming: never on by itself when the throttle comes down,
   when the switch is flicked, nor when the radio starts with the switch already down.
   node tools/oracle/wires.js <gtests-radio> [cases=80] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const {make, bare, ctx, put, W, RADIO} = require('../../test/wirecases.js'), SIM = require('../../src/modelsim.js');
const [bin, nCase = '80'] = process.argv.slice(2); if (!bin){ console.error('usage: node tools/oracle/wires.js <gtests-radio> [cases]'); process.exit(2); }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'orwire-')); fs.writeFileSync(path.join(dir, 'radio.yml'), RADIO, 'latin1');
function run(model, lines){ const f = path.join(dir, 's.txt'); fs.writeFileSync(path.join(dir, 'm.yml'), model, 'latin1'); fs.writeFileSync(f, ['radio ' + dir + '/radio.yml', 'model ' + dir + '/m.yml'].concat(lines).join('\n') + '\n');
  const r = cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:f, ORACLE_OUT:f + '.out'}), encoding:'utf8'}); if (r.status !== 0){ console.log('firmware run failed', r.stderr.slice(-500)); process.exit(2); }
  return fs.readFileSync(f + '.out', 'utf8').trim().split('\n').filter(l => /ch=/.test(l)).map(l => /ch=([-\d,]+)/.exec(l)[1].split(',').map(Number)); }
let bad = 0, n = 0, links = 0, moved = 0;
for (let k = 1; k <= +nCase; k++){
  const c = make(k, null, {plain:true}), R = c.R, T = SIM.create(c.text, RADIO), M = T.model, thr = T.stickIndex('Thr'), lines = ['reset'], want = []; links += c.links.length;
  const sw = (i, p) => { lines.push('sw ' + i + ' ' + (p - 1)); T.setSwitch(i, p); }, ana = (i, v) => { lines.push('ana ' + i + ' ' + v); T.setAnalog(i, v); }, step = (d) => { lines.push('step ' + d); T.step(d); }, S = M.swNames.map((x, i) => i).filter(i => /^S[A-Z]$/.test(M.swNames[i]) && M.swType[i] !== 'NONE'); S.forEach(i => sw(i, 0)); ana(thr, -1024); step(60); let last = '';
  for (let i = 0; i < 90; i++){ const q = R(6); if (q < 4){ const s = S[R(S.length)]; sw(s, M.swType[s] === '3POS' ? R(3) : R(2) * 2); } else if (q === 4) ana(thr, [-1024, -1024, 0, 600][R(4)]); else ana(4 + R(M.pots.length), R(2049) - 1024); step([1, 3, 7, 12, 30, 70, 130][R(7)]); lines.push('dump'); want.push(T.state().out.slice()); }
  const got = run(c.text, lines); want.forEach((w, i) => { n++; const s = got[i].join(); if (s !== last){ moved++; last = s; } if (w.some((v, j) => Math.abs(v - got[i][j]) > 1)){ bad++; if (bad < 12) console.log('DIFF case ' + k + ' step ' + i, c.links.map(l => l.need + ':' + l.c).join(' '), w.map((v, j) => Math.abs(v - got[i][j]) > 1 ? 'CH' + (j + 1) + ' engine ' + v + ' firmware ' + got[i][j] : '').filter(Boolean).slice(0, 3)); } });
}
/* the arming, at every phase of the 0.1 s clock of the logical switches */
const X = ctx(bare, RADIO, 'quad', 'bf', 0); let armBad = 0, tries = 0; for (const hold of [false, true]){
  const l = {need:'arm', c:'SE', ch:4, arm:true, w:[-100, 100], cond:[{k:'thr'}].concat(hold ? [{k:'sw', tok:'SF2'}] : [])}, model = put(bare, X.obj, W.plan(l, null, X)), T = SIM.create(model, RADIO), SE = T.model.swNames.indexOf('SE'), SF = T.model.swNames.indexOf('SF'), thr = T.stickIndex('Thr'), lines = [], want = [], on = (v, w) => { lines.push('dump'); want.push([v, w]); };
  for (let ph = 0; ph < 10; ph++){
    const go = () => lines.push('reset', 'ana ' + thr + ' -1024', 'sw ' + SE + ' -1', 'sw ' + SF + ' ' + (hold ? 1 : -1), 'step ' + (100 + ph));
    for (const d of [1, 3, 5, 8, 10, 12, 15, 20, 30]){ go(); lines.push('sw ' + SE + ' 1', 'step ' + d, 'sw ' + SE + ' -1', 'step 100'); on(false, 'flicked ' + d * 10 + ' ms'); }
    go(); lines.push('ana ' + thr + ' 500', 'step 30', 'sw ' + SE + ' 1', 'step 60'); on(false, 'throttle up'); lines.push('ana ' + thr + ' -1024', 'step 60'); on(false, 'throttle comes down'); lines.push('sw ' + SE + ' -1', 'step 40', 'sw ' + SE + ' 1', 'step 40'); on(true, 'right gesture'); lines.push('ana ' + thr + ' 900', 'sw ' + SF + ' -1', 'step 60'); on(true, 'in flight'); lines.push('sw ' + SE + ' -1', 'step 2'); on(false, 'switch back');
    lines.push('ana ' + thr + ' -1024', 'sw ' + SE + ' 1', 'sw ' + SF + ' ' + (hold ? 1 : -1), 'reset', 'ana ' + thr + ' -1024', 'sw ' + SE + ' 1', 'sw ' + SF + ' ' + (hold ? 1 : -1), 'step ' + (100 + ph)); on(false, 'radio started with the switch down');
  }
  const got = run(model, lines); want.forEach(([v, w], i) => { tries++; if ((got[i][4] > 0) !== v){ armBad++; if (armBad < 12) console.log('ARMING', hold ? 'with SF' : '', w, 'CH5', got[i][4]); } });
}
console.log(bad || armBad ? bad + ' DIFFERENCE(S) / ' + n + ', arming ' + armBad + ' / ' + tries : 'wires: ' + links + ' links, ' + n + ' states of the firmware identical (' + moved + ' changes); arming: ' + tries + ' cases, none by itself');
process.exit(bad || armBad ? 1 : 0);
