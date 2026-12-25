/* Settings made by hand, changed part by part (wires.js, 5): models drawn at random in the shapes pilots use, with logical switches
   shared between channels, functions and timers. For each change: the text of the model says the same everywhere else, the other
   channels send the same for the same gestures, and the channel sends what the same change gives on a copy of its own.
   node test/retouch.js [models] */
'use strict';
const {bare, RADIO, ctx, put, R0, W, objOf, arr, ED, LK} = require('./wirecases.js'), SIM = require('../src/modelsim.js'), Y = require('../src/etxyaml.js');
let bad = 0, nOk = 0; const ok = (c, m, x) => { if (c) nOk++; else { bad++; if (bad < 12) console.log('FAUX ' + m, x === undefined ? '' : JSON.stringify(x).slice(0, 600)); } }, count = {};
const line = (ch, x) => Object.assign({destCh:String(ch), srcRaw:'MAX', carryTrim:'1', mixWarn:'0', mltpx:'ADD', delayPrec:'0', speedPrec:'0', flightModes:'000000000', weight:'100', offset:'0', swtch:'NONE', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0', name:''}, x);
const LS = (func, a, b, x) => Object.assign({func, a:String(a), b:String(b), c:null, andsw:'NONE', delay:0, duration:0, persist:false}, x), E0 = () => ({ls:new Map(), mix:new Map(), inp:new Map(), sf:new Map(), tmr:new Map()});
const P3 = ['SA', 'SB', 'SC', 'SD'], spot = (R) => { const c = R(4) ? P3[R(4)] : 'SE'; return c + (c === 'SE' ? R(2) * 2 : R(3)); };
/* a model as pilots make them */
function model(R){
  const e = E0(); let k = 0; const add = (d) => { e.ls.set(++k, d); return 'L' + k; }, any = () => k && !R(3) ? 'L' + (1 + R(k)) : R(5) ? spot(R) : 'SF2', cond = () => [() => add(LS('FUNC_VNEG', 'Thr', -95)), () => 'SF2', () => spot(R), () => '!' + spot(R), () => add(LS('FUNC_VNEG', 'ch(4)', 50))][R(5)]();
  const sig = () => [() => any(), () => add(LS('FUNC_AND', any(), cond())), () => add(LS('FUNC_AND', any(), cond(), {andsw:cond()})), () => add(LS('FUNC_OR', any(), spot(R))), () => add(LS(R(2) ? 'FUNC_VNEG' : 'FUNC_VPOS', 'P' + (1 + R(2)), R(19) * 10 - 90, R(3) ? {} : {andsw:cond()})),
    () => { const c = P3[R(4)]; return add(LS('FUNC_STICKY', add(LS('FUNC_AND', c + '2', cond())), c + '0')); }, () => add(LS('FUNC_AND', any(), cond(), {delay:R(2) * 5})), () => { const g = spot(R); const e2 = add(LS('FUNC_EDGE', g, 0, {c:'<'})); return add(LS('FUNC_STICKY', e2, e2)); }][R(8)]();
  const own = (x) => Object.assign(x, R(3) ? {} : {mixWarn:String(R(4))}, R(4) ? {} : {delayUp:String(R(9)), speedDown:String(R(9))}, {name:['', 'TORTUE', 'BIP', 'OSD', 'MON', 'ARM'][R(6)]});
  for (const ch of [4, 5, 6, 7, 8].slice(0, 2 + R(4))) e.mix.set(ch, [() => [own(line(ch, {swtch:sig()}))], () => [own(line(ch, {weight:'-100'})), own(line(ch, {mltpx:'REPL', swtch:sig()}))], () => { const s = sig(); return [own(line(ch, {swtch:s, weight:'80'})), own(line(ch, {mltpx:'REPL', swtch:add(LS('FUNC_AND', s, '!' + spot(R)))}))]; },
    () => { const s = sig(); return [own(line(ch, {srcRaw:/^L/.test(s) ? 'ls(' + s.slice(1) + ')' : s.slice(0, 2), weight:R(2) ? '100' : '-60'}))]; }, () => [own(line(ch, {srcRaw:P3[R(4)]}))], () => { const c = P3[R(4)]; return [own(line(ch, {weight:'-100', swtch:c + '0'})), own(line(ch, {mltpx:'REPL', weight:'5', swtch:c + '1'})), own(line(ch, {mltpx:'REPL', swtch:c + '2'}))]; }][R(6)]());
  for (let i = 0; i < R(5); i++) e.sf.set(i, {swtch:(R(3) ? '' : '!') + (k ? 'L' + (1 + R(k)) : 'SA2'), func:['PLAY_TRACK', 'RGB_LED', 'HAPTIC', 'LOGS', 'PLAY_SOUND'][R(5)], p:[['armed', 'red', '2', '10', 'Bp1'][0]], active:true, repeat:null});
  for (const f of e.sf.values()){ f.p = [{PLAY_TRACK:'armed', RGB_LED:'red', HAPTIC:'2', LOGS:'10', PLAY_SOUND:'Bp1'}[f.func]]; f.repeat = f.func === 'LOGS' ? null : f.func === 'RGB_LED' ? 'On' : '1x'; }
  if (k && !R(3)) e.tmr.set(0, {mode:'ON', swtch:'L' + (1 + R(k)), start:'0'}); return put(bare, objOf(bare), e);
}
const all = (x, out) => { out = out || []; if (!x) return out; out.push(x); for (const y of x.l || []) all(y, out); for (const k of ['on', 'off', 'of']) if (x[k] && typeof x[k] === 'object') all(x[k], out); return out; };
/* the same gestures on two models → the outputs of each, step by step */
function play(R, texts){
  const S = texts.map(t => SIM.create(t, RADIO)), M = S[0].model, sw = ['SA', 'SB', 'SC', 'SD', 'SE', 'SF'].map(n => M.swNames.indexOf(n)), out = S.map(() => []); S.forEach(s => { s.setStick('Thr', -1024); s.step(60); });
  for (let g = 0; g < 40; g++){ const k = R(9), i = R(6), v = R(3), p = R(2), w = R(2049) - 1024, d = [30, 60, 120][R(3)]; S.forEach((s, j) => { if (k < 6) s.setSwitch(sw[i], i > 3 ? (v > 1 ? 2 : 0) : v); else if (k === 6) s.setPot(p, w); else s.setStick('Thr', k === 7 ? -1024 : w); s.step(d); out[j].push(s.state().out.slice(0, 12)); }); }
  return out;
}
/* the parts of a model that are not those of this change */
function rest(text, ch, sfs, ls){ const o = objOf(text), r = {}; for (const k of Object.keys(o)) if (!['mixData', 'logicalSw', 'customFn'].includes(k)) r[k] = o[k]; r.mix = arr(o.mixData).filter(x => +x.destCh !== ch); r.sf = Object.entries(o.customFn || {}).filter(([k]) => !sfs.includes(+k)); r.ls = Object.entries(o.logicalSw || {}).filter(([k]) => !ls.includes(+k + 1)); return JSON.stringify(r); }
function trial(seed){
  const R = R0(seed), text = model(R), X = ctx(text, RADIO, 'quad', 'bf', 0), r = W.read(X), its = r.hand.concat(r.links.filter(l => l.ch !== undefined)); if (!its.length) return;
  const it = its[R(its.length)], ls = arr(X.obj.mixData).filter(x => +x.destCh === it.ch), rows = it.rows || W.rowsOf(ls, X); X.ctls.forEach(c => c);
  /* nothing asked: nothing written */
  { const e = W.retouch(it, () => {}, X); ok(!e.why && !e.ls.size, 'sans demande, aucun interrupteur logique', e.ls && [...e.ls]); ok(put(text, X.obj, e) === text, 'sans demande, le modele reste le meme, au caractere pres'); }
  const parts = rows.flatMap(q => all(q.ex).concat(all(q.two))), kinds = [];
  for (const p of parts){ if (p.k === 'sw' && p.at) kinds.push(['tourner', (M) => { const c = X.ctls.find(q => q.id === p.c), i = (p.pos + 1) % c.pos.length; W.setAt(M, p.at, (p.no ? '!' : '') + c.pos[i].tok); }], ['changer', (M) => { const c = X.ctls.find(q => q.id !== p.c && !q.unit && q.pos.length && q.t !== 'p'); W.setAt(M, p.at, (p.no ? '!' : '') + c.pos[c.pos.length - 1].tok); }]);
    if (p.k === 'pot') kinds.push(['seuil', (M) => { M.ls(p.n).b = String(p.v + 10 > 95 ? 0 : p.v + 10); }], ['sens', (M) => { M.ls(p.n).func = p.below ? 'FUNC_VPOS' : 'FUNC_VNEG'; }]);
    if (p.k === 'all' && p.and && p.l.length > 1) for (const y of p.l) if (y.at && y.at.n === p.n || (!y.at && y.self)) kinds.push(['retirer', (M) => W.without(M, y)]); }
  for (const q of rows){ kinds.push(['valeur', (M) => { M.lines[q.i].weight = '42'; }], ['bips', (M) => { M.lines[q.i].mixWarn = '3'; }], ['nom', (M) => { M.lines[q.i].name = 'NEUF'; }]); if (q.ex.k !== 'always') kinds.push(['condition', (M) => W.also(M, {i:q.i, f:'swtch'}, R(2) ? {k:'thr'} : {k:'sw', tok:'SD1'})]); }
  const r0 = R(1 << 20); for (let n = 0; n < 3; n++){
    const [name, f] = kinds[R(kinds.length)]; count[name] = (count[name] || 0) + 1; let e; const seedf = R(1000); const once = (Z) => { const R1 = R; void R1; return W.retouch(it, (M) => { if (name === 'condition') return W.also(M, {i:rows.filter(q => q.ex.k !== 'always')[0].i, f:'swtch'}, seedf % 2 ? {k:'thr'} : {k:'sw', tok:'SD1'}); return f(M); }, Z); };
    e = once(X); if (!e || e.why){ ok(!e || e.why === 'ls', name + ' : refuse', e); continue; } const t2 = put(text, X.obj, e), sfs = [...e.sf.keys()], o2 = objOf(t2);
    ok(rest(text, it.ch, sfs, [...e.ls.keys()]) === rest(t2, it.ch, sfs, [...e.ls.keys()]), name + ' : le reste du modele est le meme');
    /* the logical switches changed: new ones, or used by this channel and its own sounds only */
    { const ref = W.refs(X.obj), mine = (n, seen) => [...(ref.get(n) || [])].every(p => p === 'ch' + it.ch || sfs.includes(+(/^sf(\d+)$/.exec(p) || [])[1]) || (/^L/.test(p) && !seen.includes(p) && mine(+p.slice(1), seen.concat(p)))); for (const [n] of e.ls) ok(!X.obj.logicalSw || !X.obj.logicalSw[n - 1] || mine(n, []), name + ' : un interrupteur logique servant ailleurs est touche', n); }
    ok(new Set(Object.keys(o2.logicalSw || {}).filter(k => { const n = +k + 1; return !(X.obj.logicalSw || {})[k] && ![...(W.refs(o2).get(n) || [])].length; })).size === 0, name + ' : pas d\'interrupteur logique inutile ajoute');
    /* the same change on copies of everything: the channel must do the same */
    const Z = Object.assign({}, X, {taken:new Set([...Array(40).keys()].map(k => k + 1))}), e3 = once(Z), t3 = e3 && !e3.why ? put(text, X.obj, e3) : null, [a, b, c] = play(R0(r0 + n), [text, t2, t3 || t2]);
    ok(a.every((v, i) => v.every((y, ch) => ch === it.ch || (it.ch === 4 && ch !== 4 && /ch\(4\)/.test(text)) || y === b[i][ch])), name + ' : les autres voies ne changent pas'); ok(b.every((v, i) => v[it.ch] === c[i][it.ch]), name + ' : le meme effet que sur une copie');
    /* read again: still one setting, the sounds that hung on it still hang on it (unless their line has lost its switch) */
    const X2 = ctx(t2, RADIO, 'quad', 'bf', 0), r2 = W.read(X2), i2 = r2.hand.concat(r2.links).find(q => q.ch === it.ch); ok(!!i2, name + ' : relu'); if (name !== 'retirer' && i2) ok((i2.acc || []).length >= (it.acc || []).length, name + ' : les sons suivent', [it.acc, i2.acc]);
  }
}
/* the shape written here instead of the one made by hand: same values, names, beeps, delays */
function same(seed){
  const R = R0(seed), text = model(R), X = ctx(text, RADIO, 'quad', 'bf', 0), r = W.read(X);
  for (const h of r.hand){ const l = W.recipe(h, X); if (!l) continue; count.recette = (count.recette || 0) + 1; const e = W.plan(l, null, X); if (e.why){ ok(e.why === 'ls', 'recette refusee', [e.why, l, h.from]); continue; } const t2 = put(text, X.obj, e), X2 = ctx(t2, RADIO, 'quad', 'bf', 0), q = W.read(X2).links.find(z => z.ch === h.ch); ok(!!q, 'recette : relue', l);
    const was = arr(X.obj.mixData).filter(x => +x.destCh === h.ch), now = arr(X2.obj.mixData).filter(x => +x.destCh === h.ch), up = was[was.length - 1], U = now[now.length - 1]; for (const k of ['mixWarn', 'delayUp', 'speedDown', 'name']) if (!(h.from.src && k === 'name')) ok(up[k] === U[k], 'recette : ' + k + ' garde', [up, U]);
    const latch = JSON.stringify(h.rows, (k, v) => k === 'line' ? undefined : v).includes('"latch"'), own = (x) => /^!?L/.test(x.swtch) && [...(e.ls.keys())].length; void own; if (latch || (h.need || '') === 'arm') continue; const [a, b] = play(R0(seed + 7), [text, t2]); ok(a.every((v, i) => v.every((y, ch) => Math.abs(y - b[i][ch]) <= 1)), 'recette : memes valeurs pour les memes gestes', [h, l]); }
}
const nT = +process.argv[2] || 500; for (let s = 1; s <= nT; s++) for (const f of [trial, same]) try { f(s); } catch (e){ ok(false, 'graine ' + s + ' : ' + e.stack.split('\n').slice(0, 4).join(' | ')); }
console.log(JSON.stringify(count)); console.log((bad ? bad + ' FAUX, ' : '') + nOk + ' controles'); process.exit(bad ? 1 : 0);
