/* The page « Announcements »: new announcements from a text, with the voice of a folder of announcements.
   The folder is apart from every project and every radio: the trials never weigh on them. Only the announcement chosen for a button is copied
   into the project, by the same window as any other sound. The engine works in its own thread (src/voice/worker.js). */
/* created by app.js, which gives it its own tools; lang(): the language of the interface now */
function VOXUI(env){
  const {h, t, toast, dialog, Store, Struct, Demo, Fsx, Snd, rootOf, treeCheck, destList, dirName, grant, askFiles, zipRead, zipMake, voiceLang, decodeWav, encodeWav, playBytes, wavInfo, toRadioWav, sndClean, pickSound, UI_LANGS, U, PEN, lang} = env;
  const X = VOXTEXT, EX = /\.(wav|mp3|m4a|aac|ogg|flac)$/i, MB = (n) => Math.round(n / 1e6), TAKES = 3;
  const st = {ready:null, hd:null, lang:'', src:'dir', right:false, made:[], voice:null, files:[], need:'', has:false, job:null, takes:[], name:'', said:'', own:false, back:null, set:Object.assign({}, X.PLAIN), find:'', bad:'', on:0, note:'', texts:{}, like:null, off:{from:0, to:0}, step:{from:5, to:5}, round:0, last:''};
  const STEPS = [1, 2, 5, 10, 20, 50]; let box = null, W = null, num = 0, calls = new Map(), redo = 0;
  /* ---------- the thread of the engine ---------- */
  const can = () => location.protocol !== 'file:' && window.self === window.top && typeof Worker === 'function' && typeof WebAssembly === 'object' && !!window.indexedDB && !!(window.crypto && crypto.subtle);
  function ask(op, o, say){
    if (!W){ W = new Worker('voice/worker.js?v=' + APP_VERSION); W.onmessage = (e) => { const c = calls.get(e.data.id); if (!c) return; if (e.data.step){ c.say && c.say(e.data); return; } calls.delete(e.data.id); if (e.data.ok) c.ok(e.data); else c.no(new Error(e.data.err)); };
      W.onerror = (e) => { if (e.preventDefault) e.preventDefault(); const all = [...calls.values()]; calls.clear(); W = null; for (const c of all) c.no(new Error(e.message || 'worker')); }; }
    return new Promise((ok, no) => { calls.set(++num, {ok, no, say}); W.postMessage(Object.assign({}, o, {id:num, op})); });
  }
  const halt = () => { if (st.job){ st.job.off = true; if (W) W.postMessage({op:'stop'}); } };
  function why(e){ const m = String(e && e.message || e); return m === 'stop' ? '' : m === 'changed' ? t('vxErrChanged') : /quota|storage|space/i.test(m) ? t('vxErrRoom') : /^HTTP|fetch|network|load failed/i.test(m) ? t('vxErrNet', {e:m}) : t('vxErr', {e:m}); }
  /* ---------- the folder ---------- */
  const save = () => Store.kvSet('vox', {hd:APPFS.pack(st.hd), lang:st.lang, src:st.src, right:st.right, made:st.made.slice(-500), texts:Object.fromEntries(Object.entries(st.texts).slice(-500)), step:st.step}).catch(() => {});
  /* part of a project or of a radio, or around one: refused (the announcements would be copied with it) */
  async function taken(hd){
    if (rootOf(hd) === true) return true; const c = await treeCheck(hd).catch(() => ({})); if (c && c.ok) return true;
    const all = (await destList()).map(d => d.hd); if (Struct.root) all.push(Struct.root);
    for (const r of all) try { if (!r || r.app !== hd.app && (r.app || hd.app)) continue; if (await r.isSameEntry(hd) || (r.resolve && await r.resolve(hd)) || (hd.resolve && await hd.resolve(r))) return true; } catch (e) {}
    return false;
  }
  async function pick(){
    for (;;){
      let hd; try { hd = await window.showDirectoryPicker({id:'etxvoice', mode:'readwrite', startIn:'documents'}); } catch (e) { return; }
      const name = dirName(hd), again = async (id, s) => await dialog(t('vxFolder'), h('p', {class:'warn', id, text:s}), [{l:t('cancel'), v:null}, {l:t('trPickAgain'), v:1, pri:true}], {nolog:true});
      if (!(await grant(hd))){ if (await again('vxPerm', t('exPerm', {name}))) continue; return; }
      if (await taken(hd)){ if (await again('vxTaken', t('vxInProj', {name}))) continue; return; }
      const same = st.hd && await st.hd.isSameEntry(hd).catch(() => false); st.hd = hd; st.need = ''; if (!same && st.src === 'dir'){ st.voice = null; Store.kvSet('voxVoice', null).catch(() => {}); } if (!same){ st.made = []; st.texts = {}; st.like = null; } save(); await list(); draw(); return;
    }
  }
  async function list(){
    const out = []; st.bad = ''; if (!st.hd || st.need){ st.files = out; return; }
    const walk = async (d, at, deep) => { for await (const [n, x] of d.entries()){ if (n.startsWith('.')) continue; if (x.kind === 'directory'){ if (deep < 2) await walk(x, at + n + '/', deep + 1); } else if (EX.test(n)) out.push({name:at + n, hd:x, top:!at}); } };
    try { await walk(st.hd, '', 0); } catch (e) { st.bad = t('exPerm', {name:dirName(st.hd)}); } out.sort((a, b) => a.name.localeCompare(b.name)); st.files = out;
  }
  /* browsers that open no folder: the announcements stay in the application, in a folder of their own */
  async function inApp(){ if (!st.hd){ st.hd = await APPFS.create(t('sAnn')); save(); } }
  async function add(){
    const fs = await askFiles({accept:'audio/*,.wav,.mp3,.m4a,.zip', multiple:true}); if (!fs.length) return; await inApp(); let n = 0;
    for (const f of fs){ const many = /\.zip$/i.test(f.name) ? (await zipRead(new Uint8Array(await f.arrayBuffer()))).map(x => ({n:x.name.split('/').pop(), d:x.data})) : [{n:f.name, d:new Uint8Array(await f.arrayBuffer())}];
      for (const x of many) if (EX.test(x.n) && !x.n.startsWith('.')){ await Fsx.write(st.hd, '/' + x.n, x.d); n++; } }
    await list(); draw(); toast(t('vxHas', {n}));
  }
  async function exportAll(){ const l = []; for (const f of st.files) l.push({name:f.name, data:new Uint8Array(await (await f.hd.getFile()).arrayBuffer())}); const a = h('a', {href:URL.createObjectURL(new Blob([await zipMake(l)], {type:'application/zip'})), download:t('sAnn') + '.zip'}); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  async function restore(){
    const s = await Store.kvGet('vox').catch(() => null) || {}; st.lang = X.ENGINES[s.lang] ? s.lang : X.ENGINES[voiceLang()] ? voiceLang() : X.ENGINES[lang()] ? lang() : ''; st.src = s.src === 'free' ? 'free' : 'dir'; st.right = !!s.right; st.made = s.made || []; /* before 0.26.2 a text written by hand (no r, no v) could be the one of the new announcement: asked again */ st.texts = Object.fromEntries(Object.entries(s.texts || {}).filter(([, x]) => x && (x.r || x.v))); for (const k of ['from', 'to']) if (STEPS.includes(s.step && s.step[k])) st.step[k] = s.step[k];
    const hd = await APPFS.unpack(s.hd).catch(() => null); if (hd){ st.hd = hd; let p = 'granted'; try { if (hd.queryPermission) p = await hd.queryPermission({mode:'readwrite'}); } catch (e) { p = 'denied'; } st.need = p === 'granted' ? '' : p; await list(); }
    st.voice = await Store.kvGet('voxVoice').catch(() => null) || null; await engine();
  }
  async function engine(){ st.has = false; if (st.lang && can()) try { st.has = (await ask('has', {lang:st.lang, engine:X.ENGINES[st.lang].id})).has; } catch (e) {} }
  /* ---------- the voice ---------- */
  async function sound(f){ const ab = await (await f.hd.getFile()).arrayBuffer(); if (!Snd.ready()) return null; let b = decodeWav(ab, Snd.ctx); if (!b) try { b = await Snd.ctx.decodeAudioData(ab.slice(0)); } catch (e) { return null; } const x = Float32Array.from(b.getChannelData(0)); if (b.numberOfChannels > 1){ const y = b.getChannelData(1); for (let i = 0; i < x.length; i++) x[i] = (x[i] + y[i]) / 2; } return {name:f.name, x, sr:b.sampleRate}; }
  const pause = () => new Promise(r => setTimeout(r, 0));
  async function learn(){
    if (st.job) return; const E = X.ENGINES[st.lang]; if (!E) return; st.note = '';
    if (!st.has && !(await dialog(t('vxVoice'), [h('p', {id:'vxDlQ', text:t('vxDlQ', {mb:MB(E.size)})}), h('p', {class:'hint', text:t('vxCredit')})], [{l:t('cancel'), v:null}, {l:t('vxDl'), v:1, pri:true}], {nolog:true}))) return;
    const j = st.job = {k:'learn', say:t('vxListen')}; draw();
    try {
      let v;
      if (st.src === 'free'){ const r = await fetch('voice/free-' + st.lang + '.wav?v=' + APP_VERSION); if (!r.ok) throw new Error('HTTP ' + r.status); Snd.ready(); const b = decodeWav(await r.arrayBuffer(), Snd.ctx); v = {audio:X.resample(b.getChannelData(0), b.sampleRate, X.SR), secs:b.duration, used:[], level:.12}; }
      else {
        await list(); let l = st.files.filter(f => /\.wav$/i.test(f.name) && !st.made.includes(f.name)); if (!l.length) l = st.files.filter(f => !st.made.includes(f.name)); if (l.length > 60){ const k = l.length / 60; l = Array.from({length:60}, (_, i) => l[Math.floor(i * k)]); }
        const q = []; for (const f of l){ const s = await sound(f).catch(() => null); if (s && s.x.length / s.sr < 12) q.push(s); if (j.off) throw new Error('stop'); await pause(); }
        v = X.voice(q); if (!v || !v.audio){ st.voice = null; st.note = t('vxFew', {s:I18N.dec((v ? v.secs : 0).toFixed(1))}); return; }
      }
      if (!st.has){ await ask('get', Object.assign({engine:E.id}, E), (m) => { j.say = m.step === 'down' ? t('vxDown', {a:MB(Math.min(m.n, m.total)), b:MB(m.total)}) : t('vxOpen'); j.part = m.step === 'down' ? Math.min(1, m.n / m.total) : null; paint(); }); st.has = true; try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {} }
      st.voice = {key:st.lang + ':' + Date.now(), lang:st.lang, src:st.src, audio:v.audio, secs:v.secs, n:v.used.length, level:v.level, used:v.used}; await Store.kvSet('voxVoice', st.voice).catch(() => {}); j.end = true;
    } catch (e) { st.note = why(e); } finally { st.job = null; draw(); if (j.end){ const e = document.getElementById('vxName'); if (e){ box.scrollIntoView({block:'start'}); e.focus({preventScroll:true}); } } }   /* ready: the page begins with the text to write */
  }
  const ready = () => !!(st.voice && st.has && st.voice.lang === st.lang && st.voice.src === st.src);
  async function forget(){ if (st.job) return; await ask('drop', {lang:st.lang}).catch(() => {}); st.has = false; draw(); }
  /* ---------- the takes: a text made again gives other takes; a new text keeps the same draws, so that take 2 speaks as take 2 did ---------- */
  /* what is written by itself: the text of the announcement partly copied, else the name */
  const own0 = () => st.like ? said(st.like.name) : X.named(st.name, st.lang), reading = () => st.own ? st.said : own0();
  const draws = (i, miss) => st.round * 1000 + i * 100 + miss + 1;
  async function say(j, text, seed){ return (await ask('say', {lang:st.lang, key:st.voice.key, audio:st.voice.audio, text, seed}, (m) => { if (m.step === 'open' || m.step === 'voice') st.job.say = t('vxWake'); else st.job.say = j.now; paint(); })).sound; }
  const split = (p, n) => [p.slice(0, n[0]), p.slice(n[0], n[0] + n[1]), p.slice(n[0] + n[1])];
  async function make(){
    if (st.job || !ready() || !fit()) return; const L = st.like, read = reading(), s = L ? X.around(read, L.a, L.b, st.lang) : X.script(read, st.lang); if (!s){ st.note = t('vxNoText'); draw(); return; }
    const what = JSON.stringify([read, L && [L.name, said(L.name), L.a, L.b]]); st.round = what === st.last ? st.round + 1 : st.round; st.last = what;
    const n = L ? s.total : s.n, j = st.job = {k:'make', say:t('vxMaking', {n:1, m:TAKES})}; st.takes = []; st.kept = null; st.made1 = {r:read}; st.on = 0; st.note = ''; Snd.ready(); draw();
    try {
      if (L){ const k = await part0(j, L, read); if (!k) return; st.kept = Object.assign({}, k, {pause:s.pause}); if (s.n[0] + s.n[2] === 0){ st.takes.push([[], [], []]); cards(); return; } }
      for (let miss = 0; st.takes.length < TAKES && miss < (L ? 9 : 6) && !j.off;){
        j.now = j.say = t('vxMaking', {n:st.takes.length + 1, m:TAKES}); paint();
        const x = await say(j, s.text, draws(st.takes.length, miss));
        let p = X.cut(x, n); if (!p && !L && miss >= 3){ const all = X.pieces(x, X.SR).slice(1); p = all.length ? all : null; } if (!p){ miss++; continue; } st.takes.push(L ? split(p, s.n) : p); cards();
      }
      /* a take that lost the start of its first word is made again, by itself */
      const all = (q) => L ? [...q[0], ...q[2]] : q; for (let more = 1, left = 3; left > 0 && !j.off && st.takes.length === TAKES; more++){
        const bad = new Set(st.takes[0] && all(st.takes[0]).map((_, k) => st.takes.every(q => all(q)[k]) ? X.lost(st.takes.map(q => all(q)[k])) : []).flat()); if (!bad.size) break; const i = [...bad][0]; left--;
        j.now = j.say = t('vxMaking', {n:i + 1, m:TAKES}); paint(); const p = X.cut(await say(j, s.text, draws(i, 50 + more)), n); if (p && !j.off){ st.takes[i] = L ? split(p, s.n) : p; cards(); }
      }
      if (!st.takes.length && !j.off) st.note = t('vxNone');
    } catch (e) { st.note = why(e); } finally { st.job = null; draw(); }
  }
  /* the part kept: where it is in the sound of the other announcement. Its whole text is said by the engine with a silence at each cut, then laid along it */
  let found = {key:'', k:null};
  async function part0(j, L, read){
    const src = said(L.name), at = X.within(read, L.a, L.b, src), key = JSON.stringify([L.name, src, at, L.b - L.a, st.voice.key]); if (found.key === key) return found.k;
    const f = st.files.find(x => x.name === L.name), snd = f && await sound(f).catch(() => null); if (!snd){ st.note = t('sndUnread', {file:L.name}); return null; }
    const s = X.around(src, at, at + L.b - L.a, st.lang), refs = [];
    if (s.n[0] + s.n[2]) for (let miss = 0; refs.length < 3 && miss < 9 && !j.off;){ j.now = j.say = t('vxSeek', {n:refs.length + 1, m:3}); paint(); const p = X.cut(await say(j, s.text, 900000 + refs.length * 100 + miss), s.total); if (!p){ miss++; continue; } refs.push(split(p, s.n)); }
    if (j.off) return null; if (s.n[0] + s.n[2] && !refs.length){ st.note = t('vxNone'); return null; }
    const x = X.resample(snd.x, snd.sr, 32000), k = Object.assign({x}, X.seek(refs, x, 32000)); found = {key, k}; st.off.from = st.off.to = 0; return k;
  }
  const wav = (i) => encodeWav(st.kept ? X.mix(st.takes[i][0], st.kept, st.takes[i][2], Object.assign({}, st.set, st.off), st.kept.pause) : X.set(st.takes[i], st.set, st.voice && st.voice.level), 32000);
  /* ---------- as another announcement: a part of it is kept as it is ---------- */
  const said = (name) => { const x = st.texts[name]; return !x ? '' : x.r || X.reading(x.t, st.lang); }, heard = (name) => { const x = st.texts[name]; return !x ? '' : x.t || x.r; };
  /* the part proposed: the words still shared with that announcement, so all of it at first. Set by hand, it follows its words as long as they are there */
  function propose(){
    const L = st.like; if (!L) return; const r = reading(), w = X.words(r), n = w.length; if (!n){ L.a = L.b = -1; L.own = false; return; }
    if (L.own){ let best = -1; for (let i = 0; i + L.keys.length <= n; i++) if (L.keys.every((k, q) => w[i + q].k === k) && (best < 0 || Math.abs(i - L.a) < Math.abs(best - L.a))) best = i; if (best >= 0){ L.a = best; L.b = best + L.keys.length - 1; return; } L.own = false; }
    const c = X.common(r, said(L.name)); L.a = c ? c.a : 0; L.b = c ? c.b : n - 1;
  }
  const lack = () => { const L = st.like; return L && L.a >= 0 && X.within(reading(), L.a, L.b, said(L.name)) < 0 ? t('vxLikeNo') : ''; };
  const fit = () => !st.like || !lack() && st.like.a >= 0;
  /* what an announcement says: heard, then written once; true when it is known */
  async function tell(f){
    let v = heard(f.name); const ok = () => document.querySelector('#modal footer .pri'), full = (x) => X.words(X.reading(x, st.lang)).length > 0;
    const go = dialog(t('vxSaysQ'), (close) => [h('div', {class:'row'}, h('button', {class:'btn', type:'button', id:'vxSaysPlay', 'aria-label':t('sndListen') + CLN() + f.name, svg:ICO('PLAY'), on:{click:() => play(f)}}), h('bdi', {class:'mono', text:f.name})),
      h('input', {class:'in', id:'vxSays', value:v, maxlength:120, autocomplete:'off', 'aria-label':t('vxSaysQ'), on:{input:(e) => { v = e.target.value; ok().disabled = !full(v); }, keydown:(e) => { if (e.key === 'Enter' && full(v)) close(1); }}}), h('p', {class:'help', text:t('vxSaysHelp')})], [{l:t('cancel'), v:null}, {l:t('ok'), v:1, pri:true}], {nolog:true});
    ok().disabled = !full(v); play(f).catch(() => {}); if (!(await go)) return false; if (v.trim() !== heard(f.name)){ st.texts[f.name] = {t:v.trim(), v:2}; save(); } return true;
  }
  async function like(){
    if (st.job) return; if (st.like){ st.like = null; if (!st.own && st.back) Object.assign(st, st.back); st.back = null; draw(); return; }
    const f = await from(t('vxLike')); if (f && (said(f.name) || await tell(f))){ st.back = {own:st.own, said:st.said}; st.like = {name:f.name, a:-1, b:-1, own:false, keys:[]}; st.own = false; propose(); } draw();
    const e = document.getElementById(st.like ? 'vxSaid' : 'vxLike'); if (e) e.focus({preventScroll:true});
  }
  /* an announcement of the folder, nowhere else */
  async function from(title){ st.find = ''; return dialog(title, (close) => { const ul = h('ul', {class:'vxl', id:'vxPickList'}), at = (x) => st.made.indexOf(x.name), l = [...st.files].sort((a, b) => at(b) - at(a)), fill = () => rows(ul, l, (x) => h('button', {class:'btn small pri', type:'button', text:t('vxTakeIt'), on:{click:() => close(x)}})); fill(); return [finder(fill), st.files.length ? ul : h('p', {class:'hint', text:t('vxHas', {n:0})})]; }, [{l:t('cancel'), v:null}], {nolog:true}); }
  /* the box « as it is said » with the part kept in colour and a handle at each end; the handles stop between two words */
  function band(input, after){
    const layer = (c) => h('div', {class:'in vxback ' + c, 'aria-hidden':'true'}), back = layer('under'), top = layer('over'), ends = ['a', 'b'].map((k, i) => h('div', {class:'vxgrip ' + (i ? 'to' : 'from'), id:i ? 'vxTo' : 'vxFrom', role:'slider', tabindex:0, 'aria-label':t(i ? 'vxTo' : 'vxFrom')})), wrap = h('div', {class:'vxband', id:'vxBand', dir:'ltr'}, back, input, top, ends); let w = [], spans = [];
    const place = () => { back.scrollLeft = top.scrollLeft = input.scrollLeft; const L = st.like, on = L && L.a >= 0 && !!w.length; for (const e of ends) e.hidden = !on; if (!on || !wrap.isConnected) return; const z = wrap.getBoundingClientRect(), m = back.querySelector('mark').getBoundingClientRect(), x = [m.left - z.left, m.right - z.left]; ends.forEach((e, i) => { e.style.left = Math.min(z.width, Math.max(0, x[i])) + 'px'; e.classList.toggle('away', x[i] < -1 || x[i] > z.width + 1); }); };
    const show = () => {
      propose(); const L = st.like, r = input.value; w = X.words(r); spans = w.map(y => h('span', {text:r.slice(y.i, y.j)})); const kids = []; let at = 0, mark = null;
      w.forEach((y, i) => { const gap = r.slice(at, y.i); if (i === L.a){ kids.push(gap); mark = h('mark'); kids.push(mark); } else (mark || {append:(...z) => kids.push(...z)}).append(gap); (mark || {append:(z) => kids.push(z)}).append(spans[i]); if (i === L.b) mark = null; at = y.j; }); kids.push(r.slice(at)); back.replaceChildren(h('div', {}, ...kids)); top.replaceChildren(back.firstChild.cloneNode(true));
      ends.forEach((e, i) => { const k = i ? L.b : L.a; e.setAttribute('aria-valuemin', 1); e.setAttribute('aria-valuemax', Math.max(1, w.length)); e.setAttribute('aria-valuenow', k + 1); e.setAttribute('aria-valuetext', w[k] ? w[k].w : ''); }); place(); after();
    };
    const move = (i, k) => { const L = st.like, v = i ? Math.max(L.a, Math.min(w.length - 1, k)) : Math.min(L.b, Math.max(0, k)); if (v === (i ? L.b : L.a)) return; if (i) L.b = v; else L.a = v; L.own = true; L.keys = w.slice(L.a, L.b + 1).map(y => y.k); show(); };
    ends.forEach((e, i) => {
      let hold = false; const at = (x) => { let best = 0, d = 1e9; spans.forEach((y, k) => { const z = y.getBoundingClientRect(), u = Math.abs(x - (i ? z.right : z.left)); if (u < d){ d = u; best = k; } }); return best; };
      e.addEventListener('pointerdown', (ev) => { if (st.job) return; ev.preventDefault(); hold = true; e.setPointerCapture(ev.pointerId); e.focus({preventScroll:true}); });
      e.addEventListener('pointermove', (ev) => { if (!hold) return; const z = wrap.getBoundingClientRect(); if (ev.clientX > z.right - 24) input.scrollLeft += 10; else if (ev.clientX < z.left + 24) input.scrollLeft -= 10; place(); move(i, at(ev.clientX)); place(); });
      for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) e.addEventListener(n, () => { hold = false; });
      e.addEventListener('keydown', (ev) => { const d = {ArrowLeft:-1, ArrowDown:-1, ArrowRight:1, ArrowUp:1}[ev.key]; if (!d || st.job) return; ev.preventDefault(); move(i, (i ? st.like.b : st.like.a) + d); });
    });
    input.addEventListener('scroll', place); input.addEventListener('input', show); new ResizeObserver(place).observe(wrap); return {wrap, show};
  }
  function hear(i){ st.on = i; playBytes(wav(i)); cards(); }
  const fileName = () => !/[\p{L}\d]/u.test(st.name) ? '' : sndClean(st.name).replace(/_+/g, '_').replace(/^_+|_+$/g, '');
  async function keep(){
    const n = fileName(), file = n + '.wav'; if (!n || n.length > X.NAME || !U.soundNameOk(n) || /[^A-Za-z0-9_\-.]/.test(n)){ toast(t('sndNameBad')); const e = box.querySelector('#vxName'); if (e) e.focus(); return; } if (!st.hd || !(await grant(st.hd))){ toast(t('exPerm', {name:st.hd ? dirName(st.hd) : ''})); return; }
    if (st.files.some(f => f.top && f.name.toLowerCase() === file.toLowerCase()) && !(await dialog(t('sAnn'), h('p', {id:'vxRepl', text:t('vxRepl', {file})}), [{l:t('cancel'), v:null}, {l:t('sndReplace'), v:1, pri:true}]))) return;
    try { await Fsx.write(st.hd, '/' + file, new Uint8Array(wav(st.on))); } catch (e) { st.note = t('vxErr', {e:e.message || e}); draw(); return; }
    st.made = st.made.filter(x => x !== file).concat(file); delete st.texts[file]; st.texts[file] = {r:st.made1.r}; if (found.key && JSON.parse(found.key)[0] === file) found = {key:'', k:null}; save(); await list(); draw(); toast(t('vxKept', {file}));
  }
  async function del(f){ if (!(await dialog(t('sAnn'), h('p', {text:t('vxDelQ', {file:f.name})}), [{l:t('cancel'), v:null}, {l:t('vxDel'), v:1, danger:true}]))) return; try { await st.hd.removeEntry(f.name); } catch (e) { toast(t('vxErr', {e:e.message || e})); return; } st.made = st.made.filter(x => x !== f.name); delete st.texts[f.name]; if (st.like && st.like.name === f.name) st.like = null; save(); await list(); draw(); }
  const play = async (f) => { if (!Snd.ready()) return; const ab = await (await f.hd.getFile()).arrayBuffer(); playBytes(wavInfo(ab) ? ab : await toRadioWav(ab)); };
  /* ---------- the screen ---------- */
  const B = (id, text, f, o) => h('button', Object.assign({class:'btn', id, type:'button', text, on:{click:f}}, o || {})), ICO = (n) => ICONS.svg(n, 'ON'), part = (id, title, ...k) => h('section', {class:'vxs', id}, h('h3', {text:title}), ...k);
  function paint(){ const e = box && box.querySelector('#vxJob'); if (!e || !st.job) return; e.querySelector('span').textContent = st.job.say; const p = e.querySelector('progress'); if (st.job.part === undefined || st.job.part === null) p.removeAttribute('value'); else p.value = st.job.part; }
  const jobRow = (k) => st.job && st.job.k === k ? h('div', {class:'vxjob', id:'vxJob', role:'status'}, h('span', {text:st.job.say}), h('progress', {max:1}), B('vxStop', t('vxStop'), halt, {class:'btn small'})) : null;
  function rows(ul, l, act){ const q = st.find.trim().toLowerCase(), v = l.filter(f => !q || f.name.toLowerCase().includes(q)), M = 60;
    ul.replaceChildren(...v.slice(0, M).map(f => h('li', {'data-f':f.name}, h('button', {class:'btn small', type:'button', 'aria-label':t('sndListen') + CLN() + f.name, svg:ICO('PLAY'), on:{click:() => play(f)}}), h('bdi', {text:f.name}), act(f))), ...(v.length > M ? [h('li', {class:'hint', text:t('vxRest', {n:v.length - M})})] : [])); }
  const CLN = () => lang() === 'fr' ? ' : ' : ': ', finder = (redraw) => h('input', {class:'in vxfind', type:'search', value:st.find, placeholder:t('vxFind'), 'aria-label':t('vxFind'), on:{input:(e) => { st.find = e.target.value; redraw(); }}});
  function folderPart(){
    const pick1 = Struct.canPick();
    if (!pick1) return part('vxDir', t('vxFolder'), h('p', {class:'help', text:t('vxApp')}), h('p', {id:'vxCount', text:t('vxHas', {n:st.files.length})}), h('div', {class:'row'}, B('vxAdd', t('vxAdd'), add, {class:'btn pri'}), B('vxExport', t('vxExport'), exportAll, {disabled:!st.files.length})));
    return part('vxDir', t('vxFolder'), h('p', {class:'help', text:t('vxFolderHelp')}), st.hd ? h('p', {id:'vxCount'}, h('b', {}, h('bdi', {text:dirName(st.hd)})), st.need ? '' : ' · ' + t('vxHas', {n:st.files.length})) : null, st.bad ? h('p', {class:'hint warn', text:st.bad}) : null,
      h('div', {class:'row'}, st.hd && st.need ? B('vxAllow', t('vxAllow'), async () => { if (await grant(st.hd)){ st.need = ''; await list(); draw(); } }, {class:'btn pri'}) : null, B('vxPick', t('vxPick'), pick, {class:'btn' + (st.hd ? '' : ' pri'), disabled:!!st.job})));
  }
  const choice = (v, text) => h('label', {class:'vxopt'}, h('input', {type:'radio', name:'vxsrc', value:v, checked:st.src === v, disabled:!!st.job, on:{change:() => { st.src = v; save(); draw(); }}}), h('span', {text}));
  function voicePart(){
    const E = X.ENGINES[st.lang], nm = (k) => (UI_LANGS.find(x => x[0] === k) || [k, k])[1], ok = ready(), dir = st.src === 'dir', here = X.ENGINES[lang()] ? '' : nm(lang());
    return part('vxVoice', t('vxVoice'),
      h('div', {class:'f'}, h('label', {for:'vxLang', text:t('vxLang')}), h('select', {class:'sel', id:'vxLang', disabled:!!st.job, on:{change:async (e) => { st.lang = e.target.value; st.takes = []; save(); await engine(); draw(); }}}, st.lang ? null : h('option', {value:'', text:'—', selected:true, disabled:true}), Object.keys(X.ENGINES).map(k => h('option', {value:k, selected:k === st.lang, text:nm(k)}))), here ? h('p', {class:'help', id:'vxLangNo', text:t('vxLangNo', {lang:here})}) : null),
      h('div', {class:'f', role:'radiogroup', 'aria-label':t('vxVoice')}, choice('dir', t('vxSrcDir')), choice('free', t('vxSrcFree'))),
      dir ? h('label', {class:'vxopt', id:'vxRightL'}, h('input', {type:'checkbox', id:'vxRight', checked:st.right, disabled:!!st.job, on:{change:(e) => { st.right = e.target.checked; save(); draw(); }}}), h('span', {}, t('vxRight'), h('small', {text:t('vxRightHelp')}))) : null,
      h('div', {class:'row'}, B('vxLearn', t(ok ? 'vxRelearn' : 'vxLearn'), learn, {class:'btn' + (ok ? '' : ' pri'), disabled:!!st.job || !E || (dir && (!st.right || !st.files.length))}), st.has ? B('vxDrop', t('vxRemove', {mb:MB(E.size)}), forget, {class:'btn small', disabled:!!st.job}) : null), jobRow('learn'),
      ok && !st.job ? h('p', {class:'hint' + (dir && st.voice.secs < X.GOOD ? ' warn' : ''), id:'vxReady', text:!dir ? t('vxReadyFree') : t(st.voice.secs < X.GOOD ? 'vxShort' : 'vxReady', {n:st.voice.n, s:I18N.dec(st.voice.secs.toFixed(1))})}) : null);
  }
  function stress(){ const i = box.querySelector('#vxSaid'), v = i.value; let a = i.selectionStart, b = i.selectionEnd; while (a > 0 && /[\p{L}\d'’-]/u.test(v[a - 1])) a--; while (b < v.length && /[\p{L}\d'’-]/u.test(v[b])) b++; if (a === b) return; const w = v.slice(a, b), up = w === w.toLocaleUpperCase(lang()); typed(v.slice(0, a) + (up ? w.toLocaleLowerCase(lang()) : w.toLocaleUpperCase(lang())) + v.slice(b), a, b); }
  function gap(){ const i = box.querySelector('#vxSaid'), v = i.value, p = i.selectionEnd, a = v.slice(0, p).replace(/\s+$/, '') + ' / '; typed(a + v.slice(p).replace(/^\s+/, ''), a.length); }
  function typed(v, a, b){ const i = box.querySelector('#vxSaid'); i.value = v; i.focus(); i.setSelectionRange(a, b === undefined ? a : b); i.dispatchEvent(new Event('input')); }
  const SET = [['pause', 50, 800, 10, 'vxSPause', (v) => v + ' ms'], ['pitch', -20, 20, 1, 'vxSPitch', (v) => (v > 0 ? '+' : '') + v + ' %'], ['speed', -30, 30, 1, 'vxSSpeed', (v) => (v > 0 ? '+' : '') + v + ' %'], ['gain', -9, 9, 1, 'vxSGain', (v) => (v > 0 ? '+' : '') + v + ' dB']];
  const OFF = [['from', 'vxFrom'], ['to', 'vxTo']], signed = (v) => (v > 0 ? '+' : '') + v, ms = (v) => signed(v) + ' ms';
  const again = () => { clearTimeout(redo); redo = setTimeout(() => { if (st.takes[st.on]) hear(st.on); }, 60); };
  const slide = (o, k, a, b, s, l, f) => { const out = h('output', {text:f(o[k])}); return h('label', {class:'vxsl'}, h('span', {text:t(l)}), h('input', {type:'range', min:a, max:b, step:s, value:o[k], 'data-k':k, 'aria-label':t(l), on:{input:(e) => { o[k] = +e.target.value; out.textContent = f(o[k]); }, change:again}}), out); };
  /* an end of the part kept: 200 ms each way; at the end of the range, it grows by as much as is asked, and comes back to 200 with the value */
  const NEAR = 200, FAR = 2000;
  function edge([k, l]){
    const o = st.off, out = h('output'), inp = h('input', {type:'range', step:1, 'data-k':k, 'aria-label':t(l), on:{input:(e) => { o[k] = +e.target.value; out.textContent = ms(o[k]); }, change:() => { show(); again(); }}});
    const show = () => { const v = o[k]; inp.min = Math.max(-FAR, v <= -NEAR ? v - 50 : -NEAR); inp.max = Math.min(FAR, v >= NEAR ? v + 50 : NEAR); inp.value = v; out.textContent = ms(v); }; inp.addEventListener('vxshow', show); show();
    const by = (d) => h('button', {class:'btn small', type:'button', 'data-step':k + (d < 0 ? '-' : '+'), 'aria-label':t(l) + ' ' + (d < 0 ? '−' : '+'), text:d < 0 ? '−' : '+', on:{click:() => { o[k] = Math.max(-FAR, Math.min(FAR, o[k] + d * st.step[k])); show(); again(); }}});
    return h('div', {class:'vxsl fine'}, h('span', {text:t(l)}), by(-1), inp, by(1), out, h('label', {class:'vxpas'}, h('span', {text:t('vxStep')}), h('select', {class:'sel', 'data-pas':k, 'aria-label':t('vxStep') + CLN() + t(l), on:{change:(e) => { st.step[k] = +e.target.value; save(); }}}, STEPS.map(v => h('option', {value:v, selected:v === st.step[k], text:v + ' ms'})))));
  }
  /* 8 characters: the ninth is refused and said, never cut without a word */
  function nameBox(on, then){
    const say = h('p', {class:'help', id:'vxNameSay', role:'status', text:t('mvNameMax', {n:X.NAME})}), tell = (no) => { say.textContent = t(no ? 'vxName8' : 'mvNameMax', {n:X.NAME}); say.className = no ? 'help err' : 'help'; inp.classList.toggle('bad', no); };
    const inp = h('input', {class:'in mono vxname', id:'vxName', value:st.name, disabled:!on, autocomplete:'off', autocapitalize:'off', spellcheck:'false', 'aria-describedby':'vxNameSay', on:{input:(e) => { const v = e.target.value, p = e.target.selectionEnd; if (v.length > X.NAME){ const was = e.target.dataset.was || ''; e.target.value = was; const q = Math.max(0, Math.min(was.length, p - (v.length - was.length))); e.target.setSelectionRange(q, q); tell(true); return; } tell(false); e.target.dataset.was = v; st.name = v.trim(); then(); }, keydown:(e) => { if (e.key === 'Enter') make(); }}});
    inp.dataset.was = inp.value; return h('div', {class:'f'}, h('label', {for:'vxName', text:t('sndName')}), inp, say);
  }
  function makePart(){
    const on = ready() && !st.need, L = on ? st.like : null, auto = h('button', {class:'btn small', type:'button', id:'vxAuto', hidden:!st.own, text:t('vxAuto'), on:{click:() => { st.own = false; if (st.like) st.like.own = false; spoken.value = reading(); auto.hidden = true; look(); }}});
    const spoken = h('input', {class:'in', id:'vxSaid', value:reading(), maxlength:160, disabled:!on, autocomplete:'off', on:{input:(e) => { st.own = true; st.said = e.target.value; auto.hidden = false; if (!b) check(); }, keydown:(e) => { if (e.key === 'Enter') make(); }}}), no = h('p', {class:'hint warn', id:'vxLikeNo', role:'status', hidden:true});
    const go = B('vxMake', t(st.takes.length ? 'vxMore' : 'vxMake', {n:TAKES}), make, {class:'btn pri'}), check = () => { const s = L ? lack() : ''; no.textContent = s; no.hidden = !s; go.disabled = !on || !!st.job || !X.words(reading()).length || !fit(); };
    const b = L ? band(spoken, check) : null, look = () => b ? b.show() : check(), name = nameBox(on, () => { if (!st.own && !st.like){ spoken.value = reading(); look(); } });
    const file = L && st.files.find(f => f.name === L.name), as = L ? h('div', {class:'f', id:'vxAs'}, h('b', {text:t('vxLikeT')}), h('div', {class:'row'}, h('button', {class:'btn small', type:'button', id:'vxAsPlay', 'aria-label':t('sndListen') + CLN() + L.name, svg:ICO('PLAY'), disabled:!file, on:{click:() => play(file)}}), h('bdi', {class:'mono', text:L.name}), h('bdi', {id:'vxAsSays', text:lang() === 'fr' ? '« ' + heard(L.name) + ' »' : '“' + heard(L.name) + '”'}),
      h('button', {class:'btn small', type:'button', id:'vxFix', title:t('vxFix'), 'aria-label':t('vxFix'), svg:PEN, disabled:!file || !!st.job, on:{click:async () => { if (await tell(file)) draw(); }}})), no) : null;
    setTimeout(look, 0);
    return part('vxNew', t('vxNew'), name,
      h('div', {class:'f'}, h('div', {class:'lab'}, h('label', {for:'vxSaid', text:t('vxSaid')}), auto), b ? b.wrap : spoken, h('div', {class:'row'}, B('vxGap', t('vxPause'), gap, {class:'btn small', disabled:!on}), B('vxStress', t('vxStress'), stress, {class:'btn small', disabled:!on}), B('vxLike', t('vxLike'), like, {class:'btn small' + (L ? ' on' : ''), 'aria-pressed':String(!!L), disabled:!on || !!st.job || !st.files.length})),
        h('p', {class:'help', text:t('vxTextHelp')}), h('p', {class:'help', text:t(L ? 'vxLikeHelp' : 'vxSaidHelp')})), as, h('div', {class:'row'}, go), jobRow('make'), h('div', {id:'vxTakes'}),
      h('div', {id:'vxAfter', hidden:!st.takes.length}, h('div', {class:'lab'}, h('b', {text:t('vxSet')}), h('button', {class:'btn small', type:'button', id:'vxZero', text:t('vxZero'), on:{click:() => { Object.assign(st.set, X.PLAIN); st.off.from = st.off.to = 0; for (const r of box.querySelectorAll('.vxsl input')){ const k = r.dataset.k; if (k in st.off) r.dispatchEvent(new Event('vxshow')); else { r.value = st.set[k]; r.dispatchEvent(new Event('input')); } } }}})),
        st.kept ? OFF.map(edge) : null, SET.map(([k, a, b, s, l, f]) => slide(st.set, k, a, b, s, l, f)), h('div', {class:'row', id:'vxKeepRow'})));
  }
  function cards(){
    const e = box && box.querySelector('#vxTakes'); if (!e) return; const live = st.job && st.job.k === 'make';
    e.replaceChildren(...st.takes.map((_, i) => h('button', {class:'vxtake' + (i === st.on ? ' on' : ''), type:'button', 'data-take':i, 'aria-pressed':String(i === st.on), on:{click:() => hear(i)}}, h('span', {class:'vxpl', svg:ICO('PLAY')}), h('span', {text:t('vxTake', {n:i + 1})}))));
    const a = box.querySelector('#vxAfter'), k = box.querySelector('#vxKeepRow'); if (a){ a.hidden = !st.takes.length; k.replaceChildren(B('vxKeep', t('vxKeep', {n:st.on + 1}), keep, {class:'btn pri', disabled:!!live || !st.hd})); }
  }
  function listPart(){ const ul = h('ul', {class:'vxl', id:'vxList'}), fill = () => rows(ul, st.files, (f) => st.made.includes(f.name) ? h('button', {class:'btn small', type:'button', text:t('vxDel'), on:{click:() => del(f)}}) : null); fill(); return part('vxAll', t('vxList'), finder(fill), ul); }
  const note = () => st.note ? h('p', {class:'hint warn', id:'vxNote', role:'alert', text:st.note}) : '';
  function draw(){
    if (!box) return; const foc = document.activeElement && box.contains(document.activeElement) ? document.activeElement.id : '';
    if (Demo.on) box.replaceChildren(h('p', {class:'hint', id:'vxDemo', text:t('vxDemo')}));
    else if (!can()) box.replaceChildren(h('p', {class:'hint', id:'vxNo'}, t('vxWhere') + ' ', h('a', {href:'https://edgetx-switcher.github.io/', target:'_blank', rel:'noopener', text:'edgetx-switcher.github.io'})));
    else if (!st.ready || st.ready === 'run') box.replaceChildren(h('p', {class:'help', text:'…'}));
    else { box.replaceChildren(h('p', {class:'help', text:t('vxIntro')}), ...(ready() && !st.need ? [note(), makePart(), listPart(), folderPart(), voicePart()] : [folderPart(), voicePart(), note(), makePart()]), h('p', {class:'help', text:t('vxCredit')})); cards(); paint(); }
    if (foc){ const e = document.getElementById(foc); if (e && !e.disabled) e.focus({preventScroll:true}); }
  }
  function view(){
    if (!box) box = h('div', {class:'vx', id:'vx'});
    if (can() && !Demo.on && !st.ready){ st.ready = 'run'; restore().catch(() => {}).then(() => { st.ready = 'yes'; draw(); }); } draw(); return box;
  }
  /* ---------- an announcement of the folder for a button: shown only once the folder is chosen ---------- */
  async function known(){ if (Demo.on) return false; if (st.ready === 'yes') return !!st.hd; const s = await Store.kvGet('vox').catch(() => null); return !!(s && s.hd); }
  async function choose(set, now){
    if (!Struct.ok()){ toast(t('sndPickNoStruct')); return; } if (st.ready !== 'yes'){ await restore().catch(() => {}); st.ready = 'yes'; } if (!st.hd) return; if (st.need && !(await grant(st.hd))) return; st.need = ''; await list(); st.find = '';
    const f = await from(t('vxUse').replace(/…$/, ''));
    if (f) await pickSound(set, now, null, await f.hd.getFile());
  }
  function button(set, now){ const b = h('button', {class:'btn small vxuse', type:'button', hidden:true, disabled:!Struct.ok(), title:t('vxUseTip'), text:t('vxUse'), on:{click:() => choose(set, now())}}); known().then(k => { b.hidden = !k; }); return b; }
  return {view, button, state:st, draw, taken};
}
