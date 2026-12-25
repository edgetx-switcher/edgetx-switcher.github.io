/* ===== TELE: is the state asked by a channel confirmed by the drone? ([TELEMETRY], port of the engine
   SCRIPTS/FUNCTIONS/swpage.lua: decode, says, watch, teleCycle, initTele). Same rules, same delays, same single
   announcement. Checked against the Lua engine itself by test/tele.py ===== */
const TELE = (() => {
'use strict';
const TTICK = 10, TGRACE = 1000, TSAME = 500, TLOST = 1000;           /* 1/100 s, as in the script */
/* text of the flight mode sensor: Betaflight adds * (or ! or ?) when disarmed; INAV writes OK, WAIT or !ERR */
function decode(s, v){
  s.v = v; s.txt = null; s.num = null; s.arm = null;
  if (typeof v === 'number') s.num = v;
  else if (typeof v === 'string'){
    let u = v.replace(/[a-z]+/g, m => m.toUpperCase()); if (u === '') return;
    if (u !== '!FS!'){ const dis = '*!?'.includes(u.slice(-1)); if (dis && u.length > 1) u = u.slice(0, -1); s.arm = !(dis || u === 'OK' || u === 'WAIT' || u === '!ERR'); }
    s.txt = u;
  }
}
/* 1 yes, -1 no, 0 the sensor says nothing about it */
function says(q, s){
  if (!q) return 0;
  if (q.op <= 2) return s.arm === null ? 0 : s.arm === (q.op === 1) ? 1 : -1;
  if (q.op <= 4){ if (!s.txt) return 0; const hit = q.set.has(s.txt); return q.op === 4 ? (hit ? -1 : 1) : hit ? 1 : 0; }
  if (s.num === null) return 0;
  return (q.op === 5 ? s.num > q.n : s.num < q.n) ? 1 : -1;
}
/* te: cfg.tele of the loader (radio.js). io: {chan(ch from 1) -> percent or null, rssi(), sensor(name) -> null (absent)
   or [value, is it recent], say(own announcement or null: the common one),
   own(row) -> is the file of its own announcement there (if not: the common one), force(row) -> 1, -1 or undefined (test) } */
function create(te, io){
  let tTele = -TTICK, tLink = null, linkOn = false, tS = null, marks = 0;
  const sens = new Map(), rows = te.list.map(c => ({c, k:-1, mark:0, said:false, tBad:null, tCmd:null}));
  for (const c of te.list) if (!sens.has(c.src)) sens.set(c.src, {name:c.src, seen:false, cur:false, v:undefined, txt:null, num:null, arm:null});
  function watch(w, s, t){
    const c = w.c, pct = io.chan(c.ch); if (typeof pct !== 'number') return;
    const vals = c.vals; let k = -1, dm;
    for (let i = 0; i < vals.length; i++){ const d = Math.abs(vals[i].v - pct); if (dm === undefined || d < dm){ dm = d; k = i; } }
    if (k < 0) return;
    if (k !== w.k){ if (w.k >= 0) w.tCmd = t; w.k = k; w.tBad = null; w.said = false; w.mark = 0; }
    const q = vals[k].q; let r = 0; const forced = io.force && q ? io.force(c) : undefined;
    if (tLink === null) w.tCmd = null;
    else if (!q) r = 0;
    else if (!linkOn){ if (w.tCmd !== null && w.tCmd >= tLink) r = -1; }
    else if (forced !== undefined) r = forced;
    else if (!s.cur) r = -1;
    else { r = says(q, s); if (r === 0 && q.op === 3) for (let i = 0; i < vals.length; i++) if (i !== k && says(vals[i].q, s) === 1) r = -1; }
    if (r >= 0){ w.mark = r; w.tBad = null; if (r === 1 || tLink === null) w.said = false; return; }
    let d = c.delay || te.delay; if (!s.seen && forced === undefined && d < TGRACE) d = TGRACE;
    if (w.tBad === null){ w.tBad = t; w.mark = 0; }
    if (t - w.tBad >= d){
      w.mark = 2;
      if (!w.said){ w.said = true; if (c.snd && (!io.own || io.own(c))) io.say(c.snd, c); else if (tS === null || t - tS >= TSAME){ tS = t; io.say(null, c); } }
    }
  }
  /* t in 1/100 s; true when a mark has changed */
  function cycle(t){
    if (t - tTele < TTICK) return false; tTele = t;
    const rssi = io.rssi(); linkOn = typeof rssi === 'number' && rssi > 0;
    if (linkOn) tLink = t;
    else if (tLink !== null && t - tLink > TLOST){ tLink = null; for (const s of sens.values()){ s.seen = false; s.v = undefined; } }
    for (const s of sens.values()){ s.cur = false; if (linkOn){ const a = io.sensor(s.name); if (a && a[0] !== null && a[0] !== undefined && a[1]){ if (a[0] !== s.v) decode(s, a[0]); s.seen = true; s.cur = true; } } }
    let m = 0, x = 1; for (const w of rows){ watch(w, sens.get(w.c.src), t); m += w.mark * x; x *= 4; }
    const ch = m !== marks; marks = m; return ch;
  }
  return {cycle, get marks(){ return marks; }, mark:(ch) => { const w = rows.find(r => r.c.ch === ch); return w ? w.mark : 0; }, get wait(){ return rows.some(w => w.tBad !== null && w.mark === 0); }};
}
return {create, decode, says};
})();
if (typeof module !== 'undefined') module.exports = TELE;
