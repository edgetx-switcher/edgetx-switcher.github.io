/* Records every tone the firmware asks for (AudioQueue::playTone, EdgeTX compiled from its sources with zz_oracle.cpp and the
   one-line hook of README.md) and the three timers, for seeded random scenarios, into test/fixtures/beep_reference.json.gz.
   test/beep.js then replays them with src/modelsim.js on every test run.
   node tools/oracle/beeps.js <gtests-radio> [scenarios per variant=3] [steps=60] [seed] [check]   (check: compare only, nothing written) */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), zlib = require('zlib');
const MS = require('../../src/modelsim.js');
const [bin, nScen = '3', len = '60', seed0 = '20261224', mode = ''] = process.argv.slice(2);
const FX = path.join(__dirname, '..', '..', 'test', 'fixtures');
let seed = +seed0;
const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
const pick = (a) => a[rnd(a.length)];
const VALS = [-1024, -1000, -512, -30, -17, -15, 0, 0, 0, 8, 15, 16, 31, 33, 500, 1024];
const SW = ['ON', 'NONE', 'SA0', 'SA1', '!SA2', 'SB2', 'SC1', '!SC1', 'SD0', 'L1', '!L3', 'L61', 'L62', 'FM0', 'FM1', '!FM0', 'TrimEleUp'];
const NAMES = Object.keys(MS.SOUNDS), REP = ['1x', '1x', '!1x', '1', '2', '3', '7'];
const timer = (i) => { const md = pick(['ON', 'ON', 'START', 'THR', 'THR_REL', 'THR_START', 'OFF']); return '   ' + i + ':\r\n      start: ' + pick([0, 3, 12, 25, 33, 70]) + '\r\n      swtch: "' + pick(SW) + '"\r\n      value: ' + pick([0, 0, 5, -2]) + '\r\n      mode: ' + md +
  '\r\n      countdownBeep: ' + pick([0, 1, 1, 2]) + '\r\n      minuteBeep: ' + rnd(2) + '\r\n      persistent: ' + rnd(3) + '\r\n      countdownStart: ' + (rnd(4) - 2) + '\r\n      showElapsed: ' + rnd(2) + '\r\n      extraHaptic: 0\r\n      name: ""\r\n'; };
const sf = (i) => { const k = rnd(8), sw = '"' + pick(SW) + '"', on = rnd(9) ? 1 : 0;
  const [f, d] = k < 5 ? ['PLAY_SOUND', pick(NAMES) + ',' + on + ',' + pick(REP)] : k === 5 ? ['RESET', pick(['Tmr1', 'Tmr2', 'Tmr3', 'All', 'Trims']) + ',' + on] : k === 6 ? ['SET_TIMER', 'Tmr' + (1 + rnd(3)) + ',' + rnd(40) + ',' + on] : ['ADJUST_GVAR', '2,Src,T' + (1 + rnd(4)) + ',1'];
  return '   ' + i + ':\r\n      swtch: ' + sw + '\r\n      func: ' + f + '\r\n      def: "' + d + '"\r\n'; };
const ls = (i) => { const [f, d] = pick([['FUNC_VPOS', 'Tmr' + (1 + rnd(3)) + ',' + rnd(20)], ['FUNC_VNEG', 'Tmr1,' + rnd(30)], ['FUNC_VEQUAL', 'Tmr2,' + rnd(10)], ['FUNC_TIMER', (5 + rnd(20)) + ',' + (5 + rnd(20))], ['FUNC_AND', 'SA0,!SB2'], ['FUNC_VPOS', 'Thr,20']]);
  return '   ' + i + ':\r\n      func: ' + f + '\r\n      def: "' + d + '"\r\n      andsw: "NONE"\r\n      lsPersist: 0\r\n      lsState: 0\r\n      delay: ' + pick([0, 0, 5]) + '\r\n      duration: 0\r\n'; };
const section = (t, name, body) => { const re = new RegExp('^' + name + ':[^\\n]*\\n(?:[ \\t]+[^\\n]*\\n)*', 'm'); return re.test(t) ? t.replace(re, () => name + ': \r\n' + body) : t.replace(/\s*$/, '\r\n') + name + ': \r\n' + body; };
const setKey = (t, k, v) => { const re = new RegExp('^' + k + ':.*$', 'm'); return re.test(t) ? t.replace(re, k + ': ' + v) : t.replace(/\s*$/, '\r\n') + k + ': ' + v + '\r\n'; };
function variant(model, radio){
  let m = fs.readFileSync(path.join(FX, model), 'latin1'), r = fs.readFileSync(path.join(FX, radio), 'latin1');
  m = section(m, 'timers', timer(0) + timer(1) + timer(2)); m = section(m, 'customFn', [...Array(8).keys()].map(sf).join(''));
  m = m.replace(/^logicalSw:[^\n]*\n/m, (x) => x + ls(60) + ls(61)); let k = 0; m = m.replace(/mixWarn: \d/g, () => 'mixWarn: ' + (rnd(5) ? 0 : 1 + (k++ % 3)));
  m = setKey(m, 'beepANACenter', pick([0, 15, 63, 21])); m = setKey(m, 'trimInc', pick([-2, -1, 0, 1, 2])); m = setKey(m, 'extendedTrims', rnd(2)); m = setKey(m, 'thrTrim', rnd(4) ? 0 : 1);
  m = setKey(m, 'thrTraceSrc', pick(['Thr', 'Thr', 'P1', 'ch(2)', 'ch(0)'])); r = setKey(r, 'beepMode', pick(['mode_nokeys', 'mode_nokeys', 'mode_all', 'mode_quiet', 'mode_alarms']));
  r = section(r, 'customFn', rnd(2) ? sf(0) + sf(1) : ''); return [m, r];
}
function play(m, r, lines){   /* the same scenario in the engine: the tones, then the timers at each dump */
  const out = []; let s = null;
  for (const l of lines){ const p = l.split(' ');
    if (p[0] === 'reset') s = MS.create(m, r, {keyFilter:1}); else if (p[0] === 'ana') s.setAnalog(+p[1], +p[2]); else if (p[0] === 'sw') s.setSwitch(+p[1], +p[2] + 1); else if (p[0] === 'fs') s.setFs(+p[1], +p[2]);
    else if (p[0] === 'trimkey') s.setTrimKey(+p[1], +p[2] === 1, +p[3] === 1);
    else if (p[0] === 'stepb') for (let k = 0; k < +p[1]; k++){ s.step(1); for (const b of s.takeBeeps()) for (const t of b.tones) out.push('B ' + b.t + ' ' + t.join(' ')); }
    else if (p[0] === 'dumpb') out.push('M ' + [0, 1, 2].map(i => s.timer(i)).join(' ')); }
  return out;
}
module.exports = {play, section, setKey};
if (require.main !== module) return;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oracle-beep-')), out = {firmware:'EdgeTX 2.12.5 (TX15), native build of its sources', step:'10 ms', runs:[]}; let bad = 0, tones = 0, dumps = 0;
const jobs = []; for (const model of ['tinywhoop_20261213.yml', 'sim_logic.yml', 'sim_mixer.yml', 'sim_thrrev.yml']) for (const radio of ['radio_20261213.yml', 'sim_radio_mode1.yml', 'sim_radio_mode4.yml']) for (let v = 0; v < +nScen; v++) jobs.push([model, radio, v]);
/* one more, always the same: a proportional timer whose switch stays off while the throttle is up (its counters have 16 bits) */
jobs.push(['tinywhoop_20261213.yml', 'radio_20261213.yml', 'long']);
for (const [model, radio, v] of jobs){
  const [m, r] = v === 'long' ? [section(fs.readFileSync(path.join(FX, model), 'latin1'), 'timers', ['SA2', '!SA2', 'NONE'].map((s, i) => '   ' + i + ':\r\n      start: 0\r\n      swtch: "' + s + '"\r\n      value: 0\r\n      mode: THR_REL\r\n      countdownBeep: 0\r\n      minuteBeep: 0\r\n      persistent: 0\r\n      countdownStart: 0\r\n      showElapsed: 0\r\n      extraHaptic: 0\r\n      name: ""\r\n').join('')), fs.readFileSync(path.join(FX, radio), 'latin1')] : variant(model, radio);
  const M = MS.create(m, r).model, nAna = 4 + M.pots.length, lines = ['syncb', 'reset', 'resetb'];
  if (v === 'long') lines.push('ana ' + MS.create(m, r).stickIndex('Thr') + ' 1000', 'stepb 850', 'dumpb', 'sw 0 1', ...Array(12).fill(['stepb 100', 'dumpb']).flat(), 'sw 0 -1', 'stepb 1400', 'dumpb', 'sw 0 1', ...Array(8).fill(['stepb 100', 'dumpb']).flat());
  else for (let i = 0; i < +len; i++){ const a = rnd(12);
    if (a < 4) lines.push('ana ' + rnd(nAna) + ' ' + pick(VALS)); else if (a < 8){ const s = rnd(M.swNames.length); lines.push(M.isFs[s] ? 'fs ' + s + ' ' + rnd(2) : 'sw ' + s + ' ' + (rnd(3) - 1)); }
    else if (a < 11) lines.push('trimkey ' + rnd(4) + ' ' + rnd(2) + ' ' + rnd(2));
    lines.push('stepb ' + pick([1, 2, 7, 12, 20, 33, 60, 100, 170, 400]), 'dumpb'); }
  const f = path.join(dir, 's.txt'), mf = path.join(dir, 'm.yml'), rf = path.join(dir, 'r.yml'); fs.writeFileSync(mf, m, 'latin1'); fs.writeFileSync(rf, r, 'latin1');
  fs.writeFileSync(f, ['radio ' + rf, 'model ' + mf].concat(lines).join('\n') + '\n');
  const x = cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:f, ORACLE_OUT:f + '.out'}), encoding:'utf8'}); if (x.status !== 0){ console.log('firmware run failed', x.stderr.slice(-400)); process.exit(2); }
  const ref = fs.readFileSync(f + '.out', 'utf8').trim().split('\n'), got = play(m, r, lines), i = ref.findIndex((l, k) => l !== got[k]);
  tones += ref.filter(l => l[0] === 'B').length; dumps += ref.filter(l => l[0] === 'M').length;
  if (i >= 0 || got.length !== ref.length){ if (++bad <= 6){ const at = i < 0 ? ref.length : i; console.log('DIFF ' + model + ' ' + radio + ' ' + v + ' line ' + at + '\n  firmware ' + ref.slice(Math.max(0, at - 2), at + 3).join(' | ') + '\n  engine   ' + got.slice(Math.max(0, at - 2), at + 3).join(' | ')); fs.writeFileSync('/tmp/beep_bad' + bad + '.json', JSON.stringify({m, r, lines, ref, got})); } }
  out.runs.push({m:zlib.deflateSync(Buffer.from(m, 'latin1'), {level:9}).toString('base64'), r:zlib.deflateSync(Buffer.from(r, 'latin1'), {level:9}).toString('base64'), lines, ref});
}
console.log(out.runs.length + ' scenarios, ' + tones + ' tones, ' + dumps + ' timer states: ' + (bad ? bad + ' DIFFERENT' : 'identical')); if (bad) process.exit(1);
if (mode !== 'check'){ const gz = zlib.gzipSync(JSON.stringify(out), {level:9}); fs.writeFileSync(path.join(FX, 'beep_reference.json.gz'), gz); console.log(gz.length + ' octets'); }
