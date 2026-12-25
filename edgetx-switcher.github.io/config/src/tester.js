/* The test, shared by the two pages of the editor (no screen here, checked by test/tester.js).
   There is ONE radio under test: the model of the set, computed by modelsim.js as the firmware does. The Buttons page
   and the Model page only show it and act on it, so what is done on one is seen on the other.
   An "Armed" switch or the slider of a channel does what a pilot does: it moves the controls of the model that lead to
   that value (switches, stick, pot, button of a page). When nothing in the model can give the value, the channel is
   forced for the test, and said so (forced); it goes back to the model as soon as the model moves it. */
const TESTER = (() => {
'use strict';
const RESX = 1024, STICKS = ['Rud', 'Ele', 'Thr', 'Ail'];
/* stick moved by the trim at each place of the radio (T1 right horizontal, T2 right vertical, T3 left vertical, T4 left horizontal), by stick mode */
const TRIMPOS = [[3, 3, 0, 0], [2, 1, 2, 1], [1, 2, 1, 2], [0, 0, 3, 3]];
const TRIM_NAME = {RUD:0, DIR:0, ELE:1, PRF:1, THR:2, GAZ:2, AIL:3};

function create(SIM, LK){
  let sim = null, text = null, radio = null, dep = null, slow = 60, sfWas = null, cont = null;
  const forced = new Map();                                       /* channel (from 0) → {v, was}: value forced, value computed then */
  const ui = {sticks:{}, pots:{}, lock:{}, free:{}};              /* what the views show: positions in %, padlocks closed ('sw:5', 'tr:0:1') */
  const M = () => sim.model;
  const settle = (m) => { let d = 0; for (const x of m.mixes) d = Math.max(d, (x.delayUp + x.delayDown) * (x.delayPrec ? 1 : 10) + (x.speedUp + x.speedDown) * (x.speedPrec ? 1 : 10)); for (const l of m.ls) if (l && l.func !== 'FUNC_NONE') d = Math.max(d, ((l.delay || 0) + (l.duration || 0)) * 10); return Math.max(24, Math.min(150, d + 6)); };
  /* the model under test. Changed by an edit: the test goes on; another model (or restart): it starts afresh */
  function load(tx, rd, o){
    rd = rd || null; if (sim && text === tx && radio === rd) return false;
    const old = sim && !(o && o.fresh) ? sim : null; let s; try { s = SIM.create(tx, rd); } catch (e) { drop(); return false; }
    if (old && old.model.swNames.join() !== s.model.swNames.join()){ ui.lock = {}; }
    if (old) s.adopt(old); else { ui.sticks = {}; ui.pots = {}; ui.lock = {}; forced.clear(); }
    ui.free = {}; sim = s; text = tx; radio = rd; dep = null; cont = null; sfWas = null; slow = settle(s.model);
    return true;
  }
  function drop(){ sim = null; text = null; radio = null; dep = null; cont = null; sfWas = null; forced.clear(); ui.sticks = {}; ui.pots = {}; ui.lock = {}; ui.free = {}; }
  /* as when the radio is switched on (created again: the engine keeps the saved states of the Sticky switches in the model) */
  function reset(){ if (!sim) return; sim = SIM.create(text, radio); ui.sticks = {}; ui.pots = {}; ui.lock = {}; ui.free = {}; forced.clear(); sfWas = null; cont = null; }
  const outs = () => { const o = sim.state().out; for (const [c, f] of forced){ if (!f.usb && Math.abs(o[c] - f.was) > 5) forced.delete(c); else o[c] = f.v; } return o; };   /* usb: received from the radio, kept by follow.js */
  const pct = (c) => outs()[c] / 10.24;
  const step = (n) => { if (sim && n > 0) sim.step(n); };

  /* ---------- a switch by its name in the buttons file: SA^ SA- SA_, L12, T1- … T4+, Ail-, AUTO (cut before), ! ---------- */
  function named(x){
    x = String(x || '').trim(); let neg = false, m; if (x[0] === '!'){ neg = true; x = x.slice(1); }
    if ((m = /^L0*(\d+)$/i.exec(x)) && +m[1] >= 1 && +m[1] <= 64) return {k:'ls', n:+m[1] - 1, neg};
    if ((m = /^(T([1-8])|RUD|ELE|THR|AIL|DIR|PRF|GAZ)([-+])$/i.exec(x))){ const md = radio ? Math.max(0, Math.min(3, M().stickMode)) : 1, i = m[2] ? (+m[2] > 4 ? +m[2] - 1 : TRIMPOS[+m[2] - 1][md]) : TRIM_NAME[m[1].toUpperCase()]; return {k:'trim', n:i, up:m[3] === '+', neg}; }
    if ((m = /^(S[A-Z]|SW\d)([\^\-_])$/i.exec(x))){ const i = M().swNames.indexOf(m[1].toUpperCase()); return i < 0 || M().swType[i] === 'NONE' ? null : {k:'sw', n:i, pos:{'^':0, '-':1, '_':2}[m[2]], neg}; }
    return null;
  }
  function isOn(x){
    if (!sim) return false; const s = named(x); if (!s) return false; let r;
    if (s.k === 'ls') r = !!sim.state().ls[s.n];
    else if (s.k === 'trim') r = sim.trimKey(s.n, s.up);
    else r = M().isFs[s.n] ? s.pos !== 1 && (s.pos === 2) === sim.state().cfs[s.n] : sim.state().hw[s.n] === s.pos;
    return s.neg ? !r : r;
  }
  const canPos = (s) => M().isFs[s.n] ? s.pos !== 1 : M().swType[s.n] === '3POS' || s.pos !== 1;
  /* can this name be put on and off by hand? (a logical switch follows other controls) */
  const canSet = (x) => { if (!sim) return false; const s = named(x); return !!s && (s.k === 'trim' || (s.k === 'sw' && canPos(s))); };
  /* a momentary control put on stays on: its padlock is closed, on both pages */
  function putSw(i, p){ if (M().isFs[i]) sim.setFs(i, p === 2); else sim.setSwitch(i, p); if (M().swType[i] === 'TOGGLE' && !M().isFs[i]) ui.lock['sw:' + i] = p === 2; }
  function setOn(x, on){
    const s = sim && named(x); if (!s || !canSet(x)) return false; if (isOn(x) === !!on) return true;
    const want = s.neg ? !on : !!on;
    if (s.k === 'trim'){ sim.setTrimKey(s.n, s.up, want); ui.lock['tr:' + s.n + ':' + (s.up ? 1 : 0)] = want; }
    else if (want) putSw(s.n, s.pos); else putSw(s.n, s.pos === 0 ? 2 : 0);
    step(3); return isOn(x) === !!on;
  }

  /* ---------- reaching a value of a channel ---------- */
  const deps = () => dep || (dep = LK.deps(obj ? obj(text) : {}, null));
  let obj = null;
  const swList = (ch) => { const d = deps().ch[ch], m = M(); return (d ? [...d.sw] : []).map(n => m.swNames.indexOf(n)).filter(i => i >= 0 && !m.isFs[i] && m.swType[i] !== 'NONE').slice(0, 4); };
  const posOf = (i) => M().swType[i] === '3POS' ? [0, 1, 2] : [0, 2];
  /* can these outputs of the script act on the channel? */
  const leads = (ch, out) => { const d = deps().ch[ch]; return !!d && (Object.keys(out.ls || {}).some(n => d.ls.has(+n)) || Object.keys(out.gv || {}).some(n => d.gv.has(+n))); };
  /* a stick or a pot that moves the channel over at least half of its travel: {k, n, lo, hi} (values at both ends) */
  function lever(ch){
    const hw = sim.state(), key = ch + '|' + hw.hw.join() + '|' + hw.fm; if (cont && cont.key === key) return cont.v;
    const base = sim.save(), m = M(), all = STICKS.map(n => ({k:'stick', n})).concat(m.pots.map((n, i) => ({k:'pot', n:i}))); let best = null;
    const at = (l, v) => { sim.restore(base); if (l.k === 'stick') sim.setStick(l.n, v); else sim.setPot(l.n, v); sim.step(slow); return sim.state().out[ch]; };
    for (const l of all){ const a = at(l, -RESX), b = at(l, RESX), c = at(l, 0); if (Math.abs(b - a) >= RESX && c > Math.min(a, b) && c < Math.max(a, b) && (!best || Math.abs(b - a) > Math.abs(best.hi - best.lo))) best = {k:l.k, n:l.n, lo:a, hi:b}; }
    sim.restore(base); cont = {key, v:best}; return best;
  }
  function moveLever(l, ch, v){
    const base = sim.save(), up = l.hi > l.lo, put = (x) => { if (l.k === 'stick') sim.setStick(l.n, x); else sim.setPot(l.n, x); };
    const at = (x) => { sim.restore(base); put(x); sim.step(slow); return sim.state().out[ch]; };
    let a = -RESX, b = RESX, g = l.hi === l.lo ? 0 : -RESX + 2 * RESX * Math.max(0, Math.min(1, (v - l.lo) / (l.hi - l.lo)));
    if (Math.abs(at(g) - v) <= 6) a = b = g;   /* a straight line, the usual case */
    else for (let k = 0; k < 9; k++){ const c = (a + b) / 2; if ((at(c) < v) === up) a = c; else b = c; }
    let x = (a + b) / 2; if (v <= Math.min(l.lo, l.hi)) x = up ? -RESX : RESX; if (v >= Math.max(l.lo, l.hi)) x = up ? RESX : -RESX;
    const p = Math.max(-100, Math.min(100, Math.round(x / 10.24)));
    sim.restore(base); put(p * 10.24); if (l.k === 'stick') ui.sticks[l.n] = p; else ui.pots[M().pots[l.n]] = p; sim.step(slow);
  }
  /* the fewest controls to move for ok(value of the channel): switches (up to three together, as they are now, then with
     the throttle low, as for arming) or one button of the pages. A momentary switch is let go when the value holds
     without it. Among equals, the one that changes the fewest other channels. null: no way */
  function reach(ch, ok, buttons){
    const base = sim.save(), m = M(), sw = swList(ch), hw0 = sim.state().hw, out0 = sim.state().out;
    const others = () => sim.state().out.reduce((n, v, c) => n + (c !== ch && Math.abs(v - out0[c]) > 5 ? 1 : 0), 0);
    let found = null;
    const better = (r) => { if (!found || r.cost < found.cost) found = r; };
    const trySw = (moves, thr) => {
      sim.restore(base); if (thr){ sim.setStick('Thr', -RESX); sim.step(24); }
      for (const [i, p] of moves) sim.setSwitch(i, p); sim.step(slow);
      const v1 = ok(sim.state().out[ch]), mom = moves.filter(([i, p]) => m.swType[i] === 'TOGGLE' && p === 2); let v2 = v1;
      if (mom.length){ for (const [i] of mom) sim.setSwitch(i, 0); sim.step(slow); v2 = ok(sim.state().out[ch]); }
      if (v1 || v2) better({moves, thr, hold:!v2, cost:(v2 ? 0 : 1000) + 2 * others() + (moves.some(([i, p]) => m.swType[i] === 'TOGGLE' && !p) ? 0 : 1)});   /* one held is let go first */
    };
    const tryBtn = (b) => { sim.restore(base); write(b.out); sim.step(slow); if (ok(sim.state().out[ch])) better({btn:b, cost:others()}); };
    const bs = (buttons || []).filter(b => leads(ch, b.out));
    for (const thr of [false, true]){
      for (let size = 1; size <= 3 && !(found && !found.hold); size++){
        const walk = (k, acc) => { if (acc.length === size){ trySw(acc, thr); return; } if (k >= sw.length) return; for (const p of posOf(sw[k])) if (p !== hw0[sw[k]]) walk(k + 1, acc.concat([[sw[k], p]])); walk(k + 1, acc); };
        if (size === 1 && !thr) bs.forEach(tryBtn);
        walk(0, []);
      }
      if (found) break; if (sw.length && thr === false){ sim.restore(base); sim.setStick('Thr', -RESX); sim.step(slow); if (ok(sim.state().out[ch])){ better({moves:[], thr:true, hold:false, cost:others()}); break; } }
    }
    sim.restore(base); return found;
  }
  /* the outputs of the buttons as the script writes them, a few at a time (the radio keeps 8 orders) */
  function write(o){ let k = 0; const st = sim.state(); for (const [n, on] of Object.entries(o.ls || {})){ const i = +n - 1, l = M().ls[i]; if (l && l.func === 'FUNC_STICKY' && st.ls[i] !== !!on){ sim.setStickySwitch(i, !!on); if (++k % 6 === 0) sim.step(12); } } for (const [g, v] of Object.entries(o.gv || {})) if (sim.getGlobalVariable(+g - 1, 0) !== v) sim.setGlobalVariable(+g - 1, 0, v); }
  function play(r){
    if (r.thr){ sim.setStick('Thr', -RESX); ui.sticks.Thr = -100; sim.step(24); }
    for (const [i, p] of r.moves || []) putSw(i, p); sim.step(slow);
    if (!r.hold) for (const [i, p] of r.moves || []) if (M().swType[i] === 'TOGGLE' && p === 2){ putSw(i, 0); sim.step(6); }
  }
  /* go(ch, value in %, same): same(a, b) tells whether two values in % show the same thing. Returns 'same' (already
     there), 'done' (controls moved), {btn} (a button of the pages has to be pressed by the caller) or 'forced' */
  function go(ch, v, same, buttons){
    same = same || ((a, b) => Math.abs(a - b) < 1); const raw = Math.round(v * 10.24), now = outs()[ch];
    const f = forced.get(ch);
    const l = lever(ch); if (l){ forced.delete(ch); moveLever(l, ch, raw); return 'done'; }
    if (same(now / 10.24, v)) return 'same';
    if (f){ forced.delete(ch); if (same(sim.state().out[ch] / 10.24, v)) return 'done'; }
    const r = reach(ch, (x) => same(x / 10.24, v), buttons);
    if (r && r.btn) return {btn:r.btn};
    if (r){ play(r); return 'done'; }
    force(ch, v); return 'forced';
  }
  const force = (ch, v) => { forced.set(ch, {v:Math.round(v * 10.24), was:sim.state().out[ch]}); };

  /* the tracks (PLAY_TRACK) to play now: when their switch comes on ("!1x": not at the start), then every n seconds */
  function tracks(now){
    if (!sim) return []; const on = sim.sfOn(), first = !sfWas, was = sfWas || [], out = []; sfWas = on.map((v, i) => v ? (was[i] || 0) : 0);
    M().sfs.forEach((f, i) => { if (f.func !== 'PLAY_TRACK' || !on[i] || !f.p || f.p[1] === '0') return; const rep = String(f.p[2] || '1x');
      if (!was[i]){ sfWas[i] = now || 1; if (!(first && rep === '!1x')) out.push(f.p[0]); }
      else if (/^\d+$/.test(rep) && +rep > 0 && now - was[i] >= +rep * 1000){ sfWas[i] = now; out.push(f.p[0]); } });
    return out;
  }
  /* the beeps of the model since the last call, in the order of the radio (modelsim.js takeBeeps) */
  const beeps = () => sim ? sim.takeBeeps() : [];
  /* what each trim shows, by place T1 to T4, in trim steps */
  const trims = () => { const md = radio ? Math.max(0, Math.min(3, M().stickMode)) : 1; return TRIMPOS.map(r => { const x = sim.trimState(r[md]); return x.mode === 'trim' ? x.v : 0; }); };
  /* forced, and it has to be said (a value received from the radio a moment ago may still find its control) */
  const imposed = (c) => { const f = forced.get(c); return !!f && !f.wait; };
  return {load, drop, reset, step, outs, pct, isOn, canSet, setOn, named, go, force, forced, imposed, lever, reach, write, putSw, tracks, beeps, trims, ui, swList, posOf, leads, get slow(){ return slow; },
    setReader(f){ obj = f; }, get sim(){ return sim; }, get text(){ return text; }};
}
return {create, TRIMPOS};
})();
if (typeof module !== 'undefined') module.exports = TESTER;
