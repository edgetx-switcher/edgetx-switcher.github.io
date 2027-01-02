{
const U = SWP;
const PROJECT_SITE = 'https://edgetx-switcher.github.io/';
const PROJECT_REPO = 'https://github.com/edgetx-switcher/edgetx-switcher.github.io';
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function h(tag, a, ...kids){
  const e = document.createElement(tag);
  if (a) for (const k in a){
    const v = a[k]; if (v === undefined || v === null || v === false) continue;
    if (k === 'on') for (const ev in v) e.addEventListener(ev, v[ev]);
    else if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k === 'svg') e.insertAdjacentHTML('beforeend', v);
    else if (k === 'style') e.style.cssText = v;
    else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(9)) if (k !== null && k !== undefined && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
/* ---------- language ---------- */
let L = 'fr';
try { let p = localStorage.getItem('etxm.lang'); try { p = JSON.parse(p); } catch (e) {} L = I18N.set(I18N.own(p) ? p : I18N.device()); } catch (e) { L = I18N.set('en'); }
const t = (k, v) => { let s = UI_TEXT[L] && typeof UI_TEXT[L][k] === 'string' ? UI_TEXT[L][k] : typeof UI_TEXT.en[k] === 'string' ? UI_TEXT.en[k] : k; if (v) for (const x in v) s = s.split('{' + x + '}').join(String(v[x])); return s; };
U.setLang(L);
const icon = (n, v) => ICONS.svg(n, v);
const SVG = {
  eye:'<svg class="ic" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></g></svg>',
  help:'<svg class="ic" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.200"/><path d="M9.300 9.300a2.700 2.700 0 1 1 3.900 2.700c-.900.400-1.200.900-1.200 1.800M12 17h.010"/></g></svg>',
  book:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 6c-2-1.500-4.500-2-8-2v14c3.500 0 6 .500 8 2 2-1.500 4.500-2 8-2V4c-3.500 0-6 .500-8 2zM12 6v14"/></svg>',
  play:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M7 4l12 8-12 8z"/></svg>',
  bip:'<svg class="ic" viewBox="0 0 24 24"><path fill="currentColor" d="M3 9h4l5.5-4.5v15L7 15H3z"/><path class="wv" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.5a7.8 7.8 0 0 1 0 11"/><path class="no" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/></svg>',
  keys:'<svg class="ic" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="8" r="2.2"/><circle cx="12" cy="8" r="2.2"/><circle cx="19" cy="8" r="2.2"/><circle cx="5" cy="16" r="2.2"/><circle cx="12" cy="16" r="2.2"/><circle cx="19" cy="16" r="2.2"/></g></svg>',
  model:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  log:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/></svg>',
  edit:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/></svg>',
  open:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 6h6l2 2h10v11H3z"/></svg>',
  xport:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>',
  mport:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v12M7 11l5 5 5-5M4 20h16"/></svg>',
  save:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h11l3 3v15H5zM8 3v6h7V3M8 21v-7h8v7"/></svg>',
  full:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
  unfull:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>',
  exit:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/></svg>',
  close:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
  card:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 7l5-4h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM10 7v3M13 7v3M16 7v3"/></svg>',
  radio:'<svg class="ic" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8.500h14a2 2 0 0 1 2 1.900l.500 7.800a2 2 0 0 1-3.600 1.300l-1-1.500H7.100l-1 1.500a2 2 0 0 1-3.600-1.300L3 10.400A2 2 0 0 1 5 8.500zM17 8.500L19.500 3M10.500 12.500h3"/><path stroke-width="2.600" d="M7 13h.010M17 13h.010"/></g></svg>',
  hist:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2"/></svg>',
  back:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M20 12H4.500M11 5l-7 7 7 7"/></svg>',
  undo:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
  redo:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/></svg>',
  plus:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>',
  file:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h7"/></svg>',
  gear:ICONS.svg('PARAM','OFF'),
  wrench:'<svg class="ic" viewBox="0 0 24 24"><path fill="currentColor" d="M22 18.6l-8.7-8.7A6.2 6.2 0 0 0 5.6 2.1l3.6 3.6-.9 2.6-2.6.9L2.1 5.6a6.2 6.2 0 0 0 7.8 7.7l8.7 8.7a1 1 0 0 0 1.4 0l2-2a1 1 0 0 0 0-1.4z"/></svg>',
  /* close the file: a sheet with its folded corner, and the cross in a red disc on it */
  fclose:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M10 21H4.5V2.5H12l5 5V9M12 2.5v5h5"/><circle cx="17" cy="17" r="6.4" fill="var(--err)"/><path fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" d="M14.7 14.7l4.6 4.6M19.3 14.7l-4.6 4.6"/></svg>', ok:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 12l5 5 9-10"/></svg>',
  warn:ICONS.svg('WARNING','ON'), x:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>',
  topbar:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M3 4h18v16H3z"/><path fill="currentColor" d="M3 4h18v5H3z"/></svg>',
  table:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M3 5h18v14H3zM3 12h18M9 5v14M15 5v14"/></svg>',
  footer:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M3 4h18v16H3z"/><path fill="currentColor" d="M5 14h4v4H5zM10 14h4v4h-4zM15 14h4v4h-4z"/></svg>',
  trash:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/></svg>',
  copy:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M8 8h12v12H8zM4 16V4h12"/></svg>',
  up:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/></svg>',
  down:'<svg class="ic" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/></svg>'
};

/* ---------- text measure (canvas) ---------- */
const mctx = document.createElement('canvas').getContext('2d');
const mcache = new Map();
function measure(txt, px, bold){
  const k = px + '|' + bold + '|' + txt; let w = mcache.get(k);
  if (w === undefined){ mctx.font = U.FONT(px, bold); w = mctx.measureText(txt).width; if (mcache.size > 5000) mcache.clear(); mcache.set(k, w); }
  return w;
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { mcache.clear(); refresh(); });

/* ---------- the demo is a closed box: while it is on, nothing is written on this device (settings, history, last file, work not
   saved) nor in the user's folder, which is put aside. What it would write stays in these two maps, emptied when it is left ---------- */
const Demo = {on:false, keep:null, ls:new Map(), kv:new Map(), mem:[]};
/* ---------- storage: history (IndexedDB) + prefs/draft (localStorage) ---------- */
const DAY = 864e5, KEEP_N = 100, KEEP_MS = 365 * DAY;
const Store = {
  db:null, ok:false, mem:[], seq:1,
  async init(){
    try {
      this.db = await new Promise((res, rej) => {
        const r = indexedDB.open('edgetx-switcher-config', 1);
        r.onupgradeneeded = () => { const db = r.result;
          if (!db.objectStoreNames.contains('versions')){ const s = db.createObjectStore('versions', {keyPath:'id', autoIncrement:true}); s.createIndex('file', 'file'); }
          if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv'); };
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error('blocked'));
        setTimeout(() => rej(new Error('timeout')), 4000);
      });
      this.ok = true;
      await this.migrate();
    } catch (e) { this.ok = false; }
  },
  /* history and settings saved under the former internal name of the tool: copied once, the old base is kept */
  async migrate(){
    try {
      if (await this.kvReq('readonly', s => s.get('migrated'))) return;
      const old = await new Promise((res) => {
        let created = false;
        const r = indexedDB.open('edgetx-menu-editor');
        r.onupgradeneeded = () => { created = true; try { r.transaction.abort(); } catch (e) {} };
        r.onsuccess = () => res(created ? null : r.result); r.onerror = () => res(null); r.onblocked = () => res(null);
        setTimeout(() => res(null), 3000);
      });
      if (old){
        const read = (name) => new Promise((res) => { try { if (!old.objectStoreNames.contains(name)){ res([]); return; } const tx = old.transaction(name, 'readonly'), st = tx.objectStore(name), out = [];
          const c = st.openCursor(); c.onsuccess = () => { const x = c.result; if (x){ out.push([x.key, x.value]); x.continue(); } else res(out); }; c.onerror = () => res(out); } catch (e) { res([]); } });
        const vs = await read('versions'), kv = await read('kv');
        for (const [, v] of vs) await this.req('readwrite', s => s.put(v));
        for (const [k, v] of kv) await this.kvReq('readwrite', s => s.put(v, k));
        old.close();
      }
      await this.kvReq('readwrite', s => s.put(1, 'migrated'));
    } catch (e) {}
  },
  req(mode, fn){ return new Promise((res, rej) => { try { const tx = this.db.transaction('versions', mode); const r = fn(tx.objectStore('versions')); tx.oncomplete = () => res(r && r.result); tx.onerror = () => rej(tx.error); } catch (e) { rej(e); } }); },
  async all(){ if (Demo.on) return Demo.mem.slice(); if (!this.ok) return this.mem.slice(); return await this.req('readonly', s => s.getAll()) || []; },
  async list(file){ const k = file.toLowerCase(); return (await this.all()).filter(v => v.file === k).sort((a, b) => b.ts - a.ts); },
  async add(rec){ rec.file = rec.file.toLowerCase(); if (Demo.on){ rec.id = 'demo' + Demo.mem.length; Demo.mem.push(rec); return rec.id; } if (!this.ok){ rec.id = this.seq++; this.mem.push(rec); return rec.id; } return await this.req('readwrite', s => s.add(rec)); },
  async del(id){ if (Demo.on) return; if (!this.ok){ this.mem = this.mem.filter(v => v.id !== id); return; } await this.req('readwrite', s => s.delete(id)); },
  kvMem:{},
  kvReq(mode, fn){ return new Promise((res, rej) => { try { const tx = this.db.transaction('kv', mode); const r = fn(tx.objectStore('kv')); tx.oncomplete = () => res(r && r.result); tx.onerror = () => rej(tx.error); } catch (e) { rej(e); } }); },
  async kvGet(k){ if (Demo.on && Demo.kv.has(k)) return Demo.kv.get(k); if (!this.ok) return this.kvMem[k]; try { const v = await this.kvReq('readonly', s => s.get(k)); return v === undefined ? this.kvMem[k] : v; } catch (e) { return this.kvMem[k]; } },
  async kvSet(k, v){ if (Demo.on){ Demo.kv.set(k, v); return; } this.kvMem[k] = v; if (!this.ok) return; try { if (v === undefined || v === null) await this.kvReq('readwrite', s => s.delete(k)); else await this.kvReq('readwrite', s => s.put(v, k)); } catch (e) {} }
};
/* retention: at most 100 versions per file, but never delete a version younger than one year */
async function purge(file){
  const list = (await Store.list(file)).sort((a, b) => a.ts - b.ts);
  let n = list.length; const cutoff = Date.now() - KEEP_MS;
  for (const v of list){ if (n <= KEEP_N || v.ts >= cutoff) break; await Store.del(v.id); n--; }
}
async function purgeAll(){ try { const files = [...new Set((await Store.all()).map(v => v.file))]; for (const f of files) await purge(f); } catch (e) {} }
async function addVersion(kind, text){
  try {
    const list = await Store.list(S.file);
    if (list.length && list[0].text === text && kind !== 'restored') return false;
    await Store.add({file:S.file, name:S.file, ts:Date.now(), kind, text, bytes:U.utf8len(text)});
    await purge(S.file); return true;
  } catch (e) { return false; }
}
const ls = {get(k, d){ try { const v = Demo.on && Demo.ls.has(k) ? Demo.ls.get(k) : localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v){ if (Demo.on && k !== 'etxm.lang'){ Demo.ls.set(k, JSON.stringify(v)); return; } try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, del(k){ if (Demo.on){ Demo.ls.set(k, null); return; } try { localStorage.removeItem(k); } catch (e) {} }};

/* ---------- tool settings (kept on this device; exportable) ---------- */
const P = Object.assign({shape:'auto', sounds:true, volume:0.8, bgMode:'radio', bgPath:'', structName:'', radio:ls.get('etxm.radio', 'TX15')}, ls.get('etxm.prefs', {}));
const hadPrefs = ls.get('etxm.prefs', null) !== null;
/* the background follows the radio since 0.19.0; before, « none » was also what nobody had chosen */
if (!P.bgV){ if (P.bgMode === 'none') P.bgMode = 'radio'; P.bgV = 1; }
/* 0.9.2: the shape is chosen freely (no more "like the radio"); the space in the middle is a separate option, on by default */
if (!['round', 'square', 'rect', 'vrect', 'arrow', 'fork'].includes(P.shape)) P.shape = 'round';
if (P.gapMid === undefined) P.gapMid = true;
delete P.shapeAuto;
const savePrefs = () => { P.ts = Date.now(); ls.set('etxm.prefs', P); };

/* ---------- the user's SD card structure (copy used by EdgeTX Companion, or the card itself) ---------- */
const Struct = {
  kind:null, name:'', label:'', src:'', rec:null, root:null, dirs:new Map(), pending:null, legacy:false,
  ok(){ return !!(this.kind && this.root); },
  canPick(){ return !!(window.showDirectoryPicker && window.self === window.top); },
  async useHandle(h, save){ this.kind = 'handle'; this.root = h; this.name = h.name; this.dirs = new Map(); this.pending = null; this.legacy = false; P.structName = h.name; savePrefs(); if (save) await Store.kvSet('dir', APPFS.pack(h)); await this.known(h); },
  /* what is remembered of this folder: its number, where it is; its name is its own */
  say(){ return this.label || this.name; },
  async known(h){ this.label = dirName(h); this.src = ''; this.rec = null; for (const d of await destList()){ try { if (d.hd && await d.hd.isSameEntry(h)){ this.rec = d; this.src = d.src || ''; break; } } catch (e) {} } },
  /* what the editor keeps apart for each project (what it made in the models, the last writing) */
  key(){ return (this.rec && this.rec.key) || 'struct:' + this.name; },
  /* the project of last time. The radio itself was one in the versions before: not any more (it is what a project is made from) */
  async restore(){ try { const h = await APPFS.unpack(await Store.kvGet('dir')); if (!h || h.kind !== 'directory') return; await this.known(h); if (this.src === 'radio' || (this.rec && this.rec.root) || rootOf(h)){ this.name = this.label = this.src = ''; this.rec = null; this.legacy = true; return; }
    this.pending = h; this.name = h.name; const perm = h.queryPermission ? await h.queryPermission({mode:'readwrite'}) : 'denied'; if (perm === 'granted') await this.useHandle(h, false); } catch (e) {} },
  async reconnect(){ const h = this.pending; if (!h) return false; this.asked = true; try { const perm = await h.requestPermission({mode:'readwrite'}); if (perm === 'granted'){ await this.useHandle(h, false); return true; } } catch (e) {} return false; },
  async entries(dirHandle){
    let m = this.dirs.get(dirHandle); if (m) return m;
    m = new Map(); try { for await (const [n, hd] of dirHandle.entries()) m.set(n.toLowerCase(), hd); } catch (e) { return m; }
    this.dirs.set(dirHandle, m); return m;
  },
  async handleOf(path){            /* FAT is case-insensitive: so is this lookup */
    if (this.kind !== 'handle') return null;
    let d = this.root; const parts = path.split('/').filter(Boolean);
    for (let i = 0; i < parts.length; i++){ const m = await this.entries(d); const hd = m.get(parts[i].toLowerCase()); if (!hd) return null; if (i === parts.length - 1) return hd; if (hd.kind !== 'directory') return null; d = hd; }
    return d;
  },
  async file(path){
    if (!this.ok()) return null;
    const hd = await this.handleOf(path); if (!hd || hd.kind !== 'file') return null;
    try { return await hd.getFile(); } catch (e) { return null; }
  },
  async list(dir, re){
    const out = [];
    if (this.kind !== 'handle') return out;
    const walk = async (hd, base, depth) => { const m = await this.entries(hd); for (const [n, h2] of m){ const pth = base + '/' + h2.name; if (h2.kind === 'directory' && depth < 3) await walk(h2, pth, depth + 1); else if (h2.kind === 'file' && re.test(n)) out.push({path:pth.toLowerCase(), name:pth.slice(1), hd:h2}); } };
    const d = await this.handleOf(dir); if (d && d.kind === 'directory') await walk(d, '/' + dir.split('/').filter(Boolean).join('/'), 0);
    return out;
  }
};

/* the remembered SD card folder (Android asks again at each opening of the tool): asked only at the first real need,
   from a touch or a click, and only once per opening; the button of the tool settings can always ask again */
async function needSD(){
  if (Struct.ok()) return true;
  if (!Struct.pending || Struct.asked) return false;
  if (await Struct.reconnect()){ Snd.cache.clear(); applyBg(); await checkInterrupted(); return true; }
  return false;
}
/* ---------- announcements: the engine's queue (last press of a group wins, after the set delay) ---------- */
function decodeWav(ab, ctx){
  const v = new DataView(ab); if (v.byteLength < 44 || v.getUint32(0) !== 0x52494646 || v.getUint32(8) !== 0x57415645) return null;
  let p = 12, fmt = null, data = null;
  while (p + 8 <= v.byteLength){ const id = v.getUint32(p), sz = v.getUint32(p + 4, true); if (id === 0x666d7420) fmt = p + 8; else if (id === 0x64617461){ data = [p + 8, Math.min(sz, v.byteLength - p - 8)]; break; } p += 8 + sz + (sz & 1); }
  if (!fmt || !data) return null;
  let tag = v.getUint16(fmt, true); const ch = v.getUint16(fmt + 2, true), rate = v.getUint32(fmt + 4, true), bits = v.getUint16(fmt + 14, true);
  if (tag === 0xFFFE) tag = v.getUint16(fmt + 24, true);
  const bps = Math.max(1, bits >> 3), frames = Math.floor(data[1] / (bps * ch)); if (!frames || !ch) return null;
  const alaw = x => { x ^= 0x55; let t = (x & 15) << 4; const seg = (x & 0x70) >> 4; t = seg === 0 ? t + 8 : seg === 1 ? t + 0x108 : (t + 0x108) << (seg - 1); return ((x & 0x80) ? t : -t) / 32768; };
  const ulaw = x => { x = ~x & 0xFF; let t = ((x & 15) << 3) + 0x84; t <<= (x & 0x70) >> 4; return ((x & 0x80) ? 0x84 - t : t - 0x84) / 32768; };
  const rd = (o) => {
    if (tag === 6) return alaw(v.getUint8(o)); if (tag === 7) return ulaw(v.getUint8(o));
    if (tag === 3) return bits === 64 ? v.getFloat64(o, true) : v.getFloat32(o, true);
    if (bits === 8) return (v.getUint8(o) - 128) / 128; if (bits === 16) return v.getInt16(o, true) / 32768;
    if (bits === 24){ let x = v.getUint8(o) | (v.getUint8(o + 1) << 8) | (v.getInt8(o + 2) << 16); return x / 8388608; }
    if (bits === 32) return v.getInt32(o, true) / 2147483648; return 0;
  };
  if (![1, 3, 6, 7].includes(tag)) return null;
  let buf; try { buf = ctx.createBuffer(ch, frames, rate); } catch (e) { return null; }
  for (let c2 = 0; c2 < ch; c2++){ const out = buf.getChannelData(c2); for (let i = 0; i < frames; i++) out[i] = rd(data[0] + (i * ch + c2) * bps); }
  return buf;
}
const Snd = {
  ctx:null, queue:[], busy:false, cache:new Map(), told:new Set(), cur:null,
  ready(){ const AC = window.AudioContext || window.webkitAudioContext; if (!this.ctx && AC) try { this.ctx = new AC(); } catch (e) {} if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return !!this.ctx; },
  async buffer(path){
    if (this.cache.has(path)) return this.cache.get(path);
    const f = await Struct.file(path); let b = null;
    if (f){ const ab = await f.arrayBuffer(); b = decodeWav(ab, this.ctx); if (!b) try { b = await this.ctx.decodeAudioData(ab.slice(0)); } catch (e) { b = null; } }
    this.cache.set(path, b); return b;
  },
  play(item){ if (!item.own && USB.silent()){ if (item.plan) BIP.light(item.plan); return; } if (!P.sounds || !this.ready()) return; this.queue.push(item); this.pump(); },
  stop(){ this.queue = []; for (const o of this.osc.splice(0)) try { o.stop(); } catch (e) {} try { if (this.cur) this.cur.stop(); } catch (e) {} },
  /* the beeps of the radio (BEEPS.plan): sine waves, as the firmware */
  osc:[],
  tone(pl){
    if (!P.sounds || USB.silent() || !this.ready() || this.ctx.state !== 'running') return; const t0 = this.ctx.currentTime + .005;
    for (const b of pl.list) try { const o = this.ctx.createOscillator(), g = this.ctx.createGain(), a = t0 + b.at / 1000, z = a + b.len / 1000;
      o.frequency.setValueAtTime(b.f, a); if (b.f2 !== b.f) o.frequency.linearRampToValueAtTime(b.f2, z);
      g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(P.volume * .3, a + .002); g.gain.setValueAtTime(P.volume * .3, z - .003); g.gain.linearRampToValueAtTime(0, z);
      o.connect(g); g.connect(this.ctx.destination); this.osc.push(o); o.onended = () => { const i = this.osc.indexOf(o); if (i >= 0) this.osc.splice(i, 1); }; o.start(a); o.stop(z + .01); } catch (e) {}
  },
  async pump(){
    if (this.busy) return; const it = this.queue.shift(); if (!it) return; this.busy = true;
    const done = () => { this.busy = false; this.cur = null; this.pump(); };
    if (it.plan){ this.tone(it.plan); BIP.light(it.plan); setTimeout(done, it.plan.ms); return; }
    try {
      if (!it.data && !Struct.ok()){ if (!this.told.has('nostruct')){ this.told.add('nostruct'); toast(t('sndNoStruct')); } return done(); }
      const b = it.data ? decodeWav(it.data.buffer.slice(it.data.byteOffset, it.data.byteOffset + it.data.byteLength), this.ctx) : await this.buffer(it.path);
      if (!b){
        if (it.num !== undefined && 'speechSynthesis' in window){ const u = new SpeechSynthesisUtterance(String(it.num)); u.lang = it.lang || 'fr'; u.volume = P.volume; u.onend = done; u.onerror = done; if (!this.told.has(it.path)){ this.told.add(it.path); toast(t('sndNumSynth', {path:it.path})); } speechSynthesis.speak(u); return; }
        if (!this.told.has(it.path)){ this.told.add(it.path); toast(t('sndMissing', {path:it.path})); }
        return done();
      }
      const src = this.ctx.createBufferSource(), g = this.ctx.createGain(); g.gain.value = P.volume; src.buffer = b; src.connect(g); g.connect(this.ctx.destination);
      src.onended = done; this.cur = src; src.start();
    } catch (e) { done(); }
  }
};
const pend = new Map(); let pendT = 0;
/* data: the sound itself, for one carried by the editor */
function say(key, path, num, delay, data){
  if (!path && num === undefined) return;
  pend.set(key, {path, num, data, at:Date.now() + delay * 1000});
  if (!pendT) pendT = setInterval(() => {
    const now = Date.now();
    for (const [k, e] of pend) if (now >= e.at){ pend.delete(k); if (!S.muted && !BIP.silent()) Snd.play(e.path ? {path:e.path, data:e.data} : {path:numPath(e.num), num:e.num, lang:voiceLang()}); }
    if (!pend.size){ clearInterval(pendT); pendT = 0; }
  }, 30);
}
const delayOf = (k, d) => { const v = U.gval(S.cfg, k); return U.isNum(v) ? +v : d; };
const voiceDir = () => { const m = /^\/SOUNDS\/([^/]+)\//i.exec(U.soundDir(S.cfg)); return m ? m[1] : (U.LANG_DIR[U.lang(S.cfg)] || 'en'); };
const voiceLang = () => ({jp:'ja', cn:'zh', cz:'cs', se:'sv'}[voiceDir()] || voiceDir());
const numPath = (n) => '/SOUNDS/' + voiceDir() + '/SYSTEM/' + String(n).padStart(4, '0') + '.wav';
const sndPath = (name, cfg) => name ? U.soundDir(cfg || S.cfg) + name + '.wav' : null;
const spOf = (b, cfg) => (b.opts || []).some(o => o.k === 'MUTE' && o.v === undefined) ? null : sndPath(b.ann, cfg);
const spOffOf = (b, cfg) => { const o = (b.opts || []).find(x => x.k === 'SOUND_OFF'); return o && o.v ? sndPath(o.v, cfg) : null; };
/* ---------- announcement files: what the radio reads, conversion, names ---------- */
/* WAV header: format, channels, rate, bits, length; null when the file is not a WAV */
function wavInfo(ab){
  const v = new DataView(ab); if (v.byteLength < 12 || v.getUint32(0) !== 0x52494646 || v.getUint32(8) !== 0x57415645) return null;
  let p = 12, fmt = null, data = 0;
  while (p + 8 <= v.byteLength){ const id = v.getUint32(p), sz = v.getUint32(p + 4, true); if (id === 0x666d7420) fmt = p + 8; else if (id === 0x64617461){ data = Math.min(sz, v.byteLength - p - 8); break; } p += 8 + sz + (sz & 1); }
  if (!fmt || fmt + 16 > v.byteLength) return null;
  let tag = v.getUint16(fmt, true); const ch = v.getUint16(fmt + 2, true), rate = v.getUint32(fmt + 4, true), bits = v.getUint16(fmt + 14, true);
  if (tag === 0xFFFE && fmt + 26 <= v.byteLength) tag = v.getUint16(fmt + 24, true);
  return {tag, ch, rate, bits, secs:rate ? data / (Math.max(1, bits >> 3) * Math.max(1, ch) * rate) : 0};
}
/* what EdgeTX plays: mono, PCM 16 bits at 8, 16 or 32 kHz, or A-law / µ-law at 8 kHz */
const SND_RATES = [8000, 16000, 32000];
const wavOk = w => !!w && w.ch === 1 && ((w.tag === 1 && w.bits === 16 && SND_RATES.includes(w.rate)) || ((w.tag === 6 || w.tag === 7) && w.rate === 8000));
function wavDesc(w){
  if (!w) return t('sndNotWav');
  const f = w.tag === 1 ? 'PCM ' + w.bits + ' bits' : w.tag === 3 ? t('sndFloat') : w.tag === 6 ? 'A-law' : w.tag === 7 ? 'µ-law' : t('sndCodec', {n:w.tag});
  return 'WAV ' + (w.ch === 1 ? 'mono' : w.ch === 2 ? t('sndStereo') : w.ch + ' ' + t('sndCh')) + ', ' + f + ', ' + (w.rate / 1000).toLocaleString(I18N.locale()) + ' kHz' + (w.secs ? ', ' + I18N.dec(w.secs.toFixed(1)) + ' s' : '');
}
function encodeWav(samples, rate){
  const n = samples.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  let peak = 0; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(samples[i]));
  const k = peak > 1 ? 1 / peak : 1;                       /* never clipped */
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-32768, Math.min(32767, Math.round(samples[i] * k * 32767))), true);
  return b;
}
/* any audio the browser can read -> WAV mono 16 bits 32 kHz (the radio's own rate) */
async function toRadioWav(ab){
  const AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!AC || !OAC) throw new Error('Web Audio');
  const ctx = new AC(); let buf;
  try { buf = await ctx.decodeAudioData(ab.slice(0)); } finally { try { ctx.close(); } catch (e) {} }
  const rate = 32000, off = new OAC(1, Math.max(1, Math.ceil(buf.duration * rate)), rate), src = off.createBufferSource();
  src.buffer = buf; src.connect(off.destination); src.start();
  return encodeWav((await off.startRendering()).getChannelData(0), rate);
}
function playBytes(ab){ if (!Snd.ready()) return; const b = decodeWav(ab.slice(0), Snd.ctx); if (!b) return; Snd.stop(); const src = Snd.ctx.createBufferSource(), g = Snd.ctx.createGain(); g.gain.value = P.volume; src.buffer = b; src.connect(g); g.connect(Snd.ctx.destination); src.start(); Snd.cur = src; }
const sndMaxName = () => Math.max(1, 42 - U.soundDir(S.cfg).length - 4);
const sndClean = (n) => String(n || '').replace(/\.[^.]*$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9_\-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, sndMaxName()) || 'son';
/* all the sound files the configuration uses */
function soundsUsed(cfg){
  const c = cfg || S.cfg, out = new Set(), add = (n) => { if (n && n !== '-') out.add(sndPath(n, c)); };
  for (const sec of [...c.pages, c.footer].filter(Boolean)){
    for (const b of Object.values(sec.btn || {})) if (b && b.kind === 'def'){ const p = spOf(b, c); if (p) out.add(p); const q = spOffOf(b, c); if (q) out.add(q); }
    if (sec.kv && sec.kv.SOUND) add(String(sec.kv.SOUND.v).trim());
  }
  if (c.status && c.status.cells) for (const cell of Object.values(c.status.cells)) for (const v of cell.vals || []) add(v.ann);
  if (c.tele){ if (c.tele.kv.FAIL_SOUND) add(String(c.tele.kv.FAIL_SOUND.v).trim()); for (const r of c.tele.rows) add(r.snd); }
  return [...out].filter(Boolean);
}
/* choose a sound for a button: check, convert if needed, name, copy into the announcement folder of the structure */
async function pickSound(setName, current, fromStruct, given){
  if (!Struct.ok()){ toast(t('sndPickNoStruct')); return; }
  let file = fromStruct || given;
  if (!file){ file = await new Promise(res => { const inp = h('input', {type:'file', accept:'audio/*,.wav,.mp3,.m4a,.aac,.ogg,.flac', hidden:true, on:{change:() => res(inp.files[0] || null)}}); document.body.append(inp); inp.click(); setTimeout(() => inp.remove(), 60000); }); }
  if (!file) return;
  let ab = await file.arrayBuffer(); const w = wavInfo(ab), conv = !wavOk(w);
  if (conv){
    try { ab = await toRadioWav(ab); }
    catch (e){ await dialog(t('sndTitle'), h('p', {text:t('sndUnread', {file:file.name})})); return; }
  }
  const dir = U.soundDir(S.cfg), inp = h('input', {class:'in mono', value:fromStruct ? current : sndClean(file.name), maxlength:sndMaxName(), 'aria-label':t('sndName')});
  const pathL = h('div', {class:'help'}), exist = h('p', {class:'hint warn', hidden:true}), canWrite = Struct.kind === 'handle';
  const upd = async () => {
    const v = inp.value.trim(), p = dir + v + '.wav', bad = !v || !U.soundNameOk(v) || /[^A-Za-z0-9_\-.]/.test(v);
    pathL.textContent = t('sndPath', {path:p, n:p.length}) + (bad ? ' ' + t('sndNameBad') : '');
    pathL.classList.toggle('err', bad || p.length > 42);
    const f = !bad && await Struct.file(p); exist.hidden = !f || !!fromStruct; exist.replaceChildren(f ? t('sndExists', {file:v + '.wav'}) : '');
  };
  inp.addEventListener('input', upd); await upd();
  const body = [h('p', {text:t('sndChosen', {file:file.name, fmt:wavDesc(w)})}),
    conv ? h('p', {class:'hint warn', text:t('sndConv')}) : h('p', {class:'hint', text:t('sndFmtOk')}),
    h('div', {class:'row'}, h('button', {class:'btn small', svg:ICONS.svg('PLAY', 'ON'), on:{click:(e) => { e.preventDefault(); playBytes(ab); }}}, ' ' + t('sndListen'))),
    h('div', {class:'f'}, h('label', {text:t('sndName')}), inp, pathL), exist,
    canWrite ? null : h('p', {class:'hint warn', text:t('sndReadOnly')})];
  const r = await dialog(fromStruct ? t('sndConvTitle') : t('sndTitle'), body, [{l:t('cancel'), v:null}, {l:canWrite ? t('sndCopy', {dir}) : t('sndDownload'), v:() => inp.value.trim(), pri:true}]);
  if (!r) return;
  const p = dir + r + '.wav';
  if (!U.soundNameOk(r) || /[^A-Za-z0-9_\-.]/.test(r) || p.length > 42){ toast(t('sndNameBad')); return pickSound(setName, current, fromStruct, given); }
  const bytes = new Uint8Array(ab);
  if (!canWrite){ const a = h('a', {href:URL.createObjectURL(new Blob([bytes], {type:'audio/wav'})), download:r + '.wav'}); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); toast(t('sndDl', {file:r + '.wav', dir})); setName(r); return; }
  const old = await Struct.file(p);
  if (old && !fromStruct && !(await dialog(t('sndTitle'), h('p', {text:t('sndReplaceQ', {path:p})}), [{l:t('cancel'), v:false}, {l:t('sndReplace'), v:true, pri:true}]))) return;
  Busy.open(t('bzWrite', {name:Struct.say()}), 'write'); Busy.total(1); Busy.step(p);
  try { if (!(await grant(Struct.root))) throw new Error(t('exPerm', {name:Struct.say()})); await Fsx.write(Struct.root, p, bytes); }
  catch (e){ await Busy.fail([t('exFailNone', {e:e.message || e})]); return; }
  Struct.dirs = new Map(); Snd.cache.delete(p); Snd.told.delete(p);
  setName(r); await Busy.done([t('sndDone', {path:p})]);
}
/* the state of a sound file, in a few words, under the field */
async function sndStatus(el, name){
  if (!name || !Struct.ok()){ el.textContent = ''; return; }
  const p = sndPath(name), f = await Struct.file(p);
  if (!f){ el.className = 'help warn'; el.textContent = t('sndMissingHere', {dir:Struct.say()}); return; }
  const w = wavInfo(await f.arrayBuffer());
  el.className = 'help ' + (wavOk(w) ? 'ok' : 'warn');
  el.replaceChildren(wavOk(w) ? '✓ ' + wavDesc(w) : '⚠ ' + t('sndBadFmt', {fmt:wavDesc(w)}), wavOk(w) || Struct.kind !== 'handle' ? '' : h('button', {class:'reset', text:t('sndFix'), on:{click:() => pickSound(() => { refresh('all'); }, name, f)}}));
}
async function preview(path){ Snd.stop(); await needSD(); if (!Struct.ok()){ toast(t('sndNoStruct')); return; } Snd.told.delete(path); Snd.play({path, own:true}); }

/* ---------- state ---------- */
const S = {cfg:null, file:'', handle:null, dirty:false, view:'page', page:0, sel:null, radio:P.radio, muted:false, mode:'test', footerShow:false, armed:false,
  sim:null, undo:[], redo:[], lastKey:'', lastT:0, issues:[], bg:null, compare:false, encNote:''};
/* the radio of the preview */
const radioDef = () => U.RADIOS.find(r => r.id === S.radio) || U.RADIOS[0];
const scr = () => radioDef().scr;
const env = () => ({measure, screen:scr(), gvMax:radioDef().gv});
const modelName = () => S.file.replace(/\.txt$/i, '');

/* ---------- section helpers ---------- */
function curSec(){ const c = S.cfg; if (!c) return null; if (S.view === 'footer') return c.footer; return c.pages[S.page] || null; }
const isFooterView = () => S.view === 'footer';
function secByRef(ref){ const c = S.cfg; return ref.kind === 'footer' ? c.footer : c.pages[ref.i]; }
function curRef(){ return S.view === 'footer' ? {kind:'footer'} : {kind:'page', i:S.page}; }
const opt = (b, k) => (b.opts || []).find(o => o.k === k);
function setOpt(b, k, v){ b.opts = b.opts || []; const i = b.opts.findIndex(o => o.k === k); if (v === null || v === undefined || v === false || v === ''){ if (i >= 0) b.opts.splice(i, 1); return; } const o = v === true ? {k} : {k, v}; if (i >= 0) b.opts[i] = o; else b.opts.push(o); }
function kvSet(sec, key, v){ if (v === null || v === undefined || String(v).trim() === ''){ delete sec.kv[key]; return; } if (sec.kv[key]) sec.kv[key].v = String(v); else sec.kv[key] = {v:String(v), pre:[], cm:''}; }
const kvGet = (sec, key) => sec && sec.kv[key] ? String(sec.kv[key].v).trim() : '';

/* role changes keep outputs valid (GV one value in RADIO, two values elsewhere) */
function adaptRoles(sec, isF, before){
  const msgs = [];
  for (let n = 1; n <= 6; n++){
    const b = sec.btn[n]; if (!b || b.kind !== 'def') continue;
    const r0 = before[n], r1 = U.btnRole(sec, n, isF); if (r0 === r1) continue;
    b.outs = b.outs.map(o => { const m = /^GV(\d+)=(-?\d+)(?:\/(-?\d+))?$/.exec(o); if (!m) return o; if (r1 === 'RADIO') return 'GV' + m[1] + '=' + m[2]; return m[3] !== undefined ? o : 'GV' + m[1] + '=' + m[2] + '/0'; });
    if ((r1 === 'RADIO' || r1 === 'EXCLUSIVE') && opt(b, 'TEXT_OFF')){ setOpt(b, 'TEXT_OFF', null); msgs.push(t('textOffRemoved', {n})); }
    if (r1 === 'MOMENTARY' && (opt(b, 'DEFAULT') || opt(b, 'BLINK'))){ setOpt(b, 'DEFAULT', null); setOpt(b, 'BLINK', null); msgs.push(t('optRemoved')); }
  }
  if (msgs.length) toast(msgs.join(' '), true);
}
const roles = (sec, isF) => { const r = {}; for (let n = 1; n <= 6; n++) r[n] = U.btnRole(sec, n, isF); return r; };
/* stretch / shrink a bubble from [s0,e0] to [s,e] */
/* own: every button keeps its own logical switch (a button is being deleted) */
function regroup(sec, s0, e0, s, e, own){
  const before = roles(sec, false);
  const old = sec.groups.find(g => !g.bad && Math.min(...g.sws) === s0 && Math.max(...g.sws) === e0);
  const type = old && old.sws.length > 1 ? old.type : 'RADIO', was = old && old.sws.length > 1 ? old.sws.slice() : [s0];
  const from = own ? [] : sec.groups.filter(g => !g.bad && g.sws.length > 1).map(g => ({g, sws:g.sws.slice(), role:grpRole(sec, g.sws)}));
  sec.groups = sec.groups.filter(g => g !== old);
  for (const g of sec.groups){
    if (g.bad) continue;
    const had = g.sws.length;
    g.sws = g.sws.filter(n => n < s || n > e);
    if (had > 1 && g.sws.length === 1) g.sws = [];
  }
  sec.groups = sec.groups.filter(g => g.bad || g.sws.length);
  if (e > s){
    if (old){ old.sws = range(s, e); old.type = type; sec.groups.push(old); } else sec.groups.push({sws:range(s, e), type, pre:[], cm:''});
    for (const n of range(s, e)){ const b = sec.btn[n]; if (!b || b.kind !== 'def') sec.btn[n] = U.newBtn(n); }
  } else if (old && old.sws.length === 1) sec.groups.push(old);
  sec.groups.sort((a, b) => (a.sws[0] || 0) - (b.sws[0] || 0));
  if (!own){ leaveRole(sec, from.filter(x => x.g !== old || e > s)); joinRole(sec, was, s, e, (from.find(x => x.g === old) || {}).role); } settleGv(sec, s); adaptRoles(sec, false, before);
}
/* the logical switches of these buttons, one each, when they give values to one and the same setting of the model */
function grpLs(sec, sws){
  const l = sws.map(n => sec.btn[n]).filter(b => b && b.kind === 'def' && b.outs.length).map(b => b.outs.length === 1 && /^L\d+$/.test(b.outs[0]) ? +b.outs[0].slice(1) : 0);
  if (l.length < 2 || l.includes(0)) return null; const g = GX.on; if (g && l.every(x => g.ls.has(x))) return l;
  if (!grpShares(l)) return null; if (g) l.forEach(x => g.ls.add(x)); return l;
}
/* what the buttons of a group have in common: {v: their variables, 'n,n'}, {ls: their logical switches}, or null */
const gvsOf = (b) => b.outs.map(o => /^GV0*(\d+)=(-?\d+)(?:\/(-?\d+))?$/.exec(o)), sigOf = (b) => { const m = gvsOf(b); return m.length && m.every(Boolean) ? m.map(x => +x[1]).join() : ''; };
function grpRole(sec, sws){
  const l = sws.map(n => sec.btn[n]).filter(b => b && b.kind === 'def' && b.outs.length), g = l.length ? sigOf(l[0]) : ''; if (g && l.length > 1 && l.every(b => sigOf(b) === g)) return {v:g};
  const n = grpLs(sec, sws); return n ? {ls:n} : null;
}
/* the setting belongs to the group, the value to the button. A button that goes out is free, or has again what it commanded
   before it came in; one that comes in takes the setting with another value, its own again if it was there before. The buttons
   of a group that share no setting keep what they command. Put aside on the button, never in the file: b.was (variables),
   b.wasL (logical switch), b.wasM (its lines in the model), b.pre (what it commanded on its own) */
const outBusy = (o) => { const k = String(o).split('=')[0]; return S.cfg.pages.concat(S.cfg.footer || []).some(x => Object.values(x.btn).some(b => b.kind === 'def' && b.outs.some(q => String(q).split('=')[0] === k))); };
function leaveRole(sec, from){
  for (const {sws, role} of from) for (const n of sws){
    const b = sec.btn[n], g = sec.groups[U.groupOf(sec, n)]; if (!b || b.kind !== 'def' || (g && g.sws.some(k => k !== n && sws.includes(k)))) continue;
    /* alone where it was: the last one of its group, it keeps what it has */
    if (!g || g.sws.length < 2){ if (!sws.some(k => k !== n && U.groupOf(sec, k) >= 0 && sec.groups[U.groupOf(sec, k)].sws.filter(q => sws.includes(q)).length > 1)) continue; }
    if (role && role.v && sigOf(b) === role.v){ b.was = b.outs; b.outs = []; } else if (role && role.ls && b.outs.length === 1 && role.ls.includes(+b.outs[0].slice(1))){ b.wasL = b.outs[0]; b.outs = []; }
    if (b.pre && !b.outs.length && (!g || g.sws.length < 2) && !b.pre.some(outBusy)) b.outs = b.pre; delete b.pre;
  }
}
function joinRole(sec, was, s, e, role){
  if (e === s) return; const def = (n) => sec.btn[n] && sec.btn[n].kind === 'def' ? sec.btn[n] : null, now = range(s, e), news = now.filter(n => !was.includes(n) && def(n)).sort((a, b) => Math.abs(a - was[0]) - Math.abs(b - was[0])), olds = now.filter(n => was.includes(n) && def(n) && def(n).outs.length).map(def); if (!news.length || !olds.length) return;
  const take = (b, outs) => { if (b.outs.length) b.pre = b.outs; b.outs = outs; };
  if (role && role.ls){ for (const n of news){ const b = def(n); let l = b.wasL; if (!l || outBusy(l)) l = 'L' + String(freeL()).padStart(2, '0'); take(b, [l]); if (GX.on) GX.on.ls.add(+l.slice(1)); } return; }
  const sg = role ? role.v : was.length < 2 ? sigOf(olds[0]) : ''; if (!sg) return;
  const g0 = gvsOf(olds[0]), vecs = olds.map(b => gvsOf(b).map(x => +x[2])), put = (b, v) => { take(b, g0.map((x, i) => 'GV' + x[1] + '=' + v[i] + (x[3] !== undefined ? '/' + x[3] : ''))); vecs.push(v); };
  const back = (b) => { const w = b.was && sigOf({outs:b.was}) === sg ? gvsOf({outs:b.was}).map(x => +x[2]) : null; if (!w || vecs.some(v => v.join() === w.join())) return false; put(b, w); delete b.was; return true; };
  /* a button on its own, on / off: its second value goes to the button that joins it */
  if (was.length < 2){ const b = def(news[0]); if (b.outs.length) return; if (!back(b)){ if (g0.some(x => x[3] === undefined) || g0.every(x => x[2] === x[3])) return; put(b, g0.map(x => +x[3])); } news.shift(); }
  for (const n of news){ const b = def(n); if (back(b)) continue; if (was.length < 2 && b.outs.length) return; const v = LINKS.grow(vecs); if (v) put(b, v); else if (GX.on) GX.on.fail.add(n); }
}
const grpShares = (l) => { try { return !!MV.getSet() && MV.shares(l); } catch (e) { return false; } };
/* a gesture on the groups, from its start to its end: the buttons follow it, the model is written once at the end, all in one
   step of Undo, and one message says what has changed */
const GX = {on:null};
function grpOpen(){ if (S.undo.length > 199) S.undo.shift(); if (!GX.on) GX.on = {cfg:snapshot(), n:S.undo.length, page:S.page, ls:new Set(), fail:new Set(), back:new Set(), info:GRP.of(S.page)}; }
function grpClose(){
  const g = GX.on; GX.on = null; if (!g || !S.cfg || S.undo.length === g.n) return; const sec = S.cfg.pages[g.page], old = JSON.parse(g.cfg).pages[g.page]; if (!sec || !old) return;
  const L1 = (b) => b && b.kind === 'def' && b.outs.length === 1 && /^L\d+$/.test(b.outs[0]) && g.ls.has(+b.outs[0].slice(1)) ? +b.outs[0].slice(1) : 0, mem = (x, n) => { const q = x.groups[U.groupOf(x, n)]; return (q ? q.sws : [n]).map(k => ({n:k, L:L1(x.btn[k])})).filter(k => k.L); }, radio = (x, n) => { const q = x.groups[U.groupOf(x, n)]; return !!q && q.type === 'RADIO'; };
  const nm = (n) => plainTxt(sec.btn[n].txt) || 'SW' + n, all = range(1, 6), outs = all.filter(n => L1(old.btn[n]) && sec.btn[n] && L1(sec.btn[n]) !== L1(old.btn[n])).map(n => ({n, L:L1(old.btn[n]), mem:mem(old, n), radio:radio(old, n)})), fresh = all.filter(n => L1(sec.btn[n]) && L1(old.btn[n]) !== L1(sec.btn[n]));
  const ins = fresh.map(n => ({n, L:L1(sec.btn[n]), bind:sec.btn[n].wasM, like:mem(sec, n).filter(k => !fresh.includes(k.n)), radio:radio(sec, n)}));
  if (outs.length || ins.length){
    const r = MV.regroup(outs.concat(ins).map(x => nm(x.n)).join(', '), outs, ins);
    if (!r){ S.cfg = JSON.parse(g.cfg); S.undo.length = g.n; S.lastKey = ''; dirtyNow(); fixView(); simEnsure(); refresh('all'); return; }
    for (const x of outs) if (r.out[x.n] && sec.btn[x.n]) sec.btn[x.n].wasM = r.out[x.n];
    for (const x of ins){ const b = sec.btn[x.n]; if (r.in[x.n] === false){ b.outs = b.pre || []; delete b.pre; g.fail.add(x.n); } else { if (r.in[x.n] === 'back') g.back.add(x.n); delete b.wasL; delete b.wasM; } }
    /* both changes: one step */
    queueMicrotask(() => { const l = S.undo.splice(g.n), m = l.find(x => typeof x !== 'string'); if (m) S.undo.push(Object.assign({}, m, {cfg:l.find(x => typeof x === 'string'), on:'buttons'})); else S.undo.push(...l); dirtyNow(); renderTop(); });
  }
  const key = (b) => b && b.kind === 'def' ? b.outs.join() : '', grp = (x, n) => { const q = x.groups[U.groupOf(x, n)]; return q && !q.bad && q.sws.length > 1 ? q.sws : null; };
  const what = (x, n) => { const q = (grp(x, n) || []).filter(k => k !== n || x === old).filter(k => x === old || (old.btn[k] && key(old.btn[k]) === key(sec.btn[k]))).map(k => g.info[k]).find(z => z && z.t); return q ? t('quoted', {s:q.t}) : t('grpThis'); }, msg = [];
  for (const n of all){ const b = sec.btn[n], a = old.btn[n], here = grp(sec, n), there = grp(old, n); if (!b || b.kind !== 'def') continue; if (g.fail.has(n)){ msg.push(t('grpFree', {b:nm(n), s:what(sec, n)})); continue; } if (key(a) === key(b)) continue;
    if (here && b.outs.length && (!there || there[0] !== here[0] || !key(a))) msg.push(t(a && a.was && key({kind:'def', outs:a.was}) === key(b) || g.back.has(n) ? 'grpBack' : 'grpIn', {b:nm(n), s:what(sec, n)})); else if (!here || !b.outs.length) msg.push(t(b.outs.length ? 'grpOwn' : 'grpOut', {b:nm(n), s:what(old, n)})); }
  wasSave(); saveDraftSoon(); if (msg.length) toast(msg.join(' '), true); refresh('all');
}
/* the values put aside are kept on this device, by file, to be found again another day */
function wasSave(){
  if (!S.cfg || !S.file) return; const a = ls.get('etxm.was', {}), k = S.file.toLowerCase(), o = {}; S.cfg.pages.forEach((p, i) => { for (const [n, b] of Object.entries(p.btn)){ const x = {}; for (const q of ['was', 'wasL', 'wasM', 'pre']) if (b[q]) x[q] = b[q]; if (Object.keys(x).length) o[i + ':' + n] = Object.assign(x, {t:b.txt || ''}); } });
  delete a[k]; if (Object.keys(o).length) a[k] = o; const f = Object.keys(a); for (const z of f.slice(0, Math.max(0, f.length - 20))) delete a[z]; ls.set('etxm.was', a);
}
function wasLoad(){
  const o = ls.get('etxm.was', {})[S.file.toLowerCase()]; if (!o) return;
  for (const [k, x] of Object.entries(o)){ const [i, n] = k.split(':'), b = S.cfg.pages[i] && S.cfg.pages[i].btn[n]; if (b && b.kind === 'def' && (b.txt || '') === x.t && (!b.outs.length || x.pre)) for (const q of ['was', 'wasL', 'wasM', 'pre']) if (x[q]) b[q] = x[q]; }
}
/* a global variable belongs to one group, or to one button outside any group: when a change of the groups leaves it to two of
   them, the one with the most buttons keeps it (a tie: the bubble just moved). The value of the others is put aside on the
   button (b.was, never written in the file) and comes back when it joins a group that drives this variable again */
function settleGv(sec, s){
  const gvOf = (o) => { const m = /^GV0*(\d+)=/.exec(o); return m ? +m[1] : 0; }, def = (n) => sec.btn[n] && sec.btn[n].kind === 'def' ? sec.btn[n] : null;
  const grp = (n) => { const g = sec.groups[U.groupOf(sec, n)]; return g && !g.bad && g.sws.length > 1 ? g : null; }, has = (b, v) => b.outs.some(o => gvOf(o) === v), res = [];
  for (let n = 1; n <= 6; n++){
    const b = def(n), g = b && b.was && grp(n); if (!g) continue;
    b.was = b.was.filter(o => { const v = gvOf(o); if (has(b, v)) return false; if (!g.sws.some(k => k !== n && def(k) && has(def(k), v))) return true; b.outs.push(o); return false; }); if (!b.was.length) delete b.was;
  }
  const own = new Map();   /* variable -> its owners -> their buttons */
  for (let n = 1; n <= 6; n++){ const b = def(n); if (b) for (const o of b.outs){ const v = gvOf(o); if (!v) continue; const m = own.get(v) || own.set(v, new Map()).get(v), k = grp(n) || b; if (!m.has(k)) m.set(k, []); m.get(k).push(n); } }
  for (const [v, m] of own){
    if (m.size < 2) continue; const sig = (n) => def(n).outs.slice().sort().join(';'), l = [...m.values()];
    if (l.every(a => a.length === 1 && !grp(a[0]) && sig(a[0]) === sig(l[0][0]))) continue;   /* linked buttons */
    const keep = l.slice().sort((a, b) => b.length - a.length || (b.includes(s) ? 1 : 0) - (a.includes(s) ? 1 : 0))[0];
    for (const a of l) if (a !== keep) for (const n of a){ const b = def(n); b.was = (b.was || []).filter(o => gvOf(o) !== v).concat(b.outs.filter(o => gvOf(o) === v)); b.outs = b.outs.filter(o => gvOf(o) !== v); res.push({n, v:'GV' + v}); }
  }
  return res;
}
function removeFromGroup(sec, n, isF){
  const gi = U.groupOf(sec, n); if (gi < 0) return;
  const g = sec.groups[gi];
  if (isF || g.sws.length < 2){ sec.groups.splice(gi, 1); return; }
  const a = Math.min(...g.sws), b = Math.max(...g.sws), type = g.type;
  if (n === a) regroup(sec, a, b, a + 1, b, true);
  else if (n === b) regroup(sec, a, b, a, b - 1, true);
  else { regroup(sec, a, b, a, n - 1, true); if (b > n + 1){ regroup(sec, n + 1, n + 1, n + 1, b, true); const ng = sec.groups.find(x => Math.min(...x.sws) === n + 1); if (ng) ng.type = type; } }
}
/* does a change keep every page on the screen ? (the radio's own layout decides) */
function layoutOk(mutate, scope){
  const cp = JSON.parse(JSON.stringify(S.cfg)); mutate(cp);
  const r = RADIO.load(U.serialize(cp), radioDef(), scr());
  if (!(r.err && r.err.layout)) return true;
  const cur = radioOf(scr());
  if (cur.err && cur.err.layout && cur.err.msg === r.err.msg) return true;   /* already the case: do not block typing */
  return false;
}
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
/* bubbles of a section: contiguous ranges */
function bubbles(sec, n, isF){
  const out = []; let i = 1;
  while (i <= n){
    const gi = U.groupOf(sec, i); const g = gi >= 0 ? sec.groups[gi] : null;
    if (g && !g.bad && g.sws.length > 1 && !isF){ const a = Math.min(...g.sws), b = Math.max(...g.sws); if (a === i && b <= n){ out.push({s:a, e:b, gi, type:g.type}); i = b + 1; continue; } }
    out.push({s:i, e:i, gi, type:g ? g.type : ''}); i++;
  }
  return out;
}

/* ---------- change / undo ---------- */
function snapshot(){ return JSON.stringify(S.cfg); }
/* "something to save" = the text differs from the last one opened or saved: undoing back to it clears the dot */
function cleanNow(){ S.dirty = false; try { S.cleanText = U.serialize(S.cfg); } catch (e) { S.cleanText = null; } }
function dirtyNow(){ try { S.dirty = S.cleanText == null || U.serialize(S.cfg) !== S.cleanText; } catch (e) { S.dirty = true; } }
function change(fn, o){
  o = o || {};
  const now = Date.now();
  if (!(o.key && o.key === S.lastKey && (o.merge || now - S.lastT < 1500))){ S.undo.push(snapshot()); if (S.undo.length > 200) S.undo.shift(); S.redo = []; }
  S.lastKey = o.key || ''; S.lastT = now;
  fn(S.cfg); fixView();
  dirtyNow();
  if (o.resetSim) simReset();
  refresh(o.keepInsp ? 'keep' : 'all');
  saveDraftSoon();
}
/* One history for the whole set, in the order of the changes: a text is the state of the buttons, an object a change of
   the model or of the radio settings ({m: state before, what, on: page it was made on}). Undo and Redo go to the page
   where the change was made, so what changes is always in sight. */
function histGo(from, to, msg){
  if (!from.length || (MV.on && MV.guard())) return;
  const e = from.pop();
  if (typeof e === 'string'){
    to.push(snapshot()); S.cfg = JSON.parse(e); S.lastKey = ''; dirtyNow(); fixView(); simEnsure();
    if (MV.on){ MV.close(); toast(t(msg + 'B')); } refresh('all'); saveDraftSoon(); return;
  }
  const now = {m:Object.assign(MV.snap(), {sec:e.m.sec}), imp:W.imported, what:e.what, on:e.on}, two = e.cfg !== undefined; if (two){ now.cfg = snapshot(); S.cfg = JSON.parse(e.cfg); S.lastKey = ''; fixView(); simEnsure(); tStale = true; }   /* a button made with its link */
  if (!MV.restore(e.m)){ if (two){ S.cfg = JSON.parse(now.cfg); simEnsure(); } toast(t('histNo')); renderTop(); return; }
  to.push(now); W.imported = e.imp; chSrc.key = ''; dirtyNow(); saveDraftSoon();
  if (e.on === 'model' && !MV.on) MV.open(); else if (e.on !== 'model' && MV.on) MV.close();
  if (MV.on) MV.render(); refresh('all'); toast(t(msg, {what:e.what}));
}
function undo(){ histGo(S.undo, S.redo, 'undone'); }
function redo(){ histGo(S.redo, S.undo, 'redone'); }
/* the model of the set is another one: its own steps no longer mean anything */
function histForget(){ const own = (e) => typeof e === 'string'; S.undo = S.undo.filter(own); S.redo = S.redo.filter(own); }
function fixView(){
  const c = S.cfg;
  if (S.page >= c.pages.length) S.page = Math.max(0, c.pages.length - 1);
  if (S.view === 'footer' && !c.footer && S.sel) S.sel = null;
}
let draftT = 0;
function saveDraftSoon(){ clearTimeout(draftT); draftT = setTimeout(saveDraftNow, 600); }

/* ---------- simulation ---------- */
function defAct(sec, isF){
  const act = {};
  if (!sec) return act;
  const inMulti = {};
  if (!isF) for (const g of sec.groups){ if (g.bad || g.sws.length < 2) continue;
    g.sws.forEach(n => inMulti[n] = 1);
    const d = g.sws.find(n => sec.btn[n] && sec.btn[n].kind === 'def' && opt(sec.btn[n], 'DEFAULT'));
    if (g.type === 'EXCLUSIVE'){ if (d) act[d] = 1; } else act[d || Math.min(...g.sws)] = 1; }
  for (let n = 1; n <= 6; n++){ const b = sec.btn[n]; if (!inMulti[n] && b && b.kind === 'def' && opt(b, 'DEFAULT') && !opt(b, 'LOCK')) act[n] = 1; }
  return act;
}
function simReset(){
  const c = S.cfg; S.sim = {secs:{}, st:{}, said:{}, now:Date.now()};
  c.pages.forEach((p, i) => S.sim.secs['p' + i] = {act:defAct(p, false)});
  if (c.footer) S.sim.secs.footer = {act:defAct(c.footer, true), until:{}};
  /* linked buttons: active at start if one of them is (DEFAULT) */
  const all = c.pages.map((p, i) => ({sec:p, key:'p' + i, isF:false})); if (c.footer) all.push({sec:c.footer, key:'footer', isF:true});
  for (const x of all) for (let k = 1; k <= 6; k++){ const b = x.sec.btn[k];
    if (b && b.kind === 'def' && S.sim.secs[x.key].act[k] && U.btnRole(x.sec, k, x.isF) === 'SINGLE') linkFollow(b, 'SINGLE', S.sim.secs[x.key], k); }
  if (c.status) for (const [k, cell] of Object.entries(c.status.cells)) if (cell.vals[0] && U.isNum(cell.vals[0].v)) S.sim.st[k] = +cell.vals[0].v;
  const a = armSpec(), ks = armCells(a);
  if (ks.length && S.sim.st[ks[0]] !== undefined) S.armed = armedAt(a, S.sim.st[ks[0]]);
}
function simEnsure(){
  if (!S.sim) return simReset();
  const c = S.cfg;
  const norm = (sec, st) => { if (!sec || !st) return; for (const g of sec.groups){ if (g.bad || g.sws.length < 2 || g.type !== 'RADIO') continue; const on = g.sws.filter(n => st.act[n]); if (on.length === 1) continue; for (const n of g.sws) st.act[n] = 0; const d = g.sws.find(n => sec.btn[n] && sec.btn[n].kind === 'def' && opt(sec.btn[n], 'DEFAULT')); st.act[on[0] || d || Math.min(...g.sws)] = 1; } };
  c.pages.forEach((p, i) => norm(p, S.sim.secs['p' + i]));
  c.pages.forEach((p, i) => { if (!S.sim.secs['p' + i]) S.sim.secs['p' + i] = {act:defAct(p, false)}; });
  if (c.footer && !S.sim.secs.footer) S.sim.secs.footer = {act:defAct(c.footer, true), until:{}};
}
function lockBtn(){
  const c = S.cfg, list = [];
  const scan = (sec, key) => { if (!sec) return; for (let n = 1; n <= 6; n++){ const b = sec.btn[n]; if (b && b.kind === 'def' && opt(b, 'LOCK')) list.push({sec, key, n}); } };
  scan(c.footer, 'footer'); c.pages.forEach((p, i) => scan(p, 'p' + i));
  return list[0] || null;
}
function isLocked(){
  if (!S.armed) return false;
  const lb = lockBtn(); if (!lb || !U.gval(S.cfg, 'LOCK_ARMED')) return false;
  const st = S.sim.secs[lb.key]; return !(st && st.act && st.act[lb.n]);
}
/* arming channel (LOCK_ARMED = CHn > thr | CHn < thr): the "Armed" switch and the status cells of that
   channel always agree, as on the radio where the lock follows the channel value */
function armSpec(){
  const m = /^CH\s*(\d+)\s*([<>])\s*(-?\d+(?:\.\d+)?)$/i.exec(U.gval(S.cfg, 'LOCK_ARMED') || '');
  return m ? {ch:+m[1], gt:m[2] === '>', thr:+m[3]} : null;
}
const armedAt = (a, x) => a.gt ? x > a.thr : x < a.thr;
function armCells(a){
  const st = S.cfg.status; if (!a || !st) return [];
  return Object.keys(st.cells).map(Number).filter(k => { const c = st.cells[k]; return c.ch === a.ch && c.vals.length; });
}
/* channel value for "armed" (full travel in the armed direction) or "disarmed" */
function armValue(cell, a, on){
  const vals = cell.vals.map(q => +q.v).filter(v => isFinite(v) && armedAt(a, v) === on);
  if (vals.length){
    if (on) return a.gt ? Math.max(...vals) : Math.min(...vals);
    const v0 = +cell.vals[0].v; if (vals.includes(v0)) return v0;
    return a.gt ? Math.min(...vals) : Math.max(...vals);
  }
  if (on) return a.gt ? (a.thr < 100 ? 100 : 150) : (a.thr > -100 ? -100 : -150);
  return a.gt ? (a.thr >= -100 ? -100 : -150) : (a.thr <= 100 ? 100 : 150);
}
/* the line of a status cell for the value shown. The name written in that line is a text: the radio never says it (swpage.lua plays the
   buttons, the pages and the failures of telemetry), so nothing is said here either */
function cellLine(k){
  const cell = S.cfg.status && S.cfg.status.cells[k]; if (!cell || !cell.vals.length || !S.sim) return null;
  return U.nearestVal(cell, S.sim.st[k] !== undefined ? S.sim.st[k] : +cell.vals[0].v);
}
/* "Armed" switch: with the model of the set, the controls that arm (or disarm) it are moved, so both pages show the same
   radio (testGo); without a model, the status cells of the arming channel move */
function setArmed(on){
  simEnsure();
  const a = armSpec(), c = S.cfg, ks = armCells(a);
  if (a && linked()){ const cell = ks.length ? c.status.cells[ks[0]] : {vals:[]}; testGo(a.ch - 1, armValue(cell, a, on), (x, y) => armedAt(a, x) === armedAt(a, y)); return; }
  S.armed = on;
  for (const k of ks){
    const cell = c.status.cells[k], old = S.sim.st[k] !== undefined ? S.sim.st[k] : +cell.vals[0].v;
    if (armedAt(a, old) === on) continue;
    S.sim.st[k] = armValue(cell, a, on);
  }
  refresh('stage');
}
/* channel -> "Armed" switch, when a status cell of the arming channel is moved */
function armFromChannel(k, x){
  const a = armSpec(); if (!a || !armCells(a).includes(k)) return;
  const on = armedAt(a, x); if (on === S.armed) return;
  S.armed = on; const tg = $('#armTog'); if (tg) tg.checked = on;
}

/* 6-position selector: the physical position (in the simulation) and its marker */
function isSix(){ const v = S.cfg ? U.up(U.gval(S.cfg, 'SIXPOS') || '') : ''; return !!v && v !== 'OFF' && v !== 'NONE'; }
function sixApply(){ simEnsure(); if (!S.sim.six){ toast(t('sixNoPos')); return; } press(S.sim.six, false, 'apply'); }
function press(n, isF, via){
  if (P.sounds && !S.muted && Struct.pending && !Struct.ok() && !Struct.asked) needSD();
  const c = S.cfg; simEnsure();
  if (isLocked()){ toast(t('lockedToast')); return; }
  /* with the 6-position selector, a button is pressed by moving to a new position: the current one does nothing */
  if (isSix() && !isF && via !== 'touch' && via !== 'apply' && via !== 'pot'){
    if (S.sim.six === n){ toast(t('sixSame', {n})); return; }
    S.sim.six = n; testSix(n);
  }
  const sec0 = isF ? c.footer : c.pages[S.page];
  if (!sec0) return;
  const e = U.effBtn(c, sec0, n, isF); if (!e) return;
  const sec = e.sec, key = isF ? 'footer' : 'p' + S.page;
  const st = S.sim.secs[key] || (S.sim.secs[key] = {act:{}, until:{}});
  if (via !== 'touch' && via !== 'slider') testKey(n);
  const role = U.btnRole(sec, n, isF);
  const gi = U.groupOf(sec, n), g = gi >= 0 ? sec.groups[gi] : null;
  const dl = delayOf('ANNOUNCE_DELAY', 0.6), sp = spOf(e.b), spOff = spOffOf(e.b);
  const bKey = key + ':b' + n, gKey = key + ':g' + gi;
  /* information window (POPUP=): shown over everything for POPUP_TIME seconds, as on the radio */
  const pop = opt(e.b, 'POPUP');
  if (pop && pop.v){ const pt = U.isNum(U.gval(c, 'POPUP_TIME')) ? +U.gval(c, 'POPUP_TIME') : 3; S.sim.pop = {txt:pop.v, until:Date.now() + pt * 1000}; animate(true); }
  if (role === 'RADIO'){ for (const x of g.sws) st.act[x] = 0; st.act[n] = 1; say(gKey, sp, undefined, dl); }
  else if (role === 'EXCLUSIVE'){ const was = st.act[n]; for (const x of g.sws) st.act[x] = 0; st.act[n] = was ? 0 : 1; say(gKey, was ? spOff : sp, undefined, dl); }
  else if (role === 'MOMENTARY'){
    const mt = U.isNum(kvGet(c.footer, 'MOMENTARY_TIME')) ? +kvGet(c.footer, 'MOMENTARY_TIME') : 0.3;
    st.until = st.until || {}; const wasOn = st.until[n] > Date.now(); st.until[n] = Date.now() + mt * 1000;
    if (e.b.outs.includes('PAGE_NEXT')) turnPage(1); if (e.b.outs.includes('PAGE_PREV')) turnPage(-1);
    say(bKey, sp, undefined, dl);
    if (spOff){ clearTimeout(st['t' + n]); st['t' + n] = setTimeout(() => { if (!(st.until[n] > Date.now())) say(bKey, spOff, undefined, dl); }, mt * 1000 + 20); }
    void wasOn; animate(true);
  } else { st.act[n] = st.act[n] ? 0 : 1; say(bKey, st.act[n] ? sp : spOff, undefined, dl); }
  if (role === 'SINGLE' || role === 'MOMENTARY') linkFollow(e.b, role, st, n);
  if (linked()) testNow();
  refresh('stage');
}
/* ---------- EdgeTX Switcher in the live test of the Model view: the pages and buttons of the buttons file of that
   model, pressed as on the radio; the outputs the engine (swpage.lua) writes, as it writes them: setStickySwitch for
   a logical switch, model.setGlobalVariable(gv, FM0) for a global variable (apply / consistent of swpage.lua; the
   engine keeps them so: it writes again any output found different) ---------- */
function switcherOutputs(){
  const c = S.cfg, ls = {}, gvOn = {}, gvOff = {};
  if (!c || !S.sim) return {ls, gv:{}};
  const secs = c.pages.map((p, i) => ({sec:p, key:'p' + i, isF:false})); if (c.footer) secs.push({sec:c.footer, key:'footer', isF:true});
  for (const x of secs){
    const st = S.sim.secs[x.key] || {act:{}, until:{}};
    for (let n = 1; n <= 6; n++){
      const b = x.sec.btn[n]; if (!b || b.kind !== 'def') continue;
      const role = U.btnRole(x.sec, n, x.isF);
      const on = role === 'MOMENTARY' ? !!(st.until && st.until[n] > Date.now()) : !!st.act[n];
      const gi = U.groupOf(x.sec, n), g = gi >= 0 ? x.sec.groups[gi] : null;
      const grpOn = !on && g && g.sws.length > 1 && g.sws.some(k => k !== n && st.act[k]);
      for (const o of b.outs || []){
        let m;
        if ((m = /^L0*(\d{1,2})$/.exec(o))) ls[+m[1]] = (ls[+m[1]] || false) || on;
        else if ((m = /^GV0*(\d{1,2})=(-?\d+)(?:\/(-?\d+))?$/.exec(o))){
          const k = +m[1];
          if (on) gvOn[k] = +m[2];
          else if (m[3] !== undefined && !grpOn && gvOff[k] === undefined) gvOff[k] = +m[3];
        }
      }
    }
  }
  const lk = /^L0*(\d{1,2})$/i.exec(U.gval(c, 'LOCK_TOUCH') || ''); if (lk && lockBtn() && armSpec()) ls[+lk[1]] = isLocked();   /* the logical switch of the lock follows it */
  return {ls, gv:Object.assign({}, gvOff, gvOn)};
}
const plainTxt = (v) => String(v || '').replace(/£[^£]*£/g, '').replace(/\s+/g, ' ').trim();
/* PAGE_PREV / PAGE_NEXT as the radio reads them: AUTO is the right-hand horizontal trim, T1; no line: nothing */
const navList = (c, k) => String(U.gval(c, k) || '').split(/[,\s]+/).filter(Boolean).map(x => /^AUTO$/i.test(x) ? (k === 'PAGE_PREV' ? 'T1-' : 'T1+') : x);
/* for the links between buttons and channels (links.js): the open buttons file and the model as it will be written, with
   the logical switches EdgeTX Switcher needs. Kept while nothing changes. */
let btnMem = null;
function buttonsFor(modelName, mtext){
  if (!S.cfg || !S.file || !modelName || S.file.toLowerCase() !== U.modelFile(modelName).toLowerCase()) return null;
  const text = U.serialize(S.cfg);
  if (btnMem && btnMem.text === text && btnMem.src === mtext && btnMem.rad === W.radio) return btnMem;
  let model = mtext, changes = []; try { const p = MODEL.plan(S.cfg, U, mtext, {radioYml:W.radio || '', units:barUnits(), auto:true}); if (p.changes.length){ const o = MODEL.apply(mtext, p.changes); if (MODEL.verify(mtext, o, p.changes)){ model = o; changes = p.changes; } } } catch (e) {}
  btnMem = {text, changes, src:mtext, rad:W.radio, model, cfg:JSON.parse(JSON.stringify(S.cfg)), U, plain:(v) => plainTxt(v) || (U.picto(v) ? U.picto(v).name : '')};
  return btnMem;
}
/* the ticks of the ground check, per model, on this device */
/* what the model is (craft, flight controller), for the « Connect » part: kept on this device, by model */
const wireStore = {get:(name) => ls.get('etxm.wire', {})[name] || null, set:(name, v) => { const a = ls.get('etxm.wire', {}); a[name] = v; ls.set('etxm.wire', a); }};
const groundStore = {get:(name) => ls.get('etxm.ground', {})[name] || {}, set:(name, v) => { const a = ls.get('etxm.ground', {}); a[name] = v; ls.set('etxm.ground', a); }};
function switcherApi(modelName){
  if (!S.cfg || !S.file || !modelName || S.file.toLowerCase() !== U.modelFile(modelName).toLowerCase()) return null;
  simEnsure();
  const c = S.cfg;
  const row = (sec, isF, key) => { if (!sec) return []; const st = S.sim.secs[key] || {act:{}, until:{}}; const out = [];
    for (let n = 1; n <= 6; n++){ const b = sec.btn[n]; if (!b || b.kind !== 'def') continue;
      const role = U.btnRole(sec, n, isF);
      out.push({n, isF, txt:plainTxt(b.txt) || 'SW' + n, role, on:role === 'MOMENTARY' ? !!(st.until && st.until[n] > Date.now()) : !!st.act[n]}); }
    return out; };
  return {
    file:S.file, pages:c.pages.length, page:S.page, name:plainTxt(kvGet(c.pages[S.page], 'NAME')) || '',
    buttons:row(c.pages[S.page], false, 'p' + S.page), footer:row(c.footer, true, 'footer'), nb:U.nButtons(c),
    locked:isLocked(),
    press(n, isF){ press(n, isF, 'model'); },
    turn(d){ navPage(d); },
    outputs:switcherOutputs,
    six:isSix()
  };
}
/* ---------- the test, one for the two pages (tester.js): the model of the set, as Save would write it, and the script
   of the radio (swpage.lua) played on it cycle by cycle. The Buttons page (TEST) and the Model page (TEST) show the same
   channels, armed state, Footer menu, sound cut and pages, and act on the same controls. Without a model that goes with
   the buttons file, the Buttons page keeps its own simple test. ---------- */
const Test = TESTER.create(MODELSIM, LINKS); Test.setReader((tx) => { try { return ETXYAML.obj(ETXYAML.parse(tx).root) || {}; } catch (e) { return {}; } });
let tLinked = false, tStale = true, tFresh = true, tQuiet = true, tTimer = 0, tLast = 0, tAcc = 0, tMoved = 0, tNav = null, tGv, tSix, tSig = '', tFoot = false, tThumb = 0;
/* the model under test follows the set: changed on one page or the other, it is taken as it is now and the test goes on */
function testLoad(){
  USB.changed(); tStale = false; const m = MV.getSet(); if (!m){ if (Test.sim) Test.drop(); tLinked = false; tFresh = false; return false; }
  const B = buttonsFor(m.name, m.text), fresh = tFresh || !Test.sim; tFresh = false;
  const changed = Test.load(B ? B.model : m.text, m.radio, {fresh}), was = tLinked; if (fresh){ STICKUI.reset(); LUAUI.reset(); } tLinked = !!(B && Test.sim);
  if (Test.sim && (changed || was !== tLinked)){ tNav = null; tGv = tSix = undefined; tQuiet = true; if (tLinked) simEnsure(); for (let k = 0; k < 4; k++) testTurn(12, true); testShow(); }
  return !!Test.sim;
}
const linked = () => { if (tStale) testLoad(); return tLinked; };
const footList = () => S.cfg.footer ? String(kvGet(S.cfg.footer, 'SWITCH') || 'SF_').split(/[,\s]+/).filter(Boolean) : [];
const footOn = () => S.footForce || footList().some(x => Test.isOn(x));
const NAV_TRIM = /^(AUTO|T\d|RUD|ELE|THR|AIL|DIR|PRF|GAZ)/i;
/* n × 10 ms go by: the model, EdgeTX Switcher, then the other scripts of the model */
function testTurn(n, quiet){ Test.step(n); testEngine(quiet); LUAUI.step(n, quiet); }
/* one cycle of the script: its outputs written again when the model holds something else, the lock, the sound cut, the
   Footer menu, the pages (switches or counter), the 6-position selector */
function testEngine(quiet){
  const sim = Test.sim; if (!sim || !tLinked || !S.sim) return; const c = S.cfg;
  const a = armSpec(), wasL = isLocked(); if (a) S.armed = armedAt(a, Test.pct(a.ch - 1)); const lk = isLocked(); if (lk !== wasL) tNav = null;
  const mt = U.gval(c, 'MUTE'); if (mt && Test.named(mt)){ const m = S.muteForce || Test.isOn(mt); if (m && !S.muted) Snd.stop(); S.muted = m; }
  const f = !!c.footer && footOn(); if (tFoot && !f && S.sim.secs.footer) S.sim.secs.footer.until = {}; tFoot = S.footerShow = f;   /* one state for the two pages and the two modes */
  Test.write(switcherOutputs());
  const cn = U.isNum(U.gval(c, 'PAGE_COUNTER_GV')) ? +U.gval(c, 'PAGE_COUNTER_GV') : 0;
  if (cn){
    const v = sim.getGlobalVariable(cn - 1, 0); if (tGv === undefined) tGv = v;
    if (v !== tGv){ const d = v - tGv; tGv = v; if (v > 900 || v < -900){ sim.setGlobalVariable(cn - 1, 0, 0); tGv = 0; } if (!quiet) turnPage(d); }
  } else if (c.pages.length > 1){
    const on = (k) => navList(c, k).some(x => !(lk && NAV_TRIM.test(x)) && Test.isOn(x)), p = on('PAGE_PREV'), n = on('PAGE_NEXT');
    if (tNav && !quiet){ if (n && !tNav.n && !p) turnPage(1); else if (p && !tNav.p && !n) turnPage(-1); }
    tNav = {p, n};
  }
  if (isSix()){ const i = sixPot(); if (i >= 0){ const k = Math.round((sim.state().ana[4 + i] + 1024) / 2048 * 5) + 1; if (tSix !== undefined && k !== tSix){ tSix = k; S.sim.six = k; if (!quiet) press(k, false, 'pot'); } tSix = k; } }
}
const sixPot = () => Test.sim ? Test.sim.model.pots.indexOf(U.up(U.gval(S.cfg, 'SIXPOS') || '')) : -1;
function testSix(n){ if (!linked()) return; const i = sixPot(); if (i < 0) return; const p = -100 + (n - 1) * 40; Test.sim.setPot(i, p * 10.24); Test.ui.pots[Test.sim.model.pots[i]] = p; tSix = n; }
/* a button of the radio is a switch that keeps its position: each press changes it, for a mix that would read it */
function testKey(n){ if (!linked()) return; const nm = U.buttonsMap(S.cfg)[n - 1], i = nm ? Test.sim.model.swNames.indexOf(nm) : -1; if (i >= 0 && Test.sim.model.isFs[i]) Test.sim.pressFs(i, !Test.sim.state().cfs[i]); }
/* what the radio shows, from the channels of the model; the announcements of the status cells that change, and the
   tracks played by the special functions of the model */
function testShow(){
  if (!Test.sim) return; const quiet = tQuiet; tQuiet = false;
  const now = Date.now(), tr = Test.tracks(now); if (!quiet && !BIP.silent()) for (const x of tr) Snd.play({path:'/SOUNDS/' + radioVoice() + '/' + x + '.wav'});
  BIP.take(Test.beeps(), quiet);
  const all = Test.outs(), sum = all.join() + Test.sim.state().fm; if (sum !== testShow.sum){ testShow.sum = sum; tMoved = now; }
  if (tLinked && S.sim){
    const out = all, c = S.cfg, s2 = S.sim, a = armSpec(); if (a) S.armed = armedAt(a, out[a.ch - 1] / 10.24);
    if (c.status) for (const k of Object.keys(c.status.cells)){ const cell = c.status.cells[k]; if (cell.ch === undefined || !cell.vals.length) continue; s2.st[k] = Math.round(out[cell.ch - 1] / 1.024) / 10; }
    if (c.topbar){ s2.zoneOff = {}; s2.vals = {}; const g = Test.sim.state().gv; c.topbar.zones.forEach((z, i) => { const ty = U.up(z.f[0]); let m; if (ty === 'SWITCH' && Test.named(z.f[2])) s2.zoneOff[i] = !Test.isOn(z.f[2]); else if (ty === 'VALUE' && (m = /^(ch|gv)(\d+)$/i.exec(z.f[2] || ''))) s2.vals[z.f[2].toLowerCase()] = m[1].toLowerCase() === 'ch' ? Math.floor(out[+m[2] - 1] / 10.24 + 0.5) + '%' : String(g[+m[2] - 1]); }); s2.trims = Test.trims(); s2.tmr = c.topbar.zones.some(z => U.up(z.f[0]) === 'TIMER') ? [0, 1, 2].map(i => ({v:Test.sim.timer(i), name:Test.sim.model.timers[i].name})) : null; }
    const sig = JSON.stringify([s2.st, S.armed, isLocked(), tFoot, S.muted, S.page, s2.zoneOff, s2.vals, s2.trims, s2.tmr, [...Test.forced.keys()].filter(Test.imposed), s2.secs]);
    if (sig !== tSig){ tSig = sig; tMoved = now; testStage(); }
  }
  if (MV.on) MV.paintLive(); TELEUI.run(); STICKUI.run();
}
/* language folder of the sounds of the radio */
function radioVoice(){ const m = /^\s*ttsLanguage:[ \t]*"?(\w+)"?/m.exec(W.radio || ''); return m ? m[1] : S.cfg ? voiceDir() : 'en'; }
/* the Buttons page follows without being built again: the slider under the finger is left to it */
function testStage(all){
  testToggles(); if (MV.on || !S.cfg || $('#app').hidden) return; for (const e of document.querySelectorAll('[data-footnote]')) e.hidden = S.footerShow !== (e.dataset.footnote === 'true');
  let strip = false; if (testStage.foot !== S.footerShow){ testStage.foot = S.footerShow; strip = true; }
  for (const e of document.querySelectorAll('#simbar input[data-st]')){
    const k = +e.dataset.st, cell = S.cfg.status && S.cfg.status.cells[k]; if (!cell) continue; const v = S.sim.st[k], box = e.parentElement, fc = tLinked && Test.imposed(cell.ch - 1);
    if (v !== undefined && (S.slide !== k || all) && +e.value !== Math.round(v)) e.value = Math.round(v);
    const sv = U.nearestVal(cell, v === undefined ? 0 : v), tx = U.up(sv ? (sv.txt || sv.ann || 'DEFAUT') : ''), b = box.querySelector('b'); if (b && b.textContent !== tx) b.textContent = tx;
    if (box.classList.contains('forced') !== fc){ box.classList.toggle('forced', fc); const src = swNameOf(cell.ch); box.title = fc ? t('tForcedTip') : src ? '' : stWhy(); box.querySelector('.stsrc').textContent = (src ? src + ' - ' : '') + 'CH' + cell.ch + (fc ? ' · ' + t('tForcedTag') : ''); }
  }
  if (S.mode !== 'test') { drawMain(); return; }
  if (strip) renderStrip(); drawMain();
  clearTimeout(tThumb); tThumb = setTimeout(() => { if (S.cfg && !MV.on) drawThumbs([...document.querySelectorAll('#navlist canvas.thumb')]); }, 250);
}
/* Footer, Audio, Armed: the same switches on the two pages */
function testToggles(){ const st = {foot:S.footerShow, audio:!S.muted, arm:S.armed, usb:USB.on}; for (const e of document.querySelectorAll('input[data-tt]')) if (e.checked !== !!st[e.dataset.tt]) e.checked = !!st[e.dataset.tt]; }
/* after an action: the radio reacts at once */
function testNow(){ if (!Test.sim) return; for (let k = 0; k < 2; k++) testTurn(4); Test.step(4); LUAUI.step(4); USB.hand(); testShow(); tMoved = Date.now(); testRun(); }
/* TEST is shown, but no model goes with the buttons file: the line of the radio still tells so */
const watching = () => USB.can && USB.on && document.visibilityState !== 'hidden' && !MV.on && !!S.cfg && !$('#app').hidden && S.mode === 'test';
const testing = () => !!Test.sim && document.visibilityState !== 'hidden' && (MV.on ? MV.state.sec === 'test' || MV.state.sec === 'wire' : tLinked && !!S.cfg && !$('#app').hidden && S.mode === 'test');
/* the time of the radio passes while a TEST is shown: 20 times a second, less often when nothing has moved for a while */
function testRun(){
  if (tTimer) return; if (tStale && (MV.on || (S.cfg && S.mode === 'test'))) testLoad(); if (!testing() && !watching()) return;
  tLast = performance.now(); tAcc = 0;
  const tick = () => {
    let on = true; safe(() => { if (tStale) testLoad(); on = testing(); }); if (!on && !watching()){ tTimer = 0; safe(USB.pause); return; }
    safe(USB.tick); if (!on){ tTimer = setTimeout(tick, 250); tLast = performance.now(); return; }
    safe(() => { const now = performance.now(); tAcc += Math.min(500, now - tLast); tLast = now; let n = Math.floor(tAcc / 10); tAcc -= n * 10; while (n > 0){ testTurn(Math.min(5, n)); n -= 5; } });
    safe(testShow); tTimer = setTimeout(tick, USB.live ? 33 : Date.now() - tMoved > 4000 ? 160 : 50);
  };
  tTimer = setTimeout(tick, 50);
}
/* an error in one part of the test is written in the journal and said once; it never stops the test, nor the reading of the radio */
let tErr = '';
function safe(f){ try { return f(); } catch (e){ const m = String((e && e.message) || e); logError(m + ' @' + String((e && e.stack) || '').split('\n').slice(1, 4).map(s => s.trim().replace(/\S*\/|\S*index\.html/g, '')).join(' < ')); if (m !== tErr){ tErr = m; setTimeout(() => toast(t('testErr')), 0); }
  if (window.__etxTest && !window.__etxTest.soft) setTimeout(() => { throw e; }, 0); } }   /* in the suites, an error stays an error */
/* the buttons that could give a value to a channel, and the outputs of the script once pressed */
function buttonMoves(all){
  const c = S.cfg, list = [], keep = JSON.stringify(S.sim.secs), secs = c.pages.map((p, i) => ({sec:p, key:'p' + i, page:i, isF:false})); if (c.footer) secs.push({sec:c.footer, key:'footer', page:-1, isF:true});
  for (const x of secs) for (let n = 1; n <= 6; n++){
    const b = x.sec.btn[n]; if (!b || b.kind !== 'def' || !lsigOf(b)) continue; const role = U.btnRole(x.sec, n, x.isF), mom = role === 'MOMENTARY'; if (mom && !all) continue;
    const st = S.sim.secs[x.key]; if (!st || (role === 'RADIO' && st.act[n]) || (mom && st.until && st.until[n] > Date.now())) continue;
    const gi = U.groupOf(x.sec, n), g = gi >= 0 ? x.sec.groups[gi] : null, was = st.act[n]; if (mom){ st.until = st.until || {}; st.until[n] = Date.now() + 1e6; } else { if (g && role !== 'SINGLE') for (const k of g.sws) st.act[k] = 0; st.act[n] = role === 'RADIO' ? 1 : was ? 0 : 1; } if (role === 'SINGLE' || mom) linkFollow(b, role, st, n);
    list.push({page:x.page, isF:x.isF, n, role, gi, mom, other:!x.isF && x.page !== S.page, txt:plainTxt(b.txt) || 'SW' + n, out:switcherOutputs()}); S.sim.secs = JSON.parse(keep);
  }
  return list;
}
/* bring a channel to a value (Armed switch, slider of a status cell) by the controls of the model */
function testGo(ch, v, same){
  const r = Test.go(ch, v, same, buttonMoves());
  if (r && r.btn && isLocked()){ toast(t('lockedToast')); testStage(true); return 'locked'; }   /* armed: the buttons do nothing, as on the radio */
  if (r && r.btn){ const p = S.page; if (!r.btn.isF) S.page = r.btn.page; press(r.btn.n, r.btn.isF, 'slider'); S.page = p; toast(t('tBtn', {ch:'CH' + (ch + 1), txt:r.btn.txt, where:r.btn.isF ? 'Footer' : t('lkPage', {n:r.btn.page + 1})})); }
  else if (r === 'forced') toast(t('tForced', {ch:'CH' + (ch + 1), v:Math.round(v)}));
  testNow(); if (!MV.on && !S.slide) refresh('stage'); return r;
}
function testSlide(k, x){
  S.slideTo = x; if (S.sliding) return; S.sliding = true;
  requestAnimationFrame(() => { S.sliding = false; const cell = S.cfg && S.cfg.status && S.cfg.status.cells[k]; if (!cell) return; testGo(cell.ch - 1, S.slideTo, (a, b) => U.nearestVal(cell, a) === U.nearestVal(cell, b)); });
}
/* arrow keys on a slider: the next value of the cell */
function testCell(k, d){ const cell = S.cfg.status.cells[k], vs = cell.vals.map(q => +q.v).sort((a, b) => a - b), now = +U.nearestVal(cell, S.sim.st[k] || 0).v, i = vs.indexOf(now) + d; if (i >= 0 && i < vs.length) testGo(cell.ch - 1, vs[i], (a, b) => U.nearestVal(cell, a) === U.nearestVal(cell, b)); }
/* the switch that shows the Footer menu is held (its padlock closed on the Model page) or let go */
function testFooter(on, still){
  if (!linked()){ S.footerShow = on; if (!still) refresh('all'); return; }
  const L2 = footList(); S.footForce = false;
  if (on){ const x = L2.find(n => /^!?S/i.test(n) && Test.canSet(n)) || L2.find(n => Test.canSet(n)); if (!x || !Test.setOn(x, true)) S.footForce = true; }
  else { for (const n of L2) if (Test.isOn(n)) Test.setOn(n, false); const left = L2.find(n => Test.isOn(n)); if (left) toast(t('tHeld', {sw:left})); }
  if (S.mode === 'edit' && !MV.on) tQuiet = true;   /* EDITION looks at the menu: nothing is announced */
  testNow(); if (!still && !MV.on) refresh('all');
}
/* the switch that cuts the announcements (MUTE) */
function testAudio(on){
  const mt = S.cfg && U.gval(S.cfg, 'MUTE');
  if (mt && linked()){ S.muteForce = false; if (Test.isOn(mt) === on && !Test.setOn(mt, !on) && !on) S.muteForce = true; if (on && Test.isOn(mt)) toast(t('tHeld', {sw:mt})); testNow(); }
  else { S.muted = !on; } if (S.muted) Snd.stop(); testToggles();
}
/* a switch of the touch top bar, touched here to see both states: the control of the model moves */
function testZone(i){
  const z = S.cfg.topbar && S.cfg.topbar.zones[i], sw = z && z.f[2];
  if (linked() && Test.named(sw)){ if (Test.canSet(sw)){ Test.setOn(sw, !Test.isOn(sw)); testNow(); } else toast(t('tFollows', {sw})); return; }
  S.sim.zoneOff = S.sim.zoneOff || {}; S.sim.zoneOff[i] = !S.sim.zoneOff[i]; drawMain();
}
/* as when the radio is switched on: buttons, controls, channels, on both pages */
function testReset(){
  TELEUI.reset(); USB.reset();
  pend.clear(); Snd.stop(); BIP.reset(); S.footForce = S.muteForce = false; tNav = null; tGv = tSix = undefined; if (S.cfg) simReset();
  if (tStale) testLoad(); if (Test.sim){ Test.reset(); STICKUI.reset(); LUAUI.reset(); tQuiet = true; for (let k = 0; k < 4; k++) testTurn(12, true); testShow(); }
  toast(t('simReset')); if (S.cfg && !MV.on) refresh('stage'); testRun();
}
/* ---------- the sticks with their ring of LEDs, on the two pages: they show and move the same sticks as the sliders of
   the Model page; the LEDs are lit by the Lua scripts of the special functions "RGB leds" (led.js), those of the SD card
   of the set, else those EdgeTX ships ---------- */
/* the loudspeaker of the two pages: grey, it lights up at each beep of the radio, once per beep. The beeps are those of
   the model under test (modelsim.js, compared with the firmware): trims, sticks at the centre, mix warnings, timers, Play
   sound. When the SD card has the voice file of an event (SYSTEM/midtrim.wav…), the radio says it instead: so does the test */
const BIP = (() => {
let timers = [], until = 0, busy = 0, last = '', card = {key:'', has:new Map()};
const radio = () => Test.sim ? Test.sim.model.beep : {mode:0, len:0, pitch:0};
const FILES = ['midtrim', 'mintrim', 'maxtrim', 'midstck1', 'midstck2', 'midstck3', 'midstck4', 'midpot1', 'midpot2', 'midslid1', 'midslid2', 'midslid3', 'midslid4', 'mixwarn1', 'mixwarn2', 'mixwarn3', 'timovr1', 'timovr2', 'timovr3', 'minute0', 'minute1'];
const sysPath = (n) => '/SOUNDS/' + radioVoice() + '/SYSTEM/' + n + '.wav';
/* which of these files the card has: read once per card and language, in the background */
function look(){
  const key = Struct.ok() ? Struct.name + '|' + Struct.count + '|' + radioVoice() : ''; if (card.key === key) return; const c = card = {key, has:new Map()}; if (!key) return;
  (async () => { for (const n of FILES) try { const f = await Struct.file(sysPath(n)); if (card !== c) return; if (f) c.has.set(n, true); } catch (e) {} })();
}
const all = () => document.querySelectorAll('[data-bip]');
const lit = (on) => all().forEach(e => e.classList.toggle('lit', on));
function clear(){ timers.forEach(clearTimeout); timers = []; until = 0; lit(false); }
/* one flash per beep. While flashes are still running, those of a new beep follow them (a trim kept pressed: never a steady light) */
function light(pl){
  const fl = BEEPS.flashes(pl), now = performance.now(); if (!fl.length) return; const from = Math.max(now, until); if (from - now > (pl.now ? 120 : 700)) return;   /* never far behind the sound */
  const d = from - now; for (const f of fl){ timers.push(setTimeout(() => lit(true), d + f.at), setTimeout(() => lit(false), d + f.at + f.len)); }
  const z = fl[fl.length - 1]; until = from + z.at + z.len + BEEPS.OFF; if (timers.length > 200) timers = timers.slice(-60);
}
const trimName = (i) => { const m = Test.sim ? Test.sim.model.stickMode : 1, k = i > 3 ? i + 1 : TESTER.TRIMPOS.findIndex(r => r[Math.min(m, 3)] === i) + 1; return 'T' + k + (i < 4 ? ' (' + ['Rud', 'Ele', 'Thr', 'Ail'][i] + ')' : ''); };
const leverName = (i) => { const M = Test.sim.model; if (i < 4) return ['Rud', 'Ele', 'Thr', 'Ail'].find(n => Test.sim.stickIndex(n) === i); return MODELREAD.potLabel(STICKUI.board(), M.pots[i - 4]); };
function why(b){
  const M = Test.sim.model, tm = (i) => M.timers[i].name || t('mvGTmr', {n:i + 1});
  switch (b.id){
    case 'trim': return t('bwTrim', {n:trimName(b.n), v:b.v}); case 'trimMid': return t('bwMid', {n:trimName(b.n)}); case 'trimMin': case 'trimMax': return t('bwEnd', {n:trimName(b.n)});
    case 'centre': return t('bwMid', {n:leverName(b.n)});
    case 'mixWarn': return t('bwMix', {n:b.n, ch:b.by.map(([c, n]) => 'CH' + c + (n ? ' ' + n : '')).join(', ')});
    case 'timerEnd': return t('bwTimer', {n:tm(b.n)}); case 'countdown': return t('bwCount', {n:tm(b.n), v:b.v});
    case 'sf': return (b.list === 'radio' ? 'GF' : 'SF') + (b.n + 1) + ' · Play sound ' + b.name;
  }
  return '';
}
const title = () => { const m = radio().mode; return (m === -2 ? t('bipQuiet') : m === -1 ? t('bipAlarms') : t('bipTip')) + '\n' + (last ? t('bipLast', {w:last}) : t('bipNone')); };
function paint(){ const off = radio().mode < 0, tx = title(); all().forEach(e => { e.classList.toggle('off', off); if (e.title !== tx) e.title = tx; }); }
function count(pl){ const n = pl.list.length; return n === 1 ? t('bip1') : t('bipN', {n}); }
/* the beeps of the last cycles: heard, shown, and told in the tip */
function take(l, quiet){
  look(); if (quiet || !l.length){ paint.k !== radio().mode && (paint.k = radio().mode, paint()); return; }
  for (const b of l){
    if (b.say !== undefined){ const n = '/SOUNDS/' + radioVoice() + '/SYSTEM/' + String(b.say).padStart(4, '0') + '.wav'; Snd.play({path:n, num:b.say, lang:voiceLang()}); continue; }
    if (b.id === 'minute'){ const m = Math.abs(b.min); if (m && m < 100){ Snd.play({path:'/SOUNDS/' + radioVoice() + '/SYSTEM/' + String(m).padStart(4, '0') + '.wav', num:m, lang:voiceLang()}); const u = m > 1 ? 'minute1' : 'minute0'; if (card.has.get(u)) Snd.play({path:sysPath(u)}); } continue; }
    if (b.file && card.has.get(b.file)){ Snd.play({path:sysPath(b.file)}); continue; }
    const pl = BEEPS.plan(b.tones, {len:radio().len, pitch:radio().pitch}); if (!pl.list.length) continue;
    if (pl.now && performance.now() < busy) continue;   /* PLAY_NOW: at once, dropped while another one is playing */
    last = why(b) + ' (' + count(pl) + ')';
    if (pl.now){ busy = performance.now() + pl.ms; Snd.tone(pl); light(pl); }
    else if (USB.silent()) light(pl); else if (P.sounds && Snd.ready()) Snd.play({plan:pl}); else light(pl);
  }
  paint();
}
const button = (ghost) => h('div', {class:'togrow up bipw' + (ghost ? ' ghostslot' : ''), 'aria-hidden':ghost ? 'true' : null, inert:ghost ? '' : null},
  h('button', {type:'button', class:'bip' + (radio().mode < 0 ? ' off' : ''), 'data-bip':'1', title:title(), 'aria-label':t('bips'), svg:SVG.bip, on:{click:() => toast(title())}}), h('span', {text:t('bips')}));
return {take, light, button, lever:leverName, reset:() => { clear(); busy = 0; last = ''; paint(); }, clear, silent:() => radio().mode === -2, get last(){ return last; }, card:() => card};
})();
const STICKUI = (() => {
const E = LEDS.create(LEDDATA, x => LUAUI.heard(x)), calm = matchMedia('(prefers-reduced-motion: reduce)'), texts = new Map();
let timer = 0, last = 0, clock = 0, sig = '', seq = 0, next = 0, simNow = null, noteTx = '';
const board = () => (boardOf(radioOut() || '') || radioDef().board || '').toLowerCase(), shown = () => { const b = board(); return radioOfBoard(b) || !b ? radioDef().board : b; }, lay = () => LEDS.LAYOUT[shown()] || null;   /* the LEDs are those of the radio drawn, which may not be the one of the files */
/* the Buttons page shows the rings when the radio has LEDs around its sticks and a function that lights them */
let want = false; const wanted = () => tStale ? want : (want = tLinked && !!Test.sim && !!lay() && LEDS.functions(Test.sim).length > 0);   /* not read again yet: as before */
/* a script: in the set, on the SD card, else in EdgeTX when the card has no folder of LED scripts at all; null: missing */
async function read(name){
  const p = '/SCRIPTS/RGBLED/' + name + '.lua', x = W.extra.get(p.toLowerCase()); if (x) return dec8(x.data);
  const own = Object.keys(LEDDATA.scripts).find(k => k.toLowerCase() === name.toLowerCase()), src = srcStruct();
  if (src) try { const b = await src.read(p); if (b) return dec8(b); if ((await src.list('/SCRIPTS/RGBLED')).some(f => /\.lua$/i.test(f))) return null; } catch (e) {}
  return own ? LEDDATA.scripts[own] : null;
}
/* the scripts follow the radio under test: started again only when their functions, or the radio, are not the same */
function follow(){
  const sim = Test.sim; if (sim === simNow && sig) return; simNow = sim; if (!sim || !lay()){ E.drop(); sig = '-'; note(); return; }
  const list = LEDS.functions(sim), s2 = JSON.stringify([shown(), semverOf(Test.text), list]); if (s2 === sig){ E.follow(sim); return; } sig = s2;
  const my = ++seq, go = () => { E.load(sim, shown(), n => texts.get(n), true, semverOf(Test.text), Object.assign(LUAUI.opts(), {mixes:LUAUI.mixes()})); last = performance.now() - 50; note(); run(); }, need = [...new Set(list.map(f => f.name))].filter(n => !texts.has(n));
  if (!need.length){ go(); return; }
  Promise.all(need.map(async n => [n, await read(n)])).then(l => { for (const [n, x] of l) texts.set(n, x); if (my === seq && Test.sim === sim) go(); else { sig = ''; simNow = null; run(); } });
}
/* as when the radio is switched on: LEDs off, scripts read again and started again */
function reset(){ seq++; sig = ''; simNow = null; texts.clear(); E.drop(); for (const c of Object.values(made)) c._ring = null; }
const cvs = () => [...document.querySelectorAll('canvas[data-gim]')].filter(c => c.clientWidth && c._off !== true);
/* where a stick is: left horizontal, left vertical, right vertical, right horizontal, in the order of the radio */
const AX = {l:[0, 1], r:[3, 2]}, pos = (side) => AX[side].map(i => Test.sim.analog(i) / 1024);
function paint(){
  if (!Test.sim) return; const L = lay(), now = performance.now(), still = now < next; let lit = false;
  for (const c of cvs()){ const r = c._ring; if (!still && r && r.rev !== E.rev) lit = true; if (RINGS.paint(c, c.dataset.gim, L, E.led, still && r ? r.rev : E.rev, pos(c.dataset.gim))) name(c); }
  /* the light takes one sixth of the time at most: a slow device shows fewer pictures of it, the scripts keep their speed.
     Fewer animations asked for on the device: one picture a second */
  if (lit){ const end = performance.now(); next = calm.matches ? now + 1000 : end + (end - now) * 5 - 25; }
}
/* the position in words, for the pointer and for screen readers */
function name(c){ const s = c.dataset.gim, tx = t(s === 'l' ? 'gimLeft' : 'gimRight') + ' : ' + AX[s].map(i => axis(i) + ' ' + Math.round(Test.sim.analog(i) / 10.24) + ' %').join(', '); c.setAttribute('aria-label', tx); c.title = tx + '\n' + t('gimTip'); }
const axis = (i) => ['Rud', 'Ele', 'Thr', 'Ail'].find(n => Test.sim.stickIndex(n) === i);
function tick(){
  timer = 0; if (!testing() || !E.active || !cvs().length) return; let k = 0;
  while (performance.now() - last >= 50 && k < 4){ last += 50; clock += 5; E.cycle(clock); k++; } if (performance.now() - last >= 50) last = performance.now();   /* 20 cycles a second, as the radio */
  paint(); if (E.errors.length || E.missing.length) note();
  timer = setTimeout(tick, Math.max(10, 50 - (performance.now() - last)));
}
/* called whenever the test shows something new: does nothing while nothing has moved */
function run(){ if (!Test.sim || !testing()) return; if (!MV.on && wanted() !== !!$('#simbar .simgim')){ renderSim(); return; } if (!document.querySelector('canvas[data-gim]')) return; follow(); paint(); if (!timer && E.active){ last = performance.now() - 50; timer = setTimeout(tick, 0); } }
/* what the radio would say: a script not on the card, a script that stops */
function note(){
  const l = E.missing.map(n => t('ledMissing', {s:n + '.lua'})).concat(E.errors.map(e => t(/CPU limit/.test(e.msg) ? 'ledLong' : /attempt to call a nil value \(global/.test(e.msg) ? 'ledCall' : 'ledError', {s:e.name + '.lua', e:e.msg.replace(/^.*?\.lua:/, ''), f:(/global '(\w+)'/.exec(e.msg) || [])[1] || ''})));
  noteTx = l.join('\n'); for (const p of document.querySelectorAll('[data-gimnote]')) if (p.textContent !== noteTx){ p.textContent = noteTx; p.hidden = !noteTx; }
}
const noteEl = () => h('p', {class:'hint warn gimnote', 'data-gimnote':'1', hidden:!noteTx, text:noteTx});
const io = new IntersectionObserver((l) => { for (const e of l) e.target._off = !e.isIntersecting; if (l.some(e => e.isIntersecting)) run(); }, {rootMargin:'80px'});
/* one stick: dragged to the ring, it is at the end of its travel; two clicks or two taps: back to the centre. The same
   canvas is used again when the page is built again: nothing is computed twice */
const made = {};
function make(side, cls){
  const had = made[side + cls]; if (had){ if (had._ring) had._ring.at = ''; return had; }
  const c = made[side + cls] = h('canvas', {class:'gim ' + cls, 'data-gim':side, role:'img', 'aria-label':t(side === 'l' ? 'gimLeft' : 'gimRight')}); let tap = 0, to = null, raf = 0;
  const put = () => { raf = 0; if (!to || !Test.sim) return; AX[side].forEach((i, k) => { const v = Math.max(-100, Math.min(100, Math.round(to[k] * 100))), p = Math.abs(v) < 5 ? 0 : v; Test.sim.setAnalog(i, p * 10.24); const n = axis(i); if (n) Test.ui.sticks[n] = p; }); testNow(); };
  const move = (e) => { const r = c.getBoundingClientRect(), R = r.width / 2 * (lay() ? .7 : .86) * .94; to = [(e.clientX - r.left - r.width / 2) / R, -(e.clientY - r.top - r.height / 2) / R]; if (!raf) raf = requestAnimationFrame(put); };
  c.addEventListener('pointerdown', (e) => { if (e.button > 0) return; e.preventDefault(); if (e.timeStamp - tap < 350){ tap = 0; to = [0, 0]; put(); return; } tap = e.timeStamp; try { c.setPointerCapture(e.pointerId); } catch (x) {} c.classList.add('held'); move(e); });
  c.addEventListener('pointermove', (e) => { if (c.classList.contains('held')) move(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(n, () => c.classList.remove('held'));
  c.addEventListener('contextmenu', (e) => e.preventDefault()); io.observe(c); return c;
}
return {make, run, reset, wanted, noteEl, board, lay, engine:E};
})();
/* ---------- the Lua scripts of the model, whoever wrote them (luafn.js): run by the TEST as on the radio, and read by the "Connect" part,
   which shows what each position of a control makes them say. A script is read once: what was found is kept with its text ---------- */
const LUAUI = (() => {
const texts = new Map(), found = new Map(), E = LUAFN.live(LEDDATA, heard); let sig = '', seq = 0, simNow = null, job = null, place = '', rev = 0, first = true, noteTx = '';
const VER = 4, hash = (s) => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++){ const c = s.charCodeAt(i); a = (a * 33) ^ c; b = (b * 33) ^ c; } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + s.length.toString(36); };
const objOf = (tx) => { if (!/^scriptsData:/m.test(tx || '')) return null; try { return ETXYAML.obj(ETXYAML.parse(tx).root); } catch (e) { return null; } };
const listOf = (sim, tx) => LUAFN.scripts(sim, LUAFN.mixScripts(objOf(tx)));
/* a file of the card: in the files of the set, else in the place of work. null: absent */
async function read(p){ const x = W.extra.get(p.toLowerCase()); if (x) return dec8(x.data); const src = srcStruct(); if (!src) return null; try { const b = await src.read(p); return b && b.length < 400000 ? dec8(b) : null; } catch (e) { return null; } }
const need = async (l) => { for (const p of l) if (!texts.has(p)) texts.set(p, await read(p)); };
const file = (p) => { p = String(p); if (p[0] !== '/') p = '/' + p; return texts.has(p) ? texts.get(p) : undefined; };
const swNames = () => Test.sim ? Test.sim.model.swNames : [];
const shm = new Array(16).fill(0);   /* the 16 shared variables: the same for all the scripts of the radio */
const opts = () => { const o = {file, lang:radioVoice(), version:semverOf(Test.text), board:STICKUI.board(), trims:((RADIOART.LAY[S.radio] || {}).trims || {}).t5 ? 6 : 4, date:() => new Date(), shm}; return o; };
/* what a script does, heard in the test */
function heard(x){
  if (BIP.silent()) return; const lang = voiceDirOf();
  if (x.k === 'file') Snd.play({path:/\.wav$/i.test(x.v) ? x.v : x.v + '.wav'});
  else if (x.k === 'num' || x.k === 'dur') Snd.play({path:Number.isInteger(x.v) && x.v >= 0 ? '/SOUNDS/' + radioVoice() + '/SYSTEM/' + String(x.v).padStart(4, '0') + '.wav' : '/-', num:x.v, lang});
  else if (x.k === 'tone'){ const pl = BEEPS.plan([[x.v || 1000, x.n || 100, 0, 0, 0]], {}); if (pl.list.length){ if (P.sounds && Snd.ready()) Snd.play({plan:pl}); else BIP.light(pl); } }
  else if (x.k === 'hush') Snd.stop();
}
const voiceDirOf = () => ({jp:'ja', cn:'zh', cz:'cs', se:'sv'}[radioVoice()] || radioVoice());
/* the scripts follow the radio under test: started again only when they, or what runs them, are not the same */
function follow(){
  const sim = Test.sim; if (sim === simNow && sig) return; simNow = sim; if (!sim){ E.drop(); sig = '-'; return; }
  const where = Struct.name + '|' + (Struct.ok() ? 1 : 0) + '|' + [...W.extra.keys()].filter(k => /^\/scripts\//.test(k)).length; if (where !== place){ place = where; texts.clear(); }
  const l = listOf(sim, Test.text), s2 = JSON.stringify([place, semverOf(Test.text), l]); if (s2 === sig){ E.follow(sim); return; } sig = s2; const my = ++seq; if (!l.length){ E.drop(); note(); return; }
  const start = (k) => { E.load(sim, l.map(x => Object.assign({}, x, {code:texts.get(x.path)})), opts()); const w = E.wants.filter(p => !texts.has(p)); if (w.length && k < 4){ need(w).then(() => { if (my === seq) start(k + 1); }); return; } note(); rev++; if (typeof MV !== 'undefined' && MV.on) MV.paintLive(); }, l0 = l.map(x => x.path);
  if (l0.every(p => texts.has(p))) start(0); else need(l0).then(() => { if (my === seq && Test.sim === sim) start(0); else { sig = ''; simNow = null; } });
}
function step(n, quiet){ follow(); if (E.on) E.step(n, quiet); if (E.list.some(q => q.err && !q.told)){ E.list.forEach(q => { if (q.err) q.told = true; }); note(); } }
/* started again with the radio; read again too, a script may have been changed on the card */
function reset(){ seq++; sig = ''; simNow = null; texts.clear(); E.drop(); rev++; }
const errText = (e, name) => /CPU limit/.test(e) ? t('luaLong', {s:name}) : /attempt to call a nil value \(global/.test(e) ? t('ledCall', {s:name, e:e.replace(/^.*?\.lua:/, ''), f:(/global '(\w+)'/.exec(e) || [])[1] || ''}) : t('luaErr', {s:name, e:e.replace(/^.*?\.lua:/, '')});
const missing = (q) => q.over ? t('luaOver', {s:q.name + '.lua'}) : t(srcStruct() ? 'luaMissing' : 'luaNoStruct', {s:q.path});
function note(){ const l = E.list.filter(q => q.missing || q.over || q.err).map(q => q.missing || q.over ? missing(q) : errText(q.err, q.name + '.lua')), ok = [...new Set(E.list.filter(q => q.s && !q.err).map(q => q.name))]; noteTx = (ok.length ? [t('luaOn', {l:ok.join(', ')})] : []).concat(l).join('\n'); for (const p of document.querySelectorAll('[data-luanote]')){ p.textContent = noteTx; p.hidden = !noteTx; } }
const noteEl = () => h('p', {class:'hint luanote', 'data-luanote':'1', hidden:!noteTx, text:noteTx});
/* what the scripts do, for the "Connect" part. ctls: the controls of the radio; then: called when something more is known.
   → [{name, path, kind, sfs:[n], state:'wait' | 'ok' | 'absent' | 'fault', why, res}] */
function view(ctls, then){
  follow(); const l = Test.sim ? listOf(Test.sim, Test.text) : [], by = new Map(); for (const x of l){ const k = x.kind === 'mix' ? 'm' + x.i : x.path; const q = by.get(k); if (q){ q.sfs.push([x.kind, x.i]); continue; } by.set(k, {name:x.name, path:x.path, kind:x.kind === 'mix' ? 'mix' : 'sf', inputs:x.inputs, sfs:[[x.kind, x.i]], label:x.label, over:x.over, state:'wait', why:'', res:null}); }
  const out = [...by.values()], cs = LUAFN.controls(ctls, STICKUI.board()), cSig = JSON.stringify(cs.map(c => c.pos.map(p => p[0]))); let more = false;
  for (const q of out){ if (q.over){ q.state = 'fault'; q.why = missing(q); continue; } const tx = texts.get(q.path); if (tx === undefined){ more = true; continue; } if (tx === null){ q.state = 'absent'; q.why = missing(q); continue; }
    const key = VER + hash(tx + cSig + JSON.stringify(q.inputs || 0) + radioVoice()); let r = found.get(key); if (!r){ const m = ls.get('etxm.lua', []).find(z => z[0] === key); if (m){ r = m[1]; found.set(key, r); } } if (r && r.mdl && r.of !== of()) r = null; if (!r){ more = true; q.job = {key, tx, cs, q}; continue; }
    q.res = r; q.state = r.err ? 'fault' : 'ok'; if (r.err) q.why = errText(r.err, q.name + '.lua'); }
  if (more) work(out, then); return out;
}
/* the model and the settings an analysis was made with */
let ofT = null, ofR = null, ofH = ''; const of = () => { const a = Test.text, b = Test.radioText; if (a !== ofT || b !== ofR){ ofT = a; ofR = b; ofH = hash((a || '') + '|' + (b || '')); } return ofH; };
/* the model as the script sees it, with the outputs of the mix scripts */
const seen = () => { const m = LUAFN.mdlOf(Test.sim, opts(), true); E.list.forEach(q => { if (q.kind === 'mix' && q.s && !q.err) m.outs(q.i, q.outs); }); return m; };
/* a script not known yet is run in the gaps, a few milliseconds at a time */
function work(out, then){
  if (job){ job.then = then; return; } const me = job = {then}; const next = async () => {
    try { const l0 = out.map(q => q.path).filter(p => !texts.has(p)); if (l0.length){ await need(l0); if (job === me) job = null; me.then(); return; }
      for (const q of out) if (q.job){ const {key, tx, cs} = q.job, mh = of(); let r = null; for (let k = 0; k < 5; k++){ const g = LUAFN.scan(LEDDATA, tx, q.name, cs, Object.assign(opts(), {mdl:seen(), date:null, shm:null, mix:q.kind === 'mix' ? q.inputs : null, now:() => performance.now(), budget:60000})); let x; do { const t0 = performance.now(); do x = g.next(); while (!x.done && performance.now() - t0 < 10); await new Promise(z => setTimeout(z, 4)); } while (!x.done); r = x.value; r.of = mh; const w = r.wants.filter(p => !texts.has(p)); if (!w.length) break; await need(w); }
          found.set(key, r); if (!r.part) ls.set('etxm.lua', ls.get('etxm.lua', []).filter(z => z[0] !== key).slice(-19).concat([[key, r]])); }
    } catch (e) { logError('Lua : ' + ((e && e.message) || e)); out.forEach(q => { if (q.job && !found.has(q.job.key)) found.set(q.job.key, {err:String((e && e.message) || e), ev:[], reads:[], other:[], files:[], idle:[], start:[], outs:[], wants:[]}); }); }
    if (job === me) job = null; rev++; me.then(); }; setTimeout(next, 30);
}
return {heard, opts, mixes:() => LUAFN.mixScripts(objOf(Test.text)), step, reset, view, noteEl, read, note, get rev(){ return rev; }, get engine(){ return E; }, get busy(){ return !!job; }, texts, found};
})();
/* ---------- the real radio, plugged in "USB Joystick (HID)" mode, drives the test of the two pages (follow.js). The
   editor plays its sounds as in any test, except while it catches up with the radio just plugged in. What the radio does not send stays in the hand of the
   user here: the page shown, the Footer menu, the sound cut, the trims, the buttons that change no channel received ---------- */
const USB = (() => {
const can = typeof navigator.getGamepads === 'function', reader = FOLLOW.pad();
const F = FOLLOW.create(Test, {moves:() => tLinked && S.cfg && S.sim ? buttonMoves(true).sort((a, b) => a.other - b.other) : null, press:pressFor, locked:() => tLinked && asModel(isLocked), armCh:() => { const a = tLinked && armSpec(); return a ? a.ch - 1 : -1; }});
let on = false, off = false, state = 'off', live = false, busy = false, name = '', kind = '', got = [], back = null, sig = '', told = 0, denied = false, raw = '', mute = new Set(), muteKey = '', muteT = 0, late = 0, calm = 0;
const pads = () => { denied = false; try { return can ? [...navigator.getGamepads()] : []; } catch (e) { denied = true; return []; } };   /* a page shown inside another one may not be allowed to read a gamepad */
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
/* armed or not in the model itself: the value received may be shown before its switches are found, and the buttons still answer then */
function asModel(f){ const a = armSpec(), w = S.armed; if (a) S.armed = armedAt(a, Test.sim.state().out[a.ch - 1] / 10.24); try { return f(); } finally { S.armed = w; } }
/* a button found from the channels: its page is the one the radio shows */
function pressFor(b){ const sec = b.isF ? S.cfg && S.cfg.footer : S.cfg && S.cfg.pages[b.page]; if (!sec || !sec.btn[b.n]) return; const turn = !b.isF && b.page !== S.page; busy = true; try { if (turn){ S.page = b.page; if (S.view !== 'page') S.view = 'page'; S.sel = null; } asModel(() => press(b.n, b.isF, 'slider')); } finally { busy = false; } if (turn) refresh('all'); }
const keep = () => { back = {n:F.count(), sim:Test.sim, s:Test.sim.save(), secs:S.sim ? JSON.stringify(S.sim.secs) : null, ui:JSON.stringify(Test.ui)}; };
function put(){ Test.sim.restore(back.s); if (back.secs && S.sim) S.sim.secs = JSON.parse(back.secs); const u = JSON.parse(back.ui); for (const k of ['sticks', 'pots', 'lock']) Test.ui[k] = u[k]; }
/* moved here while the radio drives: kept when the radio does not say otherwise */
function hand(){
  if (!live || busy || !back || back.sim !== Test.sim || F.settled() <= back.n) return;
  put(); const now = Date.now(); if (now - told > 4000){ told = now; toast(t('usbHas', {name})); } if (!MV.on) setTimeout(() => refresh('stage'), 0);
}
function set(st){ if (st === state) return; const was = live; state = st; live = st === 'live'; if (was && !live){ F.reset(); back = null; mute = new Set(); muteKey = ''; marks(); } if (live && !was){ F.reset(); Snd.stop(); catchUp(); } }
/* the switches and the buttons already moved on the radio when it is plugged in are found one after the other: nothing is announced for them,
   until all is explained and the model has had the time to follow (a logical switch looks every 100 ms) */
function catchUp(){ late = performance.now(); calm = 0; pend.clear(); }
function caughtUp(now){ if (!F.calm()) calm = 0; else if (!calm) calm = now; if ((calm && now - calm > 300) || now - late > 6000){ late = 0; pend.clear(); } }
/* tried on the model under test: whole, or the model is left as it was */
function whole(f){ const m = Test.sim, s = m.save(); try { f(); } catch (e){ if (Test.sim === m) m.restore(s); throw e; } }
function tick(){
  const g = FOLLOW.find(pads()); if (g && !on && !off){ on = true; toast(t('usbFound', {name:FOLLOW.nameOf(g)})); }
  if (!on){ set('off'); paint(); return; }
  if (!Test.sim || (!MV.on && !tLinked)){ set('nomodel'); paint(); return; }
  if (!g){ set(ios ? 'ios' : denied ? 'denied' : 'wait'); reader.reset(); paint(); return; }
  raw = g.id + ' · ' + g.axes.length + ' axes · ' + g.buttons.length + ' buttons';
  name = FOLLOW.nameOf(g); const r = reader.read(g); kind = r.kind; got = reader.reach(g);
  if (kind === 'few') set('few'); else if (kind === 'other') set('other'); else if (r.ch) set('live'); else if (state !== 'live') set('still');
  if (live) whole(() => { const now = performance.now(); if (r.ch) F.feed(r.ch, now); if (F.run(now)) tMoved = Date.now(); if (late) caughtUp(now); keep(); muted(); if (!late && F.learn(got)) marks(); });
  paint();
}
/* the buttons that the radio cannot tell from the others: computed again when a button, the page or the model changes */
function muted(){
  if (!tLinked || !S.sim) return; const k = JSON.stringify([S.page, Object.values(S.sim.secs).map(x => x.act), F.want.map(w => w !== null)]); if ((k === muteKey && mute.sim === Test.sim) || muteT) return;
  muteT = setTimeout(() => safe(() => { muteT = 0; if (!live || !Test.sim || !S.cfg || !S.sim) return; muteKey = k; whole(() => {
    const c = S.cfg, l = buttonMoves(true), m = F.mute(l, got), next = new Set(), key = (b) => (b.isF ? 'footer' : 'p' + b.page) + ':' + b.n, grp = new Map();
    for (const [b, x] of m.list){ if (b.role !== 'RADIO'){ if (x === m.now) next.add(key(b)); continue; } const id = (b.isF ? 'f' : b.page) + '|' + b.gi; if (!grp.has(id)) grp.set(id, [[null, m.now, b]]); grp.get(id).push([b, x, b]); }
    for (const a of grp.values()) for (const [b, x, o] of a) if (a.filter(q => q[1] === x).length > 1){ if (b) next.add(key(b)); else { const sec = o.isF ? c.footer : c.pages[o.page], st = S.sim.secs[o.isF ? 'footer' : 'p' + o.page]; for (const n of sec.groups[o.gi].sws) if (st.act[n]) next.add(key(Object.assign({}, o, {n}))); } }
    /* no output at all: nothing to send */
    c.pages.map((p, i) => [p, 'p' + i, false]).concat(c.footer ? [[c.footer, 'footer', true]] : []).forEach(([sec, k2, isF]) => { for (let n = 1; n <= 6; n++){ const b = sec.btn[n]; if (b && b.kind === 'def' && !lsigOf(b)) next.add(k2 + ':' + n); } });
    next.sim = Test.sim; const same = next.size === mute.size && [...next].every(x => mute.has(x)); mute = next; if (!same){ marks(); sig = ''; paint(); } }); }), 60);
}
const mutes = (sec, n) => live && mute.has(sec + ':' + n);
/* what the radio tells of a control of the model, in a few words; nothing when it tells everything */
const SAY = {step:(x) => t('usbStep', {v:x.cut.map(v => (v < 0 ? '−' : '') + Math.abs(v) + ' %').join(', '), ch:cl(x.ch)}), part:(x) => t('usbPart', {l:x.same.map(l => l.join(t('usbAnd'))).join(', ')}), with:(x) => t('usbWith', {l:x.w.map(i => Test.sim.model.swNames[i]).join(', ')}), rare:() => t('usbRare'), none:() => t('usbNone')};
const say = (k, i) => { if (k === 'trims') return live ? t('usbTrim') : ''; const x = live && F.controls && F.controls.find(q => q.k === k && q.i === i); return x && SAY[x.how] ? SAY[x.how](x) : ''; };
const ctlName = (x) => x.k === 'sw' ? Test.sim.model.swNames[x.i] : BIP.lever(x.k === 'pot' ? 4 + x.i : x.i);
/* the switches of the Footer menu that the radio tells, and the others */
function footSeen(){ const l = footList().map(s => s.replace(/^!/, '')), sw = (s) => { const n = s.replace(/[_\-^+]$/, ''), i = Test.sim.model.swNames.indexOf(n); return i < 0 ? null : F.controls.find(q => q.k === 'sw' && q.i === i); }, on = (s) => { const x = sw(s); return !!x && (x.how === 'all' || (x.how === 'part' && !x.same.some(g => g.includes({'_':'↓', '-':'−', '^':'↑'}[s.slice(-1)])))); }; return {yes:l.filter(on), no:l.filter(s => !on(s))}; }
function marks(){ for (const e of document.querySelectorAll('[data-kn]')){ const [k, n] = e.dataset.kn.split(':'); e.classList.toggle('nousb', mutes(k, n)); } if (MV.on) MV.paintLive(); }
const cl = (l) => l.map(c => 'CH' + c).join(', ');
function words(){
  const say = {wait:'usbWait', still:'usbStill', few:'usbFew', other:'usbOther', ios:'usbIos', nomodel:'usbNoModel', denied:'usbDenied'}[state]; if (!live) return {main:state === 'pause' ? t('usbLive', {name}) : say ? t(say, {name, url:PROJECT_SITE.replace(/^https:\/\/|\/$/g, '')}) : '', more:[]};
  const s2 = F.status(), g = s2.last, more = [], here = tLinked && [...mute].some(x => x.startsWith((tFoot ? 'footer' : 'p' + S.page) + ':'));
  if (s2.missing.length) more.push(['warn', t('usbMissing', {l:cl(s2.missing)})]);
  if (s2.forced.length) more.push(['warn', t('usbForced', {l:cl(s2.forced), m:(MV.getSet() || {}).name || ''})]);
  if (here) more.push(['', t('usbMute')]);
  return {main:t('usbLive', {name}) + (g ? ' · ' + t('usbLast', {g:g.btn ? g.btn.txt + (g.btn.isF ? ' (Footer)' : ' (' + t('lkPage', {n:g.btn.page + 1}) + ')') : g.pot !== undefined ? BIP.lever(4 + g.pot) + (g.v < 0 ? ' ↓' : g.v > 0 ? ' ↑' : ' −') : g.moves.join(' + '), ch:'CH' + g.ch}) : ''), more};
}
function fill(e){
  const w = words(); e.hidden = state === 'off'; e.classList.toggle('live', live || state === 'pause');
  e.replaceChildren(h('div', {class:'usbmain'}, h('i', {class:'dot', 'aria-hidden':'true'}), h('span', {text:w.main, title:live ? w.main : null}), h('button', {class:'linkbtn', type:'button', text:t(live ? 'usbMore' : 'usbHow'), on:{click:info}})), ...w.more.map(([c, x]) => h('p', {class:c, text:x})));
}
function paint(){ const w = words(), k = state + '|' + JSON.stringify(w); if (k === sig) return; sig = k; document.querySelectorAll('[data-usb]').forEach(fill); testToggles(); }
const line = () => { const e = h('div', {class:'usbline', 'data-usb':'1', role:'status'}); fill(e); return e; };
const button = (ghost) => h('label', {class:'togrow up' + (ghost ? ' ghostslot' : ''), 'aria-hidden':ghost ? 'true' : null, inert:ghost ? '' : null, title:t('usbTip')}, h('input', {type:'checkbox', class:'tog', 'data-tt':'usb', checked:on, on:{change:(e) => { on = e.target.checked; off = !on; if (!on){ set('off'); paint(); testNow(); } else { tick(); reader.reset(); } testRun(); }}}), h('span', {text:t('usb')}));
/* a button in a sentence: its picture by its name */
const nameOf = (b, n) => { const s = plainTxt(b && b.txt).replace(/_(ON|OFF)$/, (x) => /£P£/.test(b.txt) ? '' : x); return {ARROW_L:'◀', ARROW_R:'▶'}[s] || s || 'SW' + n; };
/* the controls of this model: followed, in part, never */
function ctl(){
  if (!live || !F.controls) return null; const l = F.controls.filter(x => !(x.k === 'sw' && tLinked && /^SW[1-6]$/.test(ctlName(x)))), of = (f) => l.filter(f).map(ctlName).join(', '), li = (a, b) => h('li', null, h('b', {text:a + ' : '}), b);
  const no = [of(x => x.how === 'none'), t('usbTrims')].filter(Boolean).join(', '), f = tLinked && S.cfg.footer ? footSeen() : null, nm = (q) => q.map(s => s.replace(/_$/, '')).join(', ');
  return [h('h3', {text:t('usbCtl')}), h('ul', {class:'usbctl'}, li(t('usbAll'), of(x => x.how === 'all') || '—'), l.filter(x => !['all', 'none'].includes(x.how)).map(x => li(ctlName(x), SAY[x.how](x))), li(t('usbNever'), no),
    f ? li(t('footer'), f.yes.length ? t('usbFoot1', {l:nm(f.yes)}) : t('usbFoot0', {l:nm(f.no)})) : null)];
}
/* how to plug it in, what the radio sends, what stays to be done here */
function info(){
  const all = tLinked && live ? [...mute].map(x => x.split(':')).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]) : [], by = new Map(); for (const [k, n] of all){ const sec = k === 'footer' ? S.cfg.footer : S.cfg.pages[+k.slice(1)], b = sec && sec.btn[n], w = k === 'footer' ? 'Footer' : t('lkPage', {n:+k.slice(1) + 1}); by.set(w, (by.get(w) || []).concat(nameOf(b, n))); }
  const cut = got.filter(c => c > 8), gaps = []; for (let c = 9; c <= 32; c++) if (!cut.includes(c)) gaps.push(c);
  const snd = h('input', {type:'checkbox', class:'tog', checked:P.usbSound !== false, on:{change:(e) => { P.usbSound = e.target.checked; savePrefs(); }}});
  return dialog(t('usbTitle'), h('div', {class:'usbinfo'}, h('ol', null, [1, 2, 3].map(i => h('li', {text:t('usbStep' + i)}))), h('p', {class:'usbsafe', text:t('usbSafe')}), h('h3', {text:t('usbSends')}), h('ul', null, h('li', {text:t('usbS1')}), h('li', {text:t('usbS2') + (live && gaps.length ? ' ' + t('usbGaps', {l:gaps.length > 6 ? cl(gaps.filter(c => c < 24)) + ', CH24–CH32' : cl(gaps)}) : '')}), h('li', {text:t('usbS3')})),
    ctl(), by.size ? [h('h3', {text:t('usbNot')}), h('ul', null, [...by].map(([w, l]) => h('li', null, h('b', {text:w + ' : '}), l.join(', '))))] : null, h('label', {class:'togrow'}, snd, h('span', {text:t('usbSound')})), raw && on ? h('p', {class:'hint', text:raw}) : null), [{l:t('close'), v:null, pri:true}], {nolog:true});
}
/* plugged in while a test is shown: seen at once (nothing is asked, nothing is installed) */
if (can){ addEventListener('gamepadconnected', () => { if (!Test.sim || !tLinked) safe(tick); testRun(); }); addEventListener('gamepaddisconnected', () => testRun()); }
return {can, tick, changed:() => { F.drop(); muteKey = ''; }, hand, button, line, mutes, say, info, paint, pause:() => { if (live) set('pause'); },   /* the test is no longer shown: it is taken up again from what the radio sends then */
  about:() => (on ? state : 'off') + (raw ? ' · ' + raw + (live ? ' · CH ' + F.status().known.join(',') : '') : ''),  reset:() => { F.reset(); back = null; if (live) catchUp(); }, silent:() => live && (late > 0 || P.usbSound === false), F, get on(){ return on; }, get live(){ return live; }, get state(){ return state; }};
})();
/* the screen of the radio, drawn in the Model page too */
function testScreen(cv){
  if (!cv || !S.cfg || !tLinked) return; const [Ws, Hs, tb] = RADIO.screen(scr()); if (cv.width !== Ws){ cv.width = Ws; cv.height = Hs + tb; }
  const md = S.mode; S.mode = 'test'; try { paint(cv.getContext('2d'), scr(), S.page, {footer:tFoot, lock:isLocked(), t:performance.now(), modeLabel:true, ph:Math.floor(Date.now() / 500) % 2, popup:S.sim.pop && S.sim.pop.until > Date.now() ? S.sim.pop.txt : null}); } finally { S.mode = md; }
}
/* linked buttons (same outputs, outside any group, on any page or in the Footer menu): one shared state */
const lsigOf = (b) => (b.outs || []).filter(o => /^(L\d{1,2}|GV\d{1,2}=)/.test(o)).map(o => o.replace(/^L0*(\d+)$/, 'L$1').replace(/^GV0*(\d+)=/, 'GV$1=')).sort().join(';');
function linkFollow(b, role, st, n){
  const sig = lsigOf(b); if (!sig) return;
  const c = S.cfg, secs = c.pages.map((p, i) => ({sec:p, key:'p' + i, isF:false}));
  if (c.footer) secs.push({sec:c.footer, key:'footer', isF:true});
  for (const x of secs) for (let k = 1; k <= 6; k++){
    const o = x.sec.btn[k]; if (!o || o === b || o.kind !== 'def' || U.btnRole(x.sec, k, x.isF) !== role || lsigOf(o) !== sig) continue;
    const s2 = S.sim.secs[x.key] || (S.sim.secs[x.key] = {act:{}, until:{}});
    if (role === 'MOMENTARY'){ s2.until = s2.until || {}; s2.until[k] = st.until[n]; }
    else s2.act[k] = st.act[n];
  }
}
/* SIMULATION arrows and keys = the PAGE_PREV / PAGE_NEXT switches. Locked, the trims among them are ignored by
   the radio: if only trims turn the pages (AUTO, T1-…, Ail-…), the arrows do nothing either. */
const TRIM_RE = /^(AUTO|T[1-8][-+]|(RUD|ELE|THR|AIL)[-+])$/i;
function navTrimsOnly(d){
  const v = U.gval(S.cfg, d > 0 ? 'PAGE_NEXT' : 'PAGE_PREV');
  const list = v == null || !String(v).trim() ? ['AUTO'] : String(v).split(/[,\s]+/).filter(Boolean);
  return list.every(x => TRIM_RE.test(x));
}
function navPage(d){
  if (S.mode === 'test' && isLocked() && !U.gval(S.cfg, 'PAGE_COUNTER_GV') && navTrimsOnly(d)){ toast(t('lockedTrims')); return; }
  turnPage(d);
}
function turnPage(d){
  const n = S.cfg.pages.length; if (!n) return; S.page = (S.page + d + n) % n;
  if (S.mode === 'test' && n > 1){
    const pg = S.cfg.pages[S.page], snd = kvGet(pg, 'SOUND');
    if (snd) say('pages', sndPath(snd), undefined, delayOf('ANNOUNCE_PAGE_DELAY', 0.3));
    else if (U.up(U.gval(S.cfg, 'ANNOUNCE_PAGE')) !== 'NO') say('pages', null, S.page + 1, delayOf('ANNOUNCE_PAGE_DELAY', 0.3));
  }
  if (S.view !== 'footer' && S.view !== 'page') S.view = 'page'; if (S.view === 'page') S.sel = null; refresh(S.view === 'page' ? 'all' : 'stage');
}

function setMode(m){
  if (!S.cfg || S.mode === m) return; S.mode = m;
  if (m === 'test'){ S.sel = null; tQuiet = true; if (linked()) testShow(); }
  refresh('all');
}
/* PageUp / PageDown: next page in both modes (in SIMULATION it turns the page like the radio) */
function stepPage(d){
  const n = S.cfg.pages.length; if (!n) return;
  if (S.mode === 'test'){ navPage(d); return; }
  S.view = 'page'; S.page = (S.page + d + n) % n; S.sel = null; refresh('all');
}

/* ---------- comfort: large text ---------- */
function applyComfort(){ document.documentElement.toggleAttribute('data-big', !!P.big); if (S.cfg) setTimeout(() => refresh('all'), 30); }

/* ---------- keyboard shortcuts ---------- */
function showKeys(){
  const rows = [['Ctrl+S', t('kExport')], ['Ctrl+Shift+S', t('kExportAs')], ['Ctrl+O', t('pjMenu')], ['Ctrl+Z / Ctrl+Y', t('kUndo')], ['Ctrl+,', t('kTool')],
    ['E / T', t('kMode')], ['PageUp / PageDown', t('kPage')], ['1 … 6', t('kKeys')], ['← →', t('kArrows')], ['F', t('kFooter')], ['V', t('kCheck')], ['H', t('kHist')], ['Esc', t('kEsc')], ['?', t('kHelp')]];
  dialog(t('keysTitle'), [h('table', {class:'keys'}, rows.map(r => h('tr', null, h('td', null, ...r[0].split(' / ').flatMap((k, i) => [i ? ' / ' : null, h('span', {class:'kbd', text:k})]).filter(Boolean)), h('td', {text:r[1]})))),
    h('p', {class:'hint', text:t('keysMac')})], [{l:t('close'), v:null, pri:true}], {nolog:true});
}

/* ---------- guided tour: three steps, the first time the editor is shown ---------- */
const Tour = {on:false, i:0, steps:[], el:null};
function startTour(force){
  if (!force && Demo.on) return;
  if (Tour.on || !S.cfg) return;
  if (!force && ls.get('etxm.tourDone', false)) return;
  Tour.steps = [{sel:'#navlist', box:['#menus', '#navlist'], title:t('tour1t'), text:t('tour1')}, {sel:'#stageMain', title:t('tour2t'), text:t('tour2')}, {sel:'#bCheck', box:['#bCheck', '#bOpen', '#bSave', '#bHist'], title:t('tour3t'), text:t('tour3')}];
  Tour.on = true; Tour.i = 0;
  const spot = h('div', {class:'tspot'}), bub = h('div', {class:'tbub', role:'dialog', 'aria-modal':'true'});
  Tour.el = h('div', {class:'tour'}, spot, bub); document.body.append(Tour.el);
  const end = () => { Tour.on = false; ls.set('etxm.tourDone', true); document.removeEventListener('keydown', onKey, true); window.removeEventListener('resize', place); Tour.el.remove(); Tour.el = null; };
  const onKey = (e) => { if (e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); end(); } else if (e.key === 'Enter' || e.key === 'ArrowRight'){ e.preventDefault(); e.stopPropagation(); next(); } else if (e.key === 'ArrowLeft'){ e.preventDefault(); e.stopPropagation(); if (Tour.i){ Tour.i--; show(); } } };
  const next = () => { if (Tour.i >= Tour.steps.length - 1) end(); else { Tour.i++; show(); } };
  function rectOf(st){
    const els = (st.box || [st.sel]).map(q => $(q)).filter(x => x && !x.hidden && x.getClientRects().length);
    if (!els.length) return null;
    const rs = els.map(x => x.getBoundingClientRect());
    return {left:Math.min(...rs.map(r => r.left)), top:Math.min(...rs.map(r => r.top)), right:Math.max(...rs.map(r => r.right)), bottom:Math.max(...rs.map(r => r.bottom))};
  }
  function place(){
    const st = Tour.steps[Tour.i], r = rectOf(st), W = window.innerWidth, H = window.innerHeight, pad = 8;
    if (!r){ spot.style.cssText = 'left:50%;top:50%;width:0;height:0'; bub.style.cssText = 'left:50%;top:50%;transform:translate(-50%,-50%)'; return; }
    spot.style.cssText = `left:${r.left - pad}px;top:${r.top - pad}px;width:${r.right - r.left + 2 * pad}px;height:${r.bottom - r.top + 2 * pad}px`;
    const bw = Math.min(380, W - 24), bh = bub.offsetHeight || 200;
    let x, y;
    if (r.right + pad + 16 + bw < W) { x = r.right + pad + 16; y = Math.max(12, Math.min(H - bh - 12, r.top)); }
    else if (r.left - pad - 16 - bw > 0) { x = r.left - pad - 16 - bw; y = Math.max(12, Math.min(H - bh - 12, r.top)); }
    else if (r.bottom + pad + 16 + bh < H) { x = Math.max(12, Math.min(W - bw - 12, r.left)); y = r.bottom + pad + 16; }
    else { x = Math.max(12, Math.min(W - bw - 12, r.left)); y = Math.max(12, r.top - pad - 16 - bh); }
    bub.style.cssText = `left:${x}px;top:${y}px;width:${bw}px`;
  }
  function show(){
    const st = Tour.steps[Tour.i], last = Tour.i === Tour.steps.length - 1;
    const tgt = $(st.sel); if (tgt && tgt.scrollIntoView) try { tgt.scrollIntoView({block:'nearest'}); } catch (e) {}
    const nx = h('button', {class:'btn pri small', text:last ? t('tourEnd') : t('tourNext'), on:{click:next}});
    bub.replaceChildren(closeX(end), h('div', {class:'tstep', text:t('tourStep', {i:Tour.i + 1, n:Tour.steps.length})}), h('h3', {text:st.title}), h('p', {text:st.text}),
      h('div', {class:'row'}, last ? null : h('button', {class:'btn small ghost', text:t('tourSkip'), on:{click:end}}), h('span', {style:'flex:1'}), Tour.i ? h('button', {class:'btn small', text:t('tourPrev'), on:{click:() => { Tour.i--; show(); }}}) : null, nx));
    bub.setAttribute('aria-label', st.title);
    place(); requestAnimationFrame(place); setTimeout(() => nx.focus(), 30);
  }
  document.addEventListener('keydown', onKey, true); window.addEventListener('resize', place);
  show();
}

/* ---------- toast & dialogs ---------- */
let toastT = 0;
/* ---------- journal: every message and every question, dated, kept on this device (1000 lines) ---------- */
const LOG_MAX = 1000;
function logAdd(kind, text){
  text = String(text || '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim(); if (!text) return;
  const l = ls.get('etxm.log', []); l.push([Date.now(), kind, text.slice(0, 2000)]);
  ls.set('etxm.log', l.length > LOG_MAX ? l.slice(l.length - LOG_MAX) : l);
}
const logStamp = ts => { const d = new Date(ts), z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds()); };
function logText(){ return ls.get('etxm.log', []).map(([ts, k, x]) => logStamp(ts) + '  ' + (k === 'err' ? '[!] ' : '') + x.replace(/\n/g, '\n                     ')).join('\n'); }
/* errors of the page go to the journal, so that "Report a problem > Copy the information" carries them
   (the same message once per opening, 20 at most) */
const errSeen = new Set();
function logError(msg){ msg = String(msg || '?').slice(0, 300); if (errSeen.has(msg) || errSeen.size >= 20) return; errSeen.add(msg); try { logAdd('err', 'Erreur : ' + msg); } catch (e) {} }
/* « ResizeObserver loop »: a notice of the browser (a size measured again at the next image), not an error */
addEventListener('error', (e) => /^ResizeObserver loop/.test(e.message || '') || logError((e.message || e.type) + (e.filename ? ' @' + String(e.lineno || '') + ':' + String(e.colno || '') : '')));
addEventListener('unhandledrejection', (e) => logError('promesse : ' + (e.reason && (e.reason.stack || e.reason.message) || e.reason)));
function reportInfo(){
  const l = ls.get('etxm.log', []).slice(-150);
  return ['EdgeTX Switcher Config ' + APP_VERSION + ' · EdgeTX Switcher ' + SWPKG.version,
    'Browser: ' + navigator.userAgent, 'Screen: ' + screen.width + '×' + screen.height + ' · window ' + innerWidth + '×' + innerHeight,
    'Language: ' + (navigator.language || '?') + ' · radio: ' + (P.radio || '?') + ' · installed: ' + (matchMedia('(display-mode: standalone)').matches ? 'yes' : 'no') + ' · ' + location.protocol,
    'Radio by USB: ' + USB.about(), '', '--- log (' + l.length + ' lines) ---',
    l.map(([ts, k, x]) => logStamp(ts) + '  ' + (k === 'err' ? '[!] ' : '') + x.replace(/\n/g, '\n                     ')).join('\n')].join('\n');
}
async function reportProblem(){
  const r = await dialog(t('reportTitle'), [h('p', {text:t('reportHelp1')}), h('p', {class:'help', text:t('reportHelp2')}), h('p', {class:'help', text:t('reportHelp3')})],
    [{l:t('reportCopy'), v:'copy'}, {l:t('reportOpen'), v:'open'}, {l:t('close'), v:null, pri:true}], {nolog:true});
  if (r === 'copy'){ try { await navigator.clipboard.writeText(reportInfo()); toast(t('reportCopied')); } catch (e) { toast(t('logCopyFail')); } return reportProblem(); }
  if (r === 'open'){ window.open(PROJECT_REPO + '/issues/new/choose', '_blank', 'noopener'); }
}
/* the panel of the gear: the log, the languages, the documentation and the settings of the tool, over the whole page. The
   cross comes where the gear is. It is in the page from the start; the last lines first, the older ones while scrolling */
const Hub = (() => {
  const STEP = 60; let all = [], from = 0, busy = false;
  const el = () => $('#hub'), on = () => !el().hidden;
  const line = ([ts, k, x]) => h('div', {class:k === 'err' ? 'le' : k === 'warn' ? 'lw' : ''}, h('span', {class:'lt', text:logStamp(ts) + '  '}), x);
  function older(){ if (!from) return; const box = $('#hubLog'), was = box.scrollHeight - box.scrollTop, a = Math.max(0, from - STEP); box.prepend(...all.slice(a, from).map(line)); from = a; box.scrollTop = box.scrollHeight - was; }
  function fill(){ const box = $('#hubLog'); all = ls.get('etxm.log', []); from = Math.max(0, all.length - STEP); box.replaceChildren(...(all.length ? all.slice(from).map(line) : [h('span', {class:'lt', text:t('logEmpty')})])); box.scrollTop = box.scrollHeight; }
  /* the cross exactly on the gear, whatever the bar holds */
  function place(){ if (!on()) return; const g = $('#bTool').getBoundingClientRect(), x = $('#hubX'), w = document.documentElement.clientWidth, rtl = I18N.rtl(), side = Math.max(0, rtl ? g.left : w - g.right); Object.assign(x.style, {top:g.top + 'px', width:g.width + 'px', height:g.height + 'px', insetInlineEnd:side + 'px'}); $('.hubtop').style.paddingInlineEnd = side + g.width + 6 + 'px'; $('.hubtop').style.height = 2 * g.top + g.height + 'px'; }
  function open(){ if (on()) return; el().hidden = false; $('#bTool').setAttribute('aria-expanded', 'true'); place(); fill(); $('#hubX').focus({preventScroll:true}); }
  function close(){ if (!on()) return; el().hidden = true; $('#hubLog').replaceChildren(); $('#bTool').setAttribute('aria-expanded', 'false'); $('#bTool').focus({preventScroll:true}); }
  function texts(){ el().setAttribute('aria-label', t('logTitle')); $('#hubLog').setAttribute('aria-label', t('logTitle')); $('#hubHelp').textContent = t('logHelp', {n:LOG_MAX}); $('#hubVer').textContent = 'EdgeTX Switcher Config ' + APP_VERSION; $('#hubClear').textContent = t('logClear'); $('#hubCopy').textContent = t('logCopy'); $('#hubClose').textContent = t('close'); if (on()){ fill(); place(); } }
  function wire(){
    $('#bTool').onclick = open; $('#hubX').onclick = $('#hubClose').onclick = close;
    $('#bSet').onclick = () => openTool();
    $('#hubCopy').onclick = async () => { try { await navigator.clipboard.writeText(logText()); toast(t('logCopied')); } catch (e) { toast(t('logCopyFail')); } };
    $('#hubClear').onclick = async () => { if (await dialog(t('logClear'), h('p', {text:t('logClearQ')}), [{l:t('cancel'), v:false}, {l:t('logClear'), v:true, pri:true}], {nolog:true})){ ls.set('etxm.log', []); toast(t('logCleared')); } if (on()) fill(); };
    $('#hubLog').addEventListener('scroll', () => { if (busy || !from || $('#hubLog').scrollTop > 400) return; busy = true; requestAnimationFrame(() => { busy = false; older(); }); }, {passive:true});
    window.addEventListener('resize', place);
    /* the keys stay in the panel */
    document.addEventListener('keydown', (e) => { if (!on() || Busy.on || $('#modal').classList.contains('open')) return; if (e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); close(); return; } if (e.key === 'Tab'){ const l = [...el().querySelectorAll('button,select,[tabindex]')], i = l.indexOf(document.activeElement); if (i < 0 || (e.shiftKey ? i === 0 : i === l.length - 1)){ e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } return; } e.stopPropagation(); if ((e.ctrlKey || e.metaKey) && ['s', 'o', 'i'].includes(e.key.toLowerCase()) && !e.shiftKey) e.preventDefault(); }, true);
  }
  /* where a button of the panel is (measured even when the panel is closed): the arrow and the cross of the pages opened from it come there */
  function slot(id){ const h0 = el().hidden; if (h0){ el().style.visibility = 'hidden'; el().hidden = false; place(); } const r = $(id).getBoundingClientRect(), top = $('.hubtop').getBoundingClientRect().height, w = document.documentElement.clientWidth, o = {top:r.top, width:r.width, height:r.height, side:I18N.rtl() ? r.left : w - r.right, bar:top}; if (h0){ el().hidden = true; el().style.visibility = ''; } return o; }
  return {open, close, texts, wire, place, slot, get on(){ return on(); }};
})();
const openLog = () => Hub.open();
function toast(m, withUndo){
  logAdd('info', m);
  const el = $('#toast'); el.replaceChildren(h('span', {text:m}));
  if (withUndo) el.append(h('button', {text:t('undo'), on:{click:() => { undo(); el.classList.remove('show'); }}}));
  el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), withUndo ? 7000 : 3500);
}
/* a page opened from the panel of the gear, over the whole page: the arrow, exactly on the button that opened it, goes one step back (Escape and Back too);
   the cross, exactly on the one of the panel, and Close lead straight to the page where the gear is */
function panelPage(title, box, from){
  dialog(title, box, [{l:t('close'), v:'all', pri:true}], {nolog:true, full:true}).then(v => { if (v === 'all') Hub.close(); });
  placePage(box, [['.dlgx', '#hubX'], ['.dlgb', from]]);
}
function placePage(box, l){
  const put = () => { const d = $('#modal > .dlg.full'); if (!d || !d.contains(box)){ window.removeEventListener('resize', put); return; } const hd = d.querySelector('header'); let s;
    for (const [q, id] of l){ s = Hub.slot(id); Object.assign(d.querySelector(q).style, {top:s.top + 'px', width:s.width + 'px', height:s.height + 'px', insetInlineEnd:s.side + 'px'}); } hd.style.height = s.bar + 'px'; hd.style.paddingInlineEnd = s.side + s.width + 8 + 'px'; };
  put(); window.addEventListener('resize', put);
}
/* the sheets to print: the same page as those of the gear, its cross exactly where the gear is; foot: its buttons, always in sight */
function coverPage(title, box, foot){
  const done = dialog(title, box, [], {nolog:true, full:true, noinput:true}), d = $('#modal > .dlg.full'); d.querySelector('.dlgb').remove(); d.querySelector(':scope > footer').replaceChildren(...foot); placePage(box, [['.dlgx', '#hubX']]); return done;
}
/* the documentation: the two manuals, in the language chosen here; each opens in its own page, to be read beside the editor */
let docL = '';
function openDocs(){
  const box = h('div', {class:'dbody tdocs'}), l = docL || L, card = (page, ttl, txt) => h('a', {class:'tdoc doclink', 'data-doc':page, href:docUrl(page, '', l), target:'_blank', rel:'noopener'}, h('b', {svg:SVG.book}, ttl), h('span', {text:txt}));
  box.append(h('div', {class:'tdcards'}, card('editor', t('docEditor'), t('docEditorD')), card('manual', t('docManual'), t('docManualD'))), h('h3', {text:t('docLang')}), h('div', {class:'tdlangs', role:'group', 'aria-label':t('docLang')}, UI_LANGS.map(([k, n]) => h('button', {type:'button', class:'btn', lang:k, 'data-l':k, 'aria-pressed':String(k === l), text:n, on:{click:() => { docL = k; for (const b of box.querySelectorAll('.tdlangs .btn')) b.setAttribute('aria-pressed', String(b.dataset.l === k)); for (const a of box.querySelectorAll('.tdoc')) a.href = docUrl(a.dataset.doc, '', k); }}}))));
  panelPage(t('docs'), box, '#bDocs');
}
/* the cross at the top right of every window */
const closeX = (f) => h('button', {class:'dlgx', type:'button', 'aria-label':t('close'), title:t('close'), svg:SVG.close, on:{click:f}});
function dialog(title, body, buttons, opt){
  return new Promise(res => {
    const m = $('#modal');
    const close = (v, label) => {
      if (!(opt && opt.nolog)){ let txt = ''; try { txt = d.querySelector('.dbody').innerText; } catch (e) {} logAdd(/échou|interromp|fail|stopp|erreur|error|refus/i.test(title + ' ' + txt) ? 'err' : 'dlg', title + (txt ? '\n' + txt.slice(0, 1500) : '') + '\n→ ' + (label || t('logClosed'))); }
      m.classList.remove('open'); m.replaceChildren(); document.removeEventListener('keydown', onKey); res(v);
    };
    const onKey = (e) => { if (e.key === 'Escape'){ e.preventDefault(); close(null); } };
    const foot = h('footer', null, (buttons || [{l:t('ok'), v:true, pri:true}]).map(b => h('button', {class:'btn' + (b.pri ? ' pri' : '') + (b.danger ? ' danger' : ''), text:b.l, on:{click:() => close(typeof b.v === 'function' ? b.v() : b.v, b.l)}})));
    const full = !!(opt && opt.full), d = h('div', {class:'dlg' + (full ? ' full' : ''), role:'dialog', 'aria-modal':'true', 'aria-label':title}, h('header', null, h('span', {class:'dt', text:title}), full ? h('button', {class:'dlgb', type:'button', 'aria-label':t('goBack'), title:t('goBack'), svg:SVG.back, on:{click:() => close(null)}}) : null, closeX(() => close(full ? 'all' : null))), h('div', {class:'dbody'}, typeof body === 'function' ? body(close) : body), foot);
    m.replaceChildren(d); m.classList.toggle('full', full); m.classList.add('open'); document.addEventListener('keydown', onKey);
    m.onclick = (e) => { if (e.target === m) close(null); };
    const f = (opt && opt.noinput ? null : d.querySelector('input,select,textarea')) || foot.querySelector('.pri'); if (f) setTimeout(() => f.focus(), 30);
  });
}
/* ---------- copy in progress: a window that stays until the copy is over ----------
   reading: a status, nothing to answer; writing: a clear warning, the file being written, then the result,
   which stays until the user closes it (OK, Enter, Escape) */
const Busy = {
  on:false, state:'', el:null, t0:0, i:0, n:0, cur:'', title:'', kind:'',
  open(title, kind){
    if (this.on && this.state === 'run' && this.kind === 'read' && kind === 'read'){ this.title = title; this.i = 0; this.n = 0; this.paint(); return; }
    if (!this.el){ this.el = h('div', {id:'busy', class:'busy', role:'alertdialog', 'aria-modal':'true'}); document.body.append(this.el); }
    Object.assign(this, {on:true, state:'run', t0:Date.now(), i:0, n:0, cur:'', title, kind, stop:null});
    this.paint(); this.el.classList.add('open');
    try { document.activeElement && document.activeElement.blur && document.activeElement.blur(); } catch (e) {}
  },
  total(n){ if (!this.on) return; this.n = n; this.i = 0; this.paint(); },
  step(label){ if (!this.on || this.state !== 'run') return; this.i++; this.cur = label; this.paint(); },
  paint(){
    const w = this.kind === 'write', det = this.n > 0, pc = det ? Math.min(100, Math.round(100 * Math.max(0, this.i - 1) / this.n)) : 0;
    this.el.className = 'busy open ' + (w ? 'write' : 'read');
    this.el.replaceChildren(h('div', {class:'bzbox'},
      h('div', {class:'bzhead'}, h('span', {class:'bzspin', 'aria-hidden':'true'}), h('b', {text:this.title})),
      w ? h('p', {class:'bzwarn', text:t('bzWarn')}) : h('p', {class:'bznote', text:t('bzReadNote')}),
      h('div', {class:'bzbar' + (det ? '' : ' ind'), role:'progressbar', 'aria-valuemin':0, 'aria-valuemax':this.n || 0, 'aria-valuenow':det ? this.i : 0}, h('i', {style:det ? 'width:' + pc + '%' : ''})),
      h('p', {class:'bzcur', 'aria-live':'polite', text:det ? t('bzProg', {i:Math.max(1, this.i), n:this.n, file:this.cur}) : this.cur || ' '}),
      this.stop ? h('div', {class:'bzfoot'}, h('button', {class:'btn', id:'busyStop', text:t('cancel'), on:{click:() => { const f = this.stop; this.stop = null; this.paint(); f(); }}})) : null));
  },
  /* a short reading: kept on screen a moment so that it does not flicker */
  async close(){ if (!this.on) return; const d = 350 - (Date.now() - this.t0); if (d > 0) await new Promise(r => setTimeout(r, d)); this.on = false; this.state = ''; this.el.classList.remove('open'); this.el.replaceChildren(); },
  /* the end of a write: the result stays until the user closes it */
  end(ok, lines, eject){
    this.state = ok ? 'done' : 'fail';
    logAdd(ok ? 'info' : 'err', this.title + '\n' + lines.filter(Boolean).join('\n'));
    return new Promise(res => {
      const fin = () => { document.removeEventListener('keydown', key, true); this.on = false; this.state = ''; this.el.classList.remove('open'); this.el.replaceChildren(); res(); };
      const key = (e) => { if (e.key === 'Enter' || e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); fin(); } };
      const okb = h('button', {class:'btn pri', id:'busyOk', text:t('ok'), on:{click:fin}});
      this.el.className = 'busy open ' + (ok ? 'done' : 'fail');
      this.el.replaceChildren(h('div', {class:'bzbox'},
        h('div', {class:'bzhead'}, h('span', {class:'bzmark', 'aria-hidden':'true', text:ok ? '✓' : '✕'}), h('b', {text:ok ? t('bzDoneH') : t('bzFailH')}), closeX(fin)),
        lines.filter(Boolean).map(x => h('p', {text:x})),
        ok && eject !== false ? h('p', {class:'bzeject', text:eject || t('bzEject')}) : null,
        h('div', {class:'bzfoot'}, okb)));
      document.addEventListener('keydown', key, true); setTimeout(() => okb.focus(), 30);
    });
  },
  done(lines, eject){ return this.end(true, lines, eject); },
  fail(lines){ return this.end(false, lines); }
};
/* on the start page, the changes at stake are those of last time, not saved */
async function confirmLoseChanges(){ if (document.body.classList.contains('home')) return freeDraft(); if (!anyDirty()) return true; return !!(await dialog(t('confirmClose'), h('p', {text:t('unsavedQ')}), [{l:t('cancel'), v:false}, {l:t('continue'), v:true, pri:true}])); }

/* ---------- files ---------- */
function decode(buf){
  const b = new Uint8Array(buf);
  if (b[0] === 0xFF && b[1] === 0xFE){ S.encNote = t('utf16'); return new TextDecoder('utf-16le').decode(b.subarray(2)); }
  if (b[0] === 0xFE && b[1] === 0xFF){ S.encNote = t('utf16'); return new TextDecoder('utf-16be').decode(b.subarray(2)); }
  try { return new TextDecoder('utf-8', {fatal:true}).decode(b); }
  catch (e){ S.encNote = t('ansi'); return new TextDecoder('windows-1252').decode(b); }
}
async function loadText(text, file, handle, kind, keepModel){
  S.encNote = S.encNote || '';
  if (!keepModel){ resetSet(); try { await syncModelFor(file); } catch (e) {} }
  S.cfg = U.parse(text); S.file = file; S.handle = handle || null; cleanNow(); wasLoad();
  S.undo = []; S.redo = []; S.view = 'page'; S.page = 0; S.sel = null; S.mode = 'test'; S.footerShow = false; S.armed = false; S.muted = false; S.footForce = S.muteForce = false;
  tFresh = tStale = true; simReset(); ls.del('etxm.draft');
  ls.set('etxm.last', {file, path:S.srcPath || '', ts:Date.now()}); S.originPath = S.srcPath || ''; S.srcPath = '';
  if (kind) await addVersion(kind, U.serialize(S.cfg));
  if (kind === 'opened' || kind === 'imported') syncSet(file, text);
  /* date of the file when it is known (opened from a folder or a file): two different copies are easy to tell apart */
  const fdate = S.fileDate ? new Date(S.fileDate).toLocaleString(I18N.locale(), {day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit'}) : '';
  S.fileDate = 0;
  logAdd('info', t('logOpen', {file:(S.originPath && Struct.ok() ? Struct.name + S.originPath : file)}) + (fdate ? ' · ' + t('fileDate', {date:fdate}) : ''));
  if (fdate && kind === 'opened') setTimeout(() => toast(t('openedDate', {file, date:fdate})), 300);
  showApp(); refresh('all');
  if (S.encNote){ toast(S.encNote); S.encNote = ''; }
}
/* the settings file of last time, with its model: both are in the project, or nothing is opened */
async function resumeLast(){
  const L = ls.get('etxm.last', null); if (!L || !L.file || !placeOk()) return false;
  try {
    const path = SWDIR + L.file, f = await Struct.file(path); if (!f) return false;
    await syncModelFor(f.name); if (!MV.getSet()) return false;   /* the model is not there any more, or bears another name */
    S.srcPath = path; S.fileDate = f.lastModified || 0; await loadText(decode(await f.arrayBuffer()), f.name, await Struct.handleOf(path), 'opened', true); return true;
  } catch (e) { return false; }
}
/* quit: the work stays on this device (draft, last file); an installed app closes, a browser tab may refuse */
function isMobile(){
  const ua = navigator.userAgent || '';
  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
    || (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches);
}
/* something is open: leaving is always confirmed, saved or not */
const somethingOpen = () => !Demo.on && (!!S.cfg || !!MV.getSet());
let leaving = false;   /* the user has confirmed, or the page starts again by itself: the browser does not ask once more */
/* quit: always one question. Changes not saved: Stay (default), or quit and lose them; all saved: said, and confirmed. back: the Back key of a phone */
let quitting = false;
async function quitApp(back){
  if (quitting) return false; const dirty = anyDirty(); quitting = true;
  const ok = await (dirty ? dialog(t('quitQ'), h('p', {text:t('quitText')}), [{l:t('quitStay'), v:false, pri:true}, {l:t('quitDirty'), v:true, danger:true}], {nolog:true})
    : dialog(t('quitQ2'), h('p', {text:t(somethingOpen() ? 'allSaved' : 'quitNone')}), [{l:t('quitStay'), v:false}, {l:t('quit'), v:true, pri:true}], {nolog:true})); quitting = false; if (!ok) return false;
  clearTimeout(draftT); try { Snd.stop(); } catch (e) {}
  /* the changes are given up: no draft kept, and the browser's own "leave the page?" is not asked again */
  S.dirty = false; if (S.cfg || MV.getSet()) ls.del('etxm.draft'); leaving = true;   /* from the start page, the changes of last time stay */
  logAdd('info', t('quit'));
  if (back && BackKey.step) history.back();
  window.close();
  setTimeout(() => { if (!window.closed){ leaving = false; if (dirty){ S.dirty = true; refresh('top'); } dialog(t('quit'), h('p', {text:t('quitFail')}), null, {nolog:true}); } }, 500);   /* only a browser that never lets a page close itself */
  return true;
}
/* the Back key (or gesture) of a phone leaves the page at once: it is caught to close the window shown, or to ask. A CloseWatcher
   does it without adding a step to the history: with a single step, the page may really close once the answer is given.
   Without it (older browsers), one step is kept in front of the page */
const BackKey = (() => {
  let on = false; const can = () => !on && window.self === window.top && isMobile(), api = {start, step:false};
  function arm(){
    if (!can()) return; try { if (window.CloseWatcher){ const w = new CloseWatcher(); w.onclose = () => { on = false; if (!leaving) back(); }; } else { history.pushState({etx:1}, ''); api.step = true; } on = true; } catch (e) {}
  }
  async function back(){
    if (Busy.on || Hub.on || $('#modal').classList.contains('open')){ if (!Busy.on) document.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'})); arm(); return; }
    if (MV.on && MV.guard()){ arm(); return; }
    if (Demo.on){ leaveDemo(); arm(); return; }
    const q = quitApp(true); if (window.CloseWatcher) arm(); if (!(await q)) arm();   /* Back again closes the question */
  }
  function start(){
    document.addEventListener('pointerup', arm, true); document.addEventListener('keyup', arm, true);
    window.addEventListener('popstate', () => { if (!on || leaving || !api.step) return; on = false; back(); });
  }
  return api;
})();
async function closeFile(){
  if (Demo.on) return leaveDemo();
  if (MV.on && MV.guard()) return;
  if (anyDirty() ? !(await confirmLoseChanges()) : !(await dialog(t('closeQ', {file:S.cfg ? S.file : (MV.getSet() || {}).name || t('mvBtn')}), h('p', {text:t('allSaved')}), [{l:t('cancel'), v:false}, {l:t('closeFile'), v:true, pri:true}], {nolog:true}))) return;
  const L = ls.get('etxm.last', null); if (L){ L.closed = true; ls.set('etxm.last', L); }
  ls.del('etxm.draft'); dropSet();
  showWelcome();
}
/* nothing open any more */
function dropSet(){
  clearTimeout(draftT); try { Snd.stop(); } catch (e) {}
  S.cfg = null; S.file = ''; S.handle = null; S.dirty = false; S.cleanText = null; S.sel = null; S.undo = []; S.redo = []; W.radio = null; resetSet(); MV.clearSet();
}
/* ---------- the demo: a buttons file and its model, to try everything without a radio ---------- */
async function openDemo(){
  if (Demo.on) return;
  Demo.keep = {P:JSON.stringify(P), radio:S.radio, st:Object.assign({}, Struct)};
  Demo.on = true; Demo.ls.clear(); Demo.kv.clear(); Demo.mem = []; document.documentElement.classList.add('demo');
  Object.assign(Struct, {kind:null, root:null, name:'', label:'', src:'', rec:null, pending:null, dirs:new Map()});
  Snd.cache.clear(); W.radio = null; resetSet(); MV.loadSet(DEMO_MODEL, null, '/MODELS/model1.yml');
  await loadText(await sampleText(), U.modelFile('Air75 V2'), null, null, true); applyBg();
}
/* everything as it was before: the folder, the settings of the tool, the radio chosen. Nothing to ask: nothing can be lost */
async function leaveDemo(){
  if (!Demo.on) return; const k = Demo.keep; if (Hub.on) Hub.close(); closeIssues(); dropSet();
  Demo.on = false; Demo.keep = null; Demo.ls.clear(); Demo.kv.clear(); Demo.mem = []; document.documentElement.classList.remove('demo');
  for (const x of Object.keys(P)) delete P[x]; Object.assign(P, JSON.parse(k.P)); S.radio = k.radio;
  for (const x of ['kind', 'root', 'name', 'label', 'src', 'rec', 'pending', 'legacy', 'dirs']) Struct[x] = k.st[x];
  Snd.cache.clear(); chSrc.key = ''; mcache.clear(); applyComfort(); showWelcome(); applyBg();
}
/* what would read or write the user's files is not done in the demo: said, with the way out */
function demoStop(){
  if (!Demo.on) return false;
  dialog(t('demoT'), h('p', {id:'demoStop', text:t('demoStop')}), [{l:t('demoStay'), v:false}, {l:t('demoQuit'), v:true, pri:true}], {nolog:true}).then(v => { if (v) leaveDemo(); });
  return true;
}
/* a file dropped on the window: a complete backup makes a project; a file alone is never opened (it goes with its model and its structure) */
async function dropped(f){
  if (demoStop() || !f) return;
  if (/\.(gz|tgz|tar|etx|zip|ya?ml)$/i.test(f.name)) return newProject({file:f});
  await dialog(t('dropT'), h('p', {id:'dropNo', text:t('dropNo')}));
}
/* ---------- ready-made profiles ---------- */
const FPV_PROFILES = ['quad', 'whoop', 'cine', 'lr', 'inavplane', 'inavwing', 'ardu', 'drone'];
/* the radio a structure is for: the one of its settings, else the one chosen in the editor */
const defOf = (ryml) => radioOfBoard(boardOf(ryml)) || radioDef();
/* which profile, and the channel that arms. → {id, name, arm, dir} or null */
async function askProfile(ryml){
  const id = await dialog(t('pfTitle'), (close) => { setTimeout(() => { const d = $('#modal .dlg'); if (d) d.classList.add('wide'); }, 0); return [h('p', {class:'help', text:t('pfLead')}),
    h('div', {class:'pfgrid'}, PROFILES.LIST.map(p => h('button', {class:'pfcard', 'data-pf':p.id, on:{click:() => close(p.id)}},
      h('b', {text:I18N.pair([p.fr, p.en])}), h('small', {text:p.pages.map(x => x[0]).join(' · ')})))),
    h('p', {class:'hint', text:t('pfSafety')})]; }, [{l:t('cancel'), v:null}], {nolog:true});
  if (!id) return null;
  const P0 = PROFILES.LIST.find(p => p.id === id), name = I18N.pair([P0.fr, P0.en]); if (defOf(ryml).six) return {id, name, arm:'', dir:'>'};
  const arm = h('select', {class:'sel', id:'pfArm', 'aria-label':t('pfArm')}, h('option', {value:'', text:t('pfArmNone')}), Array.from({length:12}, (_, i) => 'CH' + (i + 5)).map(c => h('option', {value:c, text:c, selected:FPV_PROFILES.includes(id) && c === 'CH5'})));
  const dir = h('select', {class:'sel', 'aria-label':t('pfDir')}, h('option', {value:'>', text:'> 50 %'}), h('option', {value:'<', text:'< -50 %'}));
  return dialog(name, h('div', {class:'f'}, h('label', {text:t('pfArm')}), h('div', {class:'row'}, arm, dir), h('div', {class:'help', text:t('pfArmHelp')})), [{l:t('cancel'), v:null}, {l:t('ok'), v:() => ({id, name, arm:arm.value, dir:dir.value}), pri:true}], {nolog:true});
}
/* the settings file of a model, from a profile: what the model already uses is left alone */
function buildProfile(q, name, ytxt, ryml){
  const avoidLs = new Set(), avoidGv = new Set(), rd = defOf(ryml);
  try { for (const k of Object.keys(MODEL.read(ytxt).ls)) avoidLs.add(+k + 1); for (const x of ytxt.matchAll(/gv\((\d+)\)/gi)) avoidGv.add(+x[1] + 1); } catch (e) {}
  return PROFILES.build(q.id, {lang:I18N.code(), uiLang:L, name, arm:q.arm, armDir:q.dir, avoidLs, avoidGv, gvMax:rd.gv, nb:rd.four ? 4 : 6, six:!!rd.six}, U, SAMPLES[L] || SAMPLES.en);
}
/* what the profile gives, and the links with the channels of the model, proposed at once */
async function profileSummary(out, file){
  S.mode = 'edit'; refresh('all'); logAdd('info', t('pfLog', {name:out.name, file}));
  const vt = (o) => o.kind === 'GV' ? o.vals.join(' · ') : t('pfOnOff', {v:o.vals[0]}), can = !!MV.getSet() && MV.unlinked().some(u => LINKS.kindOf(u));
  const go = await dialog(t('pfSumTitle', {file:baseName(file)}), [h('p', {text:t('pfSumLead')}),
    h('ul', {class:'xplan'}, out.outs.map(o => h('li', {class:'xrow'}, h('code', {text:o.kind === 'GV' ? 'GV' + o.n : 'L' + o.n}), h('span', {text:o.page + ' : ' + vt(o)})))),
    h('p', {class:'hint', text:t(can ? 'pfSumAuto' : 'pfSumHint')}), out.dropped && out.dropped.length ? h('p', {class:'hint warn', text:t('pfDropped', {list:out.dropped.join(', ')})}) : null], can ? [{l:t('lkNotNow'), v:false}, {l:t('lkAutoB'), v:'link', pri:true}] : undefined);
  if (go === 'link') await MV.autoLink();
}
/* the example file in the language of the tool: French and English at hand, the others in the package of the radio */
async function sampleText(){ if (SAMPLES[L]) return SAMPLES[L]; try { const f = (await swPackage())['/SCRIPTS/SWPAGE/LANG/' + I18N.code() + '/MODEL_EXAMPLE.txt']; if (typeof f === 'string') return f; } catch (e) {} return SAMPLES.en; }

let dl = null; /* claude downloads capability, when this page runs as a published artifact */
async function writeOut(text, name, asNew, aside){
  const isJson = /\.json$/i.test(name);
  const types = [isJson ? {description:'JSON', accept:{'application/json':['.json']}} : {description:'EdgeTX Switcher', accept:{'text/plain':['.txt']}}];
  if (S.handle && !asNew){
    try {
      if (S.handle.queryPermission && (await S.handle.queryPermission({mode:'readwrite'})) !== 'granted'){ if ((await S.handle.requestPermission({mode:'readwrite'})) !== 'granted') throw new Error('permission'); }
      const w = await S.handle.createWritable(); await w.write(new Blob([text], {type:'text/plain'})); await w.close();
      const back = decode(await (await S.handle.getFile()).arrayBuffer());
      if (back !== text) throw new Error('read-back mismatch');
      return {how:'handle', name:S.handle.name};
    } catch (e) { if (e && e.message === 'read-back mismatch') throw e; }
  }
  if (window.showSaveFilePicker && window.self === window.top){
    try {
      const hd = await window.showSaveFilePicker({suggestedName:name, types});
      const w = await hd.createWritable(); await w.write(new Blob([text], {type:'text/plain'})); await w.close();
      const back = decode(await (await hd.getFile()).arrayBuffer()); if (back !== text) throw new Error('read-back mismatch');
      if (!isJson && !aside){ S.handle = hd; if (hd.name && hd.name !== S.file) S.file = hd.name; }
      return {how:'handle', name:hd.name, hd};
    } catch (e) { if (e && e.name === 'AbortError') return {how:'abort'}; if (e && e.message === 'read-back mismatch') throw e; }
  }
  if (dl){
    try { await dl.save({filename:name, data:text}); return {how:'download', name}; }
    catch (e){ if (e && e.code === 'declined') return {how:'abort'}; throw new Error(e && (e.message || e.code) || 'download'); }
  }
  const a = h('a', {href:URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'})), download:name});
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  return {how:'download', name};
}
/* the text to write, or null when the check blocks it (errors) */
async function readyText(){
  if (!S.cfg) return null;
  validateNow();
  const errs = S.issues.filter(i => i.sev === 'error');
  const text = U.serialize(S.cfg);
  if (errs.length){
    const r = await dialog(t('save'), h('p', {text:t('saveBlocked', {n:errs.length})}), [{l:t('keepDraft'), v:'draft'}, {l:t('seeErrors'), v:'see', pri:true}]);
    if (r === 'draft'){ await addVersion('draft', text); toast(t('vDraft') + ' ✓'); }
    if (r === 'see'){ if (MV.on) MV.close(); openIssues(); }
    return null;
  }
  if (U.semantic(U.parse(text)) !== U.semantic(S.cfg)){ dialog(t('save'), h('p', {text:t('guardFail')})); return null; }
  return text;
}

/* ---------- SD tree (the radio in USB storage mode, or a copy on the computer) ---------- */
const ROOT_DIRS = ['models', 'radio', 'scripts', 'sounds', 'widgets', 'themes', 'images', 'logs', 'screenshots', 'firmware', 'eeprom', 'crossfire', 'templates'];
const TREE_DIRS = ['models', 'radio', 'scripts', 'sounds', 'widgets', 'themes', 'images', 'logs', 'screenshots', 'firmware', 'crossfire', 'templates', 'eeprom', 'backup', 'swpage', 'functions', 'mixes', 'telemetry', 'tools', 'lang'];
const enc8 = s => new TextEncoder().encode(s);
const dec8 = b => new TextDecoder().decode(b);
const sameBytes = (a, b) => { if (!a || !b || a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
const CRC = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++){ let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const hashBytes = b => crc32(b).toString(16) + ':' + b.length;
const Fsx = {   /* folders seen without case (FAT), as the radio does */
  async kids(dh){ const m = new Map(); for await (const [n, x] of dh.entries()) m.set(n.toLowerCase(), x); return m; },
  async get(dh, path, mk){
    const parts = path.split('/').filter(Boolean); let d = dh;
    for (let i = 0; i < parts.length; i++){
      const last = i === parts.length - 1, x = (await this.kids(d)).get(parts[i].toLowerCase());
      if (!x){
        if (!mk) return null;
        if (last) return mk === 'dir' ? d.getDirectoryHandle(parts[i], {create:true}) : d.getFileHandle(parts[i], {create:true});
        d = await d.getDirectoryHandle(parts[i], {create:true}); continue;
      }
      if (last) return x;
      if (x.kind !== 'directory') return null;
      d = x;
    }
    return d;
  },
  async read(dh, path){ const f = await this.get(dh, path); if (!f || f.kind !== 'file') return null; return new Uint8Array(await (await f.getFile()).arrayBuffer()); },
  /* write, read back, compare */
  async write(dh, path, bytes){
    const f = await this.get(dh, path, 'file'); const w = await f.createWritable(); await w.write(new Blob([bytes])); await w.close();
    if (!sameBytes(new Uint8Array(await (await f.getFile()).arrayBuffer()), bytes)) throw new Error(t('exReadBack', {file:path}));
  },
  async remove(dh, path){
    const parts = path.split('/').filter(Boolean), name = parts.pop(), d = parts.length ? await this.get(dh, parts.join('/')) : dh;
    if (!d || d.kind !== 'directory') return; const x = (await this.kids(d)).get(name.toLowerCase()); if (x) await d.removeEntry(x.name);
  }
};
/* is this folder the root of an EdgeTX SD card? if not, say where the user went wrong */
async function treeCheck(dh){
  let m; try { m = await Fsx.kids(dh); } catch (e) { return {ok:false, why:'perm'}; }
  const isDir = n => !!(m.get(n) && m.get(n).kind === 'directory');
  /* a root: the version file of the SD card, or at least two EdgeTX folders among which MODELS, SCRIPTS or RADIO */
  const looksRoot = (k, dir) => (k.get('edgetx.sdcard.version') && k.get('edgetx.sdcard.version').kind === 'file') || (['models', 'scripts', 'radio'].some(n => dir(n)) && ROOT_DIRS.filter(n => dir(n)).length >= 2);
  if (looksRoot(m, isDir)){
    /* its EdgeTX: the one that wrote radio.yml. edgetx.sdcard.version only tells the age of the files of the card, often older than the firmware */
    let ver = ''; try { const y = await Fsx.read(dh, '/RADIO/radio.yml'); if (y) ver = semverOf(dec8(y)); } catch (e) {}
    if (!ver) try { const b = await Fsx.read(dh, 'edgetx.sdcard.version'); if (b) ver = dec8(b).trim().split(/\s+/)[0].replace(/^v/i, ''); } catch (e) {}
    return {ok:true, ver, models:isDir('models')};
  }
  const nm = String(dh.name).toLowerCase();
  if (nm === 'swpage') return {ok:false, why:'swpage', name:dh.name};
  if (TREE_DIRS.includes(nm)) return {ok:false, why:'sub', name:dh.name};
  for (const [, x] of m) if (x.kind === 'directory'){ try { const k = await Fsx.kids(x); if (looksRoot(k, n => !!(k.get(n) && k.get(n).kind === 'directory'))) return {ok:false, why:'parent', name:x.name}; } catch (e) {} }
  return {ok:false, why:'not'};
}
async function structVer(){ try { const y = Struct.ok() ? await Struct.file('/RADIO/radio.yml') : null, v = y ? semverOf(await y.text()) : ''; if (v) return v; const f = Struct.ok() ? await Struct.file('/edgetx.sdcard.version') : null; return f ? (await f.text()).trim().split(/\s+/)[0].replace(/^v/i, '') : ''; } catch (e) { return ''; } }
const verCmp = (a, b) => { const x = String(a).split('.').map(n => parseInt(n, 10) || 0), y = String(b).split('.').map(n => parseInt(n, 10) || 0); for (let i = 0; i < 3; i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
async function swInstalled(dh){ const b = await Fsx.read(dh, '/SCRIPTS/SWPAGE/swlib.lua'); if (!b) return null; const m = /M\.VERSION\s*=\s*"([^"]+)"/.exec(dec8(b)); return m ? m[1] : '?'; }
/* the EdgeTX Switcher script carried by this editor (src/pkg.js) */
let pkgCache = null;
async function swPackage(){
  if (pkgCache) return pkgCache;
  if (typeof SWPKG === 'undefined' || !window.DecompressionStream) return null;
  try {
    const bin = Uint8Array.from(atob(SWPKG.gz), c => c.charCodeAt(0));
    pkgCache = JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
    for (const p in pkgCache) if (typeof pkgCache[p] !== 'string') pkgCache[p] = Uint8Array.from(atob(pkgCache[p].b64), c => c.charCodeAt(0));   /* sounds */
  } catch (e) { return null; }
  return pkgCache;
}
/* zip archive (deflate when the browser can, else stored) */
async function zipMake(list){
  const d = new Date(), tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  const parts = [], cen = []; let off = 0;
  for (const f of list){
    const name = enc8(f.name.replace(/^\/+/, '')), crc = crc32(f.data); let body = f.data, method = 0;
    if (window.CompressionStream){ try { const z = new Uint8Array(await new Response(new Blob([f.data]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); if (z.length < f.data.length){ body = z; method = 8; } } catch (e) {} }
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, method, true); lh.setUint16(10, tm, true); lh.setUint16(12, dt, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, body.length, true); lh.setUint32(22, f.data.length, true); lh.setUint16(26, name.length, true);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, method, true); ch.setUint16(12, tm, true); ch.setUint16(14, dt, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, body.length, true); ch.setUint32(24, f.data.length, true); ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
    parts.push(new Uint8Array(lh.buffer), name, body); cen.push(new Uint8Array(ch.buffer), name);
    off += 30 + name.length + body.length;
  }
  const csz = cen.reduce((s, x) => s + x.length, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, list.length, true); end.setUint16(10, list.length, true); end.setUint32(12, csz, true); end.setUint32(16, off, true);
  const all = [...parts, ...cen, new Uint8Array(end.buffer)], out = new Uint8Array(all.reduce((s, x) => s + x.length, 0)); let p = 0;
  for (const x of all){ out.set(x, p); p += x.length; }
  return out;
}
const BACKUP_DIR = '/SCRIPTS/SWPAGE/BACKUP', BACKUP_KEEP = 5;
const stamp = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes()) + z(d.getSeconds()); };
async function rotateBackups(dh, base, bdir){
  const d = await Fsx.get(dh, bdir || BACKUP_DIR); if (!d || d.kind !== 'directory') return;
  const re = new RegExp('^' + base.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '_\\d{8}-\\d{6}\\.zip$');
  const mine = [...(await Fsx.kids(d)).entries()].filter(([n, x]) => x.kind === 'file' && re.test(n)).map(([n, x]) => x.name).sort().reverse();
  for (const n of mine.slice(BACKUP_KEEP)) await d.removeEntry(n);
}
/* what writing these files would do on a tree */
async function planOn(dh, files, key){
  const sync = (ls.get('etxm.dsync', {})[key]) || {}, rows = [];
  for (const f of files){
    Busy.step(f.path);
    const old = await Fsx.read(dh, f.path); let st = 'new', n = 0;
    if (old){ if (sameBytes(old, f.data)) st = 'same'; else { st = 'changed'; if (f.text) n = diffLines(dec8(old), dec8(f.data)); } }
    const k = f.path.toLowerCase();
    rows.push(Object.assign({}, f, {old, st, n, elsewhere:!!(old && st !== 'same' && sync[k] && sync[k] !== hashBytes(old))}));
  }
  return rows;
}
/* write: the replaced files first go to a zip in BACKUP (5 kept); each file is read back; on a failure, the files
   already written are put back as they were */
/* order of writing: what the others need first (script, files used, buttons), then the model, the radio settings last */
const WRITE_ORDER = {used:0, pkg:1, txt:2, model:3, radio:4, gone:5};
const WRITE_MARK = 'INTERRUPTED.json';   /* in BACKUP while files are being written: found again, it means the writing did not end */
async function applyPlan(dh, rows, base, bdir, noZip){
  bdir = bdir || BACKUP_DIR;
  /* noZip: the file of the editor is in the history already; only a replaced model file is zipped */
  const ord = r => r.kind in WRITE_ORDER ? WRITE_ORDER[r.kind] : r.model ? 3 : 2;
  const todo = rows.filter(r => r.st !== 'same').map((r, i) => ({r, i})).sort((x, y) => ord(x.r) - ord(y.r) || x.i - y.i).map(x => x.r);
  const repl = todo.filter(r => r.old && (!noZip || r.model)); let zip = '';
  if (!todo.length) return {n:0, zip};
  Busy.total(todo.length + (repl.length ? 1 : 0));
  /* the files must still be those the user was shown: one changed meanwhile (the radio, Companion) is never overwritten */
  for (const r of todo){
    const now = await Fsx.read(dh, r.path);
    if (r.old ? !now || !sameBytes(now, r.old) : !!now) throw Object.assign(new Error(t('exMoved', {file:r.path})), {untouched:true});
  }
  if (repl.length){
    zip = bdir + '/' + base + '_' + stamp() + '.zip';
    Busy.step(t('bzZip', {zip}));
    try {
      await Fsx.write(dh, zip, await zipMake(repl.map(r => ({name:r.path, data:r.old}))));
      await rotateBackups(dh, base, bdir);
    } catch (e){ throw Object.assign(e, {untouched:true}); }
  }
  const mark = bdir + '/' + WRITE_MARK;
  try { await Fsx.write(dh, mark, enc8(JSON.stringify({ts:Date.now(), zip, base, files:todo.map(r => r.path), added:todo.filter(r => !r.old).map(r => r.path)}, null, 1))); }
  catch (e){ throw Object.assign(e, {untouched:true}); }
  const done = [];
  try { for (const r of todo){ done.push(r); Busy.step(r.path); if (r.gone) await Fsx.remove(dh, r.path); else await Fsx.write(dh, r.path, r.data); } }
  catch (e){
    const lost = [];
    Busy.total(done.length);
    for (const r of done.reverse()){ Busy.step(t('bzRestore', {file:r.path})); try { if (r.old) await Fsx.write(dh, r.path, r.old); else await Fsx.remove(dh, r.path); } catch (e2) { lost.push(r.path); } }
    if (!lost.length){ try { await Fsx.remove(dh, mark); } catch (e3) {} }
    throw Object.assign(e, {lost});
  }
  try { await Fsx.remove(dh, mark); } catch (e) {}
  return {n:todo.length, zip};
}
/* what to say when a writing failed: nothing touched, everything put back, or the files still to restore */
const failText = (e) => e && e.untouched ? t('exFailNone', {e:e.message || e}) : e && e.lost && e.lost.length ? t('exFailLost', {e:e.message || e, list:e.lost.join(', ')}) : t('exFail', {e:e.message || e});
/* a writing that did not end (cable pulled out, battery, browser closed): said at the opening of the place, with the way back */
async function checkInterrupted(at, name){
  const root = at || (placeOk() ? Struct.root : null); name = name || Struct.say(); if (!root || root.ro || checkInterrupted.later === root) return;
  let m = null; try { const b = await Fsx.read(root, SWDIR + 'BACKUP/' + WRITE_MARK); if (b) m = JSON.parse(dec8(b)); } catch (e) { return; }
  if (!m || !Array.isArray(m.files)) return;
  const r = await dialog(t('intT'), [h('p', {class:'warn', id:'intText', text:t('intText', {name, date:fmtDate(m.ts || Date.now())})}), h('ul', {class:'xsub'}, m.files.slice(0, 15).map(x => h('li', {text:String(x)})), m.files.length > 15 ? h('li', {text:t('wsRadMore', {n:m.files.length - 15})}) : null), h('p', {text:t('intHow')})],
    [{l:t('intLater'), v:'later'}, {l:t('intBack'), v:'back', pri:true}]);
  if (r !== 'back'){ checkInterrupted.later = root; return; }
  Busy.open(t('bzWrite', {name}), 'write');
  const lost = [];
  try {
    let list = [];
    if (m.zip){ const zb = await Fsx.read(root, m.zip); if (!zb) throw new Error(t('intNoZip', {zip:m.zip})); list = await zipRead(zb); }
    Busy.total(list.length + (m.added || []).length);
    for (const f of list){ const p = normP(f.name); Busy.step(p); try { await Fsx.write(root, p, f.data); } catch (e) { lost.push(p); } }
    for (const p of m.added || []){ Busy.step(p); try { await Fsx.remove(root, p); } catch (e) { lost.push(p); } }
    if (lost.length) throw Object.assign(new Error(lost.join(', ')), {lost});
    await Fsx.remove(root, SWDIR + 'BACKUP/' + WRITE_MARK);
  } catch (e){ await Busy.fail([t('intFail', {e:e.message || e})]); return; }
  Struct.dirs = new Map(); chSrc.key = '';
  logAdd('info', t('intDone', {name}));
  await Busy.done([t('intDone', {name}), t('mvGround')]);
}
/* the automatic copies (BACKUP) of the working place: one put back, after its content was shown */
async function restoreBackup(){
  if (demoStop()) return;
  if (!placeOk()) return;
  const dir = await Fsx.get(Struct.root, SWDIR + 'BACKUP').catch(() => null), list = [];
  if (dir && dir.kind === 'directory') for (const [n, x] of await Fsx.kids(dir)){ const m = /^(.*)_(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)\.zip$/i.exec(x.name); if (x.kind === 'file' && m) list.push({file:x.name, base:m[1], ts:+new Date(+m[2], m[3] - 1, +m[4], +m[5], +m[6], +m[7])}); }
  list.sort((a, b) => b.ts - a.ts);
  const pick = await dialog(t('rbT', {name:Struct.say()}), (close) => h('div', {class:'recent', id:'rbList'}, h('p', {class:'help', text:t('rbIntro')}), list.length ? list.map(x => h('button', {class:'omodel', on:{click:() => close(x)}}, h('b', {text:fmtDate(x.ts)}), h('small', {text:t('rbOf', {base:x.base})}))) : h('p', {id:'rbNone', text:t('rbNone')})), [{l:t('cancel'), v:null}], {nolog:true});
  if (!pick) return;
  if (anyDirty() && !(await confirmLoseChanges())) return;
  let rows = [], radioKept = false;
  Busy.open(t('bzRead', {name:Struct.say()}), 'read');
  try {
    const files = await zipRead(await Fsx.read(Struct.root, SWDIR + 'BACKUP/' + pick.file)), out = [];
    for (const f of files){
      const p = normP(f.name); let data = f.data;
      if (/^\/RADIO\/radio\.yml$/i.test(p)){ const now = await Fsx.read(Struct.root, p); if (now){ const k = MODELEDIT.radioKeepOwn(dec8(data), dec8(now)); if (k !== null){ if (k !== dec8(data)) radioKept = true; data = enc8(k); } } }
      out.push({path:p, data, text:/\.(txt|ya?ml|lua)$/i.test(p), kind:/^\/MODELS\//i.test(p) ? 'model2' : /radio\.yml$/i.test(p) ? 'radio' : /^\/SCRIPTS\/SWPAGE\/[^/]+\.txt$/i.test(p) ? 'txt' : 'used'});
    }
    rows = await planOn(Struct.root, out, Struct.key());
  } catch (e){ await Busy.close(); await dialog(t('rbT', {name:Struct.say()}), h('p', {class:'warn', text:t('impReadErr', {e:e.message || e})})); return; }
  await Busy.close();
  const todo = rows.filter(r => r.st !== 'same');
  if (!todo.length){ await dialog(t('rbT', {name:Struct.say()}), h('p', {id:'rbSame', text:t('rbSame')})); return; }
  const cd = critOf(rows, true);
  if (!(await dialog(t('rbT', {name:Struct.say()}), [h('p', {id:'rbAsk', text:t('rbAsk', {date:fmtDate(pick.ts), name:Struct.say()})}), h('ul', {class:'xplan', id:'rbFiles'}, rows.map(r => h('li', {class:'xrow st-' + r.st}, h('code', {text:r.path}), h('span', {class:'xst', text:stText(r.st)})))),
    critBox(cd), radioKept ? h('p', {class:'hint', text:t('wsRadOwn')}) : null, h('p', {class:'hint', text:t('wsBackup', {zip:SWDIR + 'BACKUP/', n:BACKUP_KEEP})})], [{l:t('cancel'), v:null}, {l:t('rbGo'), v:true, pri:true}]))) return;
  Busy.open(t('bzWrite', {name:Struct.say()}), 'write'); let res;
  try { res = await applyPlan(Struct.root, rows, pick.base, SWDIR + 'BACKUP'); } catch (e){ await Busy.fail([failText(e)]); return; }
  Struct.dirs = new Map(); chSrc.key = '';
  logAdd('info', t('rbDone', {date:fmtDate(pick.ts), n:res.n}));
  await Busy.done([t('rbDone', {date:fmtDate(pick.ts), n:res.n}), t('mvGround')]);
  /* the editor shows what is there now */
  if (S.cfg) await openAgain();
}
/* the critical functions changed by a writing, read in its rows (before: the file replaced; after: the new one) */
function critOf(rows){
  const tx = (r, k) => r && r[k] ? dec8(r[k]) : null, m = rows.find(r => (r.kind === 'model' || r.kind === 'model2' || r.model)), r = rows.find(x => x.kind === 'radio');
  const out = new Set();
  try {
    if (m && m.old && m.st !== 'same') for (const k of MODELEDIT.criticalDiff({model:tx(m, 'old')}, {model:tx(m, 'data')})) out.add(k);
    if (r && r.old && r.st !== 'same') for (const k of MODELEDIT.criticalDiff({radio:tx(r, 'old')}, {radio:tx(r, 'data')})) out.add(k);
  } catch (e) {}
  return [...out];
}
const critBox = (keys) => keys && keys.length ? h('div', {class:'critbox', id:'critBox'}, h('b', {text:t('critT')}), h('ul', null, keys.map(k => h('li', {'data-crit':k, text:t('crit_' + k)}))), h('p', {text:t('critDo')})) : null;
function dsyncSet(key, rows){ const m = ls.get('etxm.dsync', {}), s = m[key] || (m[key] = {}); for (const r of rows) s[r.path.toLowerCase()] = hashBytes(r.data); ls.set('etxm.dsync', m); }
async function grant(hd){ try { if (!hd.queryPermission) return true; if ((await hd.queryPermission({mode:'readwrite'})) === 'granted') return true; return (await hd.requestPermission({mode:'readwrite'})) === 'granted'; } catch (e) { return false; } }
/* name shown for a folder: the root of a drive is called "\" or "E:\" by Windows */
const isDriveRoot = n => !n || /^([A-Za-z]:)?[\\/]?$/.test(n);
const dirName = hd => isDriveRoot(hd && hd.name) ? t('drvRoot') : hd.name;
const destName = d => d.label || (isDriveRoot(d.name) ? t('drvRoot') : d.name);
/* remembered folders, newest first: the projects (12, those kept in the application are never forgotten by themselves) and the other places (5) */
async function destList(){ try { const l = (await Store.kvGet('dests')) || [], out = []; for (const d of l){ const hd = await APPFS.unpack(d.hd); if (hd) out.push(Object.assign({}, d, {hd})); } return out; } catch (e) { return []; } }
const destSave = (l) => Store.kvSet('dests', l.map(d => Object.assign({}, d, {hd:APPFS.pack(d.hd)})));
async function destRemember(hd, ver, more){
  let l = await destList(), d = null; more = more || {};
  for (const x of l){ try { if (x.hd && await x.hd.isSameEntry(hd)){ d = x; break; } } catch (e) {} }
  if (!d) d = {id:Math.random().toString(36).slice(2, 10), hd};
  const put = {}; for (const k of ['src', 'proj', 'root', 'segs', 'key', 'forced']) if (more[k] !== undefined) put[k] = more[k];
  Object.assign(d, {hd, name:hd.name, ver:ver || d.ver || '', ts:Date.now()}, put); if (d.proj) d.label = ''; else if (more.label && !d.label) d.label = more.label;
  let a = 0, b = 0; l = [d, ...l.filter(x => x !== d)].filter(x => (x.hd && x.hd.app) || (x.proj ? ++a <= 12 : ++b <= 5)); await destSave(l); return d;
}
async function destRename(d, label){ const l = await destList(), x = l.find(y => y.id === d.id); if (x){ x.label = label; await destSave(l); } }
async function destForget(d){ await destSave((await destList()).filter(x => x.id !== d.id)); }
/* the EdgeTX models of a tree that use the open file: what they need, as rows to write */
async function modelRows(dh, text, treeKey){
  const rows = [];
  if (typeof MODEL === 'undefined') return rows;
  const d = await Fsx.get(dh, 'MODELS'); if (!d || d.kind !== 'directory') return rows;
  let radioYml = ''; try { const b = await Fsx.read(dh, '/RADIO/radio.yml'); if (b) radioYml = dec8(b); } catch (e) {}
  const cfg = U.parse(text), own = ls.get('etxm.own', {});
  for (const [n, x] of await Fsx.kids(d)){
    if (x.kind !== 'file' || !/\.ya?ml$/.test(n)) continue;
    Busy.step('/MODELS/' + x.name);
    let b; try { b = new Uint8Array(await (await x.getFile()).arrayBuffer()); } catch (e) { continue; }
    if (b.length > 600000) continue;
    const ytxt = dec8(b), info = MODEL.read(ytxt);
    if (!info.ok || U.modelFile(info.name).toLowerCase() !== S.file.toLowerCase()) continue;
    const path = '/MODELS/' + x.name, okey = treeKey + '|' + path.toLowerCase();
    const p = MODEL.plan(cfg, U, ytxt, {radioYml, owned:own[okey] || {ls:[], cf:[]}, units:barUnits(), auto:true});
    let out = ytxt;
    if (p.changes.length){ out = MODEL.apply(ytxt, p.changes); if (!MODEL.verify(ytxt, out, p.changes)){ p.issues.push({sev:'error', id:'verifyFail'}); p.changes = []; out = ytxt; } }
    rows.push({path, data:p.changes.length ? enc8(out) : b, text:true, old:b, st:p.changes.length ? 'changed' : 'same', n:p.changes.length, elsewhere:false, model:{changes:p.changes, issues:p.issues, okey, name:info.name}});
  }
  return rows;
}
/* places in the top bar of EdgeTX on this screen */
const barUnits = () => RADIO.topbarUnits(+scr().split('x')[0]);
/* what the editor created in a model: the only things it may change again later */
function ownRecord(rows){
  const own = ls.get('etxm.own', {});
  for (const r of rows) if (r.model && r.st !== 'same'){
    const o = own[r.model.okey] || (own[r.model.okey] = {ls:[], cf:[]});
    for (const c of r.model.changes) if (c.own){ if (c.own.ls && !o.ls.includes(c.own.ls)) o.ls.push(c.own.ls); if (c.own.cf !== undefined && !o.cf.includes(c.own.cf)) o.cf.push(c.own.cf); }
  }
  ls.set('etxm.own', own);
}
/* SW1..SW6 set the same way: one line */
function mergeSw(list){
  const out = [], seen = {};
  for (const c of list){
    if (c.id !== 'sw'){ out.push(c); continue; }
    const k = c.add ? 'a' : 'm';
    if (seen[k]){ seen[k].sw += ', ' + c.sw; continue; }
    seen[k] = Object.assign({}, c); out.push(seen[k]);
  }
  return out;
}
const STICK_N = () => [t('stRud'), t('stEle'), t('stThr'), t('stAil')];
function modelChangeText(c){
  if (c.id === 'sw') return t(c.add ? 'mcSwAdd' : 'mcSw', {sw:c.sw});
  if (c.id === 'lsAdd') return t(c.role === 'lock' ? 'mcLsLock' : 'mcLsOut', {n:c.n});
  if (c.id === 'lsPersist') return t(c.role === 'lock' ? 'mcPersistOff' : 'mcPersistOn', {n:c.n});
  if (c.id === 'cfScript') return t('mcScript', {i:c.cf + 1});
  if (c.id === 'cfTouch') return t('mcTouch', {i:c.cf + 1, n:c.n});
  if (c.id === 'trim') return t('mcTrim', {s:STICK_N()[c.stick], fm:c.fm});
  if (c.id === 'senFM') return t('mcSenFM', {i:c.sen + 1});
  if (c.id === 'screen') return t(c.touch ? 'mcScreenApp' : 'mcScreen1x1', {n:c.n});
  if (c.id === 'swWarn') return t('mcSwWarn', {sw:c.list.length === 6 ? 'SW1 – SW6' : c.list.join(', ')});
  if (c.id === 'screenAdd') return [t('mcScreenAdd', {n:c.n}), c.opens ? t('mcScreenOpen') : '', c.total > 1 ? t(c.shift != null ? 'mcScreenShift' : 'mcScreenKeep') : ''].filter(Boolean).join(' ');
  if (c.id === 'sfScreen') return t('mcSfScreen', {i:c.cf + 1, a:c.a, b:c.b});
  if (c.id === 'cfScriptOn') return t('mcScriptOn', {i:c.cf + 1});
  if (c.id === 'cfTouchOn') return t('mcTouchOn', {i:c.cf + 1});
  if (c.id === 'sfOn') return t('mcSfOn');
  if (c.id === 'bar') return (c.gone.length ? t('mcBarGone', {list:c.gone.join(', ')}) + ' ' : '') + t('mcBar', {list:[c.page ? t('mcBarPage') : '', c.audio ? t('mcBarAudio') : ''].filter(Boolean).join(', ')});
  return c.id;
}
function modelIssueText(i){
  if (i.id === 'version') return t('miVersion', {v:i.v, list:MODEL.SUPPORTED.join(', ')});
  if (i.id === 'lsOther') return t(i.role === 'lock' ? 'miLsOtherLock' : 'miLsOther', {n:i.n, f:i.func});
  if (i.id === 'lsPersistHand') return t(i.persist === '1' ? 'miPersistOn' : 'miPersistOff', {n:i.n});
  if (i.id === 'cfScriptOff') return t('miScriptOff', {i:i.i});
  if (i.id === 'trimMode') return t('miTrimMode', {v:i.v});
  if (i.id === 'noSensor') return t('miNoSensor', {v:i.v});
  return t('mi_' + i.id);
}
/* a trim given to EdgeTX Switcher no longer trims its stick: said plainly before writing */
const trimsOff = (m) => [...new Set(m.changes.filter(c => c.id === 'trim').map(c => STICK_N()[c.stick]))];
function rowLine(r){
  if (r.model){
    const m = r.model;
    const tr = trimsOff(m);
    return h('li', {class:'xrow st-' + r.st + (m.issues.some(i => i.sev === 'error') ? ' warn' : '')}, h('code', {text:r.path}), h('span', {class:'xst', text:r.st === 'same' ? t('stModelOk') : t('stModel', {n:r.n})}),
      m.changes.length || m.issues.length ? h('ul', {class:'xsub'}, mergeSw(m.changes).map(c => h('li', {text:modelChangeText(c)})), m.issues.map(i => h('li', {class:'mi ' + i.sev, text:modelIssueText(i)})), tr.length ? h('li', {class:'mi warn trimwarn', text:t('trimWarn', {s:tr.join(', ')})}) : null) : null);
  }
  const st = r.st === 'new' ? t('stNew') : r.st === 'same' ? t('stSame') : r.n ? t('stChanged', {n:r.n}) : t('stReplaced');
  return h('li', {class:'xrow st-' + r.st + (r.elsewhere ? ' warn' : '')}, h('code', {text:r.path}), h('span', {class:'xst', text:st}), r.elsewhere ? h('small', {text:t('stElsewhere')}) : null);
}

/* ===================== the working place and the whole set =====================
   The editor works on one set: the buttons file of EdgeTX Switcher, its EdgeTX model, the radio settings
   (radio.yml), EdgeTX Switcher itself and the files the set uses (model picture, sounds, scripts, widgets).
   It comes from one place, the working place (Struct): the structure of Companion, the radio in USB storage
   mode, any copy of an SD card. Saving writes the whole set there; exporting writes it elsewhere and the working
   place stays the same; importing replaces the set by that of another place or of a complete backup, and the
   working place stays the same. Never a part only. */
const SWDIR = '/SCRIPTS/SWPAGE/';
const W = {extra:new Map(), imported:false, radio:null};
const normP = p => '/' + String(p).split('/').filter(Boolean).join('/');
const placeOk = () => Struct.kind === 'handle' && !!Struct.root;
const semverOf = (y) => (/^semver:[ \t]*"?(\d+\.\d+\.\d+)/m.exec(y || '') || [])[1] || '';
/* the radio of the list for a board name of EdgeTX (radio.yml) */
const radioOfBoard = (b) => { b = String(b || '').toLowerCase(); return !b ? null : radioDef().board === b ? radioDef() : U.RADIOS.find(r => r.board === b) || null; };   /* several radios may share a board: the one chosen first */
/* a radio chosen: its screen, its touch screen, its variables; its buttons take the shape of the real ones, which can be changed after */
function pickRadio(id){
  const r = U.RADIOS.find(x => x.id === id); if (!r) return; S.radio = P.radio = r.id;
  if (r.keys){ P.shape = r.keys.shape; if (r.keys.gap !== undefined) P.gapMid = r.keys.gap; } savePrefs(); mcache.clear();
}
/* the set says which radio it is for: the preview follows it (TX15 or TX15 MAX: the same for EdgeTX, the choice stays) */
function followRadio(){ const b = setBoard(), own = U.RADIOS.find(r => r.id === (P.radioPick || {})[b]), r = own || radioOfBoard(b); if (!r || r.id === S.radio) return; pickRadio(r.id); if (!own) toast(t('radioAuto', {name:r.name})); }
const setBoard = () => boardOf(W.radio || '').toLowerCase();
/* a radio chosen by hand: kept for the files of this radio, also after a restart, and shown at once by the page behind the settings */
function radioChosen(id){
  pickRadio(id); const b = setBoard(); if (b){ P.radioPick = Object.assign({}, P.radioPick, {[b]:id}); savePrefs(); } else MV.reread(); STICKUI.reset();
  if (S.cfg) refresh('all'); else if (MV.on) renderTop(); if (MV.on) MV.render();
}
const boardOf = (y) => (/^board:[ \t]*"?([\w-]+)/m.exec(y || '') || [])[1] || '';
function anyDirty(){ return !Demo.on && !!((S.cfg && S.dirty) || MV.dirty || W.imported); }
/* the radio settings of the set: those of the working place, with the changes made in the Model view */
function radioOut(){ const m = MV.getSet(); return m && m.radio != null ? m.radio : W.radio; }
/* two radio.yml compared setting by setting (the checksum and the way the file is written aside):
   {same, list:[{path, a, b}]} (a: the first file, b: the second) */
function radioCompare(a, b){
  let A, B; try { A = ETXYAML.obj(ETXYAML.parse(a).root) || {}; B = ETXYAML.obj(ETXYAML.parse(b).root) || {}; } catch (e) { return {same:a === b, list:[]}; }
  const flat = (o, pre, out) => { for (const [k, v] of Object.entries(o || {})){ if (!pre && (k === 'checksum' || k === 'manuallyEdited' || MODELEDIT.RADIO_OWN.includes(k))) continue; const p = pre ? pre + '/' + k : k; if (v && typeof v === 'object') flat(v, p, out); else out.set(p, v == null ? '' : String(v)); } return out; };
  const fa = flat(A, '', new Map()), fb = flat(B, '', new Map()), list = [];
  for (const k of new Set([...fa.keys(), ...fb.keys()])) if (fa.get(k) !== fb.get(k)) list.push({path:k, a:fa.has(k) ? fa.get(k) : null, b:fb.has(k) ? fb.get(k) : null});
  return {same:!list.length, list};
}
/* a radio setting in words: its name in the Model view when it has one */
function radioSetText(d){
  const top = d.path.split('/')[0], lab = t('mvK_rad_' + top), name = lab !== 'mvK_rad_' + top && !d.path.includes('/') ? lab : d.path;
  const v = (x) => x === null ? t('wsRadAbsent') : x === '' ? '""' : x;
  return name + ' : ' + v(d.a) + ' → ' + v(d.b);
}
function resetSet(){ W.extra = new Map(); W.imported = false; }

/* ---------- places to read: a folder, the files of a folder (read only), a backup held in memory ---------- */
function srcHandle(hd, name){
  return {name, hd,
    read:async (p) => { try { return await Fsx.read(hd, p); } catch (e) { return null; } },
    async list(dir, deep){
      const out = []; let d = null; try { d = await Fsx.get(hd, dir); } catch (e) {}
      if (!d || d.kind !== 'directory') return out;
      const walk = async (x, base, depth) => { for (const [, y] of await Fsx.kids(x)){ const p = base + '/' + y.name; if (y.kind === 'file') out.push(p); else if (deep && depth < 12) await walk(y, p, depth + 1); } };
      await walk(d, normP(dir) === '/' ? '' : normP(dir), 0); return out;
    }};
}
function srcStruct(){ return placeOk() ? srcHandle(Struct.root, Struct.say()) : null; }
/* the EdgeTX models of a place */
async function srcModels(src){
  const out = [];
  for (const p of await src.list('/MODELS')){
    if (!/\.ya?ml$/i.test(p) || /\/labels\.ya?ml$/i.test(p)) continue;
    Busy.step(p);
    const b = await src.read(p); if (!b || b.length > 600000) continue;
    const text = dec8(b); if (!/^(semver|header):/m.test(text)) continue;
    const info = MODEL.read(text);
    out.push({path:p, file:p.split('/').pop(), name:info.ok ? info.name : '', text});
  }
  return out.sort((a, b) => a.file.localeCompare(b.file, undefined, {numeric:true}));
}
/* the set of this model in another place, or null */
async function findSet(src, file){
  const T = await readTree(src), m = T.models.find(x => fileOfModel(x).toLowerCase() === String(file).toLowerCase());
  return m ? {model:m, file:T.txt(m) ? T.txt(m).split('/').pop() : fileOfModel(m), txt:T.txt(m)} : null;
}
/* the files a set uses besides itself: model picture, sounds, function / light / mixer scripts, Lua widgets */
function usedPaths(cfg, ytxt, rtxt){
  const files = new Set(), widgets = new Set(), lang = (/^ttsLanguage:[ \t]*"?([A-Za-z]{2,3})/m.exec(rtxt || '') || [])[1] || 'en';
  if (cfg){ try { for (const p of soundsUsed(cfg)) files.add(p); } catch (e) {} }
  const fns = (l) => { for (const f of Object.values(l || {})){
    if (!f || f.def === undefined) continue; const a = String(f.def).split(',')[0].trim(); if (!a) continue;
    if (f.func === 'PLAY_SCRIPT'){ if (a.toLowerCase() !== 'swpage') files.add('/SCRIPTS/FUNCTIONS/' + a + '.lua'); }
    else if (f.func === 'RGB_LED') files.add('/SCRIPTS/RGBLED/' + a + '.lua');
    else if (f.func === 'PLAY_TRACK' || f.func === 'BACKGND_MUSIC') files.add('/SOUNDS/' + lang + '/' + a + '.wav');
  } };
  let o = null; try { o = ytxt ? ETXYAML.obj(ETXYAML.parse(ytxt).root) : null; } catch (e) {}
  if (/^customFn:/m.test(rtxt || '')) try { fns((ETXYAML.obj(ETXYAML.parse(rtxt).root) || {}).customFn); } catch (e) {}   /* the global functions of the radio */
  if (o){
    const bm = o.header && String(o.header.bitmap || '').trim(); if (bm) files.add('/IMAGES/' + bm);
    fns(o.customFn);
    for (const s of Object.values(o.scriptsData || {})) if (s && s.file) files.add('/SCRIPTS/MIXES/' + String(s.file).trim() + '.lua');
    const zones = (l) => { for (const z of Object.values((l && l.zones) || {})) if (z && z.widgetName) widgets.add(String(z.widgetName)); };
    for (const sc of Object.values(o.screenData || {})) zones(sc && sc.layoutData);
    zones(o.topbarData);
  }
  return {files:[...files], widgets:[...widgets].filter(n => !/^(SwPage|SwPgNum|SwAudio)$/i.test(n))};
}
/* ---------- themes (/THEMES/<folder>/theme.yml): the radio looks its theme up by the NAME written in theme.yml ---------- */
const themeName = (rtxt) => (/^selectedTheme:[ \t]*"?([^"\r\n]*)"?[ \t]*\r?$/m.exec(rtxt || '') || [])[1] || '';
function themeRead(text){
  const name = (/^[ \t]+name:[ \t]*"?([^"\r\n]*?)"?[ \t]*\r?$/m.exec(text) || [])[1] || '', colors = {};
  for (const m of text.matchAll(/^[ \t]+([A-Z][A-Z0-9_]*):[ \t]*(?:0x|#)([0-9A-Fa-f]{6})/gm)) colors[m[1]] = m[2].toUpperCase();
  return {name, colors, text};
}
async function srcThemes(src){
  const out = [];
  let l = []; try { l = await src.list('/THEMES', true); } catch (e) {}   /* a folder that does not answer stops nothing: the theme is said to be missing */
  for (const p of l){
    const m = /^\/THEMES\/([^/]+)\/theme\.yml$/i.exec(p); if (!m) continue;
    const b = await src.read(p); if (!b || b.length > 20000) continue;
    const x = themeRead(dec8(b)); if (x.name) out.push(Object.assign(x, {folder:m[1]}));
  }
  /* the files made in the editor and not saved yet */
  for (const x of W.extra.values()){ const m = /^\/THEMES\/([^/]+)\/theme\.yml$/i.exec(x.path); if (!m) continue; const y = Object.assign(themeRead(dec8(x.data)), {folder:m[1], fresh:true}), i = out.findIndex(o => o.folder.toLowerCase() === m[1].toLowerCase()); if (i >= 0) out[i] = y; else out.push(y); }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}
/* what the Lua scripts of the set may ask for: the files of the place they name, by their path or, for a sound, by its name */
async function scriptFiles(src, m, rtxt, add){
  const lang = (/^ttsLanguage:[ \t]*"?([A-Za-z]{2,3})/m.exec(rtxt || '') || [])[1] || 'en', done = new Set();
  for (let more = true, k = 0; more && k < 4; k++){ more = false;
    for (const [q, x] of [...m]) if (/^\/scripts\/.+\.lua$/.test(q) && !/^\/scripts\/rgbled\//.test(q) && !done.has(q)){
      done.add(q); const words = new Set(), dirs = new Set(['/SOUNDS/' + lang]); for (const z of dec8(x.data).matchAll(/"([^"\n]{1,80})"|'([^'\n]{1,80})'/g)){ const w = z[1] || z[2]; words.add(w.toLowerCase()); const d = /^\/?(SOUNDS\/[^/]+)(\/.*)?$/i.exec(w); if (d) dirs.add('/' + d[1]); }
      for (const w of words) if (/^\/?[\w-]+\/.*[^/]$/.test(w)){ for (const p of [w, w + '.lua']){ const z = p[0] === '/' ? p : '/' + p; if (!m.has(z) && /\.\w{2,4}$/.test(z) && !/^\/sounds\/[^/]+\/system\//.test(z) && await add(z)) more = true; } }
      for (const d of dirs) for (const p of await src.list(d)){ const n = p.split('/').pop().toLowerCase(); if (/\.wav$/.test(n) && !m.has(p.toLowerCase()) && (words.has(n) || words.has(n.slice(0, -4)) || words.has('/' + n) || words.has('/' + n.slice(0, -4)))) await add(p); }
    } }
}
async function readUsed(src, cfg, ytxt, rtxt){
  const u = usedPaths(cfg, ytxt, rtxt), m = new Map();
  m.missing = [];   /* used by the set, not found in the place */
  const add = async (p) => { Busy.step(p); const b = await src.read(p); if (b && b.length < 8000000) m.set(p.toLowerCase(), {path:p, data:b}); return !!b; };
  for (const p of u.files) if (!(await add(p))) m.missing.push(p);
  try { await scriptFiles(src, m, rtxt, add); } catch (e) {}
  /* the theme of the radio: its folder */
  const th = themeName(rtxt);
  if (th && th !== 'EdgeTX Default'){ const f = (await srcThemes(src)).find(x => sameTheme(x.name, th) && !x.fresh); if (!f) m.missing.push('/THEMES (' + th + ')'); else { for (const p of await src.list('/THEMES/' + f.folder)) await add(p); } }
  for (const w of u.widgets) for (const p of await src.list('/WIDGETS/' + w, true)) if (!/\.luac$/i.test(p)) await add(p);
  return m;
}
/* the set of a place: buttons file, model, radio settings, files used */
async function readSet(src, sel){
  Busy.open(t('bzRead', {name:src.name}), 'read');
  try {
    let txt = null;
    if (sel.txt){ Busy.step(sel.txt); const b = await src.read(sel.txt); if (b) txt = decode(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); }
    Busy.step('/RADIO/radio.yml');
    const rb = await src.read('/RADIO/radio.yml'), radio = rb ? dec8(rb) : null;
    let cfg = null; if (txt !== null){ try { cfg = U.parse(txt); } catch (e) {} }
    const model = sel.model || null;
    const used = await readUsed(src, cfg, model && model.text, radio);
    return {txt, cfg, model, radio, used};
  } finally { await Busy.close(); }
}
/* the model that goes with a buttons file, read from the working place (or none) */
async function syncModelFor(file){
  const src = srcStruct();
  W.radio = null;
  if (!src){ MV.clearSet(); return; }
  try { const rb = await src.read('/RADIO/radio.yml'); if (rb) W.radio = dec8(rb); } catch (e) {} followRadio();
  let models = []; try { models = await srcModels(src); } catch (e) {}
  const m = modelFor(models, file);
  if (m) MV.loadSet(m.text, W.radio, m.path); else MV.clearSet();
}

/* ---------- the set of the project, read again from its folder ---------- */
async function openSet(src, sel, handleOf){
  const set = await readSet(src, sel);
  W.radio = set.radio; resetSet(); followRadio();
  MV.loadSet(set.model.text, set.radio, set.model.path); S.srcPath = sel.txt;
  await loadText(set.txt, sel.file, await handleOf(sel.txt), 'opened', true); if (MV.on) MV.render();
}
async function openAgain(file){ const src = srcStruct(), sel = src && await wholeSet(src, Struct.root, file || S.file); if (!sel) return false; MV.clearSet(); await openSet(src, sel, (p) => Struct.handleOf(p)); if (sel.out) await profileSummary(sel.out, sel.file); return true; }
/* another model of the same project */
async function changeModel(){
  if (demoStop() || !placeOk() || !(await confirmLoseChanges())) return;
  const src = srcStruct(), T = await readTree(src), now = T.models.find(m => fileOfModel(m).toLowerCase() === S.file.toLowerCase());
  const m = await dialog(t('pjModelT'), (close) => modelList(T, close, now), [{l:t('cancel'), v:null}], {nolog:true, noinput:true}); if (!m || m === now) return;
  const sel = await setFor(src, Struct.root, T, m); if (!sel) return; MV.clearSet(); await openSet(src, sel, (p) => Struct.handleOf(p)); if (sel.out) await profileSummary(sel.out, sel.file);
}

/* ---------- the places remembered (radio, structure, other copies) ---------- */
async function choosePlace(title, intro){
  const cur = Struct.rec && Struct.rec.id, dests = (await destList()).filter(d => d.id !== cur && !d.hd.app);
  let r = 'pick'; if (dests.length) r = await dialog(title, (close) => h('div', {class:'xmenu', id:'wsPlaces'}, intro ? h('p', {class:'help', text:intro}) : null,
    h('div', {class:'xrec'}, dests.map(d => h('div', {class:'xdrow'},
        h('button', {class:'xdest', on:{click:() => close({dest:d})}}, h('b', null, rootSign(d.proj ? false : d.root !== undefined ? d.root : d.src === 'radio' ? true : rootOf(d.hd)), h('span', {text:destName(d)})),
          h('small', {text:(d.ver ? 'EdgeTX ' + d.ver + ' · ' : '') + t('exLast', {date:fmtDate(d.ts)})})),
        d.proj ? null : h('button', {class:'xforget', title:t('exRename'), 'aria-label':t('exRename') + ' : ' + destName(d), svg:SVG.edit, on:{click:(e) => { e.stopPropagation(); close({rename:d}); }}}),
        d.proj ? null : h('button', {class:'xforget', title:t('exForget'), 'aria-label':t('exForget') + ' : ' + destName(d), svg:SVG.close, on:{click:async (e) => { e.stopPropagation(); const row = e.currentTarget.closest('.xdrow'); await destForget(d); row.remove(); }}})))),
    h('button', {class:'xopt', id:'wsPickDir', on:{click:() => close('pick')}}, h('span', {class:'xic', svg:SVG.open}), h('span', {class:'xtx'}, h('b', {text:t('wsPickDir')})))),
    [{l:t('cancel'), v:null}], {nolog:true, noinput:true});
  if (!r) return null;
  if (r.rename){
    const inp = h('input', {class:'in', value:destName(r.rename), maxlength:40, 'aria-label':t('exRename')});
    const v = await dialog(t('exRename'), [h('div', {class:'f'}, h('label', {text:t('exRenameQ')}), inp)], [{l:t('cancel'), v:null}, {l:t('ok'), v:() => inp.value.trim(), pri:true}]);
    if (v !== null && v !== undefined) await destRename(r.rename, v);
    return choosePlace(title, intro);
  }
  let hd, chk;
  if (r === 'pick'){ const p = await pickTree({any:true}); if (!p) return null; hd = p.hd; chk = p.chk; }
  else { const tr = await getTree(r.dest, title); if (!tr) return null; hd = tr.hd; chk = tr.chk; }
  await Busy.close();
  await checkInterrupted(hd, r.dest ? destName(r.dest) : dirName(hd));
  let same = false; try { same = placeOk() && await Struct.root.isSameEntry(hd); } catch (e) {} if (same) return {hd, chk, same, name:Struct.say()};
  const root = await rootKnown(hd), y = await Fsx.read(hd, '/RADIO/radio.yml').catch(() => null), rd = y && root !== false ? radioOfBoard(boardOf(dec8(y))) : null;
  const d = await destRemember(hd, chk.ver, {forced:!!chk.forced, root, label:rd ? rd.model : ''});
  return {hd, chk, d, name:destName(d), same:false};
}

/* ---------- Import: the set of another place or of a backup replaces the one of the editor ---------- */
const stText = (st) => t(st === 'gone' ? 'wsStGone' : st === 'same' ? 'wsStSame' : st === 'new' ? 'wsStNew' : st === 'absent' ? 'wsStAbsent' : st === 'keep' ? 'wsStKeep' : 'wsStRepl');
function setLine(id, label, path, st, extra){
  return h('li', {class:'xrow st-' + (st === 'absent' || st === 'keep' ? 'same' : st), 'data-ws':id}, h('b', {class:'wslab', text:label}), h('code', {text:path || ''}), h('span', {class:'xst', text:stText(st)}),
    extra && extra.length ? h('ul', {class:'xsub'}, extra.filter(Boolean).map(x => typeof x === 'string' ? h('li', {text:x}) : x)) : null);
}
async function importSet(src){
  const title = t('wsImpTitle', {name:src.name});
  const sel = await findSet(src, S.file);
  if (!sel){ if (await dialog(title, h('p', {id:'wsNoSame', text:t('wsNoSame', {file:baseName(S.file), name:src.name})}), [{l:t('cancel'), v:false}, {l:t('pjNew'), v:true, pri:true}], {nolog:true})) return newProject(); return; }
  const set = await readSet(src, sel);
  const cur = MV.getSet(), local = S.cfg ? U.serialize(S.cfg) : null, pl = srcStruct();
  /* files used: those that the working place does not have the same */
  const extra = new Map();
  if (set.used.size){
    Busy.open(t('bzRead', {name:pl ? pl.name : src.name}), 'read');
    try { for (const [k, x] of set.used){ Busy.step(x.path); const b = pl ? await pl.read(x.path) : null; if (!b || !sameBytes(b, x.data)) extra.set(k, x); } } finally { await Busy.close(); }
  }
  const stTxt = set.txt === null ? (local === null ? 'absent' : 'keep') : local === null ? 'new' : set.txt === local ? 'same' : 'changed';
  const stMod = !set.model ? (cur ? 'keep' : 'absent') : !cur ? 'new' : set.model.text === cur.text ? 'same' : 'changed';
  const stRad = set.radio === null ? (W.radio ? 'keep' : 'absent') : !W.radio ? 'new' : set.radio === W.radio || radioCompare(W.radio, set.radio).same ? 'same' : 'changed';
  const md = stMod === 'changed' && MV.diffNames ? MV.diffNames(set.model.text, cur.text) : null;
  if (![stTxt, stMod, stRad].some(s => s === 'new' || s === 'changed') && !extra.size){ await dialog(title, [h('p', {id:'wsImpSame', text:t('wsImpSame', {name:src.name})})]); return; }
  const impCrit = [...new Set([...(stMod === 'changed' ? MODELEDIT.criticalDiff({model:cur.text}, {model:set.model.text}) : []), ...(stRad === 'changed' ? MODELEDIT.criticalDiff({radio:W.radio}, {radio:set.radio}) : [])])];
  const body = [h('p', {id:'wsImpIntro', text:t('wsImpIntro', {name:src.name})}),
    h('ul', {class:'xplan', id:'wsImpList'},
      setLine('txt', t('wsTxt'), SWDIR + sel.file, stTxt, [stTxt === 'changed' ? t('stChanged', {n:diffLines(local, set.txt)}) : null]),
      setLine('model', t('wsModel'), set.model ? set.model.path : cur ? cur.path : '', stMod, md ? [[md.groups.join(', '), md.parts.join(', ')].filter(Boolean).join(' ; ')] : []),
      setLine('radio', t('wsRadio'), '/RADIO/radio.yml', stRad, []),
      setLine('used', t('wsUsed'), '', extra.size ? 'changed' : set.used.size ? 'same' : 'absent', extra.size ? [t('wsUsedN', {n:extra.size}), ...[...extra.values()].slice(0, 12).map(x => x.path)] : [])),
    S.dirty || MV.dirty ? h('p', {class:'hint warn', text:t('wsImpDirty')}) : null,
    critBox(impCrit), 
    set.used.missing && set.used.missing.length ? h('p', {class:'hint warn', id:'wsMissing', text:t('wsMissing', {n:set.used.missing.length, name:src.name, list:set.used.missing.slice(0, 8).join(', ') + (set.used.missing.length > 8 ? '…' : '')})}) : null,
    stRad === 'changed' ? h('div', {class:'hint warn', id:'wsImpRad'}, h('p', {text:t('wsImpRadDiff')}), h('ul', {class:'xsub'}, radioCompare(W.radio, set.radio).list.slice(0, 15).map(d => h('li', {text:radioSetText(d)})))) : null,
    h('p', {class:'hint', id:'wsImpKeep', text:t('wsImpWrite', {place:Struct.say()})})];
  if (!(await dialog(title, body, [{l:t('cancel'), v:null}, {l:t('wsImpGoWrite', {place:Struct.say()}), v:true, pri:true}]))) return;
  if (local !== null) await addVersion('beforeImport', local);
  if (set.txt !== null){
    if (S.cfg && sel.file.toLowerCase() === S.file.toLowerCase()){
      S.undo = []; S.redo = []; S.cfg = U.parse(set.txt); S.sel = null; tFresh = tStale = true; simReset();   /* a whole set replaced: the earlier steps belong to the other one (histories and automatic copies keep it) */
      if (S.view === 'page' && S.page >= S.cfg.pages.length) S.page = 0;
      await addVersion('imported', set.txt);
    } else await loadText(set.txt, sel.file, null, 'imported', true);
  } else if (!S.cfg){
    const c = U.newCfg(); c.general.kv.LANGUAGE = {v:I18N.code(), pre:[], cm:''};
    await loadText(U.serialize(c), sel.file, null, null, true);
  }
  if (set.radio !== null && stRad !== 'same'){ W.radio = set.radio; followRadio(); }
  if (set.model){
    /* the model keeps its place in the working place: the file it was read from there */
    MV.loadSet(set.model.text, W.radio, cur ? cur.path : set.model.path);
  } else if (set.radio !== null && stRad !== 'same') MV.setRadio(W.radio);
  for (const [k, x] of extra) W.extra.set(k, x);
  W.imported = true; S.dirty = true; S.cleanText = null; chSrc.key = '';
  refresh('all'); if (MV.on) MV.render();
  logAdd('info', t('wsImpDone', {name:src.name, place:Struct.say() || '—'}));
  /* the working place takes the imported set at once: nothing is left to save */
  const done = await writeSetTo(Struct.root, {ok:true, ver:await structVer()}, Struct.say(), Struct.key(), true, {auto:true});
  if (!done){ saveDraftSoon(); await dialog(title, h('p', {class:'warn', id:'wsImpNotWritten', text:t('wsImpNotWritten', {place:Struct.say()})})); }
}
async function importPlace(){
  if (demoStop() || !placeOk()) return;
  if (!Struct.canPick()){ const x = await askTree(); return x ? importSet(srcHandle(x.hd, x.hd.name)) : undefined; }
  const p = await choosePlace(t('pjUpdate'), ''); if (!p) return;
  if (p.same){ await dialog(t('pjUpdate'), h('p', {id:'wsSamePlace', text:t('wsImpIsPlace', {name:p.name})})); return; }
  return importSet(srcHandle(p.hd, p.name));
}
/* ---------- the editor itself: the latest version, checked on the Internet before anything is written ---------- */
const Upd = {v:'', ts:0, state:''};
async function editorCheck(){
  const official = location.origin + '/' === PROJECT_SITE || ls.get('etxm.updTest', false);
  if (!official) return {state:'local'};
  try {
    const ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ctl && ctl.abort(), 6000);
    const r = await fetch('version.json?t=' + Date.now(), {cache:'no-store', signal:ctl ? ctl.signal : undefined}); clearTimeout(tm);
    if (!r.ok) throw new Error(r.status);
    const v = String((await r.json()).editor || '').replace(/^v/, ''); if (!/^\d+\.\d+\.\d+$/.test(v)) throw new Error('version');
    Object.assign(Upd, {v, ts:Date.now(), state:verCmp(v, APP_VERSION) > 0 ? 'new' : 'ok'});
    return {state:Upd.state, v};
  } catch (e) { return {state:'offline'}; }
}
/* null: nothing is written (a newer editor: it is updated first, the work kept) */
async function editorGate(){
  Busy.open(t('wsVerChecking'), 'read'); Busy.step(APP_VERSION);
  let c; try { c = await editorCheck(); } finally { await Busy.close(); }
  logAdd('info', t('wsVerLog', {v:APP_VERSION, s:c.state + (c.v ? ' ' + c.v : '')}));
  if (c.state === 'new'){
    const r = await dialog(t('wsVerNewT'), [h('p', {id:'wsVerNew', text:t('wsVerNew', {v:c.v, cur:APP_VERSION})}), h('p', {class:'hint', text:t('wsVerKeep')})], [{l:t('cancel'), v:null}, {l:t('updInstall'), v:'upd', pri:true}]);
    if (r === 'upd') await updateNow();
    return null;
  }
  return c;
}
const gateLine = (c) => h('p', {class:c.state === 'ok' ? '' : 'warn', id:'wsVer', text:t(c.state === 'ok' ? 'wsVerOk' : c.state === 'local' ? 'wsVerLocal' : 'wsVerOff', {v:APP_VERSION})});
/* the work of the editor, kept while it reloads for an update */
const stashWork = () => stashSet('wsStash', Date.now());
async function stashSet(key, ts){
  if (!S.cfg) return;
  const m = MV.getSet();
  try { await Store.kvSet(key, {file:S.file, text:U.serialize(S.cfg), dirty:!!S.dirty, model:m ? {text:m.text, path:m.path} : null, radio:radioOut(), extra:[...W.extra.values()].map(x => ({path:x.path, data:x.data})), imported:W.imported || MV.dirty, ts}); } catch (e) {}
}
async function unstashWork(key, draft){
  key = key || 'wsStash';
  let s = null; try { s = await Store.kvGet(key); } catch (e) {}
  if (!s || !s.text || (draft && s.file !== draft.file)) return false;
  if (!draft){ try { await Store.kvSet(key, null); } catch (e) {} }
  else if ((draft.ts || 0) > (s.ts || 0)) s.text = draft.text;   /* the buttons were kept a moment later than the set */
  W.radio = s.radio || null; resetSet(); followRadio();
  if (s.model) MV.loadSet(s.model.text, W.radio, s.model.path); else MV.clearSet();
  const hd = placeOk() ? await Struct.handleOf(SWDIR + s.file) : null;
  S.srcPath = hd ? SWDIR + s.file : '';
  await loadText(s.text, s.file, hd, null, true);
  for (const x of s.extra || []) W.extra.set(x.path.toLowerCase(), {path:x.path, data:new Uint8Array(x.data)});
  W.imported = !!s.imported;
  if (s.dirty || s.imported){ S.dirty = true; S.cleanText = null; }
  refresh('all'); if (!draft) toast(t('wsStashBack'));
  return true;
}

/* ---------- Save / Export a copy: the whole set, written and read back ---------- */
/* the set to write, from what the editor holds; withUsed: the files used, read in the working place */
/* the model to write: the one held, and what EdgeTX Switcher needs in it. o: {bar:{page, audio}} the indicators chosen, or {auto:true} */
function modelOut(m, o){
  const own = ls.get('etxm.own', {}), okey = Struct.key() + '|' + m.path.toLowerCase(), p = MODEL.plan(S.cfg, U, m.text, Object.assign({radioYml:W.radio || '', owned:own[okey] || {ls:[], cf:[]}, units:barUnits()}, o));
  let out = m.text;
  if (p.changes.length){ const x = MODEL.apply(m.text, p.changes); if (MODEL.verify(m.text, x, p.changes)) out = x; else { p.issues.push({sev:'error', id:'verifyFail'}); p.changes = []; } }
  let R = null; try { R = ETXYAML.read(out, {kind:'model'}); } catch (e) {}
  return {p, out, ok:!!R && R.known && !ETXYAML.serious(R.issues).length};
}
async function outSet(withUsed, opt){
  const text = await readyText(); if (text === null) return null;
  const files = []; let mplan = null, mout = null;
  files.push({path:SWDIR + S.file, data:enc8(text), text:true, kind:'txt'});
  const m = MV.getSet();
  if (m){
    const mo = modelOut(m, opt || {auto:true}); mplan = mo.p; mout = mo.out;
    if (!mo.ok) return {stop:t('wsBadModel', {path:m.path})};
    files.push({path:m.path, data:enc8(mout), text:true, kind:'model', mname:m.name, model:{changes:mplan.changes, issues:mplan.issues, name:m.path.split('/').pop(), whole:true}});
  }
  const rad = radioOut();
  if (rad) files.push({path:'/RADIO/radio.yml', data:enc8(rad), text:true, kind:'radio'});
  const pkg = await swPackage();
  if (pkg) for (const [p, s2] of Object.entries(pkg)) files.push({path:p, data:typeof s2 === 'string' ? enc8(s2) : s2, text:typeof s2 === 'string', kind:'pkg'});
  let used = new Map(), missing = [];
  if (withUsed){ const pl = srcStruct(); if (pl){ Busy.open(t('bzRead', {name:pl.name}), 'read'); try { used = await readUsed(pl, S.cfg, mout, rad); missing = (used.missing || []).filter(p => !W.extra.has(p.toLowerCase())); } finally { await Busy.close(); } } }
  /* a theme made here and not chosen in the end is not written */
  const thn = themeName(rad), thKeep = new Set([...W.extra.values()].map(x => (/^\/THEMES\/([^/]+)\/theme\.yml$/i.exec(x.path) || [])[1] && themeRead(dec8(x.data)).name === thn ? x.path.split('/')[2].toLowerCase() : '').filter(Boolean));
  const pic = /^\s+bitmap:[ \t]*"?([^"\r\n]*)"?/m.exec(mout || '');   /* nor a picture replaced by another one */
  for (const [k, x] of W.extra){ const m2 = /^\/themes\/([^/]+)\//.exec(k); if (/^\/images\//.test(k) && m && (!pic || k !== '/images/' + pic[1].trim().toLowerCase())) continue; if (!m2 || thKeep.has(m2[1])) used.set(k, x); }
  for (const x of used.values()) files.push({path:x.path, data:x.data, kind:'used'});
  return {files, text, mplan, mout, model:m, pkg:!!pkg, radio:rad, missing};
}
/* what writing does, in a few lines: one per part of the set */
function setRows(rows, o){
  const by = k => rows.filter(r => r.kind === k), one = k => by(k)[0] || null;
  const tx = one('txt'), mo = one('model'), ra = one('radio'), pk = by('pkg'), us = by('used'), lone = rows.filter(r => r.model && r.kind !== 'model');
  const pst = !pk.length ? 'absent' : pk.every(r => r.st === 'same') ? 'same' : o.inst ? 'changed' : 'new';
  const mExtra = [];
  if (mo){
    if (mo.st === 'changed' && mo.old && MV.diffNames){ const d = MV.diffNames(dec8(mo.data), dec8(mo.old)); const s = [d.groups.join(', '), d.parts.join(', ')].filter(Boolean).join(' ; '); if (s) mExtra.push(t('wsModelParts', {list:s})); }
    for (const c of mergeSw(mo.model.changes)) mExtra.push(modelChangeText(c));
    for (const i of mo.model.issues) if (o.auto || i.sev !== 'error') mExtra.push(h('li', {class:'mi ' + i.sev, text:modelIssueText(i)}));
    const tr = trimsOff(mo.model); if (tr.length) mExtra.push(h('li', {class:'mi warn trimwarn', text:t('trimWarn', {s:tr.join(', ')})}));
  }
  const ust = !us.length ? 'absent' : us.every(r => r.st === 'same') ? 'same' : us.some(r => r.st === 'changed') ? 'changed' : 'new', un = st => us.filter(r => r.st === st).length;
  return h('ul', {class:'xplan', id:'wsList'},
    setLine('pkg', t('wsPkg'), SWDIR, pst, pst === 'same' ? [t('wsPkgSame', {v:SWPKG.version})] : pst === 'changed' ? [t('wsPkgUpd', {a:o.inst, v:SWPKG.version, n:pk.filter(r => r.st !== 'same').length})] : pst === 'new' ? [t('wsPkgNew', {v:SWPKG.version})] : [t('inNone')]),
    tx ? setLine('txt', t('wsTxt'), tx.path, tx.st, tx.st === 'changed' && tx.n ? [t('stChanged', {n:tx.n})] : []) : null,
    by('gone').map(r => setLine('gone', t('wsGone'), r.path, 'gone')),
    mo ? setLine('model', t('wsModel'), mo.path, mo.st, mExtra) : lone.length ? lone.map(rowLine) : setLine('model', t('wsModel'), '', 'absent', [t('wsNoModelSet')]),
    ra ? setLine('radio', t('wsRadio'), ra.path, ra.st, []) : o.radioSame ? setLine('radio', t('wsRadio'), '/RADIO/radio.yml', 'same', [t('wsRadSameSet')]) : setLine('radio', t('wsRadio'), '/RADIO/radio.yml', o.radioNote ? 'keep' : 'absent', o.radioNote ? [o.radioNote] : []),
    setLine('used', t('wsUsed'), '', ust, us.length ? [t('wsUsedCount', {a:un('new'), b:un('changed'), c:un('same')}), ...us.filter(r => r.st !== 'same').slice(0, 15).map(r => r.path)] : []));
}
/* where EdgeTX Switcher goes on the radio: the number of its screen among those of the pilot, and the two indicators of the top bar, drawn as they will be */
const barAsks = (p) => !!p && !p.issues.some(i => i.id === 'noScreen') && ((p.place && p.place.total > 1) || (p.bar && (p.bar.page.can || p.bar.audio.can)));
function barBox(p, pick){
  const b = p.bar && (p.bar.page.can || p.bar.audio.can) ? p.bar : null, q = p.place && p.place.total > 1 ? p.place : null, bad = !!b && !b.ok;
  const sel = (o) => pick(Object.assign({at:p.place ? p.place.at : 0}, p.bar ? {bar:{page:p.bar.page.on, audio:p.bar.audio.on}, drop:p.bar.gone.map(z => z.i)} : {}, o));
  const one = (k) => b[k].can ? h('label', {class:'wsopt'}, h('input', {type:'checkbox', id:'bar_' + k, checked:b[k].on, on:{change:(e) => sel({bar:Object.assign({page:b.page.on, audio:b.audio.on}, {[k]:e.target.checked})})}}), h('span', {text:t(k === 'page' ? 'barPage' : 'barAudio')})) : null;
  let k = 0; const nums = q ? [...Array(q.total).keys()].map(i => i + 1) : [], drop = b ? b.gone.map(z => z.i) : [], cut = !!b && b.short;
  const cell = (z) => { const free = !z.put && z.name && !z.own && cut, c = z.put ? 'put' : z.name ? '' : 'free', x = z.name === 'SwPgNum' && z.put ? '1/' + S.cfg.pages.length : z.name === 'SwAudio' && z.put ? 'AUDIO ON' : z.name, st = 'flex:' + z.w + ' 1 0';
    return free ? h('button', {type:'button', class:'take', style:st, 'data-drop':String(z.i), title:t('barTake', {name:z.name}), 'aria-label':t('barTake', {name:z.name}), on:{click:() => sel({drop:drop.concat(z.i)})}}, h('span', {text:x}), h('i', {text:'✕'})) : h('span', {class:c, style:st, text:x}); };
  return h('fieldset', {class:'wsbar' + (bad ? ' bad' : ''), id:'wsBar'}, h('legend', {text:t('barOn')}),
    q ? h('span', {class:'lab', id:'scrLab', text:t('scrWhere')}) : null,
    q ? h('div', {class:'scrrow', role:'group', 'aria-labelledby':'scrLab'}, nums.map(i => { const mine = i === q.at, w = mine ? t('scrBtns') : q.others[k++].join(', ') || t('scrEmpty'); return h('button', {type:'button', id:'scrAt' + i, class:mine ? 'put' : '', 'aria-pressed':String(mine), title:mine ? '' : t('scrPut', {n:i}), on:{click:() => { if (!mine) sel({at:i}); }}}, h('b', {text:String(i)}), h('small', {text:w})); })) : null,
    b ? h('span', {class:'lab', text:t('barT')}) : null,
    b ? h('div', {class:'barrow' + (cut ? ' cut' : ''), role:'group', 'aria-label':t('barRoom', {need:b.need(), free:b.free, units:b.units})}, h('i', {class:'barlogo'}), (b.out || b.zones).map(cell)) : null,
    b && b.gone.length ? h('div', {class:'bargone', id:'barGone'}, h('span', {text:t('barGone')}), b.gone.map(z => h('button', {type:'button', class:'btn small', 'data-back':String(z.i), title:t('barBack', {name:z.name}), text:z.name + ' ↩', on:{click:() => sel({drop:drop.filter(i => i !== z.i)})}}))) : null,
    b ? h('div', {class:'baropt'}, one('page'), one('audio')) : null,
    !b ? null : bad ? h('p', {class:'warn', id:'barFull', role:'alert', text:t('barFull', {need:b.need(), free:b.free, units:b.units})}) : h('p', {class:'barroom', id:'barFree', text:t('barRoom', {need:b.need(), free:b.free, units:b.units})}));
}
/* the radio there is of another kind: the buttons are read as it would read them (its screen, its keys) */
function otherRadio(y){
  const b = boardOf(y || ''), mine = setBoard() || radioDef().board; if (!b || b === mine || b === radioDef().board) return [];
  const d = U.RADIOS.find(x => x.board === b); if (!d) return [t('fixRadioNo', {name:b})];
  let e = null; try { e = RADIO.load(S.text, d, d.scr).err; } catch (x) { e = {msg:String(x && x.message || x)}; }
  return e ? [t('fixRadio', {name:d.brand + ' ' + d.model, why:e.msg})] : [];
}
/* after the copy to a radio: which model to choose there, and which screen has the buttons (EdgeTX opens on another one) */
function whereButtons(l, y){
  const cur = y ? '/models/' + currentModel(y).toLowerCase() : '', row = l.find(r => r.path.toLowerCase() === cur) || l[0]; if (!row || !y) return [];
  const m = MODEL.read(dec8(row.data)), k = Object.keys(m.scr).sort((a, b) => a - b).findIndex(i => Object.values((((m.scr[i] || {}).layoutData || {}).zones) || {}).some(z => z.widgetName === 'SwPage'));
  return k < 0 ? [] : [currentModel(y) && row.path.toLowerCase() !== cur ? t('wsNextModel', {m:m.name || S.file.replace(/\.txt$/i, '')}) : '', k ? t('wsNextAt', {n:k + 1}) : t('wsNextFirst')];
}
/* what the editor cannot put right by itself: said first; the copy to the radio waits, the project can be saved */
const stopBox = (list, place) => list.length ? h('div', {class:'wsstop', id:'wsFix', role:'alert'}, h('b', {text:t(place ? 'fixPlace' : 'fixT')}), h('ul', null, list.map(x => h('li', {text:x})))) : null;
async function writeSetTo(hd, chk, dname, dkey, asPlace, opts){
  opts = opts || {};   /* auto: after an import, already confirmed: no second question */
  const gate = await editorGate(); if (!gate) return false;
  const set = await outSet(!asPlace, opts.auto ? {auto:true} : {}); if (!set) return false;
  const title = t(asPlace ? 'wsSaveT' : 'wsCopyT', {name:dname});
  if (set.stop){ await dialog(title, h('p', {class:'warn', id:'wsStop', text:set.stop})); return; }
  if (!(await grant(hd))){ await dialog(title, h('p', {text:t('exPerm', {name:dname})})); return; }
  Busy.open(t('bzRead', {name:dname}), 'read');
  let rows = [], stop = null, radioNote = '', inst = null, radioSame = false, radioDiff = null, radioDest = null, radioOwn = false, newRadio = false, oldEtx = null; const sv = await structVer();
  let there = '', tooOld = '';
  try {
    /* the radio there: its own switch of the special functions, and its EdgeTX (the widget needs 2.12) */
    if (!asPlace){ const rt = await Fsx.read(hd, '/RADIO/radio.yml').catch(() => null); if (rt){ there = dec8(rt); const v = semverOf(there); if (v && verCmp(v.split('.').slice(0, 2).join('.'), '2.12') < 0) tooOld = v; } }
    let files = set.files;
    const mf = files.find(f => f.kind === 'model');
    if (mf && there){ const mo = modelOut(set.model, Object.assign({radioThere:there}, opts.auto ? {auto:true} : {})); if (mo.ok){ set.mplan = mo.p; set.mout = mo.out; mf.data = enc8(mo.out); mf.model.changes = mo.p.changes; mf.model.issues = mo.p.issues; } }
    if (mf && !asPlace){
      /* the model of this name there, else the same file name, unless another model has it */
      const dl = await treeModels(hd) || [], same = modelFor(dl, S.file);
      if (opts.into && opts.into.path) mf.path = opts.into.path;
      else if (same) mf.path = same.path;
      else { const other = dl.find(x => x.path.toLowerCase() === mf.path.toLowerCase()); if (other) stop = t('cpTaken', {path:mf.path, name:dname, other:other.name || '—', file:S.file}); }
    }
    const rf = files.find(f => f.kind === 'radio');
    if (rf){ const ob = await Fsx.read(hd, '/RADIO/radio.yml').catch(() => null), b1 = boardOf(set.radio), b0 = ob ? boardOf(dec8(ob)) : '';
      /* an older EdgeTX there would drop the settings it does not know */
      if (ob && set.mout){ const vd = semverOf(dec8(ob)), vm = semverOf(set.mout), mm = (v) => v.split('.').slice(0, 2).join('.'); if (vd && vm && verCmp(mm(vd), mm(vm)) < 0) oldEtx = {there:vd, model:vm}; }
      /* calibration, battery, internal module, selected model: always those of the radio already there */
      if (ob && !(b0 && b1 && b0 !== b1)){
        const k = MODELEDIT.radioKeepOwn(set.radio, dec8(ob));
        if (k === null){ files = files.filter(f => f !== rf); radioNote = t('wsRadOwnFail'); if (asPlace) set.keptRadio = dec8(ob); }
        else if (k !== set.radio){ set.radio = k; rf.data = enc8(k); radioOwn = true; }
      }
      if (!ob) newRadio = true;
      if (b0 && b1 && b0 !== b1){ files = files.filter(f => f !== rf); radioNote = t('wsRadioOther', {a:b1, b:b0}); if (asPlace) set.keptRadio = dec8(ob); }
      else if (radioNote){}
      else if (ob && !sameBytes(ob, rf.data)){
        const cmp = radioCompare(dec8(ob), set.radio), ms = MV.getSet(), rbase = ms && ms.radioBase != null ? ms.radioBase : W.radio;
        /* the same settings, written another way (another tool, line ends): nothing to write */
        if (cmp.same){ files = files.filter(f => f !== rf); radioSame = true; }
        /* the destination holds what the editor started from: the differences are the editor's own changes, no question */
        else if (rbase && (dec8(ob) === rbase || radioCompare(dec8(ob), rbase).same)){}
        /* the destination holds settings the editor does not know: shown one by one, the user chooses */
        else { radioDiff = cmp.list; radioDest = dec8(ob); }
      } }
    inst = await swInstalled(hd);
    rows = await planOn(hd, files, dkey); if (opts.into && opts.into.gone) rows.push(await goneRow(hd, opts.into.gone));
    if (!mf) rows = rows.concat(await modelRows(hd, set.text, asPlace ? Struct.key() : 'dest:' + dkey));
    for (const r of rows) if (r.kind === 'model') r.model.okey = (asPlace ? Struct.key() : 'dest:' + dkey) + '|' + r.path.toLowerCase();
  } catch (e){ await Busy.close(); await dialog(title, h('p', {text:t('impReadErr', {e:e.message || e})})); return; }
  await Busy.close();
  if (stop){ await dialog(title, h('p', {class:'warn', id:'wsStop', text:stop})); return; }
  /* what stops EdgeTX Switcher on the radio and cannot be put right here */
  const fixes = opts.auto ? [] : [...new Set((tooOld ? [t('fixOld', {v:tooOld})] : []).concat(otherRadio(there)).concat(rows.flatMap(r => r.model ? r.model.issues.filter(i => i.sev === 'error').map(modelIssueText) : [])))], fixBad = !asPlace && fixes.length > 0; if (tooOld) oldEtx = null;
  let list = setRows(rows, {inst, radioNote, radioSame, auto:opts.auto});
  const todo = rows.filter(r => r.st !== 'same');
  if (!todo.length){
    if (!opts.auto) await dialog(title, [h('p', {id:'wsAllSame', text:t('wsAllSame', {name:dname})}), stopBox(fixes, asPlace), list, h('div', {class:'hint wsnotes'}, gateLine(gate))]);
    if (asPlace){ await afterPlaceSave(set, rows); refresh('all'); }
    return true;
  }
  /* one block of short notes under the list, the warnings in colour */
  const body = [h('p', {id:'wsIntro', text:t(asPlace ? 'wsSaveIntro' : 'wsCopyIntro', {name:dname, place:Struct.say() || '—'})}),
    list,
    h('div', {class:'hint wsnotes'},
      chk && chk.forced ? h('p', {class:'warn', text:t('exForced', {name:dname})}) : h('p', {text:chk && chk.ver ? t('exEdgetx', {v:chk.ver}) : t('exEdgetxUnknown')}),
      !asPlace && sv && chk && chk.ver && sv.split('.').slice(0, 2).join('.') !== chk.ver.split('.').slice(0, 2).join('.') ? h('p', {class:'warn', text:t('exVerDiff', {a:sv, b:chk.ver, s:Struct.say(), d:dname})}) : null,
      !asPlace && anyDirty() ? h('p', {class:'warn', id:'wsCopyDirty', text:t('wsCopyDirty', {place:Struct.say() || '—'})}) : null,
      gateLine(gate),
      radioOwn ? h('p', {id:'wsRadOwn', text:t('wsRadOwn')}) : null,
      newRadio && !asPlace ? h('p', {class:'warn', id:'wsRadCal', text:t('wsRadCal')}) : null,
      set.missing && set.missing.length ? h('p', {class:'warn', id:'wsMissing', text:t('wsMissing', {n:set.missing.length, name:Struct.say() || '—', list:set.missing.slice(0, 8).join(', ') + (set.missing.length > 8 ? '…' : '')})}) : null,
      h('p', {id:'xbak', text:t('wsBackup', {zip:SWDIR + 'BACKUP/', n:BACKUP_KEEP})}),
      h('p', {text:t('mvGround')}))];
  const crit = critOf(rows); if (crit.length) body.splice(2, 0, critBox(crit));
  /* the radio settings differ: shown one by one, and the user chooses (nothing preselected) */
  let radioPick = null, etxOk = !oldEtx;
  const goBtn = () => document.querySelector('#modal footer .btn.pri');
  const ready = () => { const b = goBtn(); if (b) b.disabled = !(etxOk && (!radioDiff || radioPick) && !barBad() && !fixBad); };
  /* the indicators of the top bar: asked here, with the room there is; the model to write follows the answer at once */
  const mrw = rows.find(r => r.kind === 'model'), barBad = () => !!mrw && !opts.auto && !!set.mplan && !!set.mplan.bar && !set.mplan.bar.ok;
  const barPick = (sel) => {
    const mo = modelOut(set.model, Object.assign({radioThere:there}, sel)); if (!mo.ok) return; set.mplan = mo.p; set.mout = mo.out; mrw.data = enc8(mo.out); mrw.model.changes = mo.p.changes; mrw.model.issues = mo.p.issues;
    if (mrw.old){ const same = sameBytes(mrw.old, mrw.data); mrw.st = same ? 'same' : 'changed'; mrw.n = same ? 0 : diffLines(dec8(mrw.old), mo.out); }
    const l2 = setRows(rows, {inst, radioNote, radioSame, auto:opts.auto}), b2 = barBox(mo.p, barPick), had = document.activeElement && document.activeElement.id; list.replaceWith(l2); list = l2; const b0 = document.getElementById('wsBar'); if (b0) b0.replaceWith(b2); const f = had && document.getElementById(had); if (f) f.focus(); ready();
  };
  if (mrw && !opts.auto && barAsks(set.mplan)){ body.splice(1, 0, barBox(set.mplan, barPick)); setTimeout(ready, 0); }
  if (fixes.length){ body.splice(1, 0, stopBox(fixes, asPlace)); setTimeout(ready, 0); }
  if (oldEtx){
    body.splice(2, 0, h('div', {class:'wsradio', id:'wsOldEtx'}, h('p', {class:'warn', text:t('wsOldEtx', {name:dname, a:oldEtx.there, b:oldEtx.model})}),
      h('label', {class:'wsopt'}, h('input', {type:'checkbox', id:'wsOldEtxOk', on:{change:(e) => { etxOk = e.target.checked; ready(); }}}), t('wsOldEtxOk'))));
    setTimeout(ready, 0);
  }
  if (radioDiff){
    const choose = (v) => { radioPick = v; ready(); };
    body.splice(2, 0, h('div', {class:'wsradio', id:'wsRadDiff'}, h('p', {class:'warn', text:t(asPlace ? 'wsRadDiffPlace' : 'wsRadDiff', {name:dname, n:radioDiff.length})}),
      h('ul', {class:'xsub', id:'wsRadList'}, radioDiff.slice(0, 15).map(d => h('li', {text:radioSetText(d)})), radioDiff.length > 15 ? h('li', {text:t('wsRadMore', {n:radioDiff.length - 15})}) : null),
      h('label', {class:'wsopt'}, h('input', {type:'radio', name:'wsrad', id:'wsRadReplace', on:{change:() => choose('replace')}}), t('wsRadReplace', {name:dname})),
      h('label', {class:'wsopt'}, h('input', {type:'radio', name:'wsrad', id:'wsRadKeep', on:{change:() => choose('keep')}}), t(asPlace ? 'wsRadKeepPlace' : 'wsRadKeep', {name:dname}))));
    setTimeout(ready, 0);
  }
  if (opts.auto && !oldEtx) radioPick = radioDiff ? 'replace' : null;
  else {
    if (!(await dialog(title, body, [{l:t('cancel'), v:null}, {l:t('wsWriteGo', {name:dname}), v:true, pri:true}]))) return false;
    if ((radioDiff && !radioPick) || !etxOk || barBad() || fixBad) return false;
  }
  if (radioPick === 'keep'){ rows = rows.filter(r => r.kind !== 'radio'); if (asPlace) set.keptRadio = radioDest; }
  logAdd('info', radioDiff ? t('wsRadLog', {c:radioPick, n:radioDiff.length}) : t('wsRadLogNone'));
  let res;
  Busy.open(t('bzWrite', {name:dname}), 'write');
  try { res = await applyPlan(hd, rows, S.file.replace(/\.txt$/i, ''), SWDIR + 'BACKUP'); }
  catch (e){ await Busy.fail([failText(e)]); return false; }
  ownRecord(rows.filter(r => r.model));
  const mrow = rows.find(r => r.kind === 'model');
  if (mrow && mrow.st !== 'same'){ try { if (mrow.old) await addModelVersion(mrow.path.split('/').pop(), 'beforeSave', dec8(mrow.old), dname); await addModelVersion(mrow.path.split('/').pop(), 'saved', dec8(mrow.data), dname); } catch (e) {} }
  if (asPlace) await afterPlaceSave(set, rows);
  else { try { if (Struct.root && await Struct.root.isSameEntry(hd)){ Struct.dirs = new Map(); chSrc.key = ''; } } catch (e) {} }
  logAdd('info', t('exDone', {name:dname, n:res.n}));
  await Busy.done([t(opts.auto ? 'wsImpWritten' : asPlace ? 'wsSaved' : 'wsCopied', {name:dname, n:res.n, place:Struct.say() || '—'})].concat(asPlace || opts.auto ? [] : whereButtons(rows.filter(r => r.model), there), [res.zip ? t('exBackupDone', {dir:res.zip.replace(/\/[^/]+$/, '')}) : '', t('mvGround')]));
  refresh('all'); if (MV.on) MV.render();
  return true;
}
/* after saving in the working place: the editor holds what is there now */
async function afterPlaceSave(set, rows){
  await addVersion('saved', set.text); syncSet(S.file, set.text);
  if (set.keptRadio !== undefined){ W.radio = set.keptRadio; MV.setRadio(W.radio); }
  else if (set.radio){ W.radio = set.radio; const m = MV.getSet(); if (m && m.radio !== set.radio) MV.setRadio(set.radio); }
  if (set.model && set.mout !== null) MV.afterSave(set.mout);
  resetSet(); cleanNow(); ls.del('etxm.draft');
  Struct.dirs = new Map(); chSrc.key = '';
  S.originPath = SWDIR + S.file; try { S.handle = await Struct.handleOf(S.originPath); } catch (e) {}
  ls.set('etxm.last', {file:S.file, path:S.originPath, ts:Date.now()});
}
/* Save: the whole set, into the project */
async function saveHere(){
  if (demoStop()) return;
  if (!S.cfg) return;
  await needSD();
  if (placeOk()) return writeSetTo(Struct.root, {ok:true, ver:await structVer()}, Struct.say(), Struct.key(), true);
}
/* Export a copy: the whole set into another place; the working place stays the same */
async function saveCopy(){
  if (demoStop()) return;
  if (!S.cfg) return;
  if ((await readyText()) === null) return;   /* errors first: nothing to choose before they are put right */
  if (!Struct.canPick()){ await dialog(t('exCopy'), [h('p', {text:t('wsNoFsa')})]); return; }
  const p = await choosePlace(t('wsCopyChoose'), t('wsCopyChooseIntro')); if (!p) return;
  if (p.same){ const r = await dialog(t('exCopy'), h('p', {id:'wsSamePlace', text:t('wsCopyIsPlace', {name:p.name})}), [{l:t('cancel'), v:null}, {l:t('exSave'), v:'save', pri:true}]); if (r === 'save') return saveHere(); return; }
  const into = await copyInto(p.hd, p.name); if (!into) return;
  return writeSetTo(p.hd, p.chk, p.name, p.d.id, false, {into});
}

/* ---------- complete backup: one .tar.gz file with the whole set, in the layout of the SD card ---------- */
const SKIP_DIRS = /^\/(logs|screenshots|firmware|backup)\//i;
async function writeArchive(){
  if (demoStop()) return;
  if (!S.cfg) return;
  if ((await readyText()) === null) return;
  const gate = await editorGate(); if (!gate) return;
  const set = await outSet(true); if (!set) return;
  if (set.stop){ await dialog(t('wsArch'), h('p', {class:'warn', id:'wsStop', text:set.stop})); return; }
  const pl = srcStruct(); if (!pl) return;
  const body = [h('p', {id:'wsArchIntro', text:t('wsArchIntro', {name:pl.name})}), anyDirty() ? h('p', {class:'hint', id:'wsArchDirty', text:t('wsArchDirty')}) : null,
    set.missing.length ? h('p', {class:'warn', id:'wsMissing', text:t('wsMissing', {n:set.missing.length, name:pl.name, list:set.missing.slice(0, 8).join(', ') + (set.missing.length > 8 ? '…' : '')})}) : null,
    h('div', {class:'hint wsnotes'}, gateLine(gate))];
  if (!(await dialog(t('wsArch'), body, [{l:t('cancel'), v:null}, {l:t('wsArchGo'), v:true, pri:true}]))) return;
  const list = new Map([[PROJ_MARK, {name:PROJ_MARK, data:enc8(JSON.stringify({app:'edgetx-switcher-config', v:APP_VERSION, whole:1, name:pl.name, date:new Date().toISOString()}))}]]);
  for (const f of set.files) list.set(f.path.toLowerCase(), {name:f.path, data:f.data});
  Busy.open(t('wsArchMaking'), 'read');
  try {
    for (const p of await pl.list('/', true)){
      if (SKIP_DIRS.test(p) || /\/BACKUP\//i.test(p) || p.split('/').some(x => JUNK.test(x)) || list.has(p.toLowerCase())) continue;
      Busy.step(p); const b = await pl.read(p); if (b) list.set(p.toLowerCase(), {name:p, data:b}); else throw new Error(p);   /* a file that cannot be read: no backup rather than one with a hole */
    }
    Busy.step('.tar.gz');
    const bytes = await gzipBytes(tarMake([...list.values()]));
    await Busy.close();
    const base = pl.name.replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'EdgeTX';
    const name = base + '_' + t('wsArchWord') + '_' + stamp().slice(0, 13) + '.tar.gz';
    const w = await saveBytes(bytes, name);
    if (w === 'abort'){ toast(t('saveDeclined')); return; }
    logAdd('info', t('wsArchDone', {file:name, n:list.size}));
    toast(t('wsArchDone', {file:name, n:list.size}));
  } catch (e){ await Busy.close(); await dialog(t('wsArch'), h('p', {text:t('exFailNone', {e:e.message || e})})); }
}
async function saveBytes(bytes, name){
  if (window.showSaveFilePicker && window.self === window.top){
    try { const hd = await window.showSaveFilePicker({suggestedName:name, types:[{description:t('wsArchType'), accept:{'application/gzip':['.gz']}}]});
      const w = await hd.createWritable(); await w.write(new Blob([bytes])); await w.close(); return 'handle'; }
    catch (e) { if (e && e.name === 'AbortError') return 'abort'; }
  }
  window.__lastDownload = {name, bytes};
  const a = h('a', {href:URL.createObjectURL(new Blob([bytes], {type:'application/gzip'})), download:name});
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  return 'download';
}
/* tar (ustar) */
function tarMake(list){
  const parts = [], te = new TextEncoder();
  const put = (b, off, s, len) => { const x = te.encode(s); b.set(x.subarray(0, len), off); };
  const oct = (n, len) => n.toString(8).padStart(len - 1, '0') + '\0';
  const mt = Math.floor(Date.now() / 1000);
  for (const f of list){
    let name = f.name.replace(/^\/+/, ''), prefix = '';
    if (te.encode(name).length > 100){ const i = name.lastIndexOf('/', Math.min(155, name.length - 2)); if (i > 0){ prefix = name.slice(0, i); name = name.slice(i + 1); } }
    const hd = new Uint8Array(512);
    put(hd, 0, name, 100); put(hd, 100, '0000644\0', 8); put(hd, 108, '0000000\0', 8); put(hd, 116, '0000000\0', 8);
    put(hd, 124, oct(f.data.length, 12), 12); put(hd, 136, oct(mt, 12), 12); put(hd, 148, '        ', 8); put(hd, 156, '0', 1);
    put(hd, 257, 'ustar\0', 6); put(hd, 263, '00', 2); put(hd, 345, prefix, 155);
    let sum = 0; for (const x of hd) sum += x; put(hd, 148, sum.toString(8).padStart(6, '0') + '\0 ', 8);
    parts.push(hd, f.data); const pad = (512 - f.data.length % 512) % 512; if (pad) parts.push(new Uint8Array(pad));
  }
  parts.push(new Uint8Array(1024));
  const out = new Uint8Array(parts.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of parts){ out.set(x, p); p += x.length; }
  return out;
}
function tarRead(b){
  const out = [], td = new TextDecoder(); let p = 0;
  const str = (o, l) => { const x = b.subarray(o, o + l), z = x.indexOf(0); return td.decode(z >= 0 ? x.subarray(0, z) : x); };
  while (p + 512 <= b.length){
    if (b.subarray(p, p + 512).every(x => x === 0)) break;
    const name = str(p, 100), size = parseInt(str(p + 124, 12).trim() || '0', 8) || 0, type = String.fromCharCode(b[p + 156] || 48), magic = str(p + 257, 5), prefix = magic === 'ustar' ? str(p + 345, 155) : '';
    const data = b.subarray(p + 512, p + 512 + size);
    if (type === '0' || type === '\0') out.push({name:(prefix ? prefix + '/' : '') + name, data:data.slice()});
    p += 512 + Math.ceil(size / 512) * 512;
  }
  return out;
}
async function gzipBytes(b){ return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); }
async function gunzipBytes(b){ return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); }
/* zip (the .etx backups of Companion) */
async function zipRead(b){
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength), out = [], td = new TextDecoder();
  let e = -1; for (let i = b.length - 22; i >= Math.max(0, b.length - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50){ e = i; break; }
  if (e < 0) throw new Error('zip');
  let p = dv.getUint32(e + 16, true); const n = dv.getUint16(e + 10, true);
  for (let k = 0; k < n; k++){
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const meth = dv.getUint16(p + 10, true), cs = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
    const name = td.decode(b.subarray(p + 46, p + 46 + nl));
    const st = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), raw = b.subarray(st, st + cs);
    if (!name.endsWith('/')){
      if (meth === 0) out.push({name, data:raw.slice()});
      else if (meth === 8) out.push({name, data:new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())});
    }
    p += 46 + nl + xl + cl;
  }
  return out;
}
async function readArchive(file){
  let b = new Uint8Array(await file.arrayBuffer()), list;
  if (b[0] === 0x1f && b[1] === 0x8b) b = await gunzipBytes(b);
  if (b[0] === 0x50 && b[1] === 0x4b) list = await zipRead(b);
  else if (dec8(b.subarray(257, 262)) === 'ustar') list = tarRead(b);
  else if (/\.ya?ml$/i.test(file.name)){
    /* a lone EdgeTX file: a model, or the settings of the radio */
    const head = dec8(b.subarray(0, 2000));
    list = [{name:/^(checksum|board):/m.test(head) && !/^header:/m.test(head) ? 'RADIO/radio.yml' : 'MODELS/' + file.name, data:b}];
  } else list = [];
  /* a backup made of a folder that holds the card: that folder is left out */
  const tops = new Set(list.map(x => x.name.replace(/^\/+/, '').split('/')[0].toLowerCase()));
  const strip = tops.size === 1 && list.every(x => x.name.replace(/^\/+/, '').includes('/')) && !ROOT_DIRS.includes([...tops][0]);
  const m = new Map();
  for (const x of list){ let p = x.name.replace(/^\/+/, ''); if (strip) p = p.split('/').slice(1).join('/'); if (!p) continue; p = '/' + p; m.set(p.toLowerCase(), {path:p, data:x.data}); }
  return m;
}

/* ---------- the two menus of the top bar, the same on every page ---------- */
const xopt = (close, id, ic, title, sub, v, dis, kbd) => h('button', {class:'xopt', id, disabled:!!dis, on:{click:() => close(v)}}, h('span', {class:'xic', svg:ic}),
  h('span', {class:'xtx'}, h('b', {text:title}), h('small', {text:sub})), kbd ? h('kbd', {text:kbd}) : null);
function placeBar(pen){
  const m = MV.getSet();
  return h('div', {class:'wsplace', id:'wsPlaceNow'}, h('span', {class:'wpname'}, h('b', {text:m ? m.name || baseName(S.file) : baseName(S.file)}), pen ? h('button', {type:'button', class:'xforget', id:'oRename', title:t('rnT'), 'aria-label':t('rnT'), svg:SVG.edit, on:{click:pen}}) : null), Struct.ok() ? h('span', {class:'wpath'}, rootSign(false), pathEl(Struct.rec || {name:Struct.name, hd:Struct.root})) : null,
    S.cfg ? h('small', {text:anyDirty() ? t('wsUnsaved') : t('wsAllSaved')}) : null);
}
async function openMenu(){
  if (demoStop()) return;
  await needSD(); let many = false; try { many = !!S.cfg && placeOk() && (await srcStruct().list('/MODELS')).filter(p => /\.ya?ml$/i.test(p) && !/\/labels\.ya?ml$/i.test(p)).length > 1; } catch (e) {}
  const go = (close, id, ic, l, v) => h('button', {class:'xopt', id, on:{click:() => close(v)}}, h('span', {class:'xic', svg:ic}), h('span', {class:'xtx'}, h('b', {text:l}))), here = !!S.cfg && placeOk();
  const r = await dialog(t('pjMenu'), (close) => h('div', {class:'xmenu', id:'wsOpenMenu'}, S.cfg ? placeBar(here && MV.getSet() ? () => close(renameModel) : null) : null,
    many ? go(close, 'oModel', SVG.model, t('pjModelT'), changeModel) : null, here ? go(close, 'oNewModel', SVG.plus, t('nmT'), newModel) : null, here ? h('hr', {class:'xsep'}) : null,
    go(close, 'oPlace', SVG.open, t('pjChangeT'), changeProject), go(close, 'oNew', SVG.plus, t('pjNew'), newProject),
    here ? go(close, 'iFrom', SVG.radio, t('pjUpdate'), importPlace) : null, S.cfg ? go(close, 'oHist', SVG.hist, t('hsH'), openHist) : null), [{l:t('cancel'), v:null}], {nolog:true, noinput:true});
  if (r) return r();
}
/* the three histories: the settings file, the model, the copies made before each writing */
async function openHist(){
  const go = (close, id, ic, l, v) => h('button', {class:'xopt', id, on:{click:() => close(v)}}, h('span', {class:'xic', svg:ic}), h('span', {class:'xtx'}, h('b', {text:l})));
  const r = await dialog(t('hsH'), (close) => h('div', {class:'xmenu', id:'wsHist'}, S.cfg ? go(close, 'hTxt', SVG.keys, t('hsTxt'), openHistory) : null, MV.getSet() ? go(close, 'hModel', SVG.model, t('hsModel'), () => MV.history()) : null,
    placeOk() ? go(close, 'hAuto', SVG.undo, t('hsAuto'), restoreBackup) : null), [{l:t('cancel'), v:null}], {nolog:true, noinput:true});
  if (r) return r();
}
/* ---------- a new model in the project: from a model of the project, from a profile, or empty. The same window for the menu and
   for a new project; the EdgeTX model and its settings are always made together, under one name ---------- */
/* what is written of a name: the settings file it gives must be free; but: the model that bears it now */
function nameBad(n, T, but){
  if (!n) return ' '; if (!NEWMODEL.okName(n)) return t('dupBad');
  const f = U.modelFile(n).toLowerCase(), own = but ? fileOfModel(but).toLowerCase() : ''; return f !== own && (T.txts.has(f) || T.models.some(m => m !== but && fileOfModel(m).toLowerCase() === f)) ? t('dupTaken') : '';
}
const specSay = (s) => s.how === 'copy' ? t('npSumCopy', {m:s.m.name || s.m.file}) : s.how === 'profile' ? t('npSumProfile', {p:s.q.name}) : t('npSumEmpty');
/* → {name, how: 'copy' | 'profile' | 'new', m, q} or null */
async function askModel(T, was, now){
  const s = Object.assign({name:'', how:'', m:now || T.models[0] || null, q:null}, was || {}), lender = now || T.models[0];
  for (;;){
    const v = await dialog(t('nmT'), (close) => {
      const why = h('p', {class:'hint warn', id:'nmWhy'}), go = () => { const n = inp.value.trim(), w = nameBad(n, T); s.name = n; why.textContent = w.trim(); const b = $('#modal footer .btn.pri'); if (b) b.disabled = !!w || !s.how || (s.how === 'profile' && !s.q) || (s.how === 'copy' && !s.m); };
      const inp = h('input', {class:'in', id:'nmName', maxlength:15, value:s.name, autocomplete:'off', on:{input:go}}); setTimeout(go, 0);
      const opt = (how, l, sub, x) => h('div', {class:'nmopt'}, h('label', {class:'wsopt'}, h('input', {type:'radio', name:'nmhow', value:how, id:'nm_' + how, checked:s.how === how, on:{change:() => { s.how = how; if (how === 'profile'){ close('profile'); return; } if (sel) sel.disabled = how !== 'copy'; go(); }}}), h('span', null, h('b', {text:l}), h('small', {text:sub}))), x || null);
      const sel = T.models.length ? h('select', {class:'sel', id:'nmSel', 'aria-label':t('nmCopy'), disabled:s.how !== 'copy', on:{change:(e) => { s.m = T.models[+e.target.value]; }}}, T.models.map((m, i) => h('option', {value:i, selected:m === s.m, text:m.name || m.file}))) : null;
      return h('div', {class:'nmbox', id:'nmBox'}, h('div', {class:'f'}, h('label', {for:'nmName', text:t('pjModelName')}), inp, why),
        h('div', {role:'radiogroup', 'aria-label':t('nmFrom'), class:'npconf'}, h('span', {class:'lab', text:t('nmFrom')}), sel ? opt('copy', t('nmCopy'), t('nmCopySub'), sel) : null, opt('profile', t('pjProfile') + (s.q ? ' : ' + s.q.name : ''), t('nmProfileSub')), opt('new', t('nmEmpty'), t('nmEmptySub'))),
        lender && NEWMODEL.lend(lender.text).module.length ? h('p', {class:'hint', id:'nmModule', text:t('nmModule', {name:lender.name || lender.file})}) : null);
    }, [{l:t('cancel'), v:null}, {l:t(was !== undefined ? 'npNext' : 'nmGo'), v:() => nameBad(s.name, T) ? 'again' : 'ok', pri:true}], {nolog:true, noinput:!!s.name});
    if (!v) return null; if (v === 'ok') return s;
    if (v === 'profile'){ const q = await askProfile(T.radio); if (q) s.q = q; else if (!s.q) s.how = ''; }
  }
}
/* its two files, checked. lender: the model whose RF module and button screen serve the new one */
async function buildModel(src, T, s, lender){
  const nums = T.files.map(n => /^model(\d+)\.yml$/i.exec(n)).filter(Boolean), pad = nums.some(x => /^0\d$/.test(x[1])) || (!nums.length && /model00/.test(newModelPath(T))) ? 2 : 1;
  let k = pad === 2 && !nums.length ? 0 : 1; while (nums.some(x => +x[1] === k)) k++; const path = '/MODELS/model' + String(k).padStart(pad, '0') + '.yml', file = U.modelFile(s.name); lender = lender || T.models[0];
  let y, text, out = null;
  if (s.how === 'copy'){ y = MODEL.apply(s.m.text, [{set:[{path:['header', 'name'], v:'"' + s.name + '"'}]}]); const b = T.txt(s.m) ? await src.read(T.txt(s.m)) : null; text = b ? decode(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)) : blankTxt(); }
  else { y = NEWMODEL.text(s.name, semverOf(lender ? lender.text : '') || semverOf(T.radio), lender && lender.text); if (s.how === 'profile'){ out = buildProfile(s.q, s.name, y, T.radio); text = out.text; } else text = blankTxt(); }
  let R = null; try { R = ETXYAML.read(y, {kind:'model'}); } catch (e) {}
  if (!R || !R.known || ETXYAML.serious(R.issues).length || MODEL.read(y).name !== s.name){ await dialog(t('nmT'), h('p', {class:'warn', text:t('wsBadModel', {path})})); return null; }
  return {path, file, out, files:new Map([[path.toLowerCase(), {path, data:enc8(y), text:true, kind:'model'}], [(SWDIR + file).toLowerCase(), {path:SWDIR + file, data:enc8(text), text:true, kind:'txt'}]])};
}
async function newModel(){
  if (demoStop() || !placeOk() || !(await confirmLoseChanges())) return;
  if (!(await grant(Struct.root))){ await dialog(t('nmT'), h('p', {text:t('exPerm', {name:Struct.say()})})); return; }
  const src = srcStruct(), T = await readTree(src), now = T.models.find(m => fileOfModel(m).toLowerCase() === S.file.toLowerCase()), s = await askModel(T, undefined, now); if (!s) return;
  const g = await buildModel(src, T, s, now); if (!g) return; let ok = false;
  Busy.open(t('bzWrite', {name:Struct.say()}), 'write');
  try { const rows = await planOn(Struct.root, [...g.files.values()], Struct.key()); if (rows.some(r => r.old)) throw Object.assign(new Error(t('exMoved', {file:rows.find(r => r.old).path})), {untouched:true}); await applyPlan(Struct.root, rows, s.name, SWDIR + 'BACKUP'); ok = true; } catch (e){ await Busy.fail([failText(e)]); }
  if (!ok) return;
  if (s.how === 'copy') ownCopy(s.m.path, g.path);
  Struct.dirs = new Map(); dropDraft(); const say = t('nmDone', {name:s.name, file:g.path.split('/').pop(), txt:g.file}); logAdd('info', say); await Busy.close();
  MV.clearSet(); await openAgain(g.file); toast(say); if (g.out) await profileSummary(g.out, g.file);
}
/* what the editor made in a model, it may still change in its copy */
function ownCopy(a, b){ const own = ls.get('etxm.own', {}), x = own[Struct.key() + '|' + a.toLowerCase()]; if (x){ own[Struct.key() + '|' + b.toLowerCase()] = JSON.parse(JSON.stringify(x)); ls.set('etxm.own', own); } }

/* ---------- another name for the model: the radio finds the settings by the name of the model, so both change together ---------- */
async function renameModel(){
  if (demoStop() || !placeOk() || !MV.getSet() || (MV.on && MV.guard())) return;
  const src = srcStruct(); let T = await readTree(src), m = T.models.find(x => x.path.toLowerCase() === MV.getSet().path.toLowerCase()); if (!m) return;
  const dirty = anyDirty(), why = h('p', {class:'hint warn', id:'rnWhy'}), go = () => { const n = inp.value.trim(), w = nameBad(n, T, m); why.textContent = w.trim(); const b = $('#modal footer .btn.pri'); if (b) b.disabled = !!w || n === m.name; }, inp = h('input', {class:'in', id:'rnName', maxlength:15, value:m.name, autocomplete:'off', on:{input:go}}); setTimeout(() => { go(); inp.select(); }, 40);
  const name = await dialog(t('rnT'), [h('div', {class:'f'}, h('label', {for:'rnName', text:t('pjModelName')}), inp, why), h('p', {class:'hint', text:t('rnWhat')}), dirty ? h('p', {class:'hint', id:'rnDirty', text:t('rnDirty')}) : null], [{l:t('cancel'), v:null}, {l:t(dirty ? 'rnSaveGo' : 'rnGo'), v:() => nameBad(inp.value.trim(), T, m) ? null : inp.value.trim(), pri:true}], {nolog:true});
  if (!name || name === m.name) return;
  if (dirty){ await saveHere(); if (anyDirty()) return; T = await readTree(src); m = T.models.find(x => x.path.toLowerCase() === m.path.toLowerCase()); if (!m) return; }
  if (!(await grant(Struct.root))){ await dialog(t('rnT'), h('p', {text:t('exPerm', {name:Struct.say()})})); return; }
  const was = m.name, a = T.txt(m), oldFile = S.file, file = U.modelFile(name), y = MODEL.apply(m.text, [{set:[{path:['header', 'name'], v:'"' + name + '"'}]}]), move = a && a.split('/').pop().toLowerCase() !== file.toLowerCase(); let R = null; try { R = ETXYAML.read(y, {kind:'model'}); } catch (e) {}
  if (!R || !R.known || ETXYAML.serious(R.issues).length || MODEL.read(y).name !== name){ await dialog(t('rnT'), h('p', {class:'warn', text:t('wsBadModel', {path:m.path})})); return; }
  let ok = false; Busy.open(t('bzWrite', {name:Struct.say()}), 'write');
  try { const l = [{path:m.path, data:enc8(y), text:true, kind:'model'}]; if (move) l.push({path:SWDIR + file, data:await src.read(a), kind:'txt'}); const rows = await planOn(Struct.root, l, Struct.key()); if (move) rows.push(await goneRow(Struct.root, a)); await applyPlan(Struct.root, rows, baseName(oldFile), SWDIR + 'BACKUP'); ok = true; } catch (e){ await Busy.fail([failText(e)]); }
  if (!ok) return; await Busy.close();
  /* what this device keeps under the name of the model or of its file goes with it: versions, ground check, craft, values put aside */
  if (move){ try { const have = new Set((await Store.list(file)).map(v => v.ts)); for (const v of (await Store.list(oldFile)).reverse()) if (!have.has(v.ts)){ const c = Object.assign({}, v, {file, name:file}); delete c.id; await Store.add(c); } } catch (e) {} const w = ls.get('etxm.was', {}); if (w[oldFile.toLowerCase()]){ w[file.toLowerCase()] = w[oldFile.toLowerCase()]; ls.set('etxm.was', w); } }
  for (const k of [wireStore, groundStore]){ const v = k.get(was); if (v && Object.keys(v).length) k.set(name, v); }
  Struct.dirs = new Map(); dropDraft(); const say = t('rnDone', {a:was, b:name}); logAdd('info', say); MV.clearSet(); await openAgain(move ? file : a ? a.split('/').pop() : file); toast(say);
}
/* a file that goes away with a writing: kept in the zip like a replaced one */
const goneRow = async (hd, path) => ({path, gone:true, kind:'gone', st:'changed', old:await Fsx.read(hd, path)});

/* ---------- a copy to a place that has not this model: beside the others, or in the place of one of them. → {path, gone} or null ---------- */
async function copyInto(hd, name){
  Busy.open(t('bzRead', {name}), 'read'); let dl = [], names = [], txts = new Map();
  try { dl = await treeModels(hd) || []; const d = await Fsx.get(hd, 'MODELS'); if (d && d.kind === 'directory') names = [...(await Fsx.kids(d)).keys()]; for (const p of await srcHandle(hd, name).list(SWDIR)) if (/\.txt$/i.test(p)) txts.set(p.split('/').pop().toLowerCase(), p); } catch (e) {} finally { await Busy.close(); }
  const m = MV.getSet(); if (!m) return {}; const same = modelFor(dl, S.file); if (same) return {path:same.path};
  const own = m.path.split('/').pop().toLowerCase(); let path = m.path;
  if (names.includes(own)){ const pad = names.some(n => /^model0\d\.yml$/.test(n)) ? 2 : 1; let k = 1; while (names.some(n => { const x = /^model(\d+)\.yml$/.exec(n); return x && +x[1] === k; })) k++; path = '/MODELS/model' + String(k).padStart(pad, '0') + '.yml'; }
  if (!dl.length) return {path}; const me = m.name || baseName(S.file);
  for (;;){
    const v = await dialog(t('exCopy'), (close) => [h('p', {id:'xnAsk', text:t('xnQ', {m:me, name})}), h('div', {class:'xmenu'}, xopt(close, 'xnAdd', SVG.plus, t('xnAdd', {name}), t('xnAddSub'), 'add'), xopt(close, 'xnRepl', SVG.model, t('xnRepl'), t('xnReplSub'), 'repl'))], [{l:t('cancel'), v:null}], {nolog:true, noinput:true});
    if (!v) return null; if (v === 'add') return {path};
    const o = await dialog(t('xnRepl'), (close) => [h('p', {text:t('xnWhich', {m:me})}), h('div', {class:'recent', id:'xnList'}, dl.map(x => h('button', {class:'omodel', on:{click:() => close(x)}}, h('b', {text:x.name || x.path.split('/').pop()}), h('small', {text:x.path.split('/').pop()}))))], [{l:t('goBack'), v:null}], {nolog:true, noinput:true}); if (!o) continue;
    const on = o.name || o.path.split('/').pop(); if (!(await dialog(t('xnRepl'), [h('p', {class:'warn', id:'xnSure', text:t('xnSure', {old:on, m:me, name})}), h('p', {class:'hint', text:t('wsBackup', {zip:SWDIR + 'BACKUP/', n:BACKUP_KEEP})})], [{l:t('goBack'), v:false}, {l:t('xnGo', {old:on}), v:true, danger:true}], {nolog:true}))) continue;
    const f = U.modelFile(on).toLowerCase(), gone = f !== S.file.toLowerCase() && dl.filter(x => U.modelFile(x.name).toLowerCase() === f).length === 1 ? txts.get(f) : ''; return {path:o.path, gone};
  }
}
async function exportMenu(){
  if (demoStop()) return;
  if (!S.cfg) return;
  await needSD(); if (!placeOk()) return;
  const fsa = Struct.canPick(), shift = I18N.pair(['Maj', 'Shift']);
  const r = await dialog(t('exMenu'), (close) => h('div', {class:'xmenu', id:'wsSaveMenu'}, placeBar(),
    xopt(close, 'xSave', SVG.save, t('exSave'), t('wsSaveSub'), saveHere, false, 'Ctrl+S'),
    xopt(close, 'xCopy', SVG.radio, t('exCopy'), t(fsa ? 'wsCopySub' : 'wsNoFsa'), saveCopy, !fsa, 'Ctrl+' + shift + '+S'),
    xopt(close, 'xArch', SVG.copy, t('wsArch'), t('wsArchSub'), writeArchive)),
    [{l:t('cancel'), v:null}], {nolog:true});
  if (r) return r();
}

/* a remembered tree (checked again), or one the user picks */
async function getTree(dest, title){
  let hd = dest && dest.hd, chk = null;
  if (hd){
    if (!(await grant(hd))){ dialog(title, h('p', {text:t('exPerm', {name:dirName(hd)})})); return null; }
    Busy.open(t('bzRead', {name:destName(dest)}), 'read'); Busy.step(dirName(hd));
    chk = await treeCheck(hd);
    if (!chk.ok && dest.forced) chk = {ok:true, ver:'', forced:true};
    if (!chk.ok) hd = null;
  }
  if (!hd){ await Busy.close(); const p = await pickTree({any:true}); if (!p) return null; hd = p.hd; chk = p.chk; }
  return {hd, chk};
}
/* ask for the root of an EdgeTX tree, until the user picks one or gives up (any: another folder may be taken, to export to it) */
async function pickTree(o){
  pickTree.asked = false;
  for (;;){
    let hd; try { hd = await window.showDirectoryPicker(Object.assign({id:'etxdest', mode:'readwrite'}, o.start && !o.start.app ? {startIn:o.start} : {})); } catch (e) { return null; }
    if (!(await grant(hd))){ pickTree.asked = true; await dialog(t('trTitle'), h('p', {text:t('exPerm', {name:dirName(hd)})})); return null; }
    Busy.open(t('bzRead', {name:dirName(hd)}), 'read'); Busy.step(dirName(hd));
    const chk = await treeCheck(hd);
    if (chk.ok) return {hd, chk};
    await Busy.close();
    const msg = chk.why === 'sub' || chk.why === 'swpage' ? t('trSub', {name:chk.name}) : chk.why === 'parent' ? t('trParent', {name:chk.name}) : chk.why === 'perm' ? t('exPerm', {name:dirName(hd)}) : t('trNot', {name:dirName(hd)});
    pickTree.asked = true;
    const mistake = chk.why !== 'not';
    const r = await dialog(t('trTitle'), [h('p', {text:msg}), h('p', {class:'hint', text:t('trWhat')}), o.any && chk.why !== 'perm' ? h('p', {class:'hint', text:t('trAnywayStruct')}) : null],
      [{l:t('cancel'), v:null}, {l:t('trPickAgain'), v:'again', pri:mistake || !o.any}].concat(o.any && chk.why !== 'perm' ? [{l:t('trUseAnyway'), v:'force', pri:!mistake}] : []));
    if (r === 'force') return {hd, chk:{ok:true, ver:'', forced:true}};
    if (r !== 'again') return null;
  }
}
/* versions of a model kept on this device (before and after each writing) */
async function addModelVersion(file, kind, text, where){ try { await Store.add({file:'model:' + file, name:file, ts:Date.now(), kind, text, where, bytes:U.utf8len(text)}); await purge('model:' + file); } catch (e) {} }
/* the EdgeTX models of a tree: [{path, name, bytes, text}], or null without a MODELS folder */
async function treeModels(dh){
  if (typeof MODEL === 'undefined') return null;
  let d = null; try { d = await Fsx.get(dh, 'MODELS'); } catch (e) {}
  if (!d || d.kind !== 'directory') return null;
  const out = [];
  for (const [n, x] of await Fsx.kids(d)){
    if (x.kind !== 'file' || !/\.ya?ml$/i.test(n)) continue;
    Busy.step('/MODELS/' + x.name);
    let b; try { b = new Uint8Array(await (await x.getFile()).arrayBuffer()); } catch (e) { continue; }
    if (b.length > 600000) continue;
    const text = dec8(b), info = MODEL.read(text);
    if (info.ok) out.push({path:'/MODELS/' + x.name, name:info.name, bytes:b, text});
  }
  return out;
}
const modelFor = (list, file) => (list || []).find(m => U.modelFile(m.name).toLowerCase() === String(file).toLowerCase()) || null;
async function readText(dh, path){ try { const b = await Fsx.read(dh, path); return b ? dec8(b) : null; } catch (e) { return null; } }

/* last text exchanged with the source, per file (hash), to tell who changed since */
function hashText(s){ let x = 0x811c9dc5; for (let i = 0; i < s.length; i++){ x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(16) + ':' + s.length; }
function syncSet(file, text){ const m = ls.get('etxm.sync', {}); m[String(file).toLowerCase()] = hashText(text); ls.set('etxm.sync', m); }
function syncGet(file){ return ls.get('etxm.sync', {})[String(file).toLowerCase()] || ''; }
function syncChanged(file, text){ const k = syncGet(file); return !!k && hashText(text) !== k; }
async function readHandle(hd){
  try {
    if (hd.queryPermission && (await hd.queryPermission({mode:'read'})) !== 'granted'){ if ((await hd.requestPermission({mode:'read'})) !== 'granted') return null; }
    return decode(await (await hd.getFile()).arrayBuffer());
  } catch (e) { return null; }
}
/* how many lines differ (lines present on one side only, counted once per occurrence) */
function diffLines(a, b){
  const m = new Map(); for (const l of a.split(/\r?\n/)) m.set(l, (m.get(l) || 0) + 1);
  let only = 0; for (const l of b.split(/\r?\n/)){ const n = m.get(l) || 0; if (n) m.set(l, n - 1); else only++; }
  let rest = 0; for (const n of m.values()) rest += n;
  return Math.max(only, rest);
}

/* ---------- listen buttons ---------- */
const playBtn = (getPath) => h('button', {class:'btn small ghost', svg:ICONS.svg('PLAY', 'ON'), title:t('listen'), 'aria-label':t('listen'), on:{click:(e) => { e.preventDefault(); const pth = getPath(); if (pth) preview(pth); }}});

/* ---------- keys drawn like those of the radio: shape and gap (automatic), or the shape chosen ---------- */
const SHAPES = ['round', 'square', 'rect', 'vrect', 'arrow', 'fork'];
/* example row of the tool settings: the six keys with the shape and, for "Like the radio", the real gap */
function shapeDemo(){
  const g = keyGap(6);
  return h('div', {id:'shapeDemo', class:'strip shape-' + keyShape() + (g ? ' gap' + g : ''), style:'margin:0;max-width:26rem;pointer-events:none'}, h('div', {class:'grid', style:'--n:6'},
    h('div', {class:'bub bs1 be2', style:'grid-column:1 / span 2'}),
    [['ARM', '#f00'], ['TURTLE', ''], ['BEEPER', '#ff0'], ['LED', ''], ['VTX', '#0c0'], ['OSD', '']].map(([x, c], i) => h('span', {class:'key c' + (i + 1) + (i < 3 ? ' pl' : ' pr'), style:'grid-column:' + (i + 1)}, h('span', {class:'cap'}, h('span', {class:'led', style:c ? '--led:' + c + ';--glow:' + c + '8' : ''})), h('span', {class:'kt', text:x})))));
}
/* the shapes are chosen by their drawing (no words to read or translate); the name stays for screen readers */
const SHAPE_SVG = {
  round:'<circle cx="20" cy="14" r="11"/>',
  square:'<rect x="9" y="3" width="22" height="22" rx="3"/>',
  rect:'<rect x="4" y="6" width="32" height="16" rx="4"/>',
  vrect:'<rect x="13" y="1" width="14" height="26" rx="3"/>',
  arrow:'<path d="M3 14 L14 3 L37 3 L37 25 L14 25 Z"/>',
  fork:'<path d="M3 9.5 L18.6 9.5 L30.2 3 L37 4.7 L31.2 14 L37 23.3 L30.2 25 L18.6 18.5 L3 18.5 Z"/>'};
function shapePick(){
  const box = h('div', {class:'seg shapepick', role:'radiogroup', 'aria-label':t('toolShape')});
  const paint = () => box.replaceChildren(...SHAPES.map(v => h('button', {class:v === keyShape() ? 'on' : '', role:'radio', 'aria-checked':String(v === keyShape()), 'aria-label':t('shape_' + v), title:t('shape_' + v), 'data-shape':v,
    svg:'<svg viewBox="0 0 40 28" width="40" height="28" aria-hidden="true"><g fill="currentColor" fill-opacity=".9" stroke="currentColor" stroke-width="1.5">' + SHAPE_SVG[v] + '</g></svg>',
    on:{click:() => { if (v === keyShape()) return; P.shape = v; savePrefs(); paint(); const d = $('#shapeDemo'); if (d) d.replaceWith(shapeDemo()); if (S.cfg) renderStrip(); }}})));
  paint(); return box;
}
const keyShape = () => SHAPES.includes(P.shape) ? P.shape : 'round';
/* "space in the middle": between 3 + 3 keys, or 2 + 2 on a radio with 4 buttons; any shape */
const keyGap = (n) => P.gapMid !== false && n >= 4 && n % 2 === 0 ? n / 2 : 0;
/* ---------- background of the preview (tool setting) ---------- */
/* the picture the radio shows behind its widgets, looked for as EdgeTX does (theme_manager.cpp, mainwindow.cpp): the folder of /THEMES whose
   theme.yml bears the name written in radio.yml (26 characters count); no name: /THEMES/selectedtheme.txt, left by the older versions; none:
   the default theme, /THEMES/EdgeTX. In that folder background_<width>x<height>.png, then background.png; nothing that can be read: /THEMES/EdgeTX/background.png */
const DEF_THEME = 'EdgeTX Default', sameTheme = (a, b) => !!b && String(a).slice(0, 26) === String(b).slice(0, 26);
const bgNow = {sig:null, root:null, n:0, info:null, tries:0, wait:0};
const bgSig = () => { const r = radioOut() || ''; if (bgNow.rt !== r){ bgNow.rt = r; bgNow.th = themeName(r); } if (bgNow.root !== Struct.root){ bgNow.root = Struct.root; bgNow.n++; } return [!!r, bgNow.th, scr(), bgNow.n, [...W.extra.keys()].filter(k => k.startsWith('/themes/')).join()].join('|'); };
const bgImg = (blob) => !blob ? null : new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = URL.createObjectURL(blob); });
/* → {want: the name in radio.yml, found, path, img} or null when the radio is not known */
async function radioBg(){
  const r = radioOut(); if (!r) return null; let want = themeName(r), x = null; const src = (Struct.ok() && srcStruct()) || {list:async () => [], read:async () => null}, all = await srcThemes(src);
  const get = async (p) => { const e = W.extra.get(p.toLowerCase()); return e ? new Blob([e.data], {type:'image/png'}) : await Struct.file(p); };
  if (want) x = want === DEF_THEME ? null : all.find(q => sameTheme(q.name, want));
  else { const b = await src.read('/THEMES/selectedtheme.txt'), m = b && /\/THEMES\/([^/]+)\/theme\.yml/i.exec(dec8(b)); x = m && all.find(q => q.folder.toLowerCase() === m[1].toLowerCase()); want = x ? x.name : DEF_THEME; }
  const dir = '/THEMES/' + (x ? x.folder : 'EdgeTX') + '/', out = {want, found:!!x || want === DEF_THEME, path:'', img:null};
  for (const p of new Set([dir + 'background_' + scr() + '.png', dir + 'background.png', '/THEMES/EdgeTX/background.png'])){ out.img = await bgImg(await get(p)); if (out.img){ out.path = p; break; } }
  return out;
}
/* the set, its theme or the place has changed: the background follows, without waiting for it */
function bgSync(){ if (P.bgMode !== 'none' && bgNow.sig !== bgSig()){ bgNow.tries = 0; applyBg(); } }
async function applyBg(){
  let img = null, info = null, lost = false; const run = bgNow.run = {}, sig = bgNow.sig = bgSig(); clearTimeout(bgNow.wait);
  try {
    if (P.bgMode === 'file') img = await bgImg(await Store.kvGet('bg')); else if (P.bgMode === 'struct' && P.bgPath) img = await bgImg(await Struct.file(P.bgPath));
    /* a picture chosen here that is not there any more: the one of the radio, never a dark screen */
    if (!img && P.bgMode !== 'none'){ lost = P.bgMode === 'file' || (P.bgMode === 'struct' && !!P.bgPath); info = await radioBg(); img = info && info.img; if (info) info.lost = lost; }
  } catch (e) {}
  if (bgNow.run !== run) return;   /* another one was asked for meanwhile */
  const was = S.bg; S.bg = img || null; bgNow.info = info; const say = $('#bgWhat'); if (say) say.textContent = bgSay(); if (S.cfg && (was || S.bg)) refresh('all');
  /* a card or a phone that did not answer: read again, three times at most */
  if (!img && P.bgMode !== 'none' && Struct.ok() && radioOut() && bgNow.tries < 3) bgNow.wait = setTimeout(() => { if (bgNow.sig === sig && !S.bg){ bgNow.tries++; Struct.dirs = new Map(); applyBg(); } }, [700, 2500, 7000][bgNow.tries]);
}
/* where the picture comes from, or why there is none: said in the settings */
function bgSay(){ const i = bgNow.info; if (P.bgMode === 'none' || !i) return ''; return (i.lost ? t('bgLost') + ' ' : '') + (!i.path ? t('bgMiss', {n:i.want}) : t(i.found ? 'bgIs' : 'bgDef', {n:i.want, f:i.path.replace(/^\//, '')})); }

/* ---------- tool settings dialog ---------- */
/* pictures of the SD card folder (/THEMES, /IMAGES): reading a card through Android takes seconds, so they are
   read once per folder and per opening of the tool, in the background */
const bgImgs = {key:null, list:null, p:null};
function bgImages(){
  if (!Struct.ok()) return Promise.resolve([]);
  const key = Struct.root;
  if (bgImgs.key === key && (bgImgs.list || bgImgs.p)) return bgImgs.list ? Promise.resolve(bgImgs.list) : bgImgs.p;
  bgImgs.key = key; bgImgs.list = null;
  bgImgs.p = (async () => { let l = []; try { l = (await Struct.list('/THEMES', /\.(png|jpe?g|bmp)$/i)).concat(await Struct.list('/IMAGES', /\.(png|jpe?g|bmp)$/i)); } catch (e) {}
    if (bgImgs.key === key){ bgImgs.list = l; bgImgs.p = null; } return l; })();
  return bgImgs.p;
}
const simplePick = (then) => field(t('advShown'), h('div', {class:'f', id:'advPick'}, seg([{v:1, l:t('advSimple')}, {v:0, l:t('advFull')}], P.simple ? 1 : 0, (v) => { setSimple(!!v); if (then) then(); }, t('advShown')), h('div', {class:'help', text:t(P.simple ? 'advSimpleHelp' : 'advFullHelp')})));
function setSimple(on){ P.simple = on; savePrefs(); advSeen.clear(); if (MV.on) MV.render(); if (S.cfg && !$('#app').hidden) refresh('all'); }
/* ---------- the documentation on line: the pages of the site, in the language of the tool. part: the heading to show */
const docUrl = (page, part, l) => PROJECT_SITE + 'docs/' + (l || L) + '/' + page + '.html' + (part ? '#' + part : '');
const docLink = (page, label, part) => h('a', {class:'btn doclink', 'data-doc':page, href:docUrl(page, part), target:'_blank', rel:'noopener', svg:SVG.book}, label);
let toolOpen = 'view';
async function openTool(){
  HREF = '';
  const box = h('div', {class:'dbody tsets', style:'padding:0'});
  const imgIn = h('input', {type:'file', accept:'image/*', hidden:true, on:{change:async (e) => { const f = e.target.files[0]; if (!f) return; await Store.kvSet('bg', f); P.bgMode = 'file'; savePrefs(); await applyBg(); draw(); }}});
  const impIn = h('input', {type:'file', accept:'.json', hidden:true, on:{change:async (e) => { const f = e.target.files[0]; if (!f) return; try { await importTool(JSON.parse(await f.text())); toast(t('toolImported')); draw(); } catch (err) { toast(String(err.message || err)); } }}});
  /* what is settled together is in one folded line, with its present value; opening one folds the others: the whole page stays in sight */
  const grp = (id, ic, title, now, ...kids) => { const d = h('details', {class:'tset', 'data-g':id, open:toolOpen === id}, h('summary', {on:{click:() => { toolOpen = d.open ? '' : id; for (const o of box.querySelectorAll('details.tset')) if (o !== d) o.open = false; }}}, h('span', {class:'tsic', svg:ic}), h('b', {text:title}), h('small', {text:now})), h('div', {class:'body'}, kids)); return d; };
  const sect = (title, help, ...kids) => { const [q, hb] = helpParts(help, true); return h('div', {class:'f'}, h('div', {class:'lab'}, h('span', {text:title}), q), hb, kids); };
  /* made again when the radio changes: its buttons give the shape */
  /* another radio than that of the open files: said, with the way back */
  const ownBox = h('div', {class:'help', id:'radioOwn'}), radioOwn = () => { const b = setBoard(), r = b && radioDef().board !== b ? radioOfBoard(b) : null; ownBox.hidden = !r; ownBox.replaceChildren(...(r ? [t('radioOwn', {name:r.name}) + ' ', h('button', {type:'button', class:'linkbtn', id:'radioBack', on:{click:() => { const e = $('#toolRadioSel'); e.value = r.id; e.dispatchEvent(new Event('change')); }}}, t('radioBack'))] : [])); }; radioOwn();
  const keysBox = h('div', {class:'f', id:'keysBox'}), paintKeys = () => keysBox.replaceChildren(shapePick(),
    tog(t('gapMid'), P.gapMid !== false, (on) => { P.gapMid = on; savePrefs(); const d = $('#shapeDemo'); if (d) d.replaceWith(shapeDemo()); if (S.cfg) renderStrip(); }, t('gapMidHelp')), shapeDemo());
  paintKeys();
  const cmpBox = h('div', {class:'compare', id:'compare'});
  /* the preview on every screen size: drawn only when opened (it costs time on a phone) */
  const cmpDet = h('details', {class:'cmpdet', on:{toggle:() => { if (cmpDet.open) drawCompare(cmpBox); }}}, h('summary', {text:t('compareShow')}), cmpBox);
  /* pictures of the SD card folder: listed only when that background is chosen (reading the card takes time) */
  /* the list of pictures fills the menu once read: the window opens at once */
  const bgSel = () => {
    const sel = h('select', {class:'sel', id:'bgSel', on:{change:async (e) => { P.bgPath = e.target.value; savePrefs(); await applyBg(); }}});
    const note = h('p', {class:'help bgnone', hidden:true, text:t('bgNoImage')});
    const fill = (imgs) => { const cur = P.bgPath, have = imgs.some(im => im.path === cur);
      sel.replaceChildren(...[h('option', {value:'', text:'—'}), cur && !have && imgs.wait ? h('option', {value:cur, selected:true, text:cur.replace(/^\/+/, '')}) : null,
        imgs.wait ? h('option', {value:'', disabled:true, text:t('bgReading')}) : null, ...imgs.map(im => h('option', {value:im.path, selected:im.path === cur, text:im.name}))].filter(Boolean));
      note.hidden = !!(imgs.wait || imgs.length || !Struct.ok()); };
    if (bgImgs.list && bgImgs.key === Struct.root) fill(bgImgs.list);
    else { const w = []; w.wait = true; fill(w); bgImages().then(fill); }
    return [sel, note];
  };
  const draw = async () => {
    if (document.body.classList.contains('home')) showWelcome();   /* the start page behind follows the folder chosen here */
    const radioSel = h('select', {class:'sel', id:'toolRadioSel', 'aria-label':t('radioLabel'), on:{change:(e) => { radioChosen(e.target.value); paintKeys(); radioOwn(); draw().then(() => { if (cmpDet.open) drawCompare(cmpBox); }); }}}, [...new Set(U.RADIOS.map(r => r.brand))].map(b => h('optgroup', {label:b}, U.RADIOS.filter(r => r.brand === b).map(r => h('option', {value:r.id, selected:r.id === P.radio, text:r.model + ' · ' + r.scr.replace('x', '×')})))));
    const away = (f, ms) => () => { document.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'})); Hub.close(); setTimeout(f, ms || 60); }, rd = radioDef(), langN = (UI_LANGS.find(x => x[0] === L) || ['', ''])[1];
    box.replaceChildren(
      grp('view', SVG.eye, t('advTitle'), langN + ' · ' + t(P.simple ? 'advSimple' : 'advFull'),
        h('div', {class:'tsrow'}, field(t('toolLang'), h('select', {class:'sel', id:'toolLangSel', on:{change:(e) => { setUiLang(e.target.value); openTool(); }}}, UI_LANGS.map(([k, n]) => h('option', {value:k, lang:k, selected:k === L, text:n})))),
          simplePick(() => draw())),
        h('div', {class:'tsrow'}, tog(t('bigText'), P.big, (on) => { P.big = on; savePrefs(); applyComfort(); }, t('bigTextHelp')),
          tog(t('helpAll'), P.helpAll, (on) => { P.helpAll = on; savePrefs(); if (S.cfg) refresh('all'); draw(); }, t('helpAllHelp'))),
        field(t('toolBg'), seg([{v:'radio', l:t('bgRadio')}, {v:'none', l:t('bgNoneL')}, {v:'file', l:t('bgFile')}, {v:'struct', l:t('bgStruct'), disabled:!Struct.ok() && P.bgMode !== 'struct'}], P.bgMode, async (v) => {
          if (v === 'file'){ imgIn.click(); return; } if (v === 'struct' && bgNow.info && bgNow.info.path && !(P.bgPath && await Struct.file(P.bgPath))) P.bgPath = bgNow.info.path.toLowerCase(); P.bgMode = v; savePrefs(); await applyBg(); draw(); }, null, 'bgseg'), t('bgHelp')),
        h('p', {class:'help', id:'bgWhat', text:bgSay()}),
        P.bgMode === 'struct' ? bgSel() : null,
        P.bgMode === 'file' ? h('div', {class:'row btns'}, h('button', {class:'btn small', text:t('bgChange'), on:{click:() => imgIn.click()}})) : null),
      grp('radio', SVG.keys, t('toolRadio'), rd.name + ' · ' + rd.scr.replace('x', '×'),
        field(t('radioLabel'), radioSel, [t('radioHelp'), S.cfg ? t('compareHelp') : ''].filter(Boolean).join('\n\n')), ownBox, field(t('toolShape'), keysBox), S.cfg ? cmpDet : null),
      grp('sound', SVG.bip, t('toolSound'), P.sounds ? Math.round(P.volume * 100) + ' %' : t('bgNoneL'),
        h('div', {class:'tsrow'}, tog(t('soundOn'), P.sounds, (on) => { P.sounds = on; savePrefs(); if (!on) Snd.stop(); draw(); }, t('soundHelp')),
          field(t('volume'), h('input', {type:'range', min:0, max:1, step:0.05, value:P.volume, style:'accent-color:var(--pri)', on:{change:(e) => { P.volume = +e.target.value; savePrefs(); draw(); }}}))),
        h('div', {class:'row btns'}, h('button', {class:'btn small', svg:ICONS.svg('PLAY', 'ON'), on:{click:() => preview(S.cfg ? numPath(1) : '/SOUNDS/fr/SYSTEM/0001.wav')}}, t('soundTest')))),
      Demo.on ? null : grp('files', SVG.open, t('toolFiles'), Struct.ok() || Struct.pending ? Struct.say() : t('toolNoPlace'),
        field(t('pjFolder'), h('div', {class:'f'}, h('div', {class:'structline wpath'}, Struct.ok() || Struct.pending ? [rootSign(false), pathEl(Struct.rec || {name:Struct.name, hd:Struct.root || Struct.pending}, 'setPath')] : h('b', {text:t('toolNoPlace')})),
          h('div', {class:'row btns'}, h('button', {class:'btn small', id:'setChange', text:t('pjChangeT'), on:{click:away(changeProject)}}))), Struct.canPick() ? '' : t('pjRO')),
        S.cfg ? field(t('fileText'), h('div', {class:'row btns'}, h('button', {class:'btn small', svg:SVG.file, on:{click:away(() => { S.view = 'text'; S.sel = null; refresh('all'); }, 1)}}, t('fileTextOpen'))), t('fileTextTool')) : null,
        field(t('toolBackup'), h('div', {class:'row btns'}, h('button', {class:'btn small', text:t('toolExport'), on:{click:exportTool}}), h('button', {class:'btn small', text:t('toolImport'), on:{click:async () => { if (window.showOpenFilePicker && window.self === window.top){ if (await pickToolFile()) draw(); } else impIn.click(); }}})), t('toolBackupHelp'))),
      grp('help', SVG.help, t('toolHelp'), t('toolHelpNow'),
        h('div', {class:'tslinks'}, docLink('editor', t('docEditor')), docLink('manual', t('docManual')),
          h('button', {class:'btn', svg:SVG.play, on:{click:away(() => startTour(true), 120)}}, t('tourAgain')), h('button', {class:'btn', svg:SVG.edit, on:{click:away(showKeys, 120)}}, t('keysTitle')),
          h('button', {class:'btn', id:'bReport', svg:SVG.warn, on:{click:away(reportProblem)}}, t('reportBtn')), h('button', {class:'btn', id:'bLog2', svg:SVG.log, on:{click:away(openLog)}}, t('logTitle')))),
      grp('version', SVG.mport, t('toolUpdate'), APP_VERSION, updateSect(sect), h('p', {class:'aboutver', id:'aboutVer', text:t('aboutVer', {v:APP_VERSION, w:SWPKG.version})}), h('p', {class:'aboutver', id:'projLinks'}, t('officialPage') + ' ', h('a', {href:PROJECT_SITE, target:'_blank', rel:'noopener noreferrer', text:PROJECT_SITE.replace(/^https:\/\//, '').replace(/\/$/, '')}))),
      h('p', {class:'help privacy', id:'privacyNote', text:t('privacy')}),
      imgIn, impIn);
  };
  await draw();
  panelPage(t('toolTitle'), box, '#bSet');
}
/* tool version: checked only when the button is pressed, on the official page (the installed app); an offline copy
   gets the download page instead. Only the number of the latest version is read: nothing is sent */
function updateSect(sect){
  const out = h('div', {class:'updout', 'aria-live':'polite'});
  const official = location.origin + '/' === PROJECT_SITE || ls.get('etxm.updTest', false);
  const btn = h('button', {class:'btn small pri', id:'bUpd', text:t('updCheck'), on:{click:async () => {
    if (!official){ out.replaceChildren(h('p', {class:'help', text:t('updOther')}), h('div', {class:'row btns'}, h('a', {class:'btn small', href:PROJECT_REPO + '/releases/latest', target:'_blank', rel:'noopener noreferrer', text:t('updDl')}))); return; }
    btn.disabled = true; out.replaceChildren(h('p', {class:'help', text:t('updChecking')}));
    try {
      const r = await fetch('version.json?t=' + Date.now(), {cache:'no-store'}); if (!r.ok) throw new Error(r.status);
      const v = String((await r.json()).editor || '').replace(/^v/, '');
      if (!/^\d+\.\d+\.\d+$/.test(v)) throw new Error('version');
      logAdd('info', t('updCheck') + ' : ' + v);
      if (verCmp(v, APP_VERSION) <= 0) out.replaceChildren(h('p', {class:'updok', text:t('updUpToDate', {v:APP_VERSION})}));
      else out.replaceChildren(h('p', {class:'updnew', text:t('updNew', {v, cur:APP_VERSION})}), h('div', {class:'row btns'}, h('button', {class:'btn small pri', id:'bUpdGo', text:t('updInstall'), on:{click:updateNow}})));
    } catch (e) { out.replaceChildren(h('p', {class:'hint warn', text:t('updFail')})); }
    btn.disabled = false; }}});
  return sect(t('toolUpdate'), t('updHelp'), h('div', {class:'row btns'}, btn), out);
}
/* the page is network first: once the old copies are dropped, a reload brings the new version (the draft is kept) */
async function updateNow(){
  clearTimeout(draftT); saveDraftNow(); await stashWork(); toast(t('updReload'));
  try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch (e) {}
  try { if (window.caches) for (const k of await caches.keys()) if (/edgetx-switcher/.test(k)) await caches.delete(k); } catch (e) {}
  leaving = true; setTimeout(() => location.reload(), 300);
}
async function exportTool(){
  const data = {app:'edgetx-switcher-config', kind:'settings', v:1, lang:L, prefs:Object.assign({}, P)};
  if (P.bgMode === 'file'){ const b = await Store.kvGet('bg'); if (b) data.bg = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); }); }
  try { const r = await writeOut(JSON.stringify(data, null, 1), 'edgetx-switcher-reglages.json', true, true); if (r && r.hd) await Store.kvSet('toolFile', r.hd); } catch (e) {}
}
/* the exported settings file, remembered (Chrome/Edge) so it can be read again in one click */
async function readToolFile(gesture){
  try {
    const hd = await Store.kvGet('toolFile'); if (!hd || hd.kind !== 'file' || !hd.queryPermission) return null;
    let p = await hd.queryPermission({mode:'read'}); if (p !== 'granted' && gesture) p = await hd.requestPermission({mode:'read'});
    if (p !== 'granted') return null;
    return JSON.parse(await (await hd.getFile()).text());
  } catch (e) { return null; }
}
async function pickToolFile(){
  if (window.showOpenFilePicker && window.self === window.top){
    try {
      const [hd] = await window.showOpenFilePicker({types:[{description:'JSON', accept:{'application/json':['.json']}}]});
      const d = JSON.parse(await (await hd.getFile()).text()); await importTool(d); await Store.kvSet('toolFile', hd); toast(t('toolImported')); return true;
    } catch (e) { if (e && e.name !== 'AbortError') toast(String(e.message || e)); return false; }
  }
  const inp = h('input', {type:'file', accept:'.json', hidden:true}); document.body.append(inp);
  return new Promise(res => { inp.onchange = async () => { const f = inp.files[0]; inp.remove(); if (!f){ res(false); return; } try { await importTool(JSON.parse(await f.text())); toast(t('toolImported')); res(true); } catch (e) { toast(String(e.message || e)); res(false); } }; inp.click(); });
}
async function reimportTool(){ const d = await readToolFile(true); if (d){ try { await importTool(d); toast(t('toolImported')); } catch (e) { toast(String(e.message || e)); } return; } await pickToolFile(); }
/* the folder of last time, allowed again if the browser asks for it, and really there. Else said, with a way out. → 'ok', or 'stop' */
async function reachPlace(){
  for (;;){
    if (!Struct.ok() && !Struct.pending) return 'stop';
    let why = ''; const back = !Struct.ok();
    if (back && !(await Struct.reconnect())) why = 'perm';
    else { Struct.dirs = new Map(); if (!(await folderThere(Struct.root))) why = 'gone'; }
    if (!why){ if (back){ Snd.cache.clear(); await applyBg(); await checkInterrupted(); } return 'ok'; }
    if (why === 'gone') Object.assign(Struct, {pending:Struct.root, kind:null, root:null});
    const v = await dialog(t(why === 'gone' ? 'reGoneT' : 'rePermT', {name:Struct.say()}), h('p', {id:'wReach', text:t(why === 'gone' ? 'reGone' : 'rePerm')}), [{l:t('cancel'), v:'stop'}, {l:t('reRetry'), v:'again', pri:true}], {nolog:true});
    if (v !== 'again') return 'stop';
  }
}
/* one button: the project, and the changes that were not saved */
async function resumeWork(){
  const draft = homeDraft(); if (await reachPlace() !== 'ok') return;
  if (draft){
    const hit = await findSet(srcStruct(), draft.file);
    if (hit){
      if (!(await unstashWork('wsDraft', draft))){ await syncModelFor(hit.file); await loadText(draft.text, hit.file, hit.txt ? await Struct.handleOf(hit.txt) : null, null, true); }
      S.dirty = true; S.cleanText = null; ls.set('etxm.draft', draft); refresh('all'); return;
    }
    /* changes of a file that has no model in this project (kept by an older version): given to the user, never opened alone */
    const v = await dialog(t('wUnsaved'), h('p', {id:'drOrphan', text:t('drOrphan', {file:baseName(draft.file)})}), [{l:t('cancel'), v:null}, {l:t('drDrop'), v:'drop', danger:true}, {l:t('download'), v:'dl', pri:true}], {nolog:true});
    if (!v) return; if (v === 'dl'){ try { const w = await writeOut(draft.text, draft.file, true, true); if (w && w.how === 'abort') return; } catch (e) { return; } } dropDraft();
  }
  const d = hadPrefs ? null : await readToolFile(true);
  if (d && /^edgetx-(switcher-config|menu-editor)$/.test(d.app || '') && ((d.prefs && d.prefs.ts) || 1) > (P.ts || 0)){ try { await importTool(d); } catch (e) {} }
  if (await resumeLast()) return;
  if (!(await enterProject(Struct.root))) showWelcome();
}
async function importTool(d){
  if (!d || !/^edgetx-(switcher-config|menu-editor)$/.test(d.app || '') || d.kind !== 'settings') throw new Error(t('toolBadFile'));
  const allowed = ['shape', 'gapMid', 'sounds', 'volume', 'bgMode', 'bgPath', 'radio', 'swNames', 'ts'];
  for (const k of allowed) if (d.prefs && d.prefs[k] !== undefined) P[k] = d.prefs[k];
  if (d.bg && /^data:image\//.test(d.bg)){ const blob = await (await fetch(d.bg)).blob().catch(() => null); if (blob) await Store.kvSet('bg', blob); }
  if (!U.RADIOS.some(r => r.id === P.radio)) P.radio = U.RADIOS[0].id; S.radio = P.radio; savePrefs();
  if (I18N.own(d.lang)) setUiLang(d.lang);
  await applyBg(); if (S.cfg) refresh('all');
}
function setUiLang(v){ L = I18N.set(v); ls.set('etxm.lang', L); U.setLang(L); buildChrome(); if (MV.on){ MV.render(); return; } if (S.cfg) refresh('all'); else showWelcome(); }

/* ---------- history ---------- */
const fmtDate = ts => { const s = new Date(ts).toLocaleString(I18N.locale(), {dateStyle:'medium', timeStyle:'short'}); return L === 'ar' ? '\u2067' + s + '\u2069' : s; };   /* a date stays in one piece in a text written from right to left */
async function openHistory(file){
  if (demoStop()) return;
  file = file || S.file;
  const list = await Store.list(file);
  const files = [...new Set((await Store.all()).map(v => v.name || v.file))].filter(f => f.toLowerCase() !== file.toLowerCase());
  const kindL = {opened:t('vOpened'), saved:t('vSaved'), draft:t('vDraft'), restored:t('vRestored'), beforeImport:t('vBeforeImport'), imported:t('vImported'), replaced:t('vReplaced')};
  const body = [h('p', {class:'hint', text:t('histRule')})];
  if (!Store.ok) body.push(h('div', {class:'banner', text:t('storageOff')}));
  if (!list.length) body.push(h('p', {text:t('histEmpty')}));
  body.push(h('div', {class:'vlist'}, list.map((v, i) => h('div', {class:'ver'},
    h('div', null, h('b', null, fmtDate(v.ts), h('span', {class:'tag', text:kindL[v.kind] || v.kind})), h('small', {text:(v.bytes || v.text.length) + ' o · ' + (i === 0 ? '★ ' : '') + U.parse(v.text).pages.length + ' page(s)'})),
    h('div', {class:'row'},
      h('button', {class:'btn small', text:t('load'), on:{click:async () => {
        if (!(await confirmLoseChanges())) return; $('#modal').classList.remove('open');
        const name = v.name || S.file; await loadText(v.text, name, S.handle && S.handle.name === name ? S.handle : null, null);
        S.dirty = true; S.cleanText = null; refresh('top'); toast(t('loadedVersion', {date:fmtDate(v.ts)}));
      }}}),
      h('button', {class:'btn small', text:t('download'), on:{click:async () => { try { await writeOut(v.text, (v.name || S.file), true, true); } catch (e) {} }}})
    )))));
  if (files.length) body.push(h('div', {class:'f'}, h('div', {class:'lab', text:t('otherFiles')}), h('div', {class:'chips'}, files.map(f => h('button', {class:'btn small', text:f, on:{click:() => { $('#modal').classList.remove('open'); setTimeout(() => openHistory(f), 50); }}})))));
  const imp = h('input', {type:'file', accept:'.json', hidden:true, on:{change:async (e) => { const f = e.target.files[0]; if (!f) return; try { const arr = JSON.parse(await f.text()); let n = 0; const have = new Set((await Store.all()).map(v => v.file + v.ts)); for (const v of arr) if (v && v.text && v.file && v.ts && !have.has(String(v.file).toLowerCase() + v.ts)){ await Store.add({file:v.file, name:v.name || v.file, ts:+v.ts, kind:v.kind || 'saved', text:String(v.text), bytes:U.utf8len(String(v.text))}); n++; } await purgeAll(); toast(t('importDone', {n})); $('#modal').classList.remove('open'); } catch (err) { toast(String(err.message || err)); } }}});
  body.push(imp);
  dialog(t('histTitle', {file}), body, [
    {l:t('importAll'), v:() => { imp.click(); return null; }},
    {l:t('exportAll'), v:async () => { const all = await Store.all(); await writeOut(JSON.stringify(all.map(({id, ...r}) => r), null, 1), 'edgetx-switcher-history-' + new Date().toISOString().slice(0, 10) + '.json', true, true).catch(() => {}); }},
    {l:t('close'), v:null, pri:true}], {nolog:true});
}

/* ---------- validation & refresh ---------- */
/* the text that would be written, and what the radio makes of it (ported swlib.lua), per screen size */
function radioOf(scrKey){
  if (!S.rcache || S.rcache.text !== S.text || S.rcache.radio !== S.radio) S.rcache = {text:S.text, radio:S.radio, by:{}};
  return S.rcache.by[scrKey] || (S.rcache.by[scrKey] = RADIO.load(S.text, radioDef(), scrKey));
}
function whereOfLine(ln){ const w = ln && S.lmap && S.lmap.lines[ln - 1]; return w ? Object.assign({}, w) : {view:'text', line:ln}; }
let valMem = null;
function validateNow(){
  if (!S.cfg){ S.issues = []; valMem = null; return; }
  const map = {}; S.text = U.serialize(S.cfg, map); S.lmap = map;
  /* nothing new since the last check (a press in the simulation, another page shown): its result is kept */
  const vk = [S.radio, scr(), L, S.file, chSrc.key, localOwn()].join('|');
  if (valMem && valMem.text === S.text && valMem.k === vk && valMem.y === chSrc.ytxt){ S.issues = valMem.issues; S.model = valMem.model; return; }
  const list = U.validate(S.cfg, {gvMax:radioDef().gv, touch:radioDef().touch, units:RADIO.topbarUnits(+scr().split('x')[0])});
  const r = radioOf(scr());
  if (r.err) list.unshift({sev:'error', radio:true, code:'radio', where:whereOfLine(r.err.ln), msg:r.err.msg});
  S.model = null;
  if (chSrc.ytxt && typeof MODEL !== 'undefined' && chSrc.key.startsWith(Struct.name + '|' + Struct.ok() + '|' + S.file + '|')){
    try {
      const own = ls.get('etxm.own', {})[Struct.key() + '|' + chSrc.ypath.toLowerCase()] || {ls:[], cf:[]};
      const p = MODEL.plan(S.cfg, U, chSrc.ytxt, {radioYml:chSrc.radio, owned:own, units:barUnits(), auto:true});
      S.model = {name:chSrc.yname, path:chSrc.ypath, pending:p.changes.length, changes:p.changes, issues:p.issues.length};
      for (const i of p.issues) list.push({sev:'warn', model:true, code:'model_' + i.id, where:modelWhere(i), msg:modelIssueText(i)});
      /* resources: what the model has plus what this configuration adds */
      const mr = modelRes(), cr = cfgRes(), lsAll = new Set([...(mr ? mr.ls : []), ...cr.ls]), gvAll = new Set([...(mr ? mr.gv : []), ...cr.gv]), gmax = radioDef().gv;
      S.model.res = {ls:lsAll.size, lsc:cr.ls.size, gv:gvAll.size, gvc:cr.gv.size, gmax};
      if (lsAll.size > 56) list.push({sev:'warn', model:true, code:'model_lsLow', where:{view:'general'}, msg:t('mLsLow', {n:lsAll.size})});
      if (gvAll.size >= gmax) list.push({sev:'warn', model:true, code:'model_gvLow', where:{view:'general'}, msg:t('mGvLow', {n:gvAll.size, max:gmax})});
    } catch (e) {}
  }
  S.issues = list; valMem = {text:S.text, k:vk, y:chSrc.ytxt, issues:list, model:S.model};
}
const localOwn = () => { const o = ls.get('etxm.own', {})[Struct.key() + '|' + String(chSrc.ypath || '').toLowerCase()]; return o ? JSON.stringify(o) : ''; };
/* where a problem of the model shows in the editor: the button that uses the logical switch, else the settings */
function modelWhere(i){
  if (i.n && i.role !== 'lock'){
    const has = (sec) => { for (let n = 1; n <= 6; n++){ const b = sec && sec.btn[n]; if (b && b.kind === 'def' && (b.outs || []).includes('L' + i.n)) return n; } return 0; };
    for (let p = 0; p < S.cfg.pages.length; p++){ const n = has(S.cfg.pages[p]); if (n) return {view:'page', page:p, sw:n}; }
    const n = has(S.cfg.footer); if (n) return {view:'footer', sw:n};
  }
  return {view:'general'};
}
const issuesFor = (pred) => S.issues.filter(pred);
function refresh(what){
  if (!S.cfg) return; fixView();   /* never a page that is no longer there */
  bgSync();
  if (what !== 'stage') tStale = true;
  simEnsure();
  /* the Model view is shown: this page is drawn again when it comes back (MV.close) */
  if (MV.on){ if (what !== 'stage'){ loadChSrc(); validateNow(); renderTop(); } testRun(); return; }
  loadChSrc();
  validateNow();
  renderTop(); fitTop();
  layoutCols();
  drawMain();
  testRun();
  if (what === 'stage') { renderStrip(); if (!S.slide) renderSim(); testToggles(); drawThumbs([...document.querySelectorAll('#navlist canvas.thumb')]); return; }
  showViewPanes(); renderNav(); renderStrip(); renderSim(); renderStageBar();
  if (what === 'top') return;
  if (what !== 'keep') renderInsp(); else renderInspIssues();
  if ($('#drawer').classList.contains('open')) renderIssues();
}

/* ---------- top bar ---------- */
/* computer: the top bar always fits; it gives up, in this order, the labels of Undo / Redo, of the other page, the long labels of
   Open and Save, the name of the tool, every label (icons and tips stay), the words of the Read / Write switch, the second line, the name of the model file, the space between the buttons, then the first line. What is being worked on (the file or the model, and the
   radio) stays in sight, on the two pages */
/* something in the bar is cut, or goes over its neighbour */
function topOver(){
  const top = document.querySelector('.top'); if (!top || matchMedia('(max-width: 700px)').matches || document.body.classList.contains('home')) return false;
  const R = (e) => { const r = e.getBoundingClientRect(); return I18N.rtl() ? {left:-r.right, right:-r.left} : r; }, a = top.querySelector('.acts'), b = top.querySelector('.brand'), f = [...top.querySelectorAll('.fname')].find(e => !e.hidden);
  const end = R(top).right - (parseFloat(getComputedStyle(top).paddingInlineEnd) || 0) + 1; if (top.scrollWidth > top.clientWidth || R(a).right > end || [...a.children].some(e => e.offsetParent && R(e).right > end) || ((top.querySelector('#brandName') || {}).offsetParent && b.scrollWidth > b.clientWidth + 1) || [...a.children].some(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1)) return true;
  if (!f) return R(b).right > R(a).left + 1;
  return R(b).right > R(f).left + 1 || R(f).right > R(a).left + 1 || [f, ...f.children].some(e => e.scrollWidth > e.clientWidth + 1) || [...f.querySelectorAll('.plc')].some(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && e.clientWidth < 90);   /* a long name of project may be cut, not made unreadable */
}
function fitTop(){
  const top = document.querySelector('.top'); if (!top) return;
  const steps = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f10', 'f9']; top.classList.remove(...steps);
  if (matchMedia('(max-width: 700px)').matches || document.body.classList.contains('home')){ renderCtx(); return; }
  for (const st of steps){ if (!topOver()) break; top.classList.add(st); }
  renderCtx();
}
addEventListener('resize', () => { clearTimeout(fitTop.t); fitTop.t = setTimeout(fitTop, 80); });
/* a label that grows later (the letters arrive, a count appears): the bar is fitted again */
if (typeof ResizeObserver === 'function'){ const eye = new ResizeObserver(() => { if (topOver()) fitTop(); }); document.querySelectorAll('.top .brand, .top .acts, .top .acts > *, .top .fname').forEach(e => eye.observe(e)); }
/* points to check of the whole set: the same button and the same count on the two pages (the file of the buttons, the
   model and the radio settings); on the Buttons page the model is read again a moment after the last change */
let mPts = {e:0, w:0}, tPts = 0;
const btnPts = () => { const n = (s2) => S.cfg ? S.issues.filter(i => i.sev === s2).length : 0; return {e:n('error'), w:n('warn')}; };
function ptsSoon(){ clearTimeout(tPts); tPts = setTimeout(() => { if (MV.on || !S.cfg) return; MV.sync(); const p = MV.points(); if (p.e === mPts.e && p.w === mPts.w) return; mPts = p; renderTop(); if ($('#drawer').classList.contains('open')) renderIssues(); }, 300); }
function checkBtn(tip){
  const b = $('#bCheck'), x = btnPts(), e = x.e + mPts.e, w = x.w + mPts.w, full = e ? t('nErr', {n:e}) : w ? t('nWarn', {n:w}) : t('ready');
  b.className = 'check ' + (e ? 'err' : w ? 'warn' : 'ok'); b.innerHTML = (e ? SVG.x : w ? SVG.warn : SVG.ok) + (e || w ? '<span class="cnt">' + (e || w) + '</span>' : '');
  b.title = full + ' — ' + tip; b.setAttribute('aria-label', full); $('#bSave').classList.toggle('blocked', !!x.e);
}
/* the check button in the Model view: green when all is well; the tip sums up, the click opens the details */
function mvCheckBtn(){
  const b = $('#bCheck'), s2 = MV.status(); mPts = MV.points(); checkBtn(t('checkTip') + '\n' + s2.where);
  const nm = $('#mvName'), o = MV.state.o; nm.hidden = !o; nm.title = s2.where;
  if (o){ const bd = MV.board(), r = radioOfBoard(bd); const fl = MV.state.file.split('/').pop(); $('#mvName1').replaceChildren(h('span', {text:o.name || fl}), o.name ? h('span', {class:'nf', text:' · ' + fl}) : ''); const seen = radioDef(), other = r && seen.board !== bd.toLowerCase(); $('#mvName2').replaceChildren(h('span', {id:'mvPlace', class:'plc'}), h('span', {class:'mvrd', text:(other ? seen.name + ' · ' + t('radioFile', {name:r.model}) : r ? r.name : bd.toUpperCase()) + ' · EdgeTX ' + (o.semver || '?')})); }
  b.hidden = !s2.has;
}
/* what is being worked on and where it is saved: beside the name of the file on a wide screen; as soon as the bar has no room for
   it (phone, small window, large letters), and in the demo, on a line of its own under the bar, on the two pages */
const placeTxt = () => Struct.ok() ? Struct.say() : Struct.pending ? t('ctxAway', {name:Struct.say()}) : t('ctxNone');
const placeOff = () => !Struct.ok();
function renderCtx(){
  const el = $('#ctx'), top = document.querySelector('.top'); if (!el || !top) return;
  const set = MV.getSet(), open = !document.body.classList.contains('home') && !!(S.cfg || set), show = open && (Demo.on || matchMedia('(max-width: 700px)').matches || ['f7', 'f9'].some(c => top.classList.contains(c)));
  const nm = S.cfg ? baseName(shownName()) : set ? set.name || set.path.split('/').pop() : '', pen = !!set && placeOk() && !Demo.on, dirty = anyDirty(), sig = [show, Demo.on, nm, placeTxt(), dirty, L, Struct.src, pen].join('|');
  for (const e of [$('#placeName'), $('#mvPlace')]) if (e){ const v = Demo.on ? t('demoTag') : placeTxt(); e.textContent = v; e.title = v; e.classList.toggle('off', !Demo.on && placeOff()); }
  /* saved or not: both words keep the same room, so that nothing moves in the bar when the state changes */
  for (const e of document.querySelectorAll('.svw')){ const [i, a, b] = e.children, hide = Demo.on; e.hidden = hide; i.textContent = b.textContent = t('ctxDirty'); a.textContent = placeOff() ? '' : t('ctxSaved'); a.hidden = dirty; b.hidden = !dirty; }
  document.title = (open ? nm + (dirty ? ' • ' : ' · ') + (Demo.on ? t('demoTag') : placeTxt()) + ' — ' : '') + 'EdgeTX Switcher Config';
  if (el._sig === sig) return; el._sig = sig;
  el.hidden = !show; document.documentElement.classList.toggle('ctxon', show); if (!show) return;
  el.replaceChildren(...(Demo.on ? [h('b', {class:'cxtag', text:t('demoTag')}), h('span', {class:'cxsay', text:t('demoSay')}), h('button', {type:'button', class:'btn cxquit', id:'demoQuit', text:t('demoQuit'), on:{click:() => leaveDemo()}})]
    : [pen ? h('button', {type:'button', class:'cxpen', id:'cxRename', title:t('rnT'), on:{click:renameModel}}, h('b', {text:nm}), h('span', {class:'cxic', svg:SVG.edit, role:'img', 'aria-label':t('rnT')})) : null, h('button', {type:'button', class:'cxbtn', title:t('pjMenu'), on:{click:() => { if (!(MV.on && MV.guard())) openMenu(); }}}, pen ? null : h('b', {text:nm}), h('span', {class:'cxplace' + (placeOff() ? ' off' : '')}, h('span', {class:'cxic', svg:SVG.open}), h('span', {class:'cxt', text:placeTxt()})), dirty || !placeOff() ? h('span', {class:'cxst' + (dirty ? ' on' : ''), text:t(dirty ? 'ctxDirty' : 'ctxSaved')}) : null)].filter(Boolean)));
}
const shownName = () => { const m = MV.getSet(); return m ? m.name || baseName(S.file) : S.file; };
function renderTop(){
  const el = $('#fname'); if (document.activeElement !== el) el.value = shownName(); el.readOnly = !!MV.getSet(); el.title = S.file;   /* the file bears the name of its model: renamed together (renameModel), else the radio would not find it any more */
  for (const id of ['#bRename', '#mvRename']) $(id).hidden = !MV.getSet() || !placeOk() || Demo.on;
  try { const cs = getComputedStyle(el), m = (renderTop.cv = renderTop.cv || document.createElement('canvas')).getContext('2d'); m.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    el.style.width = Math.ceil(Math.min(420, Math.max(60, m.measureText(el.value || '').width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 6))) + 'px'; } catch (e) {}
  const rn = $('#radioName'); if (rn){ rn.textContent = radioDef().name + ' · ' + scr().replace('x', '×'); rn.title = t('radioPick'); rn.onclick = () => { if (S.gp) return; toolOpen = 'radio'; openTool().then(() => setTimeout(() => { const e = $('#toolRadioSel'); if (e){ e.scrollIntoView({block:'center'}); e.focus(); } }, 80)); }; }
  $('#dirty').hidden = !anyDirty(); document.body.classList.toggle('isdirty', anyDirty());
  const hs = (id, l, k) => { const b2 = $(id), e = l[l.length - 1]; b2.disabled = !l.length; b2.title = t(k) + (e && typeof e !== 'string' ? ' : ' + e.what + ' (' + t('mvBtn') + ')' : ''); };
  hs('#bUndo', S.undo, 'undo'); hs('#bRedo', S.redo, 'redo');
  if (MV.on){ mvCheckBtn(); renderCtx(); return; }
  checkBtn(t('checkTip')); ptsSoon(); renderCtx();
  const xt = t('exportTip'); $('#bSave').title = xt; $('#bSave').setAttribute('aria-label', xt);
  $('#bSave').disabled = false;
}

/* ---------- nav ---------- */
function issueDot(pred){ const l = S.issues.filter(pred); return l.some(i => i.sev === 'error') ? h('span', {class:'dot err'}) : l.length ? h('span', {class:'dot warn'}) : null; }
/* while dragging (a page, or a button to copy), the list of pages scrolls by itself when the finger or the mouse
   nears one of its ends: faster closer to the edge, stops as soon as it moves away or the drag ends */
const es = {x:0, y:0, raf:0, on:false};
function edgeScroll(x, y){ es.x = x; es.y = y; if (!es.on){ es.on = true; const nav = $('#navlist'); if (nav) nav.style.scrollSnapType = 'none'; es.raf = requestAnimationFrame(edgeTick); } }
/* snapping is off while dragging (it would pull the list back at each small step) */
function edgeStop(){ if (!es.on) return; es.on = false; cancelAnimationFrame(es.raf); const nav = $('#navlist'); if (nav) nav.style.scrollSnapType = ''; }
function edgeTick(){
  if (!es.on) return;
  const nav = $('#navlist');
  if (nav){
    const b = nav.getBoundingClientRect(), Z = Math.min(64, Math.max(36, b.width * .12));
    const sp = (d) => d < Z ? Math.ceil((1 - Math.max(0, d) / Z) * 18) : 0;
    if (nav.scrollWidth > nav.clientWidth + 2 && es.y >= b.top - 40 && es.y <= b.bottom + 40){
      const v = sp(es.x - b.left) ? -sp(es.x - b.left) : sp(b.right - es.x); if (v){ nav.scrollLeft += v; edgeMoved(); }
    } else if (nav.scrollHeight > nav.clientHeight + 2 && es.x >= b.left - 40 && es.x <= b.right + 40){
      const v = sp(es.y - b.top) ? -sp(es.y - b.top) : sp(b.bottom - es.y); if (v){ nav.scrollTop += v; edgeMoved(); }
    }
  }
  es.raf = requestAnimationFrame(edgeTick);
}
/* a page dragged anywhere: the list scrolls near its ends; away from the list, no target */
document.addEventListener('dragover', (e) => { if (pd.from < 0) return; edgeScroll(e.clientX, e.clientY); if (!(e.target && e.target.closest && e.target.closest('#navlist .navitem'))) pdShow(-1, pd.copy); });
/* the list moved under a still finger: what is under it now */
function edgeMoved(){ if (cp.active) cpMove(es.x, es.y); else if (pd.from >= 0){ const el = document.elementFromPoint(es.x, es.y), it = el && el.closest('#navlist .navitem'); pdOver(it, pd.copy); } }

/* pages: drag a thumbnail onto another to swap, move or duplicate it (a choice on release), with Ctrl (Option on a Mac)
   to duplicate at once; onto "Add a page" to duplicate it at the end */
const pd = {from:-1, to:-1, copy:false};
function pdOverlay(){ let o = $('#pdov'); if (!o){ o = h('div', {id:'pdov', 'aria-hidden':'true'}); document.body.append(o); } return o; }
function pdShow(to, copy){
  if (to === pd.to && copy === pd.copy) return;
  pd.to = to; pd.copy = copy;
  const items = [...document.querySelectorAll('#navlist .navitem.page')], add = document.querySelector('#navlist .navitem.addpage:not(.reuse)');
  items.forEach((x, k) => { x.classList.toggle('droptgt', k === to && (copy || k !== pd.from)); x.classList.toggle('dropcopy', k === to && copy); });
  if (add){ add.classList.toggle('droptgt', to === 'add'); add.classList.toggle('dropcopy', to === 'add'); }
  const o = pdOverlay(); o.replaceChildren();
  const a = items[pd.from], b = to === 'add' ? add : items[to]; if (!a || !b) return;
  if (to === 'add') copy = true;
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  const badge = (x, y, txt, cls) => h('span', {class:'pdbadge ' + cls, style:'left:' + x + 'px;top:' + y + 'px', text:txt});
  if (to === pd.from){ o.append(badge(rb.right - 16, rb.top + 16, '+', 'plus')); return; }
  const x1 = ra.left + ra.width / 2, y1 = ra.top + ra.height / 2, x2 = rb.left + rb.width / 2, y2 = rb.top + rb.height / 2;
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, k = Math.min(90, d * .35);
  const cx = (x1 + x2) / 2 - dy / d * k, cy = (y1 + y2) / 2 + dx / d * k, mx = (x1 + 2 * cx + x2) / 4, my = (y1 + 2 * cy + y2) / 4;
  const path = 'M' + x1 + ',' + y1 + ' Q' + cx + ',' + cy + ' ' + x2 + ',' + y2;
  const mk = '<marker id="pdar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#E11D48"/></marker>';
  o.insertAdjacentHTML('beforeend', '<svg class="pdsvg" width="100%" height="100%"><defs>' + mk + '</defs><path d="' + path + '" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/><path d="' + path + '" fill="none" stroke="#E11D48" stroke-width="5" stroke-linecap="round"' + (copy ? '' : ' marker-start="url(#pdar)"') + ' marker-end="url(#pdar)"/></svg>');
  o.append(badge(mx, my, copy ? '+' : '⇄', copy ? 'plus' : 'swap'));
  if (to === 'add') o.append(h('span', {class:'cplabel', style:'left:' + x2 + 'px;top:' + (rb.bottom + 10) + 'px', text:t('pgDupEnd')}));
}
/* what the dragged page is over: another page, the page itself (with Ctrl), "Add a page", or nothing */
function pdOver(it, copy){
  if (!it){ pdShow(-1, copy); return; }
  if (it.classList.contains('addpage')){ pdShow(it.classList.contains('reuse') ? -1 : 'add', true); return; }
  const i = [...document.querySelectorAll('#navlist .navitem.page')].indexOf(it);
  pdShow(i >= 0 && (copy || i !== pd.from) ? i : -1, copy);
}
function pdEnd(){ edgeStop(); pd.from = -1; pd.to = -1; pd.copy = false; const o = $('#pdov'); if (o) o.replaceChildren(); document.querySelectorAll('#navlist .navitem').forEach(x => x.classList.remove('dragsrc', 'droptgt', 'dropcopy')); }
const pageLabel = i => { const n = kvGet(S.cfg.pages[i], 'NAME') || '—'; return t('page').toLowerCase() + ' ' + (i + 1) + ' ' + t('quoted', {s:n}); };
async function pageDrop(from, to, copy){
  if (to === 'add'){
    if (S.cfg.pages.length >= 15){ toast(t('pgFull')); return; }
    dupPage(from, S.cfg.pages.length); toast(t('pgDupDone', {a:from + 1, b:S.cfg.pages.length}) + ' ' + t('pgDupNote')); return;
  }
  if (copy){
    if (S.cfg.pages.length >= 15){ toast(t('pgFull')); return; }
    const r = await dialog(t('pgDupT'), [h('p', {text:t('pgDupQ', {a:pageLabel(from), b:pageLabel(to)})}), h('p', {class:'hint', text:t('pgDupNote')})], [{l:t('cancel'), v:null}, {l:t('duplicate'), v:'dup', pri:true}]);
    if (r === 'dup') dupPage(from, to + 1);
    return;
  }
  if (from === to) return;
  const r = await dialog(t('pgSwapT'), h('p', {text:t('pgSwapQ', {a:pageLabel(from), b:pageLabel(to)})}),
    [{l:t('cancel'), v:null}, {l:t('pgMoveOnly', {n:to + 1}), v:'move'}].concat(S.cfg.pages.length < 15 ? [{l:t('pgDupHere', {n:to + 1}), v:'dup'}] : [], [{l:t('pgSwap'), v:'swap', pri:true}]));
  if (r === 'dup'){ dupPage(from, to + 1); toast(t('pgDupDone', {a:from + 1, b:to + 2}) + ' ' + t('pgDupNote')); return; }
  if (r === 'swap'){ change(c => { const p = c.pages[from]; c.pages[from] = c.pages[to]; c.pages[to] = p; }, {resetSim:true}); S.page = to; S.view = 'page'; refresh('all'); toast(t('pgSwapped', {a:from + 1, b:to + 1})); }
  if (r === 'move') movePage(from, to);
}
/* copy of a page, placed at "at"; its outputs are left empty (they would act twice) */
function dupPage(i, at){
  if (S.cfg.pages.length >= 15) return;
  let nav = null;
  change(cc => { const cp = JSON.parse(JSON.stringify(cc.pages[i])); for (const b of Object.values(cp.btn)) if (b.kind === 'def') b.outs = []; if (cp.kv.NAME) cp.kv.NAME.v = (cp.kv.NAME.v + ' 2').slice(0, 50); cp.pre = ['']; cc.pages.splice(at, 0, cp); nav = navFix(cc); }, {resetSim:true});
  S.page = at; S.view = 'page'; S.sel = null; refresh('all'); navSay(nav);
}
function renderNav(){
  /* the list is rebuilt at each change: its scroll position is kept (it never jumps back to page 1) */
  const c = S.cfg, nav = $('#navlist'), sx = nav.scrollLeft, sy = nav.scrollTop; nav.replaceChildren();
  /* small menu bar, always visible: general settings, footer menu, status table */
  const chip = (view, label, svg, pred, short) => h('button', {class:'mchip' + (S.view === view ? ' on' : ''), 'data-view':view, 'aria-pressed':String(S.view === view), title:label,
    on:{click:() => { S.view = view; S.sel = null; refresh('all'); }}, svg:svg}, h('span', {class:'ml', text:label}), h('span', {class:'ms', text:short}), issueDot(pred));
  const menus = [chip('general', t('general'), SVG.gear, i => i.where.view === 'general', t('generalShort')), chip('footer', t('footer'), SVG.footer, i => i.where.view === 'footer', t('footerShort')), chip('status', t('status'), SVG.table, i => i.where.view === 'status', t('statusShort'))];
  /* always there (0.8.2): with the touch mode off it explains what the bar is for and offers to turn the mode on */
  menus.push(chip('topbar', t('topbar'), SVG.topbar, i => i.where.view === 'topbar', t('topbarShort')));
  $('#menus').replaceChildren(...menus); $('#menus').style.setProperty('--m', menus.length); $('#menus').classList.toggle('four', menus.length === 4);
  const pg = h('div', {class:'pagegrid'}), base = thumbBase(), cvs = []; nav.append(pg);
  c.pages.forEach((p, i) => {
    const sig = thumbSig(base, i), cv = thumbMem.get(sig) || h('canvas', {class:'thumb', width:240, height:160}); thumbMem.delete(sig); cvs.push(cv);
    const b = h('button', {class:'navitem page' + (S.page === i ? ' on' : ''), 'aria-current':S.page === i ? 'page' : null, draggable:'true', 'aria-label':t('page') + ' ' + (i + 1), title:t('pgDragTip'),
      on:{click:() => { S.view = 'page'; S.page = i; S.sel = null; refresh('all'); },
        dragstart:(e) => { pd.from = i; pd.to = -1; pd.copy = false; b.classList.add('dragsrc'); e.dataTransfer.effectAllowed = 'copyMove'; try { e.dataTransfer.setData('text/plain', String(i)); } catch (x) {} },
        dragover:(e) => { if (pd.from < 0) return; e.preventDefault(); const copy = e.ctrlKey || e.altKey; e.dataTransfer.dropEffect = copy ? 'copy' : 'move'; pdOver(b, copy); },
        drop:(e) => { e.preventDefault(); const {from, to, copy} = pd; pdEnd(); if (from >= 0 && to >= 0) pageDrop(from, to, copy); },
        dragend:() => pdEnd()}},
      h('span', {class:'pname'}, h('span', {class:'pnum'}, h('b', {text:String(i + 1)}), h('small', {text:'/' + c.pages.length})), h('span', {class:'ptitle', text:kvGet(p, 'NAME') || '—'}), issueDot(x => x.where.view === 'page' && x.where.page === i)), cv);
    pg.append(b);
  });
  drawThumbs(cvs, base);
  if (c.pages.length < 15){
    pg.append(h('button', {class:'navitem addpage', svg:SVG.plus, title:t('addPageTip'), on:{click:addPage,
      dragover:(e) => { if (pd.from < 0) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; pdOver(e.currentTarget, true); },
      drop:(e) => { e.preventDefault(); const {from} = pd; pdEnd(); if (from >= 0) pageDrop(from, 'add', true); }}}, h('span', {text:t('addPage')})));
    pg.append(h('button', {class:'navitem addpage reuse', id:'bReuse', svg:SVG.copy, title:t('reuseTip'), on:{click:reusePages}}, h('span', {text:t('reuse')})));
  }
  nav.scrollLeft = sx; nav.scrollTop = sy;
  /* a page newly shown (added, duplicated, moved, chosen elsewhere) is brought into the list's view, never during a drag */
  if (S.view === 'page' && renderNav.last !== S.page && !cp.active && pd.from < 0){
    const it = nav.querySelectorAll('.navitem.page')[S.page];
    if (it){ const r = it.getBoundingClientRect(), b = nav.getBoundingClientRect(), wide = nav.scrollWidth > nav.clientWidth + 2;
      if (wide){ if (r.left < b.left) nav.scrollLeft += r.left - b.left - 8; else if (r.right > b.right) nav.scrollLeft += r.right - b.right + 8; }
      else if (nav.scrollHeight > nav.clientHeight + 2){ if (r.top < b.top) nav.scrollTop += r.top - b.top - 8; else if (r.bottom > b.bottom) nav.scrollTop += r.bottom - b.bottom + 8; } }
  }
  renderNav.last = S.view === 'page' ? S.page : -1;
}
function movePage(from, to){
  change(c => { const [p] = c.pages.splice(from, 1); c.pages.splice(to, 0, p); }, {resetSim:true});
  S.page = to; S.view = 'page'; refresh('all');
}
/* ---------- pages of another configuration: picked, added at the end, outputs renumbered ---------- */
async function reusePages(){
  /* where from: the files of the structure folder, or a file of the computer */
  let src = null;
  const files = Struct.ok() ? (await Struct.list('/SCRIPTS/SWPAGE', /\.txt$/i)).filter(x => /^\/scripts\/swpage\/[^/]+\.txt$/.test(x.path) && x.name.split('/').pop().toLowerCase() !== S.file.toLowerCase()) : [];
  const pick = await dialog(t('reuseTitle'), (close) => [h('p', {class:'help', text:t('reuseLead')}),
    files.length ? h('div', {class:'recent'}, files.map(x => h('button', {on:{click:() => close({file:x})}}, h('b', {text:x.name.split('/').pop()}), h('small', {text:Struct.say() + '/' + x.name})))) : h('p', {class:'hint', text:t('reuseNoStruct')})],
    [{l:t('cancel'), v:null}, {l:t('otherFile'), v:'other'}], {nolog:true});
  if (!pick) return;
  if (pick === 'other'){
    const f = await new Promise(res => { const inp = h('input', {type:'file', accept:'.txt', hidden:true, on:{change:() => res(inp.files[0] || null)}}); document.body.append(inp); inp.click(); setTimeout(() => inp.remove(), 60000); });
    if (!f) return; src = {name:f.name, text:decode(await f.arrayBuffer())};
  } else { const f = await Struct.file(pick.file.path); if (!f) return; src = {name:pick.file.name.split('/').pop(), text:decode(await f.arrayBuffer())}; }
  let other; try { other = U.parse(src.text); } catch (e) { other = null; }
  if (!other || !other.pages.length){ dialog(t('reuseTitle'), h('p', {text:t('reuseNone', {file:src.name})})); return; }
  /* which pages */
  const room = 15 - S.cfg.pages.length;
  const boxes = other.pages.map((p, i) => h('input', {type:'checkbox', checked:i < room, 'data-i':i}));
  const all = h('input', {type:'checkbox', id:'reuseAll'});
  const btnTxt = (p) => Object.keys(p.btn).sort().map(n => p.btn[n] && p.btn[n].kind === 'def' ? (p.btn[n].txt || p.btn[n].ann) : '').filter(Boolean).join(' · ');
  const r = await dialog(t('reuseFrom', {file:src.name}), [h('p', {class:'help', text:t('reuseRoom', {n:room})}),
    h('div', {class:'reuselist'}, other.pages.map((p, i) => h('label', {class:'togrow'}, boxes[i], h('span', null, h('b', {text:(i + 1) + '. ' + (kvGet(p, 'NAME') || '—')}), h('small', {text:' ' + btnTxt(p)}))))),
    h('label', {class:'togrow'}, all, h('span', {text:t('reuseAllCfg')})),
    h('p', {class:'hint', text:t('reuseRenum')})],
    [{l:t('cancel'), v:null}, {l:t('reuseGo'), v:() => ({pages:boxes.filter(b => b.checked).map(b => +b.dataset.i), all:all.checked}), pri:true}]);
  if (!r || (!r.pages.length && !r.all)) return;
  if (r.pages.length > room){ toast(t('reuseTooMany', {n:room})); return; }
  /* outputs: the same number in the copied pages keeps one new number, free here and in the EdgeTX model */
  const cr = cfgRes(), mr = modelRes() || {ls:new Set(), gv:new Set()};
  const usedL = new Set([...cr.ls, ...mr.ls]), usedG = new Set([...cr.gv, ...mr.gv]), gmax = radioDef().gv;
  const mapL = new Map(), mapG = new Map(), notes = [];
  const newL = (n) => { if (!mapL.has(n)){ let k = usedL.has(n) ? 0 : n; if (!k) for (let i = 20; i <= 64 && !k; i++) if (!usedL.has(i)) k = i; if (!k) for (let i = 1; i < 20 && !k; i++) if (!usedL.has(i)) k = i; usedL.add(k || n); mapL.set(n, k || n); if (k && k !== n) notes.push('L' + n + ' → L' + k); } return mapL.get(n); };
  const newG = (n) => { if (!mapG.has(n)){ let k = usedG.has(n) ? 0 : n; if (!k) for (let i = 1; i <= gmax && !k; i++) if (!usedG.has(i)) k = i; usedG.add(k || n); mapG.set(n, k || n); if (k && k !== n) notes.push('GV' + n + ' → GV' + k); else if (!k) notes.push(t('reuseGvFull', {n})); } return mapG.get(n); };
  const copies = r.pages.map(i => { const p = JSON.parse(JSON.stringify(other.pages[i])); p.pre = ['']; for (const b of Object.values(p.btn)) if (b && b.kind === 'def') b.outs = (b.outs || []).map(o => { let m = /^L(\d+)$/.exec(o); if (m) return 'L' + String(newL(+m[1])).padStart(2, '0'); m = /^GV(\d+)(=.*)$/.exec(o); if (m) return 'GV' + newG(+m[1]) + m[2]; return o; }); return p; });
  const first = S.cfg.pages.length;
  change(c => {
    c.pages.push(...copies);
    if (r.all){ c.general = JSON.parse(JSON.stringify(other.general)); if (other.footer) c.footer = JSON.parse(JSON.stringify(other.footer)); c.status = other.status ? JSON.parse(JSON.stringify(other.status)) : null; c.tele = other.tele ? JSON.parse(JSON.stringify(other.tele)) : null; }
    navFix(c);
  }, {resetSim:true});
  if (copies.length){ S.view = 'page'; S.page = first; refresh('all'); }
  const msg = t('reuseDone', {n:copies.length, file:src.name}) + (r.all ? ' ' + t('reuseDoneAll') : '') + (notes.length ? ' ' + t('reuseNotes', {list:notes.join(', ')}) : '');
  if (notes.length) await dialog(t('reuseTitle'), h('p', {text:msg})); else toast(msg);
}
/* a second page and nothing to turn the pages: the arrows of the Footer menu are added with it (undone with it).
   No trim is ever taken for that. The menu is shown by a momentary switch of the radio (SF when it is one) */
function navSwitch(){
  try { const sc = (ETXYAML.obj(ETXYAML.parse(radioOut() || '').root) || {}).switchConfig || {}, l = Object.keys(sc).filter(k => /^S[A-Z]$/.test(k) && sc[k] && String(sc[k].type).toUpperCase() === 'TOGGLE'); if (l.length) return (l.includes('SF') ? 'SF' : l[0]) + '_'; } catch (e) {}
  return 'SF_';
}
const navFix = (c) => c.pages.length < 2 || radioDef().six || /^ON$/i.test(U.gval(c, 'TOUCH') || '') ? null : U.addNav(c, navSwitch(), U.nButtons(c));
function navSay(r){ if (r) toast(t('navAdded', {sw:(kvGet(S.cfg.footer, 'SWITCH') || 'SF_').replace(/_$/, ''), a:r.a, b:r.z})); }
function addPage(){
  if (S.cfg.pages.length >= 15) return;
  let nav = null;
  change(c => { const p = U.newPage('PAGE ' + (c.pages.length + 1), 6); for (let n = U.nButtons(c) + 1; n <= 6; n++) delete p.btn[n]; c.pages.splice(S.view === 'page' ? S.page + 1 : c.pages.length, 0, p); nav = navFix(c); }, {resetSim:true});
  S.page = S.view === 'page' ? S.page + 1 : S.cfg.pages.length - 1; S.view = 'page'; S.sel = null; refresh('all'); navSay(nav);
}
/* paints the radio screen (native pixels) : top bar, theme background, then the widget exactly as SwPage draws it */
function maskOf(sec, pageIdx, isF, nb){
  let m = 0;
  for (let i = 1; i <= nb; i++){
    const e = U.effBtn(S.cfg, sec, i, isF); if (!e) continue;
    const key = isF ? 'footer' : 'p' + pageIdx;
    const st = S.sim && S.sim.secs[key]; if (!st) continue;
    const on = U.btnRole(e.sec, i, isF) === 'MOMENTARY' ? !!(st.until && st.until[i] > Date.now()) : !!(st.act && st.act[i]);
    if (on) m += 1 << (i - 1);
  }
  return m;
}
/* mode badge (0.8.2): a letter in the top-left corner of the top bar, where the radio shows its EdgeTX button
   (absent from the preview): E in red, blinking, in EDITION; T in green in TEST. The rest of the bar stays visible */
function modeBadge(ctx, lcd, fx, W, barH, o){
  if (!o.modeLabel) return;
  const test = S.mode === 'test';
  if (!test && (o.ph != null ? o.ph : Math.floor(Date.now() / 500) % 2) !== 0) return;
  const corner = Math.round(W * 47 / 480), side = Math.max(12, Math.min(corner - 8, barH - 8)), x = Math.round((corner - side) / 2), y = Math.round((barH - side) / 2);
  ctx.fillStyle = test ? 'rgb(30,215,40)' : 'rgb(225,20,20)'; ctx.fillRect(x, y, side, side);
  ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, side - 1, side - 1);
  const L = test ? 'T' : 'E';
  for (const fi of [3, 5, 7]){ const [tw, th] = fx.sizeText(L, fi); if (tw <= side - 4 && th <= side){ lcd.drawText(x + Math.round((side - tw) / 2), y + Math.round((side - th) / 2), L, fi, test ? 'rgb(0,0,0)' : 'rgb(255,255,255)'); break; } }
}
function paint(ctx, scrKey, pageIdx, o){
  o = o || {};
  const [W, H, tb] = RADIO.screen(scrKey), HH = H + tb;
  ctx.imageSmoothingEnabled = true;
  if (S.bg && S.bg.complete && S.bg.naturalWidth){ const r = Math.max(W / S.bg.naturalWidth, HH / S.bg.naturalHeight); ctx.drawImage(S.bg, (W - S.bg.naturalWidth * r) / 2, (HH - S.bg.naturalHeight * r) / 2, S.bg.naturalWidth * r, S.bg.naturalHeight * r); }
  else { const g = ctx.createLinearGradient(0, 0, W, HH); g.addColorStop(0, '#2B3542'); g.addColorStop(1, '#11161D'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH); }
  const fx = RADIO.fontsFor(scrKey), lcd = RADIO.Lcd(ctx, fx);
  const r0 = radioOf(scrKey);
  if (r0.G && !r0.err){
    /* touch mode: the widget draws the top bar and the trims itself (EdgeTX "App mode" view) */
    const cfg = r0.cfg, page = Math.max(1, Math.min(pageIdx + 1, cfg.pages.length));
    const nb = cfg.nbtn, sec = S.cfg.pages[page - 1], fOn = !!(o.footer && cfg.ftr);
    const chan = (i, cell) => { const v = S.sim && S.sim.st[i]; return v === undefined ? (cell.vals[0] ? cell.vals[0].v : 0) : v; };
    const hits = RADIO.renderApp(ctx, r0, {page, mask:maskOf(sec, page - 1, false, nb), ftrOn:fOn, ftrMask:fOn ? maskOf(S.cfg.footer, page - 1, true, nb) : 0,
      lock:o.lock, t:Math.floor((o.t || 0) / 10), chan, popup:o.popup || null, full:S.mode === 'test' && !o.lock, screenW:W, tele:TELEUI.marks(), timer:(i) => S.sim && S.sim.tmr && S.sim.tmr[i], zoneOn:(i) => !(S.sim && S.sim.zoneOff && S.sim.zoneOff[i]), trims:S.sim && S.sim.trims, value:(src) => S.sim && S.sim.vals && S.sim.vals[src.toLowerCase()]});
    if (o.sel){
      ctx.strokeStyle = '#FFB020'; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
      for (const hh of hits){
        const isSel = (o.sel.kind === 'btn' && hh.kind === 'btn' && hh.n === o.sel.n && !!hh.footer === !!o.sel.footer) || (o.sel.kind === 'st' && hh.kind === 'st' && hh.n === o.sel.n) ||
                      (o.sel.kind === 'grp' && hh.kind === 'btn' && !hh.footer && o.sel.sws.includes(hh.n)) || (o.sel.kind === 'zone' && hh.kind === 'zone' && hh.n === o.sel.n);
        if (isSel) ctx.strokeRect(hh.x - 1, hh.y - 1, hh.w + 2, hh.h + 2);
      }
      ctx.setLineDash([]);
    }
    modeBadge(ctx, lcd, fx, W, r0.G.tb, o);
    return hits;
  }
  /* top bar (theme) with the SwPgNum indicator */
  ctx.fillStyle = 'rgba(12,63,102,0.92)'; ctx.fillRect(0, 0, W, tb);
  const name = modelName(), nx = o.modeLabel ? Math.round(W * 47 / 480) : Math.round(tb * 0.25); lcd.drawText(nx, Math.round((tb - fx.F[5].lh) / 2), name, 5, 'rgb(255,255,255)');
  const r = radioOf(scrKey);
  const pg = (r.cfg ? (Math.min(pageIdx, r.cfg.pages.length - 1) + 1) + '/' + r.cfg.pages.length : 'ERR');
  const [pw] = fx.sizeText(pg, 5); lcd.drawText(W - pw - Math.round(tb * 0.3), Math.round((tb - fx.F[5].lh) / 2), pg, 5, 'rgb(255,255,255)');
  modeBadge(ctx, lcd, fx, W, tb, o);
  ctx.save(); ctx.translate(0, tb);
  ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  let hits = [];
  if (r.err){
    RADIO.message(ctx, scrKey, RADIO.T(U.lang(S.cfg), 'W_ENGINE_ERROR') + '\n/SCRIPTS/SWPAGE/' + S.file + ' - ' + r.err.msg);
  } else {
    const cfg = r.cfg, page = Math.max(1, Math.min(pageIdx + 1, cfg.pages.length));
    const nb = cfg.nbtn, sec = S.cfg.pages[page - 1];
    const fOn = !!(o.footer && cfg.ftr);
    const chan = (i, cell) => { const v = S.sim && S.sim.st[i]; return v === undefined ? (cell.vals[0] ? cell.vals[0].v : 0) : v; };
    hits = RADIO.render(ctx, r, {page, mask:maskOf(sec, page - 1, false, nb), ftrOn:fOn, ftrMask:fOn ? maskOf(S.cfg.footer, page - 1, true, nb) : 0,
      lock:o.lock, t:Math.floor((o.t || 0) / 10), chan, tele:TELEUI.marks(), popup:o.popup || null});
    if (o.sel){
      ctx.strokeStyle = '#FFB020'; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
      for (const hh of hits){
        const isSel = (o.sel.kind === 'btn' && hh.kind === 'btn' && hh.n === o.sel.n && !!hh.footer === !!o.sel.footer) || (o.sel.kind === 'st' && hh.kind === 'st' && hh.n === o.sel.n) ||
                      (o.sel.kind === 'grp' && hh.kind === 'btn' && !hh.footer && o.sel.sws.includes(hh.n));
        if (isSel) ctx.strokeRect(hh.x - 1, hh.y - 1, hh.w + 2, hh.h + 2);
      }
      ctx.setLineDash([]);
    }
  }
  ctx.restore();
  return hits.map(hh => Object.assign(hh, {y:hh.y + tb})).concat([{kind:'top', x:0, y:0, w:W, h:tb}]);
}
/* the miniatures are drawn again only when what they show changes: on a slow phone, drawing them all took most of the
   time of each press. The signature holds everything paint() reads for a page; the drawing itself is kept with it */
let thumbMem = new Map(), bgN = 0; const bgIds = new WeakMap();
function thumbBase(){
  const c = S.cfg, sk = scr(), r = radioOf(sk), im = S.bg && S.bg.complete && S.bg.naturalWidth ? S.bg : null; if (im && !bgIds.has(im)) bgIds.set(im, ++bgN);
  return JSON.stringify([sk, L, S.mode, modelName(), c.pages.length, im ? bgIds.get(im) + ':' + im.src.length : 0, r.err || 0, c.general.kv, c.status, c.tele ? [c.tele, TELEUI.marks()] : 0, c.topbar, !!c.footer, S.sim && S.sim.st, S.sim && S.sim.zoneOff, S.sim && S.sim.trims]);
}
const thumbSig = (base, i) => base + '|' + i + '|' + maskOf(S.cfg.pages[i], i, false, 6) + '|' + JSON.stringify(S.cfg.pages[i]);
function drawThumbs(cvs, base){
  base = base || thumbBase(); const mem = new Map(), w = cvs[0] ? (cvs[0].clientWidth || 240) * (window.devicePixelRatio || 1) : 240;
  cvs.forEach((cv, i) => { const sig = thumbSig(base, i), size = Math.round(w); if (cv._sig !== sig || cv._size !== size){ drawThumb(cv, i, w); cv._sig = sig; cv._size = size; } mem.set(sig, cv); });
  thumbMem = mem;
}
let thumbOff = null;
function drawThumb(cv, i, w){
  if (window.__etxTest) window.__etxTest.drawn++;
  const [W, H, tb] = RADIO.screen(scr()); const HH = H + tb;
  const off = thumbOff || (thumbOff = document.createElement('canvas')); off.width = W; off.height = HH;
  paint(off.getContext('2d'), scr(), i, {});
  const tw = Math.min(W, Math.max(240, Math.round(w)));
  cv.width = tw; cv.height = Math.round(tw * H / W);           /* the widget zone only: the system top bar is left out */
  const ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(off, 0, tb, W, H, 0, 0, cv.width, cv.height);
}

/* ---------- stage ---------- */
let hits = [], mainF = null;
function renderStageBar(){
  const bar = $('#stagebar'); bar.replaceChildren();
  if (S.cfg.footer){ bar.append(h('label', {class:'togrow up'}, h('input', {type:'checkbox', class:'tog', 'data-tt':'foot', checked:S.footerShow, on:{change:(e) => testFooter(e.target.checked)}}), h('span', {text:t('footerShort')}))); }
  /* Audio only acts in TEST; in EDITION its place stays empty, so Footer and Armé never move when the mode changes */
  if (U.gval(S.cfg, 'MUTE')) bar.append(h('label', {class:'togrow up' + (S.mode === 'test' ? '' : ' ghostslot'), 'aria-hidden':S.mode === 'test' ? null : 'true', inert:S.mode === 'test' ? null : ''}, h('input', {type:'checkbox', class:'tog', 'data-tt':'audio', checked:!S.muted, title:t('simMute', {sw:U.gval(S.cfg, 'MUTE')}), on:{change:(e) => testAudio(e.target.checked)}}), h('span', {text:t('audio')})));
  if (U.gval(S.cfg, 'LOCK_ARMED')) bar.append(h('label', {class:'togrow up'}, h('input', {type:'checkbox', class:'tog', id:'armTog', 'data-tt':'arm', checked:S.armed, on:{change:(e) => setArmed(e.target.checked)}}), h('span', {text:t('armedShort')})));
  bar.append(BIP.button(S.mode !== 'test'));   /* the loudspeaker: in EDITION its place stays empty, as Audio */
  if (USB.can) bar.append(USB.button(S.mode !== 'test')); if (S.mode === 'test') bar.append(USB.line());
  $('#radio').classList.toggle('test', S.mode === 'test');
  $('#stage').classList.toggle('test', S.mode === 'test');
  $('#caption').replaceChildren(S.mode === 'test' ? qline(t('hScreenTest'), t('captionTest')) : qline(t('hScreenEdit'), t('captionEdit')));
  modeBtn();
}
function selForDraw(){
  const s = S.sel; if (!s || S.mode === 'test') return null;
  if (s.kind === 'btn') return {kind:'btn', n:s.n, footer:S.view === 'footer'};
  if (s.kind === 'grp'){ const sec = curSec(); const g = sec && sec.groups[s.gi]; return g ? {kind:'grp', sws:g.sws} : null; }
  if (s.kind === 'st') return {kind:'st', n:s.n};
  if (s.kind === 'zone') return {kind:'zone', n:s.n};
  return null;
}
function needsAnim(){
  const c = S.cfg; if (!c) return false;
  if (S.sim && S.sim.pop && S.sim.pop.until > Date.now() - 300) return true;
  const all = [...c.pages, c.footer].filter(Boolean);
  if (all.some(sec => Object.values(sec.btn).some(b => b.kind === 'def' && opt(b, 'BLINK') && !/^NO/.test(opt(b, 'BLINK').v || '')))) return true;
  if (c.status && Object.values(c.status.cells).some(cell => cell.vals.some(v => v.blink && v.blink !== 'NO'))) return true;
  /* a key held for a moment, of the Footer or of a page: drawn until its light goes back */
  if (S.sim && Object.values(S.sim.secs).some(f => f.until && Object.values(f.until).some(x => x > Date.now()))) return true;
  return false;
}
let animT = 0;
let lastPh = -1;
function animate(force){
  if (animT) return; if (!force && !needsAnim() && S.mode !== 'edit') return;
  animT = setInterval(() => {
    if (!S.cfg || $('#app').hidden){ clearInterval(animT); animT = 0; return; }
    const anim = needsAnim(), ph = Math.floor(Date.now() / 500) % 2;
    if (!anim && S.mode !== 'edit'){ clearInterval(animT); animT = 0; drawMain(); renderStrip(); return; }
    stripSync();   /* a key held for a moment gives its light back, even while something else moves or the screen is out of sight */
    /* nothing is redrawn while the page scrolls, nor when the screen preview is out of sight */
    /* visibility measured here (an observer can be wrong inside some embeddings); scrolling pauses only touch devices */
    const cvr = $('#scr') && $('#scr').getBoundingClientRect(), seen = !!cvr && cvr.width > 0 && cvr.bottom > 0 && cvr.top < innerHeight;
    if (!seen || (isMobile() && Date.now() - scrollT < 250) || $('#modal').classList.contains('open')) return;
    if (anim || ph !== lastPh){ lastPh = ph; drawMain(!anim); }
  }, 100);
}
function screenCssW(){
  const [W, H, tb] = RADIO.screen(scr()), HH = H + tb;
  return Math.min((window.innerHeight * (window.innerWidth < 1000 ? 0.5 : 0.56)) * W / HH, W * 3);
}
function layoutCols(){
  const app = $('#app'); if (!app) return;
  const vw = window.innerWidth;
  if (vw < 1000){ app.style.removeProperty('--navw'); app.style.removeProperty('--inspw'); return; }
  /* 0.8.0: one column of page thumbnails (a third bigger than the old two columns); the room saved goes to the
     right column, which holds the menus and the settings */
  const navw = vw < 1250 ? 232 : vw < 1500 ? 272 : 312;
  const pad = 2 * 26 + 2 * 19 + 8;                 /* radio bezel + stage padding */
  const stageMin = Math.max(520, Math.min(screenCssW() + pad, vw * 0.42));
  const inspMin = vw < 1250 ? 336 : 380, inspMax = vw >= 1700 ? 560 : vw >= 1400 ? 480 : 420;
  const insp = Math.max(inspMin, Math.min(inspMax, vw - navw - stageMin));
  app.style.setProperty('--navw', navw + 'px'); app.style.setProperty('--inspw', insp + 'px');
}
/* EDIT mode: the blinking "MODE EDITION" only switches between two pictures of the same screen; they are kept
   (frameCache) until something changes, so the blink costs a copy instead of a full drawing (slow phones) */
let sceneN = 0, frameCache = {key:-1, ph:[null, null], w:0, h:0, t:0}, scrollT = 0, mainSeen = true;
function drawMain(blink){
  const cv = $('#scr'); if (!cv || !S.cfg) return;
  if (!blink) sceneN++;
  const [W, H, tb] = RADIO.screen(scr()), HH = H + tb;
  const box = $('#radio').parentElement.getBoundingClientRect();
  const pad = parseFloat(getComputedStyle($('#radio')).paddingLeft) * 2 || 40;
  const maxW = Math.max(220, Math.min(box.width - pad - 4, screenCssW()));
  const k = maxW / W;
  if (cv.width !== W || cv.height !== HH){ cv.width = W; cv.height = HH; }
  cv.style.width = Math.round(W * k) + 'px'; cv.style.height = Math.round(HH * k) + 'px'; cv.style.imageRendering = k >= 1 ? 'pixelated' : 'auto';
  const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const ph = Math.floor(Date.now() / 500) % 2, edit = S.mode === 'edit';
  /* a kept picture is used for 2 s at most, then drawn again: the blink can never stay stuck */
  if (blink && edit && frameCache.key === sceneN && frameCache.ph[ph] && frameCache.w === cv.width && frameCache.h === cv.height && Date.now() - frameCache.t < 2000){ ctx.drawImage(frameCache.ph[ph], 0, 0); return; }
  if (S.sim) S.sim.now = Date.now();
  hits = paint(ctx, scr(), S.page, {footer:S.footerShow, lock:isLocked(), t:performance.now(), sel:selForDraw(), modeLabel:true, ph,
    popup:S.mode === 'test' && S.sim && S.sim.pop && S.sim.pop.until > Date.now() ? S.sim.pop.txt : null});
  cv._k = k;
  /* 6 positions: yellow marker on the physical position when it is not the active button */
  if (isSix() && S.mode === 'test' && S.sim && S.sim.six && !isLocked() && !S.footerShow){
    const hb = hits.find(x => x.kind === 'btn' && !x.footer && x.n === S.sim.six);
    if (hb && !(maskOf(S.cfg.pages[S.page], S.page, false, 6) & (1 << (S.sim.six - 1)))){
      const r = Math.max(3, Math.floor(Math.min(hb.w, hb.h) * 0.09)), x = hb.x + hb.w - r - 4, y = hb.y + r + 4;
      ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fillStyle = '#000'; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#FFC400'; ctx.fill();
    }
  }
  stripSync(); const sw = Math.max(300, Math.round(W * k) + pad) + 'px'; for (const id of ['#strip', '#simbar']){ const el = $(id); if (el) el.style.maxWidth = sw; }
  if (edit && !needsAnim()){
    if (frameCache.key !== sceneN || frameCache.w !== cv.width || frameCache.h !== cv.height || Date.now() - frameCache.t >= 2000) frameCache = {key:sceneN, ph:[null, null], w:cv.width, h:cv.height, t:Date.now()};
    const c2 = frameCache.ph[ph] || document.createElement('canvas'); c2.width = cv.width; c2.height = cv.height; c2.getContext('2d').drawImage(cv, 0, 0); frameCache.ph[ph] = c2;
  }
  animate();
}
function onCanvasClick(e){
  if (Date.now() - cp.swallow < 500) return;
  const cv = $('#scr'), rect = cv.getBoundingClientRect(), k = cv._k || 1;
  const x = (e.clientX - rect.left) / k, y = (e.clientY - rect.top) / k;
  const hit = hits.slice().reverse().find(hh => x >= hh.x && x <= hh.x + hh.w && y >= hh.y && y <= hh.y + hh.h);
  if (!hit) return;
  if (S.mode === 'test'){
    if (hit.kind === 'btn') press(hit.n, !!hit.footer, U.up(U.gval(S.cfg, 'TOUCH') || '') === 'ON' ? 'touch' : undefined);
    if (hit.kind === 'top') turnPage(x > rect.width / k / 2 ? 1 : -1);
    if (hit.kind === 'zone'){
      const z = S.cfg.topbar && S.cfg.topbar.zones[hit.n], ty = z ? U.up(z.f[0]) : 'PAGE';
      if (ty === 'SWITCH') testZone(hit.n);
      else if (ty === 'PAGE'){ if (isLocked()) toast(t('lockedTouch')); else turnPage(1); }
    }
    return;
  }
  if (hit.kind === 'btn'){ S.view = hit.footer ? 'footer' : 'page'; S.sel = {kind:'btn', n:hit.n}; }
  else if (hit.kind === 'ind'){ S.view = 'page'; const sec = curSec(); const gi = sec ? U.groupOf(sec, hit.mem[0]) : -1; S.sel = gi >= 0 ? {kind:'grp', gi} : {kind:'btn', n:hit.mem[0]}; }
  else if (hit.kind === 'st'){ S.view = 'status'; S.sel = {kind:'st', n:hit.n}; }
  else if (hit.kind === 'title'){ S.view = 'page'; S.sel = null; setTimeout(() => { const n = $('#f-name'); if (n) n.focus(); }, 30); }
  else if (hit.kind === 'top'){ S.view = 'general'; S.sel = null; }
  else if (hit.kind === 'zone'){ S.view = 'topbar'; S.sel = S.cfg.topbar && S.cfg.topbar.zones[hit.n] ? {kind:'zone', n:hit.n} : null; }
  refresh('all');
}
function drawCompare(box){
  if (!box || !box.isConnected || !S.cfg) return;
  const keys = ['480x320', '480x272', '320x240', '800x480'];
  if (box.children.length !== keys.length) box.replaceChildren(...keys.map(k => h('figure', {title:t('radioLabel'), on:{click:() => { if (k === scr()) return; const r = U.RADIOS.find(x => x.scr === k); if (!r) return; const sel = $('#toolRadioSel'); if (sel){ sel.value = r.id; sel.dispatchEvent(new Event('change')); } else { radioChosen(r.id); drawCompare(box); } }}}, h('canvas', {'data-s':k}), h('figcaption'))));
  for (const fig of box.children){
    const cv = fig.querySelector('canvas'), k = cv.dataset.s, [W, H, tb] = RADIO.screen(k);
    cv.width = W; cv.height = H + tb;
    paint(cv.getContext('2d'), k, S.page, {footer:S.footerShow, lock:isLocked(), t:0});
    fig.classList.toggle('on', k === scr());
    const r = radioOf(k);
    fig.querySelector('figcaption').textContent = k.replace('x', ' × ') + ' — ' + U.RADIOS.filter(x => x.scr === k).map(x => x.model).join(', ') + (r.err ? ' — ⚠ ' + r.err.msg : '');
  }
}

/* the light and the text of a key, from the same state as the screen */
function keyLook(sec, i, isF){
  const e = U.effBtn(S.cfg, sec, i, isF), toff = e && opt(e.b, 'TEXT_OFF'), label = e ? (toff && toff.v && !actOf(e, i, isF) ? toff.v : (e.b.txt || e.b.ann)) : (isF ? '' : U.emptyText(S.cfg));
  return {e, label, led:isSix() && !isF ? (S.mode === 'test' && S.sim && S.sim.six === i ? '#FFFFFF' : null) : ledOf(sec, i, isF)};
}
const ledCss = (c) => c ? '--led:' + c + ';--glow:' + c + '88' : '', keyText = (label) => { const p = U.picto(label), k = h('span', {class:'kt', svg:p && p.ok ? icon(p.name, p.variant) : null}, p && p.ok ? null : breakable(U.up(label) || '·')); return k; };
/* each time the screen is drawn or a held key is released: the keys show what the screen shows, without being made again
   (a finger may be on one of them) */
function stripSync(){
  const g = $('#strip .grid'), c = S.cfg; if (!g || !c || !g._sec) return; const {sec, isF} = g._sec;
  for (const k of g.querySelectorAll('.key')){ const i = +k.dataset.k, l = keyLook(sec, i, isF), css = ledCss(l.led), led = k.querySelector('.led'); if (led._css !== css){ led._css = css; led.style.cssText = css; } if (k._label !== l.label){ k._label = l.label; k.querySelector('.kt').replaceWith(keyText(l.label)); } }
}
/* ---------- strip of physical keys with stretchable bubbles ---------- */
function actOf(e, n, isF){
  const st = S.sim && S.sim.secs[isF ? 'footer' : 'p' + S.page];
  return U.btnRole(e.sec, n, isF) === 'MOMENTARY' ? !!(st && st.until && st.until[n] > Date.now()) : !!(st && st.act && st.act[n]);
}
function ledOf(sec, n, isF){
  const c = S.cfg, e = U.effBtn(c, sec, n, isF); if (!e) return null;
  const act = actOf(e, n, isF);
  const col = act ? (e.b.on || 'GREEN') : (e.b.off || U.gval(c, 'LED_OFF'));
  const hex = U.colorHex(col, '#105C98');
  return (U.up(col) === 'BLACK' || U.up(col) === 'OFF') ? null : hex;
}
function renderStrip(){
  const box = $('#strip'); const help = $('#striphelp');
  const other = S.mode === 'edit' && ['general', 'status', 'topbar'].includes(S.view);
  const showFor = ['page', 'footer'].includes(S.view) || (S.mode === 'test') || other;
  const c = S.cfg;
  if (!showFor){ box.replaceChildren(); help.textContent = ''; return; }
  const isF = S.mode === 'test' ? S.footerShow : S.view === 'footer';
  const sec = isF ? c.footer : c.pages[S.page];
  if (!sec){ box.replaceChildren(); help.textContent = ''; return; }
  /* a key touched there opens its page with that key chosen */
  const goKey = (i) => { S.view = 'page'; S.sel = {kind:'btn', n:i}; refresh('all'); };
  const n = U.nButtons(c), map = U.buttonsMap(c).filter(x => x !== '-');
  if (!isF && !other) GRP.soon();
  const grid = h('div', {class:'grid', style:'--n:' + n}); grid._sec = {sec, isF};
  const editing = S.mode === 'edit';
  const bubs = bubbles(sec, n, isF);
  /* long-press grouping: active only on the page where it started */
  if (S.gp && (!editing || isF || S.view !== 'page' || S.gp.page !== S.page)){ S.gp = null; queueMicrotask(grpClose); }
  const gpBu = S.gp ? bubs.find(b => b.s <= S.gp.anchor && S.gp.anchor <= b.e) : null;
  for (const bu of bubs){
    const multi = bu.e > bu.s;
    const selB = S.sel && ((S.sel.kind === 'grp' && sec.groups[S.sel.gi] && Math.min(...sec.groups[S.sel.gi].sws) === bu.s) || (S.sel.kind === 'btn' && S.sel.n >= bu.s && S.sel.n <= bu.e));
    const role = U.btnRole(sec, bu.s, isF);
    const el = h('div', {class:'bub' + (multi ? ' grp' : '') + (multi && bu.type === 'EXCLUSIVE' ? ' excl' : '') + (role === 'MOMENTARY' ? ' mom' : '') + (selB ? ' on' : '') + (editing && !isF && !multi && sec.btn[bu.s] && sec.btn[bu.s].kind === 'def' && !sec.btn[bu.s].outs.length && !(sec.btn[bu.s].opts || []).some(o => o.k === 'LOCK' || o.k === 'POPUP') ? ' idle' : '') + ' bs' + bu.s + ' be' + bu.e, style:'grid-column:' + bu.s + ' / span ' + (bu.e - bu.s + 1),
      title:multi ? t('groupCard', {a:bu.s, b:bu.e}) + ' · ' + (bu.type === 'EXCLUSIVE' ? t('grpExcl') : t('grpRadio')) : '',
      on:{click:(e) => { if (!editing || other || e.target.closest('.key,.hd')) return; if (multi){ S.sel = {kind:'grp', gi:bu.gi}; refresh('all'); } }}});
    if (multi && !isF && !other) el.append(h('span', {class:'grole', hidden:true}));
    if (editing && !isF && !other){
      /* a handle at each end of a group, edges of the row included (there it shrinks the group); a lone key gets
         one only where it can grow */
      if (bu.s > 1 || multi) el.append(handle('l', sec, bu));
      if (bu.e < n || multi) el.append(handle('r', sec, bu));
    }
    grid.append(el);
  }
  for (let i = 1; i <= n; i++){
    const {e, label, led} = keyLook(sec, i, isF);
    const gpCls = gpBu ? (i >= gpBu.s && i <= gpBu.e ? ' gpin' : (i === gpBu.s - 1 || i === gpBu.e + 1) ? ' gpcand' : '') + (i === S.gp.anchor ? ' gpanchor' : '') : '';
    const isAnchor = !!(gpBu && i === S.gp.anchor);
    const k = h('button', {class:'key c' + i + (i <= Math.ceil(n / 2) ? ' pl' : ' pr') + (e ? '' : ' unused') + (S.sel && S.sel.kind === 'btn' && S.sel.n === i && editing ? ' on' : '') + gpCls, style:'grid-column:' + i, 'data-k':i,
      'aria-label':isAnchor ? t('gpOk') + ' (SW' + i + ')' : 'SW' + i + ' ' + (label || ''), title:isAnchor ? t('gpOk') : null,
      on:{click:(ev) => { if (lp.swallow === i){ lp.swallow = 0; ev.preventDefault(); return; } if (other){ goKey(i); return; } if (editing && S.gp){ gpTap(i); return; } if (editing){ S.sel = {kind:'btn', n:i}; refresh('all'); } else press(i, isF); },
        pointerdown:(ev) => { if (editing && !S.gp && !other) cpStart(ev, {type:'btn', ref:isF ? {kind:'footer'} : {kind:'page', i:S.page}, n:i}, null, ev.currentTarget); }}},
      h('span', {class:'cap'}, h('span', {class:'led', style:ledCss(led)}),
        /* grouping by long press: the green check sits inside the starting key, never between two keys */
        isAnchor ? h('span', {class:'gpok', svg:SVG.ok, 'aria-hidden':'true'}) : null),
      keyText(label)); k._label = label; k.querySelector('.led')._css = ledCss(led);
    grid.append(k, h('span', {class:'kn c' + i + (!editing && USB.mutes(isF ? 'footer' : 'p' + S.page, i) ? ' nousb' : ''), 'data-kn':(isF ? 'footer' : 'p' + S.page) + ':' + i, style:'grid-column:' + i, text:'SW' + i + (map[i - 1] !== 'SW' + i ? ' → ' + map[i - 1] : '')}));
    if (!isF && !other && bubs.some(b => b.e > b.s && b.s <= i && i <= b.e)) grid.append(h('span', {class:'gval c' + i, 'data-gv':i, style:'grid-column:' + i}));
  }
  /* narrow columns (phone, vertical keys): the handles go under the row of keys */
  const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const narrow = (box.clientWidth || (box.parentElement && box.parentElement.clientWidth) || 800) / n < 4.6 * remPx;
  box.className = 'strip shape-' + keyShape() + (narrow ? ' narrow' : '') + (gpBu ? ' gp' : '') + (keyGap(n) ? ' gap' + keyGap(n) : '');
  box.replaceChildren(grid);
  box.classList.toggle('other', other);
  if (!isF && !other) GRP.paint();
  if (gpBu) help.textContent = t('gpHelp');
  else if (!editing) help.replaceChildren();
  else if (other) help.replaceChildren(qline(t('hKeysOther', {n:S.page + 1}), t('stripHelpOther', {n:S.page + 1})));
  else help.replaceChildren(isF ? qline(t('hKeysF'), t('stripHelpF')) : qline(t('hKeys'), t(matchMedia('(pointer: coarse)').matches ? 'stripHelpTouch' : 'stripHelp')));
}
/* what each group commands, on its bubble, and the value of each button under it. Read in the model a moment after the keys are
   drawn, so that they never wait for it */
let outAdv = false;
const GRP = {tm:0, page:-1, key:'', info:{},
  of(p){ return this.page === p ? this.info : {}; },
  now(n){ try { return MV.group({page:S.page, isF:false, n}, () => this.soon()); } catch (e) { return null; } },
  soon(){ clearTimeout(this.tm); this.tm = setTimeout(() => this.read(), 40); },
  read(){
    if (!S.cfg || $('#app').hidden) return; const p = S.page, sec = S.cfg.pages[p], o = {}; if (!sec) return;
    if (MV.getSet()) for (const g of sec.groups) if (!g.bad && g.sws.length > 1){ let x = null; try { x = MV.group({page:p, isF:false, n:g.sws.find(n => sec.btn[n] && sec.btn[n].kind === 'def' && sec.btn[n].outs.length) || g.sws[0]}, () => this.soon()); } catch (e) { logError(e.stack || String(e)); } if (x) for (const n of g.sws) o[n] = x; }
    this.page = p; this.info = o; this.paint();
  },
  paint(){
    const o = this.of(S.page), ed = S.mode === 'edit' && !S.gp; for (const el of document.querySelectorAll('#strip .grole')){ const n = +(/\bbs(\d)/.exec(el.parentElement.className) || [])[1], x = o[n]; el.hidden = !(x && x.t); el.textContent = x ? x.t : ''; el.title = x ? x.t : ''; }
    for (const el of document.querySelectorAll('#strip .gval,.gvi')){ const n = +(el.dataset.gv || el.dataset.gvi), x = o[n], v = x && x.vals[n]; el.replaceChildren(!v || !v.s ? '' : ed && x.set ? h('button', {type:'button', class:'gvb', 'aria-label':t('grpVal', {b:this.name(n)}) + ' ' + (v.full || v.s), title:t('grpVal', {b:this.name(n)}) + ' · ' + (v.full || v.s), on:{click:() => this.ask(n)}}, v.s) : h('span', {text:v.s, title:v.full || null})); }
    this.fit();
  },
  /* the values of a row: one size for all, the same in EDITION and in TEST, as large as the longest one lets it in its column */
  fit(){
    const grid = $('#strip').firstElementChild; if (!grid || !grid.clientWidth) return; const cx = this.cv = this.cv || document.createElement('canvas').getContext('2d'), font = (c) => c.fontWeight + ' ' + c.fontSize + ' ' + c.fontFamily;
    /* the titles of the groups, in the same way: whole, one size for all */
    const tt = [...grid.querySelectorAll('.grole')].filter(e => !e.hidden && e.textContent); grid.style.removeProperty('--grf');
    if (tt.length){ const c = getComputedStyle(tt[0]), z = parseFloat(c.fontSize); cx.font = font(c); const g = Math.min(1, ...tt.map(e => (e.parentElement.clientWidth * .98 - 3) / (cx.measureText(e.textContent).width + .9 * z))); if (g < 1) grid.style.setProperty('--grf', Math.max(.6, Math.floor(g * 100) / 100)); }
    const l = [...grid.querySelectorAll('.gval')].filter(e => e.textContent); if (!l.length) return;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').map(parseFloat), cv = cx; grid.style.removeProperty('--gvf'); grid.classList.remove('gvtight', 'gv2');
    const cs = getComputedStyle(l[0]), px = parseFloat(cs.fontSize); cv.font = font(cs); let need = 0, f = 1;
    /* a value in two words may go on two lines ("1500" above "µs") rather than become too small to read */
    const rooms = l.map(e => { const c = getComputedStyle(e); return {w:cv.measureText(e.textContent).width, p:Math.max(...e.textContent.split(' ').map(x => cv.measureText(x).width)), r:(cols[+e.dataset.gv - 1] || 0) - parseFloat(c.marginInlineStart) - parseFloat(c.marginInlineEnd)}; }), size = (k) => Math.min(1, ...rooms.map(x => (x.r - 6) / (x[k] + 1)));
    for (const x of rooms) need = Math.max(need, x.w + 1.7 * px + 6 - x.r); const tight = need > 0; if (tight) f = size('w'); const two = f < .8 && size('p') > f; if (two) f = size('p'); grid.classList.toggle('gvtight', tight); grid.classList.toggle('gv2', two);
    if (f < 1) grid.style.setProperty('--gvf', Math.max(.5, Math.floor(f * 100) / 100));
  },
  name(n){ const b = S.cfg.pages[S.page].btn[n]; return b && plainTxt(b.txt) || 'SW' + n; },
  async ask(n){
    const x = this.info[n], p = S.page; if (!x || !x.set) return; const v0 = x.vals[n].v; let v = v0, to = null, nm = null;
    const big = h('output', {class:'gvbig', text:x.say(v)}), warn = h('p', {class:'help', role:'status'}), okB = () => $('#modal footer .pri');
    const sl = h('input', {type:'range', id:'gvRange', min:x.lo, max:x.hi, step:1, value:v, 'aria-label':t('grpVal', {b:this.name(n)}), on:{input:() => show(+sl.value)}}), st = (d) => h('button', {type:'button', class:'btn', 'aria-label':d < 0 ? '−1' : '+1', on:{click:() => show(v + d)}}, d < 0 ? '−' : '+');
    const show = (y) => { v = Math.max(x.lo, Math.min(x.hi, y)); sl.value = v; big.textContent = x.say(v); const z = x.twin(n, v), q = !z && x.choice && x.same(n, v); warn.textContent = z ? t('grpTwin', {b:z.label}) : q ? t('grpSame', {b:this.name(q.sw)}) : ''; const ok = okB(); if (ok) ok.disabled = !!z; if (x.choice){ to = null; pick(v === v0 ? 'b' + n : ''); } };
    const row = h('div', {class:'gvrow'}, st(-1), sl, st(1)), others = h('p', {class:'help', text:x.sws.filter(k => k !== n && x.vals[k]).map(k => this.name(k) + ' ' + (x.vals[k].full || x.vals[k].s)).join(' · ')});
    /* a choice (a tuning profile…): the flight controller only looks at the range where the value falls. So the button is given one of the choices, by its name;
       the one that had it takes the other. The exact value stays under the advanced settings */
    let list = null; const pick = (k) => { for (const b of list.children) b.setAttribute('aria-checked', String(b.dataset.to === k)); }, name = x.choice && h('input', {type:'text', id:'gvName', maxlength:6, autocomplete:'off', spellcheck:'false', value:x.vals[n].nm || '', on:{input:() => { name.value = WIRES.ascii(name.value); nm = name.value; }}});
    if (x.choice){
      const say = h('p', {class:'help', role:'status', id:'gvSay'}), opt = (k, a, b, f) => h('button', {type:'button', class:'gvopt', role:'radio', 'data-to':k, 'aria-checked':String(k === 'b' + n), on:{click:() => { v = v0; sl.value = v; big.textContent = x.say(v); warn.textContent = ''; const ok = okB(); if (ok) ok.disabled = false; to = f; pick(k); nm = null; name.value = f && f.free !== undefined ? '' : x.vals[f ? f.sw : n].nm || ''; say.textContent = f && f.sw ? t('grpSwap', {b:this.name(f.sw), v:x.vals[n].s}) : ''; }}}, h('b', {text:a}), h('small', {text:b}));
      list = h('div', {class:'gvopts', role:'radiogroup', 'aria-label':t('grpPick')}, x.sws.filter(k => x.vals[k]).map(k => ({at:x.vals[k].v, el:opt('b' + k, x.vals[k].s, this.name(k), k === n ? null : {sw:k})})).concat(x.free.map(f => ({at:f.v, el:opt('f' + f.v, f.t, t('grpIdle'), {free:f.v})}))).sort((a, b) => a.at - b.at).map(o => o.el));
      list = Object.assign(list, {say});
    }
    const adv = h('details', {class:'wrdet', id:'gvAdv'}, h('summary', {text:t('advTitleShort')}), h('p', {class:'help', text:t('grpRng')}), big, row, others, warn);
    const ok = await dialog(t('grpVal', {b:this.name(n)}) + (x.t ? ' · ' + x.t : ''), h('div', {class:'gvask'}, x.choice ? [h('p', {class:'gvl', text:t('grpPick')}), list, list.say, h('label', {class:'gvnm'}, h('span', {text:t('grpNm')}), name), adv] : [big, row, others, warn]), [{l:t('cancel'), v:false}, {l:t('ok'), v:true, pri:true}], {nolog:true, noinput:!!x.choice});
    if (!ok || p !== S.page) return;
    if (!x.choice){ if (v !== v0 && x.set(n, v)){ toast(this.name(n) + ' : ' + (x.t ? x.t + ' ' : '') + x.say(v)); refresh('all'); } return; }
    if (nm === (x.vals[to && to.sw ? to.sw : n].nm || '') && !(to && to.free !== undefined)) nm = null; if (!to && v === v0 && nm === null) return;
    if (x.give(n, to || {v}, nm)){ this.read(); const y = this.info[n], q = y && y.vals[n]; toast(this.name(n) + ' : ' + (x.t ? x.t + ' ' : '') + (q ? q.full || q.s : '') + (to && to.sw && q ? ' · ' + this.name(to.sw) + ' : ' + y.vals[to.sw].s : '')); refresh('all'); }
  }};
/* long press on a key (EDIT mode, pages): then touch the neighbouring keys to add them to its group or take them out */
const lp = {timer:0, swallow:0};
function gpStart(n){ grpOpen(); S.gp = {anchor:n, page:S.page, snap:snapshot(), undoLen:S.undo.length, dirty:S.dirty, key:'gp' + Date.now()}; S.sel = {kind:'btn', n}; try { if (navigator.vibrate) navigator.vibrate(25); } catch (e) {} refresh('all'); }
function gpEnd(){ if (!S.gp) return; S.gp = null; grpClose(); refresh('all'); }
/* Esc: the grouping not yet confirmed is undone as a whole; Enter (or the green check) confirms it */
function gpCancel(){
  const g = S.gp; if (!g) return; S.gp = null; GX.on = null;
  if (S.undo.length > g.undoLen || JSON.stringify(S.cfg) !== g.snap){
    S.cfg = JSON.parse(g.snap); S.undo.length = Math.min(S.undo.length, g.undoLen); S.lastKey = ''; S.dirty = g.dirty;
    fixView(); simEnsure(); saveDraftSoon(); toast(t('gpCancelled'));
  }
  refresh('all');
}
function gpConfirm(){
  const g = S.gp; if (!g) return; const sec = curSec(), n = U.nButtons(S.cfg);
  const bu = bubbles(sec, n, false).find(b => b.s <= g.anchor && g.anchor <= b.e);
  gpEnd(); if (bu) selectRange(bu.s, bu.e);
}
function gpTap(k){
  const sec = curSec(), n = U.nButtons(S.cfg), a = S.gp.anchor;
  const bu = bubbles(sec, n, false).find(b => b.s <= a && a <= b.e); if (!bu){ gpEnd(); return; }
  let s = bu.s, e = bu.e;
  if (k === a){ gpEnd(); selectRange(bu.s, bu.e); return; }
  if (k === e + 1) e = k; else if (k === s - 1) s = k;
  else if (k === e && e > s) e = k - 1; else if (k === s && e > s) s = k + 1;
  else { toast(k > s && k < e ? t('gpMiddle') : t('gpFar')); return; }
  change(() => regroup(curSec(), bu.s, bu.e, s, e), {key:S.gp.key, merge:true});
  S.sel = {kind:'btn', n:a}; refresh('all');
}
function handle(side, sec, bu){
  const el = h('span', {class:'hd ' + side, role:'slider', tabindex:'0', 'aria-label':(side === 'l' ? '← ' : '→ ') + 'SW' + bu.s + '–SW' + bu.e,
    on:{keydown:(e) => {
      const d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (!d) return; e.preventDefault();
      const n = U.nButtons(S.cfg); let s = bu.s, en = bu.e;
      if (side === 'l') s = Math.max(1, Math.min(en, s + d)); else en = Math.min(n, Math.max(s, en + d));
      if (s === bu.s && en === bu.e) return;
      grpOpen(); change(() => regroup(curSec(), bu.s, bu.e, s, en)); grpClose(); selectRange(s, en);
      setTimeout(() => { const hs = $('#strip').querySelectorAll('.hd.' + side); for (const x of hs) if (x.getAttribute('aria-label').includes('SW' + s + '–SW' + en)) x.focus(); }, 0);
    }, pointerdown:(e) => startDrag(e, side, bu)}});
  return el;
}
function selectRange(s, e){ const sec = curSec(); if (e > s){ const gi = sec.groups.findIndex(g => Math.min(...g.sws) === s); S.sel = gi >= 0 ? {kind:'grp', gi} : null; } else S.sel = {kind:'btn', n:s}; refresh('all'); }
function startDrag(e, side, bu){
  e.preventDefault(); e.stopPropagation();
  const grid = $('#strip .grid'); const rect = grid.getBoundingClientRect(); const n = U.nButtons(S.cfg);
  const target = e.currentTarget; try { target.setPointerCapture(e.pointerId); } catch (x) {}
  let cur = {s:bu.s, e:bu.e};
  const key = 'drag' + Date.now(); grpOpen();
  const move = (ev) => {
    const r = ($('#strip .grid') || grid).getBoundingClientRect(); if (!r.width) return;
    const idx = Math.max(1, Math.min(n, Math.floor((ev.clientX - r.left) / (r.width / n)) + 1));
    let s = cur.s, en = cur.e;
    if (side === 'l') s = Math.min(en, idx); else en = Math.max(s, idx);
    if (s === cur.s && en === cur.e) return;
    const from = cur; cur = {s, e:en};
    change(() => regroup(curSec(), from.s, from.e, s, en), {key, keepInsp:true});
  };
  const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); grpClose(); selectRange(cur.s, cur.e); };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
}

/* ---------- copy a button or a status cell: long press (ring), drag (red frames and arrow), release, check, confirm ----------
   Sources and targets: the keys under the screen (a page or the Footer menu), the buttons and the status cells drawn on the
   screen. Held over a page thumbnail or the Footer menu chip, the view changes, so a button goes to another page. */
const cp = {timer:0, src:null, armed:false, active:false, tgt:null, hov:null, hovT:0, x:0, y:0, ring:null, key:null, swallow:0, off:null};
const refSame = (a, b) => a.kind === b.kind && (a.kind === 'footer' || a.i === b.i);
const secIn = (cc, ref) => ref.kind === 'footer' ? cc.footer : cc.pages[ref.i];
const stripRef = () => (S.mode === 'test' ? S.footerShow : S.view === 'footer') ? {kind:'footer'} : {kind:'page', i:S.page};
function cpLabel(x){
  if (x.type === 'cell') return t('cpCell', {n:x.n});
  if (x.ref.kind === 'footer') return t('cpFtrBtn', {n:x.n});
  const nm = kvGet(S.cfg.pages[x.ref.i], 'NAME') || '—';
  return t('cpPageBtn', {n:x.n, p:x.ref.i + 1, name:nm});
}
/* what is under the finger / the mouse */
function cpHitAt(x, y){
  const el = document.elementFromPoint(x, y); if (!el) return null;
  const key = el.closest('#strip .key');
  if (key){ const m = /\bc(\d)\b/.exec(key.className); if (m) return {type:'btn', ref:stripRef(), n:+m[1], rect:key.getBoundingClientRect()}; }
  const pg = el.closest('#navlist .navitem.page'); if (pg) return {type:'page', i:[...document.querySelectorAll('#navlist .navitem.page')].indexOf(pg), rect:pg.getBoundingClientRect()};
  const chip = el.closest('.mchip[data-view=footer]'); if (chip) return {type:'footer', rect:chip.getBoundingClientRect()};
  if (el.id === 'scr'){
    const cv = el, r = cv.getBoundingClientRect(), k = cv._k || 1, cx = (x - r.left) / k, cy = (y - r.top) / k;
    const hh = hits.slice().reverse().find(q => (q.kind === 'btn' || q.kind === 'st') && cx >= q.x && cx <= q.x + q.w && cy >= q.y && cy <= q.y + q.h);
    if (hh){ const rect = {left:r.left + hh.x * k, top:r.top + hh.y * k, width:hh.w * k, height:hh.h * k}; rect.right = rect.left + rect.width; rect.bottom = rect.top + rect.height;
      if (hh.kind === 'st') return {type:'cell', n:hh.n, rect};
      return {type:'btn', ref:hh.footer ? {kind:'footer'} : {kind:'page', i:S.page}, n:hh.n, rect}; }
  }
  return null;
}
/* where the source is on the screen now (it may be on another page than the one shown) */
function cpSrcRect(){
  const s = cp.src;
  if (s.type === 'btn'){
    if (refSame(s.ref, stripRef()) && ['page', 'footer'].includes(S.view)){ const k = document.querySelector('#strip .key.c' + s.n); if (k) return k.getBoundingClientRect(); }
    if (s.ref.kind === 'page'){ const t2 = document.querySelectorAll('#navlist .navitem.page')[s.ref.i]; if (t2) return t2.getBoundingClientRect(); }
    else { const ch = document.querySelector('.mchip[data-view=footer]'); if (ch) return ch.getBoundingClientRect(); }
  }
  return cp.srcRect;
}
function cpRing(rect){
  const d = h('div', {class:'cpring', style:'left:' + (rect.left - 5) + 'px;top:' + (rect.top - 5) + 'px;width:' + (rect.width + 10) + 'px;height:' + (rect.height + 10) + 'px'});
  document.body.append(d); return d;
}
function cpStart(ev, src, rect, keyEl){
  if (S.mode !== 'edit' || S.gp || (ev.button !== undefined && ev.button > 0)) return;
  cpReset();
  const x0 = ev.clientX, y0 = ev.clientY;
  cp.src = src; cp.srcRect = rect || (keyEl && keyEl.getBoundingClientRect()); cp.x = x0; cp.y = y0; cp.key = keyEl || null;
  if (keyEl) keyEl.classList.add('lping'); else if (cp.srcRect) cp.ring = cpRing(cp.srcRect);
  cp.timer = setTimeout(() => {
    cp.armed = true; if (cp.key) cp.key.classList.remove('lping'); if (cp.ring) cp.ring.classList.add('done');
    try { if (navigator.vibrate) navigator.vibrate(25); } catch (e) {}
    if (keyEl){ lp.swallow = src.n; setTimeout(() => { if (lp.swallow === src.n) lp.swallow = 0; }, 1500); }
    toast(src.type === 'cell' ? t('cpHintCell') : (src.ref.kind === 'page' && keyEl ? t('cpHintGrp') : t('cpHintBtn')));
  }, 650);
  const mv = (e) => {
    const d = Math.hypot(e.clientX - x0, e.clientY - y0);
    if (!cp.armed){ if (d > 10) off(true); return; }
    if (!cp.active && d > 10){ cp.active = true; document.body.classList.add('cpdrag'); }
    if (cp.active){ e.preventDefault(); cpMove(e.clientX, e.clientY); edgeScroll(e.clientX, e.clientY); }
  };
  const up = () => {
    const armed = cp.armed, active = cp.active; off(false);
    if (active){ cp.swallow = Date.now(); const s = cp.src, tg = cp.tgt; cpReset(); if (tg) cpConfirm(s, tg); else toast(t('cpNone')); return; }
    if (armed){ cp.swallow = Date.now(); const s = cp.src; cpReset(); if (s.type === 'btn' && s.ref.kind === 'page' && keyEl) gpStart(s.n); return; }
    cpReset();
  };
  const key = (e) => { if (e.key === 'Escape' && (cp.armed || cp.active)){ e.preventDefault(); e.stopPropagation(); off(false); cpReset(); toast(t('cpCancelled')); } };
  const off = (reset) => { edgeStop(); clearTimeout(cp.timer); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); window.removeEventListener('keydown', key, true); if (reset) cpReset(); };
  const cancel = () => { off(true); };
  window.addEventListener('pointermove', mv, {passive:false}); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel); window.addEventListener('keydown', key, true);
  cp.off = off;
}
function cpMove(x, y){
  cp.x = x; cp.y = y;
  const hit = cpHitAt(x, y);
  /* held over a page thumbnail or the Footer chip: that view opens (the button can go to another page) */
  const hk = hit && (hit.type === 'page' ? 'p' + hit.i : hit.type === 'footer' ? 'f' : '');
  if (hk && cp.src.type === 'btn'){
    const here = hit.type === 'page' ? (S.view === 'page' && S.page === hit.i) : S.view === 'footer';
    if (!here && cp.hov !== hk){ cp.hov = hk; clearTimeout(cp.hovT); cp.hovT = setTimeout(() => {
      if (hit.type === 'page'){ S.view = 'page'; S.page = hit.i; } else { if (!S.cfg.footer) return; S.view = 'footer'; }
      S.sel = null; refresh('all'); cpDraw(); }, 600); }
  } else { cp.hov = null; clearTimeout(cp.hovT); }
  const ok = hit && hit.type === cp.src.type && !(hit.type === 'btn' ? (refSame(hit.ref, cp.src.ref) && hit.n === cp.src.n) : hit.n === cp.src.n);
  cp.tgt = ok ? hit : null;
  cpDraw();
}
function cpDraw(){
  const o = pdOverlay(); o.replaceChildren();
  const sr = cpSrcRect(); if (!sr) return;
  const frame = (r, cls) => h('div', {class:'cpframe ' + cls, style:'left:' + (r.left - 6) + 'px;top:' + (r.top - 6) + 'px;width:' + (r.width + 12) + 'px;height:' + (r.height + 12) + 'px'});
  o.append(frame(sr, 'src'));
  let x2 = cp.x, y2 = cp.y;
  if (cp.tgt){ const r = cp.tgt.rect; o.append(frame(r, 'tgt')); x2 = r.left + r.width / 2; y2 = r.top + r.height / 2; }
  const x1 = sr.left + sr.width / 2, y1 = sr.top + sr.height / 2;
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, k = Math.min(70, d * .3);
  const cx = (x1 + x2) / 2 - dy / d * k, cy = (y1 + y2) / 2 + dx / d * k, mx = (x1 + 2 * cx + x2) / 4, my = (y1 + 2 * cy + y2) / 4;
  const path = 'M' + x1 + ',' + y1 + ' Q' + cx + ',' + cy + ' ' + x2 + ',' + y2;
  const mk = '<marker id="cpar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#E11D48"/></marker>';
  if (d > 14) o.insertAdjacentHTML('beforeend', '<svg class="pdsvg" width="100%" height="100%"><defs>' + mk + '</defs><path d="' + path + '" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/><path d="' + path + '" fill="none" stroke="#E11D48" stroke-width="5" stroke-linecap="round" marker-end="url(#cpar)"/></svg>');
  o.append(h('span', {class:'pdbadge plus', style:'left:' + (d > 14 ? mx : x1) + 'px;top:' + (d > 14 ? my : y1) + 'px', svg:SVG.copy}));
  if (cp.tgt) o.append(h('span', {class:'cplabel', style:'left:' + x2 + 'px;top:' + (cp.tgt.rect.bottom + 10) + 'px', text:cpLabel(cp.tgt)}));
}
function cpReset(){
  clearTimeout(cp.timer); clearTimeout(cp.hovT);
  if (cp.key) cp.key.classList.remove('lping'); if (cp.ring) cp.ring.remove();
  Object.assign(cp, {timer:0, src:null, armed:false, active:false, tgt:null, hov:null, hovT:0, ring:null, key:null, off:null});
  document.body.classList.remove('cpdrag'); const o = $('#pdov'); if (o) o.replaceChildren();
}
/* errors that the change brings (those already in the file do not block the copy) */
function cpNewErrors(cc){
  const env = {gvMax:radioDef().gv, touch:radioDef().touch, units:RADIO.topbarUnits(+scr().split('x')[0])};
  const key = (e) => (e.code || '') + '|' + e.msg;
  const base = new Set(U.validate(S.cfg, env).filter(e => e.sev === 'error').map(key));
  const out = U.validate(cc, env).filter(e => e.sev === 'error' && !base.has(key(e))).map(e => e.msg);
  const r0 = RADIO.load(U.serialize(S.cfg), radioDef(), scr()), r1 = RADIO.load(U.serialize(cc), radioDef(), scr());
  /* the radio's own check: shown only when the editor found nothing (it says the same thing otherwise) */
  if (!out.length && r1.err && !(r0.err && r0.err.msg === r1.err.msg)) out.push(r1.err.msg);
  return [...new Set(out)];
}
async function cpConfirm(src, tgt){
  if (src.type === 'cell') return cpConfirmCell(src, tgt);
  const c = S.cfg, sb = secIn(c, src.ref) && secIn(c, src.ref).btn[src.n];
  if (!sb || sb.kind !== 'def'){ toast(t('cpSrcEmpty')); return; }
  const tsec = secIn(c, tgt.ref); if (!tsec) return;
  const old = tsec.btn[tgt.n];
  /* the outputs start empty: the user types the new ones, or leaves none */
  const F = {ann:sb.ann || '', txt:sb.txt || '', outs:[], on:sb.on || '', off:sb.off || ''};
  const srcOuts = (sb.outs || []).join(' ');
  /* the target takes the type of the source: temporary (MOMENTARY) or not, in the Footer menu;
     a page has no temporary button: a temporary source becomes a normal button there */
  const srcMom = src.ref.kind === 'footer' && U.btnRole(secIn(c, src.ref), src.n, true) === 'MOMENTARY';
  const tgtMom = tgt.ref.kind === 'footer' && U.btnRole(tsec, tgt.n, true) === 'MOMENTARY';
  const typeNote = tgt.ref.kind === 'footer' ? (srcMom && !tgtMom ? t('cpBecomeMom') : !srcMom && tgtMom ? t('cpBecomeSingle') : '') : srcMom ? t('cpMomPage') : '';
  const setType = (cc) => {
    if (tgt.ref.kind !== 'footer' || srcMom === tgtMom) return;
    const fs = cc.footer; fs.groups = fs.groups.filter(g => !g.sws.includes(tgt.n));
    if (srcMom) fs.groups.push({sws:[tgt.n], type:'MOMENTARY', pre:[], cm:''});
    fs.groups.sort((a, b) => a.sws[0] - b.sws[0]);
  };
  /* built with these options; lockMove: the padlock leaves the source for the target (there is only one) */
  const build = (opts, lockMove) => {
    const cc = JSON.parse(JSON.stringify(c));
    const nb = Object.assign({}, old ? {ord:old.ord, pre:old.pre || [], cm:old.kind === 'def' ? (old.cm || '') : ''} : {pre:[], cm:''},
      {kind:'def', ann:F.ann.trim(), txt:F.txt.trim(), outs:F.outs.slice(), on:F.on.trim().toUpperCase(), off:F.off.trim().toUpperCase(),
        opts:JSON.parse(JSON.stringify(opts)), nf:sb.nf});
    secIn(cc, tgt.ref).btn[tgt.n] = nb; setType(cc);
    if (lockMove){ const s2 = secIn(cc, src.ref).btn[src.n]; if (s2 && s2 !== nb) s2.opts = (s2.opts || []).filter(o => o.k !== 'LOCK'); }
    return cc;
  };
  /* the copy fits the place it goes to: an option the target cannot take (DEFAULT or BLINK on a temporary button,
     TEXT_OFF or LOCK in a group...) is left out, and the padlock moves from the source to the target */
  const fit = () => {
    let opts = JSON.parse(JSON.stringify(sb.opts || [])), lockMove = opts.some(o => o.k === 'LOCK') && !(src.ref.kind === tgt.ref.kind && src.ref.i === tgt.ref.i && src.n === tgt.n);
    let cc = build(opts, lockMove), errs = cpNewErrors(cc), dropped = [];
    for (let again = true; again && errs.length;){
      again = false;
      for (const o of opts){
        const o2 = opts.filter(x => x !== o), m2 = lockMove && o.k !== 'LOCK', c2 = build(o2, m2), e2 = cpNewErrors(c2);
        if (e2.length < errs.length){ opts = o2; lockMove = m2; cc = c2; errs = e2; dropped.push(o.k); again = true; break; }
      }
    }
    return {cc, errs, dropped, lockMove};
  };
  let errs = [], cand = null, onEnter = null;
  const r = await dialog(t('cpTitleBtn'), (close) => {
    /* Enter validates from anywhere in the window (after a click in the palette or the pictograms too) */
    onEnter = (e) => { if (e.key !== 'Enter' || e.defaultPrevented) return; const tg = e.target; if (tg && tg.tagName === 'INPUT') return; if (tg && tg.closest && tg.closest('#modal footer')) return; e.preventDefault(); if (!errs.length) close('go'); };
    document.addEventListener('keydown', onEnter);
    const errBox = h('div', {class:'cperr'}), fitBox = h('ul', {class:'cpfit'});
    const fld = (k, label, ph) => { const inp = h('input', {id:'cp_' + k, value:F[k], placeholder:ph || '', spellcheck:'false', on:{input:(e) => { F[k] = e.target.value; check(); }, keydown:(e) => { if (e.key === 'Enter'){ e.preventDefault(); if (!errs.length) close('go'); } }}});
      return h('label', {class:'f cpf'}, h('span', {text:label}), inp); };
    const check = () => {
      const f = fit(); cand = f.cc; errs = f.errs;
      fitBox.replaceChildren(...(typeNote ? [h('li', {text:typeNote})] : []), ...(f.lockMove ? [h('li', {text:t('cpLockMoved', {b:cpLabel(src)})})] : []), ...f.dropped.map(k => h('li', {text:t('cpOptDrop', {o:k})})));
      fitBox.hidden = !fitBox.childElementCount;
      errBox.replaceChildren(...(errs.length ? [h('b', {text:t('cpErr')}), h('ul', null, errs.map(m => h('li', {text:m})))] : [h('span', {class:'ok', text:t('cpOk')})]));
      const go = document.querySelector('#modal footer .btn.pri'); if (go) go.disabled = !!errs.length;
    };
    setTimeout(check, 0);
    /* the text: words, or a pictogram chosen in its picker (nobody types the £P£ code) */
    const txtBox = h('div', {class:'f cpf cptxt'}), pick = h('div', {class:'cppick', hidden:true});
    let variant = 'ON';
    const drawPick = () => {
      const p0 = U.picto(F.txt); if (p0) variant = p0.variant;
      const vs = seg([{v:'ON', l:t('filled')}, {v:'OFF', l:t('outline')}], variant, (v) => { variant = v; drawPick(); });
      pick.replaceChildren(h('div', {class:'row'}, h('b', {text:t('pictoTitle')}), vs),
        h('div', {class:'pickgrid'}, U.PICTOS.map(n => h('button', {type:'button', class:p0 && p0.name === n ? 'on' : '', svg:icon(n, variant), 'aria-label':n,
          on:{click:() => { F.txt = '£P£' + n + (variant === 'OFF' ? '_OFF' : '') + '£P£'; pick.hidden = true; drawTxt(); check(); }}}, n))));
    };
    const drawTxt = () => {
      const p0 = U.picto(F.txt);
      const pb = h('button', {type:'button', class:'btn small', svg:ICONS.svg('STAR', 'OFF'), on:{click:() => { pick.hidden = !pick.hidden; if (!pick.hidden) drawPick(); }}}, t('picto'));
      txtBox.replaceChildren(h('span', {text:t('text')}), p0
        ? h('div', {class:'row'}, h('span', {class:'chip', svg:icon(p0.name, p0.variant)}, ' ' + p0.name + (p0.variant === 'OFF' ? ' (' + t('outline') + ')' : '')),
            h('button', {type:'button', class:'btn small', text:t('removePicto'), on:{click:() => { F.txt = ''; drawTxt(); check(); }}}), pb)
        : h('div', {class:'row'}, h('input', {id:'cpTxt', value:F.txt, maxlength:8, spellcheck:'false', autocapitalize:'characters',
            on:{input:(e) => { const v = e.target.value.toUpperCase(); if (v !== e.target.value) e.target.value = v; F.txt = v; check(); }, keydown:(e) => { if (e.key === 'Enter'){ e.preventDefault(); if (!errs.length) close('go'); } }}}), pb));
    };
    drawTxt();
    /* what the button drives: rows with their own fields and add buttons, as in the editor (nothing typed as code) */
    const tRole = tgt.ref.kind === 'footer' ? (srcMom ? 'MOMENTARY' : 'SINGLE') : U.btnRole(tsec, tgt.n, false), two = tRole !== 'RADIO';
    const outBox = h('div', {class:'f cpf cpouts'});
    const nextL = () => { let n = freeL(); const inF = new Set(F.outs.map(o => (/^L(\d+)$/.exec(o) || [])[1]).filter(Boolean).map(Number)); while (inF.has(n) && n < 64) n++; return 'L' + String(n).padStart(2, '0'); };
    const nextGV = () => { let n = freeGV(); const inF = new Set(F.outs.map(o => (/^GV(\d+)=/.exec(o) || [])[1]).filter(Boolean).map(Number)); while (inF.has(n) && n < 15) n++; return 'GV' + n + '=100' + (two ? '/0' : ''); };
    const fitGV = (o) => { const m = /^GV(\d+)=(-?\d+)(?:\/(-?\d+))?$/.exec(o); return m ? 'GV' + m[1] + '=' + m[2] + (two ? '/' + (m[3] !== undefined ? m[3] : '0') : '') : o; };
    const drawOuts = () => {
      const num = (v, min, max, aria, set) => h('input', {class:'in tiny', type:'number', min, max, value:v, 'aria-label':aria, on:{change:(e) => { set(Math.round(Math.min(max, Math.max(min, +e.target.value || 0)))); drawOuts(); check(); }}});
      const rows = F.outs.map((o, i) => {
        let m, what, ctl;
        const set = (v) => { F.outs[i] = v; };
        if ((m = /^L(\d+)$/.exec(o))){ what = t('lsw'); ctl = h('div', {class:'row'}, h('b', {text:'L'}), num(+m[1], 1, 64, t('lsw'), (v) => set('L' + String(Math.max(1, v)).padStart(2, '0')))); }
        else if ((m = /^GV(\d+)=(-?\d+)(?:\/(-?\d+))?$/.exec(o))){
          what = t('gv'); const g = +m[1], a = +m[2], z = m[3] !== undefined ? +m[3] : 0;
          const mk = (g2, a2, z2) => 'GV' + Math.max(1, g2) + '=' + a2 + (two ? '/' + z2 : '');
          ctl = h('div', {class:'row'}, h('b', {text:'GV'}), num(g, 1, 15, 'GV', (v) => set(mk(v, a, z))), h('b', {text:'='}), num(a, -1024, 1024, t('whenOn'), (v) => set(mk(g, v, z))),
            two ? [h('span', {text:'/'}), num(z, -1024, 1024, t('whenOff'), (v) => set(mk(g, a, v)))] : null);
        }
        else if (o === 'PAGE_PREV' || o === 'PAGE_NEXT'){ what = '⇆'; ctl = h('span', {text:o === 'PAGE_PREV' ? t('pagePrev') : t('pageNext')}); }
        else { what = '?'; ctl = h('span', {class:'mono', text:o}); }
        return h('div', {class:'outrow'}, h('span', {class:'what', text:what}), ctl, h('button', {type:'button', class:'btn small ghost', svg:SVG.x, 'aria-label':t('remove'), on:{click:() => { F.outs.splice(i, 1); drawOuts(); check(); }}}));
      });
      const add = (id, label, v) => h('button', {type:'button', id, class:'btn small', svg:SVG.plus, on:{click:() => { F.outs.push(v()); drawOuts(); check(); }}}, label);
      const take = (sb.outs || []).filter(o => tRole === 'MOMENTARY' || (o !== 'PAGE_PREV' && o !== 'PAGE_NEXT')).map(fitGV);
      outBox.replaceChildren(h('span', {text:t('outs')}),
        ...(rows.length ? rows : [h('div', {class:'help', text:t('noOut')})]),
        h('div', {class:'row'}, add('cpAddL', t('addL'), nextL), add('cpAddGV', t('addGV'), nextGV),
          tRole === 'MOMENTARY' && !F.outs.includes('PAGE_PREV') ? add('cpAddPrev', t('addPrev'), () => 'PAGE_PREV') : null,
          tRole === 'MOMENTARY' && !F.outs.includes('PAGE_NEXT') ? add('cpAddNext', t('addNext'), () => 'PAGE_NEXT') : null,
          take.length ? h('button', {type:'button', id:'cpTake', class:'btn small ghost', on:{click:() => { F.outs = take.slice(); drawOuts(); check(); }}}, t('cpTake')) : null),
        h('p', {class:'hint', text:srcOuts ? t('cpSrcOuts', {v:srcOuts}) : t('cpSrcNoOuts')}));
    };
    drawOuts();
    /* the colours: chosen in the palette, as in the editor */
    const colBox = (k, label, none) => { const box = h('div', {class:'f cpf cpcol'}); const draw = () => box.replaceChildren(h('span', {text:label}), colorPick(F[k], none, (v) => { F[k] = v; draw(); check(); }, label)); draw(); return box; };
    return [h('p', {class:'cpfromto'}, h('b', {text:cpLabel(src)}), h('span', {class:'cparrow', text:' → '}), h('b', {text:cpLabel(tgt)})),
      h('p', {class:'hint', text:old && old.kind === 'def' ? t('cpReplace', {what:U.picto(old.txt) ? U.picto(old.txt).name : old.txt || old.ann || ''}) : t('cpEmptyT')}),
      h('div', {class:'cpgrid'}, txtBox, fld('ann', t('ann'))), pick, outBox,
      colBox('on', t('colorOn'), false), colBox('off', t('colorOff'), true),
      fitBox, errBox, h('p', {class:'hint', text:t('cpKeys')})];
  }, [{l:t('cancel'), v:null}, {l:t('cpGo'), v:'go', pri:true}], {nolog:true});
  document.removeEventListener('keydown', onEnter);
  if (r !== 'go') return;
  const fz = fit(); cand = fz.cc; if (fz.errs.length){ toast(t('cpErr')); return; }
  change(cc => { secIn(cc, tgt.ref).btn[tgt.n] = secIn(cand, tgt.ref).btn[tgt.n]; setType(cc); if (fz.lockMove){ const s2 = secIn(cc, src.ref).btn[src.n]; if (s2) s2.opts = (s2.opts || []).filter(o => o.k !== 'LOCK'); } }, {resetSim:true});
  if (tgt.ref.kind === 'footer') S.view = 'footer'; else { S.view = 'page'; S.page = tgt.ref.i; }
  S.sel = {kind:'btn', n:tgt.n}; refresh('all'); toast(t('cpDone', {b:cpLabel(tgt)}));
}
const unstamp = (o) => { if (Array.isArray(o)) return o.map(unstamp); if (o && typeof o === 'object'){ const r = {}; for (const [k, v] of Object.entries(o)) if (!['raw', 'sig0', 'sk', 'line', 'rawLine', 'ord', 'cm0'].includes(k)) r[k] = unstamp(v); return r; } return o; };
async function cpConfirmCell(src, tgt){
  const c = S.cfg, cells = c.status && c.status.cells, sc = cells && cells[src.n];
  if (!sc || sc.ch === undefined){ toast(t('cpSrcEmptyCell')); return; }
  const old = cells[tgt.n]; let ch = String(sc.ch);
  const build = () => { const cc = JSON.parse(JSON.stringify(c)); const nc = unstamp(sc); nc.ch = +ch || sc.ch; nc.pre = old ? (old.pre || []) : []; nc.cm = old ? (old.cm || '') : ''; cc.status.cells[tgt.n] = nc; return cc; };
  let errs = [], cand = null;
  const r = await dialog(t('cpTitleCell'), (close) => {
    const errBox = h('div', {class:'cperr'});
    const check = () => { cand = build(); errs = (+ch >= 1 && +ch <= 32) ? cpNewErrors(cand) : [t('cpChBad')];
      errBox.replaceChildren(...(errs.length ? [h('b', {text:t('cpErr')}), h('ul', null, errs.map(m => h('li', {text:m})))] : [h('span', {class:'ok', text:t('cpOk')})]));
      const go = document.querySelector('#modal footer .btn.pri'); if (go) go.disabled = !!errs.length; };
    setTimeout(check, 0);
    const inp = h('input', {value:ch, inputmode:'numeric', on:{input:(e) => { ch = e.target.value.replace(/\D/g, ''); check(); }, keydown:(e) => { if (e.key === 'Enter'){ e.preventDefault(); if (!errs.length) close('go'); } }}});
    return [h('p', {class:'cpfromto'}, h('b', {text:cpLabel(src)}), h('span', {class:'cparrow', text:' → '}), h('b', {text:cpLabel(tgt)})),
      h('p', {class:'hint', text:old && old.ch !== undefined ? t('cpReplaceCell', {ch:old.ch}) : t('cpEmptyCell')}),
      h('label', {class:'f cpf'}, h('span', {text:t('channel') + ' (CH)'}), inp), errBox, h('p', {class:'hint', text:t('cpKeys')})];
  }, [{l:t('cancel'), v:null}, {l:t('cpGo'), v:'go', pri:true}], {nolog:true});
  if (r !== 'go') return;
  cand = build(); if (!(+ch >= 1 && +ch <= 32) || cpNewErrors(cand).length){ toast(t('cpErr')); return; }
  change(cc => { cc.status.cells[tgt.n] = cand.status.cells[tgt.n]; if (cc.tele) U.teleSync(cc, tgt.n, {ch:cc.status.cells[tgt.n].ch, vals:[]}); }, {resetSim:true});
  S.view = 'status'; S.sel = {kind:'st', n:tgt.n}; refresh('all'); toast(t('cellDone', {n:tgt.n}));
}
document.addEventListener('touchmove', (e) => { if (cp.armed || cp.active) e.preventDefault(); }, {passive:false});

/* ---------- try-mode bar: status values ---------- */
/* channel -> physical source, read from the model's EdgeTX YAML in the structure folder (MODELS/*.yml) */
const chSrc = {key:'', map:null, busy:false, why:''};
function ymlSources(text){
  const unq = (v) => String(v || '').trim().replace(/^["']|["']$/g, '');
  text = String(text).replace(/\r/g, '');
  const block = (name) => { const m = new RegExp('^' + name + ':[ \\t]*$', 'm').exec(text); if (!m) return []; const out = []; let cur = null;
    for (const ln of text.slice(m.index + m[0].length).split(/\r?\n/)){
      if (/^\S/.test(ln)) break;
      if (/^\s*-\s*$/.test(ln) || /^\s*-\s+\w/.test(ln)){ cur = {}; out.push(cur); }
      const kv = /^\s*-?\s*(\w+):\s*(.*)$/.exec(ln); if (kv && cur) cur[kv[1]] = unq(kv[2]);
    } return out; };
  const nice = (raw, depth) => {
    let v = unq(raw); if (!v) return '';
    let m = /^I(\d+)$/i.exec(v); if (m && depth < 2){ const e = block('expoData').find(x => +x.chn === +m[1]); return e ? nice(e.srcRaw, depth + 1) : 'I' + (+m[1] + 1); }
    if ((m = /^ls\((\d+)\)$/i.exec(v))) return 'L' + m[1];
    if ((m = /^ch\((\d+)\)$/i.exec(v))) return 'CH' + m[1];
    return v.toUpperCase().slice(0, 8);
  };
  const isSw = (v) => /^(S[A-Z]|SW\d+|FL\d+|P\d+|S\d+|6POS\d*)$/i.test(v);
  const swBase = (v) => { const m = /^!?(S[A-Z]|SW\d+|L\d+|FL\d+)(\d|[↑↓-])?$/i.exec(unq(v)); return m ? m[1].toUpperCase() : ''; };
  const per = {};
  for (const mx of block('mixData')){
    const ch = +mx.destCh + 1; if (!ch) continue;
    const e = per[ch] = per[ch] || {sw:[], src:''};
    const n = nice(mx.srcRaw, 0);
    const add = (x) => { if (x && !e.sw.includes(x)) e.sw.push(x); };
    if (isSw(n)) add(n); else { add(swBase(mx.swtch)); if (!e.src) e.src = n; }
  }
  const map = {};
  const phys = (v) => /^(S[A-Z]|SW\d+|P\d+|S\d+|6POS\d*)$/.test(v);
  for (const ch in per){ const e = per[ch]; const parts = e.sw.length ? e.sw : (e.src ? [e.src] : []); if (parts.length && parts.length <= 2 && parts.every(phys)) map[ch] = parts.join('+'); }
  return map;
}
async function loadChSrc(){
  /* the model of the set (read from the working place, imported, or being changed in the model view) */
  const m = typeof MV !== 'undefined' ? MV.getSet() : null;
  const key = Struct.name + '|' + Struct.ok() + '|' + S.file + '|' + (m ? hashText(m.text) : '') + '|' + (W.radio ? hashText(W.radio) : '');
  if (chSrc.key === key || chSrc.busy) return;
  chSrc.key = key; chSrc.map = null; chSrc.why = 'nostruct'; chSrc.ytxt = ''; chSrc.ypath = ''; chSrc.radio = W.radio || '';
  if (m){ chSrc.map = ymlSources(m.text); chSrc.why = ''; chSrc.ytxt = m.text; chSrc.ypath = m.path; chSrc.yname = m.name; }
  else if (Struct.ok() && S.file){
    chSrc.busy = true;
    try { const src = srcStruct(), models = src ? await srcModels(src) : []; chSrc.why = models.length ? 'nomatch' : 'nomodels'; chSrc.models = models.map(x => x.name).filter(Boolean).slice(0, 12); }
    catch (e) { chSrc.why = 'err'; }
    chSrc.busy = false;
  }
  if (S.cfg){ if (S.mode === 'test') renderSim(); refresh('top'); if ($('#drawer').classList.contains('open')) renderIssues(); }
}
function swManual(ch){ const m = (P.swNames || {})[String(S.file || '').toLowerCase()]; return m && m[ch] || ''; }
function setSwManual(ch, v){
  const k = String(S.file || '').toLowerCase(); P.swNames = P.swNames || {}; const m = P.swNames[k] = P.swNames[k] || {};
  if (v) m[ch] = v; else delete m[ch]; if (!Object.keys(m).length) delete P.swNames[k]; savePrefs();
}
function swNameOf(ch){ return swManual(ch) || (chSrc.map && chSrc.map[ch]) || ''; }
function stWhy(){
  if (chSrc.why === 'nomatch') return t('stNoMatch', {file:S.file, list:(chSrc.models || []).join(', ') || '—'});
  if (chSrc.why === 'nomodels') return t('stNoModels');
  return t('stNoSrc');
}
function renderSim(){
  const box = $('#simbar'); box.replaceChildren();
  const c = S.cfg; if (S.mode !== 'test') return;
  const arrow = (d) => {
    const b = h('button', {class:'pgarrow', title:t(d < 0 ? 'arrowPrev' : 'arrowNext'), 'aria-label':t(d < 0 ? 'arrowPrev' : 'arrowNext'),
      on:{click:() => { b.classList.add('act'); setTimeout(() => b.classList.remove('act'), 260); navPage(d); }}});
    b.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="' + (d < 0 ? 'M3 16 L16 4 V11 H29 V21 H16 V28 Z' : 'M29 16 L16 4 V11 H3 V21 H16 V28 Z') + '"/></svg>';
    return b;
  };
  const bar = h('div', {class:'simtop'}, arrow(-1), h('button', {class:'btn small', text:t('reset'), on:{click:() => testReset()}}),
    isSix() ? h('button', {class:'btn small', id:'sixApply', title:t('sixApplyTip'), text:t('sixApplyBtn', {sw:U.gval(S.cfg, 'SIXPOS_APPLY') || '—'}), on:{click:sixApply}}) : null, arrow(1));
  if (STICKUI.wanted()) box.append(h('div', {class:'simgim'}, STICKUI.make('l', 'small'), bar, STICKUI.make('r', 'small')), STICKUI.noteEl(), LUAUI.noteEl()); else box.append(bar);
  setTimeout(STICKUI.run, 0); const teleBox = () => { const b = TELEUI.bar(); if (b){ box.append(b); TELEUI.run(); TELEUI.paintBar(); } };
  if (!c.status){ teleBox(); return; }
  loadChSrc();
  const cols = Math.max(1, Math.min(12, parseInt(c.status.kv.MAX_COLUMNS && c.status.kv.MAX_COLUMNS.v, 10) || 3));
  const grid = h('div', {class:'stgrid', style:'--c:' + cols});
  let any = false;
  for (const k of Object.keys(c.status.cells).map(Number).sort((a, b) => a - b)){
    const cell = c.status.cells[k]; if (cell.ch === undefined || !cell.vals.length) continue;
    any = true;
    const v = S.sim.st[k] !== undefined ? S.sim.st[k] : 0;
    const shown = U.nearestVal(cell, v);
    const txtOf = (sv) => U.up(sv ? (sv.txt || sv.ann || 'DEFAUT') : '');
    const lab = h('b', {text:txtOf(shown)});
    const src = swNameOf(cell.ch), forced = tLinked && Test.imposed(cell.ch - 1);
    const name = (src ? src + ' - ' : '') + 'CH' + cell.ch;
    const rg = h('input', {type:'range', min:-150, max:150, step:1, value:Math.round(v), 'data-st':k, 'aria-label':'ST' + k + ' ' + name, on:{
      pointerdown:() => { S.slide = k; }, pointerup:() => { S.slide = 0; }, pointercancel:() => { S.slide = 0; }, blur:() => { if (S.slide === k) S.slide = 0; },
      keydown:(e) => { const d = {ArrowRight:1, ArrowUp:1, ArrowLeft:-1, ArrowDown:-1}[e.key]; if (d && linked()){ e.preventDefault(); testCell(k, d); } },
      change:() => { S.slide = 0; testStage(true); },
      input:(e) => { let x = +e.target.value; const near = cell.vals.map(q => +q.v).find(q => Math.abs(q - x) <= 6); if (near !== undefined) x = near;
        if (linked()){ testSlide(k, x); return; }
        S.sim.st[k] = x; armFromChannel(k, x); lab.textContent = txtOf(cellLine(k)); drawMain(); }}});
    grid.append(h('div', {class:'stcell', style:'grid-column:' + ((k - 1) % cols + 1) + ';grid-row:' + (Math.floor((k - 1) / cols) + 1)},
      h('label', {class:'simcell' + (forced ? ' forced' : ''), title:forced ? t('tForcedTip') : src ? '' : stWhy()}, lab, rg, h('span', {class:'stsrc', text:name + (forced ? ' · ' + t('tForcedTag') : '')})),
      h('span', {class:'stn', text:'ST' + k})));
  }
  if (any){ box.append(h('p', {class:'stcap', text:t('stCaption')})); box.append(grid); }
  teleBox();
}

/* ---------- inspector building blocks ---------- */
const card = (title, sub, ...body) => h('section', {class:'card'}, h('h2', null, title, sub ? h('span', {class:'sub', text:sub}) : null), h('div', {class:'body'}, body));
/* help of a setting: one sentence behind a small "?", with the part of the manual to read (HREF: context of the card being built) */
let HREF = '';
let helpSeq = 0;
/* the part of the manual that explains a setting: a link to the documentation on line, in the language of the tool (the anchors are those of the English manual) */
const MAN_PART = {general:['manual', 'general'], page:['manual', 'page'], button:['manual', 'the-button-line'], group:['manual', 'three-ways-to-react'], footer:['manual', 'footer_menu'], status:['manual', 'status-the-status-table'], tele:['manual', 'telemetry-confirmation-by-telemetry'], topbar:['manual', 'touch-mode']};
function manRef(k){ const [a, b] = t('manRef', {part:'\u0001'}).split('\u0001'), m = MAN_PART[k]; return m ? h('span', {class:'mref'}, ' ' + a, h('a', {href:docUrl(...m), target:'_blank', rel:'noopener', text:t('man_' + k)}), b) : null; }
function helpParts(help, noRef){
  if (!help) return [null, null];
  const id = 'hlp' + (++helpSeq), open = !!P.helpAll;
  const box = h('div', {class:'help hbox', id, hidden:!open}, h('span', {text:help}), HREF && !noRef ? manRef(HREF) : null);
  const q = h('button', {class:'qbtn', type:'button', text:'?', title:t('helpQ'), 'aria-label':t('helpQ'), 'aria-expanded':String(open), 'aria-controls':id,
    on:{click:(e) => { e.preventDefault(); e.stopPropagation(); box.hidden = !box.hidden; q.setAttribute('aria-expanded', String(!box.hidden)); }}});
  return [q, box];
}
/* a long help shown as a short title and a "?" that opens it: room is saved on small screens */
function qline(title, help, cls){ const [q, box] = helpParts(help, true); return h('div', {class:'qwrap' + (cls ? ' ' + cls : '')}, h('div', {class:'qline'}, h('span', {class:'qt', text:title}), q), box); }
const field = (label, control, help, extra) => { const [q, box] = helpParts(help); return h('div', {class:'f'}, h('div', {class:'lab'}, typeof label === 'string' ? h('label', {text:label, for:control && control.id || null}) : label, q, extra || null), control, box); };
function seg(opts, val, onPick, label, cls){
  return h('div', {class:'seg' + (cls ? ' ' + cls : ''), role:'radiogroup', 'aria-label':label || ''}, opts.map(o => h('button', {class:o.v === val ? 'on' : '', role:'radio', 'aria-checked':String(o.v === val), text:o.l, title:o.title || null, disabled:!!o.disabled, on:{click:() => { if (o.v !== val) onPick(o.v); }}})));
}
const tog = (label, checked, onChange, help) => { const [q, box] = helpParts(help); return h('div', {class:'f'}, h('div', {class:'togline'}, h('label', {class:'togrow'}, h('input', {type:'checkbox', class:'tog', checked:!!checked, on:{change:(e) => onChange(e.target.checked)}}), h('span', {text:label})), q), box); };
function txt(value, o){
  o = o || {};
  const inp = h('input', {class:'in' + (o.mono ? ' mono' : '') + (o.size ? ' ' + o.size : ''), value:value || '', id:o.id || null, maxlength:o.max || null, placeholder:o.ph || '', spellcheck:'false', autocomplete:'off', autocapitalize:o.upper ? 'characters' : 'off', 'aria-label':o.aria || null, inputmode:o.inputmode || null});
  let last = inp.value;
  inp.addEventListener('input', () => {
    let v = inp.value; if (o.upper){ const pos = inp.selectionStart; v = v.toUpperCase(); if (v !== inp.value){ inp.value = v; try { inp.setSelectionRange(pos, pos); } catch (e) {} } }
    if (o.accept && !o.accept(v)){ inp.value = last; inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); if (o.onReject) o.onReject(); return; }
    last = v; if (o.onInput) o.onInput(v);
  });
  if (o.onChange) inp.addEventListener('change', () => o.onChange(inp.value));
  return inp;
}
function colorPick(val, allowNone, onPick, label){
  val = U.up(val || '');
  const names = Object.keys(U.COLORS).filter(k => k !== 'OFF');
  const wrap = h('div', {class:'sw', role:'radiogroup', 'aria-label':label || ''});
  if (allowNone) wrap.append(h('button', {class:'none' + (!val ? ' on' : ''), title:t('colorOffNone'), 'aria-label':t('colorOffNone'), on:{click:() => onPick('')}}));
  for (const k of names) wrap.append(h('button', {class:val === k || (k === 'BLACK' && val === 'OFF') ? 'on' : '', style:'background:#' + U.COLORS[k], title:(COLOR_NAMES[L] || COLOR_NAMES.en)[k] + ' (' + k + ')', 'aria-label':(COLOR_NAMES[L] || COLOR_NAMES.en)[k], on:{click:() => onPick(k)}}));
  const isHex = /^[0-9A-F]{6}$/.test(val);
  const ci = h('input', {type:'color', value:'#' + (isHex ? val : (U.COLORS[val] || '00FF00')), title:t('custom'), 'aria-label':t('custom'), on:{change:(e) => onPick(e.target.value.slice(1).toUpperCase())}});
  wrap.append(h('span', {class:'custom'}, ci, isHex ? h('b', {text:val}) : h('span', {text:t('custom')})));
  return wrap;
}
const swListUI = (items, onChange, o) => {
  o = o || {};
  const box = h('div', {class:'f'});
  const isAuto = items.length === 1 && U.up(items[0]) === 'AUTO';
  if (o.auto) box.append(h('label', {class:'togrow'}, h('input', {type:'checkbox', class:'tog', checked:isAuto, on:{change:(e) => onChange(e.target.checked ? ['AUTO'] : (o.min0 ? [] : [o.manual || 'Ail-']))}}), h('span', {text:t('auto')})));
  if (!isAuto || !o.auto){
    const chips = h('div', {class:'chips'}, items.map((s, i) => h('span', {class:'chip'}, s, h('button', {'aria-label':t('remove') + ' ' + s, svg:SVG.x, on:{click:() => { const n = items.slice(); n.splice(i, 1); onChange(n.length ? n : (o.min0 ? [] : items)); }}}))));
    const inp = h('input', {class:'in short mono', list:'swnames', placeholder:'T1+', 'aria-label':t('addSw'), autocomplete:'off', spellcheck:'false', autocapitalize:'off'});
    const add = () => { const v = inp.value.trim(); if (!v || items.length >= 6) return; if (items.some(x => U.up(x) === U.up(v))){ inp.value = ''; return; } onChange([...items.filter(x => U.up(x) !== 'AUTO'), v]); };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter'){ e.preventDefault(); add(); } });
    box.append(chips, h('div', {class:'row'}, inp, h('button', {class:'btn small', svg:SVG.plus, disabled:items.length >= 6, on:{click:add}}, t('addSw'))));
  }
  return box;
};
function stepper(v, lo, hi, onPick, label){
  return h('div', {class:'row'}, h('button', {class:'btn small', text:'−', 'aria-label':'−', disabled:v <= lo, on:{click:() => onPick(v - 1)}}), h('b', {text:String(v), style:'min-width:2.2rem;text-align:center', 'aria-label':label || null}), h('button', {class:'btn small', text:'+', 'aria-label':'+', disabled:v >= hi, on:{click:() => onPick(v + 1)}}));
}
/* ---------- simplified display (a setting of the tool): the less common settings of a card are folded under one line that
   names those in use. Nothing is removed nor changed: they stay one click away, and the full display shows everything ---------- */
const ADV = (label, set, el) => el ? {adv:true, label, set:!!set, el} : null;
const advSeen = new Set(); let advAll = false;
function fold(key, ...items){
  items = items.flat().filter(Boolean); const isA = (x) => x && x.adv === true;
  if (!P.simple) return items.map(x => isA(x) ? x.el : x);
  const list = items.filter(isA), base = items.filter(x => !isA(x)); if (!list.length) return base;
  const set = [...new Set(list.filter(x => x.set && x.label).map(x => x.label))], els = list.flatMap(x => x.el);
  const bad = els.some(e => e && e.querySelector && e.querySelector('.issues-box'));
  const d = h('details', {class:'advopt', 'data-adv':key, open:advAll || bad || advSeen.has(key)}, h('summary', null, h('b', {text:t('advMore')}), h('small', {class:set.length ? 'set' : '', text:set.length ? t('advSet', {list:set.join(', ')}) : t('advNone')})), h('div', {class:'advbody'}, els));
  d.addEventListener('toggle', () => { if (d.open) advSeen.add(key); else advSeen.delete(key); });
  return base.concat(d);
}
const kvSetIn = (sec, k) => !!(sec && sec.kv && sec.kv[k] && String(sec.kv[k].v).trim() !== '');
function issuesBox(pred){
  const list = S.issues.filter(pred); if (!list.length) return null;
  return h('div', {class:'issues-box'}, list.slice(0, 8).map(i => h('div', {class:'iss ' + i.sev, svg:i.sev === 'error' ? SVG.x : SVG.warn}, h('span', null, i.radio ? h('span', {class:'where', text:t('radioSays')}) : null, i.msg))));
}
let lkWait = 0;
function renderInspIssues(){
  const slot = $('#lkSlot'); if (slot){ clearTimeout(lkWait); lkWait = setTimeout(() => { if (slot.isConnected) fillLink(slot); }, 250); }
  for (const box of document.querySelectorAll('.inspIssues')){ const p = box._pred; box.replaceChildren(); if (!p) continue; const b = issuesBox(p); if (b) box.append(b); }
}
function issuesSlot(pred){ const d = h('div', {class:'inspIssues'}); d._pred = pred; const b = issuesBox(pred); if (b) d.append(b); return d; }

/* ---------- inspector ---------- */
const wideMQ = matchMedia('(min-width: 1001px)');
function renderInsp(){
  const box = $('#insp'), c = S.cfg, m = $('#menus'); box.replaceChildren();
  /* computer: the menus that change the right column sit at its top; phone and narrow window: above the pages */
  if (wideMQ.matches) box.append(m); else if (m.parentNode !== $('#nav')) $('#nav').prepend(m);
  if (!wideMQ.on){ wideMQ.on = true; wideMQ.addEventListener('change', () => refresh('all')); }
  const v = S.view;
  HREF = v === 'general' ? 'general' : v === 'status' ? 'status' : v === 'footer' ? 'footer' : v === 'topbar' ? 'topbar' : 'page';
  if (v === 'general') return box.append(...generalUI());
  if (v === 'topbar') return box.append(...topbarUI());
  if (v === 'status') return box.append(...statusUI());
  if (v === 'text') return box.append(card(t('textCard'), null, h('p', {class:'help', text:t('fileTextHelp')})), issuesSlot(i => i.where.view === 'text'));
  if (v === 'footer' && !c.footer) return box.append(footerCard());
  if (v === 'page' && !c.pages[S.page]) return;
  const sec = curSec();
  const hasSel = S.sel && (S.sel.kind === 'btn' || (S.sel.kind === 'grp' && sec.groups[S.sel.gi]));
  if (hasSel && S.sel.kind === 'grp'){ HREF = 'group'; box.append(groupCard(sec, S.sel.gi)); }
  if (hasSel && S.sel.kind === 'btn'){
    const gi = U.groupOf(sec, S.sel.n);
    HREF = v === 'footer' ? 'footer' : 'button'; box.append(...[].concat(buttonCard(sec, S.sel.n)));
    HREF = 'group'; if (gi >= 0 && sec.groups[gi].sws.length > 1 && v !== 'footer') box.append(groupCard(sec, gi, true));
  }
  HREF = v === 'footer' ? 'footer' : 'page';
  const sc = v === 'footer' ? footerCard() : pageCard();
  if (hasSel){ const h2 = sc.querySelector('h2'), sub = h2.querySelector('.sub'); const d = h('details', {class:'card'}, h('summary', {text:h2.firstChild.textContent + (sub && sub.textContent ? ' · ' + sub.textContent : '')}), sc.querySelector('.body')); box.append(d); }
  else box.append(sc);
  if (!hasSel) box.append(h('p', {class:'hint', text:t('pickSomething')}));
}
function pageCard(){
  const c = S.cfg, i = S.page, p = c.pages[i], n = U.nButtons(c);
  const cur = U.cols(p, 3);
  const colOpts = [1, 2, 3, 4, 5, 6].filter(x => x <= n).map(x => {
    let dis = Math.ceil(n / x) > 2, title = dis ? t('perRowHelp') : null;
    if (!dis && x > cur && !layoutOk(cc => kvSet(cc.pages[i], 'MAX_COLUMNS', x), {page:i + 1})){ dis = true; title = t('noRoom'); }
    return {v:x, l:String(x), disabled:dis && x !== cur, title};
  });
  const name = txt(kvGet(p, 'NAME'), {id:'f-name', max:50, onInput:(v) => change(cc => kvSet(cc.pages[i], 'NAME', v), {key:'pname' + i, keepInsp:true})});
  const giv = U.up(kvGet(p, 'GROUP_INDICATOR') || 'MAIN');
  return card(t('pageCard', {n:i + 1}), kvGet(p, 'NAME'), ...fold('page',
    field(t('pageName'), name, t('pageNameHelp')),
    tog(t('showTitle'), U.up(kvGet(p, 'TITLE')) === 'YES', (on) => change(cc => kvSet(cc.pages[i], 'TITLE', on ? 'YES' : ''))),
    field(t('perRow'), seg(colOpts, cur, (x) => change(cc => kvSet(cc.pages[i], 'MAX_COLUMNS', x === 3 && !cc.pages[i].kv.MAX_COLUMNS ? '' : x)), t('perRow')), t('perRowHelp')),
    ADV(t('indicators'), giv !== 'MAIN', field(t('indicators'), seg([{v:'MAIN', l:t('indMain')}, {v:'ON', l:t('indOn')}, {v:'OFF', l:t('indOff')}], giv, (x) => change(cc => kvSet(cc.pages[i], 'GROUP_INDICATOR', x === 'MAIN' ? '' : x)), t('indicators')))),
    ADV(t('pageSound'), kvSetIn(p, 'SOUND'), field(t('pageSound'), h('div', {class:'row'}, playBtn(() => kvGet(S.cfg.pages[i], 'SOUND') ? sndPath(kvGet(S.cfg.pages[i], 'SOUND')) : numPath(i + 1)), txt(kvGet(p, 'SOUND'), {mono:true, ph:'page_vtx', onInput:(v) => change(cc => kvSet(cc.pages[i], 'SOUND', v.trim()), {key:'psnd' + i, keepInsp:true})})), t('pageSoundHelp'))),
    h('div', {class:'row'},
      h('button', {class:'btn small', svg:SVG.up, disabled:i === 0, on:{click:() => movePage(i, i - 1)}}, t('moveLeft')),
      h('button', {class:'btn small', svg:SVG.down, disabled:i === c.pages.length - 1, on:{click:() => movePage(i, i + 1)}}, t('moveRight')),
      h('button', {class:'btn small', svg:SVG.copy, disabled:c.pages.length >= 15, on:{click:() => dupPage(i, i + 1)}}, t('duplicate')),
      h('button', {class:'btn small danger', svg:SVG.trash, disabled:c.pages.length <= 1, on:{click:async () => { if (await dialog(t('delete'), h('p', {text:t('deletePageQ', {n:i + 1, name:kvGet(p, 'NAME')})}), [{l:t('cancel'), v:false}, {l:t('deleteOk'), v:true, pri:true}])){ change(cc => cc.pages.splice(i, 1), {resetSim:true}); S.page = Math.max(0, i - 1); S.sel = null; refresh('all'); } }}}, t('delete'))),
    issuesSlot(x => x.where.view === 'page' && x.where.page === i && !x.where.sw)));
}
function groupCard(sec, gi, compact){
  const g = sec.groups[gi], a = Math.min(...g.sws), b = Math.max(...g.sws);
  const setType = (ty) => change(cc => { const s = curSec(); const before = roles(s, false); s.groups[gi].type = ty; adaptRoles(s, false, before); });
  const defN = g.sws.find(n => sec.btn[n] && sec.btn[n].kind === 'def' && opt(sec.btn[n], 'DEFAULT')) || 0;
  const startOpts = [{v:0, l:g.type === 'EXCLUSIVE' ? t('startNone') : t('startFirst')}, ...g.sws.map(n => ({v:n, l:'SW' + n}))];
  const body = [
    field(t('kindF'), seg([{v:'RADIO', l:t('grpRadio')}, {v:'EXCLUSIVE', l:t('grpExcl')}], g.type, setType), g.type === 'EXCLUSIVE' ? t('grpExclHelp') : t('grpRadioHelp')),
    field(t('startOn'), h('select', {class:'sel', on:{change:(e) => { const v = +e.target.value; change(() => { const s = curSec(); for (const n of s.groups[gi].sws){ const bb = s.btn[n]; if (bb && bb.kind === 'def') setOpt(bb, 'DEFAULT', n === v ? true : null); } }); }}}, startOpts.map(o => h('option', {value:o.v, selected:o.v === defN, text:o.l}))))
  ];
  if (!compact) body.push(h('div', {class:'row'}, g.sws.map(n => h('button', {class:'btn small', text:'SW' + n + ' · ' + U.up((sec.btn[n] && (sec.btn[n].txt || sec.btn[n].ann)) || ''), on:{click:() => { S.sel = {kind:'btn', n}; refresh('all'); }}}))));
  body.push(h('button', {class:'btn small', text:t('split'), on:{click:() => { grpOpen(); change(() => regroup(curSec(), a, b, a, a)); grpClose(); S.sel = {kind:'btn', n:a}; refresh('all'); }}}));
  return card(t('groupCard', {a, b}), g.type === 'EXCLUSIVE' ? t('grpExcl') : t('grpRadio'), ...body, issuesSlot(x => x.where.group === gi && x.where.view === 'page' && x.where.page === S.page && x.code.startsWith('grp')));
}
/* resources of the EdgeTX model (structure folder): logical switches that exist, global variables that its
   mixes, inputs or functions use. A new output avoids them, so nothing made by hand is taken over. */
let mresCache = {txt:null, r:null};
function modelRes(){
  const txt = chSrc.ytxt; if (!txt || typeof MODEL === 'undefined') return null;
  if (mresCache.txt === txt) return mresCache.r;
  const y = MODEL.read(txt), ls = new Set(Object.keys(y.ls).map(k => +k + 1)), gv = new Set();
  for (const m of txt.matchAll(/gv\((\d+)\)/gi)) gv.add(+m[1] + 1);
  for (const m of txt.matchAll(/["\s,(]GV(\d+)\b/g)) gv.add(+m[1]);
  mresCache = {txt, r:{ls, gv}}; return mresCache.r;
}
function cfgRes(){
  const c = S.cfg, ls = new Set(), gv = new Set();
  const scan = sec => { if (!sec) return; for (const b of Object.values(sec.btn)) if (b.kind === 'def') for (const o of b.outs){ let m = /^L(\d+)$/.exec(o); if (m) ls.add(+m[1]); m = /^GV(\d+)=/.exec(o); if (m) gv.add(+m[1]); } };
  c.pages.forEach(scan); scan(c.footer);
  const lt = (U.gval(c, 'LOCK_TOUCH') || '').replace(/^L0?/i, ''); if (lt) ls.add(+lt);
  const pc = U.gval(c, 'PAGE_COUNTER_GV'); if (pc) gv.add(+pc);
  return {ls, gv};
}
function freeL(){
  const used = new Set(); const c = S.cfg;
  const mr = modelRes(); if (mr) for (const n of mr.ls) used.add(n);
  const scan = sec => { if (!sec) return; for (const b of Object.values(sec.btn)) if (b.kind === 'def') for (const o of b.outs){ const m = /^L(\d+)$/.exec(o); if (m) used.add(+m[1]); } };
  c.pages.forEach(scan); scan(c.footer);
  const lt = (U.gval(c, 'LOCK_TOUCH') || '').replace(/^L0?/i, ''); if (lt) used.add(+lt);
  const own = cfgRes().ls;
  let n = own.size ? Math.max(...own) + 1 : 20; while (used.has(n) && n < 64) n++;
  if (used.has(n)) for (n = 1; n <= 64 && used.has(n); n++);
  return Math.min(n, 64);
}
function freeGV(){
  const used = new Set(); const c = S.cfg;
  const scan = sec => { if (!sec) return; for (const b of Object.values(sec.btn)) if (b.kind === 'def') for (const o of b.outs){ const m = /^GV(\d+)=/.exec(o); if (m) used.add(+m[1]); } };
  c.pages.forEach(scan); scan(c.footer);
  const pc = U.gval(c, 'PAGE_COUNTER_GV'); if (pc) used.add(+pc);
  const mine = new Set(used), mr = modelRes(); if (mr) for (const n of mr.gv) used.add(n);
  for (let i = 1; i <= radioDef().gv; i++) if (!used.has(i)) return i;
  for (let i = 1; i <= radioDef().gv; i++) if (!mine.has(i)) return i; return 1;
}
function buttonCard(sec, n){
  const c = S.cfg, isF = S.view === 'footer', ref = curRef();
  const S_ = () => secByRef(ref);
  const raw = sec.btn[n];
  const e = U.effBtn(c, sec, n, isF);
  const role = U.btnRole(sec, n, isF);
  const map = U.buttonsMap(c).filter(x => x !== '-');
  const roleL = role === 'MOMENTARY' ? t('momentary') : role === 'SINGLE' ? t('single') : t('inGroup');
  const sub = roleL + (map[n - 1] && map[n - 1] !== 'SW' + n ? ' · ' + t('phys', {p:map[n - 1]}) : '');
  const out = [];
  const where = x => x.where.sw === n && (isF ? x.where.view === 'footer' : x.where.view === 'page' && x.where.page === S.page);
  /* usage */
  const usage = e ? 'used' : 'unused';
  const useOpts = [{v:'used', l:t('used')}, {v:'unused', l:t('unused')}];
  out.push(field(t('use'), seg(useOpts, usage, (v) => change(() => {
    const s = S_();
    if (v === 'used'){ s.btn[n] = raw && raw.kind === 'def' ? raw : Object.assign(U.newBtn(n), {pre:raw && raw.pre || [], cm:''}); }
    else { removeFromGroup(s, n, isF); delete s.btn[n]; }
  }, {resetSim:true}))));
  if (!e){ return card(t('btnCard', {n}), sub, ...out, issuesSlot(where)); }
  const b = e.b;
  const B = () => { const s = S_(); return s.btn[n]; };
  /* footer type */
  if (isF){
    out.push(field(t('kindF'), seg([{v:'SINGLE', l:t('fSingle')}, {v:'MOMENTARY', l:t('fMom')}], role, (v) => change(() => {
      const s = S_(); const before = roles(s, true);
      s.groups = s.groups.filter(g => !g.sws.includes(n));
      if (v === 'MOMENTARY') s.groups.push({sws:[n], type:'MOMENTARY', pre:[], cm:''});
      s.groups.sort((a, bb) => a.sws[0] - bb.sws[0]); adaptRoles(s, true, before);
      if (v !== 'MOMENTARY'){ const bb = s.btn[n]; bb.outs = bb.outs.filter(o => o !== 'PAGE_PREV' && o !== 'PAGE_NEXT'); }
    })), role === 'MOMENTARY' ? t('fMomHelp') : t('fSingleHelp')));
  }
  /* text with fit check */
  const fitsWith = (patch) => layoutOk(cc => { const s2 = ref.kind === 'footer' ? cc.footer : cc.pages[ref.i]; patch(s2.btn[n]); });
  const p = U.picto(b.txt);
  const noRoom = h('div', {class:'ferr', hidden:true, text:t('noRoom')});
  const textIn = p ? null : txt(b.txt, {upper:true, max:8, ph:U.up(b.ann).slice(0, 8), aria:t('text'),
    accept:(v) => { const ok = v.length < (B().txt || '').length || fitsWith(bb => bb.txt = v); noRoom.hidden = ok; return ok; },
    onReject:() => { noRoom.hidden = false; },
    onInput:(v) => change(() => { B().txt = v.trim(); }, {key:'txt' + n, keepInsp:true})});
  out.push(field(t('text'), h('div', {class:'f'},
    p ? h('div', {class:'row'}, h('span', {class:'chip', svg:icon(p.name, p.variant)}, ' ' + p.name + (p.variant === 'OFF' ? ' (' + t('outline') + ')' : '')), h('button', {class:'btn small', text:t('removePicto'), on:{click:() => change(() => { B().txt = ''; })}})) : textIn,
    h('div', {class:'row'}, h('button', {class:'btn small', svg:ICONS.svg('STAR', 'OFF'), on:{click:() => pickPicto(b.txt, (v) => change(() => { B().txt = v; }))}}, t('picto'))), noRoom), t('textHelp')));
  if (role === 'SINGLE' || role === 'MOMENTARY'){
    const to = opt(b, 'TEXT_OFF'), tv = to ? to.v : '', tp = U.picto(tv);
    out.push(ADV(t('textOff'), !!to, field(t('textOff'), h('div', {class:'f'},
      tp ? h('div', {class:'row'}, h('span', {class:'chip', svg:icon(tp.name, tp.variant)}, ' ' + tp.name), h('button', {class:'btn small', text:t('removePicto'), on:{click:() => change(() => setOpt(B(), 'TEXT_OFF', null))}})) :
        txt(tv, {upper:true, max:8, aria:t('textOff'), accept:(v) => { const o0 = opt(B(), 'TEXT_OFF'); return v.length < (o0 && o0.v || '').length || fitsWith(bb => setOpt(bb, 'TEXT_OFF', v || null)); }, onReject:() => toast(t('noRoom')), onInput:(v) => change(() => setOpt(B(), 'TEXT_OFF', v.trim() || null), {key:'toff' + n, keepInsp:true})}),
      h('div', {class:'row'}, h('button', {class:'btn small', svg:ICONS.svg('STAR', 'OFF'), on:{click:() => pickPicto(tv, (v) => change(() => setOpt(B(), 'TEXT_OFF', v || null)))}}, t('picto')))), t('textOffHelp'))));
  }
  /* information window shown on each press (POPUP=) */
  { const po = opt(b, 'POPUP');
    out.push(ADV(t('popup'), !!po, field(t('popup'), txt(po ? po.v : '', {id:'inPopup', max:60, ph:t('popupPh'), aria:t('popup'),
      onInput:(v) => change(() => setOpt(B(), 'POPUP', v.replace(/,/g, ' ').trim() || null), {key:'pop' + n, keepInsp:true})}), t('popupHelp')))); }
  /* announcement */
  const annIn = txt(b.ann, {mono:true, aria:t('ann'), onInput:(v) => { change(() => { B().ann = v.trim(); }, {key:'ann' + n, keepInsp:true}); annHelp.textContent = t('annHelp', {path:U.soundDir(S.cfg) + (v.trim() || '…') + '.wav'}); }});
  const annHelp = h('div', {class:'help', text:t('annHelp', {path:U.soundDir(c) + (b.ann || '…') + '.wav'})});
  const annSt = h('div', {class:'help'}); sndStatus(annSt, b.ann);
  const annPick = h('button', {class:'btn small', id:'sndPick', disabled:!Struct.ok(), title:Struct.ok() ? t('sndPickTip') : t('sndPickNoStruct'), on:{click:() => pickSound((v) => { change(() => { B().ann = v; }); }, b.ann)}}, t('sndPick'));
  out.push(h('div', {class:'f'}, h('div', {class:'lab'}, h('label', {text:t('ann')}), playBtn(() => sndPath(B().ann)), h('button', {class:'reset', text:t('fromText'), on:{click:() => { const v = (b.txt && !U.picto(b.txt) ? b.txt : 'sw' + n).toLowerCase().replace(/[\s=\/]/g, '_').replace(/[^\x21-\x7e]/g, ''); change(() => { B().ann = v; }); }}})), annIn, annHelp, annSt, h('div', {class:'row'}, annPick, VOX.button((v) => { change(() => { B().ann = v; }); }, () => B().ann))));
  /* outputs */
  /* the outputs are what links a button to a channel: folded only when the model is there to say it in clear below */
  { const o = outputsUI(b, role, isF, B), lk = P.simple && !(isF && role === 'MOMENTARY') && MV.getSet() && MV.linkRow({page:S.page, isF, n}); const g = !isF && MV.getSet() && role !== 'SINGLE' && role !== 'MOMENTARY' ? GRP.now(n) : null;
    /* in a group whose setting is known: its name and the value of this button; what is written behind it stays folded */
    if (g && g.t && g.vals[n] && (g.set || g.wait)) out.push(h('div', {class:'f', id:'grpRow'}, h('div', {class:'lab', text:g.t}), h('div', {class:'row'}, h('span', {class:'gvi', 'data-gvi':n}))), h('details', {class:'wrdet', id:'outAdv', open:outAdv, on:{toggle:(e) => { outAdv = e.currentTarget.open; }}}, h('summary', {text:t('advTitleShort')}), o)); else out.push(lk && lk.can ? ADV(t('outs'), b.outs.length > 0, o) : o); }
  { const slot = h('div', {id:'lkSlot'}); slot._at = {page:S.page, isF, n}; fillLink(slot); out.push(slot); }
  /* colours */
  out.push(field(t('colorOn'), colorPick(b.on || 'GREEN', false, (v) => change(() => { B().on = v; }), t('colorOn'))));
  out.push(ADV(t('colorOff'), !!b.off && b.off !== '-', field(t('colorOff'), colorPick(b.off, true, (v) => change(() => { B().off = v; }), t('colorOff')))));
  /* behaviour */
  const beh = [];
  if (role !== 'MOMENTARY'){
    if (role === 'SINGLE') beh.push(tog(t('isDefault'), !!opt(b, 'DEFAULT'), (on) => change(() => setOpt(B(), 'DEFAULT', on))));
    const bo = opt(b, 'BLINK'), bv = bo ? bo.v : 'NO', mode = bv.split(' ')[0], nums = (bv.match(/\d+(?:\.\d+)?/g) || []);
    const setBlink = (m, a1, a2) => change(() => setOpt(B(), 'BLINK', m === 'NO' ? null : (m + (a1 ? ' ' + a1 + (a2 ? '/' + a2 : '') : ''))), {key:'blink' + n});
    beh.push(field(t('blink'), seg([{v:'NO', l:t('blinkNo')}, {v:'ACTIVE', l:t('blinkAct')}, {v:'INACTIVE', l:t('blinkIn')}], mode, (m) => setBlink(m, nums[0], nums[1]))));
    if (mode !== 'NO'){
      const on = h('input', {class:'in tiny', type:'number', min:0.1, max:10, step:0.1, value:nums[0] || 0.5, 'aria-label':t('blinkOn')});
      const off = h('input', {class:'in tiny', type:'number', min:0.1, max:10, step:0.1, value:nums[1] || nums[0] || 0.5, 'aria-label':t('blinkOff')});
      const upd = () => { const a = Math.min(10, Math.max(0.1, +on.value || 0.5)), z = Math.min(10, Math.max(0.1, +off.value || 0.5)); setBlink(mode, a === 0.5 && z === 0.5 ? '' : String(+a.toFixed(2)), a === z ? '' : String(+z.toFixed(2))); };
      on.addEventListener('change', upd); off.addEventListener('change', upd);
      beh.push(h('div', {class:'row'}, on, h('span', {text:t('blinkOn')}), off, h('span', {text:t('blinkOff')})));
    }
  }
  beh.push(tog(t('mute'), !!opt(b, 'MUTE'), (on) => change(() => setOpt(B(), 'MUTE', on))));
  const so = opt(b, 'SOUND_OFF');
  beh.push(field(t('soundOff'), h('div', {class:'row'}, playBtn(() => { const o = opt(B(), 'SOUND_OFF'); return o && o.v ? sndPath(o.v) : null; }))));
  beh.push(field('', txt(so ? so.v : '', {mono:true, onInput:(v) => change(() => setOpt(B(), 'SOUND_OFF', v.trim() || null), {key:'soff' + n, keepInsp:true})}), t('soundOffHelp')));
  if (role === 'SINGLE') beh.push(tog(t('lock'), !!opt(b, 'LOCK'), (on) => change(() => { const bb = B(); setOpt(bb, 'LOCK', on); if (on){ bb.outs = []; setOpt(bb, 'DEFAULT', null); } }, {resetSim:true}), t('lockHelp')));
  const known = ['DEFAULT', 'MUTE', 'LOCK', 'SOUND_OFF', 'TEXT_OFF', 'BLINK', 'POPUP'];
  const xo = (b.opts || []).filter(o => !known.includes(o.k));
  if (xo.length) beh.push(field(t('extraOpts'), h('div', {class:'chips'}, xo.map(o => h('span', {class:'chip'}, U.optStr(o), h('button', {svg:SVG.x, 'aria-label':t('remove'), on:{click:() => change(() => { const bb = B(); bb.opts = bb.opts.filter(x => x !== bb.opts.find(y => U.optStr(y) === U.optStr(o))); })}}))))));
  beh.push(field(t('note'), txt((b.cm || '').replace(/^#\s?/, ''), {onInput:(v) => change(() => { B().cm = v.trim() ? '# ' + v.trim() : ''; }, {key:'cm' + n, keepInsp:true})}), t('noteHelp')));
  if (P.simple){ const inUse = [['DEFAULT', 'isDefault'], ['BLINK', 'blink'], ['MUTE', 'mute'], ['SOUND_OFF', 'soundOff'], ['LOCK', 'lock']].filter(([k]) => opt(b, k)).map(([, l]) => ADV(t(l), true, []));
    return [card(t('btnCard', {n}), sub, issuesSlot(where), ...fold('btn', out, inUse, beh.map(e => ADV('', false, e))))]; }
  const det = h('details', {class:'card', open:ls.get('etxm.behOpen', false)}, h('summary', {text:t('behaviour')}), h('div', {class:'body'}, beh));
  det.addEventListener('toggle', () => ls.set('etxm.behOpen', det.open));
  return [card(t('btnCard', {n}), sub, issuesSlot(where), ...fold('btn', out)), det];
}
/* what the button drives in the EdgeTX model of the set, and the way to link it to a channel (links.js) */
function fillLink(slot){
  const r = MV.linkRow(slot._at); slot.replaceChildren(); if (!r) return;
  const act = async (fn) => { await fn(); if (slot.isConnected) fillLink(slot); };
  slot.append(h('div', {class:'lkrow' + (r.none ? ' none' : ''), id:'lkRow'}, h('span', {class:'what', text:t('lkRowT')}), h('span', {class:'lktx'}, r.text + (r.multi ? ' ' + t('lkRowMulti') : ''), r.sub ? h('small', {text:r.sub}) : null),
    r.can ? h('button', {class:'btn small', id:'lkRowBtn', on:{click:() => act(() => MV.linkDialog(r.id))}}, t(r.can === 'edit' ? 'lkRowEdit' : 'lkRowDo')) : r.ch !== undefined ? h('button', {class:'btn small ghost', id:'lkRowSee', on:{click:() => { MV.section('link'); MV.open(); }}}, t('lkRowSee')) : null));
}
function outputsUI(b, role, isF, B){
  const rows = b.outs.map((o, i) => {
    let m, what, ctl;
    const setO = (v) => change(() => { const bb = B(); bb.outs[i] = v; }, {key:'out' + i, keepInsp:true});
    const del = h('button', {class:'btn small ghost', svg:SVG.x, 'aria-label':t('remove'), on:{click:() => change(() => { B().outs.splice(i, 1); })}});
    if ((m = /^L(\d+)$/.exec(o))){
      what = t('lsw');
      ctl = h('div', {class:'row'}, h('b', {text:'L'}), h('input', {class:'in tiny', type:'number', min:1, max:64, value:+m[1], 'aria-label':t('lsw'), on:{change:(e) => setO('L' + String(Math.min(64, Math.max(1, +e.target.value || 1))).padStart(2, '0'))}}));
    } else if ((m = /^GV(\d+)=(-?\d+)(?:\/(-?\d+))?$/.exec(o))){
      what = t('gv');
      const two = role !== 'RADIO';
      const gvn = h('input', {class:'in tiny', type:'number', min:1, max:15, value:+m[1], 'aria-label':'GV'});
      const a = h('input', {class:'in tiny', type:'number', min:-1024, max:1024, value:+m[2], 'aria-label':t('whenOn')});
      const z = h('input', {class:'in tiny', type:'number', min:-1024, max:1024, value:m[3] !== undefined ? +m[3] : 0, 'aria-label':t('whenOff')});
      const upd = () => setO('GV' + Math.min(15, Math.max(1, +gvn.value || 1)) + '=' + Math.round(Math.min(1024, Math.max(-1024, +a.value || 0))) + (two ? '/' + Math.round(Math.min(1024, Math.max(-1024, +z.value || 0))) : ''));
      for (const x of [gvn, a, z]) x.addEventListener('change', upd);
      ctl = h('div', {class:'row'}, h('b', {text:'GV'}), gvn, h('b', {text:'='}), a, h('span', {class:'help', text:two ? t('whenOn') : ''}), two ? [h('span', {text:'/'}), z, h('span', {class:'help', text:t('whenOff')})] : null);
    } else if (o === 'PAGE_PREV' || o === 'PAGE_NEXT'){ what = '⇆'; ctl = h('span', {text:o === 'PAGE_PREV' ? t('pagePrev') : t('pageNext')}); }
    else { what = '?'; ctl = txt(o, {mono:true, onChange:(v) => setO(U.up(v.trim()))}); }
    return h('div', {class:'outrow'}, h('span', {class:'what', text:what}), ctl, del);
  });
  const add = h('div', {class:'row'},
    h('button', {class:'btn small', svg:SVG.plus, on:{click:() => change(() => { B().outs.push('L' + String(freeL()).padStart(2, '0')); })}}, t('addL')),
    h('button', {class:'btn small', svg:SVG.plus, on:{click:() => change(() => { B().outs.push('GV' + freeGV() + '=100' + (role === 'RADIO' ? '' : '/0')); })}}, t('addGV')),
    isF && role === 'MOMENTARY' ? [!b.outs.includes('PAGE_PREV') ? h('button', {class:'btn small', svg:SVG.plus, on:{click:() => change(() => { B().outs.push('PAGE_PREV'); })}}, t('addPrev')) : null,
      !b.outs.includes('PAGE_NEXT') ? h('button', {class:'btn small', svg:SVG.plus, on:{click:() => change(() => { B().outs.push('PAGE_NEXT'); })}}, t('addNext')) : null] : null);
  return field(t('outs'), h('div', {class:'f'}, rows.length ? rows : h('div', {class:'help', text:t('noOut')}), b.outs.length < 16 && !opt(b, 'LOCK') ? add : null), t('outsHelp'));
}
function pickPicto(cur, onPick){
  const p = U.picto(cur); let variant = p ? p.variant : 'ON';
  const grid = h('div', {class:'pickgrid'});
  const draw = () => { grid.replaceChildren(...U.PICTOS.map(n => h('button', {class:p && p.name === n ? 'on' : '', svg:icon(n, variant), 'aria-label':n, on:{click:() => { $('#modal').classList.remove('open'); onPick('£P£' + n + (variant === 'OFF' ? '_OFF' : '') + '£P£'); }}}, n))); };
  const vs = seg([{v:'ON', l:t('filled')}, {v:'OFF', l:t('outline')}], variant, (v) => { variant = v; vs.replaceWith(vs2()); draw(); });
  const vs2 = () => { const s = seg([{v:'ON', l:t('filled')}, {v:'OFF', l:t('outline')}], variant, (v) => { variant = v; s.replaceWith(vs2()); draw(); }); return s; };
  draw();
  dialog(t('pictoTitle'), [vs, grid], [{l:t('cancel'), v:null}]);
}

/* general settings */
/* the touch-mode switch, the same in the general settings and at the top of the Barre tab */
function touchToggle(){ return tog(t('touchL'), U.up(U.gval(S.cfg, 'TOUCH') || 'OFF') === 'ON', setTouch, t('touchHelp')); }
function setTouch(on){ change(cc => {
  kvSet(cc.general, 'TOUCH', on ? 'ON' : '');
  if (on && !cc.topbar){ cc.topbar = U.newTopbar(); for (const ty of ['RADIO', 'PAGE', 'TIME']) cc.topbar.zones.push(U.newZone(ty)); }
}); }
/* ---------- top bar of the touch mode ([TOPBAR]) ---------- */
const ZONE_SRC = ['tx-voltage', 'RQly', 'TQly', '1RSS', 'RSNR', 'TPWR', 'RxBt', 'Curr', 'Capa', 'Bat%', 'Alt', 'GSpd', 'CH5', 'CH6'];
function zoneLabel(z){ const ty = U.up(z.f[0]); return t('z_' + ty) + (ty === 'VALUE' && z.f[2] ? ' · ' + (z.f[3] || z.f[2]) : ty === 'TEXT' && z.f[2] ? ' · ' + z.f[2] : ty === 'SWITCH' && z.f[2] ? ' · ' + z.f[2] : ty === 'TIMER' ? ' ' + (z.f[2] || '1') : ''); }
function topbarUnitsUsed(c){ return (c.topbar ? c.topbar.zones : []).reduce((n, z) => n + (U.isInt(z.f[1]) ? +z.f[1] : 0), 0); }
function topbarUI(){
  const c = S.cfg, out = [];
  /* the switch of the touch mode first: the bar only serves in touch mode */
  const touchOn = U.up(U.gval(c, 'TOUCH')) === 'ON';
  out.push(card(t('touchL'), null, touchToggle(), touchOn ? null : h('p', {class:'help', id:'tbTouchOffNote', text:t('tbTouchOff')})));
  if (!touchOn && !c.topbar) return out;
  if (!c.topbar){
    out.push(card(t('topbar'), null, h('p', {class:'help', text:t('tbNone')}),
      h('div', {class:'row'}, h('button', {class:'btn pri small', text:t('tbCreate'), on:{click:() => { change(cc => { cc.topbar = U.newTopbar(); for (const ty of ['RADIO', 'PAGE', 'TIME']) cc.topbar.zones.push(U.newZone(ty)); }); refresh('all'); }}}),
        h('button', {class:'btn small', text:t('tbImport'), on:{click:importTopbar}}))));
    return out;
  }
  const zs = c.topbar.zones, max = RADIO.topbarUnits(+scr().split('x')[0]), used = topbarUnitsUsed(c);
  const setZ = (i, fn) => change(cc => fn(cc.topbar.zones[i]), {key:'z' + i});
  const meter = h('div', {class:'tbmeter', role:'img', 'aria-label':t('tbUnits', {n:used, max})},
    zs.map((z, i) => h('button', {class:'tbseg' + (S.sel && S.sel.kind === 'zone' && S.sel.n === i ? ' on' : ''), style:'flex:' + (U.isInt(z.f[1]) ? +z.f[1] : 1), title:zoneLabel(z),
      text:t('z_' + U.up(z.f[0])), on:{click:() => { S.sel = {kind:'zone', n:i}; refresh('all'); }}})),
    used < max ? h('span', {class:'tbfree', style:'flex:' + (max - used)}) : null);
  const rows = zs.map((z, i) => {
    const w = U.isInt(z.f[1]) ? +z.f[1] : 1;
    const sel = S.sel && S.sel.kind === 'zone' && S.sel.n === i;
    return h('div', {class:'tbrow' + (sel ? ' on' : '')},
      h('button', {class:'tbname', text:(i + 1) + '. ' + zoneLabel(z), on:{click:() => { S.sel = {kind:'zone', n:i}; refresh('all'); }}}),
      h('div', {class:'stepper', role:'group', 'aria-label':t('tbWidth')},
        h('button', {class:'btn small', text:'−', title:t('tbNarrower'), disabled:w <= 1, on:{click:() => setZ(i, zz => { zz.f[1] = String(w - 1); })}}),
        h('span', {class:'stv', text:String(w)}),
        h('button', {class:'btn small', text:'+', title:t('tbWider'), disabled:used >= max, on:{click:() => setZ(i, zz => { zz.f[1] = String(w + 1); })}})),
      h('button', {class:'btn small ghost', text:'←', title:t('tbLeft'), disabled:i === 0, on:{click:() => { change(cc => { const a = cc.topbar.zones; [a[i - 1], a[i]] = [a[i], a[i - 1]]; }); S.sel = {kind:'zone', n:i - 1}; refresh('all'); }}}),
      h('button', {class:'btn small ghost', text:'→', title:t('tbRight'), disabled:i === zs.length - 1, on:{click:() => { change(cc => { const a = cc.topbar.zones; [a[i + 1], a[i]] = [a[i], a[i + 1]]; }); S.sel = {kind:'zone', n:i + 1}; refresh('all'); }}}),
      h('button', {class:'btn small ghost', text:'✕', title:t('tbRemove'), on:{click:() => { change(cc => { cc.topbar.zones.splice(i, 1); }); S.sel = null; refresh('all'); }}}));
  });
  const add = h('select', {class:'sel', 'aria-label':t('tbAdd'), disabled:used >= max || zs.length >= 8, on:{change:(e) => {
    const ty = e.target.value; if (!ty) return;
    const at = zs.length;
    S.sel = {kind:'zone', n:at};
    change(cc => { const z = U.newZone(ty); if (ty === 'SWITCH' && max - used < 2) z.f[1] = '1'; cc.topbar.zones.push(z); }); }}},
    h('option', {value:'', text:'+ ' + t('tbAdd') + '…'}), U.ZTYPES.map(ty => h('option', {value:ty, text:t('z_' + ty)})));
  out.push(card(t('topbar'), t('tbUnits', {n:used, max}), h('p', {class:'help', text:t('tbHelp')}), meter, ...rows,
    h('div', {class:'row'}, add, h('button', {class:'btn small', text:t('tbImport'), title:t('tbImportTip'), on:{click:importTopbar}})),
    issuesSlot(x => x.where.view === 'topbar' && x.where.zone === undefined)));
  if (S.sel && S.sel.kind === 'zone' && zs[S.sel.n]) out.push(zoneCard(S.sel.n));
  return out;
}
function zoneCard(i){
  const z = S.cfg.topbar.zones[i], ty = U.up(z.f[0]);
  const setF = (k, v) => change(cc => { const f = cc.topbar.zones[i].f; while (f.length <= k) f.push(''); f[k] = v; while (f.length > U.ZFIELDS[ty][0] && f[f.length - 1] === '') f.pop(); }, {key:'z' + i + '.' + k});
  const body = [field(t('tbType'), h('select', {class:'sel', on:{change:(e) => change(cc => { const nz = U.newZone(e.target.value); nz.f[1] = cc.topbar.zones[i].f[1]; cc.topbar.zones[i].f = nz.f; })}},
    U.ZTYPES.map(x => h('option', {value:x, selected:x === ty, text:t('z_' + x)}))), t('zh_' + ty))];
  if (ty === 'VALUE'){
    const dl = h('datalist', {id:'zsrc'}, ZONE_SRC.map(x => h('option', {value:x})));
    body.push(field(t('tbSource'), h('div', null, txt(z.f[2], {mono:true, max:20, ph:'tx-voltage', onChange:(v) => setF(2, v.trim())}), dl), t('tbSourceHelp')));
    body[body.length - 1].querySelector('input').setAttribute('list', 'zsrc');
    body.push(field(t('tbLabel'), txt(z.f[3] || '', {max:12, ph:z.f[2] || '', onChange:(v) => setF(3, v.trim())})));
  } else if (ty === 'TIMER'){
    body.push(field(t('tbTimer'), seg([1, 2, 3].map(n => ({v:String(n), l:String(n)})), z.f[2] || '1', (v) => setF(2, v))));
  } else if (ty === 'TEXT'){
    body.push(field(t('tbText'), txt(z.f[2], {max:12, onChange:(v) => setF(2, v)})));
    body.push(field(t('tbColor'), colorPick(z.f[3] || '', true, (v) => setF(3, v))));
  } else if (ty === 'SWITCH'){
    body.push(field(t('tbSwitch'), txt(z.f[2], {mono:true, ph:'!SC-', onChange:(v) => setF(2, v.trim())}), t('tbSwitchHelp')));
    body.push(field(t('tbTextOn'), txt(z.f[3], {max:12, onChange:(v) => setF(3, v)})));
    body.push(field(t('tbColorOn'), colorPick(z.f[4] === '-' ? '' : z.f[4], true, (v) => setF(4, v || '-'))));
    body.push(field(t('tbTextOff'), txt(z.f[5], {max:12, onChange:(v) => setF(5, v)})));
    body.push(field(t('tbColorOff'), colorPick(z.f[6] === '-' ? '' : z.f[6], true, (v) => setF(6, v || '-'))));
  }
  return card(t('tbZone', {n:i + 1}), t('z_' + ty), ...body, issuesSlot(x => x.where.view === 'topbar' && x.where.zone === i));
}
/* import the top bar of the EdgeTX model (.yml): widgets and widths, mapped to zones */
function yamlLite(text){
  /* enough YAML for EdgeTX model files: maps, scalars, sequences of maps; returns a nested object */
  const root = {}, stack = [{ind:-1, obj:root}];
  for (const raw of String(text).split(/\r?\n/)){
    if (!raw.trim() || /^\s*#/.test(raw)) continue;
    const ind = raw.length - raw.trimStart().length; let line = raw.trim();
    while (stack.length > 1 && ind <= stack[stack.length - 1].ind) stack.pop();
    let parent = stack[stack.length - 1].obj;
    if (line === '-' || line.startsWith('- ')){
      if (!Array.isArray(parent.__seq)) parent.__seq = [];
      const item = {}; parent.__seq.push(item); stack.push({ind, obj:item}); line = line.slice(1).trim(); parent = item; if (!line) continue;
    }
    const m = /^("?[^":]+"?)\s*:\s*(.*)$/.exec(line); if (!m) continue;
    const k = m[1].replace(/^"|"$/g, ''); let v = m[2].trim();
    if (v === ''){ const o = {}; parent[k] = o; stack.push({ind, obj:o}); }
    else parent[k] = v.replace(/^"(.*)"$/, '$1');
  }
  return root;
}
function mapTopbar(y){
  const zones = (y.topbarData && y.topbarData.zones) || {}, widths = y.topbarWidgetWidth || {}, sensors = y.telemetrySensors || {};
  const out = [], notes = [];
  const keys = Object.keys(zones).filter(k => /^\d+$/.test(k)).sort((a, b) => a - b);
  for (const k of keys){
    const z = zones[k], name = z.widgetName || '', w = String(Math.max(1, +((widths[k] || {}).val) || 1));
    const opt = (n) => { const o = z.widgetData && z.widgetData.options && z.widgetData.options[n]; return o && o.value ? o.value : {}; };
    if (!name) continue;
    if (name === 'Radio Info') out.push(['RADIO', w]);
    else if (name === 'Date Time') out.push(['TIME', w]);
    else if (name === 'SwPgNum') out.push(['PAGE', w]);
    else if (name === 'Value'){
      const src = String(opt(0).source || '');
      let s = null, m;
      if (src === 'TX_VOLTAGE') s = 'tx-voltage';
      else if ((m = /^ch\((\d+)\)$/i.exec(src))) s = 'CH' + (+m[1] + 1);
      else if ((m = /^tele\w*\((\d+)\)$/i.exec(src))) s = sensors[m[1]] && sensors[m[1]].label ? sensors[m[1]].label.replace(/^"|"$/g, '') : null;
      if (s) out.push(['VALUE', w, s, s === 'tx-voltage' ? 'BAT' : s]); else { out.push(['TEXT', w, 'VALUE']); notes.push(t('tbImpSrc', {src:src || '?'})); }
    }
    else if (name === 'Timer') out.push(['TIMER', w, String(Math.min(3, (+opt(0).unsignedValue || 0) + 1))]);
    else if (name === 'Text') out.push(['TEXT', w, String(opt(0).stringValue || 'TEXT').slice(0, 12)]);
    else if (name === 'SwAudio' && U.gval(S.cfg, 'MUTE')) out.push(['SWITCH', w, U.gval(S.cfg, 'MUTE').startsWith('!') ? U.gval(S.cfg, 'MUTE').slice(1) : '!' + U.gval(S.cfg, 'MUTE'), 'AUDIO ON', '64D264', 'AUDIO OFF', 'FF6464']);
    else if (name === 'AudioSC') out.push(['SWITCH', w, '!SC-', 'AUDIO ON', '64D264', 'AUDIO OFF', 'FF6464']);
    else { out.push(['TEXT', w, name.slice(0, 12)]); notes.push(t('tbImpOther', {name})); }
  }
  return {zones:out, notes};
}
async function importTopbar(){
  const pick = await new Promise((res) => { const inp = h('input', {type:'file', accept:'.yml,.yaml', style:'display:none'}); inp.onchange = () => res(inp.files[0] || null); document.body.append(inp); inp.click(); setTimeout(() => inp.remove(), 60000); });
  if (!pick) return;
  let m;
  try { m = mapTopbar(yamlLite(decode(await pick.arrayBuffer()))); } catch (e) { toast(t('tbImpBad')); return; }
  if (!m.zones.length){ dialog(t('tbImport'), h('p', {text:t('tbImpEmpty', {file:pick.name})})); return; }
  const max = RADIO.topbarUnits(+scr().split('x')[0]), used = m.zones.reduce((n, z) => n + +z[1], 0);
  const list = h('ol', null, m.zones.map(f => h('li', {text:zoneLabel({f}) + ' — ' + t('tbW', {n:f[1]})})));
  const body = [h('p', {text:t('tbImpFound', {file:pick.name, n:m.zones.length})}), list, ...m.notes.map(n => h('p', {class:'hint', text:n}))];
  if (used > max) body.push(h('p', {class:'banner', text:t('zFullHint', {n:used, max})}));
  if (S.cfg.topbar && S.cfg.topbar.zones.length) body.push(h('p', {class:'hint', text:t('tbImpReplace')}));
  const r = await dialog(t('tbImport'), body, [{l:t('cancel'), v:null}, {l:t('impGo'), v:true, pri:true}]);
  if (!r) return;
  change(cc => { if (!cc.topbar) cc.topbar = U.newTopbar(); cc.topbar.zones = m.zones.map(f => ({f:f.slice(), pre:[], cm:''})); if (U.up(U.gval(cc, 'TOUCH')) !== 'ON') kvSet(cc.general, 'TOUCH', 'ON'); });
  S.view = 'topbar'; S.sel = null; refresh('all');
  toast(t('tbImpDone', {n:m.zones.length}));
}
function generalUI(){
  const c = S.cfg, gsec = c.general;
  const G = (k) => kvGet(gsec, k);
  const setG = (k, v, o) => change(cc => kvSet(cc.general, k, v), Object.assign({key:'g' + k}, o || {}));
  const reset = (k) => gsec.kv[k] ? h('button', {class:'reset', text:t('resetDefault'), on:{click:() => setG(k, '')}}) : null;
  const F = (label, k, control, help) => field(label, control, help, reset(k));
  const iss = (k) => issuesSlot(x => x.where.view === 'general' && x.where.key === k);
  const lang = U.lang(c);
  const out = [];
  out.push(card(t('genLang'), null,
    F(t('genLang'), 'LANGUAGE', h('select', {class:'sel', on:{change:(e) => setG('LANGUAGE', e.target.value)}}, U.LANGS.map(l => h('option', {value:l, selected:l === U.up(G('LANGUAGE') || 'EN'), text:LANG_NAMES[l] + ' (' + l + ')'}))), t('genLangHelp'))));
  const pp = U.splitList(G('PAGE_PREV') || ''), pn = U.splitList(G('PAGE_NEXT') || '');
  const counter = h('select', {class:'sel', on:{change:(e) => setG('PAGE_COUNTER_GV', e.target.value)}}, h('option', {value:'', text:'—'}), range(1, radioDef().gv).map(i => h('option', {value:i, selected:String(i) === G('PAGE_COUNTER_GV'), text:'GV' + i})));
  const inG = (k) => kvSetIn(gsec, k) && U.up(G(k)) !== U.up(String(U.GSPEC[k] && U.GSPEC[k].def !== undefined ? U.GSPEC[k].def : ''));
  out.push(card(t('genPages'), null, ...fold('gpages',
    F(t('prev'), 'PAGE_PREV', swListUI(pp, (l) => setG('PAGE_PREV', l.join(', ')), {auto:true, min0:true}), t('swHelpNav')), iss('PAGE_PREV'),
    F(t('next'), 'PAGE_NEXT', swListUI(pn, (l) => setG('PAGE_NEXT', l.join(', ')), {auto:true, min0:true})), iss('PAGE_NEXT'),
    ADV(t('counter'), inG('PAGE_COUNTER_GV'), F(t('counter'), 'PAGE_COUNTER_GV', counter, t('counterHelp'))))));
  const num = (k, lo, hi, step) => h('input', {class:'in short', type:'number', min:lo, max:hi, step, value:G(k) || U.GSPEC[k].def, on:{change:(e) => { const v = Math.min(hi, Math.max(lo, +e.target.value || 0)); setG(k, String(+v.toFixed(2))); }}});
  out.push(card(t('genAnn'), null, ...fold('gann',
    tog(t('annPage'), U.up(G('ANNOUNCE_PAGE') || 'YES') === 'YES', (on) => setG('ANNOUNCE_PAGE', on ? '' : 'NO')),
    ADV(t('annDelay'), inG('ANNOUNCE_DELAY'), F(t('annDelay'), 'ANNOUNCE_DELAY', num('ANNOUNCE_DELAY', 0, 5, 0.1))), ADV(t('annPageDelay'), inG('ANNOUNCE_PAGE_DELAY'), F(t('annPageDelay'), 'ANNOUNCE_PAGE_DELAY', num('ANNOUNCE_PAGE_DELAY', 0, 5, 0.1))), ADV(t('popupTime'), inG('POPUP_TIME'), F(t('popupTime'), 'POPUP_TIME', num('POPUP_TIME', 0.5, 10, 0.5))),
    F(t('muteSw'), 'MUTE', txt(G('MUTE'), {mono:true, ph:'SC-', onChange:(v) => setG('MUTE', v.trim())}), t('muteSwHelp')), iss('MUTE'),
    ADV(t('soundDir'), inG('SOUND_DIR') && U.up(G('SOUND_DIR')).replace(/\/$/, '') !== U.up('/SOUNDS/' + (U.LANG_DIR[lang] || 'en')), F(t('soundDir'), 'SOUND_DIR', txt(G('SOUND_DIR'), {mono:true, ph:'/SOUNDS/' + (U.LANG_DIR[lang] || 'en') + '/', onChange:(v) => setG('SOUND_DIR', v.trim())}), t('soundDirHelp', {dir:'/SOUNDS/' + (U.LANG_DIR[lang] || 'en') + '/'}))))));
  out.push(card(t('genStart'), null, seg([{v:'MEMORY', l:t('stMem')}, {v:'DEFAULT', l:t('stDef')}], U.up(G('STARTUP') || 'MEMORY'), (v) => setG('STARTUP', v === 'MEMORY' && !gsec.kv.STARTUP ? '' : v))));
  const et = h('input', {class:'in short', value:gsec.kv.EMPTY_TEXT ? G('EMPTY_TEXT') : '', placeholder:(U.LANG_TEXT[lang] || U.LANG_TEXT.EN).empty, maxlength:8, on:{change:(e) => setG('EMPTY_TEXT', e.target.value.toUpperCase().trim())}});
  out.push(card(t('genLook'), null, ...fold('glook',
    F(t('hl'), 'HIGHLIGHT', seg([{v:'FILL', l:t('hlFill')}, {v:'FRAME', l:t('hlFrame')}, {v:'NONE', l:t('hlNone')}], U.up(G('HIGHLIGHT') || 'FILL'), (v) => setG('HIGHLIGHT', v))),
    ADV(t('indStyle'), inG('INDICATOR_STYLE'), F(t('indStyle'), 'INDICATOR_STYLE', seg([{v:'FILL', l:t('hlFill')}, {v:'FRAME', l:t('hlFrame')}], U.up(G('INDICATOR_STYLE') || 'FILL'), (v) => setG('INDICATOR_STYLE', v)))),
    ADV(t('indMainL'), inG('GROUP_INDICATOR_MAIN'), tog(t('indMainL'), U.up(G('GROUP_INDICATOR_MAIN') || 'ON') !== 'OFF', (on) => setG('GROUP_INDICATOR_MAIN', on ? '' : 'OFF'))),
    ADV(t('shadow'), inG('SHADOW'), tog(t('shadow'), U.up(G('SHADOW') || 'YES') !== 'NO', (on) => setG('SHADOW', on ? '' : 'NO'))),
    ADV(t('emptyText'), !!gsec.kv.EMPTY_TEXT && U.up(G('EMPTY_TEXT')) !== U.up((U.LANG_TEXT[lang] || U.LANG_TEXT.EN).empty), F(t('emptyText'), 'EMPTY_TEXT', et, t('emptyHelp', {d:(U.LANG_TEXT[lang] || U.LANG_TEXT.EN).empty}))),
    ADV(t('ledOff'), inG('LED_OFF'), F(t('ledOff'), 'LED_OFF', colorPick(G('LED_OFF') || 'RM_BLUE', false, (v) => setG('LED_OFF', v)))))));
  /* touch mode */
  const touchOn = U.up(G('TOUCH') || 'OFF') === 'ON', rdef = radioDef();
  const tbody = [touchToggle()];
  if (rdef.touch !== true) tbody.push(h('p', {class:'hint', text:rdef.touch === false ? t('touchNoneHint') : t('touchUnknownHint')}));
  if (touchOn){
    tbody.push(tog(t('trimsL'), U.up(G('TRIMS') || 'OFF') === 'ON', (on) => setG('TRIMS', on ? 'ON' : ''), t('trimsHelp')));
    tbody.push(h('div', {class:'row'}, h('button', {class:'btn small', svg:SVG.topbar, text:t('tbEdit'), on:{click:() => { S.view = 'topbar'; S.sel = null; refresh('all'); }}})));
    tbody.push(h('div', {class:'help', text:t('touchSetup')}));
  }
  out.push(card(t('genTouch'), null, ...tbody, iss('TOUCH'), iss('TRIMS')));
  /* 6-position selector (TX16S MK II, T16, T18): the 6 positions are the buttons */
  const sixOn = isSix();
  if (rdef.six || sixOn){
    const sbody = [tog(t('sixL'), sixOn, (on) => change(cc => {
        kvSet(cc.general, 'SIXPOS', on ? '6POS' : '');
        if (on){ delete cc.general.kv.BUTTONS; delete cc.general.kv.LOCK_ARMED; delete cc.general.kv.LOCK_TOUCH; delete cc.general.kv.LOCK_TEXT; }
        else delete cc.general.kv.SIXPOS_APPLY;
      }, {key:'gSIX'}), t('sixHelp'))];
    if (sixOn){
      sbody.push(F(t('sixSrc'), 'SIXPOS', txt(G('SIXPOS'), {mono:true, upper:true, max:20, onInput:(v) => setG('SIXPOS', v.trim() || '6POS')}), t('sixSrcHelp')));
      sbody.push(F(t('sixApply'), 'SIXPOS_APPLY', txt(G('SIXPOS_APPLY'), {mono:true, ph:'SH_', onInput:(v) => setG('SIXPOS_APPLY', v.trim())}), t('sixApplyHelp')));
      sbody.push(h('div', {class:'help', text:t('sixLimit')}));
    }
    out.push(card(t('genSix'), null, ...sbody, iss('SIXPOS'), iss('SIXPOS_APPLY')));
  }
  /* lock */
  const armed = G('LOCK_ARMED');
  const lockBody = [tog(t('lockOnL'), !!armed, (on) => change(cc => { if (on){ kvSet(cc.general, 'LOCK_ARMED', 'CH5 > 50'); if (!cc.general.kv.LOCK_TOUCH) kvSet(cc.general, 'LOCK_TOUCH', 'L60'); } else { kvSet(cc.general, 'LOCK_ARMED', ''); kvSet(cc.general, 'LOCK_TOUCH', ''); kvSet(cc.general, 'LOCK_TEXT', ''); } }))];
  if (armed){
    const m = /^CH\s*(\d+)\s*([<>])\s*(-?\d+(?:\.\d+)?)$/i.exec(armed) || [0, 5, '>', 50];
    const ch = h('select', {class:'sel'}, range(1, 32).map(i => h('option', {value:i, selected:i === +m[1], text:'CH' + i})));
    const op = h('select', {class:'sel'}, ['>', '<'].map(x => h('option', {value:x, selected:x === m[2], text:x})));
    const th = h('input', {class:'in tiny', type:'number', min:-150, max:150, value:+m[3]});
    const upd = () => setG('LOCK_ARMED', 'CH' + ch.value + ' ' + op.value + ' ' + Math.round(Math.min(150, Math.max(-150, +th.value || 0))));
    for (const x of [ch, op, th]) x.addEventListener('change', upd);
    lockBody.push(field(t('lockCond'), h('div', {class:'row'}, ch, op, th, h('span', {text:'%'}))));
    const ltn = (G('LOCK_TOUCH') || '').replace(/^L0?/i, '');
    lockBody.push(ADV(t('lockTouch'), U.up(G('LOCK_TOUCH')) !== 'L60', F(t('lockTouch'), 'LOCK_TOUCH', h('select', {class:'sel', on:{change:(e) => setG('LOCK_TOUCH', e.target.value ? 'L' + e.target.value : '')}}, h('option', {value:'', text:'—'}), range(1, 64).map(i => h('option', {value:i, selected:String(i) === ltn, text:'L' + String(i).padStart(2, '0')}))), t('lockTouchHelp'))));
    lockBody.push(ADV(t('lockText'), inG('LOCK_TEXT') && U.up(G('LOCK_TEXT')) !== U.up((U.LANG_TEXT[lang] || U.LANG_TEXT.EN).lock), F(t('lockText'), 'LOCK_TEXT', h('input', {class:'in', maxlength:16, value:gsec.kv.LOCK_TEXT ? G('LOCK_TEXT') : '', placeholder:(U.LANG_TEXT[lang] || U.LANG_TEXT.EN).lock, on:{change:(e) => setG('LOCK_TEXT', e.target.value.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\x20-\x7E]/g, '').trim())}}), t('lockTextHelp'))));
    const lb = lockBtn();
    lockBody.push(h('p', {class:'hint', text:lb ? t('lockBtnAt', {w:(lb.key === 'footer' ? t('footer') : t('page') + ' ' + (+lb.key.slice(1) + 1)) + ' › SW' + lb.n}) : t('lockNeedBtn')}));
  }
  out.push(card(t('genLock'), null, ...fold('glock', lockBody), iss('LOCK_ARMED'), iss('LOCK_TOUCH'), iss('LOCK_TEXT')));
  /* buttons order */
  const bm = (G('BUTTONS') || 'SW1 SW2 SW3 SW4 SW5 SW6').split(/\s+/);
  const setButtons = async (v) => {
    const nb = v ? v.split(/\s+/).filter(x => x && x !== '-').length : 6;
    const secs = (cc) => [cc.footer, ...cc.pages].filter(Boolean);
    const hits = (cc) => { const o = []; for (const sec of secs(cc)) for (let n = nb + 1; n <= 6; n++){ const b = sec.btn[n]; if (b && b.kind !== 'none') o.push(n); } return o; };
    const hl = hits(S.cfg);
    const lockLeft = (cc) => secs(cc).some(sec => range(1, nb).some(n => { const b = sec.btn[n]; return b && b.kind === 'def' && opt(b, 'LOCK'); }));
    const dropLock = hl.length && G('LOCK_ARMED') && !lockLeft(S.cfg);
    if (hl.length){
      const sws = [...new Set(hl)].sort().map(n => 'SW' + n).join(', ');
      const r = await dialog(t('btnsDropQ', {n:nb}), [h('p', {text:t('btnsDropText', {sw:sws, k:hl.length})}), dropLock ? h('p', {text:t('btnsDropLock')}) : null].filter(Boolean), [{l:t('cancel'), v:null}, {l:t('btnsDropOk', {sw:sws}), v:'ok', pri:true}]);
      if (r !== 'ok'){ refresh('all'); return; }
    }
    change(cc => {
      kvSet(cc.general, 'BUTTONS', v);
      for (const sec of secs(cc)){
        for (let n = nb + 1; n <= 6; n++) if (sec.btn[n] && sec.btn[n].kind !== 'none') delete sec.btn[n];
        sec.groups = sec.groups.filter(g => { if (g.bad) return true; g.sws = g.sws.filter(n => n <= nb); return g.sws.length > 0; });
      }
      if (dropLock) for (const k of ['LOCK_ARMED', 'LOCK_TOUCH', 'LOCK_TEXT']) if (cc.general.kv[k]) kvSet(cc.general, k, '');
    }, {resetSim:true, key:'gBUTTONS'});
  };
  const presets = [{l:t('preset6'), v:''}, {l:t('preset4'), v:'SW1 SW2 SW3 SW4 - -'}, {l:t('presetSwap'), v:'SW4 SW5 SW6 SW1 SW2 SW3'}];
  out.push(card(t('genBtns'), null, ...fold('gbtns',
    h('div', {class:'row'}, presets.map(p => h('button', {class:'btn small', text:p.l, on:{click:() => setButtons(p.v)}}))),
    ADV(t('genBtns'), inG('BUTTONS'), h('div', {class:'row'}, range(0, 5).map(i => h('select', {class:'sel', 'aria-label':'#' + (i + 1), on:{change:(e) => { const a = bm.slice(); while (a.length < 6) a.push('-'); a[i] = e.target.value; setButtons(a.join(' ')); }}}, ['SW1', 'SW2', 'SW3', 'SW4', 'SW5', 'SW6', '-'].map(x => h('option', {value:x, selected:U.up(bm[i] || '-') === x, text:(i + 1) + ': ' + x})))))),
    h('div', {class:'help', text:t('btnsHelp')}), iss('BUTTONS'))));
  if (gsec.unknown.length) out.push(unknownCard(gsec));
  out.push(issuesSlot(x => x.where.view === 'general' && !x.where.key));
  return out;
}
function unknownCard(sec){
  return card(t('unknownLines'), null, h('p', {class:'help', text:t('unknownHelp')}),
    sec.unknown.filter(u => !u.dupHeader).map(u => h('div', {class:'outrow'}, h('span', {class:'what', text:'?'}), h('code', {text:u.raw}), h('button', {class:'btn small ghost', svg:SVG.trash, 'aria-label':t('remove'), on:{click:() => change(() => { const i = sec.unknown.indexOf(u); if (i >= 0) sec.unknown.splice(i, 1); })}}))));
}
/* why the preview does not show what this tab sets: the Footer switch alone shows or hides the menu */
function footNote(when){ return h('p', {class:'help footnote', 'data-footnote':String(when), hidden:S.footerShow !== when ? '' : null, text:t(when ? 'stHidden' : 'footHidden')}); }
function footerCard(){
  const c = S.cfg, f = c.footer;
  const body = [tog(t('footerOn'), !!f, (on) => { change(cc => { cc.footer = on ? U.newFooter() : null; }, {resetSim:true}); S.sel = null; testFooter(on); }, t('footerHelp'))];
  if (f){
    const sw = U.splitList(kvGet(f, 'SWITCH') || 'SF_');
    body.push(field(t('fSwitch'), swListUI(sw, (l) => change(cc => kvSet(cc.footer, 'SWITCH', l.join(', '))), {min0:false}), t('fSwitchHelp')));
    const n = U.nButtons(c), cur = U.cols(f, 3);
    body.push(field(t('perRow'), seg([1, 2, 3, 4, 5, 6].filter(x => x <= n).map(x => ({v:x, l:String(x), disabled:Math.ceil(n / x) > 2})), cur, (x) => change(cc => kvSet(cc.footer, 'MAX_COLUMNS', x)))));
    body.push(ADV(t('momTime'), kvSetIn(f, 'MOMENTARY_TIME') && +kvGet(f, 'MOMENTARY_TIME') !== 0.3, field(t('momTime'), h('input', {class:'in short', type:'number', min:0.1, max:5, step:0.1, value:kvGet(f, 'MOMENTARY_TIME') || 0.3, on:{change:(e) => change(cc => kvSet(cc.footer, 'MOMENTARY_TIME', String(+Math.min(5, Math.max(0.1, +e.target.value || 0.3)).toFixed(2))))}}))));
    if (f.unknown.length) body.push(unknownCard(f));
    body.push(issuesSlot(x => x.where.view === 'footer' && !x.where.sw));
  }
  if (f) body.unshift(footNote(false)); return card(t('footerCard'), null, ...fold('footer', body));
}
/* status table */
function statusUI(){
  const c = S.cfg, s = c.status, out = [];
  const body = [tog(t('statusOn'), !!s, (on) => { change(cc => { if (on){ cc.status = U.newStatus(); kvSet(cc.status, 'CELLS', 3); kvSet(cc.status, 'MAX_COLUMNS', 3); cc.status.cells[1] = {ch:5, pre:[], cm:'', vals:[{v:'0', ann:'', txt:'DISARMED', disp:'NONE', color:'', blink:'', x:[], pre:[], cm:''}, {v:'100', ann:'', txt:'ARMED', disp:'FILL', color:'RED', blink:'YES', x:[], pre:[], cm:''}]}; } else cc.status = null; }, {resetSim:true}); S.sel = on ? {kind:'st', n:1} : null; refresh('all'); }, t('statusHelp'))];
  if (s){
    const cells = U.intIn(kvGet(s, 'CELLS'), 1, 12, 6), cl = U.intIn(kvGet(s, 'MAX_COLUMNS'), 1, 12, 3);
    body.push(field(t('cells'), stepper(cells, 1, 12, (v) => change(cc => { kvSet(cc.status, 'CELLS', v); for (const k of Object.keys(cc.status.cells)) if (+k > v && !cc.status.cells[k].vals.length && cc.status.cells[k].ch === undefined) delete cc.status.cells[k]; }), t('cells'))));
    body.push(field(t('cellsPerRow'), stepper(cl, 1, 12, (v) => change(cc => kvSet(cc.status, 'MAX_COLUMNS', v)), t('cellsPerRow'))));
    const grid = h('div', {class:'cellgrid', style:'--c:' + Math.min(cl, 6)});
    for (let k = 1; k <= Math.max(cells, ...Object.keys(s.cells).map(Number)); k++){
      const cell = s.cells[k];
      grid.append(h('button', {class:(S.sel && S.sel.kind === 'st' && S.sel.n === k ? 'on' : '') + (cell && cell.ch !== undefined ? '' : ' empty'), text:'ST' + k + (cell && cell.ch !== undefined ? ' · CH' + cell.ch : ''), on:{click:() => { S.sel = {kind:'st', n:k}; refresh('all'); }}}));
    }
    body.push(grid);
    if (s.unknown.length) body.push(unknownCard(s));
    body.push(issuesSlot(x => x.where.view === 'status' && !x.where.cell && !x.where.tele));
  }
  if (c.footer && s) body.unshift(footNote(true)); out.push(card(t('statusCard'), null, ...body));
  if (s && S.sel && S.sel.kind === 'st') out.push(cellCard(S.sel.n));
  out.push(...TELEUI.cards());
  return out;
}
function cellCard(n){
  const c = S.cfg, s = c.status, cell = s.cells[n];
  const C = () => S.cfg.status.cells[n];
  /* the telemetry check of the channel follows the values of its cell */
  const synced = (fn) => (cc) => { const was = U.teleWas(cc, n); fn(cc); U.teleSync(cc, n, was); };
  const chSel = h('select', {class:'sel', on:{change:(e) => { const v = e.target.value; change(synced(cc => { if (!v){ delete cc.status.cells[n]; return; } const ce = cc.status.cells[n] || (cc.status.cells[n] = {pre:[], cm:'', vals:[]}); ce.ch = +v; if (!ce.vals.length) ce.vals.push({v:'0', ann:'', txt:'CH' + v, disp:'NONE', color:'', blink:'', x:[], pre:[], cm:''}); for (const x of ce.vals) delete x.beforeCh; }), {resetSim:true}); }}},
    h('option', {value:'', text:t('noChannel')}), range(1, 32).map(i => h('option', {value:i, selected:cell && cell.ch === i, text:'CH' + i})));
  const body = [field(t('channel'), chSel)];
  if (cell && cell.ch !== undefined){
    const rows = cell.vals.map((v, i) => {
      const V = () => C().vals[i];
      const ch = (fn, key) => change(synced(() => fn(V())), key ? {key:'st' + n + key + i, keepInsp:true} : undefined);
      const val = h('input', {class:'in tiny', type:'number', min:-150, max:150, value:U.isNum(v.v) ? +v.v : 0, 'aria-label':t('value'), on:{change:(e) => ch(x => { x.v = String(Math.round(Math.min(150, Math.max(-150, +e.target.value || 0)))); })}});
      const tx = txt(v.txt, {upper:true, max:8, aria:t('text'), ph:U.up(v.ann).slice(0, 8), onInput:(x) => ch(q => { q.txt = x.trim(); }, 't')});
      const an = txt(v.ann, {mono:true, aria:t('cellName'), ph:'-', onInput:(x) => ch(q => { q.ann = x.trim(); }, 'a')});
      const bl = v.blink || 'NO';
      const blinkSel = h('select', {class:'sel', 'aria-label':t('blink'), on:{change:(e) => ch(q => { q.blink = e.target.value === 'NO' ? '' : e.target.value; })}},
        [['NO', t('blinkNo')], ['YES', t('blinkYes') + ' (0.5/0.5)'], ['0.7/0.3', '0.7/0.3'], ['0.3/0.3', '0.3/0.3'], ['1/1', '1/1']].concat(/^\d/.test(bl) && !['0.7/0.3', '0.3/0.3', '1/1'].includes(bl) ? [[bl, bl]] : []).map(([k, l]) => h('option', {value:k, selected:k === bl, text:l})));
      return h('div', {class:'valrow'},
        h('div', {class:'vhead'}, h('label', null, h('span', {text:t('value')}), val), h('button', {class:'btn small', text:t('showValue'), on:{click:() => { simEnsure(); S.sim.st[n] = +v.v; drawMain(); renderSim(); }}}), h('span', {class:'grow'}),
          h('button', {class:'btn small ghost', svg:SVG.trash, 'aria-label':t('remove'), on:{click:() => change(synced(() => { C().vals.splice(i, 1); }))}})),
        field(t('text'), tx), field(t('cellName'), an, t('cellNameHelp')),
        field(t('disp'), seg([{v:'NONE', l:t('dNone')}, {v:'FRAME', l:t('dFrame')}, {v:'FILL', l:t('dFill')}], v.disp || 'NONE', (d) => ch(q => { q.disp = d; if (d !== 'NONE' && !q.color) q.color = 'RED'; if (d === 'NONE'){ q.blink = ''; } }))),
        (v.disp === 'FILL' || v.disp === 'FRAME') ? field(t('colorOn'), colorPick(v.color, false, (col) => ch(q => { q.color = col; }))) : null,
        (v.disp === 'FILL' || v.disp === 'FRAME') ? field(t('blink'), blinkSel) : null);
    });
    body.push(field(t('values'), h('div', {class:'vals'}, rows), t('valuesHelp')));
    if (cell.vals.length < 12) body.push(h('button', {class:'btn small', svg:SVG.plus, on:{click:() => change(synced(() => { const ce = C(); const used = ce.vals.map(x => +x.v); let nv = 100; for (const cand of [100, -100, 0, 50, -50, 150, -150]) if (!used.includes(cand)){ nv = cand; break; } ce.vals.push({v:String(nv), ann:'', txt:'', disp:'NONE', color:'', blink:'', x:[], pre:[], cm:''}); }))}}, t('addValue')));
    body.push(TELEUI.inCell(cell.ch));
    body.push(ADV(t('note'), false, field(t('note'), txt((cell.cm || '').replace(/^#\s?/, ''), {onInput:(v) => change(() => { C().cm = v.trim() ? '# ' + v.trim() : ''; }, {key:'stcm' + n, keepInsp:true})}), t('noteHelp'))));
  }
  if (cell && cell.ch !== undefined){
    const chn = cell.ch, auto = chSrc.map && chSrc.map[chn] || '';
    const inp = h('input', {class:'in swname', maxlength:2, value:swManual(chn), placeholder:auto.length <= 2 ? auto || '—' : '—', 'aria-label':t('swManual'), title:t('swManualHelp', {auto:auto || '—'}), spellcheck:'false', autocomplete:'off',
      on:{input:(e) => { const v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 2); e.target.value = v; e.target.classList.toggle('bad', v.length === 1); if (v.length !== 1){ setSwManual(chn, v); if (S.mode === 'test') renderSim(); } }}});
    return h('section', {class:'card'}, h('h2', null, t('cellCard', {n}), h('span', {class:'swhead'}, inp, h('span', {class:'sub', text:'CH' + chn}))),
      h('div', {class:'body'}, issuesSlot(x => x.where.view === 'status' && x.where.cell === n), ...fold('cell', body)));
  }
  return card(t('cellCard', {n}), '', issuesSlot(x => x.where.view === 'status' && x.where.cell === n), ...body);
}
/* ---------- telemetry confirmation: the test (simulated drone, played by tele.js as the script does), the marks of the
   preview, and the settings on the Status page ---------- */
const TELEUI = (() => {
const T = {eng:null, key:'', on:true, no:new Set(), have:new Map(), timer:0, first:0, open:0};
const teleCfg = () => { const r = S.cfg && S.cfg.tele && S.text ? radioOf(scr()) : null;   /* a file being opened is not read yet */
  return r && !r.err && r.cfg.tele && r.cfg.tele.list.length ? r.cfg : null; };
/* value of a channel in %, from the model under test, else from the status cells */
function chanOf(ch){
  if (linked()) return Test.outs()[ch - 1] / 10.24;
  const c = S.cfg, k = c.status && Object.keys(c.status.cells).find(x => c.status.cells[x].ch === ch); if (k && S.sim && S.sim.st[k] !== undefined) return S.sim.st[k];
  const a = armSpec(); return a && a.ch === ch ? armValue({vals:[]}, a, S.armed) : undefined;
}
const active = () => !!S.cfg && !!S.sim && !!teleCfg() && (MV.on ? MV.state.sec === 'test' && linked() : S.mode === 'test' && !$('#app').hidden);
/* the engine of the test, made again when the section changes; which own announcements exist is looked up once */
function engine(){
  const cfg = teleCfg(); if (!cfg){ T.eng = null; T.key = ''; return null; }
  const key = JSON.stringify([S.cfg.tele.kv, S.cfg.tele.rows.map(r => [r.ch, r.src, r.snd, r.delay, r.vals.map(v => [v.v, v.test])]), U.soundDir(S.cfg)]);
  if (T.eng && T.key === key) return T.eng;
  T.key = key; T.have.clear(); T.first = now(); const te = cfg.tele;
  for (const n of [te.snd, ...te.list.map(c => c.snd)]) if (n && !T.have.has(n)){ T.have.set(n, true); if (Struct.ok()) Struct.file(sndPath(n)).then(f => T.have.set(n, !!f)).catch(() => {}); }
  T.eng = TELE.create(te, {chan:chanOf, rssi:() => T.on ? 90 : 0, sensor:() => T.on ? ['', true] : null, force:(c) => T.no.has(c.ch) ? -1 : 1, own:(c) => T.have.get(c.snd) !== false, say:sayFail});
  return T.eng;
}
const now = () => Math.round(Date.now() / 100) * 10;
/* own announcement, else the common one, else the one shipped with the script: as the radio does */
async function sayFail(own){
  const te = teleCfg(), name = own || (te && te.tele.snd && T.have.get(te.tele.snd) !== false ? te.tele.snd : '');
  if (name){ say('tele' + name, sndPath(name), undefined, 0); return; }
  const d = await shipped(); if (d) say('tele', '@telfail', undefined, 0, d);
}
async function shipped(){ const p = await swPackage(); return p && (p['/SCRIPTS/SWPAGE/LANG/' + U.lang(S.cfg) + '/telfail.wav'] || p['/SCRIPTS/SWPAGE/LANG/EN/telfail.wav']) || null; }
async function playShipped(){ const d = await shipped(); if (d) playBytes(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength)); }
function tick(){
  if (!active()){ clearInterval(T.timer); T.timer = 0; T.eng = null; T.key = ''; return; }
  const e = engine(); if (e && e.cycle(now())) changed();
}
/* called whenever the test may have started: does nothing while it already runs */
function run(){ if (T.timer || !active()) return; T.timer = setInterval(tick, 100); tick(); }
function changed(){ paintBar(); if (MV.on) MV.paintLive(); else drawMain(); }
/* marks to draw: those of the test; while editing, a tick on each cell whose state is checked, to show the place it takes */
function marks(){
  const cfg = teleCfg(); if (!cfg) return 0;
  if (MV.on ? MV.state.sec === 'test' : S.mode === 'test') return T.eng ? T.eng.marks : 0;
  let m = 0, x = 1; for (const c of cfg.tele.list){ const q0 = U.teleCells(S.cfg, c.ch)[0], n0 = q0 && Object.keys(S.cfg.status.cells).find(k2 => S.cfg.status.cells[k2] === q0), v = q0 ? (S.sim && S.sim.st[n0] !== undefined ? S.sim.st[n0] : +q0.vals[0].v) : undefined; let k = null, dm; for (const q of c.vals){ const d = Math.abs(q.v - (v === undefined ? 0 : v)); if (dm === undefined || d < dm){ dm = d; k = q; } } if (k && k.q) m += x; x *= 4; }
  return m;
}
function reset(){ T.on = true; T.no.clear(); T.eng = null; T.key = ''; }

/* ---------- the simulated drone, under the status cells of the test ---------- */
const valText = (ch, v) => { const x = U.teleCells(S.cfg, ch).flatMap(q => q.vals).find(q => +q.v === +v); return x ? U.up(x.txt || x.ann || '') : ''; };
const nearText = (ch) => { const v = chanOf(ch), c = U.teleCells(S.cfg, ch)[0], n = c && v !== undefined ? U.nearestVal(c, v) : null; return n ? U.up(n.txt || n.ann || '') : ''; };
function bar(){
  const cfg = teleCfg(); if (!cfg) return null;
  const rows = cfg.tele.list.filter(c => c.vals.some(v => v.q));
  return h('div', {class:'telebar'}, h('p', {class:'stcap', text:t('teSimCap')}),
    h('div', {class:'telerow'}, seg([{v:1, l:t('teSimOn')}, {v:0, l:t('teSimOff')}], T.on ? 1 : 0, (v) => { T.on = !!v; tick(); for (const b of document.querySelectorAll('.telebar')) b.replaceWith(bar()); paintBar(); }, t('teSimCap'))),
    h('div', {class:'telerow'}, T.on ? rows.map(c => h('button', {class:'telechip', 'data-tele':c.ch, 'aria-pressed':String(T.no.has(c.ch)), title:t('teSimTip'), on:{click:() => { if (T.no.has(c.ch)) T.no.delete(c.ch); else T.no.add(c.ch); tick(); paintBar(); }}}, h('i', {class:'temk'}), stack('b', chTexts(c.ch)), stack('span', [t('teSimYes'), t('teSimNo')]))) : null));
}
/* one place for several texts, as wide as the widest: nothing moves when the text changes */
const stack = (tag, list) => h(tag, {class:'testack'}, list.map(x => h('span', {text:x})));
const show = (e, x) => { for (const k of e.children) k.classList.toggle('on', k.textContent === x); };
const chTexts = (ch) => { const l = [...new Set(U.teleCells(S.cfg, ch).flatMap(x => x.vals.map(v => U.up(v.txt || v.ann || ''))).filter(Boolean))]; return l.length ? l : ['CH' + ch]; };
function paintBar(){
  for (const b of document.querySelectorAll('.telebar [data-tele]')){
    const ch = +b.dataset.tele, m = T.eng ? T.eng.mark(ch) : 0, no = T.no.has(ch), st = m === 1 ? 'ok' : m === 2 ? 'ko' : no ? 'wait' : 'none', tx = nearText(ch);
    b.setAttribute('aria-pressed', String(no)); b.className = 'telechip ' + st; b.children[0].textContent = m === 1 ? '✓' : m === 2 ? '✗' : no && T.eng && T.eng.wait ? '…' : '–';
    show(b.children[1], tx || 'CH' + ch); show(b.children[2], t(no ? 'teSimNo' : 'teSimYes'));
    b.setAttribute('aria-label', (tx || 'CH' + ch) + ' : ' + t(no ? 'teSimNo' : 'teSimYes'));
  }
}

/* ---------- settings ---------- */
const row = (ch) => S.cfg.tele && S.cfg.tele.rows.find(r => r.ch === ch);
const CHOICES = [['', 'teNo'], ['ARMED', 'teArmed'], ['DISARMED', 'teDisarmed'], ['IS ANGL STAB', 'teAngl'], ['IS HOR', 'teHor'], ['IS ACRO AIR', 'teAcro'], ['IS AIR', 'teAir'], ['IS ACRO', 'teNoAir'], ['IS RTH', 'teRth'],
  ['IS ALTH AH', 'teAlth'], ['IS POSH HOLD LOTR', 'tePosh'], ['IS MANU PASS', 'teManu'], ['IS TURT', 'teTurt']];
/* sensors of the model of the set (null: no model) */
function sensors(){ const m = MV.getSet(); if (!m) return null; try { return [...new Set(Object.values(MODEL.read(m.text).tel).map(x => String(x.label || '')).filter(Boolean))]; } catch (e) { return null; } }
const isLink = (s) => U.LINK_SENSORS.includes(s);
const chLabel = (ch) => { const l = [...new Set(U.teleCells(S.cfg, ch).flatMap(x => x.vals.map(v => U.up(v.txt || v.ann))).filter(Boolean))].slice(0, 3).join(' / '); return 'CH' + ch + (l ? ' · ' + l : ''); };
const setTe = (fn, key) => change((cc) => fn(cc.tele, cc), key ? {key:'te' + key, keepInsp:true} : undefined);
function watchCh(ch, on){
  change(cc => { if (on){ if (!cc.tele){ cc.tele = U.newTele(); cc.tele.kv.FAIL_DELAY = {key:'FAIL_DELAY', v:U.TELE_DELAY, pre:[], cm:''}; } if (!cc.tele.rows.some(r => r.ch === ch)) cc.tele.rows.push(U.teleRow(cc, ch)); } else if (cc.tele) cc.tele.rows = cc.tele.rows.filter(r => r.ch !== ch); });
}
const delayIn = (v, on) => h('span', {class:'row'}, h('input', {class:'in tiny', type:'number', min:0.5, max:20, step:0.5, value:U.isNum(v) ? +v : 3, 'aria-label':t('teDelay'), on:{change:(e) => { const x = Math.min(20, Math.max(0.5, Math.round((+String(e.target.value).replace(',', '.') || 3) * 10) / 10)); e.target.value = x; on(String(x)); }}}), h('span', {text:t('teSec')}));
const soundIn = (v, key, set) => { const st = h('div', {class:'help'}); if (v) sndStatus(st, v); const inp = txt(v, {mono:true, aria:t('ann'), ph:'-', onInput:(x) => { set(x.trim(), key); }});
  return h('div', {class:'f'}, h('div', {class:'row nowrap'}, inp, playBtn(() => inp.value.trim() ? sndPath(inp.value.trim()) : null)), st, h('div', {class:'row'}, h('button', {class:'btn small', disabled:!Struct.ok(), title:Struct.ok() ? t('sndPickTip') : t('sndPickNoStruct'), on:{click:() => pickSound((x) => set(x), v)}}, t('sndPick')), VOX.button((x) => set(x), () => v))); };
/* everything about one watched channel */
function form(ch){ const was = HREF; HREF = 'tele'; try { return form0(ch); } finally { HREF = was; } }
function form0(ch){
  const r = row(ch), R = () => row(ch), te = S.cfg.tele, kind = U.teleKind(S.cfg, ch), known = sensors(), cells = U.teleCells(S.cfg, ch), out = [];
  const list = [...new Set(['FM', ...(known || []), r.src].filter(Boolean))], txtSen = r.src === 'FM' || !known || !known.includes(r.src);
  out.push(ADV(t('teSensor'), r.src !== 'FM', field(t('teSensor'), h('select', {class:'sel', 'data-te':'sensor', on:{change:(e) => { const v = e.target.value; let n = 0; setTe(() => { R().src = v; for (const q of R().vals) if (!U.teleFits(v, q.test, known)){ q.test = ''; n++; } }); if (n) toast(t('teCleared', {n})); }}},
    [list.filter(s => !isLink(s)), list.filter(isLink)].map((l, i) => { const o = l.map(s => h('option', {value:s, selected:s === r.src, text:s === 'FM' ? t('teFM') : s + (known && !known.includes(s) ? ' ' + t('teSenNo') : '')})); return i && o.length ? h('optgroup', {label:t('teLinkGrp')}, o) : o; })), t('teSensorHelp'))));
  if (isLink(r.src)) out.push(h('p', {class:'hint warn', 'data-te':'link', text:t('teLink', {s:r.src})}));
  if (r.src === 'FM' && known && !known.includes('FM')) out.push(h('p', {class:'help', text:t('teFmAdd')}));
  const rows = r.vals.map((v, i) => {
    const V = () => R().vals[i], x = U.telTest(v.test), num = !txtSen || (x && (x.op === '>' || x.op === '<')), std = CHOICES.some(q => q[0] === (v.test || '')), nm = valText(ch, v.v), misfit = !U.teleFits(r.src, v.test, known);
    const pick = h('select', {class:'sel', 'data-te':'test', 'aria-label':t('teExpect') + ' ' + (nm || v.v), on:{change:(e) => { const z = e.target.value; setTe(() => { V().test = z === '*' ? (num ? '> 0' : 'IS X') : z; }); }}},
      (num ? [['', 'teNo']] : CHOICES).map(([k, l]) => h('option', {value:k, selected:k === (v.test || ''), text:t(l)})), h('option', {value:'*', selected:!std || (num && !!v.test), text:t(num ? 'teNumb' : 'teOther')}));
    const own = !std || (num && v.test) ? txt(v.test, {mono:true, aria:t('teTest'), onInput:(z) => setTe(() => { V().test = z.trim(); }, 't' + ch + '_' + i)}) : null;
    return h('div', {class:'teval'}, cells.length ? h('b', null, nm || '—', h('small', {text:' ' + (+v.v) + ' %'})) : h('label', null, h('input', {class:'in tiny', type:'number', min:-150, max:150, value:U.isNum(v.v) ? +v.v : 0, 'aria-label':t('value'), on:{change:(e) => { const z = String(Math.round(Math.min(150, Math.max(-150, +e.target.value || 0)))); setTe(() => { V().v = z; }); }}}), ' %'),
      h('div', {class:'f'}, pick, own ? h('div', {class:'f'}, own, h('div', {class:'help', text:t('teTestHelp')})) : null, misfit ? h('div', {class:'hint warn', text:t(r.src === 'FM' ? 'teMisText' : 'teMisNum', {s:r.src})}) : null),
      !cells.length || !nm ? h('button', {class:'btn small ghost', svg:SVG.trash, 'aria-label':t('remove'), on:{click:() => setTe(() => { R().vals.splice(i, 1); })}}) : null);
  });
  if (!cells.length && r.vals.length < 12) rows.push(h('button', {class:'btn small', svg:SVG.plus, on:{click:() => setTe(() => { const used = R().vals.map(q => +q.v), nv = [100, -100, 0, 50, -50, 150, -150, 25, 75, -25, -75, 10].find(q => !used.includes(q)); R().vals.push({v:String(nv === undefined ? 1 : nv), test:'', pre:[], cm:''}); })}}, t('addValue')));
  out.push(field(t('teExpect'), h('div', {class:'tevals'}, rows), t('teExpectHelp')));
  if (r.src === 'FM') out.push(h('p', {class:'help', text:t(kind === 'arm' ? 'teKnowArm' : kind === 'mode' ? 'teKnowMode' : kind === 'air' ? 'teKnowAir' : 'teKnowNone')}));
  const dfS = te.kv.FAIL_SOUND && te.kv.FAIL_SOUND.v.trim(), dfD = te.kv.FAIL_DELAY ? te.kv.FAIL_DELAY.v.trim() : '3';
  out.push(ADV(t('teAnn'), !!r.snd, field(t('teAnn'), h('div', {class:'f'}, seg([{v:0, l:t('teCommon')}, {v:1, l:t('teOwn')}], r.snd ? 1 : T.own === ch ? 1 : 0, (v) => { T.own = v ? ch : 0; if (v){ refresh('all'); return; } setTe(() => { R().snd = ''; }); }, t('teAnn')),
    r.snd || T.own === ch ? soundIn(r.snd, 's' + ch, (v, k) => { T.own = ch; setTe(() => { R().snd = v; }, k); }) : h('div', {class:'help', text:dfS && dfS !== '-' ? dfS + '.wav' : t('teShipped')})), t('teAnnHelp'))));
  out.push(ADV(t('teDelay'), !!r.delay, field(t('teDelay'), h('div', {class:'f'}, seg([{v:0, l:t('teCommonD', {n:num1(dfD)})}, {v:1, l:t('teOwnD')}], r.delay ? 1 : 0, (v) => setTe(() => { R().delay = v ? dfD : ''; }), t('teDelay')), r.delay ? delayIn(r.delay, (v) => setTe(() => { R().delay = v; })) : null), t('teDelayHelp'))));
  out.push(issuesSlot(x => x.where.view === 'status' && x.where.tele === ch));
  return h('div', {class:'teform', 'data-tech':ch}, fold('te' + ch, out));
}
const num1 = (v) => U.isNum(v) ? I18N.dec(+v) : '?';
/* the settings common to every channel, and the list of the channels watched, shown on the screen or not */
function cards(){ const was = HREF; HREF = 'tele'; try { return cards0(); } finally { HREF = was; } }
function cards0(){
  const c = S.cfg, te = c.tele, known = sensors(), body = [tog(t('teOn'), !!te, (on) => { change(cc => { cc.tele = on ? U.teleStart(cc) : null; }); T.open = 0; }, t('teHelp'))];
  if (te){
    body.push(h('p', {class:'telegend'}, h('span', null, h('i', {class:'temk ok', text:'✓'}), t('teLegOk')), h('span', null, h('i', {class:'temk ko', text:'✗'}), t('teLegKo'))));
    const kvs = (k, v) => setTe(q => { if (v) q.kv[k] = Object.assign({key:k, pre:[], cm:''}, q.kv[k], {v}); else delete q.kv[k]; }), fs = te.kv.FAIL_SOUND ? te.kv.FAIL_SOUND.v.trim().replace(/^-$/, '') : '';
    body.push(field(t('teAnnAll'), h('div', {class:'f'}, seg([{v:0, l:t('teShippedB')}, {v:1, l:t('teMine')}], fs || T.own === -1 ? 1 : 0, (v) => { T.own = v ? -1 : 0; if (v){ refresh('all'); return; } kvs('FAIL_SOUND', ''); }, t('teAnnAll')),
      fs || T.own === -1 ? soundIn(fs, 'all', (v, k) => { T.own = -1; setTe(q => { if (v) q.kv.FAIL_SOUND = Object.assign({key:'FAIL_SOUND', pre:[], cm:''}, q.kv.FAIL_SOUND, {v}); else delete q.kv.FAIL_SOUND; }, k); }) : h('div', {class:'row'}, h('button', {class:'btn small', id:'tePlay', svg:ICONS.svg('PLAY', 'ON'), on:{click:playShipped}}, t('teListen')))), t('teAnnAllHelp')));
    body.push(field(t('teDelayAll'), delayIn(te.kv.FAIL_DELAY ? te.kv.FAIL_DELAY.v : '3', (v) => kvs('FAIL_DELAY', v)), t('teDelayAllHelp')));
    const sel = S.sel && S.sel.kind === 'st' && c.status && c.status.cells[S.sel.n] ? c.status.cells[S.sel.n].ch : 0;
    const items = te.rows.map(r => { const open = T.open === r.ch && r.ch !== sel, bad = S.issues.some(i => i.where.tele === r.ch), n = r.vals.filter(v => { const x = U.telTest(v.test); return x && x.op && U.teleFits(r.src, v.test, known); }).length;
      return h('div', {class:'teitem' + (open ? ' open' : '')}, h('div', {class:'tehead'}, h('button', {class:'tename', 'data-teopen':r.ch, 'aria-expanded':String(open), on:{click:() => { T.open = open ? 0 : r.ch; if (r.ch === sel){ T.open = r.ch; S.sel = null; } refresh('all'); }}}, h('b', {text:chLabel(r.ch)}), h('small', {class:bad ? 'warn' : '', text:t(n ? 'teRowN' : 'teRow0', {s:r.src, n, m:r.vals.length}) + (r.ch === sel ? ' · ' + t('teAbove') : '') + (U.teleCells(c, r.ch).length ? '' : ' · ' + t('teHidden'))})),
        h('button', {class:'btn small ghost', svg:SVG.trash, 'aria-label':t('remove') + ' CH' + r.ch, 'data-tedel':r.ch, on:{click:() => watchCh(r.ch, false)}})), open ? form(r.ch) : null); });
    const free = range(1, 32).filter(k => !row(k)), named = free.filter(k => U.teleCells(c, k).length || (armSpec() || {}).ch === k);
    body.push(field(t('teList'), h('div', {class:'telist'}, items.length ? items : h('p', {class:'help', text:t('teEmpty')}),
      te.rows.length < 12 ? h('select', {class:'sel', id:'teAdd', 'aria-label':t('teAdd'), on:{change:(e) => { const ch = +e.target.value; if (!ch) return; T.open = ch; watchCh(ch, true); }}}, h('option', {value:'', text:t('teAdd')}), named.concat(free.filter(k => !named.includes(k))).map(k => h('option', {value:k, text:chLabel(k)}))) : null), t('teListHelp')));
    if (te.unknown.length) body.push(unknownCard(te));
    body.push(issuesSlot(x => x.where.view === 'status' && x.where.tele === true));
  }
  return [h('section', {class:'card', id:'teCard'}, h('h2', null, t('teCard')), h('div', {class:'body'}, body))];
}
/* in the card of a status cell: the check of its channel */
function inCell(ch){
  const r = row(ch);
  return h('div', {class:'tecell'}, tog(t('teCellOn', {ch}), !!r, (on) => watchCh(ch, on), t('teCellHelp')), r ? form(ch) : null);
}
return {run, tick, marks, bar, paintBar, cards, inCell, reset, state:T, stop(){ clearInterval(T.timer); T.timer = 0; T.eng = null; T.key = ''; }};
})();
/* text view (center) */
function renderTextView(){
  const box = $('#textview'); if (!box) return;
  const ta = h('textarea', {class:'in mono', spellcheck:'false', 'aria-label':t('fileText'), value:U.serialize(S.cfg)});
  ta.value = U.serialize(S.cfg);
  box.replaceChildren(h('div', {class:'row'},
    h('button', {class:'btn pri', text:t('apply'), on:{click:() => { change(cc => { const nc = U.parse(ta.value); for (const k of Object.keys(cc)) delete cc[k]; Object.assign(cc, nc); }, {resetSim:true}); fixView(); refresh('all'); toast(S.issues.some(i => i.sev === 'error') ? t('applyErr') : '✓'); }}}),
    h('button', {class:'btn', svg:SVG.copy, on:{click:async () => { try { await navigator.clipboard.writeText(ta.value); toast(t('copied')); } catch (e) { ta.select(); } }}}, t('copy')),
    h('span', {class:'help', text:U.utf8len(ta.value) + ' / 32768 o'})), ta);
}

/* issues drawer */
function whereLabel(w){
  if (w.view === 'page') return t('page') + ' ' + (w.page + 1) + (S.cfg.pages[w.page] ? ' ' + t('quoted', {s:kvGet(S.cfg.pages[w.page], 'NAME')}) : '') + (w.sw ? ' › SW' + w.sw : '');
  if (w.view === 'status') return t('where_status') + (w.cell ? ' › S' + w.cell : '') + (w.tele ? ' › ' + t('teCard') + (w.tele === true ? '' : ', CH' + w.tele) : '');
  return t('where_' + w.view) + (w.sw ? ' › SW' + w.sw : '') + (w.key ? ' › ' + w.key : '');
}
function goTo(w){
  if (MV.on){ if (MV.guard()) return; MV.close(); }   /* asked from the check panel over the Model page */
  S.view = w.view === 'text' ? 'text' : w.view; S.sel = null;
  if (w.view === 'page'){ S.page = Math.max(0, w.page); }
  if (w.sw) S.sel = {kind:'btn', n:w.sw}; else if (w.group !== undefined) S.sel = {kind:'grp', gi:w.group};
  if (w.cell) S.sel = {kind:'st', n:w.cell};
  if (w.tele) TELEUI.state.open = w.tele === true ? 0 : w.tele;
  S.mode = 'edit'; advAll = true; showViewPanes(); refresh('all'); advAll = false;
  if (w.tele){ const x = $('#teCard'); if (x) x.scrollIntoView({block:'nearest'}); }
  if (window.innerWidth < 1000) setTimeout(() => $('#insp').scrollIntoView({behavior:'smooth'}), 60);
}
function renderIssues(){
  const box = $('#drawerBody'); box.replaceChildren();
  $('#drawerTitle').textContent = t(MV.on ? 'mvPanelT' : 'issuesTitle');
  if (MV.on){ box.append(...MV.panel(() => closeIssues())); return; }
  const errs = S.issues.filter(i => i.sev === 'error'), warns = S.issues.filter(i => i.sev === 'warn');
  if (S.model) box.append(h('p', {class:'hint mstate', text:(S.model.pending ? t('mPending', {name:S.model.name, file:S.model.path, n:S.model.pending}) : S.model.issues ? t('mFound', {name:S.model.name, file:S.model.path}) : t('mReady', {name:S.model.name, file:S.model.path})) + (S.model.issues ? ' ' + t('mSee') : '')}));
  if (S.model && S.model.res) box.append(h('p', {class:'help', text:t('mRes', S.model.res)}));
  else if (Struct.ok() && chSrc.why === 'nomatch') box.append(h('p', {class:'hint', text:t('mNone', {file:S.file})}));
  const mp = mPts.e + mPts.w; if (mp) box.append(h('button', {class:'iss ' + (mPts.e ? 'error' : 'warn'), id:'ptsModel', svg:mPts.e ? SVG.x : SVG.warn, on:{click:() => { MV.open(); openIssues(); }}}, h('span', {text:t('ptsModel', {n:mp})})));
  if (!S.issues.length && !mp) box.append(h('p', {class:'hint', text:t('noIssue')}));
  { const un = MV.unlinked(), auto = un.filter(u => LINKS.kindOf(u)).length;
    if (un.length) box.append(h('div', {class:'mvpc', id:'lkTodo'}, h('b', {text:t('lkTodoB', {n:un.length})}), h('div', {class:'row'}, auto ? h('button', {class:'btn small pri', id:'lkTodoAuto', on:{click:async () => { closeIssues(); if (MV.on && MV.guard()) return; await MV.autoLink(); }}}, t('lkAutoB')) : null, h('button', {class:'btn small', id:'lkTodoSee', on:{click:() => { closeIssues(); if (MV.on && MV.guard()) return; MV.section('link'); MV.on ? MV.render() : MV.open(); }}}, t('lkRowSee'))))); }
  const list = (arr, head) => { if (!arr.length) return; box.append(h('p', {class:'help', text:head})); for (const i of arr){ box.append(h('button', {class:'iss ' + i.sev, svg:i.sev === 'error' ? SVG.x : SVG.warn, on:{click:() => { goTo(i.where); if (window.innerWidth < 900) closeIssues(); }}}, h('span', null, h('span', {class:'where', text:(i.radio ? t('radioSays') + ' ' : i.model ? t('modelSays') + ' ' : '') + whereLabel(i.where)}), i.msg)));
    if (i.code === 'noNav' && !radioDef().six) box.append(h('button', {class:'btn small', id:'navFix', on:{click:() => { if (MV.on && MV.guard()) return; let r = null; change(c => { r = navFix(c); }, {resetSim:true}); if (r) navSay(r); else goTo({view:'footer'}); }}}, t('navFixB'))); } };
  list(errs, t('errorsBlock')); list(warns, t('warnsInfo'));
}
function openIssues(){ $('#drawer').classList.add('open'); renderIssues(); }
function closeIssues(){ $('#drawer').classList.remove('open'); }

/* ---------- views & welcome ---------- */
function showViewPanes(){
  const text = S.view === 'text';
  $('#stageMain').hidden = text; $('#textview').hidden = !text;
  if (text) renderTextView();
  modeBtn();
}
/* the top bar button says where it goes: "Model" from the buttons, "Buttons" from the model */
function modelBtn(){ const b = $('#bModel'); if (!b) return; const on = typeof MV !== 'undefined' && MV.on, label = on ? t('mvBack') : t('mvBtn');
  b.innerHTML = (on ? SVG.keys : SVG.model) + '<span class="lbl">' + esc(label) + '</span>'; b.title = on ? t('mvBackTip') : t('mvBtnTip'); b.setAttribute('aria-label', label); b.classList.remove('on'); b.removeAttribute('aria-pressed'); }
/* Write / Read (Model page) and Edition / Test (page of the buttons): one two-way switch, at the same place of the top bar, on
   every screen. The mode you are in is its capital alone, in colour (green in Read and in Test; framed, red and blinking in
   Write and in Edition); the other half is a word that says what a click does. On a phone, the two capitals */
/* a name of several words may go to a second line after an underscore; the text itself is unchanged */
const breakable = (s) => String(s).split(/(?<=_)/).flatMap((p, i) => i ? [h('wbr'), p] : [p]);
function modeBtn(){
  const g = $('#bMode'); if (!g) return; const model = MV.on, was = g.hidden;
  g.hidden = model ? !MV.state.o : !(S.cfg && !$('#app').hidden && S.view !== 'text');
  if (!g.hidden){
    const ed = model ? !!MV.state.edit : S.mode === 'edit', keys = model ? ['mvModeEdit', 'mvModeRead'] : ['edit', 'test'];
    g.className = 'seg modesw' + (ed ? ' ed' : ''); g.dataset.mode = model ? (ed ? 'write' : 'read') : S.mode;
    if (model) g.setAttribute('aria-label', t(ed ? 'mvModeEditTip' : 'mvModeReadTip')); else g.removeAttribute('aria-label');
    const half = (w) => { const on = ed === w, k = keys[w ? 0 : 1], word = t(k).toLocaleUpperCase(L), one = word.normalize('NFD')[0];
      return h('button', {id:model ? (w ? 'bWrite' : 'bRead') : (w ? 'bEdit' : 'bTest'), class:(w ? 'w' : 'r') + (on ? ' on' : ''), 'aria-pressed':String(on), 'aria-label':t(k),
        title:!model ? t(k) : on ? t(w ? 'mvModeEditTip' : 'mvModeReadTip') : t(w ? 'mvGoWrite' : 'mvGoRead'), on:{click:() => model ? MV.setEdit(w) : setMode(w ? 'edit' : 'test')}},
        h('span', {class:'mf', text:on ? one : word}), h('span', {class:'ms1', 'aria-hidden':'true', text:one})); };
    g.replaceChildren(half(true), half(false)); modeWidth(g, keys);
  }
  if (g.hidden !== was) fitTop();
}
/* the switch keeps one width in a language: the wider of its two states, so that no word is cut and nothing moves when it is turned */
function modeWidth(g, keys){
  const key = keys[0] + '|' + L + '|' + getComputedStyle(g).fontSize + '|' + getComputedStyle(g).fontFamily + '|' + (document.fonts ? document.fonts.status : ''), mem = modeWidth.mem || (modeWidth.mem = new Map());
  if (!mem.has(key)){
    const probe = (w) => { const p = g.cloneNode(true); p.removeAttribute('id'); p.className = 'seg modesw'; p.style.cssText = 'position:absolute;visibility:hidden;width:max-content;left:0;top:0';
      [...p.children].forEach((b, i) => { const mine = (i === 0) === w, word = t(keys[i]).toLocaleUpperCase(L); b.removeAttribute('id'); b.className = (i ? 'r' : 'w') + (mine ? ' on' : ''); b.querySelector('.mf').textContent = mine ? word.normalize('NFD')[0] : word; });
      document.body.append(p); const n = p.getBoundingClientRect().width; p.remove(); return n; };
    mem.set(key, Math.ceil(Math.max(probe(true), probe(false))) + 2);
  }
  g.style.width = mem.get(key) + 'px';
}
function showApp(){ document.body.classList.remove('home'); $('#bMode').hidden = $('#mvName').hidden = true; if (MV.on){ MV.state.on = false; $('#modelview').hidden = true; document.body.classList.remove('inmodel'); modelBtn(); } setTimeout(fitTop, 0); setTimeout(() => startTour(false), 400); $('#welcome').hidden = true; $('#app').hidden = false; for (const id of ['#bSave', '#bUndo', '#bRedo', '#bCheck', '#bClose']) $(id).hidden = false; $('#fname').closest('.fname').hidden = false; showViewPanes(); }

/* ---------- projects ----------
   A project is one folder of this device: the whole structure of the radio, with the EdgeTX model (MODELS) and the settings file
   of EdgeTX Switcher that bears its name (SCRIPTS/SWPAGE). The three go together: the editor opens nothing else. A radio is never a
   project: a project is made from it, and exported to it. A browser that gives no access to folders keeps its projects itself (APPFS) */
const homeDraft = () => { const d = ls.get('etxm.draft', null); return d && d.text ? d : null; };
const baseName = (f) => String(f || '').replace(/\.txt$/i, '');
const WINDOWS = /win/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '');
/* the root of a card or of a disk, or a folder in it? Windows calls a root "E:\"; elsewhere a card bears a plain name: not known (undefined) */
const rootOf = (hd) => !hd || hd.app ? false : isDriveRoot(hd.name) ? true : WINDOWS ? false : undefined;
const rootSign = (root) => root === undefined ? null : h('span', {class:'cxic', svg:root ? SVG.card : SVG.open, title:t(root ? 'pjSignRoot' : 'pjSignDir'), role:'img', 'aria-label':t(root ? 'pjSignRoot' : 'pjSignDir')});
/* where a project is: the browser never gives the path of a folder, only its name (and the one of the folder it was made in, here).
   The rest is given once by the user, checked against what is known, and kept on this device with the folder it belongs to */
const segsOf = (d) => d.segs && d.segs.length ? d.segs : [dirName({name:d.name})];
const pathTxt = (d) => d.hd && d.hd.app ? t('pjInApp') + ' › ' + d.name : d.full || '… › ' + segsOf(d).join(' › ');
const pathEl = (d, id) => h('bdi', {class:'pjpath', id, dir:d.full ? 'ltr' : 'auto'}, pathTxt(d).split(/(?<=[\\/])/).flatMap((x, i) => i ? [h('wbr'), x] : [x]));
function pathRead(s){ s = String(s || '').trim().replace(/^["'“«\s]+|["'”»\s]+$/g, ''); return s.length > 1 ? s.replace(/[\\/]+$/, '') : s; }
function pathOk(s, d){
  if (!/^([A-Za-z]:[\\/]|\\\\[^\\]|\/|~\/)/.test(s)) return false;
  const got = s.split(/[\\/]+/).filter(Boolean).map(x => x.normalize('NFC').toLowerCase()), want = segsOf(d).map(x => x.normalize('NFC').toLowerCase());
  return got.length > want.length - (/^[\\/]/.test(s) ? 1 : 0) && want.every((x, i) => got[got.length - want.length + i] === x);
}
async function pathAsk(d){
  const inp = h('input', {class:'in', id:'pjPathIn', value:d.full || '', dir:'ltr', spellcheck:false, autocomplete:'off', 'aria-label':t('pjPathT'), on:{input:() => say()}}), bad = h('p', {class:'hint warn', id:'pjPathBad'});
  const say = () => { const s = pathRead(inp.value), no = !!s && !pathOk(s, d); bad.textContent = no ? t('pjPathBad', {name:d.name}) : ''; const b = $('#modal footer .btn.pri'); if (b) b.disabled = no; }; setTimeout(say, 0);
  const v = await dialog(t('pjPathT'), [h('p', {text:t(WINDOWS ? 'pjPathHowW' : /mac/i.test(navigator.platform) ? 'pjPathHowM' : 'pjPathHow', {name:d.name})}), h('div', {class:'f'}, inp, bad)], [{l:t('cancel'), v:null}, {l:t('ok'), v:() => ({s:pathRead(inp.value)}), pri:true}], {nolog:true});
  if (!v || (v.s && !pathOk(v.s, d))) return; const l = await destList(), x = l.find(y => y.id === d.id); if (!x) return; x.full = v.s; await destSave(l); await Struct.known(Struct.root || Struct.pending);
}
/* the file of the model chosen on the radio, as its settings say it */
function currentModel(ryml){
  const a = /^currModelFilename:[ \t]*"?([^"\r\n]*?)"?[ \t]*\r?$/m.exec(ryml || ''), b = /^currModel:[ \t]*(\d+)/m.exec(ryml || '');
  return a && a[1] ? a[1] : b ? 'model' + String(b[1]).padStart(2, '0') + '.yml' : '';
}
const fileOfModel = (m) => U.modelFile(m.name || m.file.replace(/\.ya?ml$/i, ''));
function blankTxt(){ const c = U.newCfg(); c.general.kv.LANGUAGE = {v:I18N.code(), pre:[], cm:''}; return U.serialize(c); }
/* what a structure holds: its models, their settings files, the model chosen on the radio */
async function readTree(src){
  Busy.open(t('bzRead', {name:src.name}), 'read'); Busy.step('/MODELS');
  try {
    const models = await srcModels(src), txts = new Map(); for (const p of await src.list(SWDIR)) if (/\.txt$/i.test(p)) txts.set(p.split('/').pop().toLowerCase(), p);
    const rb = await src.read('/RADIO/radio.yml'), radio = rb ? dec8(rb) : '';
    return {models, txts, radio, files:(await src.list('/MODELS')).map(p => p.split('/').pop()), cur:currentModel(radio), txt:(m) => txts.get(fileOfModel(m).toLowerCase()) || null};
  } finally { await Busy.close(); }
}
/* the model to open: the one asked for, the only one, or the one chosen on the radio */
const modelOf = (T, want) => (want && T.models.find(m => fileOfModel(m).toLowerCase() === want.toLowerCase())) || (T.models.length === 1 ? T.models[0] : T.models.find(m => m.file.toLowerCase() === T.cur.toLowerCase())) || null;
const modelList = (T, close, now) => h('div', {class:'recent', id:'pjModels'}, T.models.map(m => h('button', {class:'omodel' + (m === now ? ' cur' : ''), on:{click:() => close(m)}}, h('b', {text:m.name || m.file}), h('small', {text:m.file + (m === now ? ' · ' + t('pjNow') : '')}))));
/* the set of a project, always whole: what is missing is made here, if the user wants it; else the project is not opened */
async function wholeSet(src, hd, want){
  const T = await readTree(src), title = t('pjNamed', {name:src.name});
  if (!T.models.length){ const m = await makeModel(src, hd, T); if (!m) return null; T.models.push(m); }
  const m = modelOf(T, want) || await dialog(title, (close) => [h('p', {text:t('pjWhich')}), modelList(T, close)], [{l:t('cancel'), v:null}], {nolog:true}); if (!m) return null;
  return setFor(src, hd, T, m);
}
async function setFor(src, hd, T, m){
  for (;;){
    if (T.txt(m)) return {model:m, file:T.txt(m).split('/').pop(), txt:T.txt(m)};
    const file = fileOfModel(m), name = m.name || m.file, others = T.models.filter(x => x !== m && T.txt(x));
    const v = await dialog(t('pjNoTxtT'), (close) => [h('p', {id:'pjNoTxt', text:t('pjNoTxt', {name})}),
      others.length ? h('div', {class:'recent'}, h('div', {class:'xrech', text:t('pjOthers')}), others.map(x => h('button', {class:'omodel', on:{click:() => close(x)}}, h('b', {text:x.name || x.file})))) : null],
      [{l:t('pjLeave'), v:null}, {l:t('pjEmpty'), v:'new'}, {l:t('pjProfile'), v:'profile', pri:true}], {nolog:true});
    if (!v) return null; if (v.path){ m = v; continue; }
    let text = '', out = null;
    if (v === 'new') text = blankTxt(); else { const q = await askProfile(T.radio); if (!q) continue; out = buildProfile(q, name, m.text, T.radio); text = out.text; }
    try { await Fsx.write(hd, SWDIR + file, enc8(text)); } catch (e) { await dialog(t('pjNoTxtT'), h('p', {class:'warn', text:t('exFailNone', {e:e.message || e})})); return null; }
    logAdd('info', t('pjMade', {file:SWDIR + file})); return {model:m, file, txt:SWDIR + file, out};
  }
}
/* no EdgeTX model at all: one as the radio makes it, under the name given */
const newModelPath = (T) => /^currModel:/m.test(T.radio) && !/^currModelFilename:/m.test(T.radio) ? '/MODELS/model00.yml' : '/MODELS/model1.yml';
function nameField(id, val, on){
  const why = h('p', {class:'hint warn', id:id + 'Why'}), inp = h('input', {class:'in', id, maxlength:15, value:val, 'aria-label':t('pjModelName'), on:{input:() => go()}}), go = () => { const n = inp.value.trim(), ok = NEWMODEL.okName(n); why.textContent = n && !ok ? t('dupBad') : ''; on(ok ? n : ''); };
  return {el:h('div', {class:'f'}, h('label', {for:id, text:t('pjModelName')}), inp, why), go};
}
async function makeModel(src, hd, T){
  let name = ''; const f = nameField('pjModel', '', (n) => { name = n; const b = $('#modal footer .btn.pri'); if (b) b.disabled = !n; }); setTimeout(f.go, 0);
  const v = await dialog(t('pjNoModelT'), [h('p', {id:'pjNoModel', text:t('pjNoModel', {name:src.name})}), f.el, h('p', {class:'hint', text:t('pjNewModel')})], [{l:t('pjLeave'), v:null}, {l:t('pjMakeModel'), v:() => name || null, pri:true}], {nolog:true});
  if (!v) return null; const path = newModelPath(T), text = NEWMODEL.text(v, semverOf(T.radio));
  try { await Fsx.write(hd, path, enc8(text)); } catch (e) { await dialog(t('pjNoModelT'), h('p', {class:'warn', text:t('exFailNone', {e:e.message || e})})); return null; }
  logAdd('info', t('pjMade', {file:path})); return {path, file:path.split('/').pop(), name:v, text};
}
/* this folder becomes the project, with its set open; given up on the way, the project of before stays. → open or not */
async function enterProject(hd, o){
  o = o || {}; const KEEP = ['kind', 'root', 'files', 'name', 'label', 'src', 'rec', 'pending', 'count', 'dirs'], was = Object.fromEntries(KEEP.map(k => [k, Struct[k]])), before = Struct.root || Struct.pending;
  const back = async () => { Object.assign(Struct, was); P.structName = Struct.name; savePrefs(); await Store.kvSet('dir', APPFS.pack(before) || null); };
  if (P.bgMode === 'struct'){ let same = false; try { same = !!before && await hd.isSameEntry(before); } catch (e) {} if (!same) P.bgMode = 'radio'; }
  await Struct.useHandle(hd, true); let sel = null;
  try { await checkInterrupted(); sel = await wholeSet(srcHandle(hd, dirName(hd)), hd, o.want); } catch (e) { await Busy.close(); await dialog(t('pjNamed', {name:dirName(hd)}), h('p', {class:'warn', text:t('impReadErr', {e:e.message || e})})); }
  if (!sel){ await back(); return false; }
  await destRemember(hd, await structVer(), Object.assign({proj:true, root:false}, o.rec)); await Struct.known(hd);
  Snd.cache.clear(); await applyBg(); chSrc.key = ''; logAdd('info', t('wsPlaceNow', {name:Struct.say()})); dropDraft();
  await openSet(srcStruct(), sel, (p) => Struct.handleOf(p)); const out = sel.out || o.out; if (out) await profileSummary(out, sel.file);
  return true;
}

/* ---------- the start page: take the project up again, see where it is, change it, or make a new one ---------- */
let homeN = 0;
/* the page can be installed (the official one, or the local copy), and how this browser can do it. Inside another app (Facebook, Messenger, Instagram…)
   the page is shown by a small browser that installs nothing and, on Android, writes in no folder: the way out is said first */
const Inst = {can:false, slow:false};
const standAlone = () => navigator.standalone === true || ['standalone', 'minimal-ui', 'window-controls-overlay', 'fullscreen'].some(m => matchMedia('(display-mode: ' + m + ')').matches);
const IN_APP = (() => { const u = navigator.userAgent || '';
  return /FBAN|FBAV|FB_IAB|Instagram|Messenger|\bLine\/|MicroMessenger|Snapchat|musical_ly|BytedanceWebview|TikTok|LinkedInApp|Pinterest|Twitter|Discord|\bReddit/i.test(u) || /Android.*; wv\)/.test(u) || (/iPhone|iPad|iPod/.test(u) && /AppleWebKit/.test(u) && !/Safari\//.test(u)); })();
const inApp = () => IN_APP && Inst.can && !standAlone();
function outBox(){
  const here = location.origin + location.pathname, andr = /Android/i.test(navigator.userAgent);
  /* asked from a hidden frame: if the app refuses, the page stays as it is */
  const chrome = () => { const f = h('iframe', {hidden:true, src:'intent://' + location.host + location.pathname + '#Intent;scheme=https;package=com.android.chrome;end'}); document.body.append(f); setTimeout(() => f.remove(), 3000); };
  const adr = h('input', {class:'in', id:'inAdr', readonly:true, dir:'ltr', value:here, 'aria-label':t('inCopy'), on:{focus:(e) => e.target.select()}});
  const copy = async () => { try { await navigator.clipboard.writeText(here); toast(t('copied')); } catch (e) { adr.focus(); adr.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) {} if (ok) toast(t('copied')); } };
  return h('section', {class:'winapp', id:'wInApp', 'aria-labelledby':'inTitle'}, h('h1', {id:'inTitle', text:t('inT')}), h('p', {text:t('inWhy')}), h('p', {class:'winhow', id:'inHow', text:t(andr ? 'inA' : 'inI')}), adr,
    h('div', {class:'wbtns'}, andr ? h('button', {type:'button', class:'btn big pri', id:'inChrome', text:t('inChrome'), on:{click:chrome}}) : null, h('button', {type:'button', class:'btn big' + (andr ? '' : ' pri'), id:'inCopy', svg:SVG.copy, on:{click:copy}}, t('inCopy'))));
}
async function showWelcome(){
  const n = ++homeN; document.body.classList.add('home'); $('#bMode').hidden = $('#mvName').hidden = true; if (MV.on){ MV.state.on = false; $('#modelview').hidden = true; document.body.classList.remove('inmodel'); modelBtn(); }
  $('#app').hidden = true; $('#welcome').hidden = false; setTimeout(fitTop, 0);
  for (const id of ['#bSave', '#bUndo', '#bRedo', '#bCheck', '#bClose']) $(id).hidden = true; $('#fname').closest('.fname').hidden = true; renderCtx();
  const draft = homeDraft(), last = ls.get('etxm.last', null), placed = Struct.ok() || !!Struct.pending, rw = Struct.canPick(), kids = [], rec = Struct.rec || {name:Struct.name, hd:Struct.root || Struct.pending};
  const some = rw || (await destList()).some(d => d.proj && d.hd && d.hd.app); if (n !== homeN || !document.body.classList.contains('home')) return;
  if (!Store.ok) kids.push(h('div', {class:'banner', text:t('storageOff')}));
  if (inApp()) kids.push(outBox());
  if (placed){
    const file = draft ? draft.file : last && last.file, ts = draft ? draft.ts : last && last.ts;
    kids.push(h('button', {type:'button', class:'wresume', id:'wResume', on:{click:() => resumeWork()}}, h('span', {class:'wic', svg:SVG.play}),
      h('span', {class:'wtx'}, h('span', {class:'wl1'}, h('b', {text:t('resume')}), h('span', {class:'wname', text:file ? baseName(file) : dirName(rec)})),
        ts || draft ? h('span', {class:'wl2'}, draft ? h('span', {class:'wbadge', text:t('ctxDirty')}) : null, ts ? h('span', {text:fmtDate(ts)}) : null) : null)));
    kids.push(h('section', {class:'wproj', id:'wProj', 'aria-label':t('pjFolder')}, h('span', {class:'wpl', text:t('pjFolder')}), h('div', {class:'wpath'}, rootSign(false), pathEl(rec, 'wPath'), !rec.id || (rec.hd && rec.hd.app) || isMobile() ? null : h('button', {type:'button', class:'xforget', id:'wPathEdit', title:t('pjPathT'), 'aria-label':t('pjPathT'), svg:SVG.edit, on:{click:async () => { await pathAsk(rec); showWelcome(); }}})),
      some ? h('button', {type:'button', class:'btn', id:'wChange', text:t('pjChange'), on:{click:() => changeProject()}}) : null));
  } else {
    kids.push(h(inApp() ? 'h2' : 'h1', {class:'wq', text:t('pjFirst')}), h('p', {class:'wlead', id:'wLead', text:t('pjWhat')}));
    if (Struct.legacy) kids.push(h('p', {class:'wro', id:'wLegacy', text:t('pjLegacy')}));
    if (draft) kids.push(h('p', {class:'wro', id:'wLone', text:t('pjLone', {file:baseName(draft.file)})}));
  }
  kids.push(h('div', {class:'wbtns'}, h('button', {type:'button', class:'btn big' + (placed || inApp() ? '' : ' pri'), id:'wNew', svg:SVG.plus, on:{click:() => newProject()}}, t('pjNew')), !placed && some ? h('button', {type:'button', class:'btn big', id:'wChange', svg:SVG.open, on:{click:() => changeProject()}}, t('pjOpen')) : null));
  if (!rw) kids.push(h('p', {class:'wro', id:'wRO', text:t('pjRO')}));
  if (installEvt) kids.push(h('div', {class:'winst'}, h('button', {type:'button', class:'btn', id:'wInstall', text:t('appInstall'), on:{click:() => $('#bInstall').click()}})));   /* when the browser offers it */
  else if (!placed && Inst.can && Inst.slow && !inApp() && !standAlone()) kids.push(h('div', {class:'winst'}, h('a', {id:'wHow', href:docUrl('editor', 'installing-the-editor'), target:'_blank', rel:'noopener', text:t('inHow')})));   /* else the manual, device by device */
  kids.push(h('p', {class:'wsafe', id:'welcomePrivacy', text:t('wSafe')}));
  $('#welcome').replaceChildren(h('div', {class:'welcome' + (placed ? ' known' : '')}, kids)); $('#welcome').scrollTop = 0;
}
/* changes not saved are waiting: opening something else would lose them, so it is asked first. → may go on */
function dropDraft(){ ls.del('etxm.draft'); Store.kvSet('wsDraft', null); }
async function freeDraft(){
  const d = homeDraft(); if (!d) return true;
  const v = await dialog(t('wUnsaved'), h('p', {id:'drText', text:t('drText', {file:baseName(d.file)})}), [{l:t('cancel'), v:null}, {l:t('drDrop'), v:'drop', danger:true}, {l:t('drKeep'), v:'keep', pri:true}], {nolog:true});
  if (v === 'keep') resumeWork(); return v === 'drop';
}

/* ---------- another project: one already known, or a folder shown ---------- */
async function changeProject(){
  if (demoStop() || !(await confirmLoseChanges())) return;
  const all = (await destList()).filter(d => d.proj && d.hd), now = Struct.rec && Struct.rec.id, rw = Struct.canPick(); let v = 'pick';
  if (!rw || all.some(d => d.id !== now)) v = await dialog(t('pjChangeT'), (close) => h('div', {class:'xmenu', id:'pjList'}, all.map(d => h('div', {class:'xdrow'},
      h('button', {class:'xdest' + (d.id === now ? ' cur' : ''), on:{click:() => close(d)}}, h('b', null, h('span', {text:dirName(d)}), d.id === now ? h('span', {class:'pjnow', text:t('pjNow')}) : null), pathEl(d), h('small', {text:fmtDate(d.ts)})),
      d.id === now ? null : h('button', {class:'xforget', title:t(d.hd.app ? 'pjDelete' : 'pjForget'), 'aria-label':t(d.hd.app ? 'pjDelete' : 'pjForget') + ' : ' + dirName(d), svg:d.hd.app ? SVG.trash : SVG.close, on:{click:() => close({drop:d})}}))),
    rw ? h('button', {class:'xopt', id:'pjPick', on:{click:() => close('pick')}}, h('span', {class:'xic', svg:SVG.open}), h('span', {class:'xtx'}, h('b', {text:t('pjPick')}))) : null), [{l:t('cancel'), v:null}], {nolog:true, noinput:true});
  if (!v) return;
  if (v.drop){
    const d = v.drop; if (!d.hd.app) await destForget(d);
    else if (await dialog(t('pjDelete'), h('p', {class:'warn', id:'pjDelQ', text:t('pjDelQ', {name:d.name})}), [{l:t('cancel'), v:false}, {l:t('pjDelete'), v:true, danger:true}], {nolog:true})){ await APPFS.remove(d.hd.app); await destForget(d); }
    return changeProject();
  }
  let hd = v.hd, rec = null;
  if (v === 'pick'){ const p = await pickProject(); if (!p) return; if (p.make) return newProject(p.make, true); hd = p.hd; }
  else if (!(await grant(hd)) || !(await folderThere(hd))){ await dialog(t('pjChangeT'), h('p', {class:'warn', id:'pjGone', text:t('pjGone', {name:dirName(hd)})})); return changeProject(); }
  else { const chk = await treeCheck(hd); if (!chk.ok){ await dialog(t('pjChangeT'), h('p', {class:'warn', id:'pjGone', text:t('trNot', {name:dirName(hd)})})); return changeProject(); } }
  const open = !!S.cfg || !!MV.getSet(); if (!(await enterProject(hd, {rec})) && !open) showWelcome();
}
async function folderThere(hd){ try { for await (const x of hd.entries()){ void x; break; } return true; } catch (e) { return false; } }
/* a folder that can be a project: a structure of a radio, on this device. → {hd, chk}, {make: the radio shown} or null */
async function pickProject(){
  for (;;){
    const p = await pickTree({start:Struct.root || Struct.pending}); if (!p) return null; await Busy.close();
    let root = await rootKnown(p.hd);
    if (root === undefined){ const v = await dialog(t('pjWhereT', {name:dirName(p.hd)}), h('p', {id:'pjWhere', text:t('pjWhere', {name:dirName(p.hd)})}), [{l:t('cancel'), v:null}, {l:t('pjIsRadio'), v:'radio'}, {l:t('pjIsHere'), v:'here', pri:true}], {nolog:true}); if (!v) return null; root = v === 'radio'; }
    if (!root) return p;
    const v = await dialog(t('pjRootT'), h('p', {id:'pjRoot', text:t('pjRoot')}), [{l:t('cancel'), v:null}, {l:t('trPickAgain'), v:'again'}, {l:t('pjNew'), v:'make', pri:true}], {nolog:true});
    if (v === 'make') return {make:Object.assign(p, {root:true})}; if (v !== 'again') return null;
  }
}

/* ---------- a new project: from where, with which settings, in which folder. Nothing is written before the last button ---------- */
/* files given by a browser without folders, or by an archive, seen as a folder that is only read */
function mapDir(map, name){
  const mk = (n) => ({kind:'directory', name:n, ro:true, c:new Map(), async *entries(){ for (const x of [...this.c.values()]) yield [x.name, x]; }, async isSameEntry(o){ return o === this; }, async resolve(){ return null; }}), root = mk(name);
  for (const x of map.values()){ const parts = x.path.split('/').filter(Boolean), last = parts.pop(); let d = root; if (!last) continue;
    for (const q of parts){ let y = d.c.get(q.toLowerCase()); if (!y || y.kind !== 'directory'){ y = mk(q); d.c.set(q.toLowerCase(), y); } d = y; }
    d.c.set(last.toLowerCase(), {kind:'file', name:last, getFile:async () => x.file || new File([x.data], last)}); }
  return root;
}
const askFiles = (attrs) => new Promise(res => { const inp = h('input', Object.assign({type:'file', hidden:true, on:{change:() => end([...inp.files]), cancel:() => end([])}}, attrs)), end = (l) => { res(l); setTimeout(() => inp.remove(), 2000); }; document.body.append(inp); inp.click(); });
/* a radio or a folder, checked. → {hd, chk, root} or null */
async function rootKnown(hd){ for (const d of await destList()){ try { if (d.hd && await d.hd.isSameEntry(hd)) return d.proj ? false : d.src === 'radio' ? true : d.root !== undefined ? d.root : rootOf(hd); } catch (e) {} } return rootOf(hd); }
async function askTree(){
  if (Struct.canPick()){ const p = await pickTree({}); if (p){ await Busy.close(); await checkInterrupted(p.hd, dirName(p.hd)); } return p ? Object.assign(p, {root:await rootKnown(p.hd)}) : null; }
  const files = await askFiles({webkitdirectory:true, multiple:true}); if (!files.length) return null;
  const m = new Map(); let top = ''; for (const f of files){ const parts = (f.webkitRelativePath || f.name).split('/'); top = top || parts[0]; const p = '/' + parts.slice(1).join('/'); m.set(p.toLowerCase(), {path:p, file:f}); }
  const hd = mapDir(m, top), chk = await treeCheck(hd); if (chk.ok) return {hd, chk, root:undefined};
  await dialog(t('trTitle'), [h('p', {id:'npNot', text:t('trNot', {name:top})}), h('p', {class:'hint', text:t('trWhat')})]); return null;
}
const PROJ_MARK = '/edgetx-switcher.json';   /* in a complete backup: says that the whole structure is there, and the name of the project */
async function askArchive(file){
  if (!file) file = (await askFiles({accept:'.gz,.tgz,.tar,.etx,.zip,.yml,.yaml'}))[0]; if (!file) return null;
  let map = null; Busy.open(t('bzRead', {name:file.name}), 'read'); Busy.step(file.name); try { map = await readArchive(file); } catch (e) {} await Busy.close();
  if (!map || !map.size){ await dialog(t('npArch'), h('p', {id:'wsArchBad', text:t('wsArchBad', {file:file.name})})); return null; }
  let mark = null; try { mark = JSON.parse(dec8(map.get(PROJ_MARK).data)); } catch (e) {} map.delete(PROJ_MARK);
  if (!mark && AUTO_ZIP.test(file.name) && !map.has('/edgetx.sdcard.version')){ await dialog(t('npAutoT'), [h('p', {id:'npAuto', text:t('npAuto', {file:file.name})}), h('p', {text:t('npAutoHow')})], [{l:t('ok'), v:true, pri:true}], {nolog:true}); return null; }
  return {map, file:file.name, name:(mark && mark.name) || '', whole:!!mark || map.has('/edgetx.sdcard.version')};
}
/* the files of an old backup (a set alone) put over a structure: its model never takes the place of another one */
async function overlay(base, map){
  const out = new Map(), T = await readTree(srcHandle(base, dirName(base))), rad = map.get('/radio/radio.yml'), b0 = boardOf(T.radio), b1 = rad ? boardOf(dec8(rad.data)) : '';
  for (const [k, x] of map){
    if (k === '/radio/radio.yml' && b0 && b1 && b0 !== b1) continue;   /* the settings of another radio */
    let path = x.path; if (/^\/models\/[^/]+\.ya?ml$/.test(k)){ const name = MODEL.read(dec8(x.data)).name, same = T.models.find(m => m.name === name), other = T.models.find(m => m.path.toLowerCase() === k);
      if (same) path = same.path; else if (other || out.has(k)){ let i = 1; const used = (p) => T.models.some(m => m.path.toLowerCase() === p) || out.has(p) || map.has(p); while (used('/models/model' + i + '.yml')) i++; path = '/MODELS/model' + i + '.yml'; } }
    out.set(path.toLowerCase(), {path, data:x.data});
  }
  return out;
}
const overSrc = (src, over) => ({name:src.name, read:async (p) => { const x = over.get(normP(p).toLowerCase()); return x ? x.data : src.read(p); },
  async list(dir, deep){ const l = await src.list(dir, deep), have = new Set(l.map(p => p.toLowerCase())), pre = (normP(dir) === '/' ? '' : normP(dir).toLowerCase()) + '/'; for (const [k, x] of over) if (!have.has(k) && k.startsWith(pre) && (deep || !k.slice(pre.length).includes('/'))) l.push(x.path); return l; }});
/* a folder name every system takes */
const okDir = (s) => !!s && s.length <= 60 && !/[\\/:*?"<>|\u0000-\u001f]/.test(s) && !/[. ]$/.test(s) && !/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(s);
const cleanDir = (s) => String(s || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').replace(/[. ]+$/, '').trim().slice(0, 60) || 'EdgeTX';
/* the copy made before each writing (BACKUP): a few files, never a whole structure. Its place is the histories, not a new project */
const AUTO_ZIP = /_\d{8}-\d{6}(\s*\(\d+\))?\.zip$/i;
async function newProject(pre, asked){
  if (demoStop()) return false;
  const lone = !Struct.ok() && !Struct.pending ? homeDraft() : null;   /* work kept by an older version, without a project: it can go into this one */
  if (!lone && !asked && !(await confirmLoseChanges())) return false;
  /* step: the one that is open (0: none, everything is chosen); ok: the steps the user has settled */
  const p = {step:1, ok:{}, src:null, arch:null, over:new Map(), T:null, m:null, nm:null, conf:'', q:null, name:'', typed:false, dst:Struct.canPick() ? null : {app:true}}, title = t('pjNew');
  const next = () => { p.step = [1, 2, 3].find(n => !p.ok[n]) || 0; };
  /* the source is known: what it holds, and the choices that follow from it. The folder chosen before stays, to be settled again */
  const read = async () => {
    p.T = p.m = p.nm = null; p.conf = ''; p.q = null; p.ok = {}; p.step = 1; const base = p.arch && p.arch.whole ? p.arch.root : p.src && p.src.hd; if (!base) return;
    p.over = p.arch && !p.arch.whole ? await overlay(base, p.arch.map) : new Map(); p.base = base; p.full = overSrc(srcHandle(base, dirName(base)), p.over); p.T = await readTree(p.full);
    const mine = p.arch && !p.arch.whole ? p.T.models.filter(m => p.over.has(m.path.toLowerCase())) : []; p.m = mine[0] || modelOf(p.T, lone && lone.file); confFor();
    p.say = p.arch ? null : await radioSay({hd:base, chk:p.src.chk}); if (!p.typed) p.name = cleanDir(p.arch ? p.arch.name || p.arch.file.replace(/\.(tar\.gz|tgz|tar|gz|zip|etx|ya?ml)$/i, '') : p.src.root === false ? dirName(base) : p.say.label);
    p.ok[1] = true; next();
  };
  const confFor = () => { p.q = null; p.conf = lone ? 'draft' : p.m && p.T.txt(p.m) ? 'same' : ''; };
  const arch = async (x) => { if (!x) return; x.root = mapDir(x.map, x.name || x.file); p.arch = x; p.src = null; await read(); };
  if (pre && pre.hd){ p.src = pre; await read(); } else if (pre && pre.file){ const x = await askArchive(pre.file); if (!x) return false; await arch(x); }
  for (;;){
    const v = await npWindow(p, title, lone, next, confFor); if (!v) return false;
    if (v === 'tree'){ const x = await askTree(); if (x){ if (p.arch && p.arch.whole) p.arch = null; p.src = x; await read(); } }
    else if (v === 'arch') await arch(await askArchive());
    else if (v === 'model'){ const s = await askModel(p.T, p.nm, p.m); if (s){ p.nm = s; p.ok[2] = true; next(); } }
    else if (v === 'profile'){ const q = await askProfile(p.T.radio); if (q){ p.q = q; p.conf = 'profile'; } else if (!p.q) confFor(); }
    else if (v === 'where'){ const d = await npWhere(p); if (d){ p.dst = d; p.ok[3] = true; next(); } }
    else if (v === 'go'){ const r = await npCreate(p, lone); if (r) return r === 'open'; }
  }
}
/* one window, one step open at a time: a step settled is a line with its answer; a step to come is small, grey, and says what is asked first */
function npWindow(p, title, lone, next, confFor){
  return dialog(title, (close) => {
    const list = h('ol', {class:'rsteps', id:'npSteps'}), NAMES = [0, t('np1'), t('np2'), t('np3')], T = p.T;
    const btn = (id, l, v, pri, off) => h('button', {type:'button', class:'btn' + (pri ? ' pri' : ''), id, text:l, disabled:!!off, on:{click:typeof v === 'function' ? v : () => close(v)}}), row = (...x) => h('div', {class:'row btns'}, x);
    const settle = (n) => () => { p.ok[n] = true; next(); draw(true); }, part = p.arch && !p.arch.whole, src = p.arch || p.src;
    const named = () => p.arch ? p.arch.file : p.src ? (p.say && p.src.root !== false ? p.say.label : dirName(p.src.hd)) : '';
    const mname = () => p.m ? p.m.name || p.m.file : '';
    const one = () => [src ? h('p', {class:'npsrc', id:'npSrc'}, p.arch ? h('span', {class:'cxic', svg:SVG.copy}) : rootSign(p.src.root), h('span', null, h('b', {text:named()}), !p.arch && p.say ? h('small', {text:p.say.say}) : null)) : h('small', {text:t('np1s')}),
      part ? h('p', {class:'hint warn', id:'npPart', text:t('npPart')}) : null,
      row(T ? btn('npNext1', t('npNext'), settle(1), true) : null, btn('npTree', t('npTree'), 'tree', !T), part && !T ? null : btn('npArch', t('npArch'), 'arch', !src))];
    const opt = (v, l, sub) => h('label', {class:'wsopt'}, h('input', {type:'radio', name:'npconf', value:v, id:'npc_' + v, checked:p.conf === v, on:{change:() => { if (v === 'profile'){ close('profile'); return; } p.conf = v; p.q = null; draw(); }}}), h('span', null, l, sub ? h('small', {text:sub}) : null));
    const two = () => {
      const has = p.m && T.txt(p.m), old = T.models.length && !p.nm;
      return [!T.models.length ? h('p', {class:'hint', id:'npNoModel', text:t('npNoModel')}) : null,
        p.nm ? h('p', {id:'npNew'}, t('nmT') + ' ', h('b', {text:p.nm.name}), h('small', {text:specSay(p.nm)})) : null,
        old ? (T.models.length > 1 ? h('div', {class:'f'}, h('label', {for:'npSel', text:t('npModelL')}), h('select', {class:'sel', id:'npSel', on:{change:(e) => { p.m = T.models[+e.target.value] || null; confFor(); draw(); }}}, p.m ? null : h('option', {value:'', text:'—', selected:true}), T.models.map((m, i) => h('option', {value:i, selected:m === p.m, text:(m.name || m.file) + ' (' + m.file + ')'})))) : h('p', {id:'npOne'}, t('npModelL') + ' ', h('b', {text:mname()}))) : null,
        old && p.m ? h('div', {class:'npconf', role:'radiogroup', 'aria-label':t('npConf')}, h('span', {class:'lab', text:t('npConf')}), lone ? opt('draft', t('npDraft', {file:baseName(lone.file)})) : null, has ? opt('same', t('npSame', {name:mname()})) : null,
          opt('profile', t(has ? 'npRepProfile' : 'pjProfile'), p.q ? p.q.name : ''), opt('new', t(has ? 'npRepEmpty' : 'pjEmpty'))) : null,
        row(btn('npNext2', t('npNext'), settle(2), true, !npConfOk(p)), btn('npModelNew', t(p.nm ? 'npEdit' : 'npNewModel'), 'model', !T.models.length && !p.nm), p.nm && T.models.length ? btn('npModelOld', t('npOldModel'), () => { p.nm = null; p.ok[2] = false; draw(true); }) : null)];
    };
    const three = () => { if (p.dst && p.dst.app){ const why = h('p', {class:'hint warn', id:'npWhy'}), nm = h('input', {class:'in', id:'npName', maxlength:60, value:p.name, 'aria-label':t('npName'), on:{input:() => { p.name = nm.value.trim(); p.typed = true; why.textContent = p.name && !okDir(p.name) ? t('npBad') : ''; const b = $('#npNext3'); if (b) b.disabled = !okDir(p.name); }}});
        return [h('small', {id:'npApp', text:t('npApp')}), h('div', {class:'f'}, h('label', {for:'npName', text:t('npName')}), nm, why), row(btn('npNext3', t('npNext'), settle(3), true, !okDir(p.name)))]; }
      return [p.dst ? h('p', {class:'npath', id:'npPath'}, rootSign(false), pathEl({name:dirName(p.dst.self), segs:[dirName(p.dst.self)]})) : h('small', {text:t('np3s')}), row(p.dst ? btn('npKeep', t('npKeep'), settle(3), true) : null, btn('npWhere', t(p.dst ? 'npWhere2' : 'npWhere'), 'where', !p.dst))]; };
    const sum = {1:() => named() + (p.src && p.say && !p.arch ? ' · ' + p.say.say : ''), 2:() => p.nm ? p.nm.name + ' · ' + specSay(p.nm) : mname() + ' · ' + (p.conf === 'profile' ? t('npSumProfile', {p:p.q.name}) : t(p.conf === 'new' ? 'npSumEmpty' : p.conf === 'draft' ? 'npSumDraft' : 'npSumKeep')), 3:() => p.dst.app ? p.name : pathTxt({name:dirName(p.dst.self), segs:[dirName(p.dst.self)]})};
    const rows = {1:one, 2:two, 3:three};
    /* a step to come was touched: it says what is asked first, and the open one shows itself */
    const wait = (n, li) => { const s = p.step || 1; list.querySelectorAll('.rsay').forEach(e => e.remove()); li.append(h('span', {class:'rsay', role:'status', text:t('npFirst', {n:s, s:NAMES[s]})})); const on = list.querySelector('.rstep.on'); if (on){ on.classList.remove('nudge'); void on.offsetWidth; on.classList.add('nudge'); on.scrollIntoView({block:'nearest'}); const b = on.querySelector('.btn.pri:not([disabled])'); if (b) b.focus({preventScroll:true}); } };
    const draw = (focus) => {
      let far = 0;
      list.replaceChildren(...[1, 2, 3].map(n => {
        if (p.step === n) return h('li', {class:'rstep on', 'data-n':n, 'aria-current':'step'}, h('span', {class:'rnum', text:n}), h('div', {class:'rtx'}, h('b', {text:NAMES[n]}), rows[n]()));
        if (p.ok[n]) return h('li', {class:'rstep done', 'data-n':n}, h('span', {class:'rnum', text:'✓', 'aria-hidden':'true'}), h('div', {class:'rtx'}, h('small', {text:NAMES[n]}), h('b', {class:'rsum', text:sum[n]()})), h('button', {type:'button', class:'btn small', id:'npEdit' + n, text:t('npEdit'), 'aria-label':t('npEdit') + ' : ' + NAMES[n], on:{click:() => { p.step = n; draw(true); }}}));
        const li = h('li', {class:'rstep wait', 'data-n':n, style:'--far:' + ++far}, h('button', {type:'button', class:'rwait', on:{click:() => wait(n, li)}}, h('span', {class:'rnum', text:n}), h('span', {text:NAMES[n]}))); return li;
      }));
      const b = $('#modal footer .btn.pri'); if (b) b.disabled = !npReady(p); if (!focus) return; const f = p.step ? list.querySelector('.rstep.on .btn.pri:not([disabled])') || list.querySelector('.rstep.on .btn:not([disabled])') : b; if (f) f.focus({preventScroll:true}); const on = list.querySelector('.rstep.on'); if (on) on.scrollIntoView({block:'nearest'});
    };
    setTimeout(() => draw(true), 0); draw(); return list;
  }, [{l:t('cancel'), v:null}, {l:t('npGo'), v:() => npReady(p) ? 'go' : 'again', pri:true}], {nolog:true, noinput:true});
}
const npConfOk = (p) => !!p.T && (!!p.nm || (!!p.m && !!p.conf && (p.conf !== 'profile' || !!p.q))), npReady = (p) => !p.step && !!p.ok[1] && !!p.ok[2] && !!p.ok[3];
/* where the project goes: an empty folder of this device, always. Never the root of a disk, nor inside the source */
const dirUsed = async (hd) => { for (const k of (await Fsx.kids(hd)).keys()) if (!JUNK.test(k)) return true; return false; };
async function npWhere(p){
  for (;;){
    let hd; try { hd = await window.showDirectoryPicker({id:'etxcopy', mode:'readwrite', startIn:'documents'}); } catch (e) { return null; }
    const title = t('np3'), name = dirName(hd), no = async (id, s) => await dialog(title, h('p', {class:'warn', id, text:s}), [{l:t('cancel'), v:null}, {l:t('trPickAgain'), v:'again', pri:true}], {nolog:true}) === 'again';
    if (!(await grant(hd))){ await dialog(title, h('p', {text:t('exPerm', {name})})); return null; }
    let inside = false; if (p.src && !p.src.hd.ro) try { inside = await hd.isSameEntry(p.src.hd) || (await p.src.hd.resolve(hd)) !== null; } catch (e) {}
    const say = inside ? ['rcSame', t('rcSame')] : rootOf(hd) === true ? ['npRoot', t('npNotRoot', {name})] : await dirUsed(hd) ? ['npFull', t('npNotEmpty', {name})] : null;
    if (!say) return {self:hd}; if (!(await no(...say))) return null;
  }
}
/* the project written: the whole structure, then its settings file and its model when they are new. → 'open', 'left' (made, not opened), or false (nothing left behind) */
async function npCreate(p, lone){
  const over = new Map(p.over); let m = p.m, out = null, text = null, file = '';
  if (p.nm){ const g = await buildModel(p.full, p.T, p.nm, p.m); if (!g) return false; for (const [k, x] of g.files) over.set(k, x); out = g.out; file = g.file; }
  else {
    const name = m.name || m.file.replace(/\.ya?ml$/i, ''), at = p.T.txt(m) || SWDIR + fileOfModel(m); file = fileOfModel(m);
    if (p.conf === 'new') text = blankTxt(); else if (p.conf === 'profile'){ out = buildProfile(p.q, name, m.text, p.T.radio); text = out.text; }
    else if (p.conf === 'draft'){ text = lone.text; let s = null; try { s = await Store.kvGet('wsDraft'); } catch (e) {} if (s && s.file === lone.file && s.model && MODEL.read(s.model.text).name === m.name) over.set(m.path.toLowerCase(), {path:m.path, data:enc8(s.model.text)}); }
    if (text !== null) over.set(at.toLowerCase(), {path:at, data:enc8(text)});
  }
  let d;
  try {
    if (p.dst.app) d = {hd:await APPFS.create(p.name), app:true};
    else { d = {hd:p.dst.self}; if (await dirUsed(d.hd)){ await dialog(t('np3'), h('p', {class:'warn', id:'npFull', text:t('npNotEmpty', {name:dirName(d.hd)})})); p.dst = null; p.ok[3] = false; p.step = 3; return false; } }
  } catch (e) { await dialog(t('pjNew'), h('p', {class:'warn', id:'npFail', text:t('rcFail', {e:e.message || e})})); return false; }
  const src = {hd:p.base, label:p.arch ? p.arch.file : p.say ? p.say.label : dirName(p.base), yml:p.T.radio, raw:!!(p.arch && p.arch.whole)};
  if (!(await copyRadio(src, d, over, p.src && p.src.root !== false && !p.src.hd.ro))) return false;
  const key = 'struct:' + Math.random().toString(36).slice(2, 10); await ownFrom(p.src && p.src.hd, key);
  return await enterProject(d.hd, {want:file, out, rec:{key, segs:[d.hd.name], name:d.hd.name}}) ? 'open' : (showWelcome(), 'left');
}
/* what the editor made in the models of the source, it may still change in their copy */
async function ownFrom(hd, key){
  if (!hd || hd.ro) return; const own = ls.get('etxm.own', {}); let n = 0;
  for (const d of await destList()){ let same = false; try { same = !!d.hd && await d.hd.isSameEntry(hd); } catch (e) {} if (!same) continue;
    for (const pre of ['dest:' + d.id + '|', (d.key || 'struct:' + d.name) + '|']) for (const k of Object.keys(own)) if (k.startsWith(pre)){ own[key + '|' + k.slice(pre.length)] = JSON.parse(JSON.stringify(own[k])); n++; } }
  if (n) ls.set('etxm.own', own);
}
/* the radio found: its name, its version, how many models */
async function radioSay(p){
  let y = '', n = 0; try { const b = await Fsx.read(p.hd, '/RADIO/radio.yml'); if (b) y = dec8(b); } catch (e) {}
  try { const m = await Fsx.get(p.hd, 'MODELS'); if (m && m.kind === 'directory') for (const [k, x] of await Fsx.kids(m)) if (x.kind === 'file' && /\.ya?ml$/.test(k) && k !== 'labels.yml') n++; } catch (e) {}
  const rd = radioOfBoard(boardOf(y)), v = semverOf(y) || p.chk.ver;
  return {label:rd ? rd.model : boardOf(y).toUpperCase() || dirName(p.hd), say:[rd && rootOf(p.hd) === false ? rd.model : '', v ? 'EdgeTX ' + v : '', t('rcModels', {n})].filter(Boolean).join(' · ')};
}
const JUNK = /^(system volume information|\$recycle\.bin|lost\.dir|desktop\.ini|thumbs\.db|\.ds_store|\._.*|\.trash.*|\.spotlight.*|\.fseventsd|\.android_secure)$/i;
/* the whole structure but what is of no use here (logs, screenshots, firmwares, voices of the other languages; a backup is taken whole).
   over: files written in place of those of the source, or besides them. The models and the settings of the radio come last: a copy cut
   short never looks like a whole one. Every file is read again and compared; stopped or failed, what was copied is taken away. A damaged
   file of the card (a sound, a picture), or a name that the browser refuses, does not stop the copy: it is left out, and said */
async function copyRadio(src, d, over, eject){
  let stop = false, n = 0, fail = null; const name = src.label, out = [], refused = (e) => e && e.name === 'TypeError', there = () => folderThere(src.hd);
  Busy.open(t('rcCopying', {name}), 'read');
  try {
    const voice = ((/^ttsLanguage:[ \t]*"?([A-Za-z]{2,3})/m.exec(src.yml) || [])[1] || '').toLowerCase(), list = [];
    const walk = async (from, to, path) => { for (const [k, x] of await Fsx.kids(from)){ if (stop) return; if (JUNK.test(k)) continue; const p = path + '/' + x.name;
      if (x.kind === 'file'){ if (!over.has(p.toLowerCase())) list.push({x, to, p}); continue; }
      let sub; try { sub = await to.getDirectoryHandle(x.name, {create:true}); } catch (e) { if (!refused(e)) throw e; out.push(p); continue; } Busy.step(p);
      if (!src.raw){ if (!path && /^(logs|screenshots|firmware)$/.test(k)) continue; if (/^\/scripts\/swpage\/backup$/i.test(p)) continue;
        if (/^\/sounds$/i.test(path) && voice && k !== voice && voices.has(voice)) continue; }
      await walk(x, sub, p); } };
    const snd = await Fsx.get(src.hd, 'SOUNDS'), voices = snd && snd.kind === 'directory' ? await Fsx.kids(snd) : new Map();
    await walk(src.hd, d.hd, ''); for (const x of over.values()) list.push({p:x.path, data:x.data});
    const late = (p) => p.split('/').length < 3 ? 2 : /^\/(models|radio)\//i.test(p) ? 1 : 0;
    Busy.open(t('rcCopying', {name}), 'write'); Busy.stop = () => { stop = true; }; Busy.total(list.length);
    for (const k of [0, 1, 2]){ const q = list.filter(f => late(f.p) === k); let i = 0;
      const one = async () => { while (i < q.length && !stop && !fail){ const f = q[i++]; Busy.step(f.p.slice(1));
        if (f.data){ try { await Fsx.write(d.hd, f.p, f.data); n++; } catch (e) { fail = fail || new Error(f.p.slice(1) + ' : ' + (e.message || e)); } continue; }
        let a; try { a = new Uint8Array(await (await f.x.getFile()).arrayBuffer()); } catch (e) { if (!k && await there()) out.push(f.p); else fail = fail || new Error(f.p.slice(1) + ' : ' + (e.message || e)); continue; }
        try { const o = await f.to.getFileHandle(f.x.name, {create:true}), w = await o.createWritable(); await w.write(new Blob([a])); await w.close();
          if (!sameBytes(new Uint8Array(await (await o.getFile()).arrayBuffer()), a)) throw new Error(t('exReadBack', {file:f.p})); n++; } catch (e) { if (refused(e)) out.push(f.p); else fail = fail || new Error(f.p.slice(1) + ' : ' + (e.message || e)); } } };
      await Promise.all(k ? [one()] : [one(), one(), one()]); }
  } catch (e) { fail = fail || e; }
  if (!stop && !fail){ await Busy.done([t('rcDone', {n, name:d.hd.name}), src.raw ? '' : t('rcNot'), out.length ? t('rcSkip', {l:out.slice(0, 6).map(x => x.slice(1)).join(', ') + (out.length > 6 ? '…' : '')}) : ''], eject ? t('rcEject') : false); return true; }
  Busy.stop = null; let clean = true;
  try { if (d.app) await APPFS.remove(d.hd.app); else if (d.made) await d.made.removeEntry(d.hd.name, {recursive:true}); else for (const [, x] of await Fsx.kids(d.hd)) if (!JUNK.test(x.name)) await d.hd.removeEntry(x.name, {recursive:true}); } catch (e) { clean = false; }
  await Busy.fail([fail ? t('rcFail', {e:fail.message || fail}) : t('rcStop'), clean ? t('rcClean') : t('rcLeft', {name:d.hd.name})]); return false;
}

/* ---------- static UI wiring ---------- */
function buildChrome(){
  document.documentElement.lang = L; document.documentElement.dir = I18N.rtl() ? 'rtl' : 'ltr'; I18N.watch();
  $('#brandName').textContent = t('appName'); $('#brandSub').textContent = t('appSub'); $('.brand').title = t('aboutVer', {v:APP_VERSION, w:SWPKG.version}); if (!window.__verLogged){ window.__verLogged = 1; logAdd('info', t('aboutVer', {v:APP_VERSION, w:SWPKG.version})); }
  const set = (id, svg, label) => { const b = $(id); b.innerHTML = svg + '<span class="lbl">' + esc(label) + '</span>'; b.title = label; b.setAttribute('aria-label', label); };
  set('#bOpen', SVG.mport, t('pjMenu')); $('#bOpen').title = t('pjMenu') + ' (Ctrl+O)'; set('#bSave', SVG.xport, t('exportBtn'));
  /* short labels, used when the window is too narrow for the full ones (fitTop) */
  $('#bOpen').insertAdjacentHTML('beforeend', '<span class="lbs">' + esc(t('pjMenu')) + '</span>'); $('#bSave').insertAdjacentHTML('beforeend', '<span class="lbs">' + esc(t('saveShort')) + '</span>');
  set('#bUndo', SVG.undo, t('undo')); set('#bRedo', SVG.redo, t('redo')); set('#bTool', SVG.gear, [t('logTitle'), t('docs'), t('toolTitle')].join(' · ')); set('#bDocs', SVG.book, t('docs')); set('#bSet', SVG.wrench, t('toolTitle')); set('#hubX', SVG.close, t('close')); modelBtn(); set('#bClose', SVG.fclose, t('closeFile')); set('#bInstall', SVG.plus, t('appInstall')); set('#bQuit', SVG.exit, t('quit'));
  $('#fname').setAttribute('aria-label', t('fileName')); for (const id of ['#bRename', '#mvRename']){ set(id, SVG.edit, t('rnT')); $(id).onclick = () => renameModel(); }
  $('#drawerTitle').textContent = t('issuesTitle');
  { const e = $('#uiLang'); if (!e.options.length) e.append(...UI_LANGS.map(([k, n]) => h('option', {value:k, lang:k, text:n}))); e.value = L; }
  Hub.texts();
}
function wire(){
  const free = (fn) => () => { if (MV.on && MV.guard()) return; fn(); };   /* a change being typed in the Model view: confirmed or cancelled first */
  $('#bModel').onclick = () => MV.on ? MV.close() : MV.open();
  $('#bOpen').onclick = free(openMenu); $('#bSave').onclick = free(exportMenu);
  $('#bUndo').onclick = undo; $('#bRedo').onclick = redo; $('#bCheck').onclick = () => $('#drawer').classList.contains('open') ? closeIssues() : openIssues();
  $('#drawerClose').onclick = closeIssues;
  $('#fname').onchange = (e) => { let v = e.target.value.trim().replace(/[\\/:*?"<>|]/g, ''); if (!v) v = 'MonModele'; if (!/\.txt$/i.test(v)) v += '.txt'; if (v !== S.file){ S.file = v; S.handle = null; S.dirty = true; S.cleanText = null; } refresh('all'); };
  $('#uiLang').onchange = (e) => setUiLang(e.target.value);
  Hub.wire(); $('#bDocs').onclick = openDocs; $('#bClose').onclick = closeFile; $('#bQuit').onclick = () => { if (!(MV.on && MV.guard())) quitApp(); };
  /* Android and iOS keep an app in memory after it closes itself: there, Quit is no use, and the system's own
     gesture does it better. It stays on a computer, where an installed app does close */
  document.documentElement.classList.toggle('noquit', isMobile());
  phoneSetup();
  $('#scr').addEventListener('click', onCanvasClick);
  $('#scr').addEventListener('pointerdown', (ev) => { if (S.mode !== 'edit' || !S.cfg) return; const hh = cpHitAt(ev.clientX, ev.clientY); if (hh && (hh.type === 'btn' || hh.type === 'cell')) cpStart(ev, hh.type === 'cell' ? {type:'cell', n:hh.n} : {type:'btn', ref:hh.ref, n:hh.n}, hh.rect, null); });
  /* phone: the browser bars that come and go while scrolling change the height a little: nothing to redraw then */
  let vw0 = window.innerWidth, vh0 = window.innerHeight;
  window.addEventListener('resize', () => {
    const w = window.innerWidth, hh = window.innerHeight;
    if (w === vw0 && Math.abs(hh - vh0) < 160 && matchMedia('(pointer: coarse)').matches) return;
    vw0 = w; vh0 = hh; if (S.cfg){ layoutCols(); drawMain(); } });
  /* the preview depends on the width of its column only */
  let roW = -1;
  if (window.ResizeObserver) new ResizeObserver((en) => { const w = Math.round(en[0].contentRect.width); if (w === roW) return; roW = w; if (S.cfg) drawMain(); }).observe($('#stageMain'));
  if (window.ResizeObserver) new ResizeObserver(() => { if (S.cfg && !S.gp) GRP.fit(); }).observe($('#strip')); if (document.fonts) document.fonts.addEventListener('loadingdone', () => { if (S.cfg) GRP.fit(); });
  if (window.IntersectionObserver) new IntersectionObserver((en) => { mainSeen = en[en.length - 1].isIntersecting; if (mainSeen && S.cfg) drawMain(true); }).observe($('#scr'));
  const onScroll = () => { scrollT = Date.now(); };
  $('#app').addEventListener('scroll', onScroll, {passive:true}); window.addEventListener('scroll', onScroll, {passive:true});
  document.addEventListener('keydown', (e) => {
    const ae = document.activeElement;
    /* a switch (checkbox) keeps the keyboard shortcuts: only text fields and lists take the keys */
    const typing = !!ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName) && !(ae.tagName === 'INPUT' && /^(checkbox|radio|button)$/i.test(ae.type));
    const mod = e.ctrlKey || e.metaKey;
    if (Busy.on){ e.preventDefault(); return; }
    if ($('#modal').classList.contains('open') || Tour.on) return;
    /* Save and Export: on every page, the whole set */
    if (mod && e.key.toLowerCase() === 's'){ e.preventDefault(); if (S.cfg && !(MV.on && MV.guard())){ if (e.shiftKey) saveCopy(); else saveHere(); } return; }
    if (MV.on && mod && !typing && ['z', 'y'].includes(e.key.toLowerCase())){ e.preventDefault(); e.key.toLowerCase() === 'y' || e.shiftKey ? redo() : undo(); return; }
    if (MV.on){ if (e.key === 'Escape' && !typing){ e.preventDefault(); if ($('#drawer').classList.contains('open')) closeIssues(); else MV.close(); } return; }   /* model view: none of the editing shortcuts */
    if (mod && e.key.toLowerCase() === 'o'){ e.preventDefault(); if (S.cfg) openMenu(); return; }
    if (mod && e.key === ','){ e.preventDefault(); openTool(); return; }
    if (typing) return;
    if (e.key === '?' || e.key === 'F1'){ e.preventDefault(); showKeys(); return; }
    if (!S.cfg) return;
    if (mod && e.key.toLowerCase() === 'z'){ e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && e.key.toLowerCase() === 'y'){ e.preventDefault(); redo(); return; }
    if (mod || e.altKey) return;
    /* E = EDITION; T = TEST (S kept: it was the key of SIMULATION) */
    if (['e', 't', 's'].includes(e.key.toLowerCase())){ setMode(e.key.toLowerCase() === 'e' ? 'edit' : 'test'); return; }
    if (e.key.toLowerCase() === 'v'){ $('#bCheck').click(); return; }
    if (e.key.toLowerCase() === 'h'){ openHistory(); return; }
    if (S.gp && e.key === 'Enter'){ e.preventDefault(); gpConfirm(); return; }
    if (e.key === 'Escape'){ if (S.gp) gpCancel(); else if ($('#drawer').classList.contains('open')) closeIssues(); else if (S.sel){ S.sel = null; refresh('all'); } return; }
    if (e.key === 'PageDown' || e.key === 'PageUp'){ e.preventDefault(); stepPage(e.key === 'PageDown' ? 1 : -1); return; }
    if (S.mode === 'edit' && /^[1-6]$/.test(e.key) && ['page', 'footer'].includes(S.view)){ const n = +e.key; if (n <= U.nButtons(S.cfg)){ S.sel = {kind:'btn', n}; refresh('all'); } return; }
    if (S.mode === 'test'){
      if (/^[1-6]$/.test(e.key)){ press(+e.key, S.footerShow); }
      else if (e.target.type === 'range') return;   /* the arrows move the range */
      else if (e.key === 'ArrowRight') navPage(1); else if (e.key === 'ArrowLeft') navPage(-1);
      else if (e.key.toLowerCase() === 'f' && S.cfg.footer) testFooter(!S.footerShow);
    }
  });
  /* drag & drop of a file anywhere */
  let dc = 0;
  window.addEventListener('dragenter', (e) => { if (e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files')){ dc++; document.body.classList.add('dragging'); } });
  window.addEventListener('dragleave', () => { dc = Math.max(0, dc - 1); if (!dc) document.body.classList.remove('dragging'); });
  window.addEventListener('dragover', (e) => { if (e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files')) e.preventDefault(); });
  window.addEventListener('drop', async (e) => { if (!e.dataTransfer || !e.dataTransfer.files.length) return; e.preventDefault(); dc = 0; document.body.classList.remove('dragging'); if (Busy.on || $('#modal').classList.contains('open')) return; dropped(e.dataTransfer.files[0]); });
  /* a phone may close the app at any time once it is hidden: the work is kept at that moment */
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveDraftNow(); else testRun(); });
  window.addEventListener('pointerdown', () => { tMoved = Date.now(); }, {capture:true, passive:true});
  window.addEventListener('pagehide', saveDraftNow);
  window.addEventListener('beforeunload', (e) => { if (Busy.on && Busy.state === 'run'){ e.preventDefault(); e.returnValue = ''; return; } if (anyDirty()) saveDraftNow(); if (!leaving && somethingOpen()){ e.preventDefault(); e.returnValue = ''; } });
  BackKey.start();
  /* switch names for suggestion lists */
  const dlst = $('#swnames');
  const names = ['AUTO', 'T1-', 'T1+', 'T2-', 'T2+', 'T3-', 'T3+', 'T4-', 'T4+', 'Ail-', 'Ail+', 'Ele-', 'Ele+', 'Thr-', 'Thr+', 'Rud-', 'Rud+', 'Prf-', 'Prf+', 'Dir-', 'Dir+', 'Gaz-', 'Gaz+'];
  for (const s of 'ABCDEFGH') for (const p of ['^', '-', '_']) names.push('S' + s + p);
  for (let i = 1; i <= 64; i++) names.push('L' + String(i).padStart(2, '0'));
  dlst.replaceChildren(...names.map(n => h('option', {value:n})));
}
/* the work not saved yet, kept on this device: the buttons at once, and the whole set (model, radio settings, files
   added) so that nothing is lost when the phone closes the app or the browser stops */
function saveDraftNow(){
  if (!S.cfg || !anyDirty()) return;
  wasSave(); const ts = Date.now(); ls.set('etxm.draft', {file:S.file, text:U.serialize(S.cfg), ts});
  stashSet('wsDraft', ts);
}

/* can this page write straight into the user's files? (File System Access) */
function fsaInfo(){
  const why = !window.isSecureContext ? 'insecure' : window.self !== window.top ? 'frame' : !window.showDirectoryPicker ? 'browser' : '';
  const m = /(Chrome|Edg|Firefox|Version)\/(\d+)/.exec(navigator.userAgent || ''); const br = m ? (m[1] === 'Edg' ? 'Edge' : m[1] === 'Version' ? 'Safari' : m[1]) + ' ' + m[2] : '?';
  return why ? t('fsaNo', {why:t('fsaWhy_' + why), br, proto:location.protocol}) : t('fsaYes', {br});
}
/* ---------- phone: full screen (no address bar) and a top bar that slides away while scrolling ---------- */
function phoneSetup(){
  const b = $('#bFull'), standalone = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const paint = () => { const on = !!document.fullscreenElement; b.innerHTML = (on ? SVG.unfull : SVG.full) + '<span class="lbl"></span>'; b.title = b.ariaLabel = t(on ? 'fullOff' : 'fullOn'); };
  /* offered on touch screens, where the browser bars take room; not inside an installed app (no bars there) */
  if (document.fullscreenEnabled && matchMedia('(pointer: coarse)').matches && !standalone()){
    b.hidden = false; paint();
    b.onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen({navigationUI:'hide'}); } catch (e) { toast(t('fullFail')); } };
    document.addEventListener('fullscreenchange', paint);
  }
  /* narrow screens: the bar of the menus shows only when the page is scrolled right to the top; it hides as soon as the
     page moves down a few pixels. The top bar (E / T, save…) always stays, as on the Model page. A small margin keeps a slight bounce of the finger from making them blink;
     a page too short to scroll keeps them */
  const app = $('#app');
  app.addEventListener('scroll', () => {
    const body = document.body;
    if (!matchMedia('(max-width:700px)').matches){ body.classList.remove('hidetop'); return; }
    const y = app.scrollTop, hidden = body.classList.contains('hidetop');
    if (y <= 2){ if (hidden) body.classList.remove('hidetop'); return; }
    if (!hidden && y >= 6){
      const room = app.scrollHeight - app.clientHeight, bars = ($('#menus') || {}).offsetHeight;
      if (room > (bars || 0) + 24) body.classList.add('hidetop');
    }
  }, {passive:true});
}
/* ---------- installable app: served from this computer (http://localhost, offline app) or from the official
   https page, when its manifest sits beside index.html; a lone index.html (file, other page) is left as it is ---------- */
let installEvt = null;
async function appSetup(){
  const local = location.protocol === 'http:' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (!local && location.protocol !== 'https:') return;
  if (!local){ try { const r = await fetch('manifest.webmanifest', {method:'HEAD', cache:'no-store'}); if (!r.ok) return; } catch (e) { return; } }
  document.head.append(h('link', {rel:'manifest', href:'manifest.webmanifest'}), h('link', {rel:'apple-touch-icon', href:'icon-192.png'}),
    h('meta', {name:'apple-mobile-web-app-capable', content:'yes'}), h('meta', {name:'mobile-web-app-capable', content:'yes'}), h('meta', {name:'apple-mobile-web-app-title', content:'Switcher Config'}));
  const again = () => { if (document.body.classList.contains('home') && !$('#modal').classList.contains('open')) showWelcome(); };
  Inst.can = true; if (IN_APP) again(); setTimeout(() => { Inst.slow = true; if (!installEvt && !IN_APP && !Struct.ok() && !Struct.pending) again(); }, 'onbeforeinstallprompt' in window ? 2500 : 0);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; $('#bInstall').hidden = false; if (document.body.classList.contains('home') && !$('#modal').classList.contains('open')) showWelcome(); });
  window.addEventListener('appinstalled', () => { installEvt = null; $('#bInstall').hidden = true; toast(t('appInstalled')); });
  $('#bInstall').onclick = async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) {} installEvt = null; $('#bInstall').hidden = true; };
}

/* what the « Connect » part takes from the pages of buttons: their keys, what the screen of the radio shows, new buttons */
const annOf = (b, p) => p ? {t:p.replace(/^.*\//, '').replace(/\.wav$/i, ''), p} : null;
const WIREPG = {
  size:() => scr().split('x').map(Number), radio:() => S.radio, own:() => { const b = String(MV.board() || '').toLowerCase(); return !b || radioDef().board === b; }, fileRadio:() => { const b = String(MV.board() || '').toLowerCase(), r = radioOfBoard(b); return r ? r.name : b.toUpperCase(); }, four:() => !!radioDef().four,
  pages:() => S.cfg ? S.cfg.pages.map((p, i) => kvGet(p, 'NAME') || '') : [], page:() => S.page,
  /* a key: null when the page has nothing there; outs: what it switches; busy: a padlock, a window, a page arrow… */
  key:(page, n) => { const sec = page < 0 ? S.cfg && S.cfg.footer : S.cfg && S.cfg.pages[page]; if (!sec) return null; const e = U.effBtn(S.cfg, sec, n, page < 0); if (!e || !e.b || e.b.kind !== 'def') return null; const gi = U.groupOf(sec, n);
    return {role:U.btnRole(sec, n, page < 0), grp:gi >= 0 ? sec.groups[gi].sws.slice() : [n], label:plainTxt(e.b.txt) || (U.picto(e.b.txt) ? U.picto(e.b.txt).name : '') || 'SW' + n, outs:e.b.outs.length, ann:annOf(e.b, spOf(e.b)), annOff:annOf(e.b, spOffOf(e.b)), busy:!!(e.b.opts || []).length, on:!!(maskOf(sec, page, page < 0, 6) & 1 << (n - 1)), css:U.colorHex(e.b.on, '#21C55D')}; },
  /* the whole screen, bar at the top included, as the radio shows it */
  screen:(cv, page, w) => { if (!S.cfg) return false; const base = thumbBase(), i = Math.max(0, Math.min(page, S.cfg.pages.length - 1)), sig = thumbSig(base, i) + w; if (cv._sig === sig) return true; const [W, H, tb] = RADIO.screen(scr()), off = document.createElement('canvas'); off.width = W; off.height = H + tb; paint(off.getContext('2d'), scr(), i, {}); cv.width = Math.min(W, Math.round(w)); cv.height = Math.round(cv.width * (H + tb) / W); const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(off, 0, 0, cv.width, cv.height); cv._sig = sig; return true; },
  /* what the status table says of a channel: [{v, w:[text, announcement]}] */
  status:(ch) => { const c = S.cfg && S.cfg.status, out = []; if (c) for (const x of Object.values(c.cells)) if (+x.ch === ch + 1) for (const v of x.vals) if (isFinite(+v.v)) out.push({v:+v.v, w:[plainTxt(v.txt || ''), v.ann || '']}); return out; },
  /* keys without a button: one button each, or one group where a single one is on at a time. → numbers of their logical switches */
  make:(page, sws, labels, group) => { const outs = []; change(c => { const sec = c.pages[page]; sws.forEach((n, i) => { const b = U.newBtn(n), l = 'L' + String(freeL()).padStart(2, '0'); b.txt = labels[i]; b.ann = ''; b.outs = [l]; outs.push(+l.slice(1)); sec.btn[n] = b; }); if (group && sws.length > 1) sec.groups.push({sws:sws.slice(), type:'RADIO', pre:[], cm:''}); }); return outs; },
  /* buttons that switch nothing yet: a logical switch each */
  wire:(page, sws) => { const outs = []; change(c => { for (const n of sws){ const l = 'L' + String(freeL()).padStart(2, '0'); c.pages[page].btn[n].outs = [l]; outs.push(+l.slice(1)); } }); return outs; },
  /* the value a button gives to a variable */
  value:(page, isF, sw, i, v) => { const n = S.undo.length, m = Object.assign(MV.snap(), {sec:'wire'}); change(c => { const o = (isF ? c.footer : c.pages[page]).btn[sw].outs; o[i] = String(o[i]).replace(/=\s*-?\d+/, '=' + v); }); const c = S.undo.splice(n).find(x => typeof x === 'string'); if (c) S.undo.push({m, imp:W.imported, what:t('sWire'), on:'model', cfg:c}); renderTop(); },   /* undone from where it was made */
  /* a change of the buttons and the change of the model that goes with it: one step of Undo; the second refused, the first is taken back */
  pair:(f, g) => { const n = S.undo.length, k = f(), ok = g(k); if (!ok){ S.undo.length = n + 1; const e = S.undo.pop(); S.cfg = JSON.parse(e); S.lastKey = ''; dirtyNow(); simEnsure(); refresh('all'); return false; } queueMicrotask(() => { const l = S.undo.splice(n), m = l.find(x => typeof x !== 'string'); if (m) S.undo.push(Object.assign({}, m, {cfg:l.find(x => typeof x === 'string')})); else S.undo.push(...l); renderTop(); }); return true; },   /* the model writes its own step at the end of the action: after it */
  /* what turns the pages and opens the Footer menu: [what, switch as Test.named() reads it] */
  nav:() => { if (!S.cfg) return []; const l = (k, v, auto) => String(v || '').split(/[,\s]+/).filter(Boolean).map(x => [k, Test.named(U.up(x) === 'AUTO' ? auto : x)]).filter(x => x[1]); return l('prev', U.gval(S.cfg, 'PAGE_PREV'), 'T1-').concat(l('next', U.gval(S.cfg, 'PAGE_NEXT'), 'T1+'), S.cfg.footer ? footList().map(x => ['foot', Test.named(x)]).filter(x => x[1]) : [], U.gval(S.cfg, 'MUTE') ? [['mute', Test.named(U.gval(S.cfg, 'MUTE'))]].filter(x => x[1]) : []); },
  sounds:async () => { const src = srcStruct(), out = new Set(); if (src) try { for (const p of await src.list('/SOUNDS/' + radioVoice())){ const m = /\/([^/]{1,8})\.wav$/i.exec(p); if (m) out.add(m[1]); } } catch (e) {} for (const x of W.extra.values()){ const m = /^\/SOUNDS\/[^/]+\/([^/]{1,8})\.wav$/i.exec(x.path); if (m) out.add(m[1]); } return [...out].sort((a, b) => a.localeCompare(b)); },
  leds:async () => { const src = srcStruct(), out = new Set(Object.keys(LEDDATA.scripts)); if (src) try { const l = await src.list('/SCRIPTS/RGBLED'); if (l.some(f => /\.lua$/i.test(f))) out.clear(); for (const p of l){ const m = /\/([^/]{1,8})\.lua$/i.exec(p); if (m) out.add(m[1]); } } catch (e) {} return [...out].sort(); },
  hear:(name) => preview('/SOUNDS/' + radioVoice() + '/' + name + '.wav'), hearFile:(p) => preview(p), soundPath:(name) => '/SOUNDS/' + radioVoice() + '/' + name + '.wav', annPath:(name) => S.cfg ? sndPath(name) : '', scripts:(ctls, then) => LUAUI.view(ctls, then), scriptsBusy:() => LUAUI.busy, board:() => STICKUI.board(), ledLayout:() => STICKUI.lay(),
  save:(blob, name) => { const a = h('a', {href:URL.createObjectURL(blob), download:name}); window.__lastDownload = {name, blob}; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
};
/* ---------- the EdgeTX model view (read only): every setting of a model, in plain words (modelui.js) ---------- */
const VOX = VOXUI({h, t, toast, dialog, Store, Struct, Demo, Fsx, Snd, rootOf, treeCheck, destList, dirName, grant, askFiles, zipRead, zipMake, voiceLang, decodeWav, encodeWav, playBytes, wavInfo, toRadioWav, sndClean, pickSound, UI_LANGS, U, PEN:SVG.edit, lang:() => L});
const MV = MODELUI({h, t, $, toast, vox:() => VOX.view(), simple:() => !!P.simple, Struct, needSD, logAdd, dialog, coverPage, Busy, enc8, dec8, BACKUP_DIR, switcher:switcherApi, buttons:buttonsFor, chosenBoard:() => String(radioDef().board || '').toLowerCase(), btnOuts:(u, n, outs, what) => { const put = () => change(() => { (u.isF ? S.cfg.footer : S.cfg.pages[u.page]).btn[n].outs = outs; }); if (!MV.on){ put(); return true; } const k = S.undo.length, m = Object.assign(MV.snap(), {sec:'wire'}); put(); const c = S.undo.splice(k).find(x => typeof x === 'string'); if (c) S.undo.push({m, imp:W.imported, what:what || t('sWire'), on:'model', cfg:c}); renderTop(); MV.render(); return true; }, test:{T:Test, load:() => { if (tStale) testLoad(); return Test.sim; }, stale:(fresh) => { tStale = true; if (fresh) tFresh = true; }, now:testNow, run:testRun, reset:testReset, foot:testFooter, audio:testAudio, arm:setArmed, screen:testScreen, marks:() => TELEUI.marks(), stick:STICKUI.make, stickNote:STICKUI.noteEl, luaNote:() => LUAUI.noteEl(), bip:() => BIP.button(false), usb:() => USB.can ? [USB.button(false), USB.line()] : [null, null], usbSay:(k, i) => USB.say(k, i), usbMute:(n, isF) => USB.mutes(isF ? 'footer' : 'p' + S.page, n), telebar:() => { const b = TELEUI.bar(); if (b) setTimeout(() => { TELEUI.run(); TELEUI.paintBar(); }, 0); return b; }, sync:testToggles,
    state:() => ({arm:!!(S.cfg && armSpec()), footer:!!(S.cfg && S.cfg.footer), mute:S.cfg ? U.gval(S.cfg, 'MUTE') || '' : '', blink:!!S.cfg && needsAnim()})}, ground:groundStore, wires:wireStore, wirepg:WIREPG, linked:() => { if (S.cfg && !MV.on) refresh('all'); }, touch:setTouch, lcd:(b) => { const r = radioOfBoard(b); return r ? r.scr.split('x').map(Number) : null; }, closePanel:() => closeIssues(), btnPoints:btnPts, toButtons:() => { MV.close(); if (!MV.on) openIssues(); }, fmtDate,
  save:() => saveHere(), demo:() => Demo.on, openMenu:() => openMenu(), hasSet:() => !!S.cfg, placeName:() => Struct.ok() ? Struct.label || Struct.name : '', isDirtyTxt:() => !!(S.cfg && S.dirty),
  ensureModel:async () => { if (S.cfg && !MV.getSet() && Struct.ok()){ try { await syncModelFor(S.file); } catch (e) {} } },
  modelChanged:() => { chSrc.key = ''; if (MV.dirty) saveDraftSoon(); if (S.cfg){ dirtyNow(); validateNow(); refresh('top'); } },
  addModelVersion,
  modelVersions:async (file) => { try { return await Store.list('model:' + file); } catch (e) { return []; } },
  ownLs:(path) => { if (!path) return []; const o = ls.get('etxm.own', {})[Struct.key() + '|' + path.toLowerCase()]; return o ? o.ls : []; },
  onEnter:() => { document.body.classList.remove('home'); MV.prev = !$('#app').hidden ? 'app' : 'welcome'; $('#app').hidden = true; $('#welcome').hidden = true; $('#bClose').hidden = !somethingOpen(); $('#fname').closest('.fname').hidden = true; for (const id of ['#bSave', '#bCheck', '#bUndo', '#bRedo']){ $(id).hidden = false; if (id === '#bSave' || id === '#bCheck') $(id).disabled = false; $(id).classList.remove('blocked'); } closeIssues(); MV.dirtyMark();
    modelBtn(); modeBtn(); setTimeout(fitTop, 0); },
  did:(s2, what) => { S.undo.push({m:s2, imp:s2.imp, what:what || t('mvBtn'), on:MV.on ? 'model' : 'buttons'}); if (S.undo.length > 200) S.undo.shift(); S.redo = []; S.lastKey = ''; renderTop(); }, forget:histForget, imported:() => W.imported, changeText:(c) => modelChangeText(c),
  taken:() => { W.imported = true; saveDraftSoon(); renderTop(); },
  onRender:() => { modeBtn(); renderTop(); if (MV.on) $('#bClose').hidden = !somethingOpen(); if ($('#drawer').classList.contains('open')) renderIssues(); fitTop(); },
  crit:critBox, themes:{list:async () => { const src = srcStruct(); return src ? srcThemes(src) : []; }, file:async (p) => { const x = W.extra.get(p.toLowerCase()); if (x) return x.data; const src = srcStruct(); return src ? src.read(p) : null; }, add:(files) => { for (const f of files) W.extra.set(f.path.toLowerCase(), f); }, drop:(folder) => { for (const k of [...W.extra.keys()]) if (k.startsWith('/themes/' + folder.toLowerCase() + '/')) W.extra.delete(k); }, photos:() => Struct.ok() ? Struct.list('/', /\.(png|jpe?g|bmp|webp)$/i) : [], photo:(p) => Struct.file(p)},
  onLeave:() => { closeIssues(); $('#bMode').hidden = true; $('#mvName').hidden = true; modelBtn(); document.body.classList.toggle('isdirty', anyDirty()); if (S.cfg){ showApp(); refresh('all'); } else showWelcome(); }});
if (window.__etxTest) Object.assign(window.__etxTest, {Demo, Struct, Store, prefs:P, APPFS, VOX, NEWMODEL, example:async () => loadText(await sampleText(), 'Exemple.txt', null, null), demo:openDemo, text:() => U.serialize(S.cfg), newText:async (name) => { await loadText(blankTxt(), U.modelFile(name || 'MonModele'), null, null); S.mode = 'edit'; S.dirty = true; S.cleanText = null; refresh('all'); }, texts:() => Object.fromEntries([...Object.keys(UI_TEXT.en), ...Object.keys(MODELUI_TEXT.en)].map(k => [k, t(k)])), openText:async (text, name, date) => { S.fileDate = date || 0; await loadText(text, name, null, 'opened'); }, MV, W, S, I18N, setUiLang, MAN_PART, T:Test, Tele:TELEUI, Sticks:STICKUI, Bip:BIP, Usb:USB, run:testRun, Snd, Lua:LUAUI, used:() => readUsed(srcStruct(), S.cfg, (MV.getSet() || {}).text, W.radio), change, refresh, zone:testZone, drawn:0, hits:() => ({hits, cv:$("#scr"), w:RADIO.screen(scr())[0]}), redraw:() => { thumbMem = new Map(); refresh('all'); }});   /* the browser tests look inside; never set otherwise */
/* ---------- start ---------- */
(async () => {
  buildChrome(); wire(); appSetup(); applyComfort();
  await Store.init();
  purgeAll();
  const L = ls.get('etxm.last', null), draft = ls.get('etxm.draft', null), demo = location.hash === '#demo';
  await Struct.restore();
  applyBg();
  if (!demo) await checkInterrupted();
  /* back from an update: the work as it was */
  if (await unstashWork()) {}
  /* the address with #demo: the demo at once; leaving it leads to the start page, where the work in progress is waiting */
  else if (demo){ try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} await openDemo(); }
  else if (!(draft && draft.text) && L && L.file && !L.closed && await resumeLast()) {} else showWelcome();
  try { if (window.claude && window.claude.use){ window.claude.use('downloads').then(d => { dl = d || null; }).catch(() => {}); } } catch (e) {}
})();
}
