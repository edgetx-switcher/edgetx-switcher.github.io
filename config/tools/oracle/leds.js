/* Records the colour of each LED around the sticks, cycle by cycle, as EdgeTX (compiled from its sources with
   zz_oracle.cpp) computes them with its own Lua engine, into test/fixtures/led_reference.json.gz. test/led.js replays the
   same scenarios with src/led.js on every test run, without the firmware build.
   node tools/oracle/leds.js <gtests-radio> [random runs=60] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), zlib = require('zlib');
const MS = require('../../src/modelsim.js'), DATA = require('../../src/leddata.js');
const [bin, nRand = '60'] = process.argv.slice(2);
const FX = path.join(__dirname, '..', '..', 'test', 'fixtures'), MODEL = 'tinywhoop_20261213.yml', RADIOS = ['radio_20261213.yml', 'sim_radio_mode1.yml', 'sim_radio_mode4.yml'];
let seed = 20261224; const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
/* two scripts written for the test: what getValue gives, and a script that stops on an error while another goes on */
const OWN = {
  probe:`local n = {'rud','ele','thr','ail','s1','s2','sa','sb','sc','sd','ch1','ch3','ch5','ls1','ls10','gvar1','gvar2'}
local function run() for i, x in ipairs(n) do local v = math.floor(getValue(x)) + 2048 setRGBLedColor(i - 1, v >> 8, v, getStickMode()) end applyRGBLedColors() end
return {run = run, background = run}`,
  fails:`local k = 0
local function run() k = k + 1 if k > 5 then local x = nil + 1 end for i = 0, 4 do setRGBLedColor(i, 9, k, 200) end applyRGBLedColors() end
return {run = run}`,
  back:`shared = (shared or 0)
local function init() shared = shared + 10 end
local function run() shared = shared + 1 setRGBLedColor(3, shared, 1, 1) applyRGBLedColors() end
local function background() shared = shared + 2 setRGBLedColor(4, 2, shared, 2) applyRGBLedColors() end
return {run = run, init = init, background = background}`};
const TEXT = Object.assign({}, DATA.scripts, OWN), names = Object.keys(DATA.scripts);
const sfs = (l) => 'customFn: \r\n' + l.map((f, i) => '   ' + (f.at === undefined ? i : f.at) + ':\r\n      swtch: "' + f.sw + '"\r\n      func: RGB_LED\r\n      def: "' + f.name + ',' + (f.off ? 0 : 1) + ',' + (f.once ? '1x' : 'On') + '"\r\n').join('');
const cut = (tx) => tx.replace(/^customFn:[^\n]*\n(?:[ \t]+[^\n]*\n)*/m, '');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oracle-led-')); fs.mkdirSync(path.join(dir, 'SCRIPTS', 'RGBLED'), {recursive:true});
for (const [k, v] of Object.entries(TEXT)) fs.writeFileSync(path.join(dir, 'SCRIPTS', 'RGBLED', k + '.lua'), v);
const runs = [], SW = ['ON', 'SA0', 'SA2', 'SB1', 'SB2', 'SC2', '!SC0', 'SD2', 'L10', 'L11', 'L12'];
for (const n of names) runs.push({radio:0, fns:[{name:n, sw:'ON'}], n:n === 'rainbw' || n === 'flow' || n === 'rgbLop' ? 160 : 70});
for (const r of [0, 1, 2]) runs.push({radio:r, fns:[{name:'gimbal', sw:'ON'}], n:80}, {radio:r, fns:[{name:'probe', sw:'ON'}], n:80});
runs.push({radio:0, fns:[{name:'rainbw', sw:'ON'}, {name:'red', sw:'SA2'}, {name:'orange', sw:'SB2'}, {name:'green', sw:'SC2'}], n:160});
runs.push({radio:0, fns:[{name:'fails', sw:'ON'}, {name:'blue', sw:'SA2'}], n:60}, {radio:0, fns:[{name:'back', sw:'SA2'}, {name:'back', sw:'SB2', once:true}, {name:'back', sw:'ON', off:true}], n:120});
for (let k = 0; k < +nRand; k++){ const all = names.concat('probe', 'fails', 'back'), mk = () => ({name:all[rnd(all.length)], sw:SW[rnd(SW.length)], once:rnd(5) === 0, off:rnd(9) === 0}); runs.push({radio:rnd(3), fns:Array.from({length:1 + rnd(4)}, mk), glob:rnd(3) === 0 ? [mk()] : [], n:60}); }
/* a function "1x" runs once each time its switch comes on */
runs.push({radio:0, fns:[{name:'back', sw:'SA2', once:true}], n:40, plan:[2, 0, 2, 1, 0, 2, 0].map(p => [[['sw', 0, p]], 5 + p])});
const out = {firmware:'EdgeTX 2.12.5 (TX15), native build of its sources', scripts:OWN, model:MODEL, runs:[]};
runs.forEach((R, idx) => {
  const model = cut(fs.readFileSync(path.join(FX, MODEL), 'latin1')) + sfs(R.fns), radio = cut(fs.readFileSync(path.join(FX, RADIOS[R.radio]), 'latin1')) + (R.glob && R.glob.length ? sfs(R.glob) : '');
  const mp = path.join(dir, 'm' + idx + '.yml'), rp = path.join(dir, 'r' + idx + '.yml'), sp = path.join(dir, 's.txt'), op = path.join(dir, 'o.txt'); fs.writeFileSync(mp, model, 'latin1'); fs.writeFileSync(rp, radio, 'latin1');
  const M = MS.create(model, radio).model, steps = []; let left = R.n; const lines = ['sd ' + dir, 'radio ' + rp, 'model ' + mp, 'reset', 'step 1', 'leds'];
  if (R.plan){ for (const [acts, n] of R.plan){ for (const a of acts) lines.push('sw ' + a[1] + ' ' + (a[2] - 1)); lines.push('led ' + n); steps.push([acts, n]); } left = 0; }
  const first = []; if (!R.plan && rnd(2)) first.push(['ana', rnd(4), [-1024, 1024, 300][rnd(3)]]);
  while (left > 0){
    const acts = left === R.n ? first : []; const n = Math.min(left, 5 + rnd(12)); left -= n;
    if (left !== R.n - n) for (let k = 0; k <= rnd(3); k++){ const sw = [0, 1, 2, 3].map(i => i).filter(i => M.swType[i] !== 'NONE'); if (rnd(2)) acts.push(['ana', rnd(4 + M.pots.length), [-1024, -700, -300, -1, 0, 1, 250, 511, 900, 1024][rnd(10)]]); else acts.push(['sw', sw[rnd(sw.length)], rnd(3)]); }
    for (const a of acts) lines.push(a[0] === 'sw' ? 'sw ' + a[1] + ' ' + (a[2] - 1) : a.join(' ')); lines.push('led ' + n); steps.push([acts, n]);
  }
  fs.writeFileSync(sp, lines.join('\n') + '\n'); const p = cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:sp, ORACLE_OUT:op}), encoding:'utf8'}); if (p.status) { console.error(p.stdout.slice(-600), p.stderr.slice(-600)); process.exit(1); }
  const o = fs.readFileSync(op, 'utf8').trim().split('\n'), t0 = +o.find(x => x[0] === 'T').slice(2), rows = o.filter(x => x[0] === 'L').map(x => x.slice(2)), pk = []; for (const r of rows){ const l = pk[pk.length - 1]; if (l && l[1] === r) l[0]++; else pk.push([1, r]); }
  out.runs.push({radio:RADIOS[R.radio], fns:R.fns, glob:R.glob || [], t0, steps, led:pk});
});
fs.rmSync(dir, {recursive:true}); const js = JSON.stringify(out); fs.writeFileSync(path.join(FX, 'led_reference.json.gz'), zlib.gzipSync(js, {level:9}));
console.log(out.runs.length + ' runs, ' + out.runs.reduce((n, r) => n + r.steps.reduce((a, s) => a + s[1], 0), 0) + ' cycles, ' + fs.statSync(path.join(FX, 'led_reference.json.gz')).size + ' bytes');
