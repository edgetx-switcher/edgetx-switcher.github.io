const {REF, FIXT} = require('./paths.js');
const U = require('../src/core.js'); const fs = require('fs');
const app = fs.readFileSync('src/app.js', 'utf8');
const grab = (name) => { const i = app.indexOf('function ' + name + '('); let d = 0, j = app.indexOf('{', i); for (let k = j; k < app.length; k++){ if (app[k] === '{') d++; else if (app[k] === '}'){ d--; if (!d) return app.slice(i, k + 1); } } };
const t = (k) => k; const toast = () => {};
const opt = (b, k) => (b.opts || []).find(o => o.k === k);
function setOpt(b, k, v){ b.opts = b.opts || []; const i = b.opts.findIndex(o => o.k === k); if (v === null || v === undefined || v === false || v === ''){ if (i >= 0) b.opts.splice(i, 1); return; } const o = v === true ? {k} : {k, v}; if (i >= 0) b.opts[i] = o; else b.opts.push(o); }
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
const roles = (sec, isF) => { const r = {}; for (let n = 1; n <= 6; n++) r[n] = U.btnRole(sec, n, isF); return r; };
const LINKS = require('../src/links.js'), S = {cfg:null}, GX = {on:null}, line = (k) => app.split('\n').find(l => l.startsWith('const ' + k + ' =')).replace('const ', 'var ');
let shared = () => false; const grpShares = (l) => shared(l), freeL = () => { for (let n = 20; ; n++) if (!outBusy('L' + n)) return n; };
eval(line('gvsOf') + ';' + line('outBusy') + ';globalThis.outBusy = outBusy;' + ['grpLs', 'grpRole', 'leaveRole', 'joinRole'].map(grab).join(';') + ';' + grab('adaptRoles') + ';' + grab('settleGv') + ';' + grab('regroup') + ';' + grab('removeFromGroup') + ';globalThis.regroup = regroup; globalThis.removeFromGroup = removeFromGroup;');
const c = S.cfg = U.parse(fs.readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8'));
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
  const fresh = () => { const c = S.cfg = U.parse(src), p = c.pages[0]; for (const g of p.groups) g.type = type; if (type === 'EXCLUSIVE') for (const b of Object.values(p.btn)) b.outs = (b.outs || []).map(o => /^GV/.test(o) && !o.includes('/') ? o + '/0' : o); return c; };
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
/* 0.22.0: the setting belongs to the group. A button that comes in takes it with a value between those already there, a button that
   goes out leaves it, and comes back with its own */
{ const c = S.cfg = U.parse(src), p = c.pages[0], o = (n) => p.btn[n].outs.join(); shared = (l) => l.every(x => [10, 11, 12].includes(x));
  const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) fail(m + ' ' + JSON.stringify(a)); };
  regroup(p, 1, 3, 1, 4); eq([o(3), o(4), o(5)], ['GV1=100,GV2=0', 'GV1=70,GV2=-30', 'L11'], 'PID1 into PWR'); eq(p.btn[4].wasL, 'L10', 'its switch is put aside');
  regroup(p, 1, 4, 1, 3); eq(o(4), '', 'out again: free'); regroup(p, 5, 6, 4, 6); eq(o(4), 'L10', 'back with its own switch');
  regroup(p, 4, 6, 3, 6); eq([o(1), o(2)], ['GV1=60,GV2=-40', 'GV1=80,GV2=-20'], 'the group that loses a button keeps its values, even the smaller one'); if (!/^L\d+$/.test(o(3)) || o(3) === 'L10') fail('PWR3 takes a switch of its own'); if (bad(c).length) fail('valid');
  regroup(p, 1, 2, 1, 1); eq(o(1), 'GV1=60/0,GV2=-40/0', 'split: the first keeps the value'); eq(o(2), '', 'the other one is free');
}
{ const c = S.cfg = U.parse(src), p = c.pages[0]; p.groups = []; for (const n of [1, 2, 3, 4, 5, 6]) p.btn[n].outs = n < 3 ? ['L' + (40 + n)] : []; shared = () => false; regroup(p, 1, 1, 1, 2); if (p.btn[1].outs[0] !== 'L41' || p.btn[2].outs[0] !== 'L42') fail('two buttons grouped keep what they command');
  p.btn[4].outs = ['GV3=60/100']; regroup(p, 4, 4, 4, 5); if (p.btn[5].outs[0] !== 'GV3=100' || p.btn[4].outs[0] !== 'GV3=60') fail('on / off: the second value goes to the button that joins ' + p.btn[5].outs); }
{ const g = (l) => JSON.stringify(LINKS.grow(l)), T = [[[[60, -40], [80, -20], [100, 0]], '[70,-30]'], [[[-100, 0], [0, 0], [100, 0]], '[-50,0]'], [[[100]], '[80]'], [[[0]], 'null'], [[[10, 3], [20, 9], [30, 1]], 'null'], [[[1], [2]], 'null'], [[[10], [90], [20]], '[55]']];
  for (const [a, b] of T) if (g(a) !== b) fail('proposed for ' + JSON.stringify(a) + ': ' + g(a)); }
console.log('regroup OK');
