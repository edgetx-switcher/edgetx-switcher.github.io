/* "Connect a control to a need" (src/wires.js), without a screen: every link that can be made, made at random on a bare model,
   does what its settings say (played on the mixer engine), is read back as it was in both languages, leaves the rest of the model
   alone, and comes off without a trace. Then real models: what is read and nothing invented. */
'use strict';
const fs = require('fs'), {FIXT} = require('./paths.js'), {bare, RADIO, RADIO6, ctx, put, make, W, LK, ED, objOf, arr} = require('./wirecases.js'), SIM = require('../src/modelsim.js'), U = require('../src/core.js');
let bad = 0, nOk = 0; const ok = (c, m, more) => { if (c) nOk++; else { bad++; if (bad < 25) console.log('FAUX', m, more === undefined ? '' : typeof more === 'string' ? more : JSON.stringify(more)); } };
const clean = (l) => { const x = Object.assign({}, l); delete x.own; delete x.key; if (x.name !== undefined && !W.need(x.need).own) delete x.name; if (x.w && W.need(x.need).k === 'on') x.w = x.w.slice(); return JSON.stringify(Object.keys(x).filter(k => x[k] !== undefined && !(k === 'cond' && !x[k].length) && !(k === 'inv' && !x[k]) && !(k === 'mid' && !x[k])).sort().map(k => [k, x[k]])); };
/* what the link must give, worked out from its settings alone, step by step (0.1 s) */
function oracle(l, n, c, X, all){
  const st = {held:false, was:null, t:0, on:false, last:false, w:0};
  const at = (S, tok) => { const no = tok[0] === '!', b = no ? tok.slice(1) : tok, m = /^(S[A-Z])(\d)$/.exec(b), q = /^6P(\d)(\d)$/.exec(b); const v = m ? S.sw[m[1]] === +m[2] : q ? Math.round((S.pot[X.o.ctx.potNames && Object.keys(X.o.ctx.potNames)[+q[1]]] + 100) / 40) === +q[2] : false; return no ? !v : v; };
  const cond = (S) => l.cond.every(k => k.k === 'thr' ? S.thr < -95 : k.k === 'mid' ? Math.abs(S.thr) < 5 : k.k === 'off' ? S.ch5 < 50 : k.k === 'armed' ? S.ch5 > 50 : k.k === 'link' ? S.link : k.k === 'tele' ? S.link && (k.below ? S.rq < k.v : S.rq > k.v) : at(S, k.tok));
  return (S) => {   /* called at each change, S as it is from now on, for S.dt tenths of a second */
    const C = cond(S);
    if (n.k === 'arm' || n.k === 'cut'){ const d = at(S, c.pos[l.arm ? c.pos.length - 1 : 0].tok); if (!d) st.on = false; else if (st.was === false && C) st.on = true; st.was = d; return st.on; }
    if (c.t === 'p') return C && (l.below ? S.pot[c.src] < l.lim : S.pot[c.src] > l.lim);
    const g = c.t === 'm' ? at(S, c.pos[1].tok) : l.pos.some(p => at(S, c.pos[p].tok)); if (c.t !== 'm') return g && C;
    if (l.act === 'hold') return g && C; if (l.act === 'long'){ st.w = g && C ? st.w + S.dt : 0; return st.w > 10; }
    if (l.act === 'toggle'){ if (g && !st.last && C) st.on = !st.on; st.last = g; return st.on; }
    const w0 = st.w; st.w = g ? st.w + S.dt : 0; if (w0 < 10 && st.w >= 10 && C) st.on = !st.on; return st.on; };
}
let made = 0, gestures = 0, seen = {}, on = 0;
function trial(seed){
  const oth = (o, e) => JSON.stringify([arr(o.mixData).filter(x => !e.mix.has(+x.destCh)), arr(o.expoData).filter(x => !e.inp.has(+x.chn)), Object.entries(o.logicalSw || {}).filter(([k]) => !e.ls.has(+k + 1)), Object.entries(o.customFn || {}).filter(([k]) => !e.sf.has(+k)), Object.entries(o.timers || {}).filter(([k]) => !e.tmr.has(+k)), o.limitData, o.flightModeData]);
  const Q = make(seed, (n, l, e, before, after) => { ok(!e.why, 'graine ' + seed + ' ' + n.id + ' refuse : ' + e.why, l); if (e.why) return; made++; seen[n.id] = (seen[n.id] || 0) + 1; ok(oth(before, e) === oth(after.obj, e), 'graine ' + seed + ' ' + n.id + ' : le reste du modele a change'); });
  const {R, veh, fc, g, radio} = Q, made1 = Q.links; let {text, X} = Q;
  const rb = W.read(X), want = made1.map(clean).sort(), got = rb.links.map(clean).sort();
  ok(JSON.stringify(want) === JSON.stringify(got), 'graine ' + seed + ' ' + veh + '/' + fc + ' : relu autrement', {voulu:want.filter(x => !got.includes(x)), lu:got.filter(x => !want.includes(x)), main:rb.hand});
  /* another language on the radio: the same links */
  { const X2 = Object.assign({}, X, {g:1 - g}), b2 = W.read(X2); ok(b2.links.length === rb.links.length, 'graine ' + seed + ' : relu dans l\'autre langue'); }
  /* flown */
  const T = SIM.create(text, radio), M = T.model, S = {sw:{}, pot:{}, thr:-100, ch5:-100, dt:10, link:false, rq:0}; M.swNames.forEach((k, i) => { if (/^S[A-Z]$/.test(k)){ S.sw[k] = 0; T.setSwitch(i, 0); } }); M.pots.forEach((k, i) => { S.pot[k] = 0; T.setPot(i, 0); }); if (radio === RADIO6){ S.pot.P2 = -100; T.setPot(M.pots.indexOf('P2'), -1024); } T.setStick('Thr', -1024); T.step(120);
  const J = made1.map(l => { const n = W.need(l.need), c = X.ctls.find(q => q.id === l.c); return {l, n, c, f:['choice', 'var', 'rates', 'limit'].includes(n.k) || n.pot ? null : oracle(l, n, c, X)}; }), idx5 = J.find(x => x.l.ch === 4);
  const o5 = () => { const v = T.state().out[4] / 10.24; return v; };
  J.forEach(x => x.f && x.f(S)); T.step(60);
  for (let i = 0; i < 60; i++){
    const q = R(7), sws = Object.keys(S.sw); if (q < 4){ const pool2 = J.map(x => x.c.id).concat(J.flatMap(x => (x.l.cond || []).filter(k => k.k === 'sw').map(k => k.tok.replace(/^!/, '').slice(0, 2)))).filter(k => S.sw[k] !== undefined), k = pool2.length && R(4) ? pool2[R(pool2.length)] : sws[R(sws.length)], ix = M.swNames.indexOf(k), p = M.swType[ix] === '3POS' ? R(3) : R(2) * 2; S.sw[k] = p; T.setSwitch(ix, p); } else if (q === 4){ S.thr = [-100, -100, 0, 60, 2][R(5)]; T.setStick('Thr', Math.round(S.thr * 10.24)); } else if (q === 6){ S.link = !!R(4); S.rq = [30, 50, 51, 80][R(4)]; T.setTele(S.link, {'tele(2)':S.rq}); } else { const k = M.pots[R(M.pots.length)], six = radio === RADIO6 && k === 'P2', v = six ? R(6) * 40 - 100 : R(41) * 5 - 100 + (R(2) ? 2 : -2), x = Math.max(-100, Math.min(100, v)); S.pot[k] = x; T.setPot(M.pots.indexOf(k), Math.round(x * 10.24)); }
    S.dt = R(3) ? 7 : 16; T.step(S.dt * 10); const out = T.state().out; gestures++;
    const armOn = idx5 && idx5.f ? idx5.f(S) : null; S.ch5 = idx5 ? (idx5.f ? (armOn ? 100 : -100) : S.ch5) : 0;
    for (const x of J){ const v = out[x.l.ch === undefined ? 0 : x.l.ch] / 10.24; if (x.n.k === 'choice'){ const p = x.c.pos.findIndex(q2 => { const m = /^(S[A-Z])(\d)$/.exec(q2.tok); return m ? S.sw[m[1]] === +m[2] : Math.round((S.pot.P2 + 100) / 40) === +q2.tok[3]; }); ok(Math.abs(v - x.l.w[p]) < .6, 'graine ' + seed + ' geste ' + i + ' ' + x.n.id + ' position ' + p, [v, x.l]); }
      else if (x.n.k === 'var') ok(Math.abs(v - S.pot[x.c.src]) < .6, 'graine ' + seed + ' ' + x.n.id, [v, S.pot]);
      else if (x.f && x.n.k !== 'sf' && x.n.k !== 'tmr'){ const y = x === idx5 ? armOn : x.f(S); if (y) on++; if (x.n.k === 'cut'){ const base = J.some(z => z.n.k === 'limit') ? null : S.thr, w = out[2] / 10.24; if (!y) ok(Math.abs(w - x.l.low) < .6, 'graine ' + seed + ' geste ' + i + ' moteur non coupe', [w, S, x.l]); else if (base !== null) ok(Math.abs(w - base) < 1.2, 'graine ' + seed + ' geste ' + i + ' gaz', [w, base, x.l]); } else ok(Math.abs(v - x.l.w[y ? 1 : 0]) < .6, 'graine ' + seed + ' geste ' + i + ' ' + x.n.id + ' attendu ' + y, [v, S, x.l]); }
      else if (x.f){ const y = x.f(S), e = T.sfOn ? T.sfOn() : null; if (x.n.k === 'sf' && e) ok(!!e[x.l.sfn] === y, 'graine ' + seed + ' geste ' + i + ' ' + x.n.id, [y, S, x.l]); }
      if (x.n.k === 'limit'){ const p = x.c.pos.findIndex(q2 => { const m = /^(S[A-Z])(\d)$/.exec(q2.tok); return m ? S.sw[m[1]] === +m[2] : Math.round((S.pot.P2 + 100) / 40) === +q2.tok[3]; }), w = x.l.w[p], t = S.thr * w / 100 + (x.l.mid ? 0 : w - 100); if (!J.some(z => z.n.k === 'cut')) ok(Math.abs(out[2] / 10.24 - t) < 1.2, 'graine ' + seed + ' limite', [out[2] / 10.24, t, x.l]); } }
  }
  /* taken off one by one: the model is as before */
  let Y1 = X; for (const l of rb.links){ const cur = W.read(Y1).links.find(z => z.key === l.key); if (!cur){ ok(false, 'graine ' + seed + ' ' + l.key + ' perdu en route'); break; } text = put(text, Y1.obj, W.remove(cur, Y1)); Y1 = ctx(text, radio, veh, fc, g); }
  { const a = objOf(bare), b = Y1.obj, t = (o) => JSON.stringify([o.mixData, arr(o.expoData).map(x => [x.srcRaw, x.weight, x.swtch, x.chn]), o.logicalSw || {}, o.customFn || {}]); ok(t(a) === t(b), 'graine ' + seed + ' : tout retire, le modele n\'est pas revenu', [Object.keys(b.logicalSw || {}), W.read(Y1).links.length]); }
}
/* real models: every channel of the user's own is recognised by its name, nothing is taken for a link; a link written by the « Buttons and channels » part is read */
{ const F = FIXT + 'user_20261215/', rd = (f) => fs.readFileSync(F + f, 'latin1'), cfg = U.parse(rd('TinyWhoop.txt')), un = LK.units(cfg, U), stop = new Set(un.flatMap(u => u.states.flatMap(s => s.outs.filter(o => o.k === 'L').map(o => o.n)))), r = W.read(ctx(rd('companion_model1.yml'), rd('companion_radio.yml'), 'quad', 'bf', 0, un, stop));
  ok(!r.links.length && r.hand[4].acc.map(q => q.f.p[0] + q.s).join() === 'redr0,oranger1,greenr2' && r.hand.map(h => (h.ch + 1) + h.need).join() === '5arm,6mode,7turtle,8beep,9pid,10osd,11air,12pit', 'modele reel', r); const a = r.hand[0].from; ok(a.c === 'SE' && a.sticky && a.arm && a.cond.length === 2, 'son armement est compris', a); }
/* a model armed by hand, whose channel rests at 0 %: "only when disarmed" works all the same */
{ const line = (ch, x) => Object.assign({destCh:String(ch), srcRaw:'MAX', carryTrim:'1', mixWarn:'0', mltpx:'ADD', delayPrec:'0', speedPrec:'0', flightModes:'000000000', weight:'100', offset:'0', swtch:'NONE', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0', name:''}, x), none = {ls:new Map(), mix:new Map(), inp:new Map(), sf:new Map(), tmr:new Map()};
  let X = ctx(bare, RADIO, 'quad', 'bf', 0), t = put(bare, X.obj, Object.assign({}, none, {mix:new Map([[4, [line(4, {swtch:'SE2', name:'ARM'})]], [6, [line(6, {srcRaw:'P2', weight:'50', name:'TILT'})]]])})); X = ctx(t, RADIO, 'quad', 'bf', 0); const r0 = W.read(X); ok(!r0.links.length && r0.hand.map(h => h.need).join() === 'arm,tilt', 'un potentiometre a 50 % reste fait a la main', r0);
  const pit = {need:'pit', c:'P1', ch:9, w:[-100, 100], lim:-50, below:true, cond:[{k:'off'}]}; t = put(t, X.obj, W.plan(pit, null, X)); const s = SIM.create(t, RADIO), SE = s.model.swNames.indexOf('SE'), at = (p) => { s.setSwitch(SE, p); s.step(40); return Math.round(s.state().out[9] / 10.24); }; s.setPot(0, -1024); s.step(60); ok(at(0) === 100 && at(2) === -100 && at(0) === 100, 'desarme a 0 % : reconnu', [at(0), at(2)]);
  /* a logical switch of a link used by something else too: kept, with its settings, when the link changes or goes */
  X = ctx(t, RADIO, 'quad', 'bf', 0); let l = W.read(X).links.find(q => q.need === 'pit'); const n = [...l.own], out = 'L' + Math.max(...n); t = put(t, X.obj, Object.assign({}, none, {sf:new Map([[3, {swtch:out, func:'LOGS', p:['10'], active:true, repeat:null}]])})); X = ctx(t, RADIO, 'quad', 'bf', 0); l = W.read(X).links.find(q => q.need === 'pit'); const was = JSON.stringify(X.obj.logicalSw);
  const e = W.plan(Object.assign({}, pit, {lim:20}), l, X); ok(!e.why && ![...e.ls.keys()].includes(+out.slice(1)), 'changer le lien ne touche pas un interrupteur utilise ailleurs', [...e.ls.keys()]); const X2 = ctx(put(t, X.obj, e), RADIO, 'quad', 'bf', 0); ok(W.read(X2).links.find(q => q.need === 'pit').lim === 20 && X2.obj.logicalSw[+out.slice(1) - 1].def === X.obj.logicalSw[+out.slice(1) - 1].def, 'le lien change, l\'autre usage garde le sien');
  const X3 = ctx(put(t, X.obj, W.remove(l, X)), RADIO, 'quad', 'bf', 0); for (const Q of [X2, X3]) ok(n.every(k => JSON.stringify(Q.obj.logicalSw[k - 1]) === JSON.stringify(X.obj.logicalSw[k - 1])), 'ce qui sert ailleurs garde aussi ce dont il depend', [n, Object.keys(Q.obj.logicalSw || {})]); ok(!W.read(X3).links.filter(q => q.need === 'pit').length, 'lien retire'); ok(was === JSON.stringify(X.obj.logicalSw), 'lecture sans effet'); }
const nT = +process.argv[2] || 400; for (let s = 1; s <= nT; s++){ try { trial(s); } catch (e){ ok(false, 'graine ' + s + ' : ' + e.stack.split('\n').slice(0, 4).join(' | ')); } }
console.log(Object.keys(seen).length + ' besoins sur ' + W.NEEDS.length, W.NEEDS.filter(n => !seen[n.id]).map(n => n.id).join());
console.log((bad ? bad + ' FAUX, ' : '') + nOk + ' controles : ' + made + ' liens, ' + gestures + ' gestes, ' + on + ' fois en marche'); process.exit(bad ? 1 : 0);
