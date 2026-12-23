/* Checks the settings the editor changes one by one (src/modeledit.js: timers, model settings, trainer, RF alarms,
   radio modules, failsafe, telemetry sensors, and the radio settings of radio.yml) against the firmware itself, and
   records the result into test/fixtures/settings_reference.json.gz. For seeded random changes covering every value
   the editor offers:
   1. the editor writes the changed model (or radio.yml, with its checksum);
   2. the firmware (EdgeTX compiled from its sources with zz_oracle.cpp) reads it and writes it back with the radio's own
      writer (write / writeradio): both files must be identical to the byte.
   test/settings.js replays every change on each test run (GitHub included) and checks the editor still writes the same bytes.
   node tools/oracle/settings.js <gtests-radio> [model cases=600] [radio cases=300] [names and start-up positions=300] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), zlib = require('zlib'), crypto = require('crypto');
const ED = require('../../src/modeledit.js'), MR = require('../../src/modelread.js');
const [bin, nModel = '600', nRadio = '300', nMore = '300'] = process.argv.slice(2);
if (!bin){ console.error('usage: node tools/oracle/settings.js <gtests-radio> [model cases] [radio cases]'); process.exit(2); }
const FX = path.join(__dirname, '..', '..', 'test', 'fixtures');
const MODEL = 'user_20261215/radio_model1.yml', RADIO = 'radio_20261213.yml';
const text = fs.readFileSync(path.join(FX, MODEL), 'latin1'), radio = fs.readFileSync(path.join(FX, RADIO), 'latin1');
const o = MR.build(text, radio);
let seed = 20261219;
const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
const pick = (a) => a[rnd(a.length)];
const SW = ED.swTokens(o, true).map(x => x.tok);
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 _-';
/* a value the editor offers for a setting: its limits first, then random ones */
function val(spec, i){
  if (spec.t === 'bool') return String(rnd(2));
  if (spec.t === 'enum') return i < spec.v.length ? spec.v[i] : pick(spec.v);
  if (spec.t === 'int'){ const [lo, hi] = spec.r; return String(pick([lo, hi, lo + 1, hi - 1, rnd(hi - lo + 1) + lo, rnd(hi - lo + 1) + lo])); }
  if (spec.t === 'text'){ const n = pick([0, 1, spec.n, rnd(spec.n + 1)]); let s = ''; for (let k = 0; k < n; k++) s += pick(CHARS); return s.replace(/^ +| +$/g, '') || (n ? 'A' : ''); }
  if (spec.t === 'sw'){ const s = pick(SW); return s !== 'NONE' && s !== 'ONE' && !rnd(4) ? '!' + s : s; }
  throw new Error(spec.t);
}
const some = (list, k, n) => { const out = []; for (let j = 0; j < n; j++){ const s = list[(k + j * 3) % list.length]; if (!out.includes(s)) out.push(s); } return out; };
function makeModel(k){
  const kind = k % 7, i = Math.floor(k / 7), sections = {}, patches = [];
  if (kind === 0){
    const t = {};
    for (const n of [0, 1, 2]) if (rnd(3)){ const x = Object.assign({}, ED.TIMER0); for (const s of ED.SET_TIMER) x[s.k] = val(s, i); t[n] = x; }
    sections.timers = t;
  } else if (kind === 1){ for (const s of some(ED.SET_MODEL, i, 1 + rnd(4))) patches.push({path:[s.k], value:val(s, i)}); }
  else if (kind === 2){
    for (const s of some(ED.SET_TRAINER, i, 1 + rnd(3))) patches.push({path:['trainerData', s.k], value:val(s, i)});
    if (rnd(2)){ const w = +val(ED.SET_RF[0], i), c = Math.min(w - 1, +val(ED.SET_RF[1], i)); patches.push({path:['rfAlarms', 'warning'], value:String(w)}, {path:['rfAlarms', 'critical'], value:String(Math.max(10, c))}); }
  } else if (kind === 3){
    const st = +val(ED.SET_MODULE[0], i), cnt = Math.min(+val(ED.SET_MODULE[1], i), 32 - st);
    patches.push({path:['moduleData', 0, 'channelsStart'], value:String(st)}, {path:['moduleData', 0, 'channelsCount'], value:String(Math.max(1, cnt))}, {path:['moduleData', 0, 'failsafeMode'], value:val(ED.SET_MODULE[2], i)});
    for (const s of ED.SET_CRSF) if (rnd(2)) patches.push({path:['moduleData', 0, 'mod', 'crsf', s.k], value:val(s, i)});
  } else if (kind === 4){
    for (let n = 0; n < 1 + rnd(3); n++){
      const idx = rnd(10);
      if (!rnd(5)) { if (!patches.some(p => p.path[1] === idx)) patches.push({path:['telemetrySensors', idx], del:true}); continue; }
      if (patches.some(p => p.path[1] === idx && p.del)) continue;
      for (const s of some(ED.SET_SENSOR, i + n, 1 + rnd(3))) patches.push({path:['telemetrySensors', idx, s.k], value:s.k === 'label' ? (val(s, i) || 'A') : val(s, i)});
    }
  } else if (kind === 5){
    const fsc = {};
    for (let n = 0; n < 1 + rnd(6); n++) fsc[rnd(16)] = {val:String(pick([-1024, 1024, 0, ED.FS_HOLD, ED.FS_NOPULSE, rnd(2049) - 1024, rnd(2049) - 1024]))};
    sections.failsafeChannels = fsc; patches.push({path:['moduleData', 0, 'failsafeMode'], value:'CUSTOM'});
  } else {
    /* several kinds at once, as a user changes several cards before saving */
    for (const s of some(ED.SET_MODEL, i, 2)) patches.push({path:[s.k], value:val(s, i)});
    patches.push({path:['trainerData', 'mode'], value:val(ED.SET_TRAINER[0], i)}, {path:['telemetrySensors', rnd(10), 'logs'], value:String(rnd(2))});
    const x = Object.assign({}, ED.TIMER0); for (const s of ED.SET_TIMER) x[s.k] = val(s, i); sections.timers = {[rnd(3)]:x};
  }
  return {sections, patches};
}
function makeRadio(k){
  const i = Math.floor(k / 2), patches = [];
  if (k % 2 === 0) for (const s of some(ED.SET_RADIO, i, 1 + rnd(5))) patches.push({path:[s.k], value:val(s, i)});
  else for (let c = 0; c < 4; c++) if (rnd(2)) for (const s of ED.SET_RTRAINER) patches.push({path:['trainer', 'mix', c, s.k], value:val(s, i)});
  if (!patches.length) patches.push({path:['dontPlayHello'], value:'1'});
  return {patches};
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oracle-set-'));
const cases = [];
/* 0.13.0: start-up positions of the switches, model picture and name; names of the switches and pots in radio.yml */
function makeMore(k){
  const patches = [], SWS = ['SA', 'SB', 'SC', 'SD', 'SE'], n3 = () => { const s = val({t:'text', n:3}, k); return s; };
  if (k % 2){ for (const s of SWS.concat(['SF', 'SW1', 'SW6'])) if (rnd(2)) patches.push({path:['switchConfig', s, 'name'], value:n3()}); for (const p of ['P1', 'P2']) if (rnd(2)) patches.push({path:['potsConfig', p, 'name'], value:n3()}); return {radio:true, patches:patches.length ? patches : [{path:['switchConfig', 'SA', 'name'], value:'ARM'}]}; }
  for (const s of SWS) if (rnd(3)) patches.push({path:['switchWarning', s, 'pos'], value:pick(ED.SWARN)});
  if (!rnd(3)) patches.push({path:['header', 'bitmap'], value:pick(['', 'a.png', 'Photo_1234.png', 'Air 75.bmp'])}); if (!rnd(4)) patches.push({path:['header', 'name'], value:val({t:'text', n:15}, k) || 'A'});
  return {patches:patches.length ? patches : [{path:['switchWarning', 'SA', 'pos'], value:'none'}], sections:{}};
}
const N = +nModel + +nRadio + +nMore;
let bad = 0;
for (let k = 0; k < N; k++){
  const more = k >= +nModel + +nRadio, ch = more ? makeMore(k - +nModel - +nRadio) : k >= +nModel ? makeRadio(k - +nModel) : makeModel(k), isRadio = more ? !!ch.radio : k >= +nModel; delete ch.radio;
  const r = isRadio ? ED.applyRadio(radio, ch.patches, {board:'tx15'}) : ED.apply(text, [], {board:'tx15', sections:ch.sections, patches:ch.patches});
  if (!r.ok){ console.error('editor refused case', k, JSON.stringify(ch), JSON.stringify(r.issues)); process.exit(1); }
  const f = path.join(dir, 'm.yml'), w = path.join(dir, 'w.yml'); fs.writeFileSync(f, r.text, 'latin1');
  const lines = isRadio ? ['radio ' + f, 'writeradio ' + w] : ['radio ' + path.join(FX, RADIO), 'model ' + f, 'write ' + w];
  fs.writeFileSync(path.join(dir, 's.txt'), lines.join('\n') + '\n');
  cp.execFileSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:path.join(dir, 's.txt'), ORACLE_OUT:'/dev/null'}), stdio:'ignore'});
  if (!fs.readFileSync(f).equals(fs.readFileSync(w))){ bad++; if (bad < 6) console.error('firmware writes case', k, 'differently:', JSON.stringify(ch)); }
  cases.push(Object.assign({kind:isRadio ? 'radio' : 'model', sha:crypto.createHash('sha256').update(r.text, 'latin1').digest('hex').slice(0, 20)}, ch));
}
console.log(cases.length + ' changes, written back identical by the firmware: ' + (cases.length - bad) + ', different: ' + bad);
if (bad) process.exit(1);
fs.writeFileSync(path.join(FX, 'settings_reference.json.gz'), zlib.gzipSync(JSON.stringify({firmware:'EdgeTX 2.12.5 (TX15), native build of its sources', model:MODEL, radio:RADIO, cases}), {level:9}));
console.log('written test/fixtures/settings_reference.json.gz');
fs.rmSync(dir, {recursive:true, force:true});
