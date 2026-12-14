/* The logical switch editor (src/modeledit.js):
   - 2850 changes (1400 logical switches, 1050 whole sections: mixes, inputs, outputs, curves, flight modes, global variables; 400 special functions) checked against the firmware itself (tools/oracle/edits.js, EdgeTX 2.12.5 TX15 compiled from its sources):
     the firmware read each changed model and wrote it back identical to the byte; the editor must still write exactly
     those bytes, and the engine (src/modelsim.js) must reproduce the firmware's states with each changed model;
   - the checks done before anything may be saved: incomplete or impossible values refused, nothing else changed,
     each change read back, and a broken writer caught;
   - one change = the lines of that logical switch only; delete; add into a model without logical switches. */
const fs = require('fs'), zlib = require('zlib'), crypto = require('crypto');
const {FIXT} = require('./paths.js');
const ED = require('../src/modeledit.js'), MS = require('../src/modelsim.js'), MR = require('../src/modelread.js'), Y = require('../src/etxyaml.js');
let bad = 0; const ok = (c, w) => { if (!c){ bad++; console.log('FAIL -', w); } else console.log('ok -', w); };
const rd = (f) => fs.readFileSync(FIXT + f, 'latin1');
const TW = rd('tinywhoop_20261213.yml'), RAD = rd('radio_20261213.yml');

/* ---------- against the firmware ---------- */
const ref = JSON.parse(zlib.gunzipSync(fs.readFileSync(FIXT + 'edit_reference.json.gz')));
let same = 0, states = 0, sdiff = 0; const fams = {};
for (const c of ref.cases){
  const r = ED.apply(TW, c.changes, {board:'tx15', sections:c.sections});
  const sha = r.ok ? crypto.createHash('sha256').update(r.text, 'latin1').digest('hex').slice(0, 20) : '';
  if (sha === c.sha) same++; else if (same + 3 > ref.cases.length) console.log('  different bytes:', JSON.stringify(c.changes));
  c.changes.forEach(x => { const f = x.ls ? ED.FAMILY[x.ls.func] : 'delete'; fams[f] = (fams[f] || 0) + 1; });
  for (const k of Object.keys(c.sections || {})) fams[k] = (fams[k] || 0) + 1;
  if (!r.ok) continue;
  let s = null; const got = [];
  for (const l of ['reset'].concat(c.steps)){
    const p = l.split(' ');
    if (p[0] === 'reset') s = MS.create(r.text, RAD);
    else if (p[0] === 'ana') s.setAnalog(+p[1], +p[2]);
    else if (p[0] === 'sw') s.setSwitch(+p[1], +p[2] + 1);
    else if (p[0] === 'fs') s.setFs(+p[1], +p[2]);
    else if (p[0] === 'step') s.step(+p[1]);
    else if (p[0] === 'dump'){ const st = s.state(); got.push('D fm=' + st.fm + ' ch=' + st.out.join(',') + ' ls=' + st.ls.map(x => x ? 1 : 0).join('') + ' gv=' + st.gv.join(',')); }
  }
  c.dumps.forEach((d, i) => { states++; if (d !== got[i]){ sdiff++; if (sdiff <= 3) console.log('  firmware ' + d + '\n  engine   ' + got[i] + '\n  change   ' + JSON.stringify(c.changes)); } });
}
ok(ref.cases.length === 2850 && same === ref.cases.length, same + ' / ' + ref.cases.length + ' changes written exactly as the firmware writes them back (' + Object.entries(fams).map(([k, v]) => k + ' ' + v).join(', ') + ')');
ok(states === 17100 && sdiff === 0, states + ' firmware states with the changed models reproduced exactly by the engine' + (sdiff ? ' (' + sdiff + ' different)' : ''));

/* ---------- flight modes and global variables ---------- */
{
  const o = Y.obj(Y.parse(TW).root);
  let q = ED.apply(TW, [], {board:'tx15', sections:{flightModeData:o.flightModeData, gvars:o.gvars || {}}});
  ok(q.ok && q.text === TW, 'flight modes and global variables written again as they are: file identical');
  const fmd = JSON.parse(JSON.stringify(o.flightModeData));
  fmd[1] = {trim:{}, name:'', swtch:'NONE', fadeIn:'0', fadeOut:'0', gvars:{}};   /* all defaults: FM1 is not written */
  q = ED.apply(TW, [], {board:'tx15', sections:{flightModeData:fmd}});
  ok(q.ok && q.text === TW, 'FM1 with only default values (global variables = FM0): not written, as the firmware does');
  fmd[1] = {trim:{}, name:'Lent', swtch:'SA0', fadeIn:'10', fadeOut:'0', gvars:{0:{val:'1025'}, 1:{val:'50'}}};
  q = ED.apply(TW, [], {board:'tx15', sections:{flightModeData:fmd}});
  const r1 = q.ok ? Y.obj(Y.parse(q.text).root).flightModeData[1] : null;
  ok(r1 && r1.name === 'Lent' && r1.swtch === 'SA0' && r1.gvars && !r1.gvars[0] && r1.gvars[1].val === '50' && !r1.trim, 'FM1 Lent on SA0: GV1 = FM0 not written, GV2 = 50 written, no trim table');
  q = ED.apply(TW, [], {board:'tx15', sections:{gvars:{2:{name:'Vit', min:'924', max:'924', popup:'1', prec:'1', unit:'1'}}}});
  ok(q.ok && /gvars: \r\n   2:\r\n      name: "Vit"\r\n      min: 924\r\n      max: 924\r\n      popup: 1\r\n      prec: 1\r\n      unit: 1\r\n/.test(q.text), 'GV3 Vit, range -100..100, popup, 0.1, %: written as the firmware writes it');
}

/* ---------- one change: only its lines ---------- */
const L16 = {func:'FUNC_VNEG', a:'Thr', b:'-96', andsw:'NONE', delay:0, duration:0};
let r = ED.apply(TW, [{n:16, ls:L16}], {board:'tx15'});
const dl = (a, b) => { const x = a.split('\r\n'), y = b.split('\r\n'); return x.length === y.length ? x.map((l, i) => l !== y[i] ? i : -1).filter(i => i >= 0) : null; };
ok(r.ok && JSON.stringify(dl(TW, r.text)) === '[' + TW.split('\r\n').findIndex(l => l.includes('"Thr,-95"')) + ']' && r.text.includes('def: "Thr,-96"'), 'L16 Thr < -95 to -96: exactly one line of the file changes');
ok(r.changes.length === 1 && r.changes[0].before.b === '-95' && r.changes[0].after.b === '-96' && r.version === '2.12.5' && r.board === 'tx15', 'the change is reported before / after, with the EdgeTX version and radio');
r = ED.apply(TW, [{n:16, ls:{func:'FUNC_VNEG', a:'Thr', b:'-95'}}], {board:'tx15'});
ok(r.ok && r.text === TW, 'the same logical switch, written without "and only if", delay, duration: the radio\'s defaults, file identical');
r = ED.apply(TW, [{n:7, ls:null}], {board:'tx15'});
const o7 = MR.build(r.text, RAD);
ok(r.ok && !o7.ls.some(l => l.n === 7) && o7.ls.length === MR.build(TW, RAD).ls.length - 1 && TW.split('\r\n').length - r.text.split('\r\n').length === 8, 'delete L7: its 8 lines removed, every other logical switch kept');
r = ED.apply(TW, [{n:64, ls:{func:'FUNC_STICKY', a:'SA2', b:'SA0', persist:true}}, {n:1, ls:{func:'FUNC_TIMER', a:'5', b:'15'}}], {board:'tx15'});
const o2 = MR.build(r.text, RAD), l64 = o2.ls.find(l => l.n === 64), l1 = o2.ls.find(l => l.n === 1);
ok(r.ok && l64 && l64.persist && l1 && l1.func === 'FUNC_TIMER' && o2.ls[0].n === 1 && o2.ls[o2.ls.length - 1].n === 64, 'add L1 and L64 at once: placed in order, Sticky persistent');
/* a model without any logical switch */
const doc = Y.parse(TW), root = doc.root; root.kids.splice(root.kids.findIndex(k => k.key === 'logicalSw'), 1);
const noLs = Y.serialize(doc, Y.read(TW, {kind:'model', board:'tx15'}).rootIdx);
r = ED.apply(noLs, [{n:3, ls:{func:'FUNC_AND', a:'SA0', b:'!L2'}}], {board:'tx15'});
const order = r.ok ? Y.parse(r.text).root.kids.map(k => k.key) : [];
ok(r.ok && order.indexOf('logicalSw') > order.indexOf('mixData') && order.indexOf('logicalSw') < order.indexOf('customFn') && Y.read(r.text, {kind:'model', board:'tx15'}).roundTrip, 'model without logical switches: the list is created at its place in the radio\'s order');
r = ED.apply(r.text, [{n:3, ls:null}], {board:'tx15'});
ok(r.ok && r.text === noLs, 'added then removed: the file is back to the original, no empty list left');

const lf = TW.replace(/\r\n/g, '\n');
r = ED.apply(lf, [{n:16, ls:L16}], {board:'tx15'});
ok(r.ok && r.eolChanged && r.text === ED.apply(TW, [{n:16, ls:L16}], {board:'tx15'}).text, 'a file with LF line ends (saved by another tool): written with the radio\'s CRLF, same content');

const d16 = ED.lineDiff(TW, ED.apply(TW, [{n:16, ls:L16}], {board:'tx15'}).text);
ok(d16.length === 2 && d16[0].op === '-' && d16[0].text.includes('Thr,-95') && d16[1].op === '+' && d16[1].text.includes('Thr,-96') && d16[0].n === d16[1].n, 'lines shown for the review: line ' + (d16[0] && d16[0].n) + ' "Thr,-95" replaced by "Thr,-96"');
const d7 = ED.lineDiff(TW, ED.apply(TW, [{n:7, ls:null}], {board:'tx15'}).text);
ok(d7.length === 8 && d7.every(x => x.op === '-'), 'lines shown for a delete: the 8 lines of L7, removed');

/* ---------- whole sections ---------- */
const TWo = Y.obj(Y.parse(TW).root);
{ const mixes = JSON.parse(JSON.stringify(TWo.mixData)); mixes[0].weight = '80';
  const r = ED.apply(TW, [], {board:'tx15', sections:{mixData:mixes}}), d = ED.lineDiff(TW, r.text);
  ok(r.ok && d.length === 2 && d[1].text === '   weight: 80', 'a mix weight 100 -> 80: exactly one line of the file changes'); }
{ const mixes = TWo.mixData.concat([{destCh:'20', srcRaw:'SA', weight:'-GV2', offset:'0', curve:{type:'0', value:'0'}}]);
  const r = ED.apply(TW, [], {board:'tx15', sections:{mixData:mixes}}), t2 = r.text.split('\r\n');
  const at = t2.findIndex(l => l === '   destCh: 20'), item = t2.slice(at - 1, at + 17);
  ok(r.ok && item[0] === ' -' && item.includes('   srcRaw: "SA"') && item.includes('   weight: "!gv(1)"') && !item.some(l => /curve/.test(l)) && item.includes('   mltpx: ADD') && item.includes('   name: ""'),
     'a new mix: every field written in the firmware order, -GV2 written "!gv(1)", a zero curve not written'); }
{ const lim = {4:{min:'100', max:'-100', ppmCenter:'20', offset:'-15', symetrical:'0', revert:'1', curve:'0', name:'ARM'}};
  const r = ED.apply(TW, [], {board:'tx15', sections:{limitData:lim}}), o2 = MR.build(r.text, RAD).outputs[4];
  ok(r.ok && o2.min === '-90.0' && o2.max === '90.0' && o2.offset === '-1.5' && o2.ppmCenter === 1520 && o2.revert && o2.name === 'ARM', 'output CH5: -90 % to 90 %, subtrim -1.5 %, PPM 1520 µs, inverted, named ARM (read back as the radio shows it)');
  const r0 = ED.apply(r.text, [], {board:'tx15', sections:{limitData:{4:{min:'0', max:'0', ppmCenter:'0', offset:'0', symetrical:'0', revert:'0', curve:'0', name:''}}}});
  ok(r0.ok && r0.text === TW, 'an output put back to its defaults: not written at all, as the firmware does (file identical to the original)'); }
/* curves: the layout of the shared pool, against the engine (firmware-checked loadCurves) */
{ let seed = 7; const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
  let good = 0, runs = 0;
  for (let k = 0; k < 60; k++){
    const list = ED.curvesFrom(TWo);
    for (let j = 0; j < 1 + rnd(6); j++){ const i = rnd(32), custom = rnd(2), n = custom ? 3 + rnd(15) : 2 + rnd(16), xs = [];
      let last = -100; for (let q = 0; q < n - 2; q++){ last = Math.min(last + 1 + rnd(10), 100 - (n - 2 - q)); xs.push(last); }
      list[i] = {n:i + 1, type:custom, smooth:rnd(2), count:n, name:'', y:[...Array(n)].map(() => rnd(201) - 100), x:xs}; }
    let secs; try { secs = ED.curvesTo(list); } catch (e) { continue; }
    runs++;
    const r = ED.apply(TW, [], {board:'tx15', sections:secs}); if (!r.ok) continue;
    const M = MS.create(r.text, RAD).model, back = ED.curvesFrom(Y.obj(Y.parse(r.text).root));
    const sameAll = list.every((c, i) => { const m = M.curves[i]; return m.type === (c.type ? 1 : 0) && m.n === c.count && m.smooth === !!c.smooth && JSON.stringify(m.pts) === JSON.stringify(c.y.slice(0, c.count).concat(c.type ? c.x.slice(0, c.count - 2) : []))
      && JSON.stringify(back[i].y) === JSON.stringify(c.y.slice(0, c.count)) && JSON.stringify(back[i].x) === JSON.stringify(c.type ? c.x.slice(0, c.count - 2) : []); });
    if (sameAll) good++;
  }
  ok(runs > 50 && good === runs, good + ' / ' + runs + ' random sets of curves: every point at its place, as the engine (loadCurves of the firmware) reads them'); }
try { ED.curvesTo(ED.curvesFrom(TWo).map((c, i) => Object.assign({}, c, {type:1, count:17, y:Array(17).fill(0), x:[...Array(15).keys()].map(q => q * 10 - 70)}))); ok(false, 'pool limit'); }
catch (e) { ok(/pool/.test(String(e.message)), 'curves using more than the 512 points of the radio: refused'); }

/* ---------- refused ---------- */
const refuse = (ls, part, what) => { const p = ED.problems(ED.norm(ls)); const a = ED.apply(TW, [{n:20, ls}], {board:'tx15'}); ok(p.includes(part) && !a.ok && a.issues[0].id === 'incomplete', 'refused: ' + what); };
refuse({func:'FUNC_VPOS', a:'Thr', b:'abc'}, 'b', 'a threshold that is not a whole number');
refuse({func:'FUNC_VPOS', a:'', b:'5'}, 'a', 'no source');
refuse({func:'FUNC_AND', a:'SA0', b:'Thr'}, 'b', 'a source where a switch is needed');
refuse({func:'FUNC_EDGE', a:'SA0', b:'5', c:'5'}, 'c', 'Edge: upper time not above the lower one');
refuse({func:'FUNC_EDGE', a:'SA0', b:'21', c:'-'}, 'b', 'Edge: 2.1 s, a time the radio cannot store');
refuse({func:'FUNC_TIMER', a:'21', b:'10'}, 'a', 'Timer: 2.1 s, between the 0.5 s steps the radio stores after 2 s');
refuse({func:'FUNC_TIMER', a:'0', b:'10'}, 'a', 'Timer: 0 s');
refuse({func:'FUNC_VPOS', a:'Thr', b:'5', delay:256}, 'delay', 'delay above 25.5 s');
refuse({func:'FUNC_VPOS', a:'Thr', b:'5', andsw:'Thr'}, 'andsw', '"and only if" that is not a switch');
refuse({func:'FUNC_NOPE', a:'Thr', b:'5'}, 'func', 'unknown type');
ok(!ED.apply(TW, [{n:65, ls:L16}], {board:'tx15'}).ok && !ED.apply(TW, [{n:0, ls:L16}], {board:'tx15'}).ok, 'refused: number outside L1 to L64');
ok(!ED.apply(TW.replace('semver: 2.12.5', 'semver: 2.8.0'), [{n:16, ls:L16}]).ok, 'refused: EdgeTX version without a checked format');
ok(ED.problems(ED.norm({func:'FUNC_EDGE', a:'SA0', b:'7', c:'-'})).length === 0 && ED.TIMES.includes(7) && !ED.TIMES.includes(21) && ED.TIMES.includes(25) && ED.TIMES[ED.TIMES.length - 1] === 1750, 'the times the radio stores: 0.1 s steps to 2 s, 0.5 s to 60 s, 1 s to 175 s');

/* ---------- a broken writer is caught before anything may be saved ---------- */
const ser = Y.serialize;
Y.serialize = (d, i) => ser(d, i).replace('name: "TinyWhoop"', 'name: "TinyWhoo"');
r = ED.apply(TW, [{n:16, ls:L16}], {board:'tx15'});
ok(!r.ok && r.issues.some(x => x.id === 'other'), 'a writer that changes another setting: refused ("other")');
Y.serialize = (d, i) => ser(d, i).replace('def: "Thr,-96"', 'def: "Thr,-97"');
r = ED.apply(TW, [{n:16, ls:L16}], {board:'tx15'});
ok(!r.ok && r.issues.some(x => x.id === 'readBack' && x.n === 16), 'a writer that changes the logical switch itself: refused ("readBack")');
Y.serialize = (d, i) => ser(d, i).replace(/\r\n/g, '\n');
r = ED.apply(TW, [{n:16, ls:L16}], {board:'tx15'});
ok(!r.ok && r.issues.some(x => x.id === 'eol'), 'a writer with other line ends than the radio\'s (CRLF): refused');
Y.serialize = ser;

/* ---------- the choices offered ---------- */
const o = MR.build(TW, RAD), src = ED.srcTokens(o).map(x => x.tok), sw = ED.swTokens(o, true).map(x => x.tok);
ok(src.includes('Thr') && src.includes('P1') && src.includes('SF') && src.includes('SW6') && src.includes('gv(14)') && !src.includes('gv(15)') && src.includes('ls(64)') && src.includes('ch(31)'), 'sources: sticks, pots, switches, inputs, 32 channels, 15 global variables (TX15), L1 to L64, trims');
ok(sw[0] === 'NONE' && sw.includes('SA1') && !sw.includes('SE1') && !sw.includes('SF1') && sw.includes('SW1' + '2') && sw.includes('FM8') && sw.includes('L64'), 'switches by type from radio.yml: SA has a middle, SE (2 positions) and SF (button) do not');
const oNo = MR.build(TW, null);
ok(ED.swTokens(oNo, false).map(x => x.tok).includes('SA1'), 'without radio.yml: switches offered with 3 positions');

console.log(bad ? bad + ' FAIL' : 'all logical switch editing tests OK');
process.exit(bad ? 1 : 0);
