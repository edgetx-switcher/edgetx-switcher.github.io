const {REF, FIXT} = require('./paths.js');
const S = require('../src/core.js'); const fs = require('fs');
const files = [REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', ...fs.readdirSync(REF + 'SCRIPTS/SWPAGE/LANG').map(l => REF + 'SCRIPTS/SWPAGE/LANG/' + l + '/MODEL_EXAMPLE.txt')];
let bad = 0;
for (const f of files){
  const t = fs.readFileSync(f, 'utf8'); const c = S.parse(t); const o = S.serialize(c);
  const same = o === t.replace(/^﻿/, '');
  if (!same){ bad++; const a = t.split('\n'), b = o.split('\n'); for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]){ console.log(f, 'line', i + 1, '\n  <', JSON.stringify(a[i]), '\n  >', JSON.stringify(b[i])); break; } }
  const c2 = S.parse(o); if (S.semantic(c2) !== S.semantic(c)) { console.log('SEMANTIC DIFF', f); bad++; }
}
console.log(files.length + ' files, ' + (bad ? bad + ' problem(s)' : 'all byte-identical'));
if (bad) process.exit(1);
// edit one value and check only that line changes
const t = fs.readFileSync(files[0], 'utf8'); const c = S.parse(t);
c.general.kv.MUTE.v = 'SA-'; c.pages[0].btn[2].txt = 'MOT_50%';
const o = S.serialize(c); const a = t.split('\n'), b = o.split('\n'); let n = 0;
for (let i = 0; i < a.length; i++) if (a[i] !== b[i]){ n++; console.log('changed:', JSON.stringify(a[i]), '\n     ->', JSON.stringify(b[i])); }
console.log(n, 'line(s) changed, total lines', a.length, b.length);
if (n !== 2 || a.length !== b.length) process.exit(1);
