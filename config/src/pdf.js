/* ===== PDFOUT: a PDF written page by page, by the same drawing calls as a canvas (those that wireprint.js uses).
   Lines, shapes and letters stay lines, shapes and letters: sharp at any size, and the words can be searched and copied. The letters are
   those of the editor (pdffont.js); the arrows, which this font does not have, are drawn; a text with letters of another alphabet is put
   in as a picture of that text alone, at 600 dots per inch. No page, no network: only bytes. ===== */
const PDFOUT = (() => {
'use strict';
const n3 = (v) => { const s = (Math.round(v * 1000) / 1000).toString(); return s === '-0' ? '0' : s; }, K = .5522847;
const enc = (s) => { const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };
const join = (l) => { let n = 0; for (const x of l) n += x.length; const o = new Uint8Array(n); n = 0; for (const x of l){ o.set(x, n); n += x.length; } return o; };
/* zlib when the browser can (it is what PDF expects); else the bytes as they are */
async function pack(bytes){ if (typeof CompressionStream === 'undefined') return null; try { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()); } catch (e) { return null; } }
const FONTS = {}; function font(w){ if (!FONTS[w]){ const d = PDFFONT[w], m = new Map(); for (let i = 0; i < d.map.length; i += 3) for (let j = 0; j < d.map[i + 2]; j++) m.set(d.map[i] + j, d.map[i + 1] + j); FONTS[w] = {d, m}; } return FONTS[w]; }
/* arrows, in thousandths of the size, the base line at 0, upwards: [width, points] */
const up = [[250, 690], [470, 430], [470, 330], [292, 520], [292, 0], [208, 0], [208, 520], [30, 330], [30, 430]], turn = (l, f) => l.map(f), ARROWS = {'↑':[500, up], '↓':[500, turn(up, ([x, y]) => [x, 690 - y])], '→':[800, turn(up, ([x, y]) => [y + 55, 560 - x])], '←':[800, turn(up, ([x, y]) => [745 - y, 560 - x])],
  '↔':[860, [[40, 310], [270, 530], [340, 530], [180, 352], [680, 352], [520, 530], [590, 530], [820, 310], [590, 90], [520, 90], [680, 268], [180, 268], [340, 90], [270, 90]]]};
const hex = (c) => { let m = /^#([0-9a-f]{3})$/i.exec(c); if (m) c = '#' + [...m[1]].map(x => x + x).join(''); m = /^#([0-9a-f]{6})/i.exec(c); if (!m) return [0, 0, 0]; const v = parseInt(m[1], 16); return [v >> 16, v >> 8 & 255, v & 255]; };

function create(o){   /* o: {title, w, h: the page in points} */
  const pages = [], alphas = new Map(), pics = []; let used = new Set();
  /* one page, drawn in units of its own: w wide, h high */
  function page(w, h){
    const out = [], res = {pics:[]}, sx = o.w / w, sy = o.h / h; out.push(n3(sx) + ' 0 0 ' + n3(-sy) + ' 0 ' + n3(o.h) + ' cm'); pages.push({out, res});
    const X = {fillStyle:'#000', strokeStyle:'#000', lineWidth:1, lineCap:'butt', lineJoin:'miter', globalAlpha:1, font:'400 10px x', textAlign:'left', textBaseline:'alphabetic'}, KEYS = Object.keys(X), st = []; let path = [], dash = [], last = {};
    const rgb = (c) => hex(c).map(v => n3(v / 255)).join(' '), put = (k, v, s) => { if (last[k] !== v){ last[k] = v; out.push(s); } };
    const alpha = () => { const a = n3(X.globalAlpha); if (!alphas.has(a)) alphas.set(a, 'A' + alphas.size); put('a', a, '/' + alphas.get(a) + ' gs'); }, fill = () => { alpha(); const c = rgb(X.fillStyle); put('f', c, c + ' rg'); }, stroke = () => { alpha(); const c = rgb(X.strokeStyle); put('s', c, c + ' RG'); put('w', X.lineWidth, n3(X.lineWidth) + ' w'); put('c', X.lineCap, (X.lineCap === 'round' ? 1 : 0) + ' J'); put('j', X.lineJoin, (X.lineJoin === 'round' ? 1 : 0) + ' j'); const d = dash.map(n3).join(' '); put('d', d, '[' + d + '] 0 d'); };
    const M = (x, y) => path.push(n3(x) + ' ' + n3(y) + ' m'), L = (x, y) => path.push(n3(x) + ' ' + n3(y) + ' l'), C = (...a) => path.push(a.map(n3).join(' ') + ' c');
    const face = () => { const m = /^(\d+)\s+([\d.]+)px/.exec(X.font) || [0, 400, 10], w2 = +m[1] >= 600 ? 700 : 400; return {f:font(w2), w:w2, z:+m[2], css:X.font}; };
    /* a text as pieces: {g: glyphs} | {a: arrow}; null: letters of another alphabet */
    const parts = (s, f) => { const l = []; for (const ch of s){ if (ARROWS[ch]){ l.push({a:ch}); continue; } const g = f.m.get(ch.codePointAt(0)); if (g === undefined) return null; const q = l[l.length - 1]; if (q && q.g){ q.g.push(g); q.s += ch; } else l.push({g:[g], s:ch}); } return l; }, wide = (p, f, z) => p.reduce((s, q) => s + (q.a ? ARROWS[q.a][0] : q.g.reduce((r, g) => r + f.d.w[g], 0)), 0) * z / 1000;
    let cv = null; const probe = (css) => { cv = cv || document.createElement('canvas').getContext('2d', {willReadFrequently:true}); cv.font = css; return cv; };
    Object.assign(X, {
      save(){ st.push([KEYS.map(k => X[k]), dash, last]); last = Object.assign({}, last); out.push('q'); }, restore(){ const s = st.pop(); if (!s) return; KEYS.forEach((k, i) => { X[k] = s[0][i]; }); dash = s[1]; last = s[2]; out.push('Q'); },
      scale(a, b){ if (a !== 1 || b !== 1) out.push(n3(a) + ' 0 0 ' + n3(b) + ' 0 0 cm'); }, setLineDash(d){ dash = d.slice(); }, beginPath(){ path = []; }, moveTo:M, lineTo:L, bezierCurveTo:C, closePath(){ path.push('h'); }, rect(x, y, w2, h2){ path.push([x, y, w2, h2].map(n3).join(' ') + ' re'); },
      arc(x, y, r, a0, a1){ const t = Math.min(2 * Math.PI, a1 - a0), n = Math.max(1, Math.ceil(t / (Math.PI / 2) - 1e-9)), d = t / n, k = 4 / 3 * Math.tan(d / 4); (path.length ? L : M)(x + r * Math.cos(a0), y + r * Math.sin(a0)); for (let i = 0; i < n; i++){ const a = a0 + i * d, b = a + d; C(x + r * (Math.cos(a) - k * Math.sin(a)), y + r * (Math.sin(a) + k * Math.cos(a)), x + r * (Math.cos(b) + k * Math.sin(b)), y + r * (Math.sin(b) - k * Math.cos(b)), x + r * Math.cos(b), y + r * Math.sin(b)); } if (t > 6.28) path.push('h'); },
      roundRect(x, y, w2, h2, r){ r = Math.max(0, Math.min(r, w2 / 2, h2 / 2)); const k = r * (1 - K), x1 = x + w2, y1 = y + h2; M(x + r, y); L(x1 - r, y); C(x1 - k, y, x1, y + k, x1, y + r); L(x1, y1 - r); C(x1, y1 - k, x1 - k, y1, x1 - r, y1); L(x + r, y1); C(x + k, y1, x, y1 - k, x, y1 - r); L(x, y + r); C(x, y + k, x + k, y, x + r, y); path.push('h'); },
      fill(){ if (!path.length) return; fill(); out.push(path.join('\n'), 'f'); }, stroke(){ if (!path.length) return; stroke(); out.push(path.join('\n'), 'S'); }, clip(){ out.push(path.join('\n'), 'W n'); }, fillRect(x, y, w2, h2){ fill(); out.push([x, y, w2, h2].map(n3).join(' ') + ' re f'); },
      measureText(s){ s = String(s); const c = face(), p = parts(s, c.f); return {width:p ? wide(p, c.f, c.z) : probe(c.css).measureText(s).width}; },
      fillText(s, x, y){
        s = String(s); if (!s) return; const c = face(), p = parts(s, c.f), w2 = X.measureText(s).width; x -= X.textAlign === 'center' ? w2 / 2 : X.textAlign === 'right' ? w2 : 0; fill();
        if (!p){ picture(s, x, y, w2, c); return; }
        for (const q of p){ if (q.a){ const [aw, l] = ARROWS[q.a]; out.push('/Span<</ActualText<FEFF' + q.a.charCodeAt(0).toString(16) + '>>>BDC ' + l.map(([a, b], i) => n3(x + a * c.z / 1000) + ' ' + n3(y - b * c.z / 1000) + (i ? ' l' : ' m')).join(' ') + ' h f EMC'); x += aw * c.z / 1000; continue; }
          used.add(c.w); out.push('BT /F' + c.w + ' ' + n3(c.z) + ' Tf 1 0 0 -1 ' + n3(x) + ' ' + n3(y) + ' Tm <' + q.g.map(g => g.toString(16).padStart(4, '0')).join('') + '> Tj ET'); x += wide([q], c.f, c.z); }
      }
    });
    function picture(s, x, y, w2, c){
      const k = 600 / 72 * sx, pad = c.z * .35, pw = Math.ceil((w2 + 2 * pad) * k), ph = Math.ceil((c.z * 1.5) * k), e = document.createElement('canvas'); e.width = pw; e.height = ph; const g = e.getContext('2d'); g.scale(k, k); g.font = c.css; g.fillStyle = X.fillStyle; g.textBaseline = 'alphabetic'; g.fillText(s, pad, c.z * 1.1); const d = g.getImageData(0, 0, pw, ph).data, col = new Uint8Array(pw * ph * 3), al = new Uint8Array(pw * ph); for (let i = 0, j = 0; i < d.length; i += 4, j++){ al[j] = d[i + 3]; col[3 * j] = d[i]; col[3 * j + 1] = d[i + 1]; col[3 * j + 2] = d[i + 2]; }
      pics.push({pw, ph, col, al}); const id = 'P' + pics.length; res.pics.push(pics.length - 1); out.push('q ' + n3(pw / k) + ' 0 0 ' + n3(-ph / k) + ' ' + n3(x - pad) + ' ' + n3(y - c.z * 1.1 + ph / k) + ' cm /' + id + ' Do Q');
    }
    return X;
  }
  async function bytes(){
    const objs = [], add = (s) => { objs.push(s); return objs.length; }, stream = async (dict, data, packed) => { const z = packed ? data : await pack(data); return join([enc('<<' + dict + (z ? '/Filter/FlateDecode' : '') + '/Length ' + (z || data).length + '>>\nstream\n'), z || data, enc('\nendstream')]); }, utf16 = (s) => '<FEFF' + [...Array(s.length).keys()].map(i => s.charCodeAt(i).toString(16).padStart(4, '0')).join('').toUpperCase() + '>';
    const cat = add(''), tree = add(''), F = {};
    for (const w of used){
      const {d, m} = font(w), raw = enc(atob(d.z)), name = 'EXSWCF+AtkinsonHyperlegible-' + (w === 700 ? 'Bold' : 'Regular'), ff = add(await stream('/Length1 ' + d.len, raw, true)), fd = add('<</Type/FontDescriptor/FontName/' + name + '/Flags 32/FontBBox[' + d.box.join(' ') + ']/ItalicAngle 0/Ascent ' + d.asc + '/Descent ' + d.desc + '/CapHeight ' + d.cap + '/StemV ' + (w === 700 ? 140 : 84) + '/FontFile2 ' + ff + ' 0 R>>');
      const ci = add('<</Type/Font/Subtype/CIDFontType2/BaseFont/' + name + '/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/FontDescriptor ' + fd + ' 0 R/CIDToGIDMap/Identity/DW 500/W[0[' + d.w.join(' ') + ']]>>'), rev = new Map(); for (const [c, g] of m) if (!rev.has(g)) rev.set(g, c); const l = [...rev].sort((a, b) => a[0] - b[0]), H4 = (v) => v.toString(16).padStart(4, '0').toUpperCase(), bf = []; for (let i = 0; i < l.length; i += 100) bf.push(Math.min(100, l.length - i) + ' beginbfchar\n' + l.slice(i, i + 100).map(([g, c]) => '<' + H4(g) + '> <' + H4(c) + '>').join('\n') + '\nendbfchar');
      const tu = add(await stream('', enc('/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CIDSystemInfo <</Registry (Adobe) /Ordering (UCS) /Supplement 0>> def /CMapName /Adobe-Identity-UCS def /CMapType 2 def 1 begincodespacerange <0000> <FFFF> endcodespacerange\n' + bf.join('\n') + '\nendcmap CMapName currentdict /CMap defineresource pop end end'))); F[w] = add('<</Type/Font/Subtype/Type0/BaseFont/' + name + '/Encoding/Identity-H/DescendantFonts[' + ci + ' 0 R]/ToUnicode ' + tu + ' 0 R>>');
    }
    const P = []; for (const q of pics){ const m = add(await stream('/Type/XObject/Subtype/Image/Width ' + q.pw + '/Height ' + q.ph + '/ColorSpace/DeviceGray/BitsPerComponent 8', q.al)); P.push(add(await stream('/Type/XObject/Subtype/Image/Width ' + q.pw + '/Height ' + q.ph + '/ColorSpace/DeviceRGB/BitsPerComponent 8/SMask ' + m + ' 0 R', q.col))); }
    const gs = [...alphas].map(([a, n]) => '/' + n + '<</ca ' + a + '/CA ' + a + '>>').join(''), kids = [];
    for (const p of pages){ const c = add(await stream('', enc(p.out.join('\n')))); kids.push(add('<</Type/Page/Parent ' + tree + ' 0 R/MediaBox[0 0 ' + n3(o.w) + ' ' + n3(o.h) + ']/Contents ' + c + ' 0 R/Resources<</Font<<' + Object.entries(F).map(([w, i]) => '/F' + w + ' ' + i + ' 0 R').join('') + '>>/ExtGState<<' + gs + '>>/XObject<<' + p.res.pics.map(i => '/P' + (i + 1) + ' ' + P[i] + ' 0 R').join('') + '>>>>>>')); }
    objs[cat - 1] = '<</Type/Catalog/Pages ' + tree + ' 0 R/ViewerPreferences<</DisplayDocTitle true>>>>'; objs[tree - 1] = '<</Type/Pages/Count ' + kids.length + '/Kids[' + kids.map(k => k + ' 0 R').join(' ') + ']>>'; const info = add('<</Title ' + utf16(o.title || '') + '/Creator ' + utf16(o.creator || 'EdgeTX Switcher Config') + '>>');
    const out = [enc('%PDF-1.5\n%\xE2\xE3\xCF\xD3\n')], at = []; let n = out[0].length; objs.forEach((s, i) => { const b = join([enc((i + 1) + ' 0 obj\n'), typeof s === 'string' ? enc(s) : s, enc('\nendobj\n')]); at.push(n); n += b.length; out.push(b); });
    out.push(enc('xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n' + at.map(v => String(v).padStart(10, '0') + ' 00000 n \n').join('') + 'trailer\n<</Size ' + (objs.length + 1) + '/Root ' + cat + ' 0 R/Info ' + info + ' 0 R>>\nstartxref\n' + n + '\n%%EOF\n')); return join(out);
  }
  return {page, bytes};
}
return {create};
})();
if (typeof module !== 'undefined') module.exports = PDFOUT;
