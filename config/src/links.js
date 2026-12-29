/* ===== LINKS: from the buttons of EdgeTX Switcher to the channels of the model =====
   1. units: what a pilot sees as one control: a group of buttons (one choice), or a button on its own, with the
      outputs (logical switches, global variables) of each of its states. Buttons with the same outputs in several
      places are one unit.
   2. who uses these outputs in the model: channels (through inputs, logical switches, curves), special functions,
      flight modes. Read in the file, whatever the present state of the switches.
   3. what each state really does: computed with the mixer of the radio (modelsim.js), at three positions of the
      sticks, so a throttle limiter shows as a limit and a mode as a fixed value.
   4. a simple link: one channel that follows one unit and nothing else; the only kind written here. A channel made
      by hand in another way is described, never changed.
   No screen here: shared by the views (modelui.js, app.js) and the tests. ===== */
const LINKS = (() => {
'use strict';
const arr = (x) => Array.isArray(x) ? x : Object.values(x || {});
const J = (x) => JSON.stringify(x === undefined ? null : x);
const RESX = 1024;

/* ---------- 1. units ---------- */
const outOf = (o) => { let m; if ((m = /^L0*(\d{1,2})$/.exec(o))) return {k:'L', n:+m[1]}; if ((m = /^GV0*(\d{1,2})=(-?\d+)(?:\/(-?\d+))?$/.exec(o))) return {k:'GV', n:+m[1], on:+m[2], off:m[3] === undefined ? null : +m[3]}; return null; };
const sigOf = (states) => states.map(s => s.outs.map(o => o.k + o.n + (o.k === 'GV' ? '=' + o.on + '/' + o.off : '')).sort().join(';')).join('|');
function units(cfg, U, plain){
  const list = [], bySig = new Map(), txt = plain || ((s) => String(s || '').trim());
  const secs = cfg.pages.map((p, i) => ({sec:p, page:i, isF:false})); if (cfg.footer) secs.push({sec:cfg.footer, page:-1, isF:true});
  for (const {sec, page, isF} of secs){
    const seen = new Set();
    for (let n = 1; n <= 6; n++){
      const b = sec.btn[n]; if (!b || b.kind !== 'def' || seen.has(n)) continue;
      const role = U.btnRole(sec, n, isF), gi = U.groupOf(sec, n), g = gi >= 0 ? sec.groups[gi] : null;
      const sws = (role === 'RADIO' || role === 'EXCLUSIVE') && g ? g.sws.filter(k => sec.btn[k] && sec.btn[k].kind === 'def') : [n];
      sws.forEach(k => seen.add(k));
      const states = sws.map(k => ({sw:k, label:txt(sec.btn[k].txt) || 'SW' + k, outs:(sec.btn[k].outs || []).map(outOf).filter(Boolean)}));
      if (!states.some(s => s.outs.length)) continue;   /* padlock, settings, page arrows: nothing in the model */
      const sig = role + ':' + sigOf(states), prev = bySig.get(sig), at = {page, isF, sws};
      if (prev && role !== 'RADIO' && role !== 'EXCLUSIVE'){ prev.also.push(at); continue; }   /* linked buttons */
      const u = {id:(isF ? 'f' : 'p' + page) + ':' + sws.join('-'), page, isF, sws, role, states, sig, also:[], offLabel:role === 'SINGLE' ? txt(optOf(sec.btn[n], 'TEXT_OFF')) : ''};
      list.push(u); bySig.set(sig, u);
    }
  }
  return list;
}
/* buttons that do nothing at all: no output, no padlock, no window */
function idle(cfg, U){
  const out = [], secs = cfg.pages.map((p, i) => ({sec:p, page:i})); if (cfg.footer) secs.push({sec:cfg.footer, page:-1});
  for (const {sec, page} of secs){ const sws = []; for (let n = 1; n <= 6; n++){ const b = sec.btn[n]; if (b && b.kind === 'def' && !(b.outs || []).length && !(b.opts || []).some(o => o && (o.k === 'LOCK' || o.k === 'POPUP'))) sws.push(n); } if (sws.length) out.push(sws.length === Object.values(sec.btn).filter(b => b && b.kind === 'def').length && page >= 0 ? {page, sws, all:true} : {page, sws}); }
  return out;
}
const optOf = (b, k) => { const o = (b.opts || []).find(x => x && x.k === k); return o ? (o.v !== undefined ? o.v : '') : ''; };
/* a state in which nothing is on exists, except in a RADIO group */
const hasNone = (u) => u.role !== 'RADIO';
/* outputs of a state ('none' included): {ls:{n:bool}, gv:{n:v}} */
function outsAt(u, k){
  const r = {ls:{}, gv:{}};
  u.states.forEach((s, i) => { for (const o of s.outs){ if (o.k === 'L'){ if (i !== k && r.ls[o.n] === undefined) r.ls[o.n] = false; } else if (i !== k && o.off !== null && r.gv[o.n] === undefined) r.gv[o.n] = o.off; } });
  if (k >= 0) for (const o of u.states[k].outs){ if (o.k === 'L') r.ls[o.n] = true; else r.gv[o.n] = o.on; }
  return r;
}

/* ---------- 2. who uses an output (whole file, any state) ---------- */
function deps(o, ro){
  o = o || {};
  const ls = {}, inp = {}, cv = {};
  const scan = (x) => { const s = ',' + J(x) + ',', r = {ls:new Set(), gv:new Set(), in:new Set(), sw:new Set(), cv:new Set(), stick:/[",]!?(Rud|Ele|Thr|Ail)[",]/.test(s)}; let m;
    for (const re of [/[",!]L(\d+)(?=[",])/g, /ls\((\d+)\)/g]) while ((m = re.exec(s))) r.ls.add(+m[1]);
    for (const re of [/gv\((\d+)\)/g]) while ((m = re.exec(s))) r.gv.add(+m[1] + 1);
    let re = /[",]-?GV(\d+)(?=[",])/g; while ((m = re.exec(s))) r.gv.add(+m[1]);
    re = /[",]!?I(\d+)(?=[",])/g; while ((m = re.exec(s))) r.in.add(+m[1]);
    re = /[",!](S[A-Z]|SW\d)([0-2])?(?=[",])/g; while ((m = re.exec(s))) r.sw.add(m[1]);
    return r; };
  const add = (a, b) => { for (const k of ['ls', 'gv', 'sw']) for (const x of b[k]) a[k].add(x); a.stick = a.stick || b.stick; };
  const full = (r, path) => { for (const n of [...r.in]) add(r, ofIn(n, path)); for (const n of [...r.ls]) add(r, ofLs(n, path)); return r; };
  const empty = () => ({ls:new Set(), gv:new Set(), in:new Set(), sw:new Set(), cv:new Set(), stick:false});
  function ofLs(n, path){ if (ls[n]) return ls[n]; const key = 'L' + n; if (path.includes(key)) return empty(); const d = (o.logicalSw || {})[String(n - 1)]; if (!d) return empty();
    const r = full(scan([String(d.def || '').split(','), d.andsw]), path.concat(key)); if (!path.length) ls[n] = r; return r; }
  function ofIn(n, path){ if (inp[n]) return inp[n]; const key = 'I' + n; if (path.includes(key)) return empty();
    const r = full(scan(arr(o.expoData).filter(x => +x.chn === n)), path.concat(key)); if (!path.length) inp[n] = r; return r; }
  const ch = {};
  for (const x of arr(o.mixData)){ const c = +x.destCh, r = full(scan(x), []); if (ch[c]) add(ch[c], r); else ch[c] = r; }
  for (const [c, l] of Object.entries(o.limitData || {})) if (ch[c]) add(ch[c], full(scan(l), []));
  /* a channel read by another one */
  for (const x of arr(o.mixData)){ const m = /^ch\((\d+)\)$/.exec(String(x.srcRaw || '').replace(/^!/, '')); if (m && ch[+m[1]] && ch[+x.destCh]) add(ch[+x.destCh], ch[+m[1]]); }
  const sf = [];
  for (const [i, f] of Object.entries(o.customFn || {})){
    if (!f || !f.func) continue; const r = full(scan([f.swtch, String(f.def || '').split(',')]), []), p = String(f.def || '').split(',');
    if (f.func === 'ADJUST_GVAR'){ r.gv.delete(+p[0] + 1); }   /* the variable it writes is not one it reads */
    sf.push({n:+i + 1, func:f.func, def:String(f.def || ''), swtch:f.swtch, ls:r.ls, gv:r.gv, sw:r.sw, ch:f.func === 'OVERRIDE_CHANNEL' ? +p[0] : -1});
  }
  const fm = [];
  for (const [i, f] of Object.entries(o.flightModeData || {})) if (f && f.swtch && f.swtch !== 'NONE'){ const r = full(scan(f.swtch), []); fm.push({n:+i, ls:r.ls, gv:r.gv, sw:r.sw}); }
  /* the rest of the model, and the functions of the radio common to all the models */
  const more = [];
  for (const [i, t] of Object.entries(o.timers || {})) if (t && t.swtch && t.swtch !== 'NONE'){ const r = full(scan(t.swtch), []); more.push({k:'tmr', n:+i + 1, ls:r.ls, gv:r.gv}); }
  for (const m of Object.values(o.moduleData || {})){ const c = m && m.mod && m.mod.crsf; if (c && String(c.crsfArmingMode) === '1'){ const r = full(scan(c.crsfArmingTrigger), []); more.push({k:'arm', ls:r.ls, gv:r.gv}); } }
  for (const [i, f] of Object.entries((ro && ro.customFn) || {})) if (f && f.func){ const r = full(scan([f.swtch, String(f.def || '').split(',')]), []); more.push({k:'gf', n:+i + 1, func:f.func, ls:r.ls, gv:r.gv}); }
  return {ch, sf, fm, more};
}
const touches = (u, r) => u.states.some(s => s.outs.some(o => (o.k === 'L' ? r.ls : r.gv).has(o.n)));
/* {ch:[0-based], sf:[...], fm:[...]} for a unit */
function usersOf(u, d){
  const ch = Object.keys(d.ch).map(Number).filter(c => touches(u, d.ch[c])).sort((a, b) => a - b), fm = d.fm.filter(f => touches(u, f)), sf = d.sf.filter(f => touches(u, f));
  for (const f of sf) if (f.ch >= 0 && !ch.includes(f.ch)) ch.push(f.ch);
  return {ch, sf, fm, more:d.more.filter(x => touches(u, x))};
}
const unused = (x) => !x.ch.length && !x.sf.length && !x.fm.length && !x.more.length;

/* ---------- 4. simple links ---------- */
/* what a unit can drive with one channel: 'gv' (one variable, a value per button), 'l' (one logical switch per
   button), '' (nothing or several outputs per button: made by hand in the Channels part) */
const sc = (u) => u.gvs || 1;   /* a variable with one decimal counts in tenths (set by withModel) */
function withModel(list, o){ for (const u of list){ const x = u.states[0].outs[0], g = x && x.k === 'GV' && ((o && o.gvars) || {})[x.n - 1]; u.gvs = g && +g.prec ? 10 : 1; } return list; }
function kindOf(u){
  const s = u.states; if (!s.every(x => x.outs.length === 1)) return '';
  const k = s[0].outs[0].k, n = s[0].outs[0].n;
  if (k === 'GV') return s.every(x => x.outs[0].k === 'GV' && x.outs[0].n === n) && (u.role === 'RADIO' || s[0].outs[0].off !== null) && s.every(x => Math.abs(x.outs[0].on) <= 100 * sc(u) && Math.abs(x.outs[0].off || 0) <= 100 * sc(u)) ? 'gv' : '';
  return s.every(x => x.outs[0].k === 'L') && new Set(s.map(x => x.outs[0].n)).size === s.length ? 'l' : '';
}
/* values offered, in %: on / off = 100 / -100; a choice: spread from -100 to 100 */
function defaults(u){
  const k = kindOf(u), n = u.states.length;
  if (k === 'gv') return {values:u.states.map(s => s.outs[0].on / sc(u)), none:hasNone(u) ? u.states[0].outs[0].off / sc(u) : null};
  if (n === 1) return {values:[100], none:-100};
  const m = hasNone(u) ? n : n - 1, at = (i) => Math.round(-100 + 200 * i / m);
  return hasNone(u) ? {values:u.states.map((_, i) => at(i + 1)), none:-100} : {values:u.states.map((_, i) => at(i)), none:null};
}
const LINE = (ch) => ({destCh:String(ch), srcRaw:'MAX', carryTrim:'1', mixWarn:'0', mltpx:'ADD', delayPrec:'0', speedPrec:'0', flightModes:'000000000', weight:'100', offset:'0', swtch:'NONE', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0', name:''});
const lineName = (s) => String(s || '').normalize('NFD').replace(/[^A-Za-z0-9 _\-.]/g, '').trim().slice(0, 6);
/* the mix lines of the channel. A global variable is the weight of MAX: used as a source, GV = 100 would send 100 / 1024,
   about 10 % (firmware: getValue of a variable is its bare value) */
function lines(u, ch, v, name){
  const k = kindOf(u), nm = lineName(name), L = (x) => Object.assign(LINE(ch), {name:nm}, x);
  if (k === 'gv') return [L({weight:'gv(' + (u.states[0].outs[0].n - 1) + ')'})];
  if (k !== 'l') return null;
  const A = v.values, B = v.none === null || v.none === undefined ? A[0] : v.none;
  if (u.states.length === 1 && (A[0] - B) % 2 === 0) return [L({srcRaw:'ls(' + u.states[0].outs[0].n + ')', weight:String((A[0] - B) / 2), offset:String((A[0] + B) / 2)})];
  return [L({weight:String(B)})].concat(u.states.map((s, i) => L({mltpx:'REPL', weight:String(A[i]), swtch:'L' + s.outs[0].n})));
}
const PLAIN = {carryTrim:'1', delayPrec:'0', speedPrec:'0', flightModes:'000000000', delayUp:'0', delayDown:'0', speedUp:'0', speedDown:'0'};
const isPlain = (x) => Object.keys(PLAIN).every(k => k === 'carryTrim' || String(x[k] === undefined ? PLAIN[k] : x[k]) === PLAIN[k]) && !(x.curve && (+x.curve.type || (+x.curve.value || 0)));
/* the values of a channel that is a simple link of this unit, or null */
function simple(u, chLines){
  const k = kindOf(u), n = chLines.length; if (!k || !n || !chLines.every(isPlain)) return null;
  const src = (x) => String(x.srcRaw), num = (x) => /^-?\d+$/.test(String(x)) ? +x : null, sw = (x) => String(x.swtch || 'NONE');
  if (k === 'gv') return n === 1 && src(chLines[0]) === 'MAX' && [('gv(' + (u.states[0].outs[0].n - 1) + ')'), 'GV' + u.states[0].outs[0].n].includes(String(chLines[0].weight).replace(/"/g, '')) && sw(chLines[0]) === 'NONE' && num(chLines[0].offset || 0) === 0 ? defaults(u) : null;
  if (n === 1 && u.states.length === 1 && src(chLines[0]) === 'ls(' + u.states[0].outs[0].n + ')' && sw(chLines[0]) === 'NONE'){ const w = num(chLines[0].weight), of = num(chLines[0].offset); return w === null || of === null ? null : {values:[of + w], none:of - w}; }
  /* MAX alone while the switch is on (0 % otherwise), as many models have it */
  const mx = (x) => src(x) === 'MAX' && num(x.weight) !== null && (num(x.offset) || 0) === 0;
  if (n === u.states.length && chLines.every((x, i) => mx(x) && sw(x) === 'L' + u.states[i].outs[0].n) && (n === 1 || chLines.every(x => x.mltpx === 'REPL' || x.mltpx === 'ADD'))) return {values:chLines.map(x => num(x.weight)), none:0};
  if (n === u.states.length + 1 && mx(chLines[0]) && sw(chLines[0]) === 'NONE' && chLines.slice(1).every((x, i) => mx(x) && x.mltpx === 'REPL' && sw(x) === 'L' + u.states[i].outs[0].n)) return {values:chLines.slice(1).map(x => num(x.weight)), none:hasNone(u) ? num(chLines[0].weight) : null};
  return null;
}
/* channels sent by the module, and those without any line */
function channels(o){
  const m = (o && o.moduleData || {})[0], m1 = (o && o.moduleData || {})[1], md = m && m.type && m.type !== 'TYPE_NONE' ? m : m1, a = md ? +md.channelsStart || 0 : 0, n = md && +md.channelsCount > 0 ? +md.channelsCount : 16;
  const used = new Set(arr(o && o.mixData).map(x => +x.destCh)), all = [...Array(Math.min(32 - a, n)).keys()].map(i => a + i);
  return {all, used, free:all.filter(c => !used.has(c)), elrs:!!(md && md.type === 'TYPE_CROSSFIRE'), start:a};
}
/* an output with settings of its own (limits, subtrim, reversed, curve): the values sent are no longer those of the mix */
const ownOut = (o, c) => { const l = ((o && o.limitData) || {})[c]; return !!l && [l.min, l.max, l.offset, l.curve, l.revert].some(v => v !== undefined && !/^0?$/.test(String(v))); };
/* a channel for each unit not linked yet: free channels from CH6 up (CH1–CH4 are the sticks, CH5 the arming) */
function propose(list, o){
  const f = channels(o).free.filter(c => c >= 5), free = f.filter(c => !ownOut(o, c)).concat(f.filter(c => ownOut(o, c))), out = new Map();
  for (const u of list) if (kindOf(u) && free.length) out.set(u.id, free.shift());
  return out;
}

/* ---------- 3. what each state does, computed by the mixer of the radio ---------- */
const STICKS = ['Rud', 'Ele', 'Thr', 'Ail'], POS = [-RESX, 0, RESX];
const settleOf = (M) => { let d = 0; for (const x of M.mixes) d = Math.max(d, (x.delayUp + x.delayDown) * (x.delayPrec ? 1 : 10) + (x.speedUp + x.speedDown) * (x.speedPrec ? 1 : 10)); for (const l of M.ls) if (l && l.func !== 'FUNC_NONE') d = Math.max(d, ((l.delay || 0) + (l.duration || 0)) * 10); return Math.min(900, d + 3); };
function bench(SIM, text, radio){
  const sim = SIM.create(text, radio), slow = settleOf(sim.model);
  const sticks = (v) => STICKS.forEach(s => sim.setStick(s, v));
  const outs = () => sim.state().out.slice();
  /* the generators (…G) stop between two short computations: the views run them in slices, so the page never freezes */
  function* levels(){ const r = []; for (const v of POS){ sticks(v); for (let n = slow; n > 0; n -= 60){ sim.step(Math.min(60, n)); if (n > 60) yield; } r.push(outs()); yield; } return r; }
  const apply = (o) => { for (const [n, on] of Object.entries(o.ls)) sim.setStickySwitch(+n - 1, on); for (const [g, v] of Object.entries(o.gv)) sim.setGlobalVariable(+g - 1, 0, v); sim.step(12); };
  return {sim, slow, sticks, outs, levels, apply, reset(){ sim.reset(); sticks(0); sim.step(25); }};
}
/* the channels that change between the states of a unit: [{ch, at:[[low, mid, high] per state], none:[...]|null}] */
const whole = (g) => { let r; do r = g.next(); while (!r.done); return r.value; };
function* effectG(B, u){
  const st = u.states.map((_, i) => i); if (hasNone(u)) st.unshift(-1);
  B.reset();
  const res = []; for (const k of st){ B.sticks(0); B.apply(outsAt(u, k)); res.push(yield* B.levels()); }
  return changed(res).map(c => { const rows = res.map(r => r.map(l => l[c])); return {ch:c, none:hasNone(u) ? rows[0] : null, at:hasNone(u) ? rows.slice(1) : rows}; });
}
const changed = (res) => { const out = []; for (let c = 0; c < 32; c++) if (res.some(r => r.some((l, p) => l[c] !== res[0][p][c]))) out.push(c); return out; };
/* each switch of the radio on its own, from the start-up positions: [{name, pos:[0,1,2], at}] per channel */
function* switchEffectG(B, i){
  const M = B.sim.model, ty = M.swType[i], poss = ty === '3POS' ? [0, 1, 2] : [0, 2];
  B.reset();
  const res = []; for (const p of poss){ B.sticks(0); if (M.isFs[i]) B.sim.setFs(i, p === 2); else B.sim.setSwitch(i, p); B.sim.step(12); res.push(yield* B.levels()); }
  if (M.isFs[i]) B.sim.setFs(i, false); else B.sim.setSwitch(i, 0);
  return {name:M.swNames[i], type:ty, pos:poss, ch:changed(res).map(c => ({ch:c, at:res.map(r => r.map(l => l[c]))}))};
}
/* the way to arm: the fewest switches to move, throttle low, that bring the channel above the threshold; then what
   disarms, one switch at a time; and whether it also arms with the throttle up */
function* armingG(B, d, ch, isOn){
  const M = B.sim.model, dep = d.ch[ch]; if (!dep) return null;
  const sw = [...dep.sw].map(n => M.swNames.indexOf(n)).filter(i => i >= 0 && !M.isFs[i] && M.swType[i] !== 'NONE').slice(0, 4); if (!sw.length) return null;
  const poss = sw.map(i => M.swType[i] === '3POS' ? [0, 1, 2] : [0, 2]);
  let combos = [[]]; for (const p of poss){ const nx = []; for (const c of combos) for (const x of p) nx.push(c.concat(x)); combos = nx; }
  combos = combos.sort((a, b) => a.filter(x => x).length - b.filter(x => x).length).slice(0, 81);
  const thr = (v) => B.sim.setStick('Thr', v), put = (c) => c.forEach((p, k) => B.sim.setSwitch(sw[k], p)), run = (n) => B.sim.step(Math.max(n || 22, Math.min(B.slow, 150))), on = () => isOn(B.outs()[ch]);
  let from = null;   /* where the switches start, when it is not at rest */
  const tryIt = (c, t) => { B.reset(); if (from) put(from); thr(t); run(); const was = on(); put(c); run(); return !was && on(); };
  B.reset(); thr(-RESX); run(); if (on()) return {always:true};
  let best = null; for (const c of combos){ if (c.some(x => x) && tryIt(c, -RESX)){ best = c; break; } yield; } 
  /* armed with the switch up: it has to come from down there */
  if (!best) for (let k = 0; k < sw.length && !best; k++){ if (M.swType[sw[k]] === 'TOGGLE') continue; from = sw.map((_, i) => i === k ? 2 : 0); for (const c of combos){ if (c[k] === 0 && tryIt(c, -RESX)){ best = c; break; } yield; } }
  if (!best) return {none:true};
  /* the momentary ones are let go before looking for what disarms, as a pilot does */
  const letGo = () => { best.forEach((p, k) => { if (M.swType[sw[k]] === 'TOGGLE') B.sim.setSwitch(sw[k], 0); }); run(); };
  const level = B.outs()[ch], how = best.map((p, k) => ({name:M.swNames[sw[k]], pos:p, type:M.swType[sw[k]]})).filter((x, k) => x.pos || (from && from[k]));
  const off = [];
  for (let k = 0; k < sw.length; k++) for (const p of poss[k]){ if (p === best[k]) continue; yield; if (!tryIt(best, -RESX)) break; letGo(); const still = on(); if (!still) break; B.sim.setSwitch(sw[k], p); run(35); if (!on()) off.push({name:M.swNames[sw[k]], pos:p, type:M.swType[sw[k]], level:B.outs()[ch]}); }
  /* released momentary switches: still armed? */
  let holds = false; if (how.some(x => x.type === 'TOGGLE') && tryIt(best, -RESX)){ letGo(); holds = on(); } else holds = !how.some(x => x.type === 'TOGGLE');
  const thrUp = tryIt(best, RESX); B.reset();
  return {how, level, off, holds, thrUp};
}

/* ---------- ranges to enter in the flight controller ----------
   Levels in µs, sorted: each gets the range that ends half way to its neighbours, on the 25 µs steps of Betaflight. */
function ranges(us){
  const s = [...new Set(us.map(Math.round))].sort((a, b) => a - b), r = new Map(), snap = (x) => Math.max(900, Math.min(2100, Math.round(x / 25) * 25));
  s.forEach((x, i) => r.set(x, [i ? snap((s[i - 1] + x) / 2) : 900, i < s.length - 1 ? snap((x + s[i + 1]) / 2) : 2100]));
  return {of:(x) => r.get(Math.round(x)), close:s.some((x, i) => i && x - s[i - 1] < 60), n:s.length};
}
const us = (v, ppm) => Math.round((ppm || 1500) + v / 2);

/* ---------- 5. a group of buttons: one setting, a value per button ----------
   A value may be made of several numbers (two variables, a weight and its offset): one of them leads, the others follow it on
   a straight line. relation() finds this line, or null when the values follow none. */
function relation(vecs){
  if (!vecs.length || !vecs.every(v => v.length === vecs[0].length && v.every(Number.isFinite))) return null;
  const lead = vecs[0].findIndex((x, i) => vecs.some(v => v[i] !== x)); if (lead < 0) return null;
  const by = vecs.slice().sort((a, b) => a[lead] - b[lead]), lo = by[0], hi = by[by.length - 1], at = (j, x) => lo[j] + (hi[j] - lo[j]) * (x - lo[lead]) / (hi[lead] - lo[lead]);
  if (!vecs.every(v => v.every((y, j) => Math.abs(y - at(j, v[lead])) <= .5))) return null;
  return {lead, lo:lo[lead], hi:hi[lead], of:(x) => lo.map((_, j) => Math.round(at(j, x)))};
}
/* the value proposed for one more button: in the middle of the widest gap (the lowest one), so always between two values
   already chosen; with a single value, a little closer to zero. null: nothing sensible to propose */
function grow(vecs){
  const R = relation(vecs), near = (x, a, b) => { const q = Math.round(x / 5) * 5; return q > a && q < b ? q : Math.round(x); };
  if (!R){ if (vecs.length !== 1 || vecs[0].length !== 1 || Math.abs(vecs[0][0]) < 4) return null; const v = vecs[0][0], k = Math.max(Math.abs(v) - 20, Math.round(Math.abs(v) / 2)); return [v < 0 ? -k : k]; }
  const l = [...new Set(vecs.map(v => v[R.lead]))].sort((a, b) => a - b); let g = 0; l.forEach((x, i) => { if (i && x - l[i - 1] > l[g + 1] - l[g]) g = i - 1; });
  if (l[g + 1] - l[g] < 2) return null; return R.of(near((l[g] + l[g + 1]) / 2, l[g], l[g + 1]));
}
/* the lines switched by the logical switches of a group, one plain line each: [{k: 'mix' or 'inp', i, at: [line per switch], vecs}] */
const plainOf = (x) => isPlain(x) && /^-?\d+$/.test(String(x.weight)) && /^-?\d+$/.test(String(x.offset || 0));
function places(o, nums, lines){
  const out = [], get = lines || ((k, i) => arr(o && o[k === 'mix' ? 'mixData' : 'expoData']).filter(x => +x[k === 'mix' ? 'destCh' : 'chn'] === i));
  for (const [k, key, f] of [['mix', 'mixData', 'destCh'], ['inp', 'expoData', 'chn']]) for (const i of new Set(arr(o && o[key]).map(x => +x[f]))){
    const l = get(k, i), at = nums.map(n => l.filter(x => String(x.swtch) === 'L' + n)); if (!nums.length || !at.every(a => a.length === 1 && plainOf(a[0]) && String(a[0].srcRaw) === String(at[0][0].srcRaw))) continue;
    if (k === 'mix' && !at.every(a => String(a[0].srcRaw) === 'MAX')) continue;
    out.push({k, i, at:at.map(a => a[0]), vecs:at.map(a => [+a[0].weight, +a[0].offset || 0])});
  }
  return out;
}

const effect = (B, u) => whole(effectG(B, u)), switchEffect = (B, i) => whole(switchEffectG(B, i)), arming = (B, d, ch, isOn) => whole(armingG(B, d, ch, isOn));

return {relation, grow, places, idle, unused, ownOut, withModel, effectG, switchEffectG, armingG, units, outsAt, hasNone, deps, usersOf, kindOf, defaults, lines, simple, channels, propose, bench, effect, switchEffect, arming, ranges, us, POS, STICKS};
})();
if (typeof module !== 'undefined') module.exports = LINKS;
