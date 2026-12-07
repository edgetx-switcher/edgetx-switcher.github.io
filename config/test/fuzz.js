const {REF, FIXT} = require('./paths.js');
const U = require('../src/core.js'); const fs = require('fs');
const d = REF + 'SCRIPTS/SWPAGE/';
const files = [d + 'TinyWhoop.txt', d + 'LANG/EN/MODEL_EXAMPLE.txt', d + 'LANG/DE/MODEL_EXAMPLE.txt'];
let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
const pick = a => a[rnd(a.length)];
let bad = 0, runs = 0;
for (let it = 0; it < 3000; it++){
  const c = U.parse(fs.readFileSync(pick(files), 'utf8'));
  for (let k = 0; k < 1 + rnd(6); k++){
    const secs = [...c.pages, c.footer, c.global].filter(Boolean); const sec = pick(secs);
    const op = rnd(12), n = 1 + rnd(6);
    if (op === 0) { const b = sec.btn[n]; if (b && b.kind === 'def') b.txt = pick(['A', 'LONGTEXT', '', 'X_1']); }
    else if (op === 1) { sec.btn[n] = U.newBtn(n); }
    else if (op === 2) { delete sec.btn[n]; }
    else if (op === 3) { sec.btn[n] = {kind:'none', pre:[], cm:''}; }
    else if (op === 4) { const b = sec.btn[n]; if (b && b.kind === 'def') b.outs.push('L' + (1 + rnd(64))); }
    else if (op === 5) { sec.groups = sec.groups.filter(() => rnd(2)); }
    else if (op === 6) { sec.groups.push({sws:[n], type:pick(['RADIO', 'EXCLUSIVE', 'MOMENTARY']), pre:[], cm:''}); }
    else if (op === 7) { c.general.kv[pick(['MUTE', 'HIGHLIGHT', 'LED_OFF', 'EMPTY_TEXT'])] = {v:pick(['SA-', 'FILL', 'RED', 'X']), pre:[], cm:''}; }
    else if (op === 8) { delete c.general.kv[pick(Object.keys(c.general.kv))]; }
    else if (op === 9 && c.status) { const ks = Object.keys(c.status.cells); const cell = c.status.cells[pick(ks)]; if (cell) cell.vals.push({v:String(rnd(200) - 100), ann:'', txt:'T', disp:'FILL', color:'RED', blink:'', x:[], pre:[], cm:''}); }
    else if (op === 10) { c.pages.splice(rnd(c.pages.length), 0, U.newPage('NEW', 6)); }
    else if (op === 11) { const b = sec.btn[n]; if (b && b.kind === 'def') b.cm = rnd(2) ? '# note' : ''; }
  }
  runs++;
  const t = U.serialize(c);
  if (U.semantic(U.parse(t)) !== U.semantic(c)){ bad++; if (bad < 3){ const a = JSON.parse(U.semantic(c)), b = JSON.parse(U.semantic(U.parse(t))); for (const k in a) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) console.log('diff in', k, JSON.stringify(a[k]).slice(0, 300), '\n vs', JSON.stringify(b[k]).slice(0, 300)); } }
  if (U.serialize(U.parse(t)) !== t) { bad++; if (bad < 3) console.log('not stable'); }
}
console.log(runs, 'random edit sessions,', bad ? bad + ' problems' : 'all faithful');
if (bad) process.exit(1);
