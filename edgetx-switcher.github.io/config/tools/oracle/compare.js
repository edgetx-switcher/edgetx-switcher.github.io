/* Same scenarios played by the firmware (EdgeTX compiled from its sources, zz_oracle.cpp) and by src/modelsim.js:
   every dump must be identical (32 outputs, 64 logical switches, flight mode, 15 global variables).
   node tools/oracle/compare.js <gtests-radio> <model.yml> <radio.yml> [scenarios=50] [seed=1] [steps per scenario=60] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const MS = require('../../src/modelsim.js');
const [bin, model, radio, nScen = '50', seed0 = '1', len = '60'] = process.argv.slice(2);
let seed = +seed0 >>> 0;
const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
const mt = fs.readFileSync(model, 'latin1'), rt = fs.readFileSync(radio, 'latin1');
const probe = MS.create(mt, rt), M = probe.model;
const nAna = 4 + M.pots.length, nSw = M.swNames.length;
const VALS = [-1024, -1000, -980, -973, -500, -100, -1, 0, 1, 100, 512, 980, 1000, 1024];
function scenario(){
  const lines = ['reset'];
  for (let i = 0; i < +len; i++){
    const a = rnd(10);
    if (a < 4) lines.push('ana ' + rnd(nAna) + ' ' + (rnd(3) ? VALS[rnd(VALS.length)] : rnd(2049) - 1024));
    else if (a < 8){ const s = rnd(nSw); if (M.isFs[s]) lines.push('fs ' + s + ' ' + rnd(2)); else lines.push('sw ' + s + ' ' + (rnd(3) - 1)); }
    else if (a < 9) lines.push('trim ' + rnd(9) + ' ' + rnd(4) + ' ' + (rnd(257) - 128));
    lines.push('step ' + [1, 1, 2, 5, 10, 15, 20, 35][rnd(8)]);
    lines.push('dump');
  }
  return lines;
}
function runJs(lines){
  const out = []; let s;
  for (const l of lines){
    const p = l.split(' ');
    switch (p[0]){
      case 'reset': s = MS.create(mt, rt); break;
      case 'ana': s.setAnalog(+p[1], +p[2]); break;
      case 'sw': s.setSwitch(+p[1], +p[2] + 1); break;
      case 'fs': s.setFs(+p[1], +p[2]); break;
      case 'trim': s.setTrim(+p[1], +p[2], +p[3]); break;
      case 'step': s.step(+p[1]); break;
      case 'dump': { const st = s.state(); out.push('D fm=' + st.fm + ' ch=' + st.out.join(',') + ' ls=' + st.ls.map(x => x ? 1 : 0).join('') + ' gv=' + st.gv.join(',')); break; }
    }
  }
  return out;
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oracle-'));
let bad = 0, dumps = 0;
for (let k = 0; k < +nScen; k++){
  const lines = scenario();
  const f = path.join(dir, 's' + k + '.txt');
  fs.writeFileSync(f, ['radio ' + path.resolve(radio), 'model ' + path.resolve(model)].concat(lines).join('\n') + '\n');
  const r = cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:f, ORACLE_OUT:f + '.out'}), encoding:'utf8'});
  if (r.status !== 0){ console.log('firmware run failed', r.stderr.slice(-500)); process.exit(2); }
  const ref = fs.readFileSync(f + '.out', 'utf8').trim().split('\n'), got = runJs(lines);
  dumps += ref.length;
  for (let i = 0; i < ref.length; i++) if (ref[i] !== got[i]){
    bad++;
    if (bad <= 3){
      console.log('DIFF scenario ' + k + ' dump ' + i + '\n  firmware ' + ref[i] + '\n  engine   ' + got[i]);
      const cmds = lines.slice(0, lines.indexOf('dump', 0) + 1); void cmds;
      fs.copyFileSync(f, path.join(os.tmpdir(), 'oracle_fail_' + k + '.txt'));
    }
    break;
  }
}
console.log((bad ? bad + ' scenario(s) differ' : 'identical') + ' — ' + nScen + ' scenarios, ' + dumps + ' states compared, ' + path.basename(model));
process.exit(bad ? 1 : 0);
