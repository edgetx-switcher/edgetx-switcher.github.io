/* ===== BEEPS: from the tones of the radio to what is heard and seen in TEST (no screen here, checked by test/beep.js) =====
   A tone is what the firmware gives to AudioQueue::playTone: [frequency, length, pause, flags, step of the frequency] (see modelsim.js).
   plan(): every beep with its start, as the radio plays them (repeats, Beep length and pitch of the radio settings).
   flashes(): the same beeps for the eye. A beep of 40 ms, or a gap of 20 ms, cannot be seen: up to 6 beeps, each one keeps its own
   flash, a little longer; more than 6, as many flashes as the eye can tell apart in the same time. ===== */
const BEEPS = (() => {
'use strict';
const NOW = 0x10, FMIN = 150, FMAX = 15000, ON = 90, OFF = 80;
const cut = (f) => Math.max(FMIN, Math.min(FMAX, f));
const length = (l, set) => !set ? l : set < 0 ? Math.trunc(l / (1 - set)) : l * (1 + set);   /* getToneLength */
function plan(tones, set){
  const list = [], o = set || {}; let t = 0;
  for (const [f, l, p, fl, inc] of tones || []) for (let k = fl & NOW ? 0 : fl & 15; k >= 0; k--){   /* a PLAY_NOW tone is played once */
    const len = length(l, o.len), f0 = cut(f) + (o.pitch || 0); if (len > 0) list.push({at:t, len, f:f0, f2:cut(f0 + inc * len)}); t += len + p; }
  return {list, ms:t, now:!!(tones && tones[0] && tones[0][3] & NOW)};
}
function flashes(pl){
  const L = pl.list, n = L.length; if (!n) return [];
  const gap = (i) => L[i + 1].at - L[i].at - L[i].len;
  if (L.every((b, i) => b.len >= ON && (i === n - 1 || gap(i) >= OFF))) return L.map(b => ({at:b.at, len:b.len}));
  if (n <= 6){ let t = 0; return L.map((b, i) => { const r = {at:t, len:Math.max(ON, b.len)}; t += r.len + (i < n - 1 ? Math.max(OFF, gap(i)) : 0); return r; }); }
  const end = L[n - 1].at + L[n - 1].len, m = Math.max(6, Math.min(n, Math.round(end / (ON + OFF)))), step = Math.max(ON + OFF, end / m);
  return Array.from({length:m}, (_, i) => ({at:Math.round(i * step), len:Math.round(step * ON / (ON + OFF))}));
}
return {plan, flashes, ON, OFF, NOW};
})();
if (typeof module !== 'undefined') module.exports = BEEPS;
