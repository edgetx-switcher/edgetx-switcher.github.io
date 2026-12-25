/* The real radio drives the test (no screen here, checked by test/follow.js).
   Plugged in "USB Joystick (HID)" mode, an EdgeTX radio sends its channels to the computer: CH1 to CH8 with their value,
   CH9 to CH32 only as "above zero" or not (radio/src/usb_joystick.cpp, classic mode). It sends neither its sticks, nor
   its switches, nor the page shown. PAD reads what the browser gives of it; the follower then moves the controls of the
   model under test (tester.js) until the model gives the same channels: sticks and pots by the slope of the channels,
   then the fewest switches or buttons of the pages. A channel that no control explains is forced to the value received. */
const FOLLOW = (() => {
'use strict';
const RESX = 1024, TOL = 14, FINE = 2, HOLD = 110, NCH = 32;
const STICKS = ['Rud', 'Ele', 'Thr', 'Ail'];

/* ---------- what the browser gives ---------- */
/* vendor 1209, product 4F54: the USB joystick of every EdgeTX radio (usbd_desc.c) */
const isRadio = (g) => !!g && /vendor:\s*1209\s+product:\s*4f54|^0*1209-0*4f54-/i.test(g.id || '');
const nameOf = (g) => String((g && g.id) || '').replace(/^0*1209-0*4f54-/i, '').replace(/\s*\((?:STANDARD GAMEPAD\s*)?Vendor:.*$/i, '').replace(/^(?:OpenTX|EdgeTX)\s+(?=\S)/i, '').replace(/\s*Joystick\s*$/i, '').trim() || 'EdgeTX';
/* Chrome and Edge on a computer: 8 axes and 24 buttons in the order of the radio. Chrome on Android (156 and later): the
   same 8 axes in another order, CH7 from 0 to 1 (Android does not centre a "throttle"), and 13 of the buttons (15 from
   version 162). Earlier: 4 axes only */
const AND_AX = [0, 1, 4, 2, 3, 5, 6, 7];                                           /* CH1 to CH8 → axis */
const AND_BT = {0:9, 1:10, 2:12, 3:13, 4:15, 5:16, 6:17, 7:18, 8:19, 9:20, 16:21, 10:22, 11:23, 17:11, 18:14};   /* button → channel */
const kindOf = (g) => { const a = g.axes.length, b = g.buttons.length; return a === 8 && b === 24 ? 'full' : a === 8 && b >= 12 && b < 24 ? 'android' : a < 8 && b < 24 ? 'few' : 'other'; };
/* An axis at exactly 0 has not been received yet: the centre of a channel is 1024 of 2047, never 0. An axis received once
   may then be 0 (the dead zone of Linux). Everything at 0 together: the browser has stopped reading (page hidden) */
function pad(){
  let seen = [], got = [], whole = null, key = '';
  function read(g){
    const kind = kindOf(g), k = g.index + '|' + g.id + '|' + kind; if (k !== key){ key = k; seen = []; got = []; whole = null; }
    if (kind !== 'full' && kind !== 'android') return {kind, ch:null};
    const and = kind === 'android', on = (i) => !!g.buttons[i] && !!(g.buttons[i].pressed || g.buttons[i].value > 0.5);
    if (g.axes.every(v => v === 0) && !g.buttons.some((b, i) => on(i))) return {kind, ch:null};
    const ch = new Array(NCH).fill(null);
    for (let c = 0; c < 8; c++){ const v = g.axes[and ? AND_AX[c] : c]; if (v !== 0) seen[c] = true; if (seen[c]) ch[c] = Math.max(-RESX, Math.min(RESX - 1, Math.round((and && c === 6 ? v : (v + 1) / 2) * 2047) - RESX)); }
    /* the first reading has every axis: the browser reads whole reports. Else it only hears of what changes, and a
       button is known once it has been seen on */
    if (whole === null) whole = !and && ch.slice(0, 8).every(v => v !== null);
    for (let b = 0; b < g.buttons.length; b++){ const c = and ? AND_BT[b] : b + 9; if (!c || c > NCH) continue; const p = on(b); if (p) got[c] = true; if (whole || got[c]) ch[c - 1] = p; }
    return {kind, ch};
  }
  /* the channels this browser can give */
  const reach = (g) => { const and = kindOf(g) === 'android', l = []; for (let c = 1; c <= NCH; c++) if (c <= 8 || !and || Object.keys(AND_BT).some(b => AND_BT[b] === c && +b < g.buttons.length)) l.push(c); return l; };
  return {read, reach, reset(){ key = ''; }};
}
const find = (list) => { const l = [...(list || [])].filter(g => isRadio(g) && g.connected !== false); return l.find(g => ['full', 'android'].includes(kindOf(g))) || l[0] || null; };

/* ---------- the follower ----------
   env.moves(): buttons that can be pressed, those of the page shown first: [{page, isF, n, txt, out, mom}]; env.press(b);
   env.locked(): the buttons do nothing (armed); env.armCh(): channel of the arming, from 0, or -1 */
function create(T, env){
  let want = new Array(NCH).fill(null), since = new Array(NCH).fill(0), fail = {}, J = null, jKey = '', last = null, bad = 0, job = null, flat = new Array(8).fill(NaN);
  const sim = () => T.sim, clip = (v) => Math.max(-RESX, Math.min(RESX - 1, v));
  const isAna = (c) => c < 8;
  const clock = env.clock || (() => performance.now()), BUDGET = env.budget || 10;   /* ms given to a search at each look: a phone keeps up */
  const fits = (c, o, W) => { const w = (W || want)[c]; return w === null ? true : isAna(c) ? Math.abs(clip(o) - w) <= TOL : (o > 0) === w; };
  const misses = (out, W) => { let n = 0; for (let c = 0; c < NCH; c++) if (!fits(c, out[c], W)) n++; return n; };
  function feed(ch, now){
    for (let c = 0; c < NCH; c++){ const w = ch[c]; if (w === null || w === undefined) continue; const o = want[c]; if (o === null || (isAna(c) ? Math.abs(w - o) > TOL : w !== o)) since[c] = now; want[c] = w; }
  }
  function clear(){ for (const [c, f] of T.forced) if (f.usb) T.forced.delete(c); }
  function reset(){ clear(); want.fill(null); since.fill(0); fail = {}; J = null; jKey = ''; last = null; bad = 0; job = null; flat.fill(NaN); }

  /* ----- sticks and pots: what each one does to each channel around where it is, then the smallest move that gives
     the channels received (several channels at once: elevons, V-tail, mixes) ----- */
  const ana = () => sim().state().ana;
  const put = (v) => v.forEach((x, i) => sim().setAnalog(i, x));
  const ctlKey = (s) => s.hw.join() + '|' + s.cfs.join() + '|' + s.fm + '|' + s.gv.join(), stateKey = () => { const s = sim().state(); return ctlKey(s) + '|' + s.ls.join(); };
  function slopes(base, at, n){
    const N = at.length, m = []; for (let i = 0; i < N; i++){ const a = Math.max(-RESX, at[i] - 90), b = Math.min(RESX, at[i] + 90), o = [];
      for (const x of [a, b]){ sim().restore(base); sim().setAnalog(i, x); sim().step(n); o.push(sim().state().out); }
      m.push(o[0].slice(0, 8).map((v, c) => (o[1][c] - v) / (b - a))); } sim().restore(base); return m;
  }
  /* (JtJ + λ)d = Jt·e, by elimination; a pot is moved less willingly than a stick */
  function solve(m, e, free){
    const N = free.length, A = free.map((i, r) => free.map((j, q) => m[i].reduce((s, v, c) => s + (e[c] === null ? 0 : v * m[j][c]), 0) + (r === q ? (i < 4 ? 1e-4 : 4e-3) : 0))), b = free.map(i => m[i].reduce((s, v, c) => s + (e[c] === null ? 0 : v * e[c]), 0));
    for (let k = 0; k < N; k++){ let p = k; for (let r = k + 1; r < N; r++) if (Math.abs(A[r][k]) > Math.abs(A[p][k])) p = r; [A[k], A[p]] = [A[p], A[k]]; [b[k], b[p]] = [b[p], b[k]];
      for (let r = k + 1; r < N; r++){ const f = A[r][k] / A[k][k]; for (let q = k; q < N; q++) A[r][q] -= f * A[k][q]; b[r] -= f * b[k]; } }
    const d = new Array(N).fill(0); for (let k = N - 1; k >= 0; k--){ let s = b[k]; for (let q = k + 1; q < N; q++) s -= A[k][q] * d[q]; d[k] = s / A[k][k]; } return d;
  }
  /* positions of the sticks and pots that bring the channels nearest to those received, from the state of the engine,
     which is left as it was: {at, out, w: error left on the channels they can move, moved} */
  function track(n, rounds, W){
    W = W || want; const base = sim().save(); let at = ana(), out = sim().state().out, e, w; const k = stateKey(); if (!J || jKey !== k){ J = slopes(base, at, n); jKey = k; }
    const err = () => { w = 0; e = []; for (let c = 0; c < 8; c++){ const x = W[c] === null || !J.some(r => Math.abs(r[c]) > 0.02) ? null : W[c] - clip(out[c]); e.push(x); if (x !== null) w = Math.max(w, Math.abs(x)); } };
    err(); let best = {at, out, w, moved:false};
    for (let r = 0; r < rounds && w > FINE; r++){
      const free = at.map((_, i) => i).filter(i => J[i].some(v => Math.abs(v) > 0.02)), next = at.slice(), d = solve(J, e, free);
      free.forEach((i, m) => { next[i] = Math.max(-RESX, Math.min(RESX, Math.round(at[i] + d[m]))); });
      if (next.join() === at.join()) break;
      sim().restore(base); put(next); sim().step(n); at = next; out = sim().state().out; const w0 = w; err(); if (w < best.w) best = {at, out, w, moved:true};
      if (w > FINE && w > w0 / 2){ J = slopes(base, at, n); jKey = k; }   /* a curve: its slope here */
    }
    sim().restore(base); return best;
  }
  function show(){ const a = ana(); for (const n of STICKS) T.ui.sticks[n] = Math.round(a[sim().stickIndex(n)] / 10.24); sim().model.pots.forEach((n, i) => { T.ui.pots[n] = Math.round(a[4 + i] / 10.24); }); }

  /* ----- switches and buttons: every single one, then two and three switches together, then the same with the throttle
     low for a moment (as for arming); the one that leaves the fewest channels wrong, then the lightest gesture ----- */
  const ana8 = [0, 1, 2, 3, 4, 5, 6, 7];
  function low(){ const a = sim().stickIndex('Thr'), v = sim().analog(a); sim().setAnalog(a, -RESX); sim().step(24); return () => { sim().step(T.slow); sim().setAnalog(a, v); }; }
  const mom = (i) => sim().model.swType[i] === 'TOGGLE' && !sim().model.isFs[i];
  function setAll(l, hold){ for (const [i, p] of l) if (sim().model.isFs[i]) sim().setFs(i, p === 2); else sim().setSwitch(i, p); if (!hold){ sim().step(T.slow); for (const [i, p] of l) if (mom(i) && p === 2) sim().setSwitch(i, 0); } }
  /* {moves: [[switch, position]], hold, thr}, {pot, v} or {btn}; 'soon': nothing to do, the model is on its way (delay,
     slow); null: no way. A generator: it stops after each try, the test goes on, and it starts again from its own copy */
  function* search(ch, W, buttons){
    const m = sim().model, base = sim().save(), slow = T.slow, st0 = sim().state(), hw0 = st0.hw; let best = null, n0 = 0;
    const settle = () => { sim().step(slow); let out = sim().state().out, extra = 0; if (ana8.some(c => !fits(c, out[c], W))){ J = null; const r = track(3, 5, W); if (r.moved){ out = r.out; extra = 1; } } return [out, extra]; };
    const rate = (c) => { const [out, extra] = settle(), n = misses(out, W); if (n < n0 && fits(ch, out[ch], W)){ const cost = n * 100 + c.cost + extra + 0.1 * out.reduce((t, v, i) => t + (Math.abs(v - st0.out[i]) > 5 ? 1 : 0), 0); if (!best || cost < best.cost) best = Object.assign({}, c, {cost}); } };
    const [o0] = settle(); n0 = misses(o0, W); if (fits(ch, o0[ch], W)) return 'soon'; yield;
    const sw = T.swList(ch), pos = (i) => T.posOf(i).filter(p => p !== hw0[i]), fs = buttons ? [] : m.isFs.map((f, i) => f ? i : -1).filter(i => i >= 0), held = (l) => l.some(([i, p]) => mom(i) && p === 2);
    function* moves(l, thr){ for (const hold of held(l) ? [false, true] : [true]){ sim().restore(base); const up = thr && low(); setAll(l, hold); if (up) up(); rate({moves:l, hold, thr:!!thr, cost:l.length + (hold && held(l) ? 0.5 : 0) - (l.some(([i, p]) => mom(i) && p !== 2) ? 0.5 : 0)});   /* one held is let go first */ yield; } }
    function* some(size, thr, k, acc){ if (acc.length === size){ yield* moves(acc, thr); return; } if (k >= sw.length) return; for (const p of pos(sw[k])) yield* some(size, thr, k + 1, acc.concat([[sw[k], p]])); yield* some(size, thr, k + 1, acc); }
    yield* some(1, false, 0, []); for (const i of fs) yield* moves([[i, st0.cfs[i] ? 0 : 2]]);
    for (const b of (buttons || []).filter(x => T.leads(ch, x.out))){ sim().restore(base); T.write(b.out); rate({btn:b, cost:1 + (b.other ? 0.4 : 0) + (b.isF ? 0.2 : 0) + (b.mom ? 0.3 : 0)}); yield; }
    /* a pot that no channel received with a value tells, but that puts a logical switch on */
    if (!best){ sim().restore(base); const s8 = slopes(base, st0.ana, 3); for (let i = 4; i < st0.ana.length; i++) if (!s8[i].some((v, c) => W[c] !== null && Math.abs(v) > 0.02)) for (const v of [-RESX, 0, RESX]) if (Math.abs(v - st0.ana[i]) > 100){ sim().restore(base); sim().setAnalog(i, v); rate({pot:i, v, cost:1.2 + Math.abs(v - st0.ana[i]) / 8192}); yield; } }
    const thr = sim().stickIndex('Thr'); if (!best) yield* some(2, false, 0, []); if (!best) yield* some(3, false, 0, []);
    for (let k = 1; k <= 3 && !best && sw.length && st0.ana[thr] > -RESX; k++) yield* some(k, true, 0, []);
    return best;
  }
  /* a slice of a search: the engine is given back as it was, whatever happens */
  function slice(j){
    const cur = sim().save(), J0 = J, k0 = jKey, t0 = clock(); let r = null; sim().restore(j.at);
    try { do { r = j.gen.next(); } while (!r.done && clock() - t0 < BUDGET); j.at = r.done ? null : sim().save(); return r; }
    finally { if (!r) job = null; sim().restore(cur); J = J0; jKey = k0; }
  }
  function apply(r, ch){
    const m = sim().model;
    if (r.btn) env.press(r.btn); else if (r.pot !== undefined){ sim().setAnalog(r.pot, r.v); show(); sim().step(T.slow); }
    else { const up = r.thr && low(); for (const [i, p] of r.moves) T.putSw(i, p); if (!r.hold){ sim().step(T.slow); for (const [i, p] of r.moves) if (mom(i) && p === 2) T.putSw(i, 0); } if (up) up(); sim().step(T.slow); }
    last = {ch:ch + 1, btn:r.btn || null, pot:r.pot === undefined ? undefined : r.pot - 4, v:r.v, moves:r.pot !== undefined ? [m.pots[r.pot - 4]] : r.moves ? r.moves.map(([i, p]) => m.swNames[i] + (m.isFs[i] || (mom(i) && p === 2) ? '' : p === 0 ? '↑' : p === 1 ? '−' : '↓')) : null}; J = null;
  }

  /* the pages or the model have changed: what was being looked for may no longer exist */
  function drop(){ job = null; fail = {}; }
  const moves = (lock) => { const l = env.moves(); return l && lock ? [] : l; };   /* null: no buttons file, the function switches are moved */
  /* one look at the radio: at most one gesture found, so that nothing ever waits. Returns true when something moved */
  function run(now){
    if (!sim()) return false; let moved = false, out = sim().state().out;
    if (ana8.some(c => want[c] !== null && Math.abs(clip(out[c]) - want[c]) > FINE)){
      const r = track(2, 3); if (r.moved){ put(r.at); out = r.out; moved = true; } bad = r.w > TOL ? bad + 1 : 0;
      /* no slope to follow (an output at its limit, a flat part of a curve): the whole travel of the stick is searched */
      const c = ana8.find(c2 => !fits(c2, out[c2]) && !(Math.abs(flat[c2] - want[c2]) <= TOL) && (bad > 4 || !J.some(q => Math.abs(q[c2]) > 0.02)) && T.lever(c2));
      if (c !== undefined){ bad = 0; const base = sim().save(), n = misses(out); T.go(c, want[c] / 10.24); const o2 = sim().state().out; if (misses(o2) < n){ out = o2; moved = true; J = null; flat[c] = NaN; } else { sim().restore(base); flat[c] = want[c]; } }
      if (moved) show();
    }
    const l = []; for (let c = 0; c < NCH; c++) if (!fits(c, out[c]) && now - since[c] >= HOLD) l.push(c); else delete fail[c];
    const arm = env.armCh(), lock = env.locked(), key = ctlKey(sim().state()) + '|' + lock, bits = want.slice(8).join();
    if (job && (job.sim !== sim() || job.key !== key || job.bits !== bits || !l.includes(job.ch) || (isAna(job.ch) && Math.abs(job.W[job.ch] - want[job.ch]) > TOL))) job = null;
    if (!job && l.length){
      const first = (c) => c === arm ? (lock ? 0 : 2) : 1; l.sort((a, b) => first(a) - first(b));   /* disarmed first, armed last: the buttons do nothing while armed */
      const c = l.find(c2 => { const f = fail[c2]; return !(f && (isAna(c2) ? Math.abs(f.w - want[c2]) <= TOL : f.w === want[c2]) && (f.key === key || now - f.at < 1500)); });
      if (c !== undefined){
        /* a pot that no channel with a value tells: at half of its travel, on the side the radio says */
        const v = !isAna(c) && T.lever(c); if (v && v.k === 'pot'){ T.go(c, want[c] ? 50 : -50); J = null; show(); out = sim().state().out; moved = true; }
        else { const W = want.map((w, c2) => now - since[c2] >= HOLD || c2 === c ? w : null); job = {ch:c, W, key, bits, sim:sim(), at:sim().save(), gen:search(c, W, moves(lock))}; }
      }
    }
    if (job){
      const r = slice(job); if (r.done){ const c = job.ch; job = null;
        if (r.value === 'soon') delete fail[c]; else if (r.value){ apply(r.value, c); moved = true; fail = {}; out = sim().state().out; } else fail[c] = {w:want[c], key:ctlKey(sim().state()) + '|' + env.locked(), at:now}; }
    }
    force(out, now); return moved;
  }
  /* what no control gives is forced to the value received; "wait": seen a moment ago, a control may still be found */
  function force(out, now){
    for (let c = 0; c < NCH; c++){ const f = T.forced.get(c); if (want[c] === null || fits(c, out[c])){ if (f && (f.usb || want[c] !== null)) T.forced.delete(c); continue; }
      T.forced.set(c, {v:isAna(c) ? want[c] : want[c] ? RESX : -RESX, was:out[c], usb:true, wait:!fail[c] && now - since[c] < 3000}); }
  }
  /* channels received, not received yet, that the model does not explain */
  const status = () => ({known:want.map((w, c) => w === null ? 0 : c + 1).filter(Boolean), missing:[1, 2, 3, 4, 5, 6, 7, 8].filter(c => want[c - 1] === null), forced:[...T.forced].filter(([c, f]) => f.usb && !f.wait).map(([c]) => c + 1), last});
  /* how many channels the model does not give as the radio sends them: now, and once settled with the sticks where they give
     them (after a gesture made here); the test is left as it was */
  const count = () => misses(sim().state().out);
  /* everything received is explained, or was given up: nothing is being looked for any more */
  const calm = () => { const o = sim().state().out; return !job && want.every((w, c) => fits(c, o[c]) || !!fail[c]); };
  function settled(){ const base = sim().save(); sim().step(T.slow); const n = misses(track(3, 5).out); sim().restore(base); J = null; return n; }
  /* ----- what the radio tells of each control of this model, the others at rest: everything ('all'); a pot: only the levels it passes ('step');
     a switch: some positions look the same ('part'), or something changes only together with another switch ('with'), or in a rarer case
     ('rare'); nothing ('none'). can: the channels this browser gives, from 1 ----- */
  let study = null;
  function* survey(can){
    const m = sim().model, rest = () => sim().state().out.map(clip), NM = ['↑', '−', '↓'], thr = sim().stickIndex('Thr'), hands = m.swNames.map((_, i) => i).filter(i => !m.isFs[i] && m.swType[i] !== 'NONE');
    const near = (a, b) => !a.some((v, c) => can.includes(c + 1) && (isAna(c) ? Math.abs(v - b[c]) > TOL : (v > 0) !== (b[c] > 0)));
    for (const i of hands) sim().setSwitch(i, 0); for (let i = 0; i < 4 + m.pots.length; i++) sim().setAnalog(i, i === thr ? -RESX : 0); sim().step(T.slow * 2); const base = sim().save(), list = [];
    const at = (f) => { sim().restore(base); f(); sim().step(T.slow); return rest(); }, sw = (i, p) => m.isFs[i] ? sim().setFs(i, p === 2) : sim().setSwitch(i, p);
    const groups = (i, more) => { const g = []; for (const p of T.posOf(i)){ const o = at(() => { if (more) more(); sw(i, p); }), x = g.find(q => near(q.o, o)); if (x) x.l.push(NM[p]); else g.push({o, l:[NM[p]]}); } return g.map(x => x.l); };
    for (let i = 0; i < 4 + m.pots.length; i++){
      let best = {how:'none'}; for (const up of i === thr ? [0] : [0, 1]){
        const put1 = (v) => at(() => { if (up) sim().setAnalog(thr, 0); sim().setAnalog(i, v); }), ch = new Set(), cut = []; let ref = put1(-RESX), was = -RESX, n = 0;
        for (let v = -RESX + 64; v <= RESX; v += 64){ const o = put1(v); if (!near(ref, o)){ n++; o.forEach((x, c) => { if (can.includes(c + 1) && (isAna(c) ? Math.abs(x - ref[c]) > TOL : (x > 0) !== (ref[c] > 0))) ch.add(c + 1); }); if (cut.length < 6){ let a = was, b = v; while (b - a > 2){ const q = (a + b) >> 1; if (near(ref, put1(q))) a = q; else b = q; } cut.push(Math.round(b / 10.24)); } ref = o; } was = v; yield; }
        if (n > 5){ best = {how:'all'}; break; } if (n && best.how === 'none') best = {how:'step', cut, ch:[...ch]};
      }
      list.push(Object.assign({k:i < 4 ? 'stick' : 'pot', i:i < 4 ? i : i - 4}, best));
    }
    for (const i of m.swNames.map((_, q) => q).filter(q => m.isFs[q] || hands.includes(q))){
      const g = groups(i), full = T.posOf(i).length; yield; if (g.length === full){ list.push({k:'sw', i, how:'all'}); continue; } if (g.length > 1){ list.push({k:'sw', i, how:'part', same:g.filter(l => l.length > 1)}); continue; }
      const w = []; for (const j of hands) if (j !== i) for (const p of T.posOf(j)) if (p && !w.includes(j)){ if (groups(i, () => sw(j, p)).length > 1) w.push(j); yield; }
      const high = !w.length && groups(i, () => sim().setAnalog(thr, RESX)).length > 1; list.push(w.length ? {k:'sw', i, how:'with', w} : {k:'sw', i, how:high || can.some(c => T.swList(c - 1).includes(i)) ? 'rare' : 'none'}); yield;
    }
    return list;
  }
  /* a little at each look, when nothing is being searched; true once when it is known (again: another model, another browser) */
  function learn(can){
    if (!sim() || job) return false; const k = can.join(); if (!study || study.sim !== sim() || study.k !== k) study = {sim:sim(), k, at:sim().save(), gen:survey(can), list:null}; if (study.list) return false;
    const r = slice(study); if (!r.done) return false; study.list = r.value; return true;
  }
  /* the buttons whose press changes nothing the radio sends, from where the test is */
  function mute(list, can){
    const base = sim().save(), see = (o) => o.map((v, c) => want[c] === null && !(can && can.includes(c + 1)) ? '' : isAna(c) ? Math.round(clip(v) / TOL) : v > 0).join(), at = (b) => { sim().restore(base); put([0, 0, 0, 0].map((_, i) => i === sim().stickIndex('Thr') ? -RESX : 0)); if (b) T.write(b.out); sim().step(T.slow); return see(sim().state().out); };
    const s0 = at(null), r = list.map(b => [b, at(b)]); sim().restore(base); return {now:s0, list:r};
  }
  return {feed, run, reset, drop, clear, status, count, settled, calm, mute, learn, get searching(){ return !!job; }, get controls(){ return study && study.sim === T.sim ? study.list : null; }, get want(){ return want; }};
}
return {isRadio, nameOf, kindOf, pad, find, create, TOL, HOLD};
})();
if (typeof module !== 'undefined') module.exports = FOLLOW;
