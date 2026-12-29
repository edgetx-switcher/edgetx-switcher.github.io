/* ===== MODELREAD: an EdgeTX model file in plain words (read only) =====
   Decodes the values that have their own form in the file (sources, switches, logical switch and special function
   definitions, weights that are global variables, flight mode masks...) exactly as the firmware reads them
   (radio/src/storage/yaml/yaml_datastructs_funcs.cpp, EdgeTX 2.10 to 2.12), and builds the chain of every channel:
   mixer lines <- sources and switches <- logical switches <- ... Numbers shown as on the radio: L1 = the first
   logical switch (written 0 in the file), CH1 = the first channel, GV1, I1, FM0... Labels (words) come from the
   caller (lab(key)); this module only returns structured data and symbols that are the same in every language. ===== */
const MODELREAD = (() => {
'use strict';
const Y = (typeof ETXYAML !== 'undefined') ? ETXYAML : require('./etxyaml.js');

const LS_FUNCS = {FUNC_NONE:'', FUNC_VEQUAL:'a=x', FUNC_VALMOSTEQUAL:'a~x', FUNC_VPOS:'a>x', FUNC_VNEG:'a<x', FUNC_APOS:'|a|>x', FUNC_ANEG:'|a|<x',
  FUNC_AND:'AND', FUNC_OR:'OR', FUNC_XOR:'XOR', FUNC_EDGE:'Edge', FUNC_EQUAL:'a=b', FUNC_GREATER:'a>b', FUNC_LESS:'a<b',
  FUNC_DIFFEGREATER:'Δ≥x', FUNC_ADIFFEGREATER:'|Δ|≥x', FUNC_TIMER:'Timer', FUNC_STICKY:'Sticky'};
/* lswFamily() of switches.cpp */
function lsFamily(f){
  if (['FUNC_VEQUAL', 'FUNC_VALMOSTEQUAL', 'FUNC_VPOS', 'FUNC_VNEG', 'FUNC_APOS', 'FUNC_ANEG'].includes(f)) return 'ofs';
  if (['FUNC_AND', 'FUNC_OR', 'FUNC_XOR'].includes(f)) return 'bool';
  if (f === 'FUNC_EDGE') return 'edge';
  if (['FUNC_EQUAL', 'FUNC_GREATER', 'FUNC_LESS'].includes(f)) return 'comp';
  if (['FUNC_DIFFEGREATER', 'FUNC_ADIFFEGREATER'].includes(f)) return 'diff';
  if (f === 'FUNC_TIMER') return 'timer';
  if (f === 'FUNC_STICKY') return 'sticky';
  return 'none';
}
const SWSRC_ENUM = {NONE:'—', ON:'ON', ONE:'One', TELEMETRY_STREAMING:'Tele', RADIO_ACTIVITY:'Act', TRAINER_CONNECTED:'Trn', OFF:'OFF'};
const TRIM_SW = ['TrimRudLeft', 'TrimRudRight', 'TrimEleDown', 'TrimEleUp', 'TrimThrDown', 'TrimThrUp', 'TrimAilLeft', 'TrimAilRight', 'TrimT5Down', 'TrimT5Up', 'TrimT6Down', 'TrimT6Up', 'TrimT7Down', 'TrimT7Up', 'TrimT8Down', 'TrimT8Up'];
const TRIM_SW_SHOW = ['Rud←', 'Rud→', 'Ele↓', 'Ele↑', 'Thr↓', 'Thr↑', 'Ail←', 'Ail→', 'T5↓', 'T5↑', 'T6↓', 'T6↑', 'T7↓', 'T7↑', 'T8↓', 'T8↑'];
const RESET_P = ['Tmr1', 'Tmr2', 'Tmr3', 'All', 'Tele', 'Trims'];
const SOUNDS = ['Bp1', 'Bp2', 'Bp3', 'Wrn1', 'Wrn2', 'Chee', 'Rata', 'Tick', 'Sirn', 'Ring', 'SciF', 'Robt', 'Chrp', 'Tada', 'Crck', 'Alrm'];
const GV_MODES = ['Cst', 'Src', 'SrcRaw', 'GVar', 'IncDec'];

/* labels of the pots and sliders as the radio shows them (P1 is shown S1 on a TX15): from the EdgeTX sources,
   radio/util/hw_defs/legacy_names.py (hardware name -> label), by board */
const POT_LABELS = {"boxer":{"P1":"S1","P2":"S2","P3":"6P"},"bumblebee":{"P1":"S1","P2":"S2"},"c14":{"P1":"S1","P2":"S2","SL1":"LS","SL2":"RS"},"commando8":{"P1":"S1","P2":"S2"},"el18":{"P1":"S1","P2":"S2"},"f16":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS"},"gx12":{"SL1":"S1","SL2":"S2"},"gx15":{"P1":"S1","P2":"S2","SL1":"LS","SL2":"RS"},"h17":{"P1":"S1","P2":"6POS","P3":"S4","SL1":"S2","SL2":"S3"},"h747":{"P1":"S1","P2":"S2"},"h7rs":{"P1":"S1","P2":"S2"},"lr3pro":{"P1":"S1","P2":"S2"},"mt12":{"P1":"S1","P2":"S2","P3":"S3","P4":"S4"},"nb4p":{"P1":"VR1L","P2":"VR1R"},"nv14":{"P1":"S1","P2":"S2"},"pa01":{"SL1":"LS","SL2":"RS"},"pl18":{"P1":"S1","P2":"S2","P3":"S3","SL1":"LS","SL2":"RS"},"pl18ev":{"P1":"S1","P2":"S2","P3":"S3","SL1":"LS","SL2":"RS"},"pl18u":{"P1":"S1","P2":"S2","P3":"S3","SL1":"LS","SL2":"RS"},"pocket":{"P1":"S1"},"st16":{"P1":"S1","P2":"S2","SL1":"LS","SL2":"RS"},"t12":{"P1":"S1","P2":"S2"},"t12max":{"P1":"S1","P2":"S2"},"t14":{"P1":"S1","P2":"S2"},"t15":{"P1":"S1","P2":"S2"},"t15h7":{"P1":"S1","P2":"S2","SL1":"LS","SL2":"RS"},"t15pro":{"P1":"S1","P2":"S2"},"t16":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS"},"t18":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS"},"t18h7":{"P1":"S1","P2":"S2","P3":"S3","P4":"S4"},"t20":{"P1":"S1","P2":"S2","SL1":"S3","SL2":"S4","SL3":"SL","SL4":"SR"},"t20v2":{"P1":"S1","P2":"S2","SL1":"S3","SL2":"S4","SL3":"SL","SL4":"SR"},"t22":{"P1":"S1","P2":"S2","SL1":"S3","SL2":"S4","SL3":"SL","SL4":"SR"},"t8":{"P1":"S1","P2":"S2"},"tlite":{"P1":"S1","P2":"S2"},"tlitef4":{"P1":"S1","P2":"S2"},"tpro":{"P1":"S1","P2":"S2"},"tpros":{"P1":"S1","P2":"S2"},"tprov2":{"P1":"S1","P2":"S2"},"tx12":{"P1":"S1","P2":"S2"},"tx12mk2":{"P1":"S1","P2":"S2"},"tx15":{"P1":"S1","P2":"S2"},"tx16s":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS"},"tx16smk3":{"P1":"S1","P2":"S2","SL1":"LS","SL2":"RS"},"v14":{"P1":"S1","P2":"S2","P3":"S3"},"v14lcd":{"P1":"S1","P2":"S2","P3":"S3"},"v16":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS"},"x10":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS"},"x10express":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS"},"x12s":{"P1":"S1","P2":"6POS","P3":"S2","SL1":"LS","SL2":"RS","SL3":"L1","SL4":"L2"},"x7":{"P1":"S1","P2":"S2"},"x7access":{"P1":"S1","P2":"S2"},"x9d":{"P1":"S1","P2":"S2","P3":"S3","SL1":"LS","SL2":"RS"},"x9d+":{"P1":"S1","P2":"S2","P3":"S3","SL1":"LS","SL2":"RS"},"x9d+2019":{"P1":"S1","P2":"S2","P3":"S3","SL1":"LS","SL2":"RS"},"x9e":{"P1":"F1","P2":"F2","P3":"F3","P4":"F4","SL1":"S1","SL2":"S2","SL3":"LS","SL4":"RS"},"x9lite":{"P1":"S1"},"x9lites":{"P1":"S1"},"xlite":{"P1":"S1","P2":"S2"},"xlites":{"P1":"S1","P2":"S2"},"zorro":{"P1":"S1","P2":"S2"}};
const potLabel = (board, v) => ((POT_LABELS[String(board || '').toLowerCase()] || {})[v]) || v;
/* context: names that make the symbols readable (inputs, sensors, switch types from radio.yml) */
function context(m, radio){
  const ctx = {inputs:{}, sensors:{}, swType:{}, swName:{}, gvNames:{}, chNames:{}, potNames:{}, potType:{}, board:radio && radio.board ? String(radio.board).replace(/"/g, '') : ''};
  ctx.potLabel = (v) => potLabel(ctx.board, v);
  const inn = m.inputNames || {}; for (const k of Object.keys(inn)) ctx.inputs[+k] = inn[k] && inn[k].val || '';
  const ts = m.telemetrySensors || {}; for (const k of Object.keys(ts)) ctx.sensors[+k] = ts[k] && ts[k].label || '';
  const gv = m.gvars || {}; for (const k of Object.keys(gv)) ctx.gvNames[+k] = gv[k] && gv[k].name || '';
  const lim = m.limitData || {}; for (const k of Object.keys(lim)) ctx.chNames[+k] = lim[k] && lim[k].name || '';
  if (radio){
    const sc = radio.switchConfig || {}; for (const k of Object.keys(sc)){ ctx.swType[k] = sc[k].type || ''; ctx.swName[k] = sc[k].name || ''; }
    const pc = radio.potsConfig || {}; for (const k of Object.keys(pc)){ ctx.potNames[k] = pc[k].name || ''; ctx.potType[k] = pc[k].type || ''; }
  }
  /* function switches: written by name ("SW1:") in 2.12, by index in older files */
  const cs = m.customSwitches || Y.oldButtons(m); for (const k of Object.keys(cs)){ const nm = /^\d+$/.test(k) ? 'SW' + (+k + 1) : k; if (!ctx.swType[nm] && cs[k] && cs[k].type) ctx.swType[nm] = cs[k].type; }
  return ctx;
}
const withName = (base, name) => name ? base + ' ' + name : base;

/* a source (r_mixSrcRaw / r_mixSrcRawEx): returns {t, ref} */
function src(tok, ctx){
  let v = Y.unq(tok); if (v == null || v === '') return {t:'—'};
  let inv = false; if (v[0] === '!'){ inv = true; v = v.slice(1); }
  const r = srcPlain(v, ctx);
  if (inv) r.t = '!' + r.t;
  return r;
}
function srcPlain(v, ctx){
  let m;
  if (v === 'NONE') return {t:'—'};
  if ((m = /^I(\d+)$/.exec(v))) { const n = +m[1]; return {t:withName('[I' + (n + 1) + ']', ctx.inputs[n]), ref:{k:'in', n}}; }
  if ((m = /^lua\((\d+),(\d+)\)$/.exec(v))) return {t:'LUA' + (+m[1] + 1) + ':' + (+m[2] + 1)};
  if ((m = /^ls\((\d+)\)$/.exec(v))) return {t:'L' + (+m[1]), ref:{k:'ls', n:+m[1]}};
  if ((m = /^tr\((\d+)\)$/.exec(v))) return {t:'TR' + (+m[1] + 1)};
  if ((m = /^ch\((\d+)\)$/.exec(v))) { const n = +m[1]; return {t:withName('CH' + (n + 1), ctx.chNames[n]), ref:{k:'ch', n}}; }
  if ((m = /^gv\((\d+)\)$/.exec(v))) { const n = +m[1]; return {t:withName('GV' + (n + 1), ctx.gvNames[n]), ref:{k:'gv', n}}; }
  if ((m = /^GR([1-3])$/.exec(v))) return {t:'GR' + m[1]};
  if ((m = /^tele\(([-+]?)(\d+)\)$/.exec(v))) { const n = +m[2]; return {t:(ctx.sensors[n] || ('T' + (n + 1))) + (m[1] === '-' ? '-' : m[1] === '+' ? '+' : ''), ref:{k:'tele', n}}; }
  if ((m = /^CYC([1-3])$/.exec(v))) return {t:'CYC' + m[1]};
  if ((m = /^Tmr([1-9])$/.exec(v)) || (m = /^TIMER([1-9])$/.exec(v))) return {t:'Tmr' + m[1], ref:{k:'tmr', n:+m[1] - 1}};
  if ((m = /^T([1-8])$/.exec(v))) return {t:'Trim ' + (TRIM_NAMES[+m[1] - 1] || 'T' + m[1]), tag:'trim'};
  const sw = /^(S[A-Z]|SW\d|FL\d)$/.exec(v);
  if (sw) return {t:withName(v, ctx.swName[v]), ref:{k:'sw', name:v}};
  const pl = ctx.potLabel ? ctx.potLabel(v) : v;   /* a context made by hand (tests) may have no board */
  if ((ctx.potNames || {})[v] || pl !== v) return {t:withName(pl, (ctx.potNames || {})[v])};
  return {t:v};
}
/* a switch (r_swtchSrc): returns {t, ref} */
const POS3 = ['↑', '−', '↓'];
function sw(tok, ctx){
  let v = Y.unq(tok); if (v == null || v === '') return {t:'—'};
  let neg = false; if (v[0] === '!'){ neg = true; v = v.slice(1); }
  const r = swPlain(v, ctx);
  if (neg) r.t = '!' + r.t;
  r.neg = neg;
  return r;
}
function swPlain(v, ctx){
  let m;
  if ((m = /^((?:S[W-Z]|FL)\d)([0-2])$/.exec(v)) || (m = /^(S[A-Z])([0-2])$/.exec(v))){
    const name = m[1], pos = +m[2];
    return {t:name + POS3[pos], ref:{k:'swpos', name, pos}};
  }
  if ((m = /^6P(\d)(\d)$/.exec(v))) return {t:'6P' + (+m[1] + 1) + '-' + (+m[2] + 1)};
  if ((m = /^TR(\d+)([+-])$/.exec(v))) return {t:'TR' + m[1] + m[2]};
  const ti = TRIM_SW.indexOf(v); if (ti >= 0) return {t:TRIM_SW_SHOW[ti]};
  if ((m = /^L(\d+)$/.exec(v))) return {t:'L' + m[1], ref:{k:'ls', n:+m[1]}};
  if ((m = /^FM(\d)$/.exec(v))) return {t:'FM' + m[1], ref:{k:'fm', n:+m[1]}};
  if ((m = /^T(\d+)$/.exec(v))) { const n = +m[1] - 1; return {t:(ctx.sensors[n] || v), ref:{k:'tele', n}}; }
  if (SWSRC_ENUM[v] !== undefined) return {t:SWSRC_ENUM[v], none:v === 'NONE'};
  return {t:v};
}
/* a number that may be a global variable or a source (r_sourceNumVal): weights, offsets, curve values */
function numSrc(tok, ctx, unit){
  const v = Y.unq(tok); if (v == null) return {t:'—'};
  if (/^-?\d+$/.test(v)) return {t:v + (unit || '')};
  let m;
  if ((m = /^(-?)GV(\d+)$/.exec(v))) { const n = +m[2] - 1; return {t:m[1] + withName('GV' + (n + 1), ctx.gvNames[n]), ref:{k:'gv', n}}; }
  return src(v, ctx);
}
/* weights of the outputs (in_read_weight): a number or GVn / -GVn */
function weightOut(tok, ctx){
  const v = Y.unq(tok); if (v == null) return null;
  const m = /^(-?)GV(\d+)$/.exec(v);
  if (m) { const n = +m[2] - 1; return {t:m[1] + withName('GV' + (n + 1), ctx.gvNames[n]), ref:{k:'gv', n}}; }
  return {n:+v};
}
/* flight modes where a line is OFF (a set bit = inactive in that mode, mixer.cpp) */
function fmOff(bits){ const out = []; const s = String(bits || ''); for (let i = 0; i < s.length; i++) if (s[i] === '1') out.push(i); return out; }
/* 0.1 s units of logical switch timers (lswTimerValue) */
const tenth = (x) => { const n = +x; return isNaN(n) ? String(x) : (n / 10).toFixed(1).replace(/\.0$/, '') + ' s'; };

/* a logical switch definition */
function lsDef(func, def, ctx){
  const fam = lsFamily(func), parts = String(Y.unq(def) || '').split(','), d = {fam, a:null, b:null, c:null, refs:[]};
  const pushRef = (r) => { if (r && r.ref) d.refs.push(r.ref); return r; };
  if (fam === 'bool' || fam === 'sticky'){ d.a = pushRef(sw(parts[0], ctx)); d.b = pushRef(sw(parts[1], ctx)); }
  else if (fam === 'edge'){ d.a = pushRef(sw(parts[0], ctx)); d.b = {t:tenth(parts[1])}; d.c = parts[2] === '<' ? {t:'', hold:true} : parts[2] === '-' ? {t:'', open:true} : {t:tenth(parts[2])}; }
  else if (fam === 'comp'){ d.a = pushRef(src(parts[0], ctx)); d.b = pushRef(src(parts[1], ctx)); }
  else if (fam === 'timer'){ d.a = {t:tenth(parts[0])}; d.b = {t:tenth(parts[1])}; }
  else if (fam === 'ofs' || fam === 'diff'){ d.a = pushRef(src(parts[0], ctx)); d.b = {t:parts[1] != null ? parts[1] : '—', raw:true}; d.tele = !!(d.a.ref && d.a.ref.k === 'tele'); }
  return d;
}
/* a special function definition (w_customFn) */
function cfDef(func, def, ctx){
  const p = String(Y.unq(def) || '').split(','), d = {params:[], refs:[], active:true, repeat:null};
  const take = () => p.shift();
  switch (func){
    case 'OVERRIDE_CHANNEL': { const n = +take(); d.params.push({t:withName('CH' + (n + 1), ctx.chNames[n]), ref:{k:'ch', n}}); d.params.push({t:take() + '%'}); d.refs.push({k:'ch', n}); break; }
    case 'TRAINER': d.params.push({t:take()}); break;
    case 'RESET': { const x = take(); d.params.push({t:/^\d+$/.test(x) ? (ctx.sensors[+x] || 'T' + (+x + 1)) : x}); break; }
    case 'VOLUME': case 'BACKLIGHT': case 'PLAY_VALUE': { const s = src(take(), ctx); d.params.push(s); if (s.ref) d.refs.push(s.ref); break; }
    case 'PLAY_SOUND': d.params.push({t:take()}); break;
    case 'PLAY_TRACK': case 'BACKGND_MUSIC': case 'PLAY_SCRIPT': case 'RGB_LED': d.params.push({t:take()}); break;
    case 'SET_TIMER': d.params.push({t:take()}); d.params.push({t:take() + ' s'}); break;
    case 'SET_FAILSAFE': d.params.push({t:take()}); break;
    case 'PUSH_CUST_SWITCH': { const n = +take(); d.params.push({t:'SW' + (n + 1)}); d.params.push({t:tenth(take())}); break; }
    case 'SET_SCREEN': case 'HAPTIC': d.params.push({t:take()}); break;
    case 'LOGS': d.params.push({t:tenth(take())}); break;
    case 'ADJUST_GVAR': {
      const n = +take(), mode = take(); d.refs.push({k:'gv', n});
      d.params.push({t:withName('GV' + (n + 1), ctx.gvNames[n]), ref:{k:'gv', n}}); d.params.push({t:mode, key:'gvMode'});
      const x = take();
      if (mode === 'Cst') d.params.push({t:x}); else if (mode === 'IncDec') d.params.push({t:(+x > 0 ? '+' : '') + x});
      else { const s = src(x, ctx); d.params.push(s); if (s.ref) d.refs.push(s.ref); }
      break;
    }
    default: break;
  }
  const z = Y.cfDef(func, def); d.active = z.active; d.repeat = z.repeat; if (z.extra.length) d.extra = z.extra.join(',');
  return d;
}

/* trims of a flight mode (myeeprom.h): mode 31 (TRIM_MODE_NONE) = trim off; 18 (TRIM_MODE_3POS) = trim used as a
   3-position switch; otherwise mode / 2 = flight mode whose trim is used, odd = added to it. Absent = mode 0, value 0. */
const TRIM_NAMES = ['Rud', 'Ele', 'Thr', 'Ail', 'T5', 'T6', 'T7', 'T8'];
function trims(t, fm){
  t = t || {};
  const n = Math.max(4, ...Object.keys(t).map(k => +k + 1));
  const out = [];
  for (let i = 0; i < n; i++){
    const x = t[i], mode = x ? +x.mode || 0 : 0, value = x ? +x.value || 0 : 0;   /* absent = 0: own trim in FM0, FM0's trim in the others */
    const d = {i, name:TRIM_NAMES[i] || 'T' + (i + 1), value, mode};
    if (mode === 31) d.kind = 'off'; else if (mode === 18) d.kind = '3pos';
    else { d.fm = mode >> 1; d.add = !!(mode & 1); d.kind = d.fm === fm ? 'own' : 'from'; }
    out.push(d);
  }
  return out;
}

/* ---------- the whole model ---------- */
/* hint: without the settings of a radio, several radios often fit the model: the one chosen in the editor, when it is among them */
function build(modelText, radioText, hint){
  let R = Y.read(modelText, {kind:'model', board:radioText ? (/^board: (\S+)/m.exec(String(radioText)) || [])[1] : undefined}), mine = '';
  if (!radioText && hint && R.boardGuessed){ try { const R2 = Y.read(modelText, {kind:'model', board:hint}); if (R2.board === hint && !Y.serious(R2.issues).length && R2.issues.length <= R.issues.length){ R = R2; mine = hint; } } catch (e) {} }
  const m = Y.obj(R.doc.root) || {};
  let radio = null, radioRead = null;
  if (radioText){ try { radioRead = Y.read(radioText, {kind:'radio', board:(/^board: (\S+)/m.exec(String(radioText)) || [])[1]}); radio = Y.obj(radioRead.doc.root); } catch (e) { radio = null; } }
  const ctx = context(m, radio); if (mine) ctx.board = mine;
  const out = {read:R, radioRead, name:(m.header && m.header.name) || '', semver:R.semver, model:m, radio, ctx};

  /* logical switches: file key n = L(n+1) */
  out.ls = Object.keys(m.logicalSw || {}).map(k => {
    const x = m.logicalSw[k], n = +k + 1, d = lsDef(x.func, x.def, ctx), and = sw(x.andsw, ctx);
    if (and.ref) d.refs.push(and.ref);
    return {n, func:x.func, sym:LS_FUNCS[x.func] !== undefined ? LS_FUNCS[x.func] : x.func, def:d, and, delay:+x.delay || 0, duration:+x.duration || 0, persist:x.lsPersist === '1', state:x.lsState === '1', raw:x};
  }).sort((a, b) => a.n - b.n);
  out.lsByN = {}; out.ls.forEach(l => { out.lsByN[l.n] = l; });

  /* inputs (expo lines), chn = input index */
  out.inputs = (Array.isArray(m.expoData) ? m.expoData : []).map((x, i) => {
    const s = src(x.srcRaw, ctx), w = numSrc(x.weight, ctx, '%'), o = numSrc(x.offset, ctx, '%'), s2 = sw(x.swtch, ctx);
    return {i, input:+x.chn, name:x.name || '', src:s, weight:w, offset:o, sw:s2, fmOff:fmOff(x.flightModes), curve:x.curve || null, side:+x.mode, trimSource:x.trimSource, raw:x, refs:[s.ref, w.ref, o.ref, s2.ref].filter(Boolean)};
  });
  /* mixer lines in file order (= order on the radio) */
  out.mixes = (Array.isArray(m.mixData) ? m.mixData : []).map((x, i) => {
    const s = src(x.srcRaw, ctx), w = numSrc(x.weight, ctx, '%'), o = numSrc(x.offset, ctx, '%'), s2 = sw(x.swtch, ctx);
    return {i, ch:+x.destCh, name:x.name || '', src:s, weight:w, offset:o, sw:s2, mltpx:x.mltpx || 'ADD', fmOff:fmOff(x.flightModes), curve:x.curve || null, trim:(x.carryTrim || '0') === '0',   /* carryTrim 0 = the trim is added (mixer.cpp) */
      delayUp:+x.delayUp || 0, delayDown:+x.delayDown || 0, speedUp:+x.speedUp || 0, speedDown:+x.speedDown || 0, prec:{delay:+x.delayPrec || 0, speed:+x.speedPrec || 0}, warn:+x.mixWarn || 0, raw:x,
      refs:[s.ref, w.ref, o.ref, s2.ref].filter(Boolean)};
  });
  /* global variables: names, ranges, value in each flight mode (FM0 holds the base value) */
  const fmd = m.flightModeData || {};
  const nGv = Math.max(9, ...Object.keys(m.gvars || {}).map(k => +k + 1), ...Object.values(fmd).map(f => f && f.gvars ? Math.max(0, ...Object.keys(f.gvars).map(k => +k + 1)) : 0));
  out.gvars = [];
  for (let g = 0; g < nGv; g++){
    const d = (m.gvars || {})[g] || {}, prec = d.prec === '1';
    const vals = [];
    for (let f = 0; f < 9; f++){
      const e = fmd[f] && fmd[f].gvars && fmd[f].gvars[g];
      if (f === 0) vals.push({v:e ? +e.val : 0});
      else if (!e) vals.push({link:0});
      else { const v = +e.val; if (v <= 1024) vals.push({v}); else { let r = v - 1025; if (r >= f) r++; vals.push({link:r}); } }
    }
    out.gvars.push({n:g + 1, name:d.name || '', min:-1024 + (+d.min || 0), max:1024 - (+d.max || 0), prec, popup:d.popup === '1', unit:+d.unit || 0, vals, set:!!(m.gvars && m.gvars[g])});
  }
  /* flight modes */
  out.fms = Object.keys(fmd).map(k => { const f = fmd[k], n = +k; const s2 = sw(f.swtch, ctx); return {n, name:f.name || '', sw:s2, fadeIn:+f.fadeIn || 0, fadeOut:+f.fadeOut || 0, trims:trims(f.trim, n), refs:[s2.ref].filter(Boolean)}; }).sort((a, b) => a.n - b.n);
  /* special functions: key n = SF(n+1) */
  out.sfs = Object.keys(m.customFn || {}).map(k => { const x = m.customFn[k], s2 = sw(x.swtch, ctx), d = cfDef(x.func, x.def, ctx); if (s2.ref) d.refs.push(s2.ref); return {n:+k + 1, sw:s2, func:x.func, def:d, raw:x}; }).sort((a, b) => a.n - b.n);
  /* outputs (limitData): absent = default */
  out.outputs = [];
  for (let c = 0; c < 32; c++){
    const l = (m.limitData || {})[c];
    const mn = l && weightOut(l.min, ctx), mx = l && weightOut(l.max, ctx), of = l && weightOut(l.offset, ctx);
    out.outputs.push({n:c + 1, name:(l && l.name) || '', set:!!l,
      min:mn ? (mn.t || ((mn.n - 1000) / 10).toFixed(1)) : '-100.0', max:mx ? (mx.t || ((mx.n + 1000) / 10).toFixed(1)) : '100.0', offset:of ? (of.t || (of.n / 10).toFixed(1)) : '0.0',
      ppmCenter:l ? 1500 + (+l.ppmCenter || 0) : 1500, revert:!!(l && l.revert === '1'), sym:!!(l && l.symetrical === '1'), curve:l ? +l.curve || 0 : 0});
  }
  /* timers */
  out.timers = Object.keys(m.timers || {}).map(k => { const x = m.timers[k]; return {n:+k + 1, mode:x.mode, sw:sw(x.swtch, ctx), start:+x.start || 0, name:x.name || '', persistent:x.persistent, raw:x}; });
  /* curves (headers; the points follow one another in "points") */
  out.curves = Object.keys(m.curves || {}).map(k => { const x = m.curves[k]; return {n:+k + 1, name:x.name || '', type:+x.type ? 'custom' : 'std', smooth:x.smooth === '1', points:5 + (+x.points || 0)}; });
  /* switches: types from radio.yml, start warnings and function switches from the model */
  out.switches = Object.keys(ctx.swType).map(k => ({name:k, type:ctx.swType[k], label:ctx.swName[k] || '', warn:(m.switchWarning && m.switchWarning[k]) ? m.switchWarning[k].pos : null, fs:/^SW\d$/.test(k) && m.customSwitches ? m.customSwitches[k] || m.customSwitches[String(+k.slice(2) - 1)] || null : null}));
  out.sensors = Object.keys(m.telemetrySensors || {}).map(k => ({n:+k + 1, label:m.telemetrySensors[k].label || '', type:m.telemetrySensors[k].type, unit:m.telemetrySensors[k].unit}));
  out.channels = channels(out);
  out.warnings = warnings(out);
  return out;
}

/* ---------- chain of each channel ---------- */
function channels(o){
  const used = new Set(o.mixes.map(x => x.ch));
  const list = [];
  for (const ch of [...used].sort((a, b) => a - b)){
    const lines = o.mixes.filter(x => x.ch === ch);
    list.push({ch, n:ch + 1, name:o.ctx.chNames[ch] || '', lines, out:o.outputs[ch]});
  }
  return list;
}
/* what a reference leads to (for the tree): an expandable item or null */
function expand(o, ref, seen){
  if (!ref) return null;
  const key = ref.k + ':' + (ref.n != null ? ref.n : ref.name);
  if (ref.k === 'ls'){
    const l = o.lsByN[ref.n];
    if (!l) return {key, missing:true, ref};
    if (seen.has(key)) return {key, loop:true, ref};
    const s2 = new Set(seen); s2.add(key);
    return {key, ref, ls:l, kids:l.def.refs.map(r => expand(o, r, s2)).filter(Boolean)};
  }
  if (ref.k === 'in'){
    const lines = o.inputs.filter(x => x.input === ref.n);
    if (seen.has(key)) return {key, loop:true, ref};
    const s2 = new Set(seen); s2.add(key);
    return {key, ref, input:lines, kids:[].concat(...lines.map(x => x.refs.filter(r => r.k !== 'sw').map(r => expand(o, r, s2)))).filter(Boolean)};
  }
  if (ref.k === 'gv') return {key, ref, gv:o.gvars[ref.n] || null};
  if (ref.k === 'ch'){
    if (seen.has(key)) return {key, loop:true, ref};
    return {key, ref, ch:true};
  }
  if (ref.k === 'fm') return {key, ref, fm:o.fms.find(f => f.n === ref.n) || null};
  return null;
}
/* ---------- things worth knowing, found by reading only ---------- */
function warnings(o){
  const w = [];
  const lsSet = new Set(o.ls.filter(l => l.func !== 'FUNC_NONE').map(l => l.n));
  const check = (refs, where) => refs.forEach(r => { if (r && r.k === 'ls' && !lsSet.has(r.n)) w.push({id:'lsMissing', n:r.n, where}); });
  o.mixes.forEach(x => check(x.refs, {k:'mix', ch:x.ch + 1, i:x.i}));
  o.inputs.forEach(x => check(x.refs, {k:'input', n:x.input + 1}));
  o.ls.forEach(l => {
    check(l.def.refs, {k:'ls', n:l.n});
    if (l.def.refs.some(r => r.k === 'ls' && r.n === l.n)) w.push({id:'lsSelf', n:l.n});
    else if (l.def.refs.some(r => r.k === 'ls' && r.n > l.n)) w.push({id:'lsLater', n:l.n, to:l.def.refs.filter(r => r.k === 'ls' && r.n > l.n).map(r => r.n)});
  });
  o.sfs.forEach(s => check(s.def.refs, {k:'sf', n:s.n}));
  return w;
}

return {build, potLabel, TRIM_SW, expand, src, sw, numSrc, lsDef, cfDef, lsFamily, fmOff, LS_FUNCS};
})();
if (typeof module !== 'undefined') module.exports = MODELREAD;
