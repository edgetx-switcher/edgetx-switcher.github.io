/* Records what the firmware computes (EdgeTX compiled from its sources with zz_oracle.cpp) for seeded random scenarios,
   into test/fixtures/sim_reference.json.gz. test/modelsim.js then replays them with src/modelsim.js on every test run,
   without needing the firmware build (GitHub included).
   node tools/oracle/record.js <gtests-radio> [scenarios per model and radio=8] [steps=70] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), zlib = require('zlib');
const MS = require('../../src/modelsim.js');
const [bin, nScen = '8', len = '70', mode = ''] = process.argv.slice(2);
const TRIMS = mode === 'trims';   /* trims: the trim buttons pressed, held, released (checkTrims, key repeat) (trims_reference.json.gz) */
const LUA = mode === 'lua';   /* lua: Lua setStickySwitch and model.setGlobalVariable as EdgeTX Switcher does (lua_reference.json.gz) */
const FX = path.join(__dirname, '..', '..', 'test', 'fixtures');
const MODELS = ['tinywhoop_20261213.yml', 'sim_logic.yml', 'sim_mixer.yml', 'sim_thrrev.yml'];
const RADIOS = ['radio_20261213.yml', 'sim_radio_mode1.yml', 'sim_radio_mode4.yml'];
let seed = TRIMS ? 20261222 : LUA ? 20261214 : 20261213;
const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
const pick2 = () => [1025, -1025, 1100, 2000][rnd(4)];
const VALS = [-1024, -1000, -980, -973, -500, -100, -1, 0, 1, 100, 512, 980, 1000, 1024];
/* trims: the same models with every trim step, extended trims, the throttle trim, a trim that moves a global variable,
   and a logical switch that reads trim buttons (changes made to the text of the model, kept with each run) */
const VARIANTS = TRIMS ? [-2, -1, 0, 1, 2].map((inc, i) => [['^trimInc: .*$', 'trimInc: ' + inc], ['^extendedTrims: .*$', 'extendedTrims: ' + (i % 2)], ['^thrTrim: .*$', 'thrTrim: ' + (i === 2 || i === 3 ? 1 : 0)],
  ['^customFn: *$', 'customFn: \r\n   60:\r\n      swtch: "' + (i % 2 ? 'SB2' : 'ON') + '"\r\n      func: ADJUST_GVAR\r\n      def: "2,Src,T' + (1 + i % 4) + ',1"'],
  ['^logicalSw: *$', 'logicalSw: \r\n   63:\r\n      func: FUNC_OR\r\n      def: "TrimRudLeft,TrimThrUp"\r\n      andsw: "NONE"\r\n      lsPersist: 0\r\n      lsState: 0\r\n      delay: 0\r\n      duration: 0']]) : [[]];
const vary = (txt, v) => v.reduce((s, [re, to]) => s.replace(new RegExp(re, 'm'), to), txt);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oracle-rec-'));
const out = {firmware:'EdgeTX 2.12.5 (TX15), native build of its sources', step:'10 ms', runs:[]};
for (const model of MODELS) for (const radio of RADIOS) for (const variant of VARIANTS){
  const M = MS.create(fs.readFileSync(path.join(FX, model), 'latin1'), fs.readFileSync(path.join(FX, radio), 'latin1')).model;
  const nAna = 4 + M.pots.length, nSw = M.swNames.length;
  for (let k = 0; k < +nScen; k++){
    const lines = ['reset'];
    for (let i = 0; i < +len; i++){
      const a = rnd(10);
      if (a < 4) lines.push('ana ' + rnd(nAna) + ' ' + (rnd(3) ? VALS[rnd(VALS.length)] : rnd(2049) - 1024));
      else if (a < 8){ const s = rnd(nSw); lines.push(M.isFs[s] ? 'fs ' + s + ' ' + rnd(2) : 'sw ' + s + ' ' + (rnd(3) - 1)); }
      else if (a < 9) lines.push('trim ' + rnd(9) + ' ' + rnd(4) + ' ' + (rnd(257) - 128));
      if (TRIMS && rnd(3)) lines.push('trimkey ' + rnd(4) + ' ' + rnd(2) + ' ' + rnd(2));
      if (LUA && rnd(2)){
        const st = M.ls.map((l, j) => l.func === 'FUNC_STICKY' ? j : -1).filter(j => j >= 0);
        if (rnd(3) && st.length) for (let q = 0; q < 1 + rnd(3); q++) lines.push('sticky ' + (rnd(5) ? st[rnd(st.length)] : rnd(64)) + ' ' + rnd(2));
        else lines.push('gvset ' + rnd(15) + ' ' + (rnd(3) ? 0 : rnd(9)) + ' ' + (rnd(6) ? rnd(2049) - 1024 : pick2()));
      }
      if (TRIMS) lines.push('stept ' + [1, 2, 9, 20, 45, 70, 150, 300][rnd(8)], 'dump', 'dumpt');
      else lines.push('step ' + [1, 1, 2, 5, 10, 15, 20, 35][rnd(8)], 'dump');
    }
    const f = path.join(dir, 's.txt');
    let mf = path.join(FX, model); if (variant.length){ mf = path.join(dir, 'm.yml'); fs.writeFileSync(mf, vary(fs.readFileSync(path.join(FX, model), 'latin1'), variant), 'latin1'); }
    fs.writeFileSync(f, ['radio ' + path.join(FX, radio), 'model ' + mf].concat(lines).join('\n') + '\n');
    const r = cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:f, ORACLE_OUT:f + '.out'}), encoding:'utf8'});
    if (r.status !== 0){ console.log('firmware run failed', r.stderr.slice(-400)); process.exit(2); }
    out.runs.push({model, radio, variant:variant.length ? variant : undefined, lines, dumps:fs.readFileSync(f + '.out', 'utf8').trim().split('\n')});
  }
}
const gz = zlib.gzipSync(JSON.stringify(out), {level:9});
fs.writeFileSync(path.join(FX, TRIMS ? 'trims_reference.json.gz' : LUA ? 'lua_reference.json.gz' : 'sim_reference.json.gz'), gz);
console.log(out.runs.length + ' scenarios, ' + out.runs.reduce((a, r) => a + r.dumps.length, 0) + ' states recorded, ' + gz.length + ' octets');
