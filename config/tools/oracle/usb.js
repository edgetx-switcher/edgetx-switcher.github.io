/* Records what the radio sends in "USB Joystick (HID)" mode, computed by the firmware itself (usb_joystick.cpp) while it flies
   the models of test/usbcases.js: node usb.js <gtests-radio> [gestures]. The engine must give the same reports; they are kept in
   test/fixtures/usb_reference.json.gz, where test/follow.js makes the editor follow them */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process'), zlib = require('zlib'), FX = path.join(__dirname, '../../test/fixtures');
const C = require('../../test/usbcases.js'), MS = require('../../src/modelsim.js'), [,, bin, len = '36'] = process.argv;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oracle-usb-')), out = {firmware:'EdgeTX 2.12.5 (TX15), native build of its sources', frame:'30 ms', runs:[]}; let bad = 0, n = 0;
let seed = 20261224; const rnd = (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % k; };
function fly(name, radio, chans){
  const m = C.MODELS[name], r = C.rd(radio), S = MS.create(m, r), M = S.model, lines = ['reset'], act = [], want = [];
  const frames = (k) => { for (let i = 0; i < k; i++){ lines.push('step 3', 'usb'); S.step(3); want.push('U ' + C.encode(S.state().out)); } };
  frames(20); act.push(['start', want.length]);
  for (let g = 0; g < +len; g++){
    const q = rnd(10); if (q < 5){ const i = rnd(4), v = rnd(7) ? rnd(2049) - 1024 : [-1024, 0, 1024][rnd(3)]; lines.push('ana ' + i + ' ' + v); S.setAnalog(i, v); act.push(['ana', i, v]); }
    else if (q < 6 && M.pots.length){ const i = rnd(M.pots.length), v = rnd(2049) - 1024; lines.push('ana ' + (4 + i) + ' ' + v); S.setPot(i, v); act.push(['pot', i, v]); }
    else { let i; do i = rnd(M.swNames.length); while (M.swType[i] === 'NONE' || M.isFs[i]); const p = M.swType[i] === '3POS' ? rnd(3) : 2 * rnd(2); lines.push('sw ' + i + ' ' + (p - 1)); S.setSwitch(i, p); act.push(['sw', M.swNames[i], p]); }
    frames(name === 'wing' ? 100 : 45); act[act.length - 1].push(want.length);
  }
  const f = path.join(dir, 's.txt'), mf = path.join(dir, 'm.yml'), rf = path.join(dir, 'r.yml'); fs.writeFileSync(mf, m, 'latin1'); fs.writeFileSync(rf, r, 'latin1'); fs.writeFileSync(f, ['radio ' + rf, 'model ' + mf].concat(lines).join('\n') + '\n');
  const x = cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:f, ORACLE_OUT:f + '.out'}), encoding:'utf8'}); if (x.status !== 0){ console.log('firmware ' + x.status, (x.stdout || '').slice(-400)); process.exit(1); }
  const ref = fs.readFileSync(f + '.out', 'utf8').trim().split('\n'), i = ref.findIndex((l, k) => l !== want[k]); n += ref.length; if (i >= 0 || ref.length !== want.length){ bad++; console.log('DIFF ' + name + ' ' + radio + ' frame ' + i + '\n  firmware ' + ref[i] + '\n  engine   ' + want[i]); }
  const run = []; for (const l of ref){ const h = l.slice(2), z = run[run.length - 1]; if (z && z[0] === h) z[1]++; else run.push([h, 1]); } out.runs.push({name, radio, act, run});
}
for (const [name, radio] of [['whoop', 'radio_20261213.yml'], ['quad', 'radio_20261213.yml'], ['wing', 'radio_20261213.yml'], ['glider', 'sim_radio_mode1.yml'], ['heli', 'sim_radio_mode4.yml'], ['whoop', 'sim_radio_mode1.yml']]) fly(name, radio);
/* values set by hand: every limit of a channel */
{ const V = [-1500, -1025, -1024, -1023, -1, 0, 1, 2, 511, 1022, 1023, 1024, 1025, 1500], l = [], w = []; for (let k = 0; k < 40; k++){ const o = Array.from({length:32}, () => V[rnd(V.length)]); l.push('chans ' + o.join(' '), 'usb'); w.push([o, C.encode(o)]); }
  const f = path.join(dir, 'v.txt'); fs.writeFileSync(f, ['radio ' + path.join(FX, 'radio_20261213.yml'), 'model ' + path.join(FX, 'tinywhoop_20261213.yml')].concat(l).join('\n') + '\n'); cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:f, ORACLE_OUT:f + '.out'})});
  const ref = fs.readFileSync(f + '.out', 'utf8').trim().split('\n').map(x => x.slice(2)); ref.forEach((h, k) => { n++; if (h !== w[k][1]){ bad++; console.log('DIFF value ' + w[k][0] + '\n  ' + h + '\n  ' + w[k][1]); } }); out.values = ref.map((h, k) => [w[k][0], h]); }
console.log(n + ' reports: ' + (bad ? bad + ' DIFFERENT' : 'identical')); if (bad) process.exit(1);
const gz = zlib.gzipSync(JSON.stringify(out), {level:9}); fs.writeFileSync(path.join(FX, 'usb_reference.json.gz'), gz); console.log(gz.length + ' octets');
