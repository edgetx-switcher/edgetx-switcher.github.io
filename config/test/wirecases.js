/* seeded cases for "Connect a control to a need" (src/wires.js): a bare model, a craft, a flight controller, and a few links set at random among
   what the page allows. Used by test/wires.js (engine) and tools/oracle/wires.js (firmware). */
'use strict';
const fs = require('fs'), {FIXT} = require('./paths.js');
const {objOf, arr, ED, LK} = require('./linkcases.js'), MR = require('../src/modelread.js'), W = require('../src/wires.js');
const rd = (f) => fs.readFileSync(FIXT + f, 'latin1');
const BASE = rd('tinywhoop_20261213.yml'), RADIO = rd('radio_20261213.yml');
/* a radio with all kinds of controls: a six-position selector and a slider, as on a TX16S */
const RADIO6 = RADIO.replace(/potsConfig:[\s\S]*?(?=\r?\n\w)/, 'potsConfig: \r\n   P1:\r\n      type: with_detent\r\n      inv: 0\r\n      name: ""\r\n   P2:\r\n      type: multipos_switch\r\n      inv: 0\r\n      name: ""\r\n   SL1:\r\n      type: slider\r\n      inv: 0\r\n      name: ""');
const bare = (() => { const o = objOf(BASE), r = ED.apply(BASE, Object.keys(o.logicalSw || {}).map(k => ({n:+k + 1, ls:null})), {sections:{mixData:arr(o.mixData).filter(x => +x.destCh < 4).map(x => Object.assign({}, x, {weight:'100', offset:'0'})), customFn:{}}}); if (!r.ok) throw new Error(JSON.stringify(r.issues)); return r.text; })();
function ctx(text, radio, veh, fc, g, units, stop){
  const o = MR.build(text, radio), obj = objOf(text), L = (n) => { const x = (obj.logicalSw || {})[n - 1]; return x ? ED.norm(ED.lsFromFile(x)) : null; }, d = LK.deps(obj, null), ctls = W.controls(o, units, LK, true);
  return {o, obj, L, ctls, stop:stop || new Set(), taken:stop || new Set(), veh, fc, g:g || 0, armed:arr(obj.mixData).some(x => +x.destCh === 4), stick:(ch) => !!(d.ch[ch] && d.ch[ch].stick), pots:ctls.filter(c => c.t === 'p'), sf:(x) => ED.sfFromFile(x)};
}
function put(text, obj, e){
  const m = new Map(); const keep = (list, k, map) => { const out = arr(list).filter(x => !map.has(+x[k])); for (const v of map.values()) out.push(...v); return out.map((x, i) => [x, i]).sort((a, b) => +a[0][k] - +b[0][k] || a[1] - b[1]).map(x => x[0]); };
  const S = {}; if (e.mix.size) S.mixData = keep(obj.mixData, 'destCh', e.mix); if (e.inp.size) S.expoData = keep(obj.expoData, 'chn', e.inp);
  if (e.sf.size){ S.customFn = {}; for (const [k, v] of Object.entries(obj.customFn || {})) S.customFn[k] = ED.sfFromFile(v); for (const [k, v] of e.sf){ if (v) S.customFn[k] = v; else delete S.customFn[k]; } }
  if (e.tmr.size){ S.timers = Object.assign({}, obj.timers || {}); for (const [k, v] of e.tmr){ if (v) S.timers[k] = Object.assign({}, ED.TIMER0, S.timers[k] || {}, v); else delete S.timers[k]; } }
  const r = ED.apply(text, [...e.ls].map(([n, ls]) => ({n, ls})), {board:'tx15', sections:S}); if (!r.ok) throw new Error(JSON.stringify(r.issues)); return r.text;
}
const R0 = (seed) => { let s = seed >>> 0; return (n) => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) % n; }; };
/* a link set at random, among what the page allows */
function random(R, X, n, c, arm){
  const l = W.fresh(n, c, Object.assign({}, X, {armed:arm})), k = c.pos.length, os = W.optsOf(n, X.veh, X.fc), G = X.g;
  if (n.own) l.name = ['PORTE', 'TOIT', 'GRUE', 'A-1'][R(4)];
  if (n.k === 'arm' || n.k === 'cut') l.arm = !!R(3); if (Array.isArray(n.src)) l.src = n.src[R(3)];
  if (n.k === 'choice'){ l.v = l.v.map((v, i) => R(3) ? v : os.length ? os[R(os.length)].id : '=' + 'MOT' + R(9)); l.w = R(2) ? W.spread(k, l.v) : l.v.map(() => R(201) - 100); }
  if (n.k === 'rates' || n.k === 'limit') l.w = l.w.map(() => 30 + R(71)); if (n.k === 'rates') l.x = l.x.map(() => R(3) ? 0 : R(60));
  if (l.pos){ const P = [...Array(k).keys()].filter(() => R(2)); l.pos = P.length && P.length < k ? P : [R(k)]; } if (l.act) l.act = ['hold', 'toggle', 'long', 'ltog'][R(4)]; if (l.lim !== undefined){ l.lim = R(39) * 5 - 95; l.below = !R(2); }
  if (n.k === 'on') l.w = R(3) ? [-100, 100] : [R(201) - 100, R(201) - 100];
  if (!['choice', 'rates', 'limit', 'var'].includes(n.k) && !n.pot){ l.cond = []; if (!R(2)) l.cond.push({k:R(3) ? 'thr' : 'mid'}); if (!R(2)){ const o = X.ctls.filter(q => q.id !== c.id && q.t !== 'p' && !q.unit); const q = o[R(o.length)]; l.cond.push({k:'sw', tok:q.pos[R(q.pos.length)].tok}); } if (!R(3) && arm) l.cond.push({k:R(2) ? 'off' : 'armed'}); if (!R(4)) l.cond.push({k:'link'}); if (!R(5)) l.cond.push({k:'tele', src:'tele(2)', v:50, below:!R(2)}); }
  return l;
}
/* the links of a seed, put in the model one after the other. each(n, link, plan, obj before, context after) */
function make(seed, each, o){
  o = o || {}; const R = R0(seed), veh = Object.keys(W.VEH)[R(6)], fc = W.FC_OF[veh][R(W.FC_OF[veh].length)], g = R(2), radio = R(3) || o.plain ? RADIO : RADIO6; let text = bare, X = ctx(text, radio, veh, fc, g); const links = [];
  const pool = W.NEEDS.filter(n => W.fits(n, veh, fc)), used = new Set(), first = pool.find(n => n.id === (fc === 'none' ? 'cut' : 'arm'));
  for (let i = 0; i < 1 + R(5); i++){
    const n = i ? pool[R(pool.length)] : first; if (used.has(n.id) || ((n.id === 'rates' || n.id === 'limit') && used.size > 1 && !R(2))) continue; const cs = X.ctls.filter(c => W.can(n, c)); if (!cs.length) continue; const c = cs[R(cs.length)], l = random(R, X, n, c, links.some(x => x.need === 'arm')); if (o.plain && l.cond) l.cond = l.cond.filter(k => k.k !== 'link' && k.k !== 'tele');
    if (['on', 'choice', 'var', 'arm'].includes(n.k)){ l.ch = W.channelFor(n, veh, fc, LK.channels(X.obj)); if (l.ch === undefined) continue; } if (n.k === 'cut'){ l.chs = [2]; l.low = R(2) ? -100 : 0; } if (n.k === 'rates') l.inp = [0, 1, 3].filter(() => R(3)); if (n.k === 'limit') l.inp = [2]; if (l.inp && !l.inp.length) continue;
    const e = W.plan(l, null, X), before = X.obj; if (e.why){ if (each) each(n, l, e, before, null); continue; } text = put(text, X.obj, e); X = ctx(text, radio, veh, fc, g); used.add(n.id); links.push(l); if (each) each(n, l, e, before, X);
  }
  return {R, veh, fc, g, radio, text, X, links};
}
module.exports = {bare, RADIO, RADIO6, ctx, put, R0, random, make, W, LK, ED, objOf, arr};
