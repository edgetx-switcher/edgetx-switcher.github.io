/* A project kept inside the application, for the browsers that give no access to the folders of the device (iPhone, iPad, Firefox).
   Seen from the editor it is a folder like the others: the same calls as the folders of Chrome and Edge (entries, getFileHandle,
   createWritable…). Behind: IndexedDB, the names in one store and the contents in another, so that opening a project reads only its
   names. A file and its name are written in one transaction: never one without the other. */
const APPFS = (() => {
  const DB = 'edgetx-switcher-projects', done = (tx) => new Promise((res, rej) => { tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error('abort')); });
  const ask = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  let opening = null; const roots = new Map();
  function base(){
    return opening || (opening = new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('projects', {keyPath:'id'}); d.createObjectStore('names', {keyPath:['p', 'k']}); d.createObjectStore('data', {keyPath:['p', 'k']}); };
      r.onsuccess = () => { const d = r.result; d.onclose = d.onversionchange = () => { try { d.close(); } catch (e) {} opening = null; }; res(d); };
      r.onerror = () => { opening = null; rej(r.error); };
    }));
  }
  const range = (p) => IDBKeyRange.bound([p, ''], [p, '\uffff']), key = (path) => path.toLowerCase();
  const nf = () => new DOMException('not found', 'NotFoundError');
  class Fil {
    constructor(app, path, ts){ this.kind = 'file'; this.app = app; this.path = path; this.name = path.split('/').pop(); this.ts = ts || 0; }
    async getFile(){ const d = await base(), x = await ask(d.transaction('data').objectStore('data').get([this.app, key(this.path)])); if (!x) throw nf(); return new File([x.data], this.name, {lastModified:this.ts || Date.now()}); }
    async createWritable(){
      const parts = [], me = this;
      return {write:async (b) => { parts.push(b); }, abort:async () => { parts.length = 0; }, close:async () => {
        const data = new Uint8Array(await new Blob(parts).arrayBuffer()), ts = Date.now(), d = await base(), tx = d.transaction(['names', 'data'], 'readwrite'), k = key(me.path);
        tx.objectStore('names').put({p:me.app, k, path:me.path, ts}); tx.objectStore('data').put({p:me.app, k, data}); await done(tx); me.ts = ts;
      }};
    }
    async isSameEntry(o){ return !!o && o.app === this.app && o.kind === 'file' && key(o.path) === key(this.path); }
    async queryPermission(){ return 'granted'; }
    async requestPermission(){ return 'granted'; }
  }
  class Dir {
    constructor(app, path, name){ this.kind = 'directory'; this.app = app; this.path = path; this.name = name; this.kids = new Map(); }
    async *entries(){ for (const [, x] of [...this.kids]) yield [x.name, x]; }
    async getDirectoryHandle(name, o){
      const x = this.kids.get(name.toLowerCase()); if (x){ if (x.kind !== 'directory') throw new DOMException('a file has this name', 'TypeMismatchError'); return x; }
      if (!(o && o.create)) throw nf(); const n = new Dir(this.app, this.path + '/' + name, name), d = await base(), tx = d.transaction('names', 'readwrite');
      tx.objectStore('names').put({p:this.app, k:key(n.path), path:n.path, dir:1}); await done(tx); this.kids.set(name.toLowerCase(), n); return n;
    }
    async getFileHandle(name, o){
      const x = this.kids.get(name.toLowerCase()); if (x){ if (x.kind !== 'file') throw new DOMException('a folder has this name', 'TypeMismatchError'); return x; }
      if (!(o && o.create)) throw nf(); const n = new Fil(this.app, this.path + '/' + name, Date.now()), d = await base(), tx = d.transaction(['names', 'data'], 'readwrite'), k = key(n.path);
      tx.objectStore('names').put({p:this.app, k, path:n.path, ts:n.ts}); tx.objectStore('data').put({p:this.app, k, data:new Uint8Array()}); await done(tx); this.kids.set(name.toLowerCase(), n); return n;
    }
    async removeEntry(name, o){
      const x = this.kids.get(name.toLowerCase()); if (!x) throw nf(); if (x.kind === 'directory' && x.kids.size && !(o && o.recursive)) throw new DOMException('not empty', 'InvalidModificationError');
      const d = await base(), tx = d.transaction(['names', 'data'], 'readwrite'), k = key(x.path);
      for (const s of ['names', 'data']){ tx.objectStore(s).delete([this.app, k]); if (x.kind === 'directory') tx.objectStore(s).delete(IDBKeyRange.bound([this.app, k + '/'], [this.app, k + '/\uffff'])); }
      await done(tx); this.kids.delete(name.toLowerCase());
    }
    async isSameEntry(o){ return !!o && o.app === this.app && o.kind === 'directory' && key(o.path) === key(this.path); }
    async resolve(o){ if (!o || o.app !== this.app) return null; const a = key(this.path), b = key(o.path); return b === a ? [] : b.startsWith(a + '/') ? o.path.slice(this.path.length + 1).split('/') : null; }
    async queryPermission(){ return 'granted'; }
    async requestPermission(){ return 'granted'; }
  }
  return {
    ok:async () => { try { await base(); return true; } catch (e) { return false; } },
    async create(name){
      const id = Math.random().toString(36).slice(2, 12), d = await base(), tx = d.transaction('projects', 'readwrite'); tx.objectStore('projects').put({id, name, ts:Date.now()}); await done(tx);
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}   /* asked to the browser: not to be cleared by itself */
      const r = new Dir(id, '', name); roots.set(id, r); return r;
    },
    /* the folder of a project, with its names; null when it is not there any more */
    async get(id){
      if (roots.has(id)) return roots.get(id);
      const d = await base(), pr = await ask(d.transaction('projects').objectStore('projects').get(id)); if (!pr) return null;
      const names = await ask(d.transaction('names').objectStore('names').getAll(range(id))), root = new Dir(id, '', pr.name), dirs = new Map([['', root]]);
      const dirOf = (path) => { const k = key(path); let x = dirs.get(k); if (!x){ const i = path.lastIndexOf('/'), up = dirOf(path.slice(0, i)); x = new Dir(id, path, path.slice(i + 1)); up.kids.set(x.name.toLowerCase(), x); dirs.set(k, x); } return x; };
      for (const n of names) if (n.dir) dirOf(n.path);
      for (const n of names) if (!n.dir){ const i = n.path.lastIndexOf('/'), f = new Fil(id, n.path, n.ts); dirOf(n.path.slice(0, i)).kids.set(f.name.toLowerCase(), f); }
      roots.set(id, root); return root;
    },
    async remove(id){ const d = await base(), tx = d.transaction(['projects', 'names', 'data'], 'readwrite'); tx.objectStore('projects').delete(id); tx.objectStore('names').delete(range(id)); tx.objectStore('data').delete(range(id)); await done(tx); roots.delete(id); },
    /* what is kept in the settings of the editor: such a folder is named by its number, the folders of the browser as they are */
    pack:(h) => h && h.app ? {app:h.app} : h,
    async unpack(h){ if (!h || !h.app || h.entries) return h; try { return await APPFS.get(h.app); } catch (e) { return null; } }
  };
})();
