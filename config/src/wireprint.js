/* ===== the links on paper: one or several A4 sheets, without the radio: printed, or saved in one PDF made of lines and letters (pdf.js).
   Page 0: the controls that do something, in a row, in the order of the radio; what they do above and below. Then each page of
   buttons: its row of keys with their texts, and what they do. Every link has its number, at both ends, and the colour and the dashes
   it has on the screen; in shades of grey, its own mix of grey, thickness, dashes and hollow line. ===== */
const WIREPRINT_TEXT = {fr:{
  wpT:'Planches à imprimer', wpColor:'Couleurs', wpGrey:'Niveaux de gris', wpPages:'À mettre sur les planches', wpGo:'Imprimer', wpSave:'Enregistrer en PDF', wpClose:'Fermer', wpN:'{n} planche(s)', wpNone:'Rien à imprimer : aucun lien sur les pages choisies.', wpFoot:'Trait plein : commande principale. Pointillés : conditions, bips et lumières. ↑ − ↓ : position de l’interrupteur.', wpFootG:'Un même numéro aux deux bouts de chaque lien. Traits fins : conditions, bips et lumières. ↑ − ↓ : position de l’interrupteur.', wpSheet:'Planche {a} sur {b}', wpSaved:'PDF enregistré : {n} planche(s)', wpFile:'liens', wpWait:'Préparation…', wpUnused:'Non reliés : {l}'
}, en:{
  wpT:'Sheets to print', wpColor:'Colour', wpGrey:'Shades of grey', wpPages:'What goes on the sheets', wpGo:'Print', wpSave:'Save as PDF', wpClose:'Close', wpN:'{n} sheet(s)', wpNone:'Nothing to print: no link on the pages chosen.', wpFoot:'Solid line: main control. Dashes: conditions, beeps and lights. ↑ − ↓: position of the switch.', wpFootG:'The same number at both ends of each link. Thin lines: conditions, beeps and lights. ↑ − ↓: position of the switch.', wpSheet:'Sheet {a} of {b}', wpSaved:'PDF saved: {n} sheet(s)', wpFile:'links', wpWait:'Getting ready…', wpUnused:'Not connected: {l}'
}};
if (typeof UI_TEXT !== 'undefined') for (const k of ['fr', 'en']) Object.assign(UI_TEXT[k], WIREPRINT_TEXT[k]);
const WIREPRINT = (() => {
'use strict';
const W = 1122, H = 793, M = 34, CARD = 128;   /* A4, landscape, 96 dots per inch */
/* one style per link in grey: neighbours differ by their grey, their thickness and their dashes together */
const GREY = ['#000000', '#5C5C5C', '#2E2E2E', '#868686'], WID = [5, 3.4, 6.4, 4.2], DASHG = [[], [15, 8], [.1, 9], [15, 7, .1, 7], [7, 7], [26, 8, .1, 8, .1, 8], [5, 6, 16, 6], [30, 9]];
const greyOf = (i) => ({c:GREY[(i * 3 + 2 * (i >> 2) + (i >> 3)) % 4], w:WID[(i + 2 * (i >> 2)) % 4], d:i % DASHG.length, hollow:i % 3 === 2});

/* room for the cards: height at most with two rows, with one row, on a page of buttons alone; their width */
const MAX2 = 228, MAX1 = 380, MAXB = 420, cardW = (n) => Math.min(230, (W - 2 * M - 14 * (n - 1)) / Math.max(1, n)), rows = (n) => [Math.ceil(n / 2), n >> 1];
/* what goes where. → [{k:'main', …} | {k:'bands', …}] */
function layout(api, picks, needs){   /* needs(link, width of its card): the height its text asks for; a sheet never cuts a text while there is room elsewhere */
  const C = api.ctx, base = C.base, out = [], num = new Map(); base.forEach((x, i) => num.set(x.key, i + 1));
  const isU = (id) => { const c = api.ctlOf(id); return !!(c && c.unit); };
  if (picks.includes('0')){
    const xs = new Map(), P = RADIOART.place(C.rid, C.ctls, 0, (ti) => 4 - api.trimPlace(ti), !api.own || api.own()).at; for (const c of C.ctls) if (!c.unit) xs.set(c.id, ((q) => q.fx === undefined ? q.x : q.fx)(P.get(c.id) || {x:500}) + (c.trim !== undefined ? c.side * 4 : 0)); xs.set('THR', api.thrX(C.rid)); xs.set('LED', 500);
    const ends = (x) => x.ends.filter(e => !e.mute && !isU(e.c)), l = base.filter(x => x.pages.has('0') && ends(x).length).map(x => ({x, n:num.get(x.key), e:ends(x), at:ends(x).reduce((s, e) => s + xs.get(e.c), 0) / ends(x).length})).sort((a, b) => a.at - b.at), used = new Set(l.flatMap(q => q.e.map(e => e.c)));
    const width = (q) => { const m = new Map(); for (const z of q) for (const e of z.e) m.set(e.c, (m.get(e.c) || 0) + 1); let s = 0; for (const v of m.values()) s += Math.max(54, 23 * Math.ceil(v / 2) + 12); return s; };
    const max = 12, k = Math.max(1, Math.ceil(l.length / max)); let part = []; for (let i = 0; i < k; i++) part.push(l.slice(Math.round(i * l.length / k), Math.round((i + 1) * l.length / k))); part = part.flatMap(q => width(q) > W - 2 * M && q.length > 4 ? [q.slice(0, q.length >> 1), q.slice(q.length >> 1)] : [q]);
    if (needs){ const fit = (q) => { const r = rows(q.length); return q.length < 4 || Math.max(...q.map((z, i) => needs(z, cardW(q.length > 5 ? (i % 2 ? r[1] : r[0]) : q.length)))) <= (q.length > 5 ? MAX2 : MAX1); }; const cut = (q) => fit(q) ? [q] : [q.slice(0, Math.ceil(q.length / 2)), q.slice(Math.ceil(q.length / 2))].flatMap(cut); part = part.flatMap(cut); }
    part.filter(q => q.length).forEach((q, i) => out.push({k:'main', t:api.pages()[0].t, l:q, order:[...new Set(q.flatMap(z => z.e.map(e => e.c)))].sort((a, b) => xs.get(a) - xs.get(b)), free:i ? [] : C.ctls.filter(c => !c.unit && c.trim === undefined && !used.has(c.id)).map(c => c.name)}));
  }
  const bands = []; for (const p of api.pages()) if (p.k !== '0' && picks.includes(p.k)){
    const page = p.k === 'F' ? -1 : +p.k - 1, keys = api.keys(page), l = base.filter(x => x.pages.has(p.k)).map(x => ({x, n:num.get(x.key), e:x.ends.filter(e => !e.mute)})), pos = (id) => { const c = api.ctlOf(id); if (!c || !c.unit) return 99; const q = api.onPages(c.unit).find(z => z.pk === p.k); return q ? q.sws[0] : 98; }; if (!l.length) continue; l.sort((a, b) => Math.min(...a.e.map(e => pos(e.c))) - Math.min(...b.e.map(e => pos(e.c))));
    for (let i = 0; i < l.length; i += 5){ const q = l.slice(i, i + 5); bands.push({p, keys, l:q, units:C.ctls.filter(c => c.unit).map(c => ({c, at:api.onPages(c.unit).find(z => z.pk === p.k)})).filter(z => z.at), other:[...new Set(q.flatMap(z => z.e.map(e => e.c)))].filter(id => { const c = api.ctlOf(id); return !c || !c.unit || !api.onPages(c.unit).some(z => z.pk === p.k); })}); }
  }
  const tall = (b) => needs && Math.max(...b.l.map(z => needs(z, cardW(b.l.length)))) > CARD; for (let i = 0; i < bands.length;){ const one = tall(bands[i]) || (bands[i + 1] && tall(bands[i + 1])); out.push({k:'bands', l:bands.slice(i, i + (one ? 1 : 2))}); i += one ? 1 : 2; } return out;
}

/* ---------- drawing ---------- */
function painter(x, grey, font){
  const F = (z, b) => { x.font = (b ? '700 ' : '400 ') + z + 'px ' + font; }, text = (s, a, b, z, o) => { o = o || {}; F(z, o.b); x.fillStyle = o.c || '#111'; x.textAlign = o.al || 'left'; x.textBaseline = 'alphabetic'; x.fillText(s, a, b); return x.measureText(s).width; };
  /* cut in lines that fit; the last one ends with … when there is more */
  const wrap = (s, w, z, b, max) => { F(z, b); const out = []; let l = ''; for (const k of String(s).replace(/ (µs|%)/g, '\u00a0$1').split(' ')){ const n = l ? l + ' ' + k : k; if (x.measureText(n).width <= w || !l) l = n; else { out.push(l); l = k; } } if (l) out.push(l); if (max && out.length > max){ out.length = max; let e = out[max - 1]; while (e && x.measureText(e + ' …').width > w) e = e.slice(0, -1); out[max - 1] = e.trim() + ' …'; } return out.map(q => { let e = q; if (x.measureText(e).width > w){ while (e.length > 1 && x.measureText(e + '…').width > w) e = e.slice(0, -1); e += '…'; } return e; }); };
  const box = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const style = (it) => grey ? greyOf(it.n - 1) : {c:it.x.col, w:4.2, d:-1, hollow:false}, ink = (it) => grey ? '#111111' : it.x.col;
  const badge = (n, a, b, it) => { x.beginPath(); x.arc(a, b, 9, 0, 7); x.fillStyle = grey ? '#fff' : ink(it); x.fill(); x.lineWidth = 1.6; x.strokeStyle = grey ? '#111' : '#fff'; x.stroke(); text(String(n), a, b + 3.8, n > 9 ? 10 : 11, {b:true, al:'center', c:grey ? '#111' : '#fff'}); };
  /* a wire: a white edge, its colour, its dashes; the second and third ones of a link are thinner */
  function wire(it, e, k, p){
    const s = style(it), main = e.main, w = s.w * (main ? 1 : e.aux || e.off ? .5 : .68), d = grey ? DASHG[(s.d + k) % DASHG.length] : (e.dash || '').split(' ').filter(Boolean).map(Number); x.lineCap = 'round'; x.lineJoin = 'round'; const go = (c, lw, da) => { x.setLineDash(da); x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.moveTo(p[0], p[1]); x.bezierCurveTo(...p.slice(2)); x.stroke(); }; go('#fff', w + 4, []); x.globalAlpha = e.off || e.aux ? .65 : 1; go(s.c, w, d); if (s.hollow && main) go('#fff', w * .36, []); x.setLineDash([]); x.globalAlpha = 1; x.beginPath(); x.arc(p[6], p[7], w * .8 + .8, 0, 7); x.fillStyle = s.c; x.fill();
  }
  /* a control as a sign: a lever and its positions, a round button, a pot… 44 wide, 54 high, name under it */
  function control(id, c, cx, y, name){
    x.lineWidth = 1.6; x.strokeStyle = '#222'; x.fillStyle = '#fff'; const t = id === 'THR' ? 'thr' : id === 'LED' ? 'led' : !c ? 'x' : c.trim !== undefined ? 'trim' : c.unit ? 'u' : c.t, my = y + 19, dot = (a, b, r, f) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = f; x.fill(); };
    if (t === '2' || t === '3'){ box(cx - 9, y, 18, 38, 9); x.fill(); x.stroke(); const l = t === '3' ? [8, 19, 30] : [8, 30]; l.forEach((q, i) => dot(cx, y + q, i ? 3 : 5.5, '#222')); }
    else if (t === 'm'){ x.beginPath(); x.arc(cx, my, 15, 0, 7); x.fill(); x.stroke(); dot(cx, my, 9, '#222'); } else if (t === 'p' || t === '6'){ x.beginPath(); x.arc(cx, my, 16, 0, 7); x.fill(); x.stroke(); if (t === '6') for (let i = 0; i < 6; i++){ const q = -2.35 + 4.7 * i / 5; dot(cx + 11 * Math.sin(q), my - 11 * Math.cos(q), 2, '#222'); } x.lineWidth = 3.4; x.beginPath(); x.moveTo(cx, my); x.lineTo(cx + 7, my - 10); x.stroke(); }
    else if (t === 'trim'){ const v = !/[←→]/.test(c.name); v ? box(cx - 6, y + 3, 12, 32, 6) : box(cx - 16, my - 6, 32, 12, 6); x.fill(); x.stroke(); v ? box(cx - 6, my - 4, 12, 8, 3) : box(cx - 4, my - 6, 8, 12, 3); x.fillStyle = '#222'; x.fill(); }
    else if (t === 'thr'){ x.beginPath(); x.arc(cx, my, 17, 0, 7); x.fill(); x.stroke(); dot(cx, my + 8, 6, '#222'); x.lineWidth = 3; x.beginPath(); x.moveTo(cx, my); x.lineTo(cx, my + 8); x.stroke(); } else if (t === 'led'){ x.beginPath(); x.arc(cx, my, 10, 0, 7); x.fill(); x.stroke(); for (let i = 0; i < 8; i++){ const q = i * Math.PI / 4; x.beginPath(); x.moveTo(cx + 13 * Math.cos(q), my + 13 * Math.sin(q)); x.lineTo(cx + 18 * Math.cos(q), my + 18 * Math.sin(q)); x.stroke(); } }
    else { box(cx - 14, my - 9, 28, 18, 5); x.fill(); x.stroke(); }
    const s = wrap(name, 62, 13, true, 1)[0]; text(s, cx, y + 53, 13, {b:true, al:'center'});
  }
  /* the height a card needs for all its text, at a size easy to read (12) */
  const headH = (it, w) => 26 + wrap(it.t, w - 42, 13.5, true, 2).length * 15.5 + wrap(it.g, w - 18, 12.5, true, 2).length * 14.5;
  const need = (it, w) => { const z = 12, l = it.v.flatMap(q => wrap(q, w - 18, z, false)); return Math.ceil(headH(it, w) + l.length * z * 1.17 + 6); };
  /* what the link does: its number, its name, its signs, then the values */
  function card(it, a, b, w, h, up){
    const c = ink(it), s = style(it); box(a, b, w, h, 9); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 1.4; x.strokeStyle = grey ? '#777' : c; x.stroke(); const by = up ? b + h - 5 : b; x.save(); box(a, b, w, h, 9); x.clip(); x.fillStyle = s.c; x.fillRect(a, by, w, 5); x.restore();
    badge(it.n, a + 16, b + 21, it); let y = b + 25; const z = 13.5, L = wrap(it.t, w - 42, z, true, 2); for (const q of L){ text(q, a + 31, y, z, {b:true}); y += 15.5; } y += 1; for (const q of wrap(it.g, w - 18, 12.5, true, 2)){ text(q, a + 10, y, 12.5, {b:true, c}); y += 14.5; }
    /* as large as the room allows */
    let size = 13.3, ls = [], room = 0; for (; size >= 10.4; size -= .7){ room = Math.floor((b + h - (up ? 9 : 5) - y + size) / (size * 1.17)); ls = it.v.flatMap(q => wrap(q, w - 18, size, false)); if (ls.length <= room) break; } size = Math.max(size, 10.4); if (ls.length > room){ ls.length = Math.max(1, room); ls[ls.length - 1] = wrap(ls[ls.length - 1] + ' ' + '…'.repeat(1), w - 18, size, false, 1)[0]; } for (const q of ls){ text(q, a + 10, y, size, {c:'#333'}); y += size * 1.17; }
  }
  return {x, text, wrap, box, badge, wire, control, card, need, F};
}
function sheet(cv, S, o){   /* o: {api, grey, scale, head, foot, a, b, t, font} */
  cv.width = Math.round(W * o.scale); cv.height = Math.round(H * o.scale); const x = cv.getContext('2d'); x.scale(o.scale, o.scale); x.fillStyle = '#fff'; x.fillRect(0, 0, W + 2, H + 2); const P = painter(x, o.grey, o.font), {api} = o, name = (id) => id === 'THR' ? o.t('wrThr') : id === 'LED' ? o.t('wrLeds') : (api.ctlOf(id) || {name:'?'}).name;
  P.text(o.head, M, 34, 18, {b:true}); P.text(o.t('wpSheet', {a:o.a, b:o.b}), W - M, 34, 12, {al:'right', c:'#444'}); P.text(o.t(o.grey ? 'wpFootG' : 'wpFoot'), M, H - 16, 10.5, {c:'#444'}); P.text(o.foot, W - M, H - 16, 10.5, {al:'right', c:'#444'});
  const spread = (n, w) => [...Array(n).keys()].map(i => (i + 1) * w / (n + 1));
  /* the wires of a row of cards: from places on the row of controls to places on the cards, both in the order of the page */
  const link = (list, from, cards, y1, dy) => { const A = []; for (const it of list){ const c = cards.get(it), es = it.e.map((e) => ({e, k:it.x.ends.indexOf(e), p:from(it, e)})).filter(q => q.p).sort((p, q) => p.p[0] - q.p[0]), X = spread(es.length, c.w); es.forEach((q, i) => A.push({it, e:q.e, k:q.k, p:q.p, x:c.x + X[i]})); } A.sort((p, q) => (p.e.main ? 1 : 0) - (q.e.main ? 1 : 0)); const dn = !A.length || y1 > A[0].p[1] ? 1 : -1, says = (q) => q.e.lab && (q.e.lab.length < 3 || q.p[2]); for (const q of A){ const y = q.p[1] + dn * (says(q) ? 24 : 8), h = (y1 - y) * .55; void dy; P.wire(q.it, q.e, q.k, [q.p[0], y, q.p[0], y + h, q.x, y1 - h, q.x, y1]); } for (const q of A){ P.badge(q.it.n, q.p[0], q.p[1], q.it); if (says(q)) P.text(q.e.lab, q.p[0], q.p[1] + (dn > 0 ? 21 : -12.5), 12.5, {b:true, al:'center'}); } };
  if (S.k === 'main'){
    P.text(S.t, M, 58, 15, {b:true, c:'#333'}); if (S.free.length) P.text(o.t('wpUnused', {l:S.free.join(', ')}), W - M, 58, 11, {al:'right', c:'#555'});
    const two = S.l.length > 5, up = two ? S.l.filter((_, i) => i % 2 === 0) : [], dn = two ? S.l.filter((_, i) => i % 2 === 1) : S.l, top = 70, bot = H - 34, ask = Math.max(0, ...S.l.map((z, i) => P.need(z, cardW(two ? (i % 2 ? dn.length : up.length) : dn.length)))), ch = two ? Math.min(MAX2, Math.max(150, ask)) : Math.min(MAX1, Math.max(200, ask)), ry = two ? (top + bot) / 2 - 29 : top + 26;
    const cnt = (l) => { const m = new Map(); for (const it of l) for (const e of it.e) (m.get(e.c) || m.set(e.c, []).get(e.c)).push(it); return m; }, cu = cnt(up), cd = cnt(dn), need = S.order.map(id => Math.max(54, 23 * Math.max((cu.get(id) || []).length, (cd.get(id) || []).length) + 12)), sum = need.reduce((a, b) => a + b, 0), gap = Math.max(0, Math.min(46, (W - 2 * M - sum) / Math.max(1, S.order.length))), k = Math.min(1, (W - 2 * M) / sum), at = new Map(); let cx = M + (W - 2 * M - (sum * k + gap * S.order.length)) / 2; S.order.forEach((id, i) => { const w = need[i] * k + gap; at.set(id, {x:cx + w / 2, w:need[i] * k}); cx += w; });
    P.box(M - 10, ry - 9, W - 2 * M + 20, 76, 12); x.fillStyle = o.grey ? '#F1F1F1' : '#EEF2F7'; x.fill();
    const row = (l, y, h, upw) => { const g = 14, w = Math.min(230, (W - 2 * M - g * (l.length - 1)) / l.length), x0 = M + (W - 2 * M - (w * l.length + g * (l.length - 1))) / 2, cards = new Map(l.map((it, i) => [it, {x:x0 + i * (w + g), w}])), m = upw ? cu : cd; const from = (it, e) => { const q = at.get(e.c); if (!q) return null; const all = m.get(e.c).slice().sort((a, b) => cards.get(a).x - cards.get(b).x), i = all.indexOf(it), s = Math.min(23, q.w / all.length); return [q.x + (i - (all.length - 1) / 2) * s, upw ? ry - 13 : ry + 71, all.length === 1]; }; link(l, from, cards, upw ? y + h : y, 0); for (const [it, c] of cards) P.card(it, c.x, y, c.w, h, upw); };
    if (two) row(up, top, ch, true); row(dn, two ? bot - ch : Math.min(ry + 71 + 190, bot - ch), ch, false); for (const id of S.order) P.control(id, api.ctlOf(id), at.get(id).x, ry + 1, name(id)); return;
  }
  S.l.forEach((b, bi) => {
    const card_ = S.l.length > 1 ? CARD : Math.min(MAXB, Math.max(CARD, ...b.l.map(z => P.need(z, cardW(b.l.length))))), high = 346 + card_ - CARD, y0 = 50 + bi * 356; P.box(M - 10, y0, W - 2 * M + 20, high, 12); x.lineWidth = 1.2; x.strokeStyle = '#BBB'; x.stroke(); const lab = b.p.k === 'F' ? b.p.t : o.t('wrPgN', {n:b.p.k}) + (b.p.t && b.p.t !== o.t('wrPgN', {n:b.p.k}) ? ' · ' + b.p.t : ''); P.text(lab, M + 4, y0 + 22, 15, {b:true, c:'#333'});
    const n = b.keys.length, oth = b.other.length, area = W - 2 * M - (oth ? oth * 74 + 30 : 0), kw = Math.min(150, area / n - 16), kx = (i) => M + (area - n * (kw + 16)) / 2 + i * (kw + 16) + 8, ky = y0 + 36, kh = 56, at = new Map();
    /* the row of keys, with the texts of the page */
    b.keys.forEach((k, i) => { P.box(kx(i), ky, kw, kh, 8); x.fillStyle = k ? '#fff' : '#F4F4F4'; x.fill(); x.lineWidth = 1.4; x.strokeStyle = k ? '#222' : '#BBB'; x.stroke(); P.text('SW' + (i + 1), kx(i) + kw / 2, ky + 15, 10.5, {al:'center', c:'#666'}); if (k) P.text(P.wrap(k.label, kw - 10, 15, true, 1)[0], kx(i) + kw / 2, ky + 38, 15, {b:true, al:'center'}); });
    for (const u of b.units){ const a = kx(u.at.sws[0] - 1), z = kx(u.at.sws[u.at.sws.length - 1] - 1) + kw, it = b.l.find(q => q.e.some(e => e.c === u.c.id)); if (u.at.sws.length > 1){ P.box(a - 5, ky - 5, z - a + 10, kh + 10, 12); x.lineWidth = 3; x.strokeStyle = it ? (o.grey ? '#111' : it.x.col) : '#999'; x.stroke(); } at.set(u.c.id, {x:(a + z) / 2, y:ky + kh + 8, w:z - a}); }
    b.other.forEach((id, i) => { const cx = W - M - (oth - i - .5) * 74; P.control(id, api.ctlOf(id), cx, ky, name(id)); at.set(id, {x:cx, y:ky + kh + 6, w:66}); });
    const g = 14, l = b.l, w = Math.min(230, (W - 2 * M - g * (l.length - 1)) / l.length), x0 = M + (W - 2 * M - (w * l.length + g * (l.length - 1))) / 2, cards = new Map(l.map((it, i) => [it, {x:x0 + i * (w + g), w}])), cy = y0 + high - card_ - 10, m = new Map(); for (const it of l) for (const e of it.e) (m.get(e.c) || m.set(e.c, []).get(e.c)).push(it);
    link(l, (it, e) => { const q = at.get(e.c); if (!q) return null; const all = m.get(e.c), i = all.indexOf(it), s = Math.min(24, q.w / all.length); return [q.x + (i - (all.length - 1) / 2) * s, q.y + 6, all.length === 1]; }, cards, cy, 0); for (const [it, c] of cards) P.card(it, c.x, cy, c.w, card_, false);
  });
}

/* ---------- the window: what goes on the sheets, colour or grey, a preview, print or save ---------- */
let grey = false, off = new Set();
async function open(api, E){
  const {h, t, env, V} = E, P = api.pages(), C = api.ctx, has = (k) => C.base.some(x => x.pages.has(k)), usable = P.filter(p => has(p.k)), prep = () => { for (const x of C.base) if (!x.pv) x.pv = {t:api.title(x), g:api.signs(x) + (x.beeps ? ' ' + x.beeps : ''), v:api.values(x)}; };
  const meas = painter(document.createElement('canvas').getContext('2d'), false, getComputedStyle(document.body).fontFamily), make = () => { prep(); const l = layout(api, usable.map(p => p.k).filter(k => !off.has(k)), (it, w) => meas.need(it.x.pv, w)); for (const s of l) for (const b of s.k === 'main' ? [s] : s.l) b.l.forEach(it => Object.assign(it, it.x.pv)); return l; }, font = getComputedStyle(document.body).fontFamily;
  const opt = (l, i, scale) => ({api, grey, scale, head:V.o.name + '  ·  ' + api.kind(), foot:'EdgeTX Switcher Config ' + (typeof APP_VERSION !== 'undefined' ? APP_VERSION : '') + ' · ' + env.fmtDate(new Date()), a:i + 1, b:l.length, t, font});
  if (C.K && !C.K.eff) await new Promise(r => { E.lkMeasure(r); setTimeout(r, 3000); });   /* the real limits of the throttle are written too */
  for (let k = 0; k < 100 && env.wirepg.scriptsBusy && env.wirepg.scriptsBusy(); k++) await new Promise(r => setTimeout(r, 100));   /* and what the Lua scripts say */
  if (env.wirepg.scripts) C.scr = env.wirepg.scripts(C.ctls, () => {}); for (const x of C.base) x.pv = null;
  try { await Promise.all([document.fonts.load('700 14px ' + font), document.fonts.load('400 14px ' + font)]); } catch (e) {}
  const pics = async (dpi) => { const l = make(), out = []; for (let i = 0; i < l.length; i++){ const cv = document.createElement('canvas'); sheet(cv, l[i], opt(l, i, dpi / 96)); out.push(await new Promise(r => cv.toBlob(r, 'image/png'))); cv.width = cv.height = 0; await new Promise(r => setTimeout(r, 0)); } return out; };
  /* every sheet in one file, drawn by the same calls as on the screen */
  const pdf = async () => { const l = make(), d = PDFOUT.create({title:V.o.name + ' - ' + t('wpFile'), w:841.89, h:595.276}); for (let i = 0; i < l.length; i++){ const x = d.page(W, H); sheet({getContext:() => x}, l[i], opt(l, i, 1)); await new Promise(r => setTimeout(r, 0)); } return {n:l.length, blob:new Blob([await d.bytes()], {type:'application/pdf'})}; };
  await page(E, {id:'wp', title:t('wpT'), who:[V.o.name, api.kind()], parts:usable.length > 1 ? usable.map(p => ({k:p.k, l:(p.k === 'F' ? '' : p.k + ' · ') + p.t})) : [], partsT:t('wpPages'), none:t('wpNone'), off, W, H, make, draw:(cv, l, i, scale) => sheet(cv, l[i], opt(l, i, scale)), pics:() => pics(240), pdf,
    file:(V.o.name.replace(/[^\wÀ-ÿ -]/g, '').trim() || 'EdgeTX') + ' - ' + t('wpFile') + '.pdf', grey:() => grey, setGrey:(g) => { grey = g; }});
}
/* the page of the sheets, the same for the wiring and for the flight controller: over the whole window; what goes on the sheets, then the sheets on all the width; print and PDF always in sight.
   o: {id, title, who:[large, small], parts:[{k, l}], off: the parts left out, W, H: a sheet, make() → the sheets, draw(canvas, sheets, i, scale), pics(), pdf(), how, file} */
async function page(E, o){
  const {h, t, env} = E, q = (s) => o.id + s, view = h('div', {class:'wpview' + (o.H > o.W ? ' tall' : '')}), n = h('span', {class:'wpn', id:q('N')}); let last = 0, wait = 0;
  const wait1 = async (b, f) => { const s = b.textContent; b.disabled = true; b.textContent = t('wpWait'); try { await f(); } finally { b.disabled = false; b.textContent = s; } };
  const go = h('button', {type:'button', class:'btn pri', id:q('Go'), on:{click:() => wait1(go, async () => { await print(E, await o.pics(), o.how); })}}, t('wpGo')), save = h('button', {type:'button', class:'btn', id:q('Save'), on:{click:() => wait1(save, async () => { const r = await o.pdf(); env.wirepg.save(r.blob, o.file); E.toast(t('wpSaved', {n:r.n})); })}}, t('wpSave'));
  /* drawn at the size it is seen, no more */
  const paint = () => { const l = o.make(); view.classList.toggle('one', l.length === 1); n.textContent = t('wpN', {n:l.length}); go.disabled = save.disabled = !l.length; if (!l.length){ view.replaceChildren(h('p', {class:'mvempty', text:o.none})); return; }
    const cvs = l.map((s, i) => h('canvas', {class:'wpsheet' + (o.how ? ' ' + o.how : ''), role:'img', 'aria-label':t('wpSheet', {a:i + 1, b:l.length}), style:'aspect-ratio:' + o.W + '/' + o.H})); view.replaceChildren(...cvs); last = view.clientWidth; const px = (cvs[0].clientWidth || o.W) * (window.devicePixelRatio || 1) / o.W, scale = Math.max(1, Math.min(l.length > 6 ? 1.4 : 2.6, px)); cvs.forEach((cv, i) => o.draw(cv, l, i, scale)); };
  const seg = (g2, k) => h('button', {type:'button', id:q(g2 ? 'Grey' : 'Color'), class:o.grey() === g2 ? 'on' : '', 'aria-pressed':String(o.grey() === g2), on:{click:(e) => { o.setGrey(g2); e.target.parentElement.querySelectorAll('button').forEach(b => { const on = b === e.target; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); paint(); }}}, t(k));
  const box = h('div', {class:'wpdlg'}, h('div', {class:'wpside'}, h('div', {class:'fcwho big'}, h('b', {id:q('Name'), text:o.who[0]}), h('small', {text:o.who[1]})), h('div', {class:'seg'}, seg(false, 'wpColor'), seg(true, 'wpGrey')),
    o.parts.length ? h('div', {class:'wppages', role:'group', 'aria-label':o.partsT}, o.parts.map(p => { const i = h('input', {type:'checkbox', checked:!o.off.has(p.k), on:{change:() => { if (i.checked) o.off.delete(p.k); else o.off.add(p.k); paint(); }}}); i.setAttribute('data-' + o.id, p.k); return h('label', {class:'wropt'}, i, h('span', {text:p.l})); })) : null), view);
  const size = () => { if (!box.isConnected){ window.removeEventListener('resize', size); return; } clearTimeout(wait); wait = setTimeout(() => { if (box.isConnected && Math.abs(view.clientWidth - last) > 24) paint(); }, 150); }; window.addEventListener('resize', size); setTimeout(paint, 0);
  return env.coverPage(o.title, box, [n, save, go]);
}
/* one picture per sheet of paper, nothing else of the page */
function print(E, blobs, how){   /* how: 'fcs', sheets that stand upright */
  const {h} = E, old = document.getElementById('wrPaper'); if (old) old.remove(); const urls = blobs.map(b => URL.createObjectURL(b)), imgs = urls.map(u => h('img', {src:u, alt:''})), box = h('div', {id:'wrPaper', class:how || ''}, imgs); document.body.append(box); document.body.classList.add('wirep');
  const end = () => { window.removeEventListener('afterprint', end); document.body.classList.remove('wirep'); setTimeout(() => { box.remove(); urls.forEach(u => URL.revokeObjectURL(u)); }, 60000); };
  window.addEventListener('afterprint', end); return Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : null)).then(() => { window.__printed = blobs.length; window.print(); });
}
return {open, page, layout, sheet, painter, print, greyOf, W, H};
})();
if (typeof module !== 'undefined') module.exports = {WIREPRINT, WIREPRINT_TEXT};
