/* Checks the links between buttons and channels (src/links.js) against the firmware itself: seeded buttons files and
   models, every control linked to a channel, each of its states applied as the EdgeTX Switcher script does
   (setStickySwitch, model.setGlobalVariable), at three throttle positions. The channel sent by the firmware must be the
   value asked in the editor. test/channels.js does the same with the engine at each test run.
   node tools/oracle/links.js <gtests-radio> [cases=60] */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const {make, RADIO, LK} = require('../../test/linkcases.js');
const [bin, nCase = '60'] = process.argv.slice(2); if (!bin){ console.error('usage: node tools/oracle/links.js <gtests-radio> [cases]'); process.exit(2); }
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'orlink-')); fs.writeFileSync(path.join(dir, 'radio.yml'), RADIO, 'latin1');
let bad = 0, n = 0;
for (let k = 1; k <= +nCase; k++){
  const c = make(k), want = [], lines = ['radio ' + dir + '/radio.yml', 'model ' + dir + '/m.yml', 'reset', 'step 25'];
  fs.writeFileSync(path.join(dir, 'm.yml'), c.model, 'latin1');
  for (const x of c.links) for (let s = x.v.none === null ? 0 : -1; s < x.u.states.length; s++) for (const thr of [-1024, 1024]){
    const o = LK.outsAt(x.u, s); lines.push('ana 2 ' + thr);
    for (const [l, on] of Object.entries(o.ls)) lines.push('sticky ' + (l - 1) + ' ' + (on ? 1 : 0)); for (const [g, v] of Object.entries(o.gv)) lines.push('gvset ' + (g - 1) + ' 0 ' + v);
    lines.push('step 15', 'dump'); want.push({x, s, v:s < 0 ? x.v.none : x.v.values[s]});
  }
  const f = path.join(dir, 's.txt'); fs.writeFileSync(f, lines.join('\n') + '\n');
  const r = cp.spawnSync(bin, ['--gtest_filter=Oracle.Run'], {env:Object.assign({}, process.env, {ORACLE_SCEN:f, ORACLE_OUT:f + '.out'}), encoding:'utf8'});
  if (r.status !== 0){ console.log('firmware run failed', r.stderr.slice(-500)); process.exit(2); }
  const got = fs.readFileSync(f + '.out', 'utf8').trim().split('\n');
  want.forEach((w, i) => { n++; const v = +/ch=([-\d,]+)/.exec(got[i])[1].split(',')[w.x.ch], t = w.v * 1024 / 100; if (Math.abs(v - t) > 1.5){ bad++; if (bad < 12) console.log('DIFF case ' + k, w.x.u.id, 'CH' + (w.x.ch + 1), 'state', w.s, 'asked', w.v + ' %', 'firmware', v); } });
}
console.log(bad ? bad + ' DIFFERENCE(S) / ' + n : 'links: ' + n + ' values asked in the editor, all sent by the firmware');
process.exit(bad ? 1 : 0);
