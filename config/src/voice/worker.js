/* The voice engine of the page « Announcements », in its own thread: Pocket TTS (Kyutai) run by ONNX Runtime Web on this device.
   It downloads the engine of a language once, checks it, keeps it on this device, then speaks with the voice of the examples it is given.
   Nothing is sent. Messages in: {id, op, ...}; out: {id, ok, ...} | {id, err} | {id, step, ...} while it works. */
'use strict';
const DB = 'edgetx-switcher-voices', ONNX = ['encoder', 'text_conditioner', 'lm_main.int8', 'lm_flow.int8', 'decoder'];
const VER = self.location.search;
let rt = null, cur = null;
/* ---------- kept on this device ---------- */
const ask = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
function db(){ const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); return ask(r); }
async function put(k, v){ const d = await db(); try { const tx = d.transaction('files', 'readwrite'); tx.objectStore('files').put(v, k); await new Promise((ok, no) => { tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error || new Error('abort')); }); } finally { d.close(); } }
async function get(k){ const d = await db(); try { return await ask(d.transaction('files').objectStore('files').get(k)); } finally { d.close(); } }
async function drop(lang){ const d = await db(); try { const tx = d.transaction('files', 'readwrite'); tx.objectStore('files').delete(IDBKeyRange.bound(lang + '/', lang + '/\uffff')); await new Promise((ok, no) => { tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error); }); } finally { d.close(); } }
/* ---------- bzip2, a block at a time (the French engine is an archive of this kind) ---------- */
function* bunzip(src){
  let p = 0, bits = 0, n = 0;
  const rd = (k) => { let v = 0; while (k > 0){ if (!n){ if (p >= src.length) throw new Error('archive: short'); bits = src[p++]; n = 8; } const q = Math.min(k, n); v = v * (1 << q) + ((bits >> (n - q)) & ((1 << q) - 1)); n -= q; k -= q; } return v; };
  if (rd(24) !== 0x425a68) throw new Error('archive: not bzip2'); const size = (rd(8) - 48) * 100000, tt = new Uint32Array(size);
  for (;;){
    const a = rd(24), b = rd(24); if (a === 0x177245 && b === 0x385090) return; if (a !== 0x314159 || b !== 0x265359) throw new Error('archive: bad block');
    rd(32); if (rd(1)) throw new Error('archive: old format'); const orig = rd(24), used = rd(16), sym = [];
    for (let i = 0; i < 16; i++) if (used & (32768 >> i)){ const m = rd(16); for (let j = 0; j < 16; j++) if (m & (32768 >> j)) sym.push(i * 16 + j); }
    const ng = rd(3), ns = rd(15), mtf = [...Array(ng).keys()], sel = new Uint8Array(ns), na = sym.length + 2;
    for (let i = 0; i < ns; i++){ let j = 0; while (rd(1)) j++; const v = mtf.splice(j, 1)[0]; mtf.unshift(v); sel[i] = v; }
    const tabs = [];
    for (let g = 0; g < ng; g++){
      const len = new Uint8Array(na); let l = rd(5); for (let i = 0; i < na; i++){ while (rd(1)) l += rd(1) ? -1 : 1; len[i] = l; }
      const min = Math.min(...len), max = Math.max(...len), perm = [], limit = new Int32Array(max + 2), base = new Int32Array(max + 2), cnt = new Int32Array(max + 2);
      for (let i = min; i <= max; i++) for (let j = 0; j < na; j++) if (len[j] === i) perm.push(j);
      for (const x of len) cnt[x]++; let code = 0, at = 0; for (let i = min; i <= max; i++){ base[i] = at - code; code += cnt[i]; at += cnt[i]; limit[i] = code - 1; code <<= 1; }
      tabs.push({min, max, perm:Uint16Array.from(perm), limit, base});
    }
    const eob = na - 1, mt = Uint8Array.from(sym), c = new Int32Array(257); let m = 0, run = 0, w = 1, gi = 0, left = 0, T = null, lim = null, B = bits, N = n, P = p;
    for (;;){
      if (!left){ if (gi >= ns) throw new Error('archive: bad block'); T = tabs[sel[gi++]]; lim = T.limit; left = 50; } left--;
      let L = T.min, v = 0, k = L; while (k > 0){ if (!N){ B = src[P++]; N = 8; } const q = k < N ? k : N; N -= q; v = (v << q) | ((B >> N) & ((1 << q) - 1)); k -= q; }
      while (v > lim[L]){ if (++L > T.max) throw new Error('archive: bad code'); if (!N){ B = src[P++]; N = 8; } v = (v << 1) | ((B >> --N) & 1); }
      const s = T.perm[v + T.base[L]];
      if (s < 2){ run += w << s; w <<= 1; continue; }
      if (run){ if (m + run > size) throw new Error('archive: bad block'); const q = mt[0]; c[q + 1] += run; if (run < 32) for (let i = 0; i < run; i++) tt[m + i] = q; else tt.fill(q, m, m + run); m += run; run = 0; w = 1; }
      if (s === eob) break; let i = s - 1; const q = mt[i]; for (; i; i--) mt[i] = mt[i - 1]; mt[0] = q; if (m >= size) throw new Error('archive: bad block'); tt[m++] = q; c[q + 1]++;
    }
    if (P > src.length) throw new Error('archive: short'); bits = B; n = N; p = P;
    for (let i = 0; i < 256; i++) c[i + 1] += c[i];
    for (let i = 0; i < m; i++) tt[c[tt[i] & 255]++] |= i << 8;
    let t = tt[orig] >>> 8, out = new Uint8Array(m + (m >> 2) + 1024), o = 0, rep = 0, last = -1;
    for (let i = 0; i < m; i++){ const e = tt[t], ch = e & 255; t = e >>> 8; if (o + 256 > out.length){ const x = new Uint8Array(out.length * 2); x.set(out); out = x; }
      if (rep === 4){ for (let j = 0; j < ch; j++) out[o++] = last; rep = 0; last = -1; continue; } if (ch === last) rep++; else { rep = 1; last = ch; } out[o++] = ch; }
    yield out.subarray(0, o);
  }
}
/* the files of a tar given piece by piece; each one handed over whole */
function untar(each){
  let head = new Uint8Array(512), at = 0, file = null, pad = 0;
  return async (b) => { let i = 0; while (i < b.length){
    if (pad){ const k = Math.min(pad, b.length - i); pad -= k; i += k; continue; }
    if (file){ const k = Math.min(file.data.length - file.at, b.length - i); file.data.set(b.subarray(i, i + k), file.at); file.at += k; i += k; if (file.at === file.data.length){ const f = file; file = null; pad = (512 - f.data.length % 512) % 512; await each(f.name, f.data); } continue; }
    const k = Math.min(512 - at, b.length - i); head.set(b.subarray(i, i + k), at); at += k; i += k; if (at < 512) continue; at = 0;
    const s = (a, n) => { let r = ''; for (let j = a; j < a + n && head[j]; j++) r += String.fromCharCode(head[j]); return r; }, size = parseInt(s(124, 12), 8) || 0; if (head[0] && size) file = {name:s(0, 100), data:new Uint8Array(size), at:0};
  } };
}
/* ---------- the engine of a language, downloaded once ---------- */
const hex = (b) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
let stop = null;
async function fetched(url, sha, say){
  const r = await fetch(url, {signal:stop.signal, cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer'}); if (!r.ok) throw new Error('HTTP ' + r.status); const parts = [], rd = r.body.getReader(); let n = 0;
  for (;;){ const {done, value} = await rd.read(); if (done) break; parts.push(value); n += value.length; say(n); }
  const out = new Uint8Array(n); let p = 0; for (let i = 0; i < parts.length; i++){ out.set(parts[i], p); p += parts[i].length; parts[i] = null; }
  if (hex(await crypto.subtle.digest('SHA-256', out)) !== sha) throw new Error('changed'); return out;
}
async function download(m, say){
  stop = new AbortController(); await drop(m.lang); const need = new Set([...ONNX.map(x => x + '.onnx'), 'vocab.json', 'token_scores.json']), total = m.size;
  const keep = async (name, data) => { const k = name.split('/').pop().replace('decoder.int8.onnx', 'decoder.onnx'); if (need.delete(k)) await put(m.lang + '/' + k, new Blob([data])); };
  let base = 0;
  for (const f of m.files){ const data = await fetched(m.base + f[0], f[1], (n) => say({step:'down', n:base + n, total})); base += data.length;
    if (/\.bz2$/.test(f[0])){ const feed = untar(keep); let k = 0; say({step:'open', n:0}); for (const b of bunzip(data)){ if (stop.signal.aborted) throw new DOMException('stop', 'AbortError'); await feed(b); say({step:'open', n:++k}); } } else await keep(f[0], data); }
  if (need.size) throw new Error('missing ' + [...need].join(', ')); await put(m.lang + '/ok', m.engine); say({step:'down', n:total, total});
}
/* ---------- the engine ---------- */
const F = (d, s) => new rt.Tensor('float32', d, s), I = (a) => new rt.Tensor('int64', BigInt64Array.from(a, BigInt), [1, a.length]), NONE = (k) => F(new Float32Array(0), [1, 0, k]);
async function open(lang){
  if (cur && cur.lang === lang) return cur; if (cur){ for (const k of ONNX) await cur[k].release(); cur = null; }
  if (!rt){ const at = new URL('./', self.location.href).href; importScripts(at + 'ort.wasm.min.js' + VER); rt = self.ort; rt.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1; rt.env.wasm.wasmPaths = {mjs:at + 'ort-wasm-simd-threaded.mjs' + VER, wasm:at + 'ort-wasm-simd-threaded.wasm' + VER}; rt.env.logLevel = 'error'; }
  const e = {lang, voice:null, key:''}; for (const k of ONNX) e[k] = await rt.InferenceSession.create(new Uint8Array(await (await get(lang + '/' + k + '.onnx')).arrayBuffer()), {executionProviders:['wasm'], graphOptimizationLevel:'all'});
  e.v = JSON.parse(await (await get(lang + '/vocab.json')).text()); e.p = JSON.parse(await (await get(lang + '/token_scores.json')).text()); e.long = Math.max(...Object.keys(e.v).map(k => k.length)); e.low = Math.min(...Object.values(e.p)) - 10; return cur = e;
}
function tokens(e, s){   /* the best way to cut the text in pieces the engine knows */
  const t = '\u2581' + s.trim().split(/\s+/).join('\u2581'), n = t.length, B = Array(n + 1).fill(null); B[0] = [0, 0, []];
  for (let i = 0; i < n; i++) if (B[i]) for (let j = i + 1; j <= Math.min(n, i + e.long); j++){ const w = t.slice(i, j); let c, k;
    if (Object.hasOwn(e.v, w) && e.v[w] > 3){ c = B[i][0] + e.p[w]; k = [e.v[w]]; } else if (j === i + 1){ c = B[i][0] + e.low; k = [...new TextEncoder().encode(w)].map(b => e.v['<0x' + b.toString(16).toUpperCase().padStart(2, '0') + '>'] || 0); } else continue;
    if (!B[j] || c > B[j][0]) B[j] = [c, i, k]; }
  let o = [], i = n; while (i){ o = B[i][2].concat(o); i = B[i][1]; } return o;
}
function blank(s){ const r = {}; for (const m of s.inputMetadata){ if (!m.name.startsWith('state_')) continue; const d = m.shape.map(x => typeof x === 'number' ? x : 0), n = d.reduce((a, b) => a * b, 1); r[m.name] = m.type === 'int64' ? new rt.Tensor('int64', new BigInt64Array(n), d) : m.type === 'bool' ? new rt.Tensor('bool', new Uint8Array(n).fill(1), d) : F(new Float32Array(n), d); } return r; }
const next = (s, o) => { const r = {}; for (const n of s.outputNames) if (n.startsWith('out_state_')) r[n.slice(4)] = o[n]; return r; };
async function step(e, st, q, x){ const o = await e['lm_main.int8'].run({sequence:q, text_embeddings:x, ...st}); return [o.conditioning, o.eos_logit.data[0], next(e['lm_main.int8'], o)]; }
async function learn(e, key, audio){ if (e.key === key && e.voice) return; const c = (await e.encoder.run({audio:F(audio, [1, 1, audio.length])})).latents; e.voice = (await step(e, blank(e['lm_main.int8']), NONE(32), c))[2]; e.key = key; }
function dice(seed){ let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
async function speak(e, text, seed){
  const rnd = dice(seed), x0 = (await e.text_conditioner.run({token_ids:I(tokens(e, text))})).embeddings; let st = (await step(e, e.voice, NONE(32), x0))[2], x = F(new Float32Array(32).fill(NaN), [1, 1, 32]), end = -1, ds = blank(e.decoder); const out = [], most = Math.ceil((1.2 + text.length / 9) * 12.5);   /* 12.5 steps a second: no one speaks slower than that */
  for (let k = 0; k < most; k++){
    if (stop && stop.signal.aborted) throw new DOMException('stop', 'AbortError');
    const [c, eos, s2] = await step(e, st, x, NONE(1024)); st = s2; if (eos > -4 && end < 0 && k > 0) end = k; if (end >= 0 && k >= end + 5) break;
    const z = new Float32Array(32); for (let i = 0; i < 32; i++) z[i] = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()) * Math.sqrt(.3);
    const d = (await e['lm_flow.int8'].run({c, s:F([0], [1, 1]), t:F([1], [1, 1]), x:F(z, [1, 32])})).flow_dir.data; for (let i = 0; i < 32; i++) z[i] += d[i];
    x = F(z, [1, 1, 32]); const o = await e.decoder.run({latent:x, ...ds}); ds = next(e.decoder, o); out.push(o.audio_frame.data);
  }
  if (end < 0) return new Float32Array(0);   /* it did not stop by itself: it says anything, the take is lost */
  const y = new Float32Array(out.reduce((a, b) => a + b.length, 0)); let p = 0; for (const f of out){ y.set(f, p); p += f.length; } return y;
}
/* ---------- what the page asks, one thing at a time ---------- */
const OPS = {
  has:async (m) => ({has:await get(m.lang + '/ok') === m.engine}),
  get:async (m, say) => { try { await download(m, say); } catch (e) { await drop(m.lang).catch(() => {}); throw e; } return {}; },
  drop:async (m) => { if (cur && cur.lang === m.lang) cur = null; await drop(m.lang); return {}; },
  say:async (m, say) => { stop = new AbortController(); say({step:'open'}); const e = await open(m.lang); say({step:'voice'}); await learn(e, m.key, m.audio); say({step:'speak'}); return {sound:await speak(e, m.text, m.seed)}; }
};
let line = Promise.resolve();
self.onmessage = (ev) => { const m = ev.data; if (m.op === 'stop'){ if (stop) stop.abort(); return; }
  line = line.then(async () => { try { const r = await OPS[m.op](m, (x) => self.postMessage({id:m.id, ...x})); self.postMessage({id:m.id, ok:true, ...r}, r.sound ? [r.sound.buffer] : []); } catch (e) { self.postMessage({id:m.id, err:e && e.name === 'AbortError' ? 'stop' : String(e && e.message || e)}); } }); };
