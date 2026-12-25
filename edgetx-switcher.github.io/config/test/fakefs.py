"""In-memory file system with directory handles (as Chrome / Edge give them), for the browser tests."""
# an in-memory file system with directory handles, as Chrome / Edge give them
FAKE_TREES = r'''
(() => {
  const enc = s => new TextEncoder().encode(s);
  const perm = {queryPermission: async () => 'granted', requestPermission: async () => 'granted'};
  const Fil = (name, data) => Object.assign({kind:'file', name, data,
    async getFile(){ if (window.__slowRead) await new Promise(r => setTimeout(r, window.__slowRead)); return new File([this.data], this.name); }, async isSameEntry(o){ return o === this; },
    async createWritable(){ if (window.__dieAfter !== undefined && window.__dieAfter !== null && window.__writes.length >= window.__dieAfter) throw new DOMException('device gone', 'NotFoundError'); const me = this, parts = []; return {
      write: async (b) => { parts.push(b instanceof Blob ? new Uint8Array(await b.arrayBuffer()) : typeof b === 'string' ? enc(b) : new Uint8Array(b)); },
      close: async () => { if (window.__slow) await new Promise(r => setTimeout(r, window.__slow)); const n = parts.reduce((s, x) => s + x.length, 0), o = new Uint8Array(n); let p = 0; for (const x of parts){ o.set(x, p); p += x.length; }
        if (window.__failOn === me.name){ window.__failOn = null; me.data = o.slice(0, 3); return; }
        me.data = o; window.__writes.push(me.name); } }; }}, perm);
  const Dir = (name) => Object.assign({kind:'directory', name, c:new Map(),
    async *entries(){ if (window.__slowList){ window.__lists = (window.__lists || 0) + 1; await new Promise(r => setTimeout(r, window.__slowList)); } for (const [n, x] of this.c) yield [n, x]; },
    async getDirectoryHandle(n, o){ let x = this.c.get(n); if (!x){ if (!(o && o.create)) throw new DOMException('nf', 'NotFoundError'); x = Dir(n); this.c.set(n, x); } return x; },
    async getFileHandle(n, o){ let x = this.c.get(n); if (!x){ if (!(o && o.create)) throw new DOMException('nf', 'NotFoundError'); x = Fil(n, new Uint8Array()); this.c.set(n, x); } return x; },
    async removeEntry(n){ if (window.__dieAfter !== undefined && window.__dieAfter !== null && window.__writes.length >= window.__dieAfter) throw new DOMException('device gone', 'NotFoundError'); this.c.delete(n); window.__removed.push(n); }, async isSameEntry(o){ return o === this; },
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


async def place_with(pg, name, files, wait=1200):
    """a fake EdgeTX card made the working place from the welcome page; its only set opens at once"""
    await pg.evaluate('([n, f]) => { const t = __tree(n, f); window["__" + n.toLowerCase().replace(/[^a-z0-9]/g, "")] = t; window.__pick = t; }', [name, files])
    await pg.click('#wPlace'); await pg.wait_for_timeout(300)
    await pg.click('#wsPickDir'); await pg.wait_for_timeout(wait)


async def model_place(pg, files, txt=None, name='SD'):
    """0.10.0: a model is read from the working place, with its buttons file (the reference TinyWhoop.txt by default,
    which the TinyWhoop models of the fixtures already satisfy: nothing for EdgeTX Switcher to complete), then the
    model view is opened"""
    from paths import TINY
    files = dict(files)
    if not any(k.upper().startswith('SCRIPTS/SWPAGE/') and k.endswith('.txt') for k in files):
        files['SCRIPTS/SWPAGE/TinyWhoop.txt'] = txt if txt is not None else open(TINY, encoding='utf-8').read()
    await place_with(pg, name, files)
    await pg.click('#bModel'); await pg.wait_for_timeout(400)
    for _ in range(15):
        if await pg.locator('.mvtab').count(): break
        await pg.wait_for_timeout(200)

async def mv_review(pg):
    """the changes waiting, before / after (button of the waiting bar)"""
    await pg.click('#mvSeeAll'); await pg.wait_for_selector('#mvChanges'); t = await pg.locator('#modal').inner_text()
    await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(200)
    return t

async def mv_save(pg, go=True):
    """Save of the waiting bar: the whole set, written into the working place after its confirmation"""
    await pg.click('#mvSaveSet'); await pg.wait_for_selector('#wsList, #wsAllSame, #wsStop', timeout=20000); await pg.wait_for_timeout(200)
    t = await pg.locator('#modal').inner_text()
    if go and await pg.locator('#wsList').count() and not await pg.locator('#wsAllSame').count():
        await pg.click('#modal footer button.pri'); await pg.wait_for_timeout(300)
        await pg.wait_for_function('() => { const b = document.getElementById("busy"); return !b || !b.classList.contains("open") || b.classList.contains("done") || b.classList.contains("fail"); }', timeout=20000)
        await pg.evaluate("() => { const o = document.getElementById('busyOk'); if (o) o.click(); }"); await pg.wait_for_timeout(300)
    elif await pg.locator('#modal.open').count():
        await pg.click('#modal footer button >> nth=0'); await pg.wait_for_timeout(200)
    return t

async def panel(pg):
    """0.12.0: the panel of the check button in the Model view (state, model, working place, flight settings); its text"""
    if not await pg.locator('#drawer.open').count(): await pg.click('#bCheck')
    await pg.wait_for_selector('#drawer.open #mvStatus'); t = await pg.locator('#drawerBody').inner_text()
    await pg.click('#drawerClose'); await pg.wait_for_timeout(100)
    return t

async def histories(pg, which='hTxt'):
    """0.12.0: the histories are in the menu Open · Import: hTxt (buttons), hModel (model), hAuto (automatic copies)"""
    await pg.click('#bOpen'); await pg.wait_for_timeout(250); await pg.click('#' + which); await pg.wait_for_timeout(400)
