/* ===== RADIO: faithful JavaScript port of SwPage 0.7.5 (swlib.lua + widget SwPage/main.lua)
   Same reading, same checks, same layout, same drawing, with the EdgeTX 2.12.5 fonts. ===== */
const RADIO = (() => {
'use strict';
const D = ETX_DATA;
const floor = Math.floor, ceil = Math.ceil, sqrt = Math.sqrt;
const NB = 6, MAXPAGES = 15, MAXLABEL = 8, MAXTITLE = 50, MAXCELLS = 12, MAXPATH = 42, MAXLINE = 250, MAXFILE = 64,
      MAXFIELDS = 12, MAXOUTS = 16, MAXNAV = 6, MAXLOCKTEXT = 16, MAXPOPUP = 60;
const BORDER = 2, GAPX = 4, GAPY = 5, SEP = 6, FRAME = 4, MINRH = 20, MINCW = 40, TMARGIN = 3, PICPAD = 3, MINPIC = 8, TSIDE = 4;
const PICNAMES = 'ARROW_L ARROW_R ARROW_U ARROW_D PREV NEXT PLAY PAUSE SQUARE CIRCLE TRIANGLE STAR PLUS MINUS CROSS CHECK PARAM BOLT BATTERY POWER SOUND MUTE WARNING HOME LOCK UNLOCK FLAG MENU'.split(' ');
const PICSET = new Set(PICNAMES);
const LANGUAGES = {EN:'en', FR:'fr', ES:'es', DE:'de', IT:'it', PT:'pt', NL:'nl', PL:'pl', RU:'ru', JA:'jp', KO:'ko', ZH:'cn', AR:'en', ID:'en'};
const TOPBAR = {'480x320':45, '480x272':45, '320x240':36, '800x480':62};
const DIR = {'480x320':'std', '480x272':'std', '320x240':'sml', '800x480':'lrg'};
const COLORS = {RED:[255,0,0], GREEN:[0,255,0], BLUE:[0,0,255], ORANGE:[255,136,0], AMBER:[255,170,0], YELLOW:[255,255,0], CYAN:[0,255,255],
  PURPLE:[128,0,255], MAGENTA:[255,0,255], PINK:[255,64,128], WHITE:[255,255,255], BLACK:[0,0,0], OFF:[0,0,0], RM_BLUE:[16,92,152]};

/* ---------- helpers mirroring Lua string behaviour ---------- */
const upper = s => String(s).replace(/[a-z]+/g, m => m.toUpperCase());     /* ASCII only, as Lua */
const trim = s => String(s).replace(/^\s+|\s+$/g, '');
const nchar = s => [...String(s)].length;
const blen = s => { let n = 0; for (const ch of String(s)){ const c = ch.codePointAt(0); n += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4; } return n; };
const utf8 = s => Array.from(new TextEncoder().encode(String(s)));
const num = s => { s = trim(s); if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s) && !/^0x[0-9a-f]+$/i.test(s)) return null; return Number(s); };
const fieldsOf = (v) => String(v + ',').match(/[^,]*,/g).map(x => trim(x.slice(0, -1)));

/* ---------- messages (LANG/<code>/messages.txt of the package) ---------- */
let LANG = 'EN';
function T(key, ...a){
  let s = (D.msgs[LANG] || {})[key]; if (s === undefined) s = D.msgs.EN[key];
  if (s === undefined) return [key, ...a.map(String)].join(' ');
  return s.replace(/%(\d)/g, (x, d) => a[d - 1] === undefined || a[d - 1] === null ? '' : String(a[d - 1])).replace(/\\n/g, '\n');
}
function setLanguage(code){ LANG = LANGUAGES[code] ? code : 'EN'; }
const badValue = (what, v, expected) => T('BAD_VALUE', what, expected, String(v));
function color(s){
  if (!s) return null;
  const u = upper(s); if (COLORS[u]) return COLORS[u];
  if (u.length === 6 && !/[^0-9A-F]/.test(u)){ const n = parseInt(u, 16); return [floor(n / 65536), floor(n / 256) % 256, n % 256]; }
  return null;
}
function yesno(k, v){ const u = upper(v); if (u === 'YES') return [true]; if (u === 'NO') return [false]; return [null, badValue(k, v, T('OR2', 'YES', 'NO'))]; }
function blink(v){
  const u = upper(trim(v));
  if (u === 'YES') return [50, 50];
  if (u === 'NO' || u === '0') return [false];
  let m = /^([\d.]+)\s*\/\s*([\d.]+)$/.exec(u), a, b;
  if (m){ a = m[1]; b = m[2]; } else { m = /^([\d.]+)$/.exec(u); a = b = m ? m[1] : null; }
  a = a === null ? null : num(a); b = b === null ? null : num(b);
  if (a === null || b === null || a < 0.1 || a > 10 || b < 0.1 || b > 10) return [null, T('BLINK_STATUS')];
  return [floor(a * 100 + 0.5), floor(b * 100 + 0.5)];
}

/* ---------- fonts (EdgeTX 2.12.5, extracted from the firmware sources) ---------- */
const FKEYS = [null, 'XXL', 'XL', 'DBL', 'MID', 'BOLD', 'STD', 'SML'];
const THIN = [null, false, false, false, true, false, true, true];
const TIERS = [null, 2, 3, 4, 5, 7];
const TITLEFONT = 5, STAFROM = 2, MIDF = 4;
const INKTAB = {2:'XL', 3:'DBL', 4:'MID', 5:'BOLD', 7:'SML'};
const BEARTAB = {2:'H', 3:'D', 4:'L', 5:'B', 6:'S', 7:'X'};
const SIG = 'MW1_%';
function Fonts(scr){
  const dir = DIR[scr] || 'std';
  const F = [null];
  for (let i = 1; i <= 7; i++){ const fd = D.fonts[dir + '.' + FKEYS[i]]; F.push({lh:fd.lh, bl:fd.bl, g:fd.g, k:fd.k || {}, bits:{}}); }
  const fx = {F, dir, sizeText(txt, fi){
    const f = F[fi]; const cps = [...String(txt)]; let w = 0;
    for (let i = 0; i < cps.length; i++){
      const g = f.g[cps[i].codePointAt(0)]; if (!g) continue;
      let a = g[0]; if (i + 1 < cps.length){ const kv = f.k[cps[i] + cps[i + 1]]; if (kv) a += kv; }
      w += (a + 8) >> 4;
    }
    return [w, f.lh];
  }};
  /* ink tables of swlib (rows) and bearing tables of the widget, chosen by signature like on the radio */
  fx.ink = {}; fx.bear = {};
  for (let fi = 1; fi <= 7; fi++){
    const [tw, th] = fx.sizeText(SIG, fi);
    const it = INKTAB[fi] && D.ink[INKTAB[fi]].find(c => c[0] === th && c[1] === tw);
    fx.ink[fi] = it ? {top:it[2], bot:it[3]} : false;
    const bt = BEARTAB[fi] && D.bear[BEARTAB[fi]].find(c => c[0] === th && c[1] === tw);
    fx.bear[fi] = bt ? {l:bt[2], r:bt[3]} : false;
  }
  fx.inkRows = (txt, fi, th) => {
    const T = fx.ink[fi]; if (!T) return [0, th];
    let top = 1000, bot = 0;
    for (const c of utf8(txt)){
      if (c < 32 || c > 95) return [0, th];
      if (c !== 32){ const a = T.top.charCodeAt(c - 31 - 1) - 48, b = T.bot.charCodeAt(c - 31 - 1) - 48; if (a < top) top = a; if (b > bot) bot = b; }
    }
    if (bot === 0) top = 0;
    return [top, bot];
  };
  fx.PICW = fx.sizeText('PWM', MIDF)[0];
  return fx;
}
const FONTCACHE = {};
const fontsFor = scr => FONTCACHE[scr] || (FONTCACHE[scr] = Fonts(scr));

/* ---------- reading (swlib: picto, parseButton, parseGroup, parseGeneral, parseStatus, parseLine) ---------- */
function picto(txt){
  if (!txt.includes('£P') && !txt.includes('£P')) return [false];
  const m = /^£P£([A-Z0-9_]+)£P£$/.exec(txt);
  if (!m) return [null, T('PIC_ONLY_CODE', txt)];
  const name = m[1];
  let mm = /^(.+)_ON$/.exec(name), v = 'ON', base = mm && mm[1];
  if (!base){ mm = /^(.+)_OFF$/.exec(name); base = mm && mm[1]; v = 'OFF'; }
  if (base && PICSET.has(base)) return ['#' + base + '_' + v];
  if (PICSET.has(name)) return ['#' + name + '_ON'];
  return [null, T('PIC_UNKNOWN', name)];
}
function parseButton(v){
  const f = fieldsOf(v), n = f.length;
  if (n > MAXFIELDS) return [null, T('BTN_TOO_MANY_FIELDS', MAXFIELDS) + T('BTN_FORMAT')];
  const name = f[0] || '', un = upper(name);
  if (un === '' || un === 'NONE' || un === '-') return [false];
  if (un === 'GLOBAL') return [null, T('GLOBAL_NAME')];
  if (/[\s=/]/.test(name)) return [null, T('BTN_BAD_SOUND', name) + T('BTN_FORMAT')];
  let txt = f[1] || '';
  if (txt.includes('=') || /^L\d+$/.test(upper(txt))) return [null, T('BTN_FIELD2_TEXT', txt) + T('BTN_FORMAT')];
  txt = (txt !== '' && txt !== '-') ? upper(txt) : un;
  const [pic, pe] = picto(txt); if (pic === null) return [null, pe];
  if (pic) txt = pic;
  const outs = [];
  const b = {name, label:txt, snd:name, outs, onC:COLORS.GREEN, def:false};
  let no = 0;
  for (const tok of (f[2] || '').split(/\s+/).filter(Boolean)){
    const ut = upper(tok);
    if (ut === 'PAGE_PREV' || ut === 'PAGE_NEXT'){ if (b.nav) return [null, T('NAV_OUT_ONCE')]; b.nav = ut === 'PAGE_NEXT' ? 1 : -1; }
    else if (tok !== '-'){
      if (no >= MAXOUTS) return [null, T('BTN_MAX_OUTS', MAXOUTS)];
      const ls = /^[Ll](\d+)$/.exec(tok); no++;
      if (ls){ const l = +ls[1]; if (l < 1 || l > 64) return [null, T('LS_RANGE', tok)]; outs.push({ls:l - 1}); }
      else {
        let m = /^([A-Za-z]{2})(\d+)=(-?\d+)\/(-?\d+)$/.exec(tok), p, g, a, o;
        if (m){ [, p, g, a, o] = m; } else { m = /^([A-Za-z]{2})(\d+)=(-?\d+)$/.exec(tok); if (m) [, p, g, a] = m; }
        if (!m || upper(p) !== 'GV') return [null, T('BTN_BAD_OUT', tok) + T('BTN_FORMAT')];
        g = +g; a = +a; o = o === undefined ? undefined : +o;
        if (g < 1 || g > 15) return [null, T('GV_RANGE', tok)];
        if (a < -1024 || a > 1024 || (o !== undefined && (o < -1024 || o > 1024))) return [null, T('GV_VALUE_RANGE', tok)];
        outs.push({gv:g - 1, on:a, off:o});
      }
    }
  }
  if (f[3] && f[3] !== '' && f[3] !== '-'){ const c = color(f[3]); if (!c) return [null, T('BTN_BAD_ON_COLOR', f[3]) + T('BTN_FORMAT')]; b.onC = c; }
  for (let i = 5; i <= n; i++){
    const x = f[i - 1];
    if (x !== '' && !(i === 5 && x === '-')){
      const ux = upper(x), c = color(x);
      if (c){ if (i !== 5) return [null, T('BTN_EXTRA_COLOR', x) + T('BTN_FORMAT')]; b.offC = c; b.offShow = true; }
      else if (ux === 'DEFAULT') b.def = true;
      else if (ux === 'MUTE') b.snd = null;
      else if (ux === 'LOCK') b.lock = true;
      else {
        const km = /^([A-Za-z][\w]*)\s*=\s*(.+)$/.exec(x);
        if (!km) return [null, T('BTN_BAD_OPTION', x) + T('BTN_FORMAT')];
        const k = upper(km[1]), val = km[2];
        if (k === 'TEXT_OFF'){ const lo = upper(val); const [p2, e2] = picto(lo); if (p2 === null) return [null, e2]; b.labelOff = p2 || lo; }
        else if (k === 'SOUND_OFF') b.sndOff = val;
        else if (k === 'POPUP'){ const pv = trim(val); if (nchar(pv) > MAXPOPUP) return [null, T('POPUP_TOO_LONG', MAXPOPUP)]; b.popup = pv; }
        else if (k === 'BLINK'){
          const wm = /^([A-Za-z]+)\s*(.*)$/.exec(trim(val)); const w = wm ? upper(wm[1]) : null, rest = wm ? wm[2] : '';
          if (w === 'NO'){ if (rest !== '') return [null, T('BLINK_NO_DURATION')]; }
          else if (w === 'ACTIVE' || w === 'INACTIVE'){
            let a = 50, e = 50;
            if (rest !== ''){ const r = blink(rest); a = r[0]; e = r[1]; if (!a) return [null, e || T('BLINK_ZERO', w)]; }
            b.bOn = a; b.bOff = e; b.bLow = w === 'INACTIVE';
          } else return [null, T('BLINK_BUTTON')];
        } else return [null, T('BTN_UNKNOWN_OPTION', x)];
      }
    }
  }
  if (b.bLow && !b.offShow) return [null, T('BLINK_INACTIVE_OFF')];
  if (!pic && nchar(b.label) > MAXLABEL) return [null, T('LABEL_TOO_LONG', MAXLABEL, b.label)];
  if (b.labelOff && b.labelOff[0] !== '#' && nchar(b.labelOff) > MAXLABEL) return [null, T('TEXT_TOO_LONG', MAXLABEL, b.labelOff)];
  return [b];
}
function parseGroup(v, ftr){
  let m = /^(.*?)\s*:\s*(.*?)$/.exec(v), list, kind;
  if (m){ list = m[1]; kind = m[2]; } else { list = v; kind = 'RADIO'; }
  kind = upper(kind);
  if (ftr){ if (kind !== 'RADIO' && kind !== 'MOMENTARY') return [null, badValue(T('FTR_BTN_TYPE'), kind, T('OR2', 'RADIO', 'MOMENTARY'))]; }
  else if (kind !== 'RADIO' && kind !== 'EXCLUSIVE') return [null, badValue(T('GROUP_TYPE'), kind, T('OR2', 'RADIO', 'EXCLUSIVE'))];
  const idx = [];
  for (const tok of list.split(/\s+/).filter(Boolean)){
    const d0 = /^S?W?(\d)$/.exec(upper(tok)); const d = d0 ? +d0[1] : null;
    if (!d || d < 1 || d > NB) return [null, T('GROUP_UNKNOWN_BTN', tok)];
    if (idx.length && d !== idx[idx.length - 1] + 1) return [null, T('GROUP_CONSECUTIVE')];
    idx.push(d);
  }
  if (idx.length < 1) return [null, T('GROUP_EMPTY')];
  if (ftr && idx.length > 1) return [null, T('FTR_NO_GROUP')];
  return [{idx, kind}];
}
function int(k, v, lo, hi){ const n = num(v); if (n === null || n !== floor(n) || n < lo || n > hi) return [null, T('INT_RANGE', k, lo, hi, v)]; return [n]; }
function parseGeneral(cfg, k, v){
  if (k === 'PAGE_PREV') cfg.prev = v;
  else if (k === 'PAGE_NEXT') cfg.next = v;
  else if (k === 'BUTTONS'){
    const t = []; let n = 0;
    for (const tok of v.split(/\s+/).filter(Boolean)){
      n++; if (n > NB) break;
      const u = upper(tok);
      if (u === '-' || u === 'NONE') t[n] = '-';
      else if (/^SW[1-6]$/.test(u)){ if (n > 1 && t[n - 1] === '-') return T('BUTTONS_ABSENT_END'); t[n] = u; }
      else return T('BUTTONS_REFUSED', tok);
    }
    if (n !== NB) return T('BUTTONS_COUNT', NB);
    if (t[1] === '-') return T('BUTTONS_ONE');
    for (let i = 1; i <= NB; i++) for (let j = i + 1; j <= NB; j++) if (t[i] !== '-' && t[i] === t[j]) return T('TWICE', 'BUTTONS', t[i]);
    cfg.btnSrc = t;
  } else if (k === 'PAGE_COUNTER_GV'){ const [g, e] = int(k, v, 1, 15); if (g === null) return e; cfg.counter = g - 1; }
  else if (k === 'SOUND_DIR') cfg.sounds = v.slice(-1) === '/' ? v : v + '/';
  else if (k === 'MUTE') cfg.mute = v !== '' ? v : null;
  else if (k === 'ANNOUNCE_PAGE' || k === 'SHADOW'){ const [y, e] = yesno(k, v); if (y === null) return e; if (k === 'SHADOW') cfg.shadow = y; else cfg.annPage = y; }
  else if (k === 'EMPTY_TEXT'){ if (nchar(v) > MAXLABEL) return T('MAX_CHARS', 'EMPTY_TEXT', MAXLABEL); cfg.empty = upper(v); }
  else if (k === 'LED_OFF'){ const c = color(v); if (!c) return T('UNKNOWN_COLOR', v); cfg.ledOff = c; }
  else if (k === 'STARTUP'){ const u = upper(v); if (u !== 'MEMORY' && u !== 'DEFAULT') return badValue(k, v, T('OR2', 'MEMORY', 'DEFAULT')); cfg.start = u; }
  else if (k === 'HIGHLIGHT'){ const u = upper(v); if (!['FILL', 'FRAME', 'NONE'].includes(u)) return badValue(k, v, T('OR3', 'FILL', 'FRAME', 'NONE')); cfg.hl = u; }
  else if (k === 'INDICATOR_STYLE'){ const u = upper(v); if (u !== 'FILL' && u !== 'FRAME') return badValue(k, v, T('OR2', 'FILL', 'FRAME')); cfg.digit = u; }
  else if (k === 'GROUP_INDICATOR_MAIN'){ const u = upper(v); if (u !== 'ON' && u !== 'OFF') return badValue(k, v, T('OR2', 'ON', 'OFF')); cfg.indMain = u; }
  else if (k === 'SIXPOS'){ const u = upper(v); if (u === '' || u === 'OFF' || u === 'NONE') cfg.six = undefined; else if (blen(v) > 20 || /\s/.test(v)) return T('SIXPOS_SYNTAX'); else cfg.six = {src:v}; }
  else if (k === 'SIXPOS_APPLY'){ cfg.sixApply = v !== '' ? v : undefined; }
  else if (k === 'TOUCH' || k === 'TRIMS'){ const u = upper(v); if (u !== 'ON' && u !== 'OFF') return badValue(k, v, T('OR2', 'ON', 'OFF')); if (k === 'TOUCH') cfg.touch = u === 'ON'; else cfg.trims = u === 'ON'; }
  else if (k === 'LANGUAGE'){ const u = upper(v); if (!LANGUAGES[u]) return T('BAD_LANGUAGE', v); cfg.lang = u; }
  else if (k === 'LOCK_ARMED'){
    const m = /^[Cc][Hh](\d+)\s*([<>])\s*(-?\d+)$/.exec(v);
    const ch = m ? +m[1] : null, thr = m ? +m[3] : null;
    if (!ch || ch < 1 || ch > 32 || thr < -100 || thr > 100) return T('LOCK_ARMED_SYNTAX');
    cfg.lockArm = {ch, gt:m[2] === '>', thr};
  } else if (k === 'LOCK_TOUCH'){ const m = /^[Ll](\d+)$/.exec(v); const n = m ? +m[1] : null; if (!n || n < 1 || n > 64) return T('LOCK_TOUCH_SYNTAX'); cfg.lockLs = n - 1; }
  else if (k === 'LOCK_TEXT'){ if (v === '' || nchar(v) > MAXLOCKTEXT) return T('LOCK_TEXT_LEN', MAXLOCKTEXT); cfg.lockText = v; }
  else if (k === 'POPUP_TIME'){ const d = num(v); if (d === null || d < 0.5 || d > 10) return T('POPUP_TIME_RANGE'); cfg.popT = floor(d * 100 + 0.5); }
  else if (k === 'ANNOUNCE_DELAY' || k === 'ANNOUNCE_PAGE_DELAY'){ const d = num(v); if (d === null || d < 0 || d > 5) return T('DELAY_RANGE', k); if (k === 'ANNOUNCE_DELAY') cfg.annDelay = floor(d * 100 + 0.5); else cfg.annDelayPage = floor(d * 100 + 0.5); }
  else return T('UNKNOWN_PARAM', k);
  return null;
}
function parseStatus(st, cfg, k, v){
  if (k === 'CELLS'){ const [n, e] = int(k, v, 1, MAXCELLS); if (n === null) return e; cfg.cells = n; return null; }
  if (k === 'MAX_COLUMNS'){ const [n, e] = int(k, v, 1, MAXCELLS); if (n === null) return e; cfg.scols = n; return null; }
  const nm = /^S(\d+)$/.exec(k); const n = nm ? +nm[1] : null;
  if (n === null) return T('UNKNOWN_PARAM', k);
  if (n < 1 || n > MAXCELLS) return T('CELL_RANGE', MAXCELLS, k);
  const cell = cfg.status[n];
  const chm = /^CH(\d+)$/.exec(upper(v));
  if (chm){
    const ch = +chm[1];
    if (ch < 1 || ch > 32) return T('CH_RANGE', v);
    if (cell) return T('CELL_CH_TWICE', n);
    cfg.status[n] = {ch, vals:[], ln:st.ln}; cfg.nstatus++; return null;
  }
  if (!cell) return T('CELL_CH_FIRST', n);
  const f = fieldsOf(v);
  if (f.length > 6) return T('CELL_TOO_MANY_FIELDS');
  const val = num(f[0] || '');
  if (val === null || val < -150 || val > 150) return T('CELL_BAD_VALUE', f[0] || '');
  const name = f[1] || '';
  let txt = upper(f[2] || '');
  if (txt === '') txt = (name !== '' && name !== '-') ? upper(name) : cfg.statusDef;
  if (nchar(txt) > MAXLABEL) return T('TEXT_TOO_LONG', MAXLABEL, txt);
  let mode = upper(f[3] || ''); if (mode === '') mode = 'NONE';
  if (!['FILL', 'FRAME', 'NONE'].includes(mode)) return badValue(T('CELL_DISPLAY'), mode, T('OR3', 'FILL', 'FRAME', 'NONE'));
  let col = COLORS.WHITE;
  if (f[4] && f[4] !== ''){ const c = color(f[4]); if (!c) return T('UNKNOWN_COLOR', f[4]); col = c; }
  else if (mode !== 'NONE') return T('CELL_COLOR_MISSING', mode);
  let bOn, bOff;
  if (f[5] && f[5] !== ''){
    const bm = /^([A-Za-z]+)\s*=\s*(.+)$/.exec(f[5]);
    if (!bm || upper(bm[1]) !== 'BLINK') return T('CELL_FIELD6', f[5]);
    const [a, e] = blink(bm[2]); if (a === null) return e;
    if (a){ if (mode === 'NONE') return T('CELL_BLINK_NONE'); bOn = a; bOff = e; }
  }
  if (cell.vals.length >= 12) return T('CELL_MAX_VALUES', 12);
  cell.vals.push({v:val, txt, mode, col, bOn, bOff, ln:st.ln});
  return null;
}
/* [TELEMETRY] (swlib parseTest, parseTele) */
const TELOP = {ARMED:1, DISARMED:2, IS:3, NOT:4};
function parseTest(x){
  let m = /^([<>])\s*(-?[\d.]+)$/.exec(x);
  if (m){ const n = num(m[2]); return n === null ? null : {op:m[1] === '>' ? 5 : 6, n}; }
  m = /^([A-Z]+)\s*(.*)$/.exec(upper(x)); const op = m && TELOP[m[1]];
  if (!op) return null;
  if (op <= 2) return m[2] === '' ? {op} : null;
  const w = m[2].split(/\s+/).filter(Boolean);
  return w.length > 0 && w.length <= 8 ? {op, set:new Set(w)} : null;
}
function teleDelay(k, v){ const d = num(v); return d === null || d < 0.5 || d > 20 ? [null, T('TELE_DELAY', k)] : [floor(d * 100 + 0.5)]; }
function parseTele(st, cfg, k, v){
  const te = cfg.tele;
  if (k === 'FAIL_SOUND'){ te.snd = v !== '' && v !== '-' ? v : null; return null; }
  if (k === 'FAIL_DELAY'){ const [d, e] = teleDelay(k, v); if (d === null) return e; te.delay = d; return null; }
  const m = /^CH(\d+)$/.exec(k), ch = m ? +m[1] : null;
  if (ch === null) return T('UNKNOWN_PARAM', k);
  if (ch < 1 || ch > 32) return T('CH_RANGE', k);
  const f = fieldsOf(v); let c = te.list.find(x => x.ch === ch); const val = num(f[0]);
  if (val === null){
    if (c) return T('TWICE', '[TELEMETRY]', k);
    if (f[0] === '' || blen(f[0]) > 6 || f.length > 3) return T('TELE_SENSOR', k);
    if (te.list.length >= MAXCELLS) return T('TELE_MAX', MAXCELLS);
    c = {ch, src:f[0], vals:[], ln:st.ln};
    if (f[1] && f[1] !== '-') c.snd = f[1];
    if (f[2] && f[2] !== '-'){ const [d, e] = teleDelay(k, f[2]); if (d === null) return e; c.delay = d; }
    te.list.push(c); return null;
  }
  if (!c) return T('TELE_SENSOR', k);
  if (val < -150 || val > 150) return T('CELL_BAD_VALUE', f[0]);
  if (c.vals.length >= 12) return T('CELL_MAX_VALUES', 12);
  const has = f[1] && f[1] !== '-', q = has ? parseTest(f[1]) : null;
  if (f.length > 2 || (has && !q)) return T('TELE_TEST', v);
  c.vals.push({v:val, q}); return null;
}
/* [TOPBAR] (swlib parseZone) */
const MAXZONES = 8, MAXZTEXT = 12;
const ZEX = {PAGE:'PAGE, 1', TIME:'TIME, 1', RADIO:'RADIO, 1', VALUE:'VALUE, 1, tx-voltage, BAT', TIMER:'TIMER, 1, 1', TEXT:'TEXT, 2, TINYWHOOP, WHITE',
             SWITCH:'SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464'};
const ZMAX = {PAGE:2, TIME:2, RADIO:2, VALUE:4, TIMER:3, TEXT:4, SWITCH:7}, ZMIN = {PAGE:2, TIME:2, RADIO:2, VALUE:3, TIMER:2, TEXT:3, SWITCH:7};
const DEFZONES = [{t:'RADIO', w:1}, {t:'PAGE', w:1}, {t:'TIME', w:1}];
function zoneText(t, v){ if (nchar(v) > MAXZTEXT) return [null, T('TOPBAR_TEXT', t, MAXZTEXT)]; return [v]; }
function zoneColor(v){ if (v === '' || v === '-') return [false]; const c = color(v); if (!c) return [null, T('UNKNOWN_COLOR', v)]; return [c]; }
function parseZone(cfg, v){
  const f = fieldsOf(v);
  const t = upper(f[0] || '');
  if (!ZEX[t]) return T('TOPBAR_TYPE', f[0] || '');
  const bad = T('TOPBAR_FORMAT', t, ZEX[t]);
  if (f.length < ZMIN[t] || f.length > ZMAX[t]) return bad;
  const w = num(f[1]);
  if (w === null || w !== floor(w) || w < 1 || w > 7) return T('TOPBAR_WIDTH', 7, f[1]);
  const z = {t, w}; let e;
  if (t === 'VALUE'){
    if (f[2] === '' || /\s/.test(f[2]) || blen(f[2]) > 20) return bad;
    z.src = f[2]; [z.label, e] = zoneText(t, f[3] || ''); if (z.label === null) return e; if (z.label === '') z.label = f[2];
  } else if (t === 'TIMER'){ const n = num(f[2] === undefined ? '1' : f[2]); if (n === null || n !== floor(n) || n < 1 || n > 3) return bad; z.n = n; }
  else if (t === 'TEXT'){ [z.text, e] = zoneText(t, f[2]); if (z.text === null) return e; [z.col, e] = zoneColor(f[3] || ''); if (z.col === null) return e; }
  else if (t === 'SWITCH'){
    if (f[2] === '') return bad; z.sw = f[2];
    [z.on, e] = zoneText(t, f[3]); if (z.on === null) return e; [z.cOn, e] = zoneColor(f[4]); if (z.cOn === null) return e;
    [z.off, e] = zoneText(t, f[5]); if (z.off === null) return e; [z.cOff, e] = zoneColor(f[6]); if (z.cOff === null) return e;
  }
  if (cfg.zones.length >= MAXZONES) return T('TOPBAR_FULL', MAXZONES, cfg.zones.length + 1);
  cfg.zones.push(z); return null;
}
/* touch mode view geometry (swlib appGeom / topbarUnits) */
function lsc(W, x){ if (W === 320) return floor((x * 8 + 5) / 10); if (W === 800) return floor((x * 11 + 4) / 8); return x; }
function topbarUnits(W){ const zw = lsc(W, W >= 800 ? 74 : 70); return floor((W - lsc(W, 47) - 1 + floor(zw / 2)) / zw); }
function appGeom(cfg, W, H){
  const tb = TOPBAR[W + 'x' + H]; if (!tb) return null;
  const zw = lsc(W, W >= 800 ? 74 : 70), tiny = lsc(W, 2), three = lsc(W, 3);
  const G = {tb, z:[]}; let x = lsc(W, 47) + 1;
  const zs = cfg.zones || DEFZONES;
  for (const z of zs){ let l = (z.w - 1) * (zw + tiny) + zw; if (x + l > W) l = W - x; G.z.push([x, three, l, tb - 2 * three]); x += z.w * (zw + tiny); }
  if (cfg.trims){
    const mask = floor(lsc(W, 15) / 2) * 2 + 1, icon = mask + 2;
    const slider = W === 320 ? 96 : floor((lsc(W, 160) + 1) / 2) * 2;
    const hw = slider + icon, pad = lsc(W, 8);
    Object.assign(G, {icon, bar:mask - 2 * lsc(W, 4), hw, cx:icon + pad, cy:tb + pad, cw:W - 2 * icon - 2 * pad, ch:H - tb - icon - 2 * pad});
    const ym = floor((H - hw) / 2);
    G.tr = [[W - hw, H - icon, hw, icon], [W - icon, ym, icon, hw], [0, ym, icon, hw], [0, H - icon, hw, icon]];
  } else Object.assign(G, {cx:0, cy:tb, cw:W, ch:H - tb});
  return G;
}

function parseLine(st, line){
  if (blen(line) > MAXLINE) return T('LINE_TOO_LONG', MAXLINE);
  const c = line.indexOf('#');
  if (c === 0) return null;
  if (c > 0) line = line.slice(0, c);
  line = trim(line); if (line === '') return null;
  const cfg = st.cfg;
  const sm = /^\[(.*?)\]$/.exec(line);
  if (sm){
    const sec = upper(trim(sm[1])); st.sec = sec;
    if (sec === 'GENERAL') st.cur = null;
    else if (sec === 'STATUS') st.cur = null;
    else if (sec === 'TELEMETRY'){ if (cfg.tele) return T('ONE_SECTION', '[TELEMETRY]'); cfg.tele = {delay:300, list:[]}; st.cur = null; }
    else if (sec === 'TOPBAR'){ if (cfg.zones) return T('ONE_SECTION', '[TOPBAR]'); cfg.zones = []; st.cur = null; }
    else if (sec === 'FOOTER_MENU'){ if (cfg.ftr) return T('ONE_SECTION', '[FOOTER_MENU]'); st.cur = {name:'', btn:{}, grp:[], ln:st.ln, ftr:true}; cfg.ftr = st.cur; }
    else if (sec === 'PAGE'){ if (cfg.pages.length >= MAXPAGES) return MAXPAGES + ' pages maximum'; st.cur = {name:'', btn:{}, grp:[], ln:st.ln, num:cfg.pages.length + 1}; cfg.pages.push(st.cur); }
    else return T('UNKNOWN_SECTION', sm[1]);
    return null;
  }
  const km = /^([^=]*?)\s*=\s*(.*)$/.exec(line);
  const sec = st.sec;
  if (!km || !sec) return T('LINE_NOT_UNDERSTOOD');
  const k = upper(km[1]), v = km[2];
  if (sec === 'GENERAL') return parseGeneral(cfg, k, v);
  if (sec === 'STATUS') return parseStatus(st, cfg, k, v);
  if (sec === 'TELEMETRY') return parseTele(st, cfg, k, v);
  if (sec === 'TOPBAR'){ if (k !== 'ZONE') return T('UNKNOWN_PARAM', k); return parseZone(cfg, v); }
  const cur = st.cur;
  const dm = /^SW(\d)$/.exec(k); const d = dm ? +dm[1] : null;
  if (d && d >= 1 && d <= NB){
    if (cur.btn[d] !== undefined) return T('SW_TWICE', d);
    const [b, e] = parseButton(v); if (b === null) return e;
    if (b) b.ln = st.ln;
    cur.btn[d] = b;
  } else if (k === 'GROUP'){ const [g, e] = parseGroup(v, sec === 'FOOTER_MENU'); if (!g) return e; g.ln = st.ln; cur.grp.push(g); }
  else if (sec === 'PAGE' && k === 'NAME'){ if (nchar(v) > MAXTITLE) return T('MAX_CHARS', 'NAME', MAXTITLE); cur.name = v; }
  else if (sec === 'PAGE' && k === 'SOUND') cur.sound = v !== '' ? v : null;
  else if (sec === 'PAGE' && k === 'TITLE'){ const [y, e] = yesno(k, v); if (y === null) return e; cur.title = y; }
  else if (sec === 'PAGE' && k === 'GROUP_INDICATOR'){ const u = upper(v); if (!['ON', 'OFF', 'MAIN'].includes(u)) return badValue(k, v, T('OR3', 'ON', 'OFF', 'MAIN')); cur.ind = u; }
  else if ((sec === 'PAGE' || sec === 'FOOTER_MENU') && k === 'MAX_COLUMNS'){ const [n, e] = int(k, v, 1, NB); if (n === null) return e; cur.cols = n; cur.colsLn = st.ln; }
  else if (sec === 'FOOTER_MENU' && k === 'SWITCH'){ if (v === '') return T('FTR_SWITCH_EMPTY'); cur.sw = v; }
  else if (sec === 'FOOTER_MENU' && k === 'MOMENTARY_TIME'){ const d2 = num(v); if (d2 === null || d2 < 0.1 || d2 > 5) return T('MOMENTARY_TIME_RANGE'); cur.mt = floor(d2 * 100 + 0.5); }
  else return T('UNKNOWN_PARAM', k);
  return null;
}

/* ---------- assembly and checks (link, checkOutputs, resolve) ---------- */
function pageRef(pg){ if (pg.ftr) return '[FOOTER_MENU]'; if (pg.name !== '') return T('PAGE_NAMED', pg.num, pg.name); return T('PAGE_NUM', pg.num); }
function E(ln, msg){ return {ln, msg:(ln ? T('LINE', ln) : '') + msg}; }
function link(cfg, owner){
  const btn = owner.btn;
  for (const g of owner.grp){
    const grp = {kind:g.kind, m:[]}; const single = g.idx.length === 1;
    for (let j = 0; j < g.idx.length; j++){
      const i = g.idx[j], b = btn[i];
      if (typeof b !== 'object' || !b) return E(g.ln, T('GROUP_SW_UNDEFINED', i));
      if (b.grp || b.single) return E(g.ln, T('GROUP_SW_TWICE', i));
      if (single){ b.single = true; if (g.kind === 'MOMENTARY') b.mom = true; }
      else { if (b.labelOff) return E(b.ln, T('TEXT_OFF_SINGLE')); b.grp = grp; grp.m.push(b); }
    }
    if (!single) cfg.groups.push(grp);
  }
  if (owner.sound && blen(cfg.sounds) + blen(owner.sound) + 4 > MAXPATH) return E(owner.ln, T('PAGE_SOUND_PATH', MAXPATH, cfg.sounds + owner.sound + '.wav'));
  if (owner.title && owner.name === '') return {ln:owner.ln, msg:pageRef(owner) + T('COMMA_LINE', owner.ln) + T('TITLE_NEEDS_NAME')};
  for (let i = 1; i <= NB; i++){
    const b = btn[i];
    if (b && typeof b === 'object'){
      if (b.nav && !b.mom) return E(b.ln, T('NAV_OUT_MOMENTARY'));
      if (b.lock){ if (b.grp || b.mom) return E(b.ln, T('LOCK_SINGLE')); if (b.outs.length > 0) return E(b.ln, T('LOCK_NO_OUT')); if (b.def) return E(b.ln, T('LOCK_NO_DEFAULT')); }
      if (b.mom){ if (b.def) return E(b.ln, T('MOM_NO_DEFAULT')); if (b.bOn) return E(b.ln, T('MOM_NO_BLINK')); }
      b.offC = b.offC || cfg.ledOff;
      let snd = b.snd || ''; if (b.sndOff && blen(b.sndOff) > blen(snd)) snd = b.sndOff;
      if (snd !== '' && blen(cfg.sounds) + blen(snd) + 4 > MAXPATH) return E(b.ln, T('SOUND_PATH', MAXPATH, cfg.sounds + snd + '.wav'));
      cfg.buttons.push(b);
    } else {
      btn[i] = undefined;
    }
  }
  return null;
}
/* 6-position selector (swlib checkSix) */
function checkSix(cfg){
  if (!cfg.six){ if (cfg.sixApply) return E(0, T('SIX_APPLY_NEEDS')); return null; }
  if (cfg.ftr) return E(0, T('SIX_FOOTER'));
  if (cfg.btnSrc) return E(0, T('SIX_BUTTONS'));
  if (cfg.lockArm) return E(0, T('SIX_LOCK'));
  for (const pg of cfg.pages){
    let g0 = null;
    for (let i = 1; i <= NB; i++){ const b = pg.btn[i];
      if (b && typeof b === 'object'){
        if (!b.grp || b.grp.kind !== 'RADIO') return {ln:b.ln, msg:pageRef(pg) + T('COMMA_LINE', b.ln) + T('SIX_RADIO')};
        if (g0 && b.grp !== g0) return {ln:b.ln, msg:pageRef(pg) + T('COMMA_LINE', b.ln) + T('SIX_ONE_GROUP')};
        g0 = b.grp;
      } }
  }
  return null;
}
function checkOutputs(cfg){
  const e6 = checkSix(cfg); if (e6) return e6;
  const lsOwner = {}, gvOwner = {}, gvOff = {};
  /* linked buttons (0.9.7): buttons outside any group with exactly the same outputs share one state */
  const bySig = {};
  for (const b of cfg.buttons){
    const tk = b.outs.map(o => o.ls !== undefined ? 'L' + o.ls : 'G' + o.gv + '=' + o.on + '/' + o.off).sort();
    b.lsig = tk.join(';'); b.link = null; b.lead = null;
    if (!b.grp && b.lsig !== ''){
      const l = bySig[b.lsig];
      if (l){ if (!!l[0].mom !== !!b.mom) return E(b.ln, T('LINK_MOM')); l.push(b); b.link = l; b.lead = l[0]; }
      else bySig[b.lsig] = [b];
    }
  }
  for (const b of cfg.buttons) if (b.lead) b.lead.link = b.link;
  for (const b of cfg.buttons){
    let sig = '';
    const me = b.lead || b;
    for (const o of b.outs){
      if (o.ls !== undefined){
        const w = lsOwner[o.ls];
        if (w && w !== me){ if (b.grp || w.grp) return E(b.ln, T('LS_USED', o.ls + 1)); return E(b.ln, T('LINK_RULE', 'L' + (o.ls + 1))); }
        lsOwner[o.ls] = me; sig += 'L' + o.ls + ';';
      }
      else {
        const gv = o.gv, own = b.grp || me;
        if (gvOwner[gv] && gvOwner[gv] !== own){ if (!b.grp && !gvOwner[gv].m) return E(b.ln, T('LINK_RULE', 'GV' + (gv + 1))); return E(b.ln, T('GV_USED', gv + 1)); }
        gvOwner[gv] = own;
        if (o.off === undefined){ if (!(b.grp && b.grp.kind === 'RADIO')) return E(b.ln, T('GV_TWO_VALUES', gv + 1)); }
        else if (gvOff[gv] !== undefined && gvOff[gv] !== o.off) return E(b.ln, T('GV_SAME_OFF', gv + 1));
        else gvOff[gv] = o.off;
        sig += 'G' + gv + '=' + o.on + ';';
      }
    }
    b.sig = sig;
  }
  for (const g of cfg.groups){ const m = g.m; for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) if (m[i].sig !== '' && m[i].sig === m[j].sig) return E(m[j].ln, T('GROUP_SAME_OUTS')); }
  for (const b of cfg.buttons) if (b.lock){ if (cfg.lockBtn) return E(b.ln, T('LOCK_ONE')); cfg.lockBtn = b; }
  if (cfg.lockBtn && !cfg.lockArm) return E(cfg.lockBtn.ln, T('LOCK_NEEDS_ARMED'));
  if (cfg.lockArm && !cfg.lockBtn) return E(0, T('LOCK_NO_BUTTON'));
  if (cfg.lockLs !== undefined){ if (!cfg.lockArm) return E(0, T('LOCK_TOUCH_NEEDS')); if (lsOwner[cfg.lockLs]) return E(0, T('LOCK_TOUCH_USED', cfg.lockLs + 1)); }
  if (cfg.counter !== undefined && gvOwner[cfg.counter]) return E(0, T('COUNTER_USED', cfg.counter + 1));
  for (let n = cfg.cells + 1; n <= MAXCELLS; n++){ const cell = cfg.status[n]; if (cell) return E(cell.ln, T('CELL_BEYOND', n, cfg.cells)); }
  /* telemetry: a cell of the status table shows the mark of its channel; paths of the announcements */
  const te = cfg.tele;
  if (te){
    if (te.snd && blen(cfg.sounds) + blen(te.snd) + 4 > MAXPATH) return E(0, T('SOUND_PATH', MAXPATH, cfg.sounds + te.snd + '.wav'));
    for (let i = 0; i < te.list.length; i++){ const c = te.list[i];
      if (c.snd && blen(cfg.sounds) + blen(c.snd) + 4 > MAXPATH) return E(c.ln, T('SOUND_PATH', MAXPATH, cfg.sounds + c.snd + '.wav'));
      for (let n = 1; n <= MAXCELLS; n++){ const cell = cfg.status[n]; if (cell && cell.ch === c.ch) cell.tw = i + 1; } }
  }
  return null;
}
/* switches cannot be looked up without the radio: names are compared as written (T1-/T1+ = AUTO) */
const swKey = (name) => { const u = upper(name); return u; };
function resolve(cfg, radio){
  const gvMax = (radio && radio.gv) || 15;
  if (cfg.counter !== undefined && cfg.counter + 1 > gvMax) return E(0, T('COUNTER_NO_GV', cfg.counter + 1));
  for (const b of cfg.buttons) for (const o of b.outs) if (o.gv !== undefined && o.gv + 1 > gvMax) return E(b.ln, T('GV_NOT_ON_RADIO', o.gv + 1));
  const src = cfg.btnSrc; cfg.nbtn = 0;
  if (cfg.six){ if (!(radio && radio.six)) return E(0, T('SIXPOS_UNKNOWN', cfg.six.src)); cfg.nbtn = NB; }
  for (let i = 1; i <= (cfg.six ? 0 : NB); i++){
    const tok = src ? src[i] : 'SW' + i;
    if (tok !== '-'){
      const n = +tok.slice(2);
      if (radio && radio.four && n > 4){ if (src) return E(0, T('BUTTONS_NO_SW', n)); return E(0, T('RADIO_NO_SW', n)); }
      cfg.nbtn = i;
    }
  }
  for (let i = cfg.nbtn + 1; i <= NB; i++){
    const secs = [...cfg.pages, cfg.ftr];
    for (const pg of secs){ const b = pg && pg.btn[i]; if (b && typeof b === 'object') return E(b.ln, T('SW_NO_BUTTON', i)); }
  }
  if (cfg.counter === undefined){
    const lists = [], autos = [];
    for (let d = 1; d <= 2; d++){
      const what = d === 1 ? 'PAGE_PREV' : 'PAGE_NEXT', v = d === 1 ? cfg.prev : cfg.next;
      const t = []; let auto = false;
      if (v !== undefined && v !== null){
        let n = 0;
        for (const tok of v.split(/[,\s]+/).filter(Boolean)){
          n++; if (n > MAXNAV) return E(0, T('NAV_MAX', what, MAXNAV));
          if (upper(tok) === 'AUTO'){ if (auto) return E(0, T('TWICE', what, 'AUTO')); auto = true; }
          else { const k = swKey(tok); if (t.includes(k)) return E(0, T('TWICE', what, tok)); t.push(k); }
        }
        if (n === 0) return E(0, T('NAV_EMPTY', what));
      }
      lists[d] = t; autos[d] = auto;
    }
    if (cfg.pages.length > 1) for (let d = 1; d <= 2; d++) if (autos[d]){
      const k = d === 1 ? 'T1-' : 'T1+';
      if (lists[d].includes(k)) return E(0, T('NAV_AUTO_DUP', d === 1 ? 'PAGE_PREV' : 'PAGE_NEXT', k));
      lists[d].push(k);
    }
    for (const a of lists[1]) if (lists[2].includes(a)) return E(0, T('NAV_BOTH', a));
    cfg.prevList = lists[1]; cfg.nextList = lists[2];
    /* several pages and nothing to turn them (widget: told once in the information window) */
    if (cfg.pages.length > 1 && !lists[1].length && !lists[2].length && !autos[1] && !autos[2] && !cfg.touch)
      cfg.noNav = !(cfg.ftr && cfg.ftr.btn && [1, 2, 3, 4, 5, 6].some(i => cfg.ftr.btn[i] && cfg.ftr.btn[i].nav));
  }
  const ftr = cfg.ftr;
  if (ftr){
    const what = '[FOOTER_MENU] SWITCH'; const list = []; let n = 0;
    for (const name of (ftr.sw || 'SF_').split(/[,\s]+/).filter(Boolean)){
      n++; if (n > MAXNAV) return E(0, T('NAV_MAX', what, MAXNAV));
      const k = swKey(name); if (list.includes(k)) return E(0, T('TWICE', what, name));
      const base = upper(name).replace(/^!/, '').replace(/[\^\-_]$/, '');
      if (/^SW[1-6]$/.test(base)) return E(0, T('FTR_SWITCH_CFS', what, name));
      for (const l of [cfg.prevList || [], cfg.nextList || []]) if (l.includes(k)) return E(0, T('FTR_SWITCH_NAV', what, name));
      list.push(k);
    }
    if (n === 0) return E(0, T('FTR_SWITCH_EMPTY'));
    cfg.momT = ftr.mt || 30;
  }
  return null;
}

/* ---------- layout (statusLayout, buildPage, pageLayout, footerLayout) ---------- */
const capH = W => floor(W * 9 / 80);
function fits(fx, txt, fi, w, h){ const [tw, th] = fx.sizeText(txt, fi); return [tw <= w && th * 0.66 <= h, tw, th]; }
function place(fx, txt, x, y, bw, bh, w, h, from){
  let fi = 7, tw = 0, th = 0, ok = false;
  for (let i = from; i <= 7; i++){ [ok, tw, th] = fits(fx, txt, i, w, h); fi = i; if (ok) break; }
  return [fi, x + floor((bw - tw) / 2), y + floor(bh / 2 - th * 0.47 + 0.5), ok];
}
function screen(scr){ const tb = TOPBAR[scr]; const [W, H] = scr.split('x').map(Number); return [W, H - tb, tb, H]; }
function statusLayout(cfg, fx, W, H){
  const S = {n:0, rows:0, rs:0, h:0, x:{}, y:{}, w:{}, x0:{}, y0:{}, bw:{}, bh:{}, fi:STAFROM};
  if (cfg.nstatus === 0) return [S];
  const n = cfg.cells; let cols = cfg.scols; if (cols > n) cols = n;
  const rows = ceil(n / cols);
  let rs = floor((H - SEP) / (rows + 2)); const cap = capH(W); if (rs > cap) rs = cap;
  const where = T('STATUS_REF', n, cfg.scols);
  if (rs < MINRH) return [null, E(0, T('STATUS_ROWS', where, rows, W, H))];
  const cw = floor(W / cols);
  if (cw < MINCW) return [null, E(0, T('STATUS_NARROW', where, cw))];
  const ytop = H - rows * rs;
  Object.assign(S, {n, rows, cols, rs, h:rows * rs, ytop});
  for (let i = 1; i <= n; i++){
    const col = (i - 1) % cols, x = col * cw, cwi = col < cols - 1 ? cw : W - (cols - 1) * cw, y = ytop + floor((i - 1) / cols) * rs;
    S.x[i] = x; S.y[i] = y; S.w[i] = cwi;
    let x0 = x - 1, y0 = y - 1, x1 = x + cwi, y1 = y + rs;
    if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0; if (x1 > W - 1) x1 = W - 1; if (y1 > H - 1) y1 = H - 1;
    S.x0[i] = x0; S.y0[i] = y0; S.bw[i] = x1 - x0 + 1; S.bh[i] = y1 - y0 + 1;
  }
  let fi = STAFROM; const h = rs - 2 * BORDER;
  for (let i = 1; i <= n; i++){
    const cell = cfg.status[i]; if (!cell) continue;
    const w = S.w[i] - 1;
    for (const v of cell.vals){
      while (!fits(fx, v.txt, fi, w, h)[0]){ if (fi >= 7) return [null, E(v.ln, T('STATUS_TEXT_WIDE', v.txt, i))]; fi++; }
    }
  }
  S.fi = fi;
  return [S];
}
function labelGeom(fx, L, k, txt, fi){
  const by = L.by[k], bw = L.bw[k], bh = L.bh[k];
  const wmax = bw - 2 * (BORDER + 1);
  let tw, ty, yt, yb;
  if (txt[0] === '#'){
    tw = L.ps; if (tw < MINPIC || tw > wmax) return [false, tw];
    ty = by + floor((bh - tw) / 2); yt = ty; yb = ty + tw - 1;
  } else {
    let th; [tw, th] = fx.sizeText(txt, fi);
    if (tw > wmax) return [false, tw];
    ty = by + floor(bh / 2 - th * 0.47 + 0.5);
    const [top, bot] = fx.inkRows(txt, fi, th);
    if (bot === 0) return [true, tw, ty, 0, 0];
    yt = ty + top; yb = ty + bot - 1;
  }
  let ok = true, il = 0, ir = 0;
  if (yt < by + BORDER || yb > by + bh - 1 - BORDER) ok = false;
  if (L.rl[k] || L.rr[k]){
    const R = L.rad[k], cy = by + (bh - 1) / 2;
    let dy = cy - yt; if (yb - cy > dy) dy = yb - cy; dy += 0.5;
    let ins = R; if (dy < R) ins = R - sqrt(R * R - dy * dy);
    if (L.rl[k]) il = ins; if (L.rr[k]) ir = ins;
  }
  if (tw > wmax - ceil(il) - ceil(ir)) ok = false;
  return [ok, tw, ty, il, ir];
}
const picSide = (fx, rh) => { let ps = rh - 2 * GAPY - 2 * BORDER - 2 * PICPAD; if (ps > fx.PICW) ps = fx.PICW; return ps; };
const textRef = txt => txt[0] === '#' ? T('REF_PICTO', txt.slice(1)) : T('REF_TEXT', txt);
function box(L, k, x, y, w, h, dl, dr, dt, db){
  let x0 = dl ? x + GAPX : x - 1, x1 = dr ? x + w - GAPX - 1 : x + w, y0 = dt ? y + GAPY : y - 1, y1 = db ? y + h - GAPY - 1 : y + h;
  if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0; if (x1 > L.W - 1) x1 = L.W - 1; if (y1 > L.y0 + L.rows * L.rh - 1) y1 = L.y0 + L.rows * L.rh - 1;
  L.bx[k] = x0; L.by[k] = y0; L.bw[k] = x1 - x0 + 1; L.bh[k] = y1 - y0 + 1;
}
function buildPage(cfg, fx, pg, W, H, rh, cols, rows, useInd, onlyTier, yoff){
  yoff = yoff || 0;
  const nb = cfg.nbtn, btn = pg.btn, sq = useInd ? rh : 0;
  const cw = floor((W - sq) / cols), ps = picSide(fx, rh);
  const L = {W, H, rh, sq, rows, cols, nb, ind:useInd, ps, y0:yoff, bx:{}, by:{}, bw:{}, bh:{}, row:{}, col:{}, rad:{}, rl:{}, rr:{}, ls:{}, rs:{}, dgrp:{}, derr:{}, dmem:{}, geo:{}};
  if (cw < MINCW) return [null, T('CELLS_NARROW', cw)];
  const lw = W - sq - (cols - 1) * cw;
  const first = new Map();
  for (let i = 1; i <= nb; i++){ const g = btn[i] && btn[i].grp; if (g && !first.has(g)) first.set(g, i); }
  for (let i = 1; i <= nb; i++){
    const row = floor((i - 1) / cols) + 1, col = (i - 1) % cols;
    L.row[i] = row; L.col[i] = col;
    const x = sq + col * cw, y = yoff + (row - 1) * rh, cwi = col < cols - 1 ? cw : lw;
    const b = btn[i], g = b && b.grp;
    if (g){
      const p = btn[i - 1], n = i < nb ? btn[i + 1] : null;
      const st = !(p && p.grp === g), en = !(n && n.grp === g);
      box(L, i, x, y, cwi, rh, st, en, false, false);
      L.rl[i] = st; L.rr[i] = en; L.ls[i] = st ? 0 : 1; L.rs[i] = en ? 0 : (col === cols - 1 ? 1 : 2);
      if (useInd && first.get(g) === i){
        if (L.dgrp[row]) L.derr[row] = true;
        L.dgrp[row] = g;
        const mem = []; for (let k = 1; k <= nb; k++) if (btn[k] && btn[k].grp === g) mem.push(k);
        L.dmem[row] = mem;
      }
    } else { box(L, i, x, y, cwi, rh, true, true, true, true); L.rl[i] = true; L.rr[i] = true; L.ls[i] = 0; L.rs[i] = 0; }
    const r = floor(L.bh[i] / 2); L.rad[i] = r;
    if (r < FRAME + 2 || L.bw[i] < 2 * r + 2){ L.rl[i] = false; L.rr[i] = false; }
  }
  if (useInd) for (let row = 1; row <= rows; row++) box(L, 6 + row, 0, yoff + (row - 1) * rh, sq, rh, false, true, false, false);
  const empty = cfg.empty;
  let t = onlyTier || 1, fi = TIERS[t];
  for (let i = 1; i <= nb; i++){
    const b = btn[i]; let t1, t2;
    if (b) { t1 = b.label; t2 = b.labelOff; } else t1 = empty !== '' ? empty : null;
    const g = {}; L.geo[i] = g;
    for (const txt of [t1, t2]){
      if (!txt) continue;
      for (;;){
        const [ok, tw, ty, il, ir] = labelGeom(fx, L, i, txt, fi);
        if (ok){ g[txt] = [fi, tw, ty, il, ir]; break; }
        if (onlyTier) return [null];
        if (t >= 5) return [null, T('LABEL_NO_FIT', textRef(txt), i)];
        t++; fi = TIERS[t];
      }
    }
  }
  L.lab = fi; L.tier = t;
  return [L];
}
function cutText(fx, txt, fi, w){
  if (fx.sizeText(txt, fi)[0] <= w) return txt;
  const cps = [...txt]; let lo = 0, hi = cps.length;
  while (hi - lo > 1){ const mid = floor((lo + hi) / 2); const s = cps.slice(0, mid).join('').replace(/\s+$/, '') + '...'; if (fx.sizeText(s, fi)[0] <= w) lo = mid; else hi = mid; }
  return cps.slice(0, lo).join('').replace(/\s+$/, '') + '...';
}
function grid(cfg, pg, where){
  const nb = cfg.nbtn; if (nb < 1) return [null, T('NO_BUTTON', where)];
  let cols = pg.cols || 3; if (cols > nb) cols = nb;
  const rows = ceil(nb / cols);
  if (rows > 2) return [null, {ln:pg.colsLn, msg:where + T('COMMA_LINE', pg.colsLn) + T('COLS_ROWS', pg.cols, rows, ceil(nb / 2), nb)}];
  return [cols, rows];
}
function rowHeight(S, W, H){ let rh = S.n > 0 ? floor((H - SEP - S.h) / 2) : floor(H / 2); const cap = capH(W); if (rh > cap) rh = cap; return rh; }
function footerLayout(cfg, fx, S, W, H){
  const pg = cfg.ftr, where = '[FOOTER_MENU]';
  const [cols, rows] = grid(cfg, pg, where); if (!cols) return [null, rows];
  const rh = rowHeight(S, W, H);
  if (rh < MINRH) return [null, E(pg.ln, T('ROWS_NO_FIT', where))];
  const [L, e] = buildPage(cfg, fx, pg, W, H, rh, cols, rows, false, null, H - rows * rh);
  if (!L) return [null, E(pg.ln, T('PAGE_NO_FIT', where, e, cols))];
  L.ftr = true; return [L];
}
function pageLayout(cfg, fx, S, page, W, H){
  const pg = cfg.pages[page - 1], where = pageRef(pg);
  const [cols, rows] = grid(cfg, pg, where); if (!cols) return [null, rows];
  const nb = cfg.nbtn;
  let ind = pg.ind || 'MAIN'; if (ind === 'MAIN') ind = cfg.indMain;
  let useInd = false;
  if (ind === 'ON' && rows > 1) for (let i = 1; i <= nb; i++) if (pg.btn[i] && pg.btn[i].grp){ useInd = true; break; }
  const rh = rowHeight(S, W, H);
  if (rh < MINRH) return [null, E(pg.ln, T('ROWS_NO_FIT', where))];
  let [L, e] = buildPage(cfg, fx, pg, W, H, rh, cols, rows, useInd);
  if (!L) return [null, E(pg.ln, T('PAGE_NO_FIT', where, e, cols))];
  L.page = page;
  if (pg.title){
    const th = fx.sizeText('A', TITLEFONT)[1], need = th + 2 * TMARGIN, bottom = H - S.h;
    let LT = L;
    if (bottom - rows * rh < need){
      let rh2 = floor((bottom - need) / rows); if (rh2 > rh) rh2 = rh;
      LT = null;
      if (rh2 >= MINRH){ const [L2] = buildPage(cfg, fx, pg, W, H, rh2, cols, rows, useInd); if (L2 && L2.tier <= L.tier){ L2.page = page; LT = L2; } }
    }
    if (LT){
      const txt = cutText(fx, pg.name, TITLEFONT, W - 2 * TSIDE), tw = fx.sizeText(txt, TITLEFONT)[0], top = LT.rows * LT.rh;
      LT.title = txt; LT.tfi = TITLEFONT; LT.tx = floor((W - tw) / 2); LT.ty = top + floor((bottom - top - th) / 2);
      L = LT;
    }
  }
  return [L];
}

/* ---------- whole load (begin + step + layout), as the engine does at start-up ---------- */
function load(text, radio, scr){
  const fx = fontsFor(scr);
  const bytes = blen(text);
  const lm = /(?:^|\n)[ \t]*LANGUAGE[ \t]*=[ \t]*([A-Za-z]+)/.exec(text);
  setLanguage(lm ? upper(lm[1]) : 'EN');
  if (bytes > MAXFILE * 512) return {err:E(0, T('FILE_TOO_BIG', floor(MAXFILE / 2)))};
  text = text.replace(/^﻿/, '');
  const cfg = {prev:null, next:null, counter:undefined, sounds:'/SOUNDS/' + LANGUAGES[LANG] + '/', mute:null, annPage:true, start:'MEMORY',
    ledOff:COLORS.RM_BLUE, hl:'FILL', digit:'FILL', shadow:true, empty:T('DEF_EMPTY'), annDelay:60, annDelayPage:30, popT:300, indMain:'ON',
    lockText:T('DEF_LOCK'), statusDef:T('DEF_STATUS'), lang:LANG, pages:[], buttons:[], groups:[], status:{}, nstatus:0, cells:6, scols:3, touch:false, trims:false};
  cfg.prev = undefined; cfg.next = undefined;
  const st = {cfg, ln:0, sec:null, cur:null};
  const lines = (text + '\n').match(/[^\n]*\n/g).map(l => l.slice(0, -1).replace(/\r$/, ''));
  if (lines.length && lines[lines.length - 1] === '' && text.endsWith('\n')) lines.pop();
  for (const line of lines){ st.ln++; const e = parseLine(st, line); if (e) return {err:E(st.ln, e), cfg:null}; }
  if (!cfg.pages.length) return {err:E(0, T('NO_PAGE'))};
  for (const owner of [...cfg.pages, cfg.ftr]){ if (!owner) continue; const e = link(cfg, owner); if (e) return {err:e}; }
  let e = checkOutputs(cfg); if (e) return {err:e};
  if (cfg.touch && cfg.zones){
    const u = topbarUnits(+scr.split('x')[0]); let n = 0; for (const z of cfg.zones) n += z.w;
    if (n > u) return {err:E(0, T('TOPBAR_FULL', u, n))};
  }
  e = resolve(cfg, radio); if (e) return {err:e};
  for (const pg of [...cfg.pages, cfg.ftr]){ if (!pg) continue; const [c, ge] = grid(cfg, pg, pageRef(pg)); if (!c) return {err:typeof ge === 'string' ? E(0, ge) : ge}; }
  const [W0, H0] = screen(scr);
  const lay = (e, extra) => ({err:Object.assign(e, {layout:true}, extra || {})});
  /* like the engine: the 1 x 1 view, then (TOUCH and TRIMS) the smaller content zone of the touch view */
  const [LW, LH] = scr.split('x').map(Number);
  const G = cfg.touch ? appGeom(cfg, LW, LH) : null;
  const passes = [[W0, H0]];
  if (G && cfg.trims) passes.push([G.cw, G.ch]);
  let out = null;
  for (const [W, H] of passes){
    const [S, se] = statusLayout(cfg, fx, W, H); if (!S) return lay(se, {status:true});
    const layouts = []; let top = 0, topPage = 1;
    for (let k = 1; k <= cfg.pages.length; k++){
      const [L, le] = pageLayout(cfg, fx, S, k, W, H); if (!L) return lay(le, {page:k});
      layouts[k] = L; if (L.rows * L.rh > top){ top = L.rows * L.rh; topPage = k; }
    }
    let FL = null;
    if (cfg.ftr){
      const [L, le] = footerLayout(cfg, fx, S, W, H); if (!L) return lay(le, {footer:true});
      if (L.y0 < top + SEP) return lay(E(0, T('FTR_OVERLAP', L.rows, pageRef(cfg.pages[topPage - 1]))), {footer:true, overlap:true});
      FL = L;
    }
    out = {cfg, S, layouts, FL, fx, W, H, G};
  }
  return out;
}

/* ================= drawing (widget SwPage/main.lua) ================= */
const q = (c) => { const r = c[0] & 0xF8, g = c[1] & 0xFC, b = c[2] & 0xF8; return 'rgb(' + (r | r >> 5) + ',' + (g | g >> 6) + ',' + (b | b >> 5) + ')'; };
const BLACK = 'rgb(0,0,0)', WHITE = 'rgb(255,255,255)', RED = 'rgb(255,0,0)', LIGHTGREY = q([0xC0, 0xC0, 0xC0]);
const DARKEN = 0.7, DASH = 4, DOTGAP = 3, PADY = 3;
const POW = [0, 1, 2, 4, 8, 16, 32];
/* glyphs drawn once and kept for the whole session (key: fonts, size, character, colour): every drawing of the
   screen used to rebuild them, which made the preview slow on phones */
const glyphCache = new Map();
function Lcd(ctx, fx){
  const glyph = (fi, cp, col) => {
    const key = fx.dir + fi + '|' + cp + '|' + col; let g = glyphCache.get(key);
    if (g !== undefined) return g;
    const d = fx.F[fi].g[cp]; if (!d || !d[1] || !d[2]){ glyphCache.set(key, null); return null; }
    const [adv, bw, bh, ox, oy, b64] = d;
    const bits = atob(b64), cv = document.createElement('canvas'); cv.width = bw; cv.height = bh;
    const c2 = cv.getContext('2d'), im = c2.createImageData(bw, bh);
    const m = /rgb\((\d+),(\d+),(\d+)\)/.exec(col);
    for (let i = 0; i < bw * bh; i++){ const by = bits.charCodeAt(i >> 1), a = (i & 1) ? by & 15 : by >> 4; im.data[i * 4] = +m[1]; im.data[i * 4 + 1] = +m[2]; im.data[i * 4 + 2] = +m[3]; im.data[i * 4 + 3] = a * 17; }
    c2.putImageData(im, 0, 0); g = {cv, ox, oy, bw, bh}; glyphCache.set(key, g); return g;
  };
  const L = {
    fillRect(x, y, w, h, col){ if (w <= 0 || h <= 0) return; ctx.fillStyle = col; ctx.fillRect(x, y, w, h); },
    drawRect(x, y, w, h, col, t){ t = t || 1; L.fillRect(x, y, t, h, col); L.fillRect(x + w - t, y, t, h, col); L.fillRect(x, y, w, t, col); L.fillRect(x, y + h - t, w, t, col); },
    annulus(cx, cy, r1, r2, a0, a1, col){
      if (a1 === a0) a1 += 1;
      let s = a0 - 90; if (s < 0) s += 360; let e = a1 - 90; if (e < 0) e += 360;
      const w = r2 - r1; if (w <= 0 || s === e) return;
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(cx, cy, r2 - w / 2, s * Math.PI / 180, e * Math.PI / 180, false); ctx.stroke();
    },
    fillTri(x0, y0, x1, y1, x2, y2, col){
      const td = (a, b) => Math.trunc(a / b);
      let t;
      if (y0 > y1){ t = y0; y0 = y1; y1 = t; t = x0; x0 = x1; x1 = t; }
      if (y1 > y2){ t = y2; y2 = y1; y1 = t; t = x2; x2 = x1; x1 = t; }
      if (y0 > y1){ t = y0; y0 = y1; y1 = t; t = x0; x0 = x1; x1 = t; }
      if (y0 === y2){ let a = x0, b = x0; if (x1 < a) a = x1; else if (x1 > b) b = x1; if (x2 < a) a = x2; else if (x2 > b) b = x2; L.fillRect(a, y0, b - a + 1, 1, col); return; }
      const dx01 = x1 - x0, dy01 = y1 - y0, dx02 = x2 - x0, dy02 = y2 - y0, dx12 = x2 - x1, dy12 = y2 - y1;
      let sa = 0, sb = 0, y; const last = y1 === y2 ? y1 : y1 - 1;
      for (y = y0; y <= last; y++){ let a = x0 + td(sa, dy01), b = x0 + td(sb, dy02); sa += dx01; sb += dx02; if (a > b){ t = a; a = b; b = t; } L.fillRect(a, y, b - a + 1, 1, col); }
      sa = dx12 * (y - y1); sb = dx02 * (y - y0);
      for (; y <= y2; y++){ let a = x1 + td(sa, dy12), b = x0 + td(sb, dy02); sa += dx12; sb += dx02; if (a > b){ t = a; a = b; b = t; } L.fillRect(a, y, b - a + 1, 1, col); }
    },
    fillCircle(x, y, r, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 0.5, y + 0.5, r + 0.5, 0, Math.PI * 2); ctx.fill(); },
    drawText(x, y, txt, fi, col){
      const f = fx.F[fi]; const cps = [...String(txt)]; let pos = x;
      for (let i = 0; i < cps.length; i++){
        const cp = cps[i].codePointAt(0), d = f.g[cp]; if (!d) continue;
        const g = glyph(fi, cp, col);
        if (g) ctx.drawImage(g.cv, pos + g.ox, y + (f.lh - f.bl) - g.bh - g.oy);
        let a = d[0]; if (i + 1 < cps.length){ const kv = f.k[cps[i] + cps[i + 1]]; if (kv) a += kv; }
        pos += (a + 8) >> 4;
      }
    },
    textLines(x, y, w, h, txt, fi, col){
      const lh = fx.F[fi].lh; let yy = y;
      for (const para of String(txt).split('\n')){
        let line = '';
        for (const word of para.split(' ')){
          const cand = line ? line + ' ' + word : word;
          if (fx.sizeText(cand, fi)[0] > w && line){ L.drawText(x, yy, line, fi, col); yy += lh; line = word; } else line = cand;
          if (yy > y + h) return;
        }
        L.drawText(x, yy, line, fi, col); yy += lh; if (yy > y + h) return;
      }
    }
  };
  return L;
}
/* pictograms */
function tfPoint(kind, x, y){ if (kind === 'MX') return [100 - x, y]; if (kind === 'RU') return [y, 100 - x]; if (kind === 'RD') return [100 - y, x]; return [x, y]; }
const PICS = {};
function buildPic(key, s){
  const mm = /^#(.+)_(ON|OFF)$/.exec(key), name = mm[1], v = mm[2];
  let def = D.pic[name], kind;
  const ref = /^>(\S+) (\S+)$/.exec(def); if (ref){ def = D.pic[ref[1]]; kind = ref[2]; }
  const parts = (def + '||').split('|'); const fillS = parts[0], lineS = parts[1], kS = parts[2];
  const sc = (s - 1) / 100; let Tk = floor(s / 12 + 0.5); if (Tk < 2) Tk = 2;
  const P = a => floor(a * sc + 0.5);
  const quad = (ops, x1, y1, x2, y2, e) => {
    const dx = x2 - x1, dy = y2 - y1, len = sqrt(dx * dx + dy * dy); if (len < 0.5) return;
    const hh = e / 2;
    if (dx === 0 || dy === 0){
      let xa = x1, xb = x2, ya = y1, yb = y2; if (xb < xa) [xa, xb] = [xb, xa]; if (yb < ya) [ya, yb] = [yb, ya];
      if (dy === 0){ ya = ya - hh; yb = ya + 2 * hh; } else { xa = xa - hh; xb = xa + 2 * hh; }
      const x0 = floor(xa + 0.5), y0 = floor(ya + 0.5); let w = floor(xb + 0.5) - x0, h2 = floor(yb + 0.5) - y0; if (w < 1) w = 1; if (h2 < 1) h2 = 1;
      ops.push([2, x0, y0, w, h2]); return;
    }
    const nx = -dy / len * hh, ny = dx / len * hh;
    const ax = floor(x1 + nx + 0.5), ay = floor(y1 + ny + 0.5), bx = floor(x2 + nx + 0.5), by = floor(y2 + ny + 0.5);
    const cx = floor(x2 - nx + 0.5), cy = floor(y2 - ny + 0.5), qx = floor(x1 - nx + 0.5), qy = floor(y1 - ny + 0.5);
    ops.push([1, ax, ay, bx, by, cx, cy]); ops.push([1, ax, ay, cx, cy, qx, qy]);
  };
  const parse = (src, ops) => {
    for (const el of src.split(';').filter(x => x.length)){
      const c = (/^\s*([A-Za-z])/.exec(el) || [])[1]; const n = (el.slice(1).match(/-?\d+/g) || []).map(Number), m = n.length;
      if (c === 'A'){
        const [cx, cy] = tfPoint(kind, n[0], n[1]); let a0 = n[4], a1 = n[5]; if (kind === 'MX'){ a0 = 360 - n[5]; a1 = 360 - n[4]; }
        let r1 = P(n[2]), r2 = P(n[3]); if (r2 <= r1) r2 = r1 + 1; ops.push([4, P(cx), P(cy), r1, r2, a0, a1]);
      } else if (c === 'R'){
        let [xa, ya] = tfPoint(kind, n[0], n[1]), [xb, yb] = tfPoint(kind, n[0] + n[2], n[1] + n[3]);
        if (xb < xa) [xa, xb] = [xb, xa]; if (yb < ya) [ya, yb] = [yb, ya];
        const x0 = P(xa), y0 = P(ya); let w = P(xb) - x0, h2 = P(yb) - y0; if (w < 1) w = 1; if (h2 < 1) h2 = 1; ops.push([2, x0, y0, w, h2]);
      } else if (c === 'C' || c === 'O'){
        const [cx, cy] = tfPoint(kind, n[0], n[1]); const r = P(n[2]);
        if (c === 'C') ops.push([3, P(cx), P(cy), r]); else { let r1 = r - Tk; if (r1 < 0) r1 = 0; ops.push([4, P(cx), P(cy), r1, r, 0, 180]); ops.push([4, P(cx), P(cy), r1, r, 180, 360]); }
      } else if (c === 'W'){
        const [x1, y1] = tfPoint(kind, n[0], n[1]), [x2, y2] = tfPoint(kind, n[2], n[3]);
        quad(ops, x1 * sc, y1 * sc, x2 * sc, y2 * sc, n[4] * sc);
      } else {
        const px = [], py = []; const first = c === 'F' ? 2 : 0;
        if (c === 'F'){ const [cx, cy] = tfPoint(kind, n[0], n[1]); px[0] = P(cx); py[0] = P(cy); }
        let np = 0;
        for (let i = first; i < m - 1; i += 2){ const [x, y] = tfPoint(kind, n[i], n[i + 1]); np++; px[np] = x * sc; py[np] = y * sc; }
        if (c === 'T') ops.push([1, P(px[1] / sc), P(py[1] / sc), P(px[2] / sc), P(py[2] / sc), P(px[3] / sc), P(py[3] / sc)]);
        else if (c === 'F'){ for (let i = 1; i <= np; i++){ const j = (i % np) + 1; ops.push([1, px[0], py[0], floor(px[i] + 0.5), floor(py[i] + 0.5), floor(px[j] + 0.5), floor(py[j] + 0.5)]); } }
        else { const hh = floor(Tk / 2); for (let i = 1; i <= np; i++){ const j = (i % np) + 1; quad(ops, px[i], py[i], px[j], py[j], Tk); ops.push([2, floor(px[i] + 0.5) - hh, floor(py[i] + 0.5) - hh, Tk, Tk]); } }
      }
    }
  };
  const ops = [], kops = [];
  parse(v === 'OFF' ? lineS : fillS, ops); if (v !== 'OFF') parse(kS, kops);
  return [ops, kops];
}
const TMARK = [null, '#CHECK_ON', '#CROSS_ON'], TCOL = [null, q([40, 230, 70]), q([255, 60, 60])];
function drawOps(lcd, ops, x, y, col){
  for (const o of ops){
    if (o[0] === 1) lcd.fillTri(x + o[1], y + o[2], x + o[3], y + o[4], x + o[5], y + o[6], col);
    else if (o[0] === 2) lcd.fillRect(x + o[1], y + o[2], o[3], o[4], col);
    else if (o[0] === 3) lcd.fillCircle(x + o[1], y + o[2], o[3], col);
    else lcd.annulus(x + o[1], y + o[2], o[3], o[4], o[5], o[6], col);
  }
}
function picture(lcd, key, s, x, y, col, shadow){
  const k2 = key + '|' + s; const d = PICS[k2] || (PICS[k2] = buildPic(key, s));
  if (shadow) drawOps(lcd, d[0], x + 1, y + 1, BLACK);
  drawOps(lcd, d[0], x, y, col);
  if (d[1].length) drawOps(lcd, d[1], x, y, col === BLACK ? WHITE : BLACK);
}
function render(ctx, R, o){
  /* o: {page, mask, ftrMask, ftrOn, lock, t (1/100 s), chan(n) -> percent} */
  const {cfg, S, fx} = R; const W = R.W, H = R.H;
  const lcd = Lcd(ctx, fx);
  const put = (txt, fi, tx, ty, col, shadow) => {
    if (shadow){ lcd.drawText(tx + 1, ty + 1, txt, fi, BLACK); if (THIN[fi]) lcd.drawText(tx + 2, ty + 1, txt, fi, BLACK); }
    lcd.drawText(tx, ty, txt, fi, col); if (THIN[fi]) lcd.drawText(tx + 1, ty, txt, fi, col);
  };
  const dashes = (x, ya, yb, col) => { const step = DASH + DOTGAP, last = yb - DASH + 1; for (let yy = ya; yy <= last; yy += step) lcd.fillRect(x, yy, BORDER, DASH, col); if (last >= ya) ya = ya + (floor((last - ya) / step) + 1) * step; if (ya <= yb) lcd.fillRect(x, ya, BORDER, yb - ya + 1, col); };
  const hdashes = (xa, xb, y, col) => { const step = DASH + DOTGAP, last = xb - DASH + 1; for (let xx = xa; xx <= last; xx += step) lcd.fillRect(xx, y, DASH, BORDER, col); if (last >= xa) xa = xa + (floor((last - xa) / step) + 1) * step; if (xa <= xb) lcd.fillRect(xa, y, xb - xa + 1, BORDER, col); };
  const ARCS = {};
  const arcDashes = r => { let a = ARCS[r]; if (!a){ a = []; const rm = r - BORDER / 2; let n = floor(Math.PI / 2 * rm / (DASH + DOTGAP) + 0.5); if (n < 1) n = 1; const seg = 90 / n, da = seg * DASH / (DASH + DOTGAP); for (let j = 0; j < n; j++){ const a0 = floor(j * seg + (seg - da) / 2 + 0.5); let a1 = floor(j * seg + (seg + da) / 2 + 0.5); if (a1 <= a0) a1 = a0 + 1; a.push(a0, a1); } ARCS[r] = a; } return a; };
  const dashedOutline = (x, y, w, h, r, rl, rr, col) => {
    const x1 = x + w - 1, y1 = y + h - 1; let xa = x, xb = x1; const cy = y + r, cyb = y1 - r + 1;
    if (rl || rr){ const a = arcDashes(r), ends = (rl ? 1 : 0) + (rr ? 2 : 0);
      for (let e = 1; e <= 2; e++) if (ends === e || ends === 3){ const cx = e === 1 ? x + r : x1 - r + 1; let qa = 270, qb = 180; if (e === 2){ qa = 0; qb = 90; }
        for (let j = 0; j < a.length; j += 2){ lcd.annulus(cx, cy, r - BORDER, r, qa + a[j], qa + a[j + 1], col); lcd.annulus(cx, cyb, r - BORDER, r, qb + a[j], qb + a[j + 1], col); } } }
    if (rl) xa = x + r; else dashes(x, y, y1, col);
    if (rr) xb = x1 - r; else dashes(x1 - BORDER + 1, y, y1, col);
    if (xb >= xa){ hdashes(xa, xb, y, col); hdashes(xa, xb, y1 - BORDER + 1, col); }
  };
  const cap = (x, y, x1, y1, r, th, left, col) => {
    let ro = r, ri = r - th; if (th === 0){ ro = r - 1; ri = 0; }
    const cy = y + r, cyb = y1 - r + 1; let cx = x1 - r + 1, a = 0; if (left){ cx = x + r; a = 180; }
    if (cy === cyb) lcd.annulus(cx, cy, ri, ro, a, a + 180, col);
    else { const n = ro - ri;
      if (left){ lcd.annulus(cx, cy, ri, ro, 270, 360, col); lcd.annulus(cx, cyb, ri, ro, 180, 270, col); lcd.fillRect(cx - ro, cy, n, 1, col); }
      else { lcd.annulus(cx, cy, ri, ro, 0, 90, col); lcd.annulus(cx, cyb, ri, ro, 90, 180, col); lcd.fillRect(cx + ri, cy, n, 1, col); } }
  };
  const shape = (x, y, w, h, r, rl, rr, col) => { const x1 = x + w - 1, y1 = y + h - 1; let xa = x, xb = x1; if (rl){ cap(x, y, x1, y1, r, 0, true, col); xa = x + r; } if (rr){ cap(x, y, x1, y1, r, 0, false, col); xb = x1 - r; } lcd.fillRect(xa, y, xb - xa + 1, h, col); };
  const outline = (x, y, w, h, r, rl, rr, ls, rs, th, col) => {
    const x1 = x + w - 1, y1 = y + h - 1; let xa = x, xb = x1;
    if (rl){ cap(x, y, x1, y1, r, th, true, col); xa = x + r; } else if (ls === 0) lcd.fillRect(x, y, th, h, col); else if (ls === 1) dashes(x, y + th, y1 - th, col);
    if (rr){ cap(x, y, x1, y1, r, th, false, col); xb = x1 - r; } else if (rs === 0) lcd.fillRect(x1 - th + 1, y, th, h, col); else if (rs === 1) dashes(x1 - BORDER + 1, y + th, y1 - th, col);
    lcd.fillRect(xa, y, xb - xa + 1, th, col); lcd.fillRect(xa, y1 - th + 1, xb - xa + 1, th, col);
  };
  const label = (L, k, txt) => {
    const fi = L.lab; const g = L.geo[k] && L.geo[k][txt];
    let tw, ty, il, ir;
    if (g && g[0] === fi) [, tw, ty, il, ir] = g; else [, tw, ty, il, ir] = labelGeom(fx, L, k, txt, fi);
    il = il || 0; ir = ir || 0;
    const cl = L.bx[k] + BORDER + il, cr = L.bx[k] + L.bw[k] - 1 - BORDER - ir;
    if (txt[0] === '#') return [fi, floor((cl + cr + 1 - tw) / 2 + 0.5), ty];
    let lb = 0, rb = 0;
    const bt = fx.bear[fi];
    if (bt && txt.length){ const b = utf8(txt), c1 = b[0], c2 = b[b.length - 1]; if (c1 >= 32 && c1 <= 95) lb = bt.l.charCodeAt(c1 - 32) - 48; if (c2 >= 32 && c2 <= 95) rb = bt.r.charCodeAt(c2 - 32) - 48; }
    if (THIN[fi]) rb -= 1;
    return [fi, floor((cl + cr + 1 - (tw - lb - rb)) / 2 + 0.5) - lb, ty];
  };
  const colorize = (L, btn) => {
    L.fill = {}; L.edge = {}; L.dark = {}; L.fillOff = {}; L.edgeOff = {}; L.darkOff = {};
    for (let i = 1; i <= L.nb; i++){
      const b = btn[i]; if (!b) continue;
      let c = b.onC, rd = floor(c[0] * DARKEN), gr = floor(c[1] * DARKEN), bl = floor(c[2] * DARKEN);
      L.fill[i] = q([rd, gr, bl]); L.edge[i] = q(c); L.dark[i] = (0.299 * rd + 0.587 * gr + 0.114 * bl) > 150;
      if (b.offShow){ c = b.offC; rd = floor(c[0] * DARKEN); gr = floor(c[1] * DARKEN); bl = floor(c[2] * DARKEN); L.fillOff[i] = q([rd, gr, bl]); L.edgeOff[i] = q(c); L.darkOff[i] = (0.299 * rd + 0.587 * gr + 0.114 * bl) > 150; }
    }
    return L;
  };
  const statusDraw = (t, alarm) => {
    const rs = S.rs, fi = S.fi, shadow = cfg.shadow;
    for (let i = 1; i <= S.n; i++){
      const x0 = S.x0[i], y0 = S.y0[i], bw = S.bw[i], bh = S.bh[i], cell = cfg.status[i];
      let best = null;
      if (cell){ const pct = o.chan ? o.chan(i, cell) : 0; let dmin; for (const v of cell.vals){ let d = v.v - pct; if (d < 0) d = -d; if (dmin === undefined || d < dmin){ dmin = d; best = v; } } }
      const txt = cell ? (best ? best.txt : cfg.statusDef) : null;
      let mode = best ? best.mode : 'NONE';
      if (best && best.bOn && (t % (best.bOn + best.bOff)) >= best.bOn) mode = 'NONE';
      if (alarm && !(mode !== 'NONE' && best.bOn)) continue;
      if (alarm) lcd.fillRect(x0, y0, bw, bh, BLACK);
      let dark = false;
      if (mode !== 'NONE'){ const c = best.col, r = floor(c[0] * DARKEN), g = floor(c[1] * DARKEN), b = floor(c[2] * DARKEN); best.fillq = q([r, g, b]); best.edgeq = q(c); best.dark = (0.299 * r + 0.587 * g + 0.114 * b) > 150; }
      if (mode === 'FILL'){ lcd.fillRect(x0, y0, bw, bh, best.fillq); dark = best.dark; }
      lcd.drawRect(x0, y0, bw, bh, BLACK, BORDER);
      if (mode === 'FRAME') lcd.drawRect(x0, y0, bw, bh, best.edgeq, FRAME);
      if (txt){ const [tw, th] = fx.sizeText(txt, fi); const px = S.x[i] + floor((S.w[i] - tw) / 2), py = S.y[i] + floor(rs / 2 - th * 0.47 + 0.5);
        if (dark) put(txt, fi, px, py, BLACK, false); else put(txt, fi, px, py, WHITE, shadow); }
    }
    /* marks of the telemetry, over the cells: small green tick or red cross on a black disc, in the corner */
    const tm = o.tele || 0; if (!tm || alarm) return;
    for (let i = 1; i <= S.n; i++){
      const cell = cfg.status[i], m = cell && cell.tw ? floor(tm / Math.pow(4, cell.tw - 1)) % 4 : 0; if (m !== 1 && m !== 2) continue;
      const bw = S.bw[i]; let r = floor(Math.min(rs, bw / 3) * 0.14); if (r < 5) r = 5;
      const cx = S.x0[i] + bw - r - 2, cy = S.y0[i] + r + 2;
      lcd.fillCircle(cx, cy, r + 1, WHITE); lcd.fillCircle(cx, cy, r, BLACK);
      picture(lcd, TMARK[m], 2 * r - 2, cx - r + 1, cy - r + 1, TCOL[m], false);
    }
  };
  const digitCell = (L, row, mask) => {
    if (!L.dgrp[row]) return;
    const k = 6 + row, x = L.bx[k], y = L.by[k], bw = L.bw[k], bh = L.bh[k];
    let act = 0, code = 0; const mem = L.dmem[row];
    if (L.derr[row]) code = 64; else for (const i of mem) if (floor(mask / POW[i]) % 2 === 1){ code += POW[i]; act = act === 0 ? i : -1; }
    const fondo = cfg.digit === 'FILL' && act > 0;
    if (fondo) lcd.fillRect(x, y, bw, bh, L.fill[act]);
    lcd.drawRect(x, y, bw, bh, BLACK, BORDER);
    if (act > 0 && !fondo) lcd.drawRect(x, y, bw, bh, L.edge[act], FRAME);
    if (code === 0) return;
    let txt = 'E'; if (code !== 64){ txt = ''; for (const j of mem) if (floor(code / POW[j]) % 2 === 1) txt += String(j); }
    const [fi, px, py] = place(fx, txt, x, y, bw, bh, bw - 2 * BORDER - 2, bh - 2 * PADY - BORDER, 1);
    if (code === 64) put(txt, fi, px, py, RED, cfg.shadow);
    else if (fondo && L.dark[act]) put(txt, fi, px, py, BLACK, false);
    else put(txt, fi, px, py, WHITE, cfg.shadow);
  };
  const cells = (L, btn, mask, fault, t) => {
    const hl = cfg.hl, shadow = cfg.shadow, nb = L.nb;
    const FL = {}, ED = {}, DK = {}, HI = {}, ON = {}, INK = {};
    const fondo = hl === 'FILL', cadre = hl === 'FRAME';
    for (let i = 1; i <= nb; i++){
      const b = btn[i]; let c = null, hi = false; const on = floor(mask / POW[i]) % 2 === 1;
      ON[i] = on; DK[i] = false; INK[i] = WHITE;
      if (b){
        const off = b.bOn && (on !== !!b.bLow) && (t % (b.bOn + b.bOff)) >= b.bOn;
        if (on && !off){ hi = true; INK[i] = L.edge[i]; if (fondo){ c = L.fill[i]; DK[i] = L.dark[i]; } else if (cadre) c = L.edge[i]; }
        else if (L.edgeOff[i] && !(off && !on)){ INK[i] = L.edgeOff[i]; if (!b.mom){ if (fondo){ c = L.fillOff[i]; DK[i] = L.darkOff[i]; } else if (cadre) c = L.edgeOff[i]; } }
      }
      FL[i] = fondo ? c : null; ED[i] = cadre ? c : null; HI[i] = hi;
    }
    if (fondo) for (let pass = 1; pass <= 2; pass++) for (let i = 1; i <= nb; i++) if (FL[i] && HI[i] === (pass === 2)) shape(L.bx[i], L.by[i], L.bw[i], L.bh[i], L.rad[i], L.rl[i], L.rr[i], FL[i]);
    for (let i = 1; i <= nb; i++){
      const b = btn[i], x = L.bx[i], y = L.by[i], w0 = L.bw[i], h0 = L.bh[i];
      let ls = L.ls[i], rs = L.rs[i];
      if (ls === 1 && (FL[i] || (L.col[i] > 0 && FL[i - 1]))) ls = 2;
      if (rs === 1 && FL[i]) rs = 2;
      if (b && b.mom && !ON[i]) dashedOutline(x, y, w0, h0, L.rad[i], L.rl[i], L.rr[i], BLACK);
      else outline(x, y, w0, h0, L.rad[i], L.rl[i], L.rr[i], ls, rs, BORDER, BLACK);
      if (!b){ if (cfg.empty !== '' && !L.ftr){ const p = label(L, i, cfg.empty); put(cfg.empty, p[0], p[1], p[2], LIGHTGREY, shadow); } else if (cfg.empty !== '' && L.ftr){ const p = label(L, i, cfg.empty); put(cfg.empty, p[0], p[1], p[2], LIGHTGREY, shadow); } }
      else {
        let txt = b.label; if (b.labelOff && !ON[i]) txt = b.labelOff;
        const p = label(L, i, txt);
        if (txt[0] === '#'){ const ink = FL[i] ? (DK[i] ? BLACK : WHITE) : INK[i]; picture(lcd, txt, L.ps, p[1], p[2], ink, shadow && ink !== BLACK); }
        else if (DK[i]) put(txt, p[0], p[1], p[2], BLACK, false);
        else put(txt, p[0], p[1], p[2], WHITE, shadow);
        if (floor(fault / POW[i]) % 2 === 1){ const ix = L.rl[i] ? L.rad[i] : 6, iw = w0 - ix - (L.rr[i] ? L.rad[i] : 6); if (iw > 12 && h0 > 20){ lcd.drawRect(x + ix, y + 6, iw, h0 - 12, RED, 3); lcd.drawText(x + ix + 5, y + 8, '!', 5, RED); } }
      }
    }
    if (cadre) for (let pass = 1; pass <= 2; pass++) for (let i = 1; i <= nb; i++) if (ED[i] && HI[i] === (pass === 2)) outline(L.bx[i], L.by[i], L.bw[i], L.bh[i], L.rad[i], L.rl[i], L.rr[i], 0, 0, FRAME, ED[i]);
  };
  const t = o.t || 0;
  const L = colorize(Object.assign({}, R.layouts[o.page]), cfg.pages[o.page - 1].btn);
  const F = o.ftrOn && R.FL ? colorize(Object.assign({}, R.FL), cfg.ftr.btn) : null;
  if (!F && S.n > 0) statusDraw(t);
  if (L.title && !o.lock){ const th = fx.sizeText(L.title, L.tfi)[1]; if (!F || L.ty + th <= F.y0) put(L.title, L.tfi, L.tx, L.ty, WHITE, cfg.shadow); }
  cells(L, cfg.pages[o.page - 1].btn, o.mask || 0, 0, t);
  if (L.ind) for (let row = 1; row <= L.rows; row++) digitCell(L, row, o.mask || 0);
  if (F){ cells(F, cfg.ftr.btn, o.ftrMask || 0, 0, t); if (S.n > 0) statusDraw(t, true); }
  if (o.lock){
    const txt = cfg.lockText; const k0 = /[\u0080-￿]/.test(txt) ? 2 : 1; let fi, tw, th;
    for (let k = k0; k <= 5; k++){ fi = TIERS[k]; [tw, th] = fx.sizeText(txt, fi); if (tw <= W - 8) break; }
    let x = floor((W - tw) / 2); if (x < 0) x = 0;
    const ytop = L.rows * L.rh, ybot = H - S.h; let y = floor((ytop + ybot) / 2 - th * 0.47 + 0.5);
    if (y + th > H) y = H - th; if (y < 0) y = 0;
    put(txt, fi, x, y, RED, true);
  }
  /* information window of a button (POPUP=, widget main.lua popup): on top of everything */
  if (o.popup){
    const bw = floor(W * 0.86); let fi = 7, lines = [];
    const wrap = (txt, f, maxw) => { const out = []; let cur = ''; for (const word of txt.split(/\s+/).filter(Boolean)){ const tr = cur === '' ? word : cur + ' ' + word; if (fx.sizeText(tr, f)[0] <= maxw){ cur = tr; continue; } if (cur !== '') out.push(cur); let w = word; while (fx.sizeText(w, f)[0] > maxw && w.length > 1){ let n = w.length - 1; while (n > 1 && fx.sizeText(w.slice(0, n), f)[0] > maxw) n--; out.push(w.slice(0, n)); w = w.slice(n); } cur = w; } if (cur !== '') out.push(cur); return out; };
    for (const f of [4, 5, 7]){ fi = f; lines = wrap(o.popup, f, bw - 20); if (lines.length <= 3) break; }
    const lh = fx.sizeText('Ag', fi)[1], ver = 'EdgeTX Switcher ' + (typeof SWPKG !== 'undefined' ? SWPKG.version : ''), [vw, vh] = fx.sizeText(ver, 7);
    let bh = lines.length * lh + vh + 22; if (bh > H - 4) bh = H - 4;
    const x = floor((W - bw) / 2), y = floor((H - bh) / 2);
    lcd.fillRect(x + 3, y + 3, bw, bh, BLACK); lcd.fillRect(x, y, bw, bh, POP_BG); lcd.drawRect(x, y, bw, bh, WHITE); lcd.drawRect(x + 1, y + 1, bw - 2, bh - 2, WHITE);
    lines.forEach((ln, k) => put(ln, fi, x + floor((bw - fx.sizeText(ln, fi)[0]) / 2), y + 8 + k * lh, WHITE, false));
    lcd.drawText(x + bw - vw - 8, y + bh - 17, ver, 7, POP_DIM);
  }
  /* hit regions (zone coordinates) */
  const hits = [];
  for (let i = 1; i <= L.nb; i++) hits.push({kind:'btn', n:i, x:L.bx[i], y:L.by[i], w:L.bw[i], h:L.bh[i]});
  if (L.ind) for (let row = 1; row <= L.rows; row++) if (L.dgrp[row]) hits.push({kind:'ind', row, mem:L.dmem[row], x:L.bx[6 + row], y:L.by[6 + row], w:L.bw[6 + row], h:L.bh[6 + row]});
  if (F) for (let i = 1; i <= F.nb; i++) hits.push({kind:'btn', footer:true, n:i, x:F.bx[i], y:F.by[i], w:F.bw[i], h:F.bh[i]});
  else for (let i = 1; i <= S.n; i++) hits.push({kind:'st', n:i, x:S.x0[i], y:S.y0[i], w:S.bw[i], h:S.bh[i]});
  if (L.title) hits.push({kind:'title', x:0, y:L.ty, w:W, h:fx.sizeText('A', TITLEFONT)[1]});
  return hits;
}
/* touch mode view (widget SwPage/main.lua topBar, trims): top bar, trims, then the content in the widgets zone.
   o: render options + {pages, full (touch active), zoneOn(i) -> bool, hdr (top bar colour), now (Date)} */
const TBF = [3, 4, 5, 6, 7];
const C_KEY = q([255, 196, 0]), C_DIM = q([150, 150, 150]);
const POP_BG = q([24, 28, 36]), POP_DIM = q([150, 160, 175]);
/* timerText() of the widget: the name of the timer (TMR1 if it has none) and its value; tm: {v, name}, absent: at zero */
function timerText(tm, n){
  const v = tm ? Math.abs(tm.v) : 0, two = (x) => String(x).padStart(2, '0'), hh = Math.floor(v / 3600);
  return [tm && tm.name || 'TMR' + n, (tm && tm.v < 0 ? '-' : '') + (hh ? hh + ':' : '') + two(Math.floor(v / 60) % 60) + ':' + two(v % 60)];
}
function renderApp(ctx, R, o){
  const {cfg, fx, G} = R; const lcd = Lcd(ctx, fx);
  const hdr = o.hdr || 'rgba(12,63,102,0.92)';
  const fit = (txt, l, h, from) => { let f, tw, th; for (let i = from || 0; i < TBF.length; i++){ f = TBF[i]; [tw, th] = fx.sizeText(txt, f); if (tw <= l && th * 0.7 <= h) return [f, tw, th]; } return [f, tw, th]; };
  const centered = (txt, x, y, l, h, col, from) => { const [f, tw, th] = fit(txt, l - 4, h, from); lcd.drawText(x + floor((l - tw) / 2), y + floor(h / 2 - th * 0.47 + 0.5), txt, f, col); };
  const labelled = (label, txt, x, y, l, h) => { lcd.drawText(x + 2, y, label, 7, C_DIM); const [f, tw, th] = fit(txt, l - 4, h - 12, 1); lcd.drawText(x + l - 2 - tw, y + h - th + 2, txt, f, WHITE); };
  ctx.fillStyle = hdr; ctx.fillRect(0, 0, o.screenW || (ctx.canvas && ctx.canvas.width) || 800, G.tb);
  const zs = cfg.zones || DEFZONES, hits = [];
  const now = o.now || new Date(), two = n => String(n).padStart(2, '0');
  zs.forEach((z, i) => {
    const [x, y, l, h] = G.z[i]; if (l <= 4) return;
    hits.push({kind:'zone', n:i, x, y, w:l, h});
    if (z.t === 'PAGE'){ centered(o.page + '/' + (o.pages || cfg.pages.length), x, y, l, h, WHITE); if (o.full){ const k = floor(h * 0.3); lcd.fillTri(x + l - 1 - k, y, x + l - 1, y, x + l - 1, y + k, C_KEY); } }
    else if (z.t === 'TIME'){ const [f] = fit('00:00', l - 4, h - 12, 1); const tt = two(now.getHours()) + ':' + two(now.getMinutes()); const tw = fx.sizeText(tt, f)[0]; lcd.drawText(x + floor((l - tw) / 2), y - 2, tt, f, WHITE);
      const dd = two(now.getDate()) + '/' + two(now.getMonth() + 1); const dw = fx.sizeText(dd, 7)[0]; lcd.drawText(x + floor((l - dw) / 2), y + h - 14, dd, 7, C_DIM); }
    else if (z.t === 'RADIO'){
      let bw = floor(l * 0.06); if (bw < 3) bw = 3;
      for (let k = 1; k <= 5; k++){ const bh = floor(h * 0.14 * k); lcd.fillRect(x + 3 + (k - 1) * (bw + 2), y + h - 6 - bh, bw, bh, k <= 4 ? WHITE : C_DIM); }
      const bx = x + 6 + 5 * (bw + 2), bl = x + l - 5 - bx, bh = floor(h * 0.4), by = y + h - 6 - bh;
      if (bl > 10){ lcd.drawRect(bx, by, bl, bh, WHITE); lcd.fillRect(bx + bl, by + floor(bh / 4), 2, bh - 2 * floor(bh / 4), WHITE); lcd.fillRect(bx + 2, by + 2, floor((bl - 4) * 0.8 + 0.5), bh - 4, q([0, 200, 60])); }
    }
    else if (z.t === 'VALUE'){ const v = (o.value && o.value(z.src)) || (z.src.toLowerCase() === 'tx-voltage' ? '7.9V' : /^ch\d+$/i.test(z.src) ? '0%' : '---'); labelled(z.label, v, x, y, l, h); }
    else if (z.t === 'TIMER'){ const [lab, txt] = timerText(o.timer && o.timer(z.n - 1), z.n); labelled(lab, txt, x, y, l, h); }
    else if (z.t === 'TEXT') centered(z.text, x, y, l, h, z.col ? q(z.col) : WHITE);
    else if (z.t === 'SWITCH'){ const on = o.zoneOn ? o.zoneOn(i) : true; const bg = on ? z.cOn : z.cOff; if (bg) lcd.fillRect(x, y, l, h, q(bg)); centered(on ? z.on : z.off, x, y, l, h, WHITE, 2); }
  });
  if (cfg.trims && G.tr){
    const {icon, bar, hw} = G, half = floor(icon / 2);
    G.tr.forEach(([x, y], k) => {
      const vert = k === 1 || k === 2, v0 = (o.trims && o.trims[k]) || 0, mx = v0 > 125 || v0 < -125 ? 500 : 125, v = Math.max(-mx, Math.min(mx, v0));
      let px, py;
      if (vert){ lcd.fillRect(x + floor((icon - bar) / 2), y + half, bar, hw - icon + 1, hdr); px = x; py = y + floor((hw - icon) * (mx - v) / (2 * mx) + 0.5); }
      else { lcd.fillRect(x + half, y + floor((icon - bar) / 2), hw - icon + 1, bar, hdr); px = x + floor((hw - icon) * (v + mx) / (2 * mx) + 0.5); py = y; }
      lcd.fillRect(px, py, icon, icon, v ? C_KEY : WHITE); lcd.drawRect(px, py, icon, icon, hdr);
      const qq = floor(icon / 3); lcd.fillRect(px + 3, py + qq, icon - 6, 1, hdr); lcd.fillRect(px + 3, py + icon - 1 - qq, icon - 6, 1, hdr);
    });
  }
  ctx.save(); ctx.translate(G.cx, G.cy); ctx.beginPath(); ctx.rect(0, 0, G.cw, G.ch); ctx.clip();
  const ch = render(ctx, R, o);
  ctx.restore();
  return ch.map(hh => Object.assign(hh, {x:hh.x + G.cx, y:hh.y + G.cy})).concat(hits);
}
/* error screen of the widget: black, small white text */
function message(ctx, scr, txt){
  const fx = fontsFor(scr), [W, H] = screen(scr), lcd = Lcd(ctx, fx);
  lcd.fillRect(0, 0, W, H, 'rgb(24,28,36)'); lcd.fillRect(0, 0, 5, H, 'rgb(255,191,0)');
  const m = /^([^\n]+)\n([^]*)$/.exec(txt), room = W - 22; let y = 6, bf = 7, lines = [], lh = 0;
  const wide = (s, f) => fx.sizeText(s, f)[0], high = (f) => fx.sizeText('Ag', f)[1];
  const wrap = (s, f) => s.split('\n').flatMap(p => { const out = []; let cur = ''; for (let w of p.split(' ').filter(Boolean)){ const q = cur ? cur + ' ' + w : w; if (wide(q, f) <= room){ cur = q; continue; } if (cur) out.push(cur);
    while (wide(w, f) > room && w.length > 1){ let n = w.length - 1; while (n > 1 && wide(w.slice(0, n), f) > room) n--; out.push(w.slice(0, n)); w = w.slice(n); } cur = w; } out.push(cur); return out; });
  const head = m ? m[1] : 'EdgeTX Switcher', hf = [4, 5].find(f => wide(head, f) <= room) || 7;
  for (const l of wrap(head, hf)){ lcd.drawText(14, y, l, hf, WHITE); y += high(hf); }
  y += 4; for (const f of [6, 7]){ bf = f; lines = wrap(m ? m[2] : txt, f); lh = high(f) + (f === 6 ? 1 : 0); if (y + lines.length * lh <= H) break; }
  for (const l of lines){ if (y + lh > H + 3) break; lcd.drawText(14, y, l, bf, 'rgb(225,230,238)'); y += lh; }
}
function T2(lang, key, ...a){ const old = LANG; setLanguage(lang); const s = T(key, ...a); LANG = old; return s; }
return {load, render, renderApp, timerText, appGeom, topbarUnits, ZEX, message, screen, fontsFor, TOPBAR, T:T2, setLanguage, LANGUAGES, Lcd, sizeText:(scr, txt, fi) => fontsFor(scr).sizeText(txt, fi)};
})();
if (typeof module !== 'undefined') module.exports = RADIO;
