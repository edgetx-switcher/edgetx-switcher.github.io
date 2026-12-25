/* The sticks drawn with their ring of LEDs, seen from above. Look taken from pictures of a real radio: a thin ring, a little
   thicker and much brighter where a LED is, a glow outside that fades slowly, the stick coloured by the light.
   Everything that depends on the place of a pixel is computed once for a size. */
const RINGS = (() => {
'use strict';
const AN = 360, RN = 1024, UNIT = 640;                         /* steps of the angle, of the radius (1 = the ring), steps for a radius of 1 */
const ss = (z) => { z = Math.max(0, Math.min(1, z)); return z * z * (3 - 2 * z); };
/* the canvas ready for its size on the page; lit: the radio has LEDs there */
function prep(cv, lit){
  const css = cv.clientWidth; if (!css) return null; const px = Math.min(300, Math.round(css * Math.min(2, window.devicePixelRatio || 1))), big = css > 100;
  cv.width = cv.height = px; const x = cv.getContext('2d', {willReadFrequently:true}), m = px / 2, rr = m * (lit ? .7 : .86);
  const box = (w, h, r) => { x.beginPath(); x.roundRect(m - w * rr, m - h * rr, 2 * w * rr, 2 * h * rr, r * rr); x.fill(); }, disc = (r, c) => { x.fillStyle = c; x.beginPath(); x.arc(m, m, r, 0, 7); x.fill(); };
  disc(m - 1, '#15181c'); disc(rr, '#1e2227'); if (cv.dataset && cv.dataset.acc){ const g = x.createLinearGradient(0, m - rr, 0, m + rr); cv.dataset.acc.split(' ').forEach((c, i) => g.addColorStop(i, c)); disc(rr * .95, g); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = rr * .02; for (const [k, a] of [[.95, 0], [.8, 1]]){ x.beginPath(); x.arc(m, m, rr * k, 0, 7); x.stroke(); void a; } for (let i = 0; i < 6; i++){ const q = i * Math.PI / 3 + .5; disc(0, 'transparent'); x.fillStyle = '#15181c'; x.beginPath(); x.arc(m + rr * .86 * Math.cos(q), m + rr * .86 * Math.sin(q), rr * .045, 0, 7); x.fill(); } } x.fillStyle = '#121518'; box(.74, .55, .13); x.fillStyle = '#6a7179'; box(.68, .49, .1); x.fillStyle = '#858d96'; box(.5, .49, .05); x.fillStyle = '#737a83'; box(.5, .28, .02);
  x.fillStyle = '#0c0e10'; box(.49, .17, .05); for (const s of [-1, 1]){ x.beginPath(); x.arc(m + s * rr * .59, m, rr * .055, 0, 7); x.fill(); }
  const d = {cv, x, css, px, m, rr, big, lit, base:x.getImageData(0, 0, px, px)}; if (!lit){ d.out = d.base; return d; }
  const N = px * px, ang = new Uint16Array(N), rad = new Uint16Array(N), f32 = () => new Float32Array(RN), w = big ? .038 : .05; Object.assign(d, {out:x.createImageData(px, px), ang, rad, core:f32(), hot:f32(), halo:f32(), wash:f32(), pale:f32()});
  for (let i = 0; i < N; i++){ const dx = i % px + .5 - m, dy = m - (i / px | 0) - .5; ang[i] = Math.round((Math.atan2(dy, dx) / (2 * Math.PI) + 1) * AN) % AN; rad[i] = Math.min(RN - 1, Math.hypot(dx, dy) / rr * UNIT); }
  for (let i = 0; i < RN; i++){ const r = i / UNIT, e = r - 1; d.core[i] = ss((w * 1.35 - Math.abs(e)) / (w * .75)); d.hot[i] = Math.exp(-((Math.abs(e) / (w * 1.25)) ** 2.6));
    d.halo[i] = e > 0 ? .9 * Math.max(0, 1 - Math.max(0, e - .04) / .4) ** 1.3 : 0; d.wash[i] = e <= 0 ? .3 + .7 * Math.exp((e + .04) / .2) : 0; d.pale[i] = 58 * Math.exp(-Math.abs(e) / .07); }
  return d;
}
/* a LED as it is seen: its hue at full strength and its brightness (50 of 255 already looks bright) */
const seen = (c) => { const m = Math.max(c[0], c[1], c[2]); return m ? {c:[c[0] / m, c[1] / m, c[2] / m], v:1 - Math.exp(-m / 32)} : {c:[0, 0, 0], v:0}; };
const WT = new Map();
/* the light all around one stick: along the ring (line), spread around it (soft), on each LED (spot) */
function light(led, lay, side){
  const one = !!lay.one, n = one ? 12 : lay.n, [first, dir, a0] = one ? [0, 1, 0] : lay[side], L = []; for (let i = 0; i < n; i++) L.push(seen(led[one ? 0 : first + i] || [0, 0, 0]));
  const mk = (sig, tail) => { const id = [n, a0, dir, sig].join(), t = new Float32Array(AN * 4); let W = WT.get(id);
    if (!W){ if (WT.size > 40) WT.clear(); WT.set(id, W = new Float32Array(AN * n)); for (let k = 0; k < AN; k++) for (let i = 0; i < n; i++){ const d = Math.abs(((k * 360 / AN - a0 - i * dir * 360 / n + 180) % 360 + 360) % 360 - 180); W[k * n + i] = Math.exp(-.5 * (d / sig) ** 2) + (tail ? .35 * Math.exp(-.5 * (d / sig / 2.4) ** 2) : 1e-9); } }
    for (let k = 0; k < AN; k++){ let m = 0, e = 0, a = 0, b = 0, c = 0; for (let i = 0; i < n; i++){ const w = W[k * n + i], q = L[i], v = w * q.v; m += w; e += v; a += v * q.c[0]; b += v * q.c[1]; c += v * q.c[2]; }
      const z = e ? 255 / e : 0, o = k * 4; t[o] = a * z; t[o + 1] = b * z; t[o + 2] = c * z; t[o + 3] = Math.min(1, tail ? e / 1.35 : e / m); } return t; };
  const soft = mk(24), avg = [0, 0, 0]; for (let i = 0; i < AN; i++) for (let j = 0; j < 3; j++) avg[j] += soft[i * 4 + j] / 255 * soft[i * 4 + 3] / AN;
  return {line:mk(108 / n), soft, spot:one ? null : mk(4.2, true), avg};
}
function pixels(d, q){
  const {ang, rad, core, hot, halo, wash, pale} = d, B = d.base.data, O = d.out.data, {line, soft, spot} = q, [A0, A1, A2] = q.avg, top = Math.max(A0, A1, A2);
  for (let i = 0, p = 0; p < O.length; i++, p += 4){
    if (!B[p + 3]) continue;
    const r = rad[i], k = ang[i] * 4, co = core[r], ho = spot ? hot[r] : 0, w = wash[r], sk = soft[k + 3], ring = co * 22, f = r / UNIT;
    let R = B[p] * .85 + ring, G = B[p + 1] * .85 + ring, U = B[p + 2] * .85 + ring;
    if (w > 0){ const b = B[p + 1], fs = f * sk, fa = (1 - f) * 255, e = .5 + b * .0036, y = pale[r] * sk, x = b * .3;   /* the light falls on the parts of the stick */
      R += w * ((fs * soft[k] + fa * A0) * e + x * A0 + y - R * top); G += w * ((fs * soft[k + 1] + fa * A1) * e + x * A1 + y - G * top); U += w * ((fs * soft[k + 2] + fa * A2) * e + x * A2 + y - U * top); }
    else { const l = halo[r] * sk; if (l > .002){ const y = pale[r]; R += l * (soft[k] * .92 + y - R); G += l * (soft[k + 1] * .92 + y - G); U += l * (soft[k + 2] * .92 + y - U); } }
    if (co > .002){ const a = co * line[k + 3]; R += a * (line[k] * .6 + 102 - R); G += a * (line[k + 1] * .6 + 102 - G); U += a * (line[k + 2] * .6 + 102 - U); }   /* 40 % of white between the LEDs, */
    if (ho > .002){ const h = ho * spot[k + 3]; R += h * (spot[k] * .14 + 220 - R); G += h * (spot[k + 1] * .14 + 220 - G); U += h * (spot[k + 2] * .14 + 220 - U); }   /* almost white on them */
    O[p] = R; O[p + 1] = G; O[p + 2] = U; O[p + 3] = B[p + 3];
  }
}
/* the stick, at its position (-1 to 1) */
function knob({x, m, rr, big}, px, py, a){
  const cx = m + px * rr * .36, cy = m - py * rr * .36, r = rr * (big ? .2 : .24), n = big ? 18 : 0, t = (b, k) => 'rgb(' + a.map(v => Math.min(255, Math.round(b + k * v))).join() + ')';
  x.lineCap = 'round'; x.strokeStyle = t(34, 60); x.lineWidth = r * 1.25; x.beginPath(); x.moveTo(m + px * rr * .1, m - py * rr * .05); x.lineTo(cx, cy); x.stroke();
  x.fillStyle = t(128, 70); x.beginPath(); if (n) for (let i = 0; i < n * 2; i++){ const q = i * Math.PI / n, d = r * (i % 2 ? .87 : 1.04); x.lineTo(cx + d * Math.cos(q), cy + d * Math.sin(q)); } else x.arc(cx, cy, r, 0, 7); x.fill();
  if (n){ x.strokeStyle = t(60, 50); x.lineWidth = r * .07; for (let i = 0; i < n; i++){ const q = (i + .5) * 2 * Math.PI / n; x.beginPath(); x.moveTo(cx + r * .56 * Math.cos(q), cy + r * .56 * Math.sin(q)); x.lineTo(cx + r * .88 * Math.cos(q), cy + r * .88 * Math.sin(q)); x.stroke(); } }
  x.fillStyle = t(16, 40); x.beginPath(); x.arc(cx, cy, r * .52, 0, 7); x.fill();
}
/* one canvas drawn if something has changed. side: 'l' or 'r'; lay: place of the LEDs (LEDS.LAYOUT), null without LEDs;
   led, rev: the colours and their number of changes; pos: [x, y] of the stick, -1 to 1 */
function paint(cv, side, lay, led, rev, pos){
  let d = cv._ring; if (!d || d.css !== cv.clientWidth || d.lay !== lay){ d = prep(cv, !!lay); if (!d) return false; d.lay = lay; d.rev = -1; cv._ring = d; }
  const px = Math.max(-1, Math.min(1, pos[0])), py = Math.max(-1, Math.min(1, pos[1])), at = px.toFixed(2) + py.toFixed(2); if (d.rev === rev && d.at === at) return false;
  if (lay && d.rev !== rev){ const q = light(led, lay, side); pixels(d, q); d.avg = q.avg; } d.rev = rev; d.at = at;
  d.x.putImageData(d.out, 0, 0); knob(d, px, py, d.avg || [0, 0, 0]); return true;
}
return {paint};
})();
