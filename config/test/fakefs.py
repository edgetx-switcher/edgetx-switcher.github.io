"""In-memory file system with directory handles (as Chrome / Edge give them), for the browser tests."""
# an in-memory file system with directory handles, as Chrome / Edge give them
FAKE_TREES = r'''
(() => {
  const enc = s => new TextEncoder().encode(s);
  const perm = {queryPermission: async () => 'granted', requestPermission: async () => 'granted'};
  const Fil = (name, data) => Object.assign({kind:'file', name, data,
    async getFile(){ if (window.__slowRead) await new Promise(r => setTimeout(r, window.__slowRead)); return new File([this.data], this.name); }, async isSameEntry(o){ return o === this; },
    async createWritable(){ const me = this, parts = []; return {
      write: async (b) => { parts.push(b instanceof Blob ? new Uint8Array(await b.arrayBuffer()) : typeof b === 'string' ? enc(b) : new Uint8Array(b)); },
      close: async () => { if (window.__slow) await new Promise(r => setTimeout(r, window.__slow)); const n = parts.reduce((s, x) => s + x.length, 0), o = new Uint8Array(n); let p = 0; for (const x of parts){ o.set(x, p); p += x.length; }
        if (window.__failOn === me.name){ window.__failOn = null; me.data = o.slice(0, 3); return; }
        me.data = o; window.__writes.push(me.name); } }; }}, perm);
  const Dir = (name) => Object.assign({kind:'directory', name, c:new Map(),
    async *entries(){ if (window.__slowList){ window.__lists = (window.__lists || 0) + 1; await new Promise(r => setTimeout(r, window.__slowList)); } for (const [n, x] of this.c) yield [n, x]; },
    async getDirectoryHandle(n, o){ let x = this.c.get(n); if (!x){ if (!(o && o.create)) throw new DOMException('nf', 'NotFoundError'); x = Dir(n); this.c.set(n, x); } return x; },
    async getFileHandle(n, o){ let x = this.c.get(n); if (!x){ if (!(o && o.create)) throw new DOMException('nf', 'NotFoundError'); x = Fil(n, new Uint8Array()); this.c.set(n, x); } return x; },
    async removeEntry(n){ this.c.delete(n); window.__removed.push(n); }, async isSameEntry(o){ return o === this; },
    async resolve(h){ const walk = (d, p) => { for (const [n, x] of d.c){ if (x === h) return p.concat(n); if (x.c){ const r = walk(x, p.concat(n)); if (r) return r; } } return null; }; return h === this ? [] : walk(this, []); }}, perm);
  window.__writes = []; window.__removed = []; window.__trees = {};
  window.__tree = (name, files) => { const root = Dir(name);
    for (const [p, txt] of Object.entries(files)){ const parts = p.split('/').filter(Boolean); let d = root;
      for (const q of parts.slice(0, -1)){ let x = d.c.get(q); if (!x){ x = Dir(q); d.c.set(q, x); } d = x; }
      const last = parts[parts.length - 1]; if (txt === null){ if (!d.c.get(last)) d.c.set(last, Dir(last)); } else d.c.set(last, Fil(last, txt && txt.b64 ? Uint8Array.from(atob(txt.b64), c => c.charCodeAt(0)) : enc(txt))); }
    return (window.__trees[name] = root); };
  window.__get = (root, p) => { let d = root; for (const q of p.split('/').filter(Boolean)){ if (!d || !d.c) return null; d = d.c.get(q); } return d || null; };
  window.__txt = (root, p) => { const f = __get(root, p); return f && f.data ? new TextDecoder().decode(f.data) : null; };
  window.__set = (root, p, txt) => { __get(root, p).data = enc(txt); };
  window.__ls = (root, p) => { const d = __get(root, p); return d && d.c ? [...d.c.keys()].sort() : null; };
  window.__b64 = (root, p) => { const f = __get(root, p); let s = ''; for (const b of f.data) s += String.fromCharCode(b); return btoa(s); };
  window.__pick = null;
  window.__drag = (a, b, ctrl, stage) => { const it = document.querySelectorAll('#navlist .navitem.page'), dt = new DataTransfer();
    const ev = (el, type) => { const r = el.getBoundingClientRect(); el.dispatchEvent(new DragEvent(type, {bubbles:true, cancelable:true, dataTransfer:dt, ctrlKey:!!ctrl, clientX:r.left + r.width / 2, clientY:r.top + r.height / 2})); };
    if (stage !== 'drop'){ ev(it[a], 'dragstart'); ev(it[b], 'dragenter'); ev(it[b], 'dragover'); }
    if (stage !== 'over'){ ev(it[b], 'drop'); ev(it[a], 'dragend'); } };
  window.showDirectoryPicker = async () => { const x = window.__pick; if (!x) throw new DOMException('abort', 'AbortError'); return x; };
  window.showOpenFilePicker = async () => [window.__open];
  delete window.showSaveFilePicker;
})();
'''


# the window shown while files are read or written: in the older tests, its result is recorded (window.__busy)
# and closed at once, as a user would do; ui13 checks the window itself
BUSY_AUTO = r'''
(() => {
  window.__busy = []; window.__busySeen = [];
  new MutationObserver(() => { const b = document.getElementById('busy'); if (!b || !b.classList.contains('open')) return;
    const st = b.classList.contains('done') ? 'done' : b.classList.contains('fail') ? 'fail' : b.classList.contains('write') ? 'write' : 'read';
    if (window.__busySeen[window.__busySeen.length - 1] !== st) window.__busySeen.push(st);
    const box = b.firstElementChild;
    if ((st === 'done' || st === 'fail') && box && !box.__auto){ box.__auto = 1; window.__busy.push(b.innerText); setTimeout(() => { const o = document.getElementById('busyOk'); if (o) o.click(); }, 30); }
  }).observe(document, {subtree:true, childList:true, attributes:true, attributeFilter:['class']});
})();
'''

async def msg(pg):
    """the last message: the toast, and the results of the progress window since the last call"""
    t = await pg.locator('#toast').inner_text()
    b = await pg.evaluate('() => { const x = window.__busy || []; window.__busy = []; return x.join("\\n"); }')
    return t + '\n' + b
