const {REF, FIXT} = require('./paths.js');
const U = require('../src/core.js'); const fs = require('fs');
const app = fs.readFileSync('src/app.js', 'utf8');
const grab = (name) => { const i = app.indexOf('function ' + name + '('); let d = 0, j = app.indexOf('{', i); for (let k = j; k < app.length; k++){ if (app[k] === '{') d++; else if (app[k] === '}'){ d--; if (!d) return app.slice(i, k + 1); } } };
const t = (k) => k; const toast = () => {};
const opt = (b, k) => (b.opts || []).find(o => o.k === k);
function setOpt(b, k, v){ b.opts = b.opts || []; const i = b.opts.findIndex(o => o.k === k); if (v === null || v === undefined || v === false || v === ''){ if (i >= 0) b.opts.splice(i, 1); return; } const o = v === true ? {k} : {k, v}; if (i >= 0) b.opts[i] = o; else b.opts.push(o); }
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
const roles = (sec, isF) => { const r = {}; for (let n = 1; n <= 6; n++) r[n] = U.btnRole(sec, n, isF); return r; };
eval(grab('adaptRoles') + ';' + grab('settleGv') + ';' + grab('regroup') + ';' + grab('removeFromGroup') + ';globalThis.regroup = regroup; globalThis.removeFromGroup = removeFromGroup;');
const c = U.parse(fs.readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8'));
const sec = c.pages[1];
console.log(sec.groups.map(g => g.sws.join(' ') + ':' + g.type));
regroup(sec, 1, 4, 1, 3);
console.log(sec.groups.map(g => g.sws.join(' ') + ':' + g.type));
const txt = U.serialize(c); const c2 = U.parse(txt);
const a = JSON.parse(U.semantic(c)), b = JSON.parse(U.semantic(c2));
const same = JSON.stringify(a.p[1]) === JSON.stringify(b.p[1]);
console.log(same ? 'page same' : JSON.stringify(a.p[1].g) + '\n' + JSON.stringify(b.p[1].g));
if (!same) process.exit(1);
console.log(txt.split('\n').filter(l => /^GROUP/.test(l)).slice(0, 6));
/* a variable shared by the buttons of a group: whatever the changes of the groups, it never belongs to two of them, and a
   button put back in its group finds its value again (0.21.4) */
const bad = (c) => U.validate(c).filter(i => /(déjà commandée?|already driven)/.test(JSON.stringify(i))), src = fs.readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8');
let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n); };
const fail = (m) => { console.log('FAIL ' + m); process.exit(1); };
{ const c = U.parse(src), p = c.pages[0]; p.groups[0].sws = [1, 2]; if (!bad(c).length) fail('a variable used twice must be seen'); }
for (const type of ['RADIO', 'EXCLUSIVE']){
  const fresh = () => { const c = U.parse(src), p = c.pages[0]; for (const g of p.groups) g.type = type; if (type === 'EXCLUSIVE') for (const b of Object.values(p.btn)) b.outs = (b.outs || []).map(o => /^GV/.test(o) && !o.includes('/') ? o + '/0' : o); return c; };
  const c0 = fresh(), outs = (c) => JSON.stringify([1, 2, 3, 4, 5, 6].map(n => c.pages[0].btn[n].outs)), g0 = c0.pages[0].groups.map(g => g.sws.slice());
  if (!g0.some(g => g.length > 2) || bad(c0).length) fail('the page used here must be right, with a group of three');
  { const c = fresh(), a = g0[0][0], z = g0[0][g0[0].length - 1]; regroup(c.pages[0], a, z, a, z - 1); if (bad(c).length || c.pages[0].btn[z].outs.some(o => /^GV/.test(o))) fail(type + ': the button taken out keeps no variable of the group'); regroup(c.pages[0], a, z - 1, a, z); if (outs(c) !== outs(c0)) fail(type + ': back in the group, its value'); }
  for (let k = 0; k < 400; k++){
    const c = fresh(), log = [];
    for (let i = 0; i < 12; i++){
      const sec = c.pages[0], n = 1 + rnd(6), g = sec.groups[U.groupOf(sec, n)], a = g ? Math.min(...g.sws) : n, z = g ? Math.max(...g.sws) : n;
      if (rnd(4) === 0){ removeFromGroup(sec, n, false); log.push('out ' + n); } else { const s = rnd(2) ? a : Math.max(1, Math.min(z, a + rnd(3) - 1)), e = Math.max(s, Math.min(6, z + rnd(3) - 1)); regroup(sec, a, z, s, e); log.push([a, z, s, e].join()); }
      const x = bad(c); if (x.length) fail(type + ' ' + k + ' ' + log.join(' / ') + ' : ' + JSON.stringify(x[0]));
    }
  }
}
console.log('regroup OK');
