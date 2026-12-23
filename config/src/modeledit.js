/* ===== MODELEDIT: changes to an EdgeTX model file, written exactly as the radio writes them =====
   Logical switches for now. A change is applied to the file's tree (ETXYAML) and the whole file is written back with
   the firmware's rules; then everything is checked before anything may be saved:
   - the new file matches the radio's format, key by key, and reads back identical to the byte;
   - each changed logical switch reads back exactly as asked;
   - nothing else in the file changed (every other setting compared one by one).
   A logical switch, as the editor handles it: {func:'FUNC_VNEG', a:'Thr', b:'-95', c:null, andsw:'L16', delay:0,
   duration:0, persist:false} where a, b, c are the parts of "def" in the file's own words (a source such as "Thr",
   "I0", "ch(4)", "gv(0)", "ls(3)"; a switch such as "SA0", "!L3", "FM1"; a number). delay and duration: tenths of a
   second (0 to 255). Edge and Timer times: tenths of a second among the values the radio can store (TIMES). ===== */
const MODELEDIT = (() => {
'use strict';
const Y = (typeof ETXYAML !== 'undefined') ? ETXYAML : require('./etxyaml.js');
const lswTimerValue = (v) => v < -109 ? 129 + v : (v < 7 ? (113 + v) * 5 : (53 + v) * 10);
/* the times a logical switch can hold (tenths of a second): 0.1 s steps up to 2 s, 0.5 s up to 60 s, 1 s up to 175 s */
const TIMES = []; for (let v = -129; v <= 122; v++){ const t = lswTimerValue(v); if (!TIMES.includes(t)) TIMES.push(t); }
const FAMILY = {FUNC_VEQUAL:'ofs', FUNC_VALMOSTEQUAL:'ofs', FUNC_VPOS:'ofs', FUNC_VNEG:'ofs', FUNC_APOS:'ofs', FUNC_ANEG:'ofs', FUNC_AND:'bool', FUNC_OR:'bool', FUNC_XOR:'bool',
  FUNC_EDGE:'edge', FUNC_EQUAL:'comp', FUNC_GREATER:'comp', FUNC_LESS:'comp', FUNC_DIFFEGREATER:'diff', FUNC_ADIFFEGREATER:'diff', FUNC_TIMER:'timer', FUNC_STICKY:'sticky'};
const LS_FIELDS = ['func', 'def', 'andsw', 'lsPersist', 'lsState', 'delay', 'duration'];
const unq = (v) => v == null ? '' : String(v).trim().replace(/^"(.*)"$/, '$1');

/* a logical switch of the file, in the editor's form */
function lsFromFile(x){
  const p = unq(x.def).split(',');
  return {func:x.func, a:p[0] != null && p[0] !== '' ? p[0] : null, b:p[1] != null ? p[1] : null, c:p[2] != null ? p[2] : null, andsw:unq(x.andsw) || 'NONE',
    delay:+x.delay || 0, duration:+x.duration || 0, persist:x.lsPersist === '1' || x.lsPersist === 1, state:x.lsState === '1' || x.lsState === 1};
}
/* is it complete and storable? returns a list of problems (empty = fine) */
function problems(ls){
  const out = [], fam = FAMILY[ls.func];
  if (!fam) return ['func'];
  const isSw = (s) => /^!?((S[A-Z]|SW\d|FL\d)[0-2]|L\d{1,2}|FM\d|ON|ONE|NONE|6P\d\d|TR\d[+-]|T\d+|Trim\w+|TELEMETRY_STREAMING|RADIO_ACTIVITY|TRAINER_CONNECTED)$/.test(s || '');
  const isSrc = (s) => !!s && s !== 'NONE' && /^!?[\w()+-]+(,\d+)?$/.test(s) && !/,/.test(s);
  const isInt = (s, lo, hi) => /^-?\d+$/.test(String(s)) && +s >= lo && +s <= hi;
  const isTime = (s) => /^\d+$/.test(String(s)) && TIMES.includes(+s);
  if (fam === 'bool'){ if (!isSw(ls.a)) out.push('a'); if (!isSw(ls.b)) out.push('b'); }
  else if (fam === 'sticky'){ if (!isSw(ls.a)) out.push('a'); if (!isSw(ls.b)) out.push('b'); }
  else if (fam === 'edge'){ if (!isSw(ls.a) || ls.a === 'NONE') out.push('a'); if (!isTime(ls.b)) out.push('b'); if (!(ls.c === '<' || ls.c === '-' || (isTime(ls.c) && +ls.c > +ls.b))) out.push('c'); }
  else if (fam === 'comp'){ if (!isSrc(ls.a)) out.push('a'); if (!isSrc(ls.b)) out.push('b'); }
  else if (fam === 'timer'){ if (!isTime(ls.a) || +ls.a === 0) out.push('a'); if (!isTime(ls.b) || +ls.b === 0) out.push('b'); }
  else { if (!isSrc(ls.a)) out.push('a'); const [lo, hi] = valueRange(ls.a); if (!isInt(ls.b, lo, hi)) out.push('b'); }
  if (!isSw(ls.andsw)) out.push('andsw');
  if (!isInt(ls.delay, 0, 255)) out.push('delay');
  if (!isInt(ls.duration, 0, 255)) out.push('duration');
  return out;
}
/* missing optional parts take the radio's defaults (no extra condition, no delay, no duration) */
function norm(ls){ const o = Object.assign({}, ls); if (o.andsw == null || o.andsw === '') o.andsw = 'NONE'; if (o.delay == null) o.delay = 0; if (o.duration == null) o.duration = 0; return o; }
function defOf(ls){
  const fam = FAMILY[ls.func];
  const parts = (fam === 'edge') ? [ls.a, ls.b, ls.c] : [ls.a, ls.b];
  return parts.join(',');
}
const node = (key, value, kids) => ({key, value:value == null ? '' : String(value), kids:kids || []});
function lsNode(n, ls){
  return node(String(n - 1), '', [node('func', ls.func), node('def', '"' + defOf(ls) + '"'), node('andsw', '"' + (ls.andsw || 'NONE') + '"'),
    node('lsPersist', ls.func === 'FUNC_STICKY' && ls.persist ? 1 : 0), node('lsState', ls.func === 'FUNC_STICKY' && ls.persist && ls.state ? 1 : 0),
    node('delay', ls.delay || 0), node('duration', ls.duration || 0)]);
}
/* place of a new top-level key: in the order of the radio's format */
function insertTop(root, key, schemaFields){
  const order = schemaFields.map(f => f[1]), my = order.indexOf(key);
  const n = node(key, '');
  let at = root.kids.length;
  for (let i = 0; i < root.kids.length; i++){ const k = order.indexOf(root.kids[i].key); if (k > my){ at = i; break; } }
  root.kids.splice(at, 0, n);
  return n;
}
/* deep copy of a plain object of the file without the given logical switches (to compare "everything else") */
function withoutLs(o, ns){ const c = JSON.parse(JSON.stringify(o || {})); if (c.logicalSw) for (const n of ns) delete c.logicalSw[String(n - 1)]; if (c.logicalSw && !Object.keys(c.logicalSw).length) delete c.logicalSw; return c; }
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* the choices offered by the editor (file tokens), from a model read by MODELREAD.build: sources and switches */
function switchList(o){
  const t = Object.assign({}, o.ctx.swType);
  if (!Object.keys(t).some(k => /^S[A-Z]$/.test(k))) ['SA', 'SB', 'SC', 'SD', 'SE', 'SF'].forEach(k => { t[k] = '3POS'; });   /* no radio.yml: 3 positions */
  return Object.keys(t).filter(k => t[k] && t[k] !== 'NONE').sort((a, b) => (/^SW/.test(a) - /^SW/.test(b)) || a.localeCompare(b, undefined, {numeric:true})).map(k => ({name:k, type:t[k]}));
}
function srcTokens(o){
  const out = [];
  ['Rud', 'Ele', 'Thr', 'Ail'].forEach(x => out.push({tok:x, grp:'stick'}));
  Object.keys(Object.keys(o.ctx.potNames).length ? o.ctx.potNames : {P1:1, P2:1}).forEach(x => out.push({tok:x, grp:'pot'}));
  switchList(o).forEach(x => out.push({tok:x.name, grp:'sw'}));
  const ins = new Set(o.inputs.map(x => x.input)); Object.keys(o.ctx.inputs).forEach(k => ins.add(+k));
  [...ins].sort((a, b) => a - b).forEach(n => out.push({tok:'I' + n, grp:'in'}));
  for (let c = 0; c < 32; c++) out.push({tok:'ch(' + c + ')', grp:'ch'});
  for (let g = 0; g < (o.gvars.length || 9); g++) out.push({tok:'gv(' + g + ')', grp:'gv'});
  for (let l = 1; l <= 64; l++) out.push({tok:'ls(' + l + ')', grp:'ls'});
  ['T1', 'T2', 'T3', 'T4'].forEach(x => out.push({tok:x, grp:'trim'}));
  out.push({tok:'MAX', grp:'other'}, {tok:'MIN', grp:'other'});
  return out;
}
function swTokens(o, withNone){
  const out = [];
  if (withNone) out.push({tok:'NONE', grp:'none'});
  for (const x of switchList(o)) (x.type === '3POS' ? [0, 1, 2] : [0, 2]).forEach(p => out.push({tok:x.name + p, grp:'sw'}));
  for (let l = 1; l <= 64; l++) out.push({tok:'L' + l, grp:'ls'});
  for (let f = 0; f < 9; f++) out.push({tok:'FM' + f, grp:'fm'});
  out.push({tok:'ON', grp:'other'}, {tok:'ONE', grp:'other'});
  return out;
}
/* range of a threshold, by source: percent for sticks, pots, switches, inputs, channels; the raw value for a global variable or a sensor */
function valueRange(a){
  const b = String(a || '').replace(/^!/, '');
  return /^gv\(/.test(b) ? [-1024, 1024, 'gv'] : /^ch\(/.test(b) ? [-150, 150, '%'] : /^(Rud|Ele|Thr|Ail|P\d|SL?\d|S[A-Z]|SW\d|6P\d|I\d+|T\d|ls\(\d+\)|MAX|MIN|CYC\d|NONE|)$/.test(b) ? [-100, 100, '%'] : [-32768, 32767, ''];   /* sensor, timer, voltage: its own unit */
}

/* the lines that differ between two files: [{op:'-'|'+', n:line number (1-based, in its file), text}] */
function lineDiff(a, b){
  const x = String(a).split(/\r?\n/), y = String(b).split(/\r?\n/);
  let p = 0; while (p < x.length && p < y.length && x[p] === y[p]) p++;
  let q = 0; while (q < x.length - p && q < y.length - p && x[x.length - 1 - q] === y[y.length - 1 - q]) q++;
  const X = x.slice(p, x.length - q), Yl = y.slice(p, y.length - q), n = X.length, m = Yl.length;
  if (n * m > 4e6) return X.map((t, i) => ({op:'-', n:p + i + 1, text:t})).concat(Yl.map((t, i) => ({op:'+', n:p + i + 1, text:t})));
  const L = Array.from({length:n + 1}, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = X[i] === Yl[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n || j < m){
    if (i < n && j < m && X[i] === Yl[j]){ i++; j++; }
    else if (i < n && (j === m || L[i + 1][j] >= L[i][j + 1])){ out.push({op:'-', n:p + i + 1, text:X[i]}); i++; }
    else { out.push({op:'+', n:p + j + 1, text:Yl[j]}); j++; }
  }
  return out;
}

/* ---------- whole sections (mixes, inputs, outputs, curves): written as the firmware writes them ----------
   An item is a plain object of the file's values, unquoted (as ETXYAML.obj gives them). The firmware's writer
   (yaml_tree_walker.cpp) writes every field of a list element (mixes, inputs) and of a table element (outputs, input
   names, curves, curve points), skips a table element whose bytes are all zero, and skips a nested structure (the
   curve of a mix or an input) whose bytes are all zero. Quotes: texts, and the values of w_mixSrcRawEx and w_swtchSrc;
   w_sourceNumVal quotes a source (GV) and not a number. Checked against the firmware itself (tools/oracle/edits.js). */
const QUOTED = new Set(['w_mixSrcRawEx', 'w_swtchSrc']);
const SECTIONS = ['mixData', 'expoData', 'limitData', 'curves', 'points', 'inputNames', 'flightModeData', 'gvars', 'customFn', 'timers', 'failsafeChannels'];
/* special functions (yaml_datastructs_funcs.cpp, w_customFn / r_customFn): a function is written when its switch is not
   NONE (cfn_is_active); "def" holds the parameters of its type, then 1/0 (enabled), then the repeat for the types that
   have one (HAS_REPEAT_PARAM): "On"/"1x" for a script or a light, otherwise "1x", "!1x" or a number of seconds (1 to 60). */
const SF_SOUNDS = ['Bp1', 'Bp2', 'Bp3', 'Wrn1', 'Wrn2', 'Chee', 'Rata', 'Tick', 'Sirn', 'Ring', 'SciF', 'Robt', 'Chrp', 'Tada', 'Crck', 'Alrm'];
const SF_RESET = ['Tmr1', 'Tmr2', 'Tmr3', 'All', 'Tele', 'Trims'];
const SF_TRAINER = ['sticks', 'Rud', 'Ele', 'Thr', 'Ail', 'chans'];   /* analogGetCanonicalName of the sticks */
const SF_GVMODES = ['Cst', 'Src', 'SrcRaw', 'GVar', 'IncDec'];
const SF_REPEAT = ['PLAY_SOUND', 'PLAY_TRACK', 'PLAY_VALUE', 'HAPTIC', 'PLAY_SCRIPT', 'RGB_LED', 'SET_SCREEN'];
/* the parameters of each type, in the order of "def" */
const SF_PARAMS = {OVERRIDE_CHANNEL:['ch', 'value'], TRAINER:['trainer'], RESET:['reset'], SET_TIMER:['timer', 'seconds'], ADJUST_GVAR:['gv', 'gvMode', 'gvParam'],
  VOLUME:['src'], BACKLIGHT:['src'], PLAY_VALUE:['src'], PLAY_SOUND:['sound'], PLAY_TRACK:['file'], BACKGND_MUSIC:['file'], PLAY_SCRIPT:['file'], RGB_LED:['file'],
  SET_FAILSAFE:['module'], PUSH_CUST_SWITCH:['fsw', 'tenths'], SET_SCREEN:['screen'], HAPTIC:['haptic'], LOGS:['period']};
/* the types the radio offers in a model (isAssignableFunctionAvailable, TX15: no bind / range check / test) */
const SF_FUNCS = ['OVERRIDE_CHANNEL', 'TRAINER', 'INSTANT_TRIM', 'RESET', 'SET_TIMER', 'ADJUST_GVAR', 'VOLUME', 'SET_FAILSAFE', 'PLAY_SOUND', 'PLAY_TRACK', 'PLAY_VALUE',
  'PLAY_SCRIPT', 'BACKGND_MUSIC', 'BACKGND_MUSIC_PAUSE', 'VARIO', 'HAPTIC', 'LOGS', 'BACKLIGHT', 'SCREENSHOT', 'RACING_MODE', 'DISABLE_TOUCH', 'SET_SCREEN', 'DISABLE_AUDIO_AMP', 'RGB_LED', 'PUSH_CUST_SWITCH'];
const unqs = (v) => String(v == null ? '' : v).replace(/^"(.*)"$/, '$1');
function sfFromFile(x){
  const func = x.func, p = unqs(x.def).split(','), n = (SF_PARAMS[func] || []).length;
  const out = {swtch:unqs(x.swtch) || 'NONE', func, p:p.slice(0, n), active:p[n] === undefined ? true : p[n] === '1', repeat:null};
  if (SF_REPEAT.includes(func)) out.repeat = p[n + 1] === undefined ? (func === 'PLAY_SCRIPT' || func === 'RGB_LED' ? 'On' : '1x') : p[n + 1];
  return out;
}
function sfDefOf(x){
  const parts = (x.p || []).slice(0, (SF_PARAMS[x.func] || []).length).map(String);
  parts.push(x.active === false ? '0' : '1');
  if (SF_REPEAT.includes(x.func)) parts.push(x.repeat == null ? (x.func === 'PLAY_SCRIPT' || x.func === 'RGB_LED' ? 'On' : '1x') : String(x.repeat));
  return parts.join(',');
}
const sfNode = (i, x) => node(String(i), '', [node('swtch', '"' + x.swtch + '"'), node('func', x.func), node('def', '"' + sfDefOf(x) + '"')]);
/* flight modes (yaml_datastructs_funcs.cpp): a global variable of a flight mode is written unless it holds
   GVAR_MAX + 1 (1025 = "the value of FM0", the default of FM1..FM8; FM0's default is 0); FM0 is written unless all
   its bytes are zero; FM1..FM8 are written when a field before the global variables is not zero, or one of its
   global variables is not 1025. A nested table (the trims) is written without its zero elements, and not at all when
   none is left. */
const GV_FM0 = 1025;
const fmGv = (i, o, g) => { const x = o && o.gvars && o.gvars[g]; return x && x.val !== undefined && x.val !== '' ? +x.val : (i === 0 ? 0 : GV_FM0); };
function fmActive(i, fl, o){
  if (!o) return false;
  const gf = fl.find(f => f[1] === 'gvars'), n = gf ? +gf[2] : 0;
  if (!structZero(fl.filter(f => f[1] !== 'gvars'), o)) return true;
  for (let g = 0; g < n; g++){ const v = fmGv(i, o, g); if (i === 0 ? v !== 0 : v !== GV_FM0) return true; }
  return false;
}
function fmKids(i, fl, o){
  const kids = [];
  for (const f of fl){
    if (f[0] === 'I') continue;
    if (f[1] === 'gvars'){
      const g2 = [];
      for (let g = 0; g < +f[2]; g++){ const v = fmGv(i, o, g); if (v !== GV_FM0) g2.push(node(String(g), '', [node('val', String(v))])); }
      if (g2.length) kids.push(node('gvars', '', g2));
      continue;
    }
    kids.push(...structKids([f], o));
  }
  return kids;
}
function zeroOf(f){
  const k = f[0], w = f[3];
  if (k === 'T') return '';
  if (k === 'E') return (Y.fields(f[3]) || [])[0];
  if (w === 'w_mixSrcRawEx' || w === 'w_mixSrcRaw' || w === 'w_swtchSrc') return 'NONE';
  if (w === 'w_flightModes') return '0'.repeat(+f[2] || 9);
  if (w === 'w_trainerMode') return 'OFF';
  return '0';
}
const isZeroVal = (f, v) => v == null || String(v) === String(zeroOf(f)) || (f[3] === 'w_flightModes' && /^0+$/.test(String(v)));
function quoteOf(f, v){
  v = v == null ? zeroOf(f) : String(v);
  if (f[0] === 'T' || QUOTED.has(f[3])) return '"' + v + '"';
  if (f[3] === 'w_sourceNumVal' && !/^-?\d+$/.test(v)){
    const g = /^(-?)GV(\d+)$/i.exec(v);   /* GV1 / -GV3 (accepted when read): written by the firmware as "gv(0)" / "!gv(2)" */
    if (g) v = (g[1] ? '!' : '') + 'gv(' + (+g[2] - 1) + ')';
    return '"' + v + '"';
  }
  return v;
}
/* the fields of a structure, in the firmware's order */
function structKids(fl, o){
  const kids = [];
  for (const f of fl){
    const k = f[0], name = f[1];
    if (k === 'I' || k === 'J' || k === 'C') continue;   /* index key; custom read-only fields are never written */
    if (k === 'R'){ const sub = Y.fields(f[2]), so = o && o[name]; if (!so || structZero(sub, so)) continue; kids.push(node(name, '', structKids(sub, so))); continue; }
    if (k === 'A'){   /* a nested table, indexed: its zero elements are not written, nor the table when none is left */
      const ef = Y.fields(f[3]), c = o && o[name], sub = [];
      if (!ef[0] || ef[0][0] !== 'I') throw new Error('unsupported field ' + name);
      for (let i = 0; i < +f[2]; i++){ const e = c && c[i]; if (e && !structZero(ef, e)) sub.push(node(String(i), '', structKids(ef, e))); }
      if (sub.length) kids.push(node(name, '', sub));
      continue;
    }
    if (k === 'N') throw new Error('unsupported field ' + name);
    kids.push(node(name, quoteOf(f, o ? o[name] : null)));
  }
  return kids;
}
function structZero(fl, o){
  for (const f of fl){
    const k = f[0], name = f[1];
    if (k === 'I' || k === 'J' || k === 'C') continue;
    if (k === 'R'){ if (o && o[name] && !structZero(Y.fields(f[2]), o[name])) return false; continue; }
    if (k === 'A'){ const ef = Y.fields(f[3]), c = o && o[name]; if (c) for (const e of Object.values(c)) if (e && !structZero(ef, e)) return false; continue; }
    if (!isZeroVal(f, o ? o[name] : null)) return false;
  }
  return true;
}
/* the node of a whole section, or null when the firmware writes nothing for it */
function sectionNode(topFields, key, content){
  const f = topFields.find(x => x[1] === key); if (!f || f[0] !== 'A') throw new Error('section ' + key);
  const ef = Y.fields(f[3]), indexed = ef[0] && ef[0][0] === 'I';
  const kids = [];
  if (indexed){
    const keys = Object.keys(content || {}).map(Number).filter(n => n >= 0 && n < +f[2]).sort((a, b) => a - b);
    const fmd = key === 'flightModeData';
    for (const i of keys){
      const o = content[i];
      if (key === 'customFn'){ const x = o && (o.p ? o : sfFromFile(o)); if (x && x.swtch && x.swtch !== 'NONE') kids.push(sfNode(i, x)); continue; }
      if (fmd){ if (fmActive(i, ef, o)) kids.push(node(String(i), '', fmKids(i, ef, o))); continue; }
      if (!o || structZero(ef, o)) continue;
      kids.push(node(String(i), '', structKids(ef, o)));
    }
  } else {
    for (const o of content || []) kids.push({seq:true, kids:structKids(ef, o)});
    if (kids.length > +f[2]) throw new Error('too many ' + key);
  }
  return kids.length ? node(key, '', kids) : null;
}
/* curves: the shared pool of points, as loadCurves() reads it (curves.cpp): curve i takes 5 + points values (standard)
   or 2 x (5 + points) - 2 (custom: the y of every point, then the x of the inner points) */
const curveSize = (h) => { const n = 5 + (+(h && h.points) || 0); return +(h && h.type) === 1 ? 2 * n - 2 : n; };
function curvesFrom(o){
  const hdr = o.curves || {}, pts = o.points || {}, out = [];
  let at = 0;
  for (let i = 0; i < 32; i++){
    const h = hdr[i] || {}, n = 5 + (+h.points || 0), custom = +h.type === 1, size = curveSize(h);
    const val = (k) => +((pts[at + k] && pts[at + k].val) || 0);
    const y = [], x = [];
    for (let k = 0; k < n; k++) y.push(val(k));
    if (custom) for (let k = 0; k < n - 2; k++) x.push(val(n + k));
    out.push({n:i + 1, type:custom ? 1 : 0, smooth:+h.smooth ? 1 : 0, count:n, name:h.name || '', y, x, used:i in hdr});
    at += size;
  }
  return out;
}
/* curves -> the "curves" and "points" sections (full content) */
function curvesTo(list){
  const curves = {}, points = {};
  let at = 0;
  for (let i = 0; i < 32; i++){
    const c = list[i] || {type:0, smooth:0, count:5, name:'', y:[0, 0, 0, 0, 0], x:[]};
    const n = c.count, custom = +c.type === 1;
    if (n < 2 || n > 17 || (custom && n < 3)) throw new Error('curve points ' + (i + 1));
    curves[i] = {type:String(custom ? 1 : 0), smooth:String(c.smooth ? 1 : 0), points:String(n - 5), name:c.name || ''};
    const vals = c.y.slice(0, n).concat(custom ? c.x.slice(0, n - 2) : []);
    vals.forEach((v, k) => { points[at + k] = {val:String(Math.round(+v || 0))}; });
    at += vals.length;
  }
  if (at > 512) throw new Error('curve points pool');
  return {curves, points};
}

/* ---------- settings changed one by one, in place ("patches") ----------
   A patch: {path:['moduleData', 0, 'failsafeMode'], value:'HOLD'} (the value as the file holds it, unquoted) or
   {path:['telemetrySensors', 5], del:true}. Only the named value changes; it is written with the quotes of its format.
   A structure or a table element left with all its values at zero is removed, and a table left empty too, as the
   firmware's writer does (it writes neither). Used for the timers' neighbours (model settings, trainer, modules,
   telemetry sensors) and for the radio settings (radio.yml). */
function chainOf(rootFl, path){
  let fl = rootFl; const chain = [];
  for (let i = 0; i < path.length; i++){
    const k = String(path[i]), f = Y.field(fl, k);
    if (!f) throw new Error('field ' + path.slice(0, i + 1).join('/'));
    chain.push({key:k, f, fl});
    if (f[0] === 'A'){
      const ef = Y.fields(f[3]); if (!ef || !ef[0] || (ef[0][0] !== 'I' && ef[0][0] !== 'J')) throw new Error('table ' + k);
      i++; if (i >= path.length) break;
      chain.push({key:String(path[i]), f:null, fl:ef, elem:true, af:f}); fl = ef; continue;
    }
    if (f[0] === 'R'){ fl = Y.fields(f[2]); continue; }
    if (f[0] === 'N'){
      const mem = Y.fields(f[2]); i++; if (i >= path.length) break;
      const mf = Y.field(mem, String(path[i])); if (!mf || mf[0] !== 'R') throw new Error('variant ' + path[i]);
      chain.push({key:String(path[i]), f:mf, fl:mem, variant:true}); fl = Y.fields(mf[2]); continue;
    }
    if (i < path.length - 1) throw new Error('value ' + k);
  }
  return chain;
}
/* the place of a switch in a table keyed by name: SA, SB…, then SW1…, then FL1…, as the radio writes them */
const swRank = (k) => { const m = /^(S)([A-Z])$/.exec(k); if (m) return m[2].charCodeAt(0); const n = /^(SW|FL|[A-Z]+)(\d+)$/.exec(k); return n ? (n[1] === 'SW' ? 200 : 300) + +n[2] : 999; };
function placeKid(parent, key, fl, numeric){
  const n = node(key, ''); let at = parent.kids.length;
  if (numeric){ const byName = fl && fl[0] && fl[0][0] === 'J', r = byName ? swRank : Number; for (let i = 0; i < parent.kids.length; i++) if (r(parent.kids[i].key) > r(key)){ at = i; break; } }
  else { const order = (fl || []).map(f => f[1]), my = order.indexOf(key); for (let i = 0; i < parent.kids.length; i++){ const k = order.indexOf(parent.kids[i].key); if (k > my){ at = i; break; } } }
  parent.kids.splice(at, 0, n); return n;
}
const isScalarF = (f) => f && !['A', 'R', 'N', 'I', 'J'].includes(f[0]);
/* the same value changed twice: the last one counts */
function lastOnly(patches){ const m = new Map(); for (const p of patches || []) { const k = p.path.join('/'); m.delete(k); m.set(k, p); } return [...m.values()]; }
function patchTree(root, rootFl, patches){
  const removed = [];
  for (const p of patches){
    const chain = chainOf(rootFl, p.path), nodes = [root];
    let n = root;
    for (let i = 0; i < chain.length; i++){
      const c = chain[i], last = i === chain.length - 1;
      let k = Y.kid(n, c.key);
      if (last && p.del){ if (k) n.kids.splice(n.kids.indexOf(k), 1); break; }
      if (!k){ if (p.del) break; k = placeKid(n, c.key, c.fl, c.elem); }
      n = k; nodes.push(n);
    }
    if (p.del) continue;
    const lf = chain[chain.length - 1].f;
    if (!isScalarF(lf)) throw new Error('not a value ' + p.path.join('/'));
    if (lf[0] === 'C' && lf[3] !== 'pot_name_write') throw new Error('read only ' + p.path.join('/'));
    n.value = lf[0] === 'C' ? '"' + p.value + '"' : quoteOf(lf, p.value);
    /* from the value up: an element or a structure all at zero goes, as the firmware writes neither */
    for (let i = chain.length - 2; i >= 0; i--){
      const c = chain[i], nd = nodes[i + 1], par = nodes[i];
      if (c.variant) break;
      const fl = c.elem ? c.fl : c.f[0] === 'R' ? Y.fields(c.f[2]) : null;
      if (!fl || fl.some(f => f[0] === 'N')) break;
      if (structZero(fl, Y.obj(nd) || {})){ par.kids.splice(par.kids.indexOf(nd), 1); removed.push(p.path.slice(0, i + 1)); }
      else break;
    }
  }
  /* a table without elements is not written */
  for (const k of root.kids.slice()) if (Y.field(rootFl, k.key) && Y.field(rootFl, k.key)[0] === 'A' && !k.kids.length && k.value === '') root.kids.splice(root.kids.indexOf(k), 1);
  return removed;
}
const getPath = (o, path) => { let x = o; for (const k of path){ if (x == null || typeof x !== 'object') return undefined; x = x[String(k)]; } return x; };
function delPath(o, path){ let x = o; for (let i = 0; i < path.length - 1; i++){ if (x == null || typeof x !== 'object') return; x = x[String(path[i])]; } if (x && typeof x === 'object') delete x[String(path[path.length - 1])]; }
/* empty objects left after the patched values are taken out, removed */
function prune(o){ if (!o || typeof o !== 'object') return o; for (const k of Object.keys(o)){ const v = prune(o[k]); if (v && typeof v === 'object' && !Object.keys(v).length) delete o[k]; } return o; }
function stripPatched(o, patches, removed){
  const c = JSON.parse(JSON.stringify(o || {}));
  for (const p of patches) delPath(c, p.path);
  for (const r of removed || []) delPath(c, r);
  return prune(c);
}
/* is every patch read back? */
function patchProblems(after, patches){
  const out = [];
  for (const p of patches){
    const got = getPath(after, p.path);
    if (p.del){ if (got !== undefined) out.push({id:'notDeleted', path:p.path.join('/')}); continue; }
    if (got === undefined){ continue; }   /* removed with its structure at zero: checked by the firmware reference */
    if (String(got) !== String(p.value)) out.push({id:'readBack', path:p.path.join('/')});
  }
  return out;
}

/* the radio settings (radio.yml): changed in place, written as the radio writes them, its checksum recomputed */
function applyRadio(text, patches, opts){
  opts = opts || {}; patches = lastOnly(patches);
  let R; try { R = Y.read(text, {kind:'radio', board:opts.board}); } catch (e) { return {ok:false, issues:[{id:'format', n:1}]}; }
  if (!R.known) return {ok:false, issues:[{id:'version', v:R.semver}]};
  if (Y.serious(R.issues).length) return {ok:false, issues:[{id:'format', n:Y.serious(R.issues).length}]};
  const doc = R.doc, root = doc.root, fl = Y.fields(R.rootIdx), issues = [];
  const before = Y.obj(root) || {};
  const ck = root.kids.find(k => k.key === 'checksum'); if (ck) root.kids.splice(root.kids.indexOf(ck), 1);
  let removed = [];
  try { removed = patchTree(root, fl, patches.concat(Y.kid(root, 'manuallyEdited') ? [{path:['manuallyEdited'], value:'0'}] : [])); }
  catch (e) { return {ok:false, issues:[{id:'patch', why:String(e && e.message || e)}]}; }
  doc.eol = '\r\n'; doc.endEol = true;
  const body = Y.serialize(doc, R.rootIdx);
  const sum = Y.checksum(body);
  const out = 'checksum: ' + sum + '\r\n' + body;
  const R2 = Y.read(out, {kind:'radio', board:R.board});
  if (Y.serious(R2.issues).length || R2.issues.length > R.issues.length) issues.push({id:'check', list:R2.issues.slice(0, 5)});
  if (!R2.roundTrip) issues.push({id:'reread'});
  if (Y.declaredChecksum(out) !== Y.checksum(out)) issues.push({id:'checksum'});
  if (/(^|[^\r])\n/.test(out) || !/\r\n$/.test(out)) issues.push({id:'eol'});
  const after = Y.obj(R2.doc.root) || {};
  issues.push(...patchProblems(after, patches));
  const strip = (o) => { const c = stripPatched(o, patches.concat([{path:['manuallyEdited']}, {path:['checksum']}]), removed); return c; };
  if (!same(strip(before), strip(after))) issues.push({id:'other'});
  return {ok:!issues.length, text:out, issues, board:R.board, version:R.version};
}

/* ---------- what belongs to one physical radio ----------
   Stick calibration, battery voltage calibration, type and speed of the internal module, the model selected, the
   radio's own running time: never taken from another radio.yml. The firmware does not question a calibration read from
   the file (its checksum is computed again on loading), so a wrong one would only show in the air. */
const RADIO_OWN = ['calib', 'txVoltageCalibration', 'internalModule', 'internalModuleBaudrate', 'currModelFilename', 'currModel', 'globalTimer'];
/* newText with the settings above taken from destText (the radio.yml already in the place written). null: not possible */
function radioKeepOwn(newText, destText){
  let N, D; try { N = Y.read(newText, {kind:'radio'}); D = Y.parse(destText); } catch (e) { return null; }
  const nr = N.doc.root, dr = D.root, order = N.known ? Y.fields(N.rootIdx).map(f => f[1]) : [];
  const own = (o) => { const x = Y.obj(o) || {}, r = {}; for (const k of RADIO_OWN) if (x[k] !== undefined) r[k] = x[k]; return r; };
  if (same(own(nr), own(dr))) return newText;
  if (!N.known || Y.serious(N.issues).length) return null;
  const rest = (o) => { const x = Object.assign({}, Y.obj(o) || {}); for (const k of RADIO_OWN.concat(['checksum', 'manuallyEdited'])) delete x[k]; return x; }, before = rest(nr);
  for (const k of RADIO_OWN){
    const dn = dr.kids.find(x => x.key === k), at = nr.kids.findIndex(x => x.key === k);
    if (at >= 0){ if (dn) nr.kids.splice(at, 1, dn); else nr.kids.splice(at, 1); continue; }
    if (!dn) continue;
    const my = order.indexOf(k); let pos = nr.kids.length;
    for (let i = 0; i < nr.kids.length; i++) if (order.indexOf(nr.kids[i].key) > my){ pos = i; break; }
    nr.kids.splice(pos, 0, dn);
  }
  const ck = nr.kids.findIndex(k => k.key === 'checksum'); if (ck >= 0) nr.kids.splice(ck, 1);
  N.doc.eol = '\r\n'; N.doc.endEol = true;
  const body = Y.serialize(N.doc, N.rootIdx), out = 'checksum: ' + Y.checksum(body) + '\r\n' + body;
  const R2 = Y.read(out, {kind:'radio', board:N.board});
  if (!R2.known || Y.serious(R2.issues).length || Y.declaredChecksum(out) !== Y.checksum(out)) return null;
  if (!same(own(R2.doc.root), own(dr)) || !same(rest(R2.doc.root), before)) return null;
  return out;
}

/* ---------- what the flight depends on ----------
   The settings behind each critical function, gathered as text: two files are compared function by function, and a
   difference means "check it on the ground". Wide on purpose: a line used only indirectly counts. */
function critical(o, r){
  o = o || {}; r = r || {};
  const arr = (x) => Array.isArray(x) ? x : Object.values(x || {}), J = (x) => JSON.stringify(x === undefined ? null : x);
  /* everything a channel needs: its lines, inputs, logical switches, global variables, curves */
  const chain = (chs) => {
    const out = {mix:[], inp:[], ls:{}, gv:{}, lim:{}}, inps = new Set(), seen = new Set(), todo = [];
    const scan = (x) => { const s = J(x); let m;
      for (const re of [/"!?L(\d+)"/g, /ls\((\d+)\)/g, /[",]!?L(\d+)(?=[",])/g]) while ((m = re.exec(s))) if (!seen.has(+m[1])){ seen.add(+m[1]); todo.push(+m[1]); }
      for (const re of [/gv\((\d+)\)/g]) while ((m = re.exec(s))) out.gv[m[1]] = 1;
      const g2 = /-?GV(\d+)/g; while ((m = g2.exec(s))) out.gv[+m[1] - 1] = 1;
      const i2 = /"I(\d+)"/g; while ((m = i2.exec(s))) inps.add(+m[1]); };
    for (const x of arr(o.mixData)) if (chs.includes(+x.destCh)){ out.mix.push(x); scan(x); }
    for (const c of chs){ const l = (o.limitData || {})[c]; if (l){ out.lim[c] = l; scan(l); } }
    const add = () => { for (const x of arr(o.expoData)) if (inps.has(+x.chn) && !out.inp.includes(x)){ out.inp.push(x); scan(x); } };
    add();
    while (todo.length){ const n = todo.pop(), l = (o.logicalSw || {})[String(n - 1)]; out.ls[n] = l || null; if (l){ scan(l); scan(String(l.def || '').split(',')); } add(); }
    for (const g of Object.keys(out.gv)) out.gv[g] = [(o.gvars || {})[g] || null, Object.values(o.flightModeData || {}).map(f => (f && f.gvars && f.gvars[g]) || null)];
    return out;
  };
  const m0 = (o.moduleData || {})[0], m1 = (o.moduleData || {})[1], c0 = m0 && m0.mod && m0.mod.crsf;
  const thrIn = new Set(arr(o.expoData).filter(x => x.srcRaw === 'Thr').map(x => 'I' + x.chn));
  const thrCh = [...new Set(arr(o.mixData).filter(x => x.srcRaw === 'Thr' || thrIn.has(x.srcRaw)).map(x => +x.destCh))].sort((a, b) => a - b);
  const armLs = c0 && String(c0.crsfArmingMode) === '1' ? c0.crsfArmingTrigger : '';
  const sf = arr(o.customFn).filter(f => f && ['OVERRIDE_CHANNEL', 'TRAINER', 'INSTANT_TRIM', 'SET_FAILSAFE', 'RANGECHECK', 'BIND'].includes(f.func));
  return {thrCh, keys:{
    arm:J([chain([4]), c0 ? [c0.crsfArmingMode, armLs] : null]),
    thr:J([chain(thrCh), o.throttleReversed || '0', o.thrTraceSrc || null, o.thrTrim || '0', o.thrTrimSw || '0']),
    sticks:J([chain([0, 1, 2, 3]), r.stickMode === undefined ? null : r.stickMode]),
    module:J([m0 || null, m1 || null]),
    over:J(sf),
    trims:J(Object.values(o.flightModeData || {}).map(f => (f && f.trim) || null).filter(Boolean)),
    warn:J([o.disableThrottleWarning || '0', o.switchWarning || null])}};
}
/* the critical functions that differ between two sets: ['arm', 'thr', ...] */
function criticalDiff(a, b){
  const rd = (t) => { try { return t ? Y.obj(Y.parse(t).root) || {} : {}; } catch (e) { return {}; } };
  const A = critical(rd(a.model), rd(a.radio)).keys, B = critical(rd(b.model), rd(b.radio)).keys;
  return Object.keys(A).filter(k => A[k] !== B[k]);
}
/* does the firmware use the failsafe setting of this module? (isModuleFailsafeAvailable, EdgeTX 2.12: not for ELRS /
   Crossfire, whose failsafe is set in the receiver and the flight controller) */
function failsafeUsed(m){
  const ty = String((m && m.type) || '');
  return ty === 'TYPE_ISRM_PXX2' || ty === 'TYPE_R9M_PXX1' || ty === 'TYPE_R9M_LITE_PXX1' || ty === 'TYPE_R9M_PXX2' || ty === 'TYPE_R9M_LITE_PXX2' || ty === 'TYPE_R9M_LITE_PRO_PXX2'
    || ty === 'TYPE_MULTIMODULE' || ty === 'TYPE_FLYSKY_AFHDS2A' || ty === 'TYPE_FLYSKY_AFHDS3' || ((ty === 'TYPE_XJT_PXX1' || ty === 'TYPE_XJT_LITE_PXX2') && String(m.subType || '0') === '0');
}

/* ---------- the settings the editor offers, one by one (file values, as the radio writes them) ----------
   t: 'bool' (0/1), 'int' [lo, hi], 'enum' [values], 'text' (max length), 'sw' (a switch, NONE allowed). Shared by the
   view (modelui.js) and the firmware reference (tools/oracle/settings.js). */
const BOOL = {t:'bool'};
const SET_MODEL = [
  {k:'extendedLimits', ...BOOL}, {k:'extendedTrims', ...BOOL}, {k:'displayTrims', t:'enum', v:['0', '1', '2']}, {k:'trimInc', t:'enum', v:['-2', '-1', '0', '1', '2']},
  {k:'thrTrim', ...BOOL}, {k:'throttleReversed', ...BOOL}, {k:'disableThrottleWarning', ...BOOL}, {k:'enableCustomThrottleWarning', ...BOOL},
  {k:'customThrottleWarningPosition', t:'int', r:[-100, 100]}, {k:'disableTelemetryWarning', ...BOOL}, {k:'potsWarnMode', t:'enum', v:['WARN_OFF', 'WARN_MANUAL', 'WARN_AUTO']},
  {k:'jitterFilter', t:'enum', v:['GLOBAL', 'OFF', 'ON']}];
const SET_RF = [{k:'warning', t:'int', r:[10, 100]}, {k:'critical', t:'int', r:[10, 100]}];
const SET_TRAINER = [{k:'mode', t:'enum', v:['OFF', 'MASTER_TRAINER_JACK', 'SLAVE', 'MASTER_SBUS_EXT', 'MASTER_CPPM_EXT', 'MASTER_SERIAL', 'MASTER_BT', 'SLAVE_BT', 'MASTER_MULTI', 'MASTER_CRSF']},
  {k:'channelsStart', t:'int', r:[0, 31]}, {k:'channelsCount', t:'int', r:[-4, 8]}];
const SET_TIMER = [{k:'mode', t:'enum', v:['OFF', 'ON', 'START', 'THR', 'THR_REL', 'THR_START']}, {k:'swtch', t:'sw'}, {k:'start', t:'int', r:[0, 86399]},
  {k:'showElapsed', ...BOOL}, {k:'minuteBeep', ...BOOL}, {k:'countdownBeep', t:'enum', v:['0', '1', '2']}, {k:'extraHaptic', ...BOOL},
  {k:'countdownStart', t:'enum', v:['-2', '-1', '0', '1']}, {k:'persistent', t:'enum', v:['0', '1', '2']}, {k:'name', t:'text', n:8}];
const SET_MODULE = [{k:'channelsStart', t:'int', r:[0, 31]}, {k:'channelsCount', t:'int', r:[1, 16]}, {k:'failsafeMode', t:'enum', v:['NOT_SET', 'HOLD', 'CUSTOM', 'NOPULSES', 'RECEIVER']}];
const SET_CRSF = [{k:'crsfArmingMode', t:'enum', v:['0', '1']}, {k:'crsfArmingTrigger', t:'sw'}];
const SET_SENSOR = [{k:'label', t:'text', n:4}, {k:'prec', t:'enum', v:['0', '1', '2']}, {k:'logs', ...BOOL}, {k:'persistent', ...BOOL}, {k:'filter', ...BOOL}, {k:'autoOffset', ...BOOL}, {k:'onlyPositive', ...BOOL}];
const FS_HOLD = 2000, FS_NOPULSE = 2001;
const TIMER0 = {mode:'OFF', swtch:'NONE', start:'0', value:'0', showElapsed:'0', minuteBeep:'0', countdownBeep:'0', extraHaptic:'0', countdownStart:'0', persistent:'0', name:''};
const TTS = ['en', 'fr', 'de', 'it', 'es', 'pt', 'cz', 'sk', 'pl', 'hu', 'nl', 'se', 'da', 'fi', 'ru', 'ua', 'jp', 'cn', 'tw', 'ko', 'he', 'tr', 'gr'];
const SET_RADIO = [
  {k:'beepMode', t:'enum', v:['mode_quiet', 'mode_alarms', 'mode_nokeys', 'mode_all']}, {k:'speakerVolume', t:'int', r:[0, 23]},
  {k:'beepVolume', t:'enum', v:['0', '1', '2', '3', '4']}, {k:'wavVolume', t:'enum', v:['0', '1', '2', '3', '4']}, {k:'varioVolume', t:'enum', v:['0', '1', '2', '3', '4']},
  {k:'backgroundVolume', t:'enum', v:['0', '1', '2', '3', '4']}, {k:'beepLength', t:'enum', v:['0', '1', '2', '3', '4']},
  {k:'hapticMode', t:'enum', v:['mode_quiet', 'mode_alarms', 'mode_nokeys', 'mode_all']}, {k:'hapticStrength', t:'enum', v:['0', '1', '2', '3', '4']}, {k:'hapticLength', t:'enum', v:['0', '1', '2', '3', '4']},
  {k:'dontPlayHello', ...BOOL}, {k:'disablePwrOnOffHaptic', ...BOOL}, {k:'ttsLanguage', t:'enum', v:TTS},
  {k:'backlightMode', t:'enum', v:['backlight_mode_off', 'backlight_mode_keys', 'backlight_mode_sticks', 'backlight_mode_all', 'backlight_mode_on']}, {k:'lightAutoOff', t:'int', r:[1, 120]},
  {k:'vBatWarn', t:'int', r:[30, 120]}, {k:'inactivityTimer', t:'int', r:[0, 250]}, {k:'disableAlarmWarning', ...BOOL}, {k:'disableRssiPoweroffAlarm', ...BOOL}, {k:'disableTrainerPoweroffAlarm', ...BOOL},
  {k:'disableRtcWarning', ...BOOL}, {k:'timezone', t:'int', r:[-12, 14]}, {k:'imperial', ...BOOL}, {k:'ownerRegistrationID', t:'text', n:8}];
/* start-up check of a switch (switchWarning): none, or the position it must be in. Never asked for a momentary switch
   (SWITCH_WARNING_ALLOWED). Names of the switches and pots: 3 characters */
const SWARN = ['none', 'up', 'mid', 'down'], NAME3 = {k:'name', t:'text', n:3};
const SET_RTRAINER = [{k:'srcChn', t:'enum', v:['0', '1', '2', '3']}, {k:'mode', t:'enum', v:['OFF', 'ADD', 'REPL']}, {k:'studWeight', t:'int', r:[-100, 100]}];
/* a value checked against its setting: true when the radio can store it */
function validSetting(spec, v, extra){
  v = v == null ? '' : String(v);
  if (spec.t === 'bool') return v === '0' || v === '1';
  if (spec.t === 'enum') return spec.v.includes(v);
  if (spec.t === 'int') return /^-?\d+$/.test(v) && +v >= spec.r[0] && +v <= spec.r[1];
  if (spec.t === 'text') return v.length <= spec.n && /^[A-Za-z0-9 _\-.+#]*$/.test(v);
  if (spec.t === 'sw') return /^!?((S[A-Z]|SW\d)[0-2]|L\d{1,2}|FM\d|ON|ONE|NONE|TR\d[+-])$/.test(v) && !(v.startsWith('!') && /NONE|ONE/.test(v));
  return false;
}

/* apply changes: [{n:1..64, ls:{...} | null (= delete)}] -> {ok, text, issues, changes:[{n, before, after}]} */
function apply(text, changes, opts){
  opts = opts || {};
  const R = Y.read(text, {kind:'model', board:opts.board});
  const issues = [];
  if (!R.known){ return {ok:false, issues:[{id:'version', v:R.semver}]}; }
  if (Y.serious(R.issues).length) return {ok:false, issues:[{id:'format', n:Y.serious(R.issues).length}]};
  const doc = R.doc, root = doc.root, fields = Y.fields(R.rootIdx);
  const before = Y.obj(root) || {};
  const list = [];
  for (let ch of changes){
    const n = ch.n;
    if (ch.ls) ch = {n, ls:norm(ch.ls)};
    if (!(n >= 1 && n <= 64)){ issues.push({id:'number', n}); continue; }
    if (ch.ls){ const p = problems(ch.ls); if (p.length){ issues.push({id:'incomplete', n, parts:p}); continue; } }
    let arr = root.kids.find(k => k.key === 'logicalSw');
    const old = arr ? arr.kids.find(k => k.key === String(n - 1)) : null;
    list.push({n, before:old ? lsFromFile(Y.obj(old)) : null, after:ch.ls ? Object.assign({}, ch.ls) : null});
    if (!ch.ls){ if (arr && old) arr.kids.splice(arr.kids.indexOf(old), 1); continue; }
    if (!arr) arr = insertTop(root, 'logicalSw', fields);
    const nn = lsNode(n, ch.ls);
    if (old) arr.kids.splice(arr.kids.indexOf(old), 1, nn);
    else { let at = arr.kids.length; for (let i = 0; i < arr.kids.length; i++) if (+arr.kids[i].key > n - 1){ at = i; break; } arr.kids.splice(at, 0, nn); }
  }
  /* whole sections */
  const secs = opts.sections || {}, secKeys = Object.keys(secs).filter(k => SECTIONS.includes(k));
  const want = {};
  for (const key of secKeys){
    let n;
    try { n = sectionNode(fields, key, secs[key]); } catch (e) { issues.push({id:'section', key, why:String(e && e.message || e)}); continue; }
    want[key] = n ? Y.obj(n) : undefined;
    const old = root.kids.find(k => k.key === key);
    if (n && old) root.kids.splice(root.kids.indexOf(old), 1, n);
    else if (n){ const at = insertTop(root, key, fields); root.kids.splice(root.kids.indexOf(at), 1, n); }
    else if (old) root.kids.splice(root.kids.indexOf(old), 1);
  }
  /* settings changed one by one */
  const patches = lastOnly(opts.patches);
  let removed = [];
  if (patches.length){ try { removed = patchTree(root, fields, patches); } catch (e) { issues.push({id:'patch', why:String(e && e.message || e)}); } }
  if (issues.length) return {ok:false, issues};
  const arr = root.kids.find(k => k.key === 'logicalSw');
  if (arr && !arr.kids.length) root.kids.splice(root.kids.indexOf(arr), 1);
  const eolChanged = doc.eol !== '\r\n' || !doc.endEol;
  doc.eol = '\r\n'; doc.endEol = true;   /* written as the radio writes (a file saved by another tool may use LF) */
  const out = Y.serialize(doc, R.rootIdx);
  /* checks before anything may be saved */
  const R2 = Y.read(out, {kind:'model', board:R.board});
  /* the changes may not bring a difference of their own (the mild ones of a Companion file stay as they were) */
  if (Y.serious(R2.issues).length || R2.issues.length > R.issues.length) issues.push({id:'check', list:R2.issues.slice(0, 5)});
  if (!R2.roundTrip) issues.push({id:'reread'});
  if (/(^|[^\r])\n/.test(out) || !/\r\n$/.test(out)) issues.push({id:'eol'});   /* the radio writes CRLF line ends, the last line included */
  const after = Y.obj(R2.doc.root) || {};
  for (const c of list){
    const got = after.logicalSw && after.logicalSw[String(c.n - 1)];
    if (!c.after){ if (got) issues.push({id:'notDeleted', n:c.n}); continue; }
    const g = got ? lsFromFile(got) : null, w = c.after;
    if (!g || g.func !== w.func || defOf(g) !== defOf(w) || g.andsw !== (w.andsw || 'NONE') || g.delay !== (w.delay || 0) || g.duration !== (w.duration || 0) || g.persist !== (w.func === 'FUNC_STICKY' && !!w.persist)) issues.push({id:'readBack', n:c.n});
  }
  for (const key of secKeys) if (!same(after[key], want[key])) issues.push({id:'readBack', key});
  issues.push(...patchProblems(after, patches));
  const strip = (o) => { let c = withoutLs(o, list.map(x => x.n)); for (const k of secKeys) delete c[k]; if (patches.length) c = stripPatched(c, patches, removed); return c; };
  if (!same(strip(before), strip(after))) issues.push({id:'other'});
  return {ok:!issues.length, text:out, issues, changes:list, board:R.board, version:R.version, eolChanged};
}

return {apply, applyRadio, radioKeepOwn, RADIO_OWN, critical, criticalDiff, failsafeUsed, patchTree, chainOf, validSetting, SET_MODEL, SET_RF, SET_TRAINER, SET_TIMER, SET_MODULE, SET_CRSF, SET_SENSOR, SET_RADIO, SET_RTRAINER, SWARN, NAME3, TIMER0, FS_HOLD, FS_NOPULSE, TTS, sfFromFile, sfDefOf, SF_PARAMS, SF_FUNCS, SF_SOUNDS, SF_RESET, SF_TRAINER, SF_GVMODES, SF_REPEAT, lineDiff, norm, sectionNode, GV_FM0, fmGv, structZero, curvesFrom, curvesTo, curveSize, SECTIONS, problems, srcTokens, swTokens, switchList, valueRange, lsFromFile, defOf, TIMES, FAMILY, lswTimerValue};
})();
if (typeof module !== 'undefined') module.exports = MODELEDIT;
