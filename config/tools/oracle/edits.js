/* Checks the logical switch editor (src/modeledit.js) against the firmware itself, and records the result into
   test/fixtures/edit_reference.json.gz. For seeded random changes covering every choice the editor offers
   (every type, source, switch, time, value limits, "and only if", delay, duration, persistent, delete, add, several at once):
   1. the editor writes the changed TinyWhoop model;
   2. the firmware (EdgeTX compiled from its sources with zz_oracle.cpp) reads it and writes it back with the radio's own
      writer: both files must be identical to the byte (so the radio reads exactly what the editor wrote);
   3. the firmware runs a short random scenario with the changed model; test/modelsim.js replays it with src/modelsim.js.
   test/modeledit.js replays every change on each test run (GitHub included) and checks the editor still writes the same bytes.
   Then whole sections (mixes, inputs and their names, outputs, curves) changed as the editor changes them: a channel's
   mixes, an input's lines, outputs, curves (the shared pool of points), every field and its limits.
   Then special functions (0.9.9): every type the radio offers, each parameter at its limits, enabled or not, every repeat.
   node tools/oracle/edits.js <gtests-radio> [logical switch cases=1200] [section cases=600] [special function cases=400] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), zlib = require('zlib'), crypto = require('crypto');
const ED = require('../../src/modeledit.js'), MR = require('../../src/modelread.js'), MS = require('../../src/modelsim.js');
const [bin, nCases = '1200', nSec = '600', nSf = '400'] = process.argv.slice(2);
if (!bin){ console.error('usage: node tools/oracle/edits.js <gtests-radio> [cases]'); process.exit(2); }
const FX = path.join(__dirname, '..', '..', 'test', 'fixtures');
const MODEL = 'tinywhoop_20261213.yml', RADIO = 'radio_20261213.yml';
const text = fs.readFileSync(path.join(FX, MODEL), 'latin1'), radio = fs.readFileSync(path.join(FX, RADIO), 'latin1');
const o = MR.build(text, radio);
let seed = 20261214;
const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
const pick = (a) => a[rnd(a.length)];
const SRC = ED.srcTokens(o).map(x => x.tok), SW = ED.swTokens(o, false).map(x => x.tok), SWN = ED.swTokens(o, true).map(x => x.tok);
const TIMES = ED.TIMES, POS = TIMES.filter(x => x > 0);
const inv = (x, can) => (can && x !== 'NONE' && !rnd(4) ? '!' : '') + x;
const OFS = ['FUNC_VEQUAL', 'FUNC_VALMOSTEQUAL', 'FUNC_VPOS', 'FUNC_VNEG', 'FUNC_APOS', 'FUNC_ANEG'];
function value(a){ const [lo, hi] = ED.valueRange(a); return String(pick([lo, hi, 0, -1, 1, lo + 1, hi - 1, rnd(hi - lo + 1) + lo, rnd(hi - lo + 1) + lo])); }
function extras(ls){
  ls.andsw = rnd(2) ? 'NONE' : inv(pick(SW), true);
  ls.delay = pick([0, 0, 0, 1, 5, 10, 254, 255, rnd(256)]); ls.duration = pick([0, 0, 0, 1, 5, 10, 254, 255, rnd(256)]);
  return ls;
}
/* the k-th case: walks every choice in turn, then random ones */
function make(k){
  const fam = ['ofs', 'comp', 'bool', 'sticky', 'edge', 'timer', 'diff'][k % 7], i = Math.floor(k / 7);
  let ls;
  if (fam === 'ofs'){ const a = i < SRC.length ? SRC[i] : pick(SRC); ls = {func:OFS[i % OFS.length], a:inv(a, true), b:value(a)}; }
  else if (fam === 'comp') ls = {func:pick(['FUNC_EQUAL', 'FUNC_GREATER', 'FUNC_LESS']), a:inv(i < SRC.length ? SRC[i] : pick(SRC), true), b:inv(pick(SRC), true)};
  else if (fam === 'bool') ls = {func:pick(['FUNC_AND', 'FUNC_OR', 'FUNC_XOR']), a:inv(i < SW.length ? SW[i] : pick(SW), true), b:inv(pick(SW), true)};
  else if (fam === 'sticky') ls = {func:'FUNC_STICKY', a:inv(i < SWN.length ? SWN[i] : pick(SWN), true), b:inv(pick(SWN), true), persist:!!rnd(2), state:false};
  else if (fam === 'edge'){ const b = i < TIMES.length ? TIMES[i] : pick(TIMES), up = POS.filter(x => x > b);
    ls = {func:'FUNC_EDGE', a:inv(pick(SW), true), b:String(b), c:!up.length || rnd(3) === 0 ? pick(['-', '<']) : String(pick(up))}; }
  else if (fam === 'timer') ls = {func:'FUNC_TIMER', a:String(i < POS.length ? POS[i] : pick(POS)), b:String(pick(POS))};
  else { const a = i < SRC.length ? SRC[i] : pick(SRC); ls = {func:pick(['FUNC_DIFFEGREATER', 'FUNC_ADIFFEGREATER']), a, b:String(pick([-100, 100, 0, 1, -1, rnd(201) - 100]))}; }
  extras(ls);
  const changes = [{n:rnd(64) + 1, ls}];
  const r = rnd(10);
  if (r === 0) changes.push({n:pick(o.ls.map(l => l.n)), ls:null});                         /* and a delete */
  else if (r === 1) changes.push({n:rnd(64) + 1, ls:extras({func:'FUNC_VPOS', a:'Thr', b:'50'})}); /* two at once */
  return changes.filter((c, j) => changes.findIndex(d => d.n === c.n) === j);
}

/* ---------- whole sections ---------- */
const Yy = require('../../src/etxyaml.js'), base = Yy.obj(Yy.parse(text).root);
const NAMECH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 _-.+';
const name = (max) => { if (rnd(3) === 0) return ''; let s2 = ''; const n = 1 + rnd(max); for (let i = 0; i < n; i++) s2 += NAMECH[rnd(NAMECH.length)]; return s2; };
const gv = () => (rnd(2) ? '' : '!') + 'gv(' + rnd(15) + ')';
const numOrGv = (lim) => rnd(6) === 0 ? gv() : String(pick([-lim, lim, 0, 100, -100, rnd(2 * lim + 1) - lim]));
const fmBits = () => rnd(3) ? '000000000' : [...Array(9)].map(() => rnd(4) === 0 ? '1' : '0').join('');
function curveRef(){
  const ty = rnd(5);
  if (ty === 4) return {type:'0', value:'0'};
  if (ty === 0 || ty === 1) return {type:String(ty), value:rnd(5) === 0 ? gv() : String(rnd(201) - 100)};
  if (ty === 2) return {type:'2', value:String(1 + rnd(6))};
  return {type:'3', value:String((rnd(2) ? 1 : -1) * (1 + rnd(32)))};
}
const srcT = () => inv(pick(SRC), true);
function mixLine(ch){
  return {destCh:String(ch), srcRaw:srcT(), carryTrim:String(rnd(2)), mixWarn:String(rnd(4)), mltpx:pick(['ADD', 'MUL', 'REPL']), delayPrec:String(rnd(2)), speedPrec:String(rnd(2)),
    flightModes:fmBits(), weight:numOrGv(500), offset:numOrGv(500), swtch:rnd(2) ? 'NONE' : inv(pick(SW), true), curve:curveRef(),
    delayUp:String(rnd(3) ? 0 : rnd(251)), delayDown:String(rnd(3) ? 0 : rnd(251)), speedUp:String(rnd(3) ? 0 : rnd(251)), speedDown:String(rnd(3) ? 0 : rnd(251)), name:name(6)};
}
function inLine(n){
  return {mode:String(1 + rnd(3)), scale:'0', trimSource:String(1 - rnd(6)), srcRaw:srcT(), weight:numOrGv(100), offset:numOrGv(100), swtch:rnd(2) ? 'NONE' : inv(pick(SW), true),
    curve:curveRef(), chn:String(n), flightModes:fmBits(), name:name(6)};
}
const byKey = (list, key) => list.map((x, i) => ({x, i})).sort((a, b) => (+a.x[key] - +b.x[key]) || (a.i - b.i)).map(e => e.x);
/* flight modes: trims (own / another mode's trim, added or not / 3 positions / off), name, switch, fades, global
   variable values (own value, or the value of another flight mode: 1025 + its rank among the other modes) */
function fmData(i){
  const trim = {};
  for (let t = 0; t < 8; t++){
    if (rnd(3) === 0) continue;
    let mode;
    const r = rnd(6);
    if (r === 0) mode = 31; else if (r === 1) mode = 18;
    else if (i === 0) mode = 0;
    else { do { mode = rnd(18); } while ((mode & 1) && (mode >> 1) === i); }
    trim[t] = {value:String(pick([0, 0, 1, -1, 128, -128, 512, -512, rnd(1025) - 512])), mode:String(mode)};
  }
  const gvars = {};
  for (let g = 0; g < 15; g++){
    const r = rnd(5);
    if (r === 0) continue;   /* default: 0 in FM0, the value of FM0 in the others */
    gvars[g] = {val:String(i > 0 && r === 1 ? 1025 + rnd(8) : pick([0, 1, -1, 1024, -1024, 100, -100, rnd(2049) - 1024]))};
  }
  return {trim, name:name(10), swtch:i === 0 || rnd(3) === 0 ? 'NONE' : inv(pick(SW), true), fadeIn:String(rnd(3) ? 0 : rnd(251)), fadeOut:String(rnd(3) ? 0 : rnd(251)), gvars};
}
function makeSec(k){
  const kind = k % 7, secs = {};
  if (kind === 5){   /* flight modes: one to three of them set again, or removed */
    const fmd = JSON.parse(JSON.stringify(base.flightModeData || {}));
    for (let j = 0; j < 1 + rnd(3); j++){ const i = rnd(3) ? rnd(3) : rnd(9); if (rnd(8) === 0) delete fmd[i]; else fmd[i] = fmData(i); }
    secs.flightModeData = fmd;
  }
  if (kind === 6){   /* global variables: name, range, popup, precision, unit */
    const gvs = JSON.parse(JSON.stringify(base.gvars || {}));
    for (let j = 0; j < 1 + rnd(4); j++){ const g = rnd(15);
      if (rnd(6) === 0){ delete gvs[g]; continue; }
      const lo = rnd(4) ? 0 : rnd(2048), hi = rnd(4) ? 0 : rnd(2048 - lo);
      gvs[g] = {name:name(3), min:String(lo), max:String(hi), popup:String(rnd(2)), prec:String(rnd(2)), unit:String(rnd(2))}; }
    secs.gvars = gvs;
  }
  if (kind === 0 || kind === 4){   /* one channel's mixes replaced (0 to 4 lines) */
    const ch = rnd(3) ? rnd(8) : rnd(32), lines = [...Array(rnd(5))].map(() => mixLine(ch));
    secs.mixData = byKey((base.mixData || []).filter(x => +x.destCh !== ch).concat(lines), 'destCh');
  }
  if (kind === 1 || kind === 4){   /* one input's lines and name */
    const n = rnd(3) ? rnd(6) : rnd(32), lines = [...Array(rnd(4))].map(() => inLine(n));
    secs.expoData = byKey((base.expoData || []).filter(x => +x.chn !== n).concat(lines), 'chn');
    const names = Object.assign({}, base.inputNames || {}); const nm = name(4); if (nm) names[n] = {val:nm}; else delete names[n]; secs.inputNames = names;
  }
  if (kind === 2 || kind === 4){   /* outputs (extended limits: -150 % to 150 %) */
    const lim = Object.assign({}, base.limitData || {});
    for (let j = 0; j < 1 + rnd(4); j++){ const ch = rnd(3) ? rnd(8) : rnd(32);
      lim[ch] = rnd(8) === 0 ? null : {min:String(pick([0, 1000, -500, rnd(1501) - 500])), max:String(pick([0, -1000, 500, rnd(1501) - 1000])), ppmCenter:String(rnd(1001) - 500), offset:String(rnd(2001) - 1000),
        symetrical:String(rnd(2)), revert:String(rnd(2)), curve:String(rnd(4) ? 0 : (rnd(2) ? 1 : -1) * (1 + rnd(4))), name:name(6)};
      if (!lim[ch]) delete lim[ch]; }
    secs.limitData = lim;
  }
  if (kind === 3 || kind === 4){   /* curves: count, type, values, positions, smooth, name */
    const list = ED.curvesFrom(base);
    for (let j = 0; j < 1 + rnd(4); j++){ const i = rnd(3) ? rnd(6) : rnd(32), custom = rnd(2), n = custom ? 3 + rnd(15) : 2 + rnd(16);
      const xs = []; let last = -100; for (let q = 0; q < n - 2; q++){ const room = 100 - (n - 2 - q) - last; const v = last + 1 + rnd(Math.max(1, Math.min(room, 40))); xs.push(Math.min(v, 100 - (n - 2 - q))); last = xs[xs.length - 1]; }
      list[i] = {n:i + 1, type:custom, smooth:rnd(2), count:n, name:name(3), y:[...Array(n)].map(() => rnd(201) - 100), x:xs}; }
    Object.assign(secs, ED.curvesTo(list));
  }
  return secs;
}
/* special functions: one to four set (every type in turn, then random), or removed */
const FCH = 'abcdefghijklmnopqrstuvwxyz0123456789_-';
const fname = () => { let s2 = ''; const n = 1 + rnd(8); for (let i = 0; i < n; i++) s2 += FCH[rnd(FCH.length)]; return s2; };
const SRCF = SRC.filter(x => !/^!/.test(x));
function sfParams(func){
  switch (func){
    case 'OVERRIDE_CHANNEL': return [String(rnd(32)), String(pick([-150, 150, 0, -100, 100, rnd(301) - 150]))];
    case 'TRAINER': return [pick(ED.SF_TRAINER)];
    case 'RESET': return [rnd(4) ? pick(ED.SF_RESET) : String(rnd(3))];
    case 'SET_TIMER': return [pick(['Tmr1', 'Tmr2', 'Tmr3']), String(pick([0, 1, 59, 60, 3599, 32399, rnd(32400)]))];
    case 'ADJUST_GVAR': { const mode = pick(ED.SF_GVMODES), g = String(rnd(15));
      const v = mode === 'Cst' ? String(pick([-1024, 1024, 0, 1, -1, rnd(2049) - 1024])) : mode === 'IncDec' ? String(pick([-2048, 2048, 1, -1, 10, rnd(4097) - 2048])) : mode === 'GVar' ? 'gv(' + rnd(15) + ')' : pick(SRCF);
      return [g, mode, v]; }
    case 'VOLUME': case 'BACKLIGHT': case 'PLAY_VALUE': return [pick(SRCF)];
    case 'PLAY_SOUND': return [pick(ED.SF_SOUNDS)];
    case 'PLAY_TRACK': case 'BACKGND_MUSIC': case 'PLAY_SCRIPT': case 'RGB_LED': return [fname()];
    case 'SET_FAILSAFE': return [pick(['Int', 'Ext'])];
    case 'PUSH_CUST_SWITCH': return [String(rnd(6)), String(pick([0, 1, 255, rnd(256)]))];
    case 'SET_SCREEN': return [String(1 + rnd(10))];
    case 'HAPTIC': return [String(rnd(4))];
    case 'LOGS': return [String(pick([1, 10, 255, 1 + rnd(255)]))];
    default: return [];
  }
}
function sfRepeat(func){
  if (!ED.SF_REPEAT.includes(func)) return null;
  if (func === 'PLAY_SCRIPT' || func === 'RGB_LED') return pick(['On', '1x']);
  return pick(['1x', '!1x', '1', '60', String(1 + rnd(60))]);
}
function makeSf(k){
  const cf = JSON.parse(JSON.stringify(base.customFn || {}));
  for (let j = 0; j < 1 + rnd(4); j++){
    const i = rnd(3) ? rnd(12) : rnd(64);
    if (rnd(10) === 0){ delete cf[i]; continue; }
    const func = j === 0 && k < ED.SF_FUNCS.length * 4 ? ED.SF_FUNCS[k % ED.SF_FUNCS.length] : pick(ED.SF_FUNCS);
    cf[i] = {swtch:inv(pick(SW.concat(['ON', 'ONE'])), true).replace(/^!(ON|ONE)$/, '$1'), func, p:sfParams(func), active:rnd(5) !== 0, repeat:sfRepeat(func)};
  }
  return {customFn:cf};
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oracle-edit-'));
const cases = [], scen = [];   /* one firmware run per change: nothing left over from another model (mixer state, flight mode fades…) */
const N = +nCases + +nSec + +nSf;
for (let k = 0; k < N; k++){
  const sec = k >= +nCases, sf = k >= +nCases + +nSec, changes = sec ? [] : make(k), sections = sf ? makeSf(k - +nCases - +nSec) : sec ? makeSec(k - +nCases) : undefined, r = ED.apply(text, changes, {board:'tx15', sections});
  if (!r.ok){ console.error('editor refused case', k, JSON.stringify(changes), JSON.stringify(r.issues)); process.exit(1); }
  const f = path.join(dir, 'm' + k + '.yml'); fs.writeFileSync(f, r.text, 'latin1');
  const lines = ['radio ' + path.join(FX, RADIO), 'model ' + f, 'write ' + path.join(dir, 'w' + k + '.yml'), 'reset'];
  const M = MS.create(r.text, radio).model, nAna = 4 + M.pots.length, nSw = M.swNames.length, steps = [];
  for (let s = 0; s < 6; s++){
    const a = rnd(3);
    if (a === 0) steps.push('ana ' + rnd(nAna) + ' ' + (rnd(2049) - 1024));
    else { const w = rnd(nSw); steps.push(M.isFs[w] ? 'fs ' + w + ' ' + rnd(2) : 'sw ' + w + ' ' + (rnd(3) - 1)); }
    steps.push('step ' + pick([1, 3, 10, 25, 60]), 'dump');
  }
  lines.push(...steps); scen.push(lines);
  cases.push({changes, sections, sha:crypto.createHash('sha256').update(r.text, 'latin1').digest('hex').slice(0, 20), steps});
}
const dumps = [];
scen.forEach((lines, k) => {
  fs.writeFileSync(path.join(dir, 's.txt'), lines.join('\n') + '\n');
  cp.execFileSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:path.join(dir, 's.txt'), ORACLE_OUT:path.join(dir, 'out.txt')}), stdio:'ignore'});
  dumps.push(...fs.readFileSync(path.join(dir, 'out.txt'), 'utf8').trim().split('\n'));
});
let bad = 0, d = 0;
for (let k = 0; k < cases.length; k++){
  const a = fs.readFileSync(path.join(dir, 'm' + k + '.yml')), b = fs.readFileSync(path.join(dir, 'w' + k + '.yml'));
  if (!a.equals(b)){ bad++; if (bad < 6) console.error('firmware writes case', k, 'differently:', JSON.stringify(cases[k].changes)); }
  cases[k].dumps = dumps.slice(d, d + 6); d += 6;
}
if (d !== dumps.length) { console.error('dump count', d, dumps.length); process.exit(1); }
console.log(cases.length + ' changes, written back identical by the firmware: ' + (cases.length - bad) + ', different: ' + bad);
if (bad) process.exit(1);
const out = {firmware:'EdgeTX 2.12.5 (TX15), native build of its sources', model:MODEL, radio:RADIO, step:'10 ms', cases};
fs.writeFileSync(path.join(FX, 'edit_reference.json.gz'), zlib.gzipSync(JSON.stringify(out), {level:9}));
console.log('written test/fixtures/edit_reference.json.gz');
fs.rmSync(dir, {recursive:true, force:true});
