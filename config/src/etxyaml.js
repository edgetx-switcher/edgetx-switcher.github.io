/* ===== ETXYAML: the EdgeTX files (/MODELS/*.yml, /RADIO/radio.yml) read and written as the firmware does =====
   The text becomes a tree of nodes; writing it back recomputes indentation and separators with the rules of the
   firmware's writer (yaml_tree_walker.cpp), guided by the format of the radio (ETX_SCHEMA, made from the EdgeTX
   sources by tools/make_schemas.py). A file read then written without change comes out identical to the byte.
   check() compares every key and every value with that format. ===== */
const ETXYAML = (() => {
'use strict';
const SCHEMA = (typeof ETX_SCHEMA !== 'undefined') ? ETX_SCHEMA : (typeof require !== 'undefined' ? require('./etxschema.js') : null);

/* ---------- text -> tree ---------- */
function parse(text){
  text = String(text);
  const eol = text.indexOf('\r\n') >= 0 ? '\r\n' : '\n';
  const endEol = text.endsWith(eol);
  const body = endEol ? text.slice(0, -eol.length) : text;
  const root = {key:null, value:null, kids:[], indent:-3, line:0};
  if (body === '') return {root, eol, endEol, lines:0};
  const lines = body.split(eol), stack = [root];
  const push = (node) => { while (stack.length > 1 && stack[stack.length - 1].indent >= node.indent) stack.pop(); stack[stack.length - 1].kids.push(node); stack.push(node); };
  for (let i = 0; i < lines.length; i++){
    const ln = lines[i];
    if (/^\s*(#.*)?$/.test(ln)){ continue; }                 /* blank line or comment (never written by the radio) */
    /* "-" alone (radio), or "- key: value" (other writers, e.g. a computer program): the key goes under the item */
    let m = /^( *)-( *)$/.exec(ln);
    if (m){ push({seq:true, kids:[], indent:m[1].length, line:i + 1}); continue; }
    m = /^( *)-( +)("[^"]*"|[^:"]+):( ?)(.*)$/.exec(ln);
    if (m){ const ind = m[1].length; push({seq:true, kids:[], indent:ind, line:i + 1, inline:true}); push({key:m[3], value:m[5], kids:[], indent:ind + 1 + m[2].length, line:i + 1}); continue; }
    m = /^( *)("[^"]*"|[^:"]+):( ?)(.*)$/.exec(ln);
    if (!m) throw new Error('line ' + (i + 1));
    push({key:m[2], value:m[4], kids:[], indent:m[1].length, line:i + 1});
  }
  return {root, eol, endEol, lines:lines.length};
}

/* ---------- the format ---------- */
function versions(){ return SCHEMA ? Object.keys(SCHEMA.versions) : []; }
const minor = v => { const m = /^(\d+)\.(\d+)/.exec(String(v || '')); return m ? m[1] + '.' + m[2] : ''; };
/* format of one radio for one EdgeTX version: the same minor version (2.12.x reads with 2.12.5) */
function schemaFor(semver, board){
  if (!SCHEMA) return null;
  const v = versions().find(x => minor(x) === minor(semver));
  if (!v) return null;
  const boards = SCHEMA.versions[v];
  return {version:v, boards:Object.keys(boards), get:(b) => boards[b] ? {version:v, board:b, model:boards[b].model, radio:boards[b].radio} : null, preferred:board && boards[board] ? board : null};
}
const fields = (idx) => (SCHEMA && idx != null) ? SCHEMA.pool[idx] : null;
const field = (fl, name) => fl ? fl.find(f => f[1] === name) || null : null;
const isElemIdx = (fl) => !!(fl && fl[0] && (fl[0][0] === 'I' || fl[0][0] === 'J'));

/* ---------- tree -> text (firmware writer rules) ----------
   child of a key: parent indentation + 3; list element "-": parent + 1, its fields: parent + 3;
   key of a table element ("6:", "SA:") without trailing space; field key "name: " with a space, even with no value */
function serialize(doc, rootIdx){
  const out = [];
  const line = (ind, key, value, elem) => out.push(' '.repeat(ind) + key + ':' + (elem && value === '' ? '' : ' ') + value);
  const walkStruct = (node, fl, ind) => {
    for (const c of node.kids){
      if (c.seq){ out.push(' '.repeat(Math.max(0, ind - 2)) + '-'); walkStruct(c, null, ind); continue; }
      const f = field(fl, c.key);
      line(ind, c.key, c.value, false);
      walkField(c, f, ind + 3);
    }
  };
  const walkField = (c, f, ind) => {
    if (!f) return walkStruct(c, null, ind);
    if (f[0] === 'R' || f[0] === 'N') return walkStruct(c, fields(f[2]), ind);
    if (f[0] === 'A'){
      const ef = fields(f[3]);
      for (const e of c.kids){
        if (e.seq){ out.push(' '.repeat(ind - 2) + '-'); walkStruct(e, ef, ind); }
        else { line(ind, e.key, e.value, true); walkStruct(e, ef, ind + 3); }
      }
      return;
    }
    walkStruct(c, null, ind);
  };
  walkStruct(doc.root, fields(rootIdx), 0);
  return out.join(doc.eol) + (doc.endEol && out.length ? doc.eol : '');
}

/* ---------- every key and value against the format ---------- */
function check(doc, rootIdx){
  const issues = [], stats = {fields:0, own:0};
  const add = (path, id, extra) => issues.push(Object.assign({path, id}, extra || {}));
  const scalar = (f, n, path) => {
    const v = n.value, k = f[0];
    if (n.kids.length) add(path, 'kids');
    if (k === 'U' || k === 'S'){
      if (!/^-?\d+$/.test(v)) return add(path, 'int', {v});
      const x = +v, b = +f[2];
      const okv = k === 'U' ? (x >= 0 && (isNaN(b) || x < 2 ** b)) : (isNaN(b) || (x >= -(2 ** (b - 1)) && x < 2 ** (b - 1)));
      if (!okv) add(path, 'range', {v, bits:f[2]});
    } else if (k === 'E'){
      if (!fields(f[3]).includes(v)) add(path, 'enum', {v});
    } else if (k === 'T'){
      if (!/^"[^"]*"$/.test(v)) add(path, 'quote', {v});
    } else stats.own++;
  };
  const walkStruct = (node, fl, path) => {
    for (const c of node.kids){
      const p = path + '/' + (c.seq ? '-' : c.key);
      if (path === '' && c.key === 'checksum' && node.kids[0] === c) continue;   /* radio.yml: read before the YAML */
      if (c.seq){ add(p, 'seq'); continue; }
      const f = field(fl, c.key);
      if (!f){ add(p, 'key'); continue; }
      stats.fields++;
      walkField(c, f, p);
    }
  };
  const walkField = (c, f, p) => {
    const k = f[0];
    if (k === 'R') walkStruct(c, fields(f[2]), p);
    else if (k === 'N'){
      const members = fields(f[2]);
      for (const u of c.kids){
        const m = field(members, u.key);
        if (!m) add(p + '/' + u.key, 'variant'); else { stats.fields++; walkField(u, m, p + '/' + u.key); }
      }
    } else if (k === 'A'){
      const ef = fields(f[3]), cnt = +f[2], idx = isElemIdx(ef);
      c.kids.forEach((e, i) => {
        if (idx){
          if (e.seq) return add(p, 'seqIdx');
          if (ef[0][0] === 'I' && (!/^\d+$/.test(e.key) || (!isNaN(cnt) && +e.key >= cnt))) add(p + '/' + e.key, 'index', {max:f[2]});
          walkStruct({kids:e.kids}, ef, p + '/' + e.key);
        } else {
          if (!e.seq) return add(p + '/' + e.key, 'idxSeq');
          if (!isNaN(cnt) && i >= cnt) add(p, 'count', {max:f[2]});
          walkStruct(e, ef, p + '/' + i);
        }
      });
    } else scalar(f, c, p);
  };
  walkStruct(doc.root, fields(rootIdx), '');
  return {issues, stats};
}

/* ---------- radio.yml: "checksum" = CRC16 CCITT (0x1021, start 0xFFFF) of all that follows its line ---------- */
function crc16(bytes){
  let c = 0xFFFF;
  for (const b of bytes){ c ^= b << 8; for (let k = 0; k < 8; k++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; }
  return c;
}
function checksum(text){
  const t = String(text), m = /^checksum: [^\r\n]*\r?\n/.exec(t);
  const rest = m ? t.slice(m[0].length) : t;
  return crc16(new TextEncoder().encode(rest));
}
function declaredChecksum(text){ const m = /^checksum: (\d+)/.exec(String(text)); return m ? +m[1] : null; }

/* ---------- reading a file: the best format among the radios of its version ---------- */
function read(text, opts){
  opts = opts || {};
  const doc = parse(text);
  const semverNode = doc.root.kids.find(n => n.key === 'semver');
  const semver = semverNode ? semverNode.value : '';
  const kind = opts.kind || 'model';
  const sf = schemaFor(semver, opts.board);
  const res = {doc, semver, kind, version:sf ? sf.version : null, board:null, issues:[], stats:null, roundTrip:null, known:!!sf};
  if (!sf) return res;
  const order = sf.preferred ? [sf.preferred] : sf.boards.slice();
  let best = null;
  for (const b of order){
    const s = sf.get(b), r = check(doc, s[kind]);
    if (!best || r.issues.length < best.r.issues.length) best = {b, s, r};
    if (!r.issues.length) break;
  }
  res.board = best.b; res.issues = best.r.issues; res.stats = best.r.stats; res.rootIdx = best.s[kind];
  res.roundTrip = serialize(doc, res.rootIdx) === String(text);
  res.boardGuessed = !sf.preferred;
  return res;
}

/* ---------- helpers on the tree ---------- */
function kid(n, key){ return n ? n.kids.find(c => !c.seq && c.key === String(key)) || null : null; }
function at(root, path){ let n = root; for (const k of path){ n = kid(n, k); if (!n) return null; } return n; }
function unq(v){ return v == null ? null : String(v).trim().replace(/^"(.*)"$/, '$1'); }
/* plain object of a node (scalars unquoted), lists as arrays */
function obj(n){
  if (!n) return null;
  if (!n.kids.length) return unq(n.value);
  if (n.kids.every(c => c.seq)) return n.kids.map(obj);
  const o = {};
  for (const c of n.kids) if (!c.seq) o[c.key] = c.kids.length ? obj(c) : unq(c.value);
  return o;
}

/* differences the radio reads anyway: text without quotes and keys of another radio, as EdgeTX Companion writes them
   (the firmware's reader takes plain text and skips unknown keys); they never stop a reading, a change or a writing */
const MILD = ['quote', 'key'];
const serious = (l) => (l || []).filter(i => !MILD.includes(i.id));
/* a special function: « def » holds its own parameters, then « in use » (0 or 1), then how often it repeats. As the radio reads it (r_customFn, yaml_datastructs_funcs.cpp):
   a function that can repeat and has one value left has its repetition there, the files of the first versions had no « in use » */
const CF_N = {OVERRIDE_CHANNEL:2, TRAINER:1, RESET:1, SET_TIMER:2, ADJUST_GVAR:3, VOLUME:1, BACKLIGHT:1, PLAY_VALUE:1, PLAY_SOUND:1, PLAY_TRACK:1, BACKGND_MUSIC:1, PLAY_SCRIPT:1, RGB_LED:1, SET_FAILSAFE:1, PUSH_CUST_SWITCH:2, SET_SCREEN:1, HAPTIC:1, LOGS:1};
const CF_REP = ['PLAY_SOUND', 'PLAY_TRACK', 'PLAY_VALUE', 'PLAY_SCRIPT', 'RGB_LED', 'HAPTIC', 'SET_SCREEN'];   /* HAS_REPEAT_PARAM (myeeprom.h) */
function cfDef(func, def){
  const p = String(unq(def) || '').split(','), n = CF_N[func] || 0, r = p.slice(n), rep = CF_REP.includes(func), one = rep && r.length === 1 && r[0] !== '', on = one || r[0] === undefined || r[0] === '' ? true : r[0][0] === '1', q = one ? r[0] : r[1];
  return {p:p.slice(0, n), active:on, repeat:!rep ? null : q === undefined || q === '' ? null : q, extra:p.slice(n + (one ? 1 : rep ? 2 : 1))};
}
/* EdgeTX 2.10 and 2.11: two bits a button for its type, its start and its group, one for its state */
function oldButtons(m){
  if (m.functionSwitchConfig === undefined) return {}; const v = (k) => +unq(m['functionSwitch' + k]) || 0, two = (k, i) => (v(k) >> (2 * i)) & 3, out = {};
  for (let i = 0; i < 6; i++) out['SW' + (i + 1)] = {type:['NONE', 'TOGGLE', '2POS', '3POS'][two('Config', i)], start:['START_ON', 'START_OFF', 'START_PREVIOUS', 'START_PREVIOUS'][two('StartConfig', i)], group:String(two('Group', i)), state:String((v('LogicalState') >> i) & 1)};
  return out;
}
return {cfDef, CF_REP, oldButtons, parse, serialize, check, checksum, declaredChecksum, read, schemaFor, versions, fields, field, kid, at, unq, obj, minor, serious};
})();
if (typeof module !== 'undefined') module.exports = ETXYAML;
