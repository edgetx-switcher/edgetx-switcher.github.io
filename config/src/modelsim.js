/* ===== MODELSIM: the EdgeTX mixer of a model, computed as the radio does (EdgeTX 2.12) =====
   A line-by-line port of the firmware (radio/src/mixer.cpp evalMixes / evalFlightModeMixes / applyExpos /
   applyLimits, switches.cpp getLogicalSwitch / logicalSwitchesTimerTick / getSwitch, curves.cpp, gvars.cpp,
   functions.cpp for Override and Adjust GV), integer arithmetic as in C. Checked against the firmware itself,
   compiled from the EdgeTX sources (config/tools/oracle/): same scenarios, same outputs (test/modelsim.js).
   One step = 10 ms: mixer (switches read as they are now), and every 10th step the logical switch timers
   (Timer, Sticky, Edge, delays and durations: 100 ms units, as on the radio).
   Not simulated (value 0, switch off): telemetry, Lua scripts, trainer, 6-position pots. The trim buttons are: checkTrims() of edgetx.cpp and the key repeat of keys.cpp;
   so are the three timers (timers.cpp) and every beep these parts make (audio.cpp): trims, sticks at the centre, mix warnings, timers, Play Sound. ===== */
const MODELSIM = (() => {
'use strict';
const Y = (typeof ETXYAML !== 'undefined') ? ETXYAML : require('./etxyaml.js');
const RESX = 1024, MAX_FM = 9, NUM_CH = 32, NUM_LS = 64, NUM_GV = 15, DELAY_POS_MARGIN = 3, STICK_TOLERANCE = 64;
const CS_INIT = -32768, GVAR_MAX = 1024, OVERRIDE_UNDEF = -4096, MAX_ACT = 0xffff, TRIM_NONE = 31, TRIM_3POS = 18;
const STICKS = ['Rud', 'Ele', 'Thr', 'Ail'];
/* the trim buttons as switches (yaml_datastructs_funcs.cpp): 2 per trim, minus then plus */
const TRIM_KEYS = ['TrimRudLeft', 'TrimRudRight', 'TrimEleDown', 'TrimEleUp', 'TrimThrDown', 'TrimThrUp', 'TrimAilLeft', 'TrimAilRight', 'TrimT5Down', 'TrimT5Up', 'TrimT6Down', 'TrimT6Up', 'TrimT7Down', 'TrimT7Up', 'TrimT8Down', 'TrimT8Up'];
const TIMER_MODES = ['OFF', 'ON', 'START', 'THR', 'THR_REL', 'THR_START'];
/* ----- beeps: a tone is [frequency, length, pause, flags, step of the frequency]; flags: repeats (0 to 15) + NOW, as playTone() ----- */
const NOW = 0x10, BF = 2250;
/* the 16 sounds of Play Sound (audioEvent, AU_SPECIAL_SOUND_…), by their name in the model file */
const SOUNDS = {Bp1:[[BF, 60, 20, 0, 0]], Bp2:[[BF, 120, 20, 0, 0]], Bp3:[[BF, 200, 20, 0, 0]], Wrn1:[[BF + 600, 120, 40, 2, 0]], Wrn2:[[BF + 900, 120, 40, 2, 0]], Chee:[[BF + 900, 80, 20, 2, 2]],
  Rata:[[BF + 1500, 40, 80, 10, 0]], Tick:[[BF + 1500, 40, 400, 2, 0]], Sirn:[[450, 160, 40, 2, 2]], Ring:[[BF + 750, 40, 20, 10, 0], [BF + 750, 40, 80, 1, 0], [BF + 750, 40, 20, 10, 0]],
  SciF:[[2550, 80, 20, 2, -1], [1950, 80, 20, 2, 1], [2250, 80, 20, 0, 0]], Robt:[[2250, 40, 20, 1, 0], [1650, 120, 20, 1, 0], [2550, 120, 20, 1, 0]], Chrp:[[BF + 1200, 40, 20, 2, 0], [BF + 1620, 40, 20, 3, 0]],
  Tada:[[1650, 80, 40, 0, 0], [2850, 80, 40, 0, 0], [3450, 64, 36, 2, 0]], Crck:[[2550, 40, 80, 3, 0], [2550, 40, 160, 1, 0], [2550, 40, 80, 3, 0]],
  Alrm:[[1650, 32, 68, 2, 0], [2250, 64, 156, 1, 0], [1650, 64, 76, 2, 0], [2250, 32, 168, 1, 0]]};
const BEEP_MODES = {mode_quiet:-2, mode_alarms:-1, mode_nokeys:0, mode_all:1};
const MODE_LUT = [[0, 1, 2, 3], [0, 2, 1, 3], [3, 1, 2, 0], [3, 2, 1, 0]];
/* C helpers */
const tr = Math.trunc;
const i16 = (x) => (x << 16) >> 16;
const u16 = (x) => x & 0xffff;
const i32 = (x) => x | 0;
const lim = (a, x, b) => x < a ? a : x > b ? b : x;
const drc = (n, d) => d === 0 ? 0 : (((n < 0) !== (d < 0)) ? tr((n - tr(d / 2)) / d) : tr((n + tr(d / 2)) / d));   /* divRoundClosest */
const c100toRESX = (x) => drc(x * RESX, 100);
const c100to256 = (x) => drc(x * 256, 100);
const c1000toRESX = (x) => drc(x * RESX, 1000);
const cRESXto1000 = (x) => drc(x * 1000, RESX);
const cRESXto100 = (x) => drc(x * 100, RESX);
const lswTimerValue = (v) => v < -109 ? 129 + v : (v < 7 ? (113 + v) * 5 : (53 + v) * 10);
const timerValue2lsw = (t) => t < 20 ? t - 129 : (t < 600 ? tr(t / 5) - 113 : tr(t / 10) - 53);
const unq = (v) => v == null ? '' : String(v).trim().replace(/^"(.*)"$/, '$1');

/* ---------- the model and the radio as numbers ---------- */
function load(modelText, radioText){
  const m = Y.obj(Y.parse(modelText).root) || {}, r = radioText ? (Y.obj(Y.parse(radioText).root) || {}) : {};
  const unsupported = new Set();
  /* switches of the radio, in the firmware's order (switchConfig of radio.yml); function switches from the model */
  const swNames = Object.keys(r.switchConfig || {});
  if (!swNames.length) ['SA', 'SB', 'SC', 'SD', 'SE', 'SF', 'SG', 'SH'].forEach(n => swNames.push(n));
  const swType = swNames.map(n => (r.switchConfig && r.switchConfig[n] && r.switchConfig[n].type) || '3POS');
  /* the buttons of the radio (function switches): since EdgeTX 2.12 one by one; before, numbers that hold the six of them (r_functionSwitchConfig and the next ones, yaml_datastructs_funcs.cpp) */
  const cs = m.customSwitches || Y.oldButtons(m), oldOn = !m.customSwitches && m.functionSwitchGroup !== undefined ? +unq(m.functionSwitchGroup) || 0 : null;
  for (const n of Object.keys(cs)) if (/^SW\d$/.test(n) && !swNames.includes(n) && !m.customSwitches) swNames.push(n);
  const isFs = swNames.map(n => /^SW\d+$/.test(n) && !!(cs[n] || cs[String(+n.slice(2) - 1)]));
  swNames.forEach((n, i) => { const c = cs[n] || cs[String(+n.slice(2) - 1)]; if (isFs[i] && c && c.type) swType[i] = c.type; });
  const potNames = Object.keys(r.potsConfig || {});
  const pots = potNames.length ? potNames : ['P1', 'P2'];
  const stickMode = +r.stickMode || 0;

  const src = (s0) => {
    let s = unq(s0); let inv = false;
    if (!s || s === 'NONE') return null;
    if (s[0] === '!'){ inv = true; s = s.slice(1); }
    let x, k;
    if ((x = /^I(\d+)$/.exec(s))) k = {k:'in', n:+x[1]};
    else if ((x = /^ls\((\d+)\)$/.exec(s))) k = {k:'ls', n:+x[1] - 1};
    else if ((x = /^ch\((\d+)\)$/.exec(s))) k = {k:'ch', n:+x[1]};
    else if ((x = /^gv\((\d+)\)$/.exec(s))) k = {k:'gv', n:+x[1]};
    else if ((x = /^T([1-8])$/.exec(s))) k = {k:'trim', n:+x[1] - 1};
    else if (STICKS.includes(s)) k = {k:'stick', n:STICKS.indexOf(s)};
    else if (pots.includes(s)) k = {k:'pot', n:pots.indexOf(s)};
    else if (swNames.includes(s)) k = {k:'sw', n:swNames.indexOf(s)};
    else if (s === 'MAX') k = {k:'max'};
    else if (s === 'MIN') k = {k:'min'};
    else if ((x = /^Tmr([1-3])$/.exec(s))) k = {k:'tmr', n:+x[1] - 1};
    else if ((x = /^lua\((\d+),(\d+)\)$/.exec(s))) k = {k:'lua', n:+x[1] * 6 + +x[2]};   /* an output of a mix script: what luafn.js computed */
    else if ((x = /^GR([1-3])$/.exec(s))) k = {k:'group', n:+x[1]};
    else if ((x = /^CYC([1-3])$/.exec(s))) k = {k:'cyc', n:+x[1] - 1};
    else if ((x = /^tele\(([-+]?)(\d+)\)$/.exec(s))){ k = {k:'tele', n:+x[2], name:'tele(' + x[2] + ')'}; unsupported.add(s); }   /* the value given to the sensor by the test, else 0 */
    else { k = {k:'zero', name:s}; unsupported.add(s); }
    k.inv = inv; return k;
  };
  const swtch = (s0) => {
    let s = unq(s0); let neg = false;
    if (!s || s === 'NONE') return null;
    if (s[0] === '!'){ neg = true; s = s.slice(1); }
    let x, k;
    if ((x = /^((?:S[W-Z]|FL)\d)([0-2])$/.exec(s)) || (x = /^(S[A-Z])([0-2])$/.exec(s))) k = {k:'pos', n:swNames.indexOf(x[1]), pos:+x[2]};
    else if ((x = /^L(\d+)$/.exec(s))) k = {k:'ls', n:+x[1] - 1};
    else if ((x = /^FM(\d)$/.exec(s))) k = {k:'fm', n:+x[1]};
    else if (TRIM_KEYS.includes(s)) k = {k:'trimkey', n:TRIM_KEYS.indexOf(s)};
    else if ((x = /^6P(\d)(\d)$/.exec(s)) && +x[1] < pots.length) k = {k:'multi', n:+x[1], pos:+x[2]};
    else if ((x = /^TR([1-8])([-+])$/.exec(s))) k = {k:'trimkey', n:2 * (+x[1] - 1) + (x[2] === '+' ? 1 : 0)};
    else if ((x = /^T(\d+)$/.exec(s))) k = {k:'sensor', n:+x[1] - 1};
    else if (s === 'TELEMETRY_STREAMING') k = {k:'stream'};
    else if (s === 'RADIO_ACTIVITY') k = {k:'act'};
    else if (s === 'ON') k = {k:'on'};
    else if (s === 'ONE') k = {k:'one'};
    else { k = {k:'off', name:s}; unsupported.add(s); }
    k.neg = neg; return k;
  };
  /* weight, offset, curve value: a number (percent) or a source (SourceNumVal) */
  const snv = (v0) => { const v = unq(v0); if (/^-?\d+$/.test(v)) return {num:+v}; const s = /^(-?)GV(\d+)$/.exec(v); if (s) return {src:{k:'gv', n:+s[2] - 1, inv:s[1] === '-'}}; return {src:src(v)}; };
  const fmBits = (s) => { let b = 0; String(s || '').split('').forEach((c, i) => { if (c === '1') b |= 1 << i; }); return b; };
  const curve = (c) => c ? {type:+c.type || 0, value:snv(c.value != null ? c.value : 0)} : {type:0, value:{num:0}};

  const expos = (Array.isArray(m.expoData) ? m.expoData : []).map(e => ({mode:+e.mode || 0, scale:+e.scale || 0, trimSource:+e.trimSource || 0, src:src(e.srcRaw), weight:snv(e.weight), offset:snv(e.offset),
    sw:swtch(e.swtch), curve:curve(e.curve), chn:+e.chn || 0, fm:fmBits(e.flightModes)})).filter(e => e.src);
  const mixes = (Array.isArray(m.mixData) ? m.mixData : []).map(x => ({dest:+x.destCh || 0, src:src(x.srcRaw), carryTrim:+x.carryTrim || 0, mixWarn:+x.mixWarn || 0, name:unq(x.name), mltpx:x.mltpx || 'ADD',
    delayPrec:+x.delayPrec || 0, speedPrec:+x.speedPrec || 0, fm:fmBits(x.flightModes), weight:snv(x.weight), offset:snv(x.offset), sw:swtch(x.swtch),
    delayUp:+x.delayUp || 0, delayDown:+x.delayDown || 0, speedUp:+x.speedUp || 0, speedDown:+x.speedDown || 0, curve:curve(x.curve)})).filter(x => x.src);
  /* at model load the radio sorts the lines by channel, keeping their order within a channel (sortMixerLines) */
  mixes.sort((a, b) => a.dest - b.dest);
  const ls = []; for (let i = 0; i < NUM_LS; i++) ls.push({func:'FUNC_NONE'});
  for (const k of Object.keys(m.logicalSw || {})){
    const x = m.logicalSw[k], p = unq(x.def).split(','), f = x.func, d = {func:f, andsw:swtch(x.andsw), delay:+x.delay || 0, duration:+x.duration || 0, persist:x.lsPersist === '1', lsState:x.lsState === '1'};
    if (['FUNC_AND', 'FUNC_OR', 'FUNC_XOR', 'FUNC_STICKY'].includes(f)){ d.v1 = swtch(p[0]); d.v2 = swtch(p[1]); }
    else if (f === 'FUNC_EDGE'){ d.v1 = swtch(p[0]); d.v2 = timerValue2lsw(+p[1] || 0); d.v3 = p[2] === '<' ? -1 : p[2] === '-' ? 0 : timerValue2lsw(+p[2] || 0) - d.v2; }
    else if (['FUNC_EQUAL', 'FUNC_GREATER', 'FUNC_LESS'].includes(f)){ d.v1 = src(p[0]); d.v2 = src(p[1]); }
    else if (f === 'FUNC_TIMER'){ d.v1 = timerValue2lsw(+p[0] || 0); d.v2 = timerValue2lsw(+p[1] || 0); }
    else if (f !== 'FUNC_NONE'){ d.v1 = src(p[0]); d.v2 = +p[1] || 0; }
    if (d.v1 && d.v1.k === 'tele') d.tele = d.v1.name;
    ls[+k] = d;
  }
  const fms = []; for (let f = 0; f < MAX_FM; f++){
    const d = (m.flightModeData || {})[f] || {};
    const trims = []; for (let i = 0; i < 8; i++){ const t = (d.trim || {})[i]; trims.push(t ? {value:+t.value || 0, mode:+t.mode || 0} : {value:0, mode:0}); }   /* absent = zero: own trim in FM0, FM0's trim elsewhere */
    const gv = []; for (let g = 0; g < NUM_GV; g++){ const e = (d.gvars || {})[g]; gv.push(e ? +e.val : (f ? GVAR_MAX + 1 : 0)); }
    fms.push({sw:swtch(d.swtch), fadeIn:+d.fadeIn || 0, fadeOut:+d.fadeOut || 0, trims, gv});
  }
  const gvars = []; for (let g = 0; g < NUM_GV; g++){ const d = (m.gvars || {})[g] || {}; gvars.push({min:+d.min || 0, max:+d.max || 0, prec:+d.prec || 0}); }
  const limits = []; for (let c = 0; c < NUM_CH; c++){
    const l = (m.limitData || {})[c] || {}, w = (v) => { const s = /^(-?)GV(\d+)$/.exec(unq(v)); return s ? {gv:+s[2] - 1, neg:s[1] === '-'} : {num:+unq(v) || 0}; };
    limits.push({min:w(l.min), max:w(l.max), offset:w(l.offset), revert:l.revert === '1', sym:l.symetrical === '1', curve:+l.curve || 0});
  }
  /* curves: headers, then their points one after another */
  const pointsArr = []; const pts = m.points || {}; for (const k of Object.keys(pts)) pointsArr[+k] = +(pts[k] && pts[k].val != null ? pts[k].val : pts[k]) || 0;
  const curves = []; let off = 0;
  for (let i = 0; i < 32; i++){
    const h = (m.curves || {})[i] || {}, type = +h.type || 0, n = 5 + (+h.points || 0), size = type ? 2 * n - 2 : n;
    curves.push({type, smooth:h.smooth === '1', n, pts:Array.from({length:size}, (_, k) => pointsArr[off + k] || 0)   /* points at 0 are not written in the file: holes */}); off += size;
  }
  const cf = (list) => Object.keys(list || {}).map(k => { const x = list[k], f = x.func, z = Y.cfDef(f, x.def), p = z.p.concat(z.active ? '1' : '0', z.repeat === null ? [] : z.repeat), d = {func:f, sw:swtch(x.swtch), i:+k, active:z.active ? 1 : 0};
    if (f === 'OVERRIDE_CHANNEL'){ d.ch = +p[0]; d.param = +p[1]; }
    else if (f === 'ADJUST_GVAR'){ d.gv = +p[0]; d.mode = p[1];
      if (d.mode === 'Cst' || d.mode === 'IncDec') d.param = +p[2];
      else if (d.mode === 'GVar'){ const s = src(p[2]); d.param = s && s.k === 'gv' ? s.n : 0; }
      else { const s = src(p[2]); d.srcv = s; if (s && s.k === 'trim') d.trimGv = true; } }
    else { d.other = true; d.p = p; }
    return d; }).sort((a, b) => a.i - b.i);
  const timers = [0, 1, 2].map(i => { const x = (m.timers || {})[i] || {}; return {start:+x.start || 0, sw:swtch(x.swtch), value:+x.value || 0, mode:Math.max(0, TIMER_MODES.indexOf(x.mode)), countdown:+x.countdownBeep || 0, minute:x.minuteBeep === '1',
    keep:+x.persistent || 0, from:{0:20, 1:30, '-1':10}[+x.countdownStart || 0] || 5, elapsed:x.showElapsed === '1', name:unq(x.name)}; });
  const fsStart = swNames.map((n, i) => { if (!isFs[i]) return null; const c = cs[n] || cs[String(+n.slice(2) - 1)] || {}; return {start:c.start || 'START_OFF', state:c.state === '1', type:c.type, group:+c.group || 0}; });
  const sr = m.swashR || {}, SW_T = {TYPE_120:1, TYPE_120X:2, TYPE_140:3, TYPE_90:4}, swash = {type:SW_T[unq(sr.type)] || 0, value:+sr.value || 0, col:src(sr.collectiveSource), ail:src(sr.aileronSource), ele:src(sr.elevatorSource), wc:+sr.collectiveWeight || 0, wa:+sr.aileronWeight || 0, we:+sr.elevatorWeight || 0};
  const groupOn = [0, 1, 2, 3].map(g => { if (oldOn !== null) return g > 0 && !!((oldOn >> (12 + g)) & 1); const v = (m.cfsGroupOn || {})[g]; return g > 0 && (v === undefined ? g === 1 : unq(v.v !== undefined ? v.v : v) === '1'); });   /* « always on »: one button of the group stays on; the first group is so unless the file says otherwise (setModelDefaults) */
  const ovr = (f) => ({model:{GLOBAL:0, OFF:1, ON:2}[m[f]] || 0, radio:+r[f] || 0});
  return {expos, mixes, ls, fms, gvars, limits, curves, sfs:cf(m.customFn), gfs:cf(r.customFn), swNames, swType, isFs, fsStart, pots, stickMode,
    thrReversed:m.throttleReversed === '1', thrTrim:m.thrTrim === '1', extendedTrims:m.extendedTrims === '1', trimStop:((v) => v[0] > 2 || (v[0] === 2 && (v[1] > 12 || (v[1] === 12 && v[2] >= 6))))(unq(String(m.semver || '')).split('.').map(x => parseInt(x, 10) || 0)), thrTrimSw:+m.thrTrimSw || 0, trimInc:+m.trimInc || 0,
    timers, thrTrace:src(m.thrTraceSrc) || {k:'stick', n:2}, centreBeep:+m.beepANACenter || 0,
    beep:{mode:BEEP_MODES[r.beepMode] === undefined ? 0 : BEEP_MODES[r.beepMode], len:r.beepLength === undefined ? 0 : +r.beepLength - 2, pitch:15 * tr((+r.speakerPitch || 0) / 15)},
    swash, groupOn, heliFlag:ovr('modelHeliDisabled'), sfFlag:ovr('modelSFDisabled'), gfFlag:ovr('radioGFDisabled'), switchesDelay:+r.switchesDelay || 0, unsupported:[...unsupported], srcOf:src, swOf:swtch, raw:m, rawRadio:r, channelOrder:+r.templateSetup || 0, name:String((m.header || {}).name || '').trim()};
}

/* ---------- the engine ---------- */
function create(modelText, radioText, opts){
  const KEY_FILTER = (1 << ((opts && opts.keyFilter) || 4)) - 1;   /* debounce of the keys: 4 reads on the radio, 1 in EdgeTX's own simulator build */
  const M = load(modelText, radioText);
  const S = {};
  const feature = (f) => (f.model === 0 && f.radio === 0) || f.model === 2;   /* FEATURE_ENABLED */

  function reset(){
    S.ana = new Array(4 + M.pots.length).fill(0);             /* analogs, hardware order */
    S.cal = S.ana.slice();
    S.hw = M.swNames.map(() => 0);                            /* hardware position 0 up, 1 mid, 2 down */
    S.swPos = M.swNames.map(() => 0); S.midStart = M.swNames.map(() => 0);
    S.cfs = M.swNames.map(() => false);
    S.tmr = 0; S.ticks = 0; S.clock = 0;
    S.trimVal = M.fms.map(f => f.trims.map(t => t.value));
    S.gvVal = M.fms.map(f => f.gv.slice());
    S.lsw = []; for (let f = 0; f < MAX_FM; f++){ const a = []; for (let i = 0; i < NUM_LS; i++) a.push({state:false, lastValue:CS_INIT, timerState:0, timer:0, deltaTimer:0}); S.lsw.push(a); }
    S.curFm = 0; S.firstRun = false; S.anas = new Array(64).fill(0); S.vTrims = new Array(64).fill(0);   /* static arrays of the firmware: zero at start */ S.trims = new Array(8).fill(0);
    S.chans = new Array(NUM_CH).fill(0); S.exChans = new Array(NUM_CH).fill(0); S.out = new Array(NUM_CH).fill(0);
    S.mixState = M.mixes.map(() => ({now:0, prev:0, delay:0})); S.act = M.mixes.map(() => 0);
    S.fpAct = new Array(MAX_FM).fill(0); S.delta = 0; S.fade = 0; S.lastFm = 255;
    S.safety = new Array(NUM_CH).fill(OVERRIDE_UNDEF); S.sfActive = {model:0n, radio:0n};
    S.tkeys = TRIM_KEYS.map(() => ({on:false, vals:0, cnt:0, state:0, killed:false})); S.trimEvt = null; S.trimGvar = new Array(8).fill(-1);
    startTimers(); S.idle = 0; S.moved = 0; S.sec = 0; S.warn = 0; S.warnBy = []; S.fmT = -1; S.fmHeard = 255; S.centre = 0; S.quiet = 0;
    S.luaBuf = new Array(8).fill(0); S.luaR = 0; S.luaW = 0; S.luaMix = new Array(54).fill(0); S.cyc = [0, 0, 0];   /* luaSetStickySwitchBuffer: CircularBuffer<uint8_t, 8> */
    /* logicalSwitchesInit(false) at model load: a persistent Sticky starts in its saved state */
    M.ls.forEach((l, i) => { if (l.func === 'FUNC_STICKY' && l.persist) S.lsw[S.curFm][i].lastValue = l.lsState ? 1 : 0; });
    /* function switches at start (setFSStartupPosition) */
    M.fsStart.forEach((f, i) => { if (!f) return; let st = f.start; if (f.type === 'TOGGLE') st = 'START_OFF'; S.cfs[i] = st === 'START_ON' ? true : st === 'START_OFF' ? false : f.state; });
    readSwitches(true); evalMixes(1); S.firstRun = true; S.ticks = 0; startTimers();
  }
  /* the timers, the sounds and the resets start with the first cycle */
  function startTimers(){ S.tst = M.timers.map(t => ({state:0, val:t.keep ? t.value : t.start, ms:0, cnt:0, sum:0})); S.lastT = {model:{}, radio:{}}; S.beeps = []; S.flightReset = false; }
  /* ----- switches ----- */
  function readSwitches(startup){   /* getSwitchesPosition: a 3-position switch shows its middle after SWITCHES_DELAY */
    const delay = 15 + M.switchesDelay;
    M.swNames.forEach((n, i) => {
      const p = S.hw[i];
      if (p !== 1){ S.swPos[i] = p; S.midStart[i] = 0; return; }
      if (startup || S.swPos[i] === 1 || M.switchesDelay === -15 || (S.midStart[i] && u16(S.tmr - S.midStart[i]) > delay)){ S.swPos[i] = 1; S.midStart[i] = 0; }
      else if (!S.midStart[i]) S.midStart[i] = S.tmr;
    });
  }
  function getSwitch(s, midDelay){
    if (!s) return true;
    let r;
    switch (s.k){
      case 'on': r = true; break;
      case 'one': r = !S.firstRun; break;
      case 'pos': {
        const i = s.n; if (i < 0){ r = false; break; }
        if (M.isFs[i]){ const v = S.cfs[i]; r = s.pos === 0 ? !v : (s.pos === 2 ? v : false); break; }
        const t = M.swType[i];
        const at = midDelay ? S.swPos[i] : S.hw[i];   /* switchState(): the position read now; the middle delay only serves sound functions */
        r = at === s.pos;
        if (!r && s.pos === 2 && (t === '2POS' || t === 'TOGGLE')) r = at === 1;
        break;
      }
      case 'ls': r = S.lsw[S.curFm][s.n].state; break;
      case 'multi': r = Math.round((S.cal[4 + s.n] + 1024) / 2048 * 5) === s.pos; break;   /* six-position selector: the step the pot is on */
      case 'stream': r = !!S.stream; break;   /* no telemetry here unless the test says so (setTele) */
      case 'act': r = S.idle < 2; break;   /* a control moved less than about 2 s ago */
      case 'sensor': r = !S.lost || S.lost < 2000; break;   /* a sensor counts as on until 20 s after its last value (isOld) */
      case 'fm': r = s.n === (midDelay ? S.fmHeard : S.curFm); break;
      case 'trimkey': r = S.tkeys[s.n].on; break;   /* trimDown(): the button read now */
      default: r = false;
    }
    return s.neg ? !r : r;
  }
  /* ----- values ----- */
  const getTrimValue = (fm, idx) => {
    let result = 0, phase = fm;
    for (let i = 0; i < MAX_FM; i++){
      const t = M.fms[phase].trims[idx], v = S.trimVal[phase][idx];
      if (t.mode === TRIM_NONE || t.mode === TRIM_3POS) return result;
      const p = t.mode >> 1;
      if (p === phase || phase === 0) return result + v;
      phase = p; if (t.mode % 2 !== 0) result += v;
    }
    return 0;
  };
  const gvFm = (fm, gv) => {   /* getGVarFlightMode */
    for (let i = 0; i < MAX_FM; i++){
      if (fm === 0) return 0;
      const val = S.gvVal[fm][gv];
      if (val <= GVAR_MAX) return fm;
      let r = val - GVAR_MAX - 1; if (r >= fm) r++;
      fm = r;
    }
    return 0;
  };
  const gvValue = (gv, fm) => S.gvVal[gvFm(fm, gv)][gv];
  function value(s){
    if (!s) return 0;
    let v;
    switch (s.k){
      case 'in': v = S.anas[s.n]; break;
      case 'stick': v = S.cal[MODE_LUT[Math.min(M.stickMode, 3)][s.n]]; break;   /* calibratedAnalogs: throttle reversed applied */
      case 'pot': v = S.cal[4 + s.n]; break;
      case 'max': v = RESX; break;
      case 'min': v = -RESX; break;
      case 'trim': v = M.fms[S.curFm].trims[s.n].mode === TRIM_3POS ? (S.tkeys[s.n * 2].on ? -RESX : S.tkeys[s.n * 2 + 1].on ? RESX : 0) : 8 * getTrimValue(S.curFm, s.n); break;
      case 'sw': {
        const i = s.n;
        if (M.isFs[i]) v = S.cfs[i] ? RESX : -RESX;
        else { const t = M.swType[i], p = S.hw[i]; v = (t === '2POS' || t === 'TOGGLE') ? (p === 0 ? -RESX : RESX) : t === '3POS' ? [-RESX, 0, RESX][p] : 0; }   /* as a source: the position read now, without the middle delay */
        break;
      }
      case 'ls': v = getSwitch({k:'ls', n:s.n}) ? 1024 : -1024; break;
      case 'ch': v = S.exChans[s.n]; break;
      case 'gv': v = gvValue(s.n, S.curFm); break;
      case 'tmr': v = S.tst[s.n].val; break;
      case 'cyc': v = S.cyc[s.n]; break;
      case 'tele': v = S.stream && S.teleV ? tr(S.teleV[s.name]) || 0 : 0; break;
      case 'group': {   /* a group of buttons: one step for each */
        const l = M.fsStart.map((g, i) => g && g.group === s.n ? i : -1).filter(i => i >= 0), on = M.groupOn[s.n], k = l.length - (on ? 1 : 0); if (!l.length){ v = 0; break; }
        const st = tr(2 * RESX / k), at = l.findIndex(i => S.cfs[i]); v = at < 0 || !Number.isFinite(st) ? -RESX : -RESX + st * (at + (on ? 0 : 1)); break; }
      case 'lua': v = S.luaMix[s.n] || 0; break;
      default: v = 0;
    }
    return s.inv ? -v : v;
  }
  function snvValue(f, min, max){   /* getSourceNumFieldValue: tenths */
    let r;
    if (f.src){
      r = value(f.src);
      if (f.src.k === 'gv'){ if (M.gvars[f.src.n].prec === 0) r = r * 10; }
      else r = cRESXto1000(r);
    } else r = f.num * 10;
    return lim(min * 10, r, max * 10);
  }
  /* ----- curves ----- */
  const expou = (x, k) => { k = c100to256(k); let value = (x * x) >>> 0; value = (value * k) >>> 0; value >>>= 8; value = Math.imul(value, x) >>> 0; value >>>= 12; value = (value + (256 - k) * x + 128) >>> 0; return value >>> 8; };
  const expo = (x, k) => { if (k === 0) return x; let y; const neg = x < 0; if (neg) x = -x; if (x > RESX) x = RESX; y = k < 0 ? RESX - expou(RESX - x, -k) : expou(x, k); return neg ? -y : y; };
  function intpol(x, idx){
    const c = M.curves[idx], p = c.pts, count = c.n, custom = c.type === 1;
    let erg; x += RESX;
    if (x <= 0) erg = p[0] * (RESX / 4);
    else if (x >= RESX * 2) erg = p[count - 1] * (RESX / 4);
    else {
      let a = 0, b = 0, i;
      if (custom){ for (i = 0; i < count - 1; i++){ a = b; b = (i === count - 2 ? 2 * RESX : RESX + c100toRESX(p[count + i])); if (u16(x) <= b) break; } }
      else { const d = tr((RESX * 2) / (count - 1)); i = tr(x / d); a = i * d; b = a + d; }
      erg = i16(p[i] * (RESX / 4) + tr(((x - a) * (p[i + 1] - p[i]) * (RESX / 4)) / (b - a)));
    }
    return tr(erg / 25);
  }
  function tangent(c, i){
    const p = c.pts, n = c.n, MM = 1024, X = (k) => k === 0 ? -100 : (k === n - 1 ? 100 : p[n + k - 1]);
    let m = 0;
    if (i === 0){ if (c.type === 1){ const x0 = X(0), x1 = X(1); if (x1 > x0) m = tr((MM * (p[1] - p[0])) / (x1 - x0)); } else { const d = tr(200 / (n - 1)); m = tr((MM * (p[1] - p[0])) / d); } }
    else if (i === n - 1){ if (c.type === 1){ const x0 = X(n - 2), x1 = X(n - 1); if (x1 > x0) m = tr((MM * (p[n - 1] - p[n - 2])) / (x1 - x0)); } else { const d = tr(200 / (n - 1)); m = tr((MM * (p[n - 1] - p[n - 2])) / d); } }
    else {
      let d0 = 0, d1 = 0;
      if (c.type === 1){ const x0 = X(i - 1), x1 = X(i), x2 = X(i + 1); if (x1 > x0) d0 = tr((MM * (p[i] - p[i - 1])) / (x1 - x0)); if (x2 > x1) d1 = tr((MM * (p[i + 1] - p[i])) / (x2 - x1)); }
      else { const d = tr(200 / (n - 1)); d0 = tr((MM * (p[i] - p[i - 1])) / d); d1 = tr((MM * (p[i + 1] - p[i])) / d); }
      m = tr((d0 + d1) / 2);
      if (d0 === 0 || d1 === 0 || (d0 > 0 && d1 < 0) || (d0 < 0 && d1 > 0)) m = 0;
      else if (tr(MM * m / d0) > 3 * MM) m = 3 * d0;
      else if (tr(MM * m / d1) > 3 * MM) m = 3 * d1;
    }
    return m;
  }
  function spline(x, idx){
    const c = M.curves[idx], p = c.pts, count = c.n, custom = c.type === 1, MM = 1024;
    x = lim(-RESX, x, RESX);
    for (let i = 0; i < count - 1; i++){
      const p0x = custom ? (i > 0 ? c100toRESX(p[count + i - 1]) : -RESX) : -RESX + tr((i * 2 * RESX) / (count - 1));
      const p3x = custom ? (i < count - 2 ? c100toRESX(p[count + i]) : RESX) : -RESX + tr(((i + 1) * 2 * RESX) / (count - 1));
      if (x >= p0x && x <= p3x){
        const p0y = c100toRESX(p[i]), p3y = c100toRESX(p[i + 1]), m0 = tangent(c, i), m3 = tangent(c, i + 1), h = p3x - p0x;
        const t = h > 0 ? tr((MM * (x - p0x)) / h) : 0, t2 = tr(t * t / MM), t3 = tr(t2 * t / MM);
        const h00 = 2 * t3 - 3 * t2 + MM, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
        let y = p0y * h00 + h * tr(m0 * h10 / MM) + p3y * h01 + h * tr(m3 * h11 / MM);
        return tr(y / MM);
      }
    }
    return 0;
  }
  const customCurve = (x, idx) => idx >= 32 ? 0 : (M.curves[idx].smooth ? spline(x, idx) : intpol(x, idx));
  function applyCurve(x, c){
    switch (c.type){
      case 0: { const p = snvValue(c.value, -100, 100); if (p > 0 && x < 0) x = tr((x * (1000 - p)) / 1000); else if (p < 0 && x > 0) x = tr((x * (1000 + p)) / 1000); return x; }
      case 1: return expo(x, tr(snvValue(c.value, -100, 100) / 10));
      case 2: switch (c.value.num){ case 1: return x < 0 ? 0 : x; case 2: return x > 0 ? 0 : x; case 3: return Math.abs(x); case 4: return x > 0 ? RESX : 0; case 5: return x < 0 ? -RESX : 0; case 6: return x > 0 ? RESX : -RESX; } return x;
      case 3: { let p = c.value.num || 0; if (p < 0){ x = -x; p = -p; } if (p > 0 && p <= 32) return customCurve(x, p - 1); return x; }
    }
    return x;
  }
  /* ----- inputs ----- */
  function evalInputs(normal){
    S.cal = S.ana.map((v, i) => (M.thrReversed && i === MODE_LUT[Math.min(M.stickMode, 3)][2] && i < 4) ? -v : v);
    if (normal){   /* a stick or a pot that comes to its centre beeps, if the model asks for it (Center beep) */
      let now = 0;
      S.cal.forEach((v, i) => { const m = 1 << (i < 4 ? MODE_LUT[Math.min(M.stickMode, 3)].indexOf(i) : i), d = tr(Math.abs(v) / 16);
        if (d === 0 || (d === 1 && (S.centre & m))){ now |= m; if ((M.centreBeep & m) && !(S.centre & m) && S.firstRun) sound('centre', [[BF + 1500, 80, 20, NOW, 0]], {n:i, file:i < 4 ? 'midstck' + (i + 1) : i < 6 ? 'midpot' + (i - 3) : 'midslid' + (i - 5)}); } });
      S.centre = now;
    }
    applyExpos();
    for (let i = 0; i < 8; i++) S.trims[i] = getTrimValue(S.curFm, i) * 2;
  }
  function applyExpos(){
    let cur = -1;
    for (const e of M.expos){
      if (e.chn === cur) continue;
      if (e.fm & (1 << S.curFm)) continue;
      if (!getSwitch(e.sw)) continue;
      let v = lim(-1024, value(e.src), 1024);
      const en = (v < 0 && (e.mode & 1)) || (v >= 0 && (e.mode & 2));
      if (en){
        cur = e.chn;
        if (snvRaw(e.curve.value)) v = applyCurve(v, e.curve);
        const w = snvValue(e.weight, -100, 100); v = drc(v * w, 1000);
        const o = snvValue(e.offset, -100, 100); if (o) v += drc(c100toRESX(o), 10);
        const src = e.src;
        if (e.trimSource < 0) S.vTrims[cur] = -e.trimSource - 1;
        else if (e.trimSource === 0 && src.k === 'stick') S.vTrims[cur] = src.n;
        else S.vTrims[cur] = -1;
        S.anas[cur] = v;
      } else S.anas[e.chn] = 0;
    }
  }
  /* the three servos of a helicopter head (evalMixes, HELI) */
  function evalHeli(){
    const w = M.swash; if (!feature(M.heliFlag)){ S.cyc = [0, 0, 0]; return; } let e = value(w.ele), a = value(w.ail);
    if (w.value){ const v = e * e + a * a, t = c100toRESX(w.value); if (v > t * t){ const d = Math.floor(Math.sqrt(v)); e = tr(e * t / d); a = tr(a * t / d); } }
    if (!w.type) return; const tv = (s) => { const o = trimOrigin(s); return o < 0 ? 0 : (s.inv ? -1 : 1) * stickTrim(o, 0); }, X = (x) => x - tr(x / 8) - tr(x / 128) - tr(x / 512);
    let p = tr((e + tv(w.ele)) * w.we / 100), r = tr((a + tv(w.ail)) * w.wa / 100); const c = tr((w.col ? value(w.col) : 0) * w.wc / 100);
    if (w.type === 1){ r = X(r); S.cyc = [c - p, c + tr(p / 2) + r, c + tr(p / 2) - r]; } else if (w.type === 2){ p = X(p); S.cyc = [c - r, c + tr(r / 2) + p, c + tr(r / 2) - p]; } else if (w.type === 3) S.cyc = [c - p, c + p + r, c + p - r]; else S.cyc = [c - p, c + r, c - r];
  }
  const snvRaw = (f) => f.src ? 1 : f.num;   /* "curve.value != 0" */
  /* ----- trims in the mixer ----- */
  function stickTrim(stick, stickValue){
    if (stick < 0) return 0;
    let trim = S.trims[stick];
    const thr = 2, thrTrimSw = M.thrTrimSw === 0 ? thr : (M.thrTrimSw === thr ? 0 : M.thrTrimSw);
    if (stick === thrTrimSw){
      if (M.thrReversed) trim = -trim;
      if (M.thrTrim){ trim = (M.extendedTrims ? 2 * 512 + trim : 2 * 128 + trim); trim = tr(trim * (1024 - stickValue) / (2 * RESX)); }
    }
    return trim;
  }
  const trimOrigin = (s) => !s ? -1 : s.k === 'stick' ? s.n : s.k === 'in' ? S.vTrims[s.n] : -1;
  const srcTrim = (s, stickValue) => { const o = trimOrigin(s); if (o < 0) return 0; const r = stickTrim(o, stickValue); return s.inv ? -r : r; };
  /* ----- logical switches ----- */
  function getLogicalSwitch(idx){
    const ls = M.ls[idx], ctx = S.lsw[S.curFm][idx];
    let result;
    const fam = family(ls.func);
    if (ls.func === 'FUNC_NONE' || (ls.andsw && !getSwitch(ls.andsw))){
      if (ls.func !== 'FUNC_STICKY' && ls.func !== 'FUNC_EDGE') ctx.lastValue = CS_INIT;
      result = false;
    } else if (fam === 'bool'){
      const a = getSwitch(ls.v1), b = getSwitch(ls.v2);
      result = ls.func === 'FUNC_AND' ? (a && b) : ls.func === 'FUNC_OR' ? (a || b) : (a !== b);
    } else if (fam === 'timer') result = ctx.lastValue <= 0;
    else if (fam === 'sticky' || fam === 'edge') result = !!(ctx.lastValue & 1);
    else {
      const x = lsValue(ls.v1); let y;
      if (fam === 'comp'){
        y = lsValue(ls.v2);
        result = ls.func === 'FUNC_EQUAL' ? x === y : ls.func === 'FUNC_GREATER' ? x > y : x < y;
      } else {
        if (ls.tele){ const q = S.stream && S.teleV ? S.teleV[ls.tele] : undefined; result = q === undefined ? false : ls.func === 'FUNC_VPOS' ? q > ls.v2 : ls.func === 'FUNC_VNEG' ? q < ls.v2 : false; return delayDuration(ls, ctx, result); }
        y = (ls.v1 && (ls.v1.k === 'gv' || ls.v1.k === 'tmr')) ? ls.v2 : c100toRESX(ls.v2);
        switch (ls.func){
          case 'FUNC_VEQUAL': result = x === y; break;
          case 'FUNC_VALMOSTEQUAL': result = (ls.v1 && ls.v1.k === 'gv') ? x === y : Math.abs(x - y) < tr(1024 / STICK_TOLERANCE); break;
          case 'FUNC_VPOS': result = x > y; break;
          case 'FUNC_VNEG': result = x < y; break;
          case 'FUNC_APOS': result = Math.abs(x) > y; break;
          case 'FUNC_ANEG': result = Math.abs(x) < y; break;
          default: {
            if (ctx.lastValue === CS_INIT) ctx.lastValue = i16(x);
            const diff = i16(x - ctx.lastValue); let update = false;
            if (ls.func === 'FUNC_DIFFEGREATER'){ if (y >= 0){ result = diff >= y; if (diff < 0) update = true; } else { result = diff <= y; if (diff > 0) update = true; } }
            else result = Math.abs(diff) >= y;
            if (result) ctx.deltaTimer = 10; else if (ctx.deltaTimer > 0){ ctx.deltaTimer -= 1; result = true; }
            if (result || update) ctx.lastValue = i16(x);
          }
        }
      }
    }
    return delayDuration(ls, ctx, result);
  }
  function delayDuration(ls, ctx, result){
    if (ls.delay || ls.duration){
      if (result){
        if (ctx.timerState === 0){ ctx.timerState = 1; ctx.timer = ls.func === 'FUNC_EDGE' ? 0 : ls.delay; }
        if (ctx.timerState === 1){ if (ctx.timer) result = false; else { ctx.timerState = 2; ctx.timer = ls.duration; } }
        if (ctx.timerState === 2){
          result = ls.duration === 0 || ctx.timer > 0;
          if (!result && ls.func === 'FUNC_STICKY') ctx.lastValue = i16(ctx.lastValue & 0xff00);   /* sticky state byte = 0 */
        }
      } else if (ctx.timerState === 2 && ls.duration > 0 && ctx.timer > 0) result = true;
      else { ctx.timerState = 0; ctx.timer = 0; }
    }
    return result;
  }
  const lsValue = (s) => { let r = value(s); if (s && s.k === 'in' && !s.inv){ const t = S.vTrims[s.n]; if (t >= 0){ const trim = S.trims[t]; r = (t === MODE_LUT[Math.min(M.stickMode, 3)][2] && M.thrReversed) ? r - trim : r + trim; } } return r; };   /* getValueForLogicalSwitch, its throttle test included */
  function family(f){
    if (['FUNC_VEQUAL', 'FUNC_VALMOSTEQUAL', 'FUNC_VPOS', 'FUNC_VNEG', 'FUNC_APOS', 'FUNC_ANEG'].includes(f)) return 'ofs';
    if (['FUNC_AND', 'FUNC_OR', 'FUNC_XOR'].includes(f)) return 'bool';
    if (f === 'FUNC_EDGE') return 'edge';
    if (['FUNC_EQUAL', 'FUNC_GREATER', 'FUNC_LESS'].includes(f)) return 'comp';
    if (['FUNC_DIFFEGREATER', 'FUNC_ADIFFEGREATER'].includes(f)) return 'diff';
    if (f === 'FUNC_TIMER') return 'timer';
    if (f === 'FUNC_STICKY') return 'sticky';
    return 'none';
  }
  function evalLogicalSwitches(){
    for (let i = 0; i < NUM_LS; i++){
      const r = getLogicalSwitch(i);
      S.lsw[S.curFm][i].state = r;
      if (M.ls[i].func === 'FUNC_STICKY') M.ls[i].lsState = r;
    }
  }
  function timerTick(){   /* logicalSwitchesTimerTick, every 100 ms */
    /* messages of Lua setStickySwitch (EdgeTX Switcher): the Sticky takes the state; its last value follows the
       switch of that state, in every flight mode */
    for (let msg = luaRead(); msg; msg = luaRead()){
      const i = msg & 0x3f, st = msg >> 7, ls = M.ls[i];
      if (ls.func !== 'FUNC_STICKY') continue;
      for (let fm = 0; fm < MAX_FM; fm++){
        const c = S.lsw[fm][i]; let last = (c.lastValue >> 8) & 0xff;
        const now = getSwitch(st ? ls.v2 : ls.v1);
        if (now) last |= 1; else last &= ~1;
        c.lastValue = i16(((last & 0xff) << 8) | st);
      }
    }
    for (let fm = 0; fm < MAX_FM; fm++){
      for (let i = 0; i < NUM_LS; i++){
        const ls = M.ls[i], c = S.lsw[fm][i];
        if (ls.func === 'FUNC_TIMER'){
          if (c.lastValue === 0 || c.lastValue === CS_INIT) c.lastValue = i16(-lswTimerValue(ls.v1));
          else if (c.lastValue < 0){ c.lastValue = i16(c.lastValue + 1); if (c.lastValue === 0) c.lastValue = i16(lswTimerValue(ls.v2)); }
          else { c.lastValue = i16(c.lastValue - 1); if (c.lastValue === 0) c.lastValue = i16(-lswTimerValue(ls.v1)); }
        } else if (ls.func === 'FUNC_STICKY'){
          let state = c.lastValue & 0xff, last = (c.lastValue >> 8) & 0xff;
          const before = last & 1;
          const curFm = S.curFm;   /* getSwitch() reads the current flight mode's logical switches */
          if (state){ if (ls.v2){ const now = getSwitch(ls.v2) ? 1 : 0; if (now !== before){ last ^= 1; if (!before) state = 0; } } }
          else { if (ls.v1){ const now = getSwitch(ls.v1) ? 1 : 0; if (before !== now){ last ^= 1; if (!before) state = 1; } } }
          void curFm;
          c.lastValue = i16((last << 8) | state);
        } else if (ls.func === 'FUNC_EDGE'){
          let lv = u16(c.lastValue);
          let duration = lv >> 1;
          if (c.lastValue === CS_INIT) duration = 0;
          let st = 0;
          const state = getSwitch(ls.v1);
          if (state){
            if (ls.v3 === -1 && duration === lswTimerValue(ls.v2)) st = 1;
            if (duration < 1000) duration++;
          } else {
            if (duration > lswTimerValue(ls.v2) && (ls.v3 === 0 || duration <= lswTimerValue(ls.v2 + ls.v3))) st = 1;
            duration = 0;
          }
          c.lastValue = i16((duration << 1) | st);
        }
        if (c.timer) c.timer--;
      }
    }
  }
  /* ----- mixer of one flight mode ----- */
  function evalFlightModeMixes(normal, tick){
    let warn = 0; const warnBy = []; evalHeli();
    evalInputs(normal);
    if (tick) evalLogicalSwitches();
    S.chans.fill(0);
    let pass = 0, dirty = 0xffffffff;
    const bit = (c) => (c >= 32 ? 0 : (1 << c) >>> 0);
    do {
      let passDirty = 0;
      for (let i = 0; i < M.mixes.length; i++){
        const md = M.mixes[i], prevDest = i > 0 ? M.mixes[i - 1].dest : -1;
        if (!(dirty & bit(md.dest))) continue;
        if (i === 0 || md.dest !== prevDest) S.chans[md.dest] = 0;
        const mixCondition = md.fm !== 0 || !!md.sw;
        const fmEnabled = (md.fm & (1 << S.curFm)) === 0;
        const active = fmEnabled && getSwitch(md.sw);
        let mixEnabled = active ? DELAY_POS_MARGIN + 1 : 0;
        let v;
        if (!normal){ if (mixEnabled) v = value(md.src); else continue; }
        else {
          v = value(md.src);
          if (md.src.k === 'ch'){
            const srcChan = md.src.n;
            if (srcChan <= NUM_CH && md.dest !== srcChan){
              const upper = (~bit(md.dest) + 1) >>> 0, srcDirty = dirty & bit(srcChan);
              if (srcDirty & ((passDirty | upper) >>> 0)) passDirty = (passDirty | bit(md.dest)) >>> 0;
              if (srcChan < md.dest || pass > 0) v = S.chans[srcChan] >> 8;   /* as the firmware: the sign of the source is not kept here */
            }
          }
          if (!mixCondition) mixEnabled = i16(v);
        }
        let applyOC = true;
        const ms = S.mixState[i];
        const swOn = ms.now; let swPrev = ms.prev;
        const swTog = mixEnabled > swOn + DELAY_POS_MARGIN || mixEnabled < swOn - DELAY_POS_MARGIN;
        if (normal && swTog){
          if (!ms.delay) swPrev = swOn;
          const pm = md.delayPrec ? 1 : 10;
          ms.delay = i16((mixEnabled > swOn ? md.delayUp : md.delayDown) * pm);
          ms.now = mixEnabled; ms.prev = swPrev;
        }
        if (normal && ms.delay > 0){
          ms.delay = Math.max(0, ms.delay - tick);
          if (!mixCondition) v = swPrev;
          else if (mixEnabled) continue;
        } else {
          if (normal){ ms.now = ms.prev = mixEnabled; }
          if (!mixEnabled){
            if ((md.speedDown || md.speedUp) && md.mltpx !== 'REPL'){ if (mixCondition){ v = md.mltpx === 'ADD' ? 0 : RESX; applyOC = false; } }
            else if (mixCondition) continue;
          }
        }
        if (md.mixWarn && normal && (!mixCondition || mixEnabled || ms.delay)){ warn |= 1 << (md.mixWarn - 1); if (!warnBy.includes(i)) warnBy.push(i); }
        if (applyOC){
          if (md.carryTrim === 0) v += srcTrim(md.src, v);
        }
        let weight = snvValue(md.weight, -RESX, RESX);
        weight = c100to256(weight);
        if (md.speedUp || md.speedDown){
          let tact = S.act[i];
          const diff = i16(v - (tact >> 8));
          if (diff){
            if (tick || !S.firstRun){
              const rate = tick << 19;
              let cur = v << 8;
              const pm = md.speedPrec ? 1 : 10;
              if (diff > 0){ if (S.firstRun && md.speedUp > 0){ const nv = tact + tr(rate / (pm * md.speedUp)); if (nv < cur) cur = nv; } }
              else { if (S.firstRun && md.speedDown > 0){ const nv = tact - tr(rate / (pm * md.speedDown)); if (nv > cur) cur = nv; } }
              S.act[i] = tact = cur;
            }
            v = tact >> 8;
          }
        }
        if (applyOC && md.curve.type !== 0 && snvRaw(md.curve.value)) v = applyCurve(v, md.curve);
        let dv = i32(v * weight);
        dv = drc(dv, 10);
        if (applyOC){ const o = snvValue(md.offset, -RESX, RESX); if (o) dv += drc(c100toRESX(o), 10) << 8; }
        if (md.curve.type === 0 && snvRaw(md.curve.value)) dv = applyCurve(dv, md.curve);
        if (i === 0 || md.dest !== prevDest) S.chans[md.dest] = dv;
        else if (md.mltpx === 'REPL') S.chans[md.dest] = dv;
        else if (md.mltpx === 'MUL'){ dv >>= 8; dv = Math.imul(dv, S.chans[md.dest]); dv >>= 10; S.chans[md.dest] = dv; }
        else S.chans[md.dest] = i32(S.chans[md.dest] + dv);
      }
      tick = 0;
      dirty = (dirty & passDirty) >>> 0;
    } while (++pass < 5 && dirty);
    S.warn = warn; S.warnBy = warnBy;
  }
  function getFlightMode(){ for (let i = 1; i < MAX_FM; i++){ const f = M.fms[i]; if (f.sw && getSwitch(f.sw)) return i; } return 0; }
  /* ----- special functions: Override channel, Adjust GV ----- */
  function setGv(gv, val, fm){ fm = gvFm(fm, gv); S.gvVal[fm][gv] = val; }
  function evalFunctions(list, key){
    S.trimGvar.fill(-1);
    S.safety.fill(OVERRIDE_UNDEF);   /* each list starts by clearing the overrides, as in the firmware: the model's functions clear those of the radio */
    let newActive = 0n;
    for (let i = 0; i < list.length; i++){
      const f = list[i]; if (!f.sw) continue;
      const mask = 1n << BigInt(f.i);
      const heard = f.func === 'PLAY_SOUND';
      let act = getSwitch(f.sw, heard); if (f.active === 0) act = false;
      if (!act) S.lastT[key][f.i] = 0;
      else {
        if (f.func === 'OVERRIDE_CHANNEL') S.safety[f.ch] = f.param;
        else if (f.func === 'ADJUST_GVAR'){
          const g = M.gvars[f.gv], gmin = -1024 + g.min, gmax = 1024 - g.max;
          if (f.mode === 'Cst') setGv(f.gv, f.param, S.curFm);
          else if (f.mode === 'GVar') setGv(f.gv, S.gvVal[gvFm(S.curFm, f.param)][f.param], S.curFm);
          else if (f.mode === 'IncDec'){ if (!(S.sfActive[key] & mask)) setGv(f.gv, lim(gmin, S.gvVal[gvFm(S.curFm, f.gv)][f.gv] + f.param, gmax), S.curFm); }
          else if (f.trimGv) S.trimGvar[f.srcv.n] = f.gv;   /* the trim buttons move this global variable */
          else if (!f.trimGv && f.mode === 'Src') setGv(f.gv, lim(gmin, cRESXto100(value(f.srcv)), gmax), S.curFm);
          else if (!f.trimGv && f.mode === 'SrcRaw') setGv(f.gv, lim(gmin, value(f.srcv), gmax), S.curFm);   /* raw value (functions.cpp: getValue without calcRESXto100) */
        }
        else if (heard){ if (repeatNow(f, key) && SOUNDS[f.p[0]]) sound('sf', SOUNDS[f.p[0]], {n:f.i, list:key, name:f.p[0]}); }
        else if (f.func === 'SET_TIMER'){ const n = +String(f.p[0]).slice(3) - 1; if (S.tst[n]) S.tst[n] = {state:0, val:+f.p[1] || 0, ms:0, cnt:S.tst[n].cnt, sum:S.tst[n].sum}; }
        else if (f.func === 'RESET'){
          const n = /^Tmr[1-3]$/.test(f.p[0]) ? +f.p[0][3] - 1 : -1; if (n >= 0) timerReset(n);
          else if (f.p[0] === 'All'){ if (!(S.sfActive[key] & mask)) S.flightReset = true; }
          else if (f.p[0] === 'Trims') for (let k = 0; k < 8; k++) setTrimValue(S.curFm, k, 0);
        }
        newActive |= mask;
      }
    }
    S.sfActive[key] = newActive;
  }
  /* isRepeatDelayElapsed(): 1x (0) once, !1x once but not at the start, else every n seconds */
  function repeatNow(f, key){
    const rep = String(f.p[2] === undefined ? '1x' : f.p[2]), no = rep === '!1x', n = /^\d+$/.test(rep) ? +rep : 0, L = S.lastT[key], t = S.clock;
    if (no && t - S.quiet <= 50) L[f.i] = t;
    if (!L[f.i] || (n && t - L[f.i] >= 100 * n)){ L[f.i] = t; return true; } return false;
  }
  /* ----- beeps: what the radio would play, with its reason, read by takeBeeps(). always: also when the radio is set to be quiet */
  function sound(id, tones, o, always){ if (!always && M.beep.mode < 0) return; if (S.beeps.length < 64) S.beeps.push(Object.assign({id, t:S.clock, tones}, o)); }
  /* ----- timers (timers.cpp) ----- */
  function timerReset(i){ const t = S.tst[i]; t.state = 0; t.val = M.timers[i].start; t.ms = 0; }
  function throttleTrace(){   /* 0 to 128: the source of the throttle trace, the stick unless the model names a pot or a channel */
    const s = M.thrTrace; let v;
    if (s.k === 'ch'){ const l = M.limits[s.n], mx = c1000toRESX(limVal(l, 'max', S.curFm)), mn = c1000toRESX(limVal(l, 'min', S.curFm)), d = mx - mn;
      v = l.revert ? i16(-S.out[s.n] + mx) : i16(S.out[s.n] - mn); if (d !== 0 && d !== 2048) v = i16(tr((v * 2048) / d)); if (v < 0) v = 0; }
    else v = RESX + (s.k === 'pot' ? S.cal[4 + s.n] : S.cal[MODE_LUT[Math.min(M.stickMode, 3)][2]]);
    return v >> 4;
  }
  function evalTimers(thr){
    M.timers.forEach((m, i) => {
      if (!m.mode) return; const t = S.tst[i], MD = TIMER_MODES[m.mode];
      if (t.state === 0 && MD !== 'THR_START' && MD !== 'START'){ t.state = 1; t.cnt = 0; t.sum = 0; }
      if (MD === 'THR_REL'){ t.cnt = u16(t.cnt + 1); t.sum = u16(t.sum + thr); }
      if (++t.ms < 100) return; if (t.val === 8388607 || t.val === -8388608) return; t.ms -= 100;
      let v = t.val; if (m.start) v = m.start - v;
      const on = getSwitch(m.sw), begin = () => { t.state = 1; t.cnt = 0; t.sum = 0; };
      if (MD === 'START'){ if (on && t.state === 0) begin(); if (t.state !== 0) v++; }
      else if (on){
        if (MD === 'ON') v++;
        else if (MD === 'THR'){ if (thr) v++; }
        else if (MD === 'THR_REL'){ if (tr(t.sum / t.cnt) >= 128){ v++; t.sum = u16(t.sum - 128 * t.cnt); } t.cnt = 0; }
        else if (MD === 'THR_START'){ if (thr > 13 && t.state === 0) begin(); if (t.state !== 0) v++; }
      }
      if (t.state === 1){ if (m.start && v >= m.start){ sound('timerEnd', [[BF + 150, 300, 20, NOW, 0]], {n:i, file:'timovr' + (i + 1)}); t.state = 2; } }
      else if (t.state === 2 && v >= m.start + 60) t.state = 3;
      if (m.start) v = m.start - v;
      if (v === t.val) return; t.val = v; if (t.state !== 1) return;
      if (m.countdown && m.start) countdown(m, i, v);
      if (m.minute && (m.elapsed ? m.start - v : v) % 60 === 0) sound('minute', [], {n:i, min:tr((m.elapsed ? m.start - v : v) / 60)}, true);
    });
  }
  function countdown(m, i, v){   /* audioTimerCountdown: 1 beeps, 2 voice */
    const f = BF + 150, go = (l, fl) => sound('countdown', [[f, l, 20, fl, 0]], {n:i, v}, true);
    if (m.countdown === 1){ if (v === 0) go(300, NOW); else if (v > 0 && v <= m.from) go(100, NOW); else if (v === 30) go(120, 2); else if (v === 20) go(120, 1); else if (v === 10) go(120, NOW); }
    else if (m.countdown === 2 && v >= 0 && v <= m.from){ const n = m.elapsed ? m.start - v : v; if (n < 60) sound('countdown', [], {n:i, v, say:n}, true); }
  }
  function flightReset(){   /* Reset › Flight: timers (not those kept until a manual reset), logical switches */
    M.timers.forEach((m, i) => { if (m.keep !== 2) timerReset(i); }); S.firstRun = false; S.quiet = S.clock; S.flightReset = false;
    S.lsw.forEach(a => a.forEach(c => { c.state = false; c.lastValue = CS_INIT; c.timerState = 0; c.timer = 0; c.deltaTimer = 0; }));
  }
  /* ----- trim buttons ----- */
  function keyInput(k){   /* Key::input(), every 10 ms: 0, 'first', 'rept' (keys.cpp) */
    let evt = '';
    k.vals = ((k.vals << 1) | (k.on ? 1 : 0)) & 0xff; k.cnt = (k.cnt + 1) & 0xff;
    if ((k.state || k.killed) && k.vals === 0){ evt = k.killed ? '' : 'brk'; k.state = 0; k.cnt = 0; k.killed = false; return evt; }
    if (k.killed) return '';
    if (k.state === 0){ if (k.vals === KEY_FILTER){ k.state = 97; k.cnt = 0; } }
    else if (k.state === 97){ evt = 'first'; k.state = 95; k.cnt = 0; }
    else if (k.state === 95){ if (k.cnt === 32) evt = 'long'; if (k.cnt === 40){ k.state = 16; k.cnt = 0; } }
    else if (k.state === 98){ if (k.cnt >= 64){ k.state = 8; k.cnt = 0; } }
    else {
      if (k.state > 1 && k.cnt >= 48){ k.state >>= 1; k.cnt = 0; }
      if ((k.cnt & (k.state - 1)) === 0) evt = 'rept';
    }
    return evt;
  }
  function pollTrims(){   /* in the order of the hardware buttons: the last event of a cycle is the one the radio keeps */
    const lut = MODE_LUT[Math.min(M.stickMode, 3)];
    for (let p = 0; p < S.tkeys.length; p++){ const h = p >> 1, i = (h < 4 ? lut[h] : h) * 2 + (p & 1), e = keyInput(S.tkeys[i]); if (e) S.trimEvt = {i, e}; }
  }
  const thrTrimIdx = () => M.thrTrimSw === 0 ? 2 : M.thrTrimSw === 2 ? 0 : M.thrTrimSw;   /* getThrottleStickTrimSource */
  function checkTrims(){
    const ev = S.trimEvt; S.trimEvt = null;
    if (!ev || (ev.e !== 'first' && ev.e !== 'rept')) return;
    const key = S.tkeys[ev.i], idx = ev.i >> 1, up = ev.i & 1, mode = M.fms[S.curFm].trims[idx].mode, g = S.trimGvar[idx];
    let phase, before, thro = false;
    if (g >= 0){ phase = gvFm(S.curFm, g); before = S.gvVal[phase][g]; }
    else { phase = S.curFm; before = getTrimValue(phase, idx); thro = M.thrTrim && idx === thrTrimIdx(); }
    const inc = M.trimInc + 1;
    let v = inc === -1 ? Math.min(32, tr(Math.abs(before) / 4) + 1) : 1 << inc;
    if (thro) v = 4;
    if (g >= 0) v = mode === TRIM_3POS ? RESX : 1;
    let after = i16(up ? before + v : before - v);
    if (!thro && before !== 0 && mode !== TRIM_3POS && ((!(after < 0) === (before < 0)) || after === 0)){ after = 0; sound('trimMid', [[1920, 80, 20, NOW, 0]], {n:idx, file:'midtrim'}); key.state = 98; key.cnt = 0; }
    let press = true;
    const kill = (top) => { press = false; sound(top ? 'trimMax' : 'trimMin', [[top ? 128 * 8 + 1920 : -128 * 8 + 1920, 80, 20, NOW, 0]], {n:idx, file:top ? 'maxtrim' : 'mintrim'}); if (key.state) key.killed = true; };
    if (g >= 0){
      const lo = -GVAR_MAX + M.gvars[g].min, hi = GVAR_MAX - M.gvars[g].max;
      if (after < lo){ after = lo; kill(false); } else if (after > hi){ after = hi; kill(true); }
      setGv(g, after, S.curFm);
    } else {
      const hi = M.extendedTrims ? 512 : 128, lo = -hi;
      /* from EdgeTX 2.12.6 on: with extended trims, the button held also stops at the normal limit; pressed again, it goes on */
      if (M.extendedTrims && M.trimStop && ((before < 128 && after >= 128) || (before > -128 && after <= -128)) && key.state) key.killed = true;
      if (before >= lo && after <= lo) kill(false); else if (before <= hi && after >= hi) kill(true);
      after = lim(lo, after, hi); if (!setTrimValue(phase, idx, after)) return;
    }
    if (press) sound('trim', [[lim(-128, after, 128) * 8 + 1920, 40, 20, NOW, 0]], {n:idx, v:after});
  }
  function setTrimValue(phase, idx, trim){   /* the trim moved in a flight mode changes the trim that mode uses */
    for (let k = 0; k < MAX_FM; k++){
      const t = M.fms[phase].trims[idx];
      if (t.mode === TRIM_NONE || t.mode === TRIM_3POS) return false;
      const p = t.mode >> 1;
      if (p === phase || phase === 0){ S.trimVal[phase][idx] = trim; break; }
      else if (t.mode % 2 === 0) phase = p;
      else { S.trimVal[phase][idx] = lim(-512, trim - getTrimValue(p, idx), 512); break; }
    }
    return true;
  }
  /* ----- outputs ----- */
  function limVal(l, which, fm){
    const LSTD = 1000, LEXT = 1500, f = l[which];
    const gvPrec1 = (gv, neg, mn, mx) => { const g = M.gvars[gv]; let v = gvValue(gv, fm) * (g.prec === 0 ? 10 : 1); if (neg) v = -v; return lim(mn, v, mx); };
    /* getGVarFieldValuePrec1(val, min, max): limited to min * 10 .. max * 10 (so up to 1500 % with a large GV, as the radio) */
    if (f.gv != null) return which === 'offset' ? gvPrec1(f.gv, f.neg, -LSTD * 10, LSTD * 10) : gvPrec1(f.gv, f.neg, -LEXT * 10, LEXT * 10);
    return which === 'max' ? f.num + LSTD : which === 'min' ? f.num - LSTD : f.num;
  }
  function applyLimits(ch, val){
    if (S.safety[ch] !== OVERRIDE_UNDEF) return c100toRESX(S.safety[ch]);
    const l = M.limits[ch];
    if (l.curve){ if (l.curve > 0) val = 256 * customCurve(tr(val / 256), l.curve - 1); else val = 256 * customCurve(tr(-val / 256), -l.curve - 1); }
    let ofs = c1000toRESX(limVal(l, 'offset', S.curFm)); const p = c1000toRESX(limVal(l, 'max', S.curFm)), n = c1000toRESX(limVal(l, 'min', S.curFm));
    if (ofs > p) ofs = p; if (ofs < n) ofs = n;
    val = lim(-RESX * 256, val, RESX * 256);
    if (val){
      const tmp = l.sym ? (val > 0 ? p : -n) : (val > 0 ? p - ofs : -n + ofs);
      val = i32(val * tmp);
      const t2 = (val + (val < 0 ? (1 << 17) - 1 : (1 << 17))) >> 18;
      ofs += t2;
    }
    if (ofs > p) ofs = p; if (ofs < n) ofs = n;
    if (l.revert) ofs = -ofs;
    return i16(ofs);
  }
  /* ----- evalMixes ----- */
  function evalMixes(tick){
    const fm = getFlightMode();
    if (S.lastFm !== fm){
      if (S.lastFm === 255) S.fpAct[fm] = MAX_ACT;
      else {
        const fadeTime = Math.max(M.fms[S.lastFm].fadeOut, M.fms[fm].fadeIn), mask = (1 << S.lastFm) + (1 << fm);
        if (fadeTime){ S.fade |= mask; S.delta = u16(tr(tr(MAX_ACT / 10) / fadeTime)); }
        else { S.fade &= ~mask; S.fpAct[S.lastFm] = 0; S.fpAct[fm] = MAX_ACT; }
        S.lsw[fm] = S.lsw[S.lastFm].map(c => Object.assign({}, c));   /* logicalSwitchesCopyState */
      }
      S.lastFm = fm; S.fmT = S.clock + 1;
    }
    if (S.fmT > 0 && S.clock + 1 > S.fmT + 15 + M.switchesDelay){ S.fmT = 0; S.fmHeard = fm; }   /* flightModeTransitionLast */
    let weight = 0; const sum = new Array(NUM_CH).fill(0);
    if (S.fade){
      for (let p = 0; p < MAX_FM; p++){
        if (S.fade & (1 << p)){
          S.curFm = p;
          evalFlightModeMixes(p === fm, p === fm ? tick : 0);
          for (let i = 0; i < NUM_CH; i++) sum[i] += lim(-0x6fff, S.chans[i] >> 4, 0x6fff) * S.fpAct[p];
          weight += S.fpAct[p];
        }
      }
      S.curFm = fm;
    } else { S.curFm = fm; evalFlightModeMixes(true, tick); }
    if (tick){
      if (feature(M.gfFlag)) evalFunctions(M.gfs, 'radio'); else { S.sfActive.radio = 0n; S.lastT.radio = {}; }
      if (feature(M.sfFlag)) evalFunctions(M.sfs, 'model'); else { S.sfActive.model = 0n; S.lastT.model = {}; }
      if (!feature(M.gfFlag) && !feature(M.sfFlag)) S.safety.fill(OVERRIDE_UNDEF);
    }
    for (let i = 0; i < NUM_CH; i++){
      const q = S.fade ? i32(tr(sum[i] / weight) << 4) : S.chans[i];
      S.exChans[i] = tr(q / 256);
      S.out[i] = applyLimits(i, q);
    }
    if (tick && S.fade){
      const td = u16(S.delta * tick);
      for (let p = 0; p < MAX_FM; p++){
        const mk = 1 << p; if (!(S.fade & mk)) continue;
        if (p === fm){ if (MAX_ACT - S.fpAct[p] > td) S.fpAct[p] += td; else { S.fpAct[p] = MAX_ACT; S.fade -= mk; } }
        else { if (S.fpAct[p] > td) S.fpAct[p] -= td; else { S.fpAct[p] = 0; S.fade -= mk; } }
      }
    }
  }
  /* ----- public ----- */
  function step(n){
    for (let k = 0; k < (n || 1); k++){
      S.tmr = u16(S.tmr + 1); S.clock++; if (S.stream) S.lost = 1; else if (S.lost) S.lost++; pollTrims(); readSwitches(!S.firstRun); evalMixes(1);
      evalTimers(throttleTrace());   /* doMixerPeriodicUpdates() */
      if (++S.ticks % 10 === 0) timerTick();
      { let q = 0; for (const v of S.ana) q += (v + 1024) >> 7; S.hw.forEach((v, i) => { q += M.isFs[i] ? (S.cfs[i] ? 4 : -4) : 4 * v; }); for (const t of S.tkeys) q += t.on ? 8 : 0; if (Math.abs(q - S.moved) > 1){ S.moved = q; S.idle = 0; } }
      if (S.ticks % 100 === 0){ S.idle++; S.sec++; for (let w = 0; w < 3; w++) if ((S.warn & (1 << w)) && (S.sec & 3) === w) sound('mixWarn', [[BF + 1440 + 120 * w, 48, 32, w, 0]], {n:w + 1, file:'mixwarn' + (w + 1), by:S.warnBy.filter(i => M.mixes[i].mixWarn === w + 1).map(i => [M.mixes[i].dest + 1, M.mixes[i].name])}); }
      checkTrims(); S.firstRun = true; if (S.flightReset) flightReset();
    }
  }
  /* ----- a copy of the whole state, to try something and come back; the state carried over when the model changes ----- */
  const obj = (x) => x !== null && typeof x === 'object';
  function copy(x){
    if (!obj(x)) return x;
    if (Array.isArray(x)){ const n = x.length, r = new Array(n); for (let i = 0; i < n; i++) r[i] = obj(x[i]) ? copy(x[i]) : x[i]; return r; }
    const r = {}; for (const k in x) r[k] = obj(x[k]) ? copy(x[k]) : x[k]; return r;
  }
  /* d becomes as s, in the objects it already has: ten times faster than a copy, for a search that comes back hundreds of times */
  function put(d, s){
    if (Array.isArray(s)){ const n = s.length; if (d.length !== n) d.length = n; for (let i = 0; i < n; i++) d[i] = into(d[i], s[i]); return d; }
    if ('deltaTimer' in s){ d.state = s.state; d.lastValue = s.lastValue; d.timerState = s.timerState; d.timer = s.timer; d.deltaTimer = s.deltaTimer; return d; }   /* 576 of them: the logical switches of the 9 flight modes */
    for (const k in d) if (!(k in s)) delete d[k]; for (const k in s) d[k] = into(d[k], s[k]); return d;
  }
  const into = (d, s) => !obj(s) ? s : obj(d) && Array.isArray(d) === Array.isArray(s) ? put(d, s) : copy(s);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  /* another version of the same model, changed while the radio is on: the controls stay where they are; a logical
     switch, a trim, a global variable or a mix line keeps its state when its own settings did not change */
  function adopt(sim){
    const P = sim.model, s = sim.save();
    for (let k = 0; k < 4; k++) S.ana[k] = s.ana[k];
    M.pots.forEach((n, i) => { const j = P.pots.indexOf(n); if (j >= 0) S.ana[4 + i] = s.ana[4 + j]; });
    M.swNames.forEach((n, i) => { const j = P.swNames.indexOf(n); if (j < 0) return;
      if (M.isFs[i]){ if (P.isFs[j]) S.cfs[i] = s.cfs[j]; } else if (M.swType[i] === P.swType[j]){ S.hw[i] = s.hw[j]; S.swPos[i] = s.swPos[j]; } });
    S.stream = s.stream; S.lost = s.lost; S.teleV = copy(s.teleV || {}); S.tkeys = copy(s.tkeys); S.tmr = s.tmr; S.ticks = s.ticks; S.clock = s.clock; S.sec = s.sec; S.idle = s.idle; S.moved = s.moved; S.centre = s.centre; S.quiet = s.quiet; S.fmT = s.fmT; S.fmHeard = s.fmHeard; S.beeps = copy(s.beeps);
    M.timers.forEach((t, i) => { if (same(t, P.timers[i])) S.tst[i] = copy(s.tst[i]); });
    for (const [L, k, Q] of [[M.sfs, 'model', P.sfs], [M.gfs, 'radio', P.gfs]]) L.forEach(f => { const q = Q.find(x => x.i === f.i); if (q && same(f, q) && s.lastT[k][f.i]) S.lastT[k][f.i] = s.lastT[k][f.i]; });
    M.fms.forEach((f, i) => { f.trims.forEach((t, k) => { if (same(t, P.fms[i].trims[k])) S.trimVal[i][k] = s.trimVal[i][k]; }); f.gv.forEach((v, g) => { if (v === P.fms[i].gv[g]) S.gvVal[i][g] = s.gvVal[i][g]; }); });
    const def = (l) => Object.assign({}, l, {lsState:0});
    M.ls.forEach((l, i) => { if (P.ls[i] && l.func !== 'FUNC_NONE' && same(def(l), def(P.ls[i]))) for (let f = 0; f < MAX_FM; f++) S.lsw[f][i] = copy(s.lsw[f][i]); });
    M.mixes.forEach((x, i) => { if (P.mixes[i] && same(x, P.mixes[i])){ S.mixState[i] = copy(s.mixState[i]); S.act[i] = s.act[i]; } });
    S.curFm = s.curFm; S.lastFm = 255; S.fade = 0; S.fpAct.fill(0);
    readSwitches(true); evalMixes(1);
  }
  function luaRead(){ const v = S.luaBuf[S.luaR]; if (v){ S.luaBuf[S.luaR] = 0; S.luaR = (S.luaR + 1) % 8; } return v; }
  reset();
  return {
    model:M, reset, step, adopt,
    save(){ return copy(S); }, restore(s){ put(S, s); },
    /* the beeps since the last call: [{id, t, tones, n, …}], in the order of the radio */
    takeBeeps(){ const b = S.beeps; S.beeps = []; return b; },
    timer(i){ return S.tst[i].val; },
    /* the special functions whose switch is on now (index in M.sfs) */
    sfOn(){ return feature(M.sfFlag) ? M.sfs.map(f => !!f.sw && f.active !== 0 && getSwitch(f.sw)) : M.sfs.map(() => false); },
    /* the same for the global functions of the radio (index in M.gfs); which of the two lists are in use */
    gfOn(){ return feature(M.gfFlag) ? M.gfs.map(f => !!f.sw && f.active !== 0 && getSwitch(f.sw)) : M.gfs.map(() => false); },
    sfEnabled(){ return {model:!!feature(M.sfFlag), radio:!!feature(M.gfFlag)}; },
    /* Lua setStickySwitch(i, on), i from 0: false = written, true = buffer full (as the firmware) */
    setStickySwitch(i, on){ const v = (1 << 6) | (on ? 1 << 7 : 0) | (i & 0x3f); if (!S.luaBuf[S.luaW]){ S.luaBuf[S.luaW] = v; S.luaW = (S.luaW + 1) % 8; return false; } return true; },
    /* Lua model.setGlobalVariable(g, fm, v): the value of a flight mode (ignored outside -1024..1024) */
    /* Lua model.getGlobalVariable(g, fm): the value of that mode (following its link) */
    getGlobalVariable(g, fm){ return S.gvVal[gvFm(fm, g)][g]; },
    setGlobalVariable(g, fm, v){ if (fm >= 0 && fm < MAX_FM && g >= 0 && g < NUM_GV && v >= -GVAR_MAX && v <= GVAR_MAX) S.gvVal[gvFm(fm, g)][g] = v; },   /* setGVarValue: follows the link to another mode */
    analog(i){ return S.ana[i]; },
    /* what a mix script gives (script and output, from 0), kept from one cycle to the next as on the radio; what an input is worth; a source as a script reads it */
    setLua(i, j, v){ S.luaMix[i * 6 + j] = v; }, input(i){ return S.anas[i] || 0; }, source(x){ return value(M.srcOf(x)); }, on(x){ return getSwitch(M.swOf(x)); }, ownTrim(fm, i){ return S.trimVal[fm][i]; },
    setAnalog(i, v){ S.ana[i] = lim(-1024, Math.round(v), 1024); },
    setStick(name, v){ const k = STICKS.indexOf(name); if (k >= 0) S.ana[MODE_LUT[Math.min(M.stickMode, 3)][k]] = lim(-1024, Math.round(v), 1024); },
    stickIndex(name){ const k = STICKS.indexOf(name); return k < 0 ? -1 : MODE_LUT[Math.min(M.stickMode, 3)][k]; },
    /* a telemetry link for the test: on or not, and the raw values of the sensors ({'tele(n)': value}) */
    setTele(on, v){ S.stream = !!on; if (v) S.teleV = Object.assign({}, S.teleV, v); }, tele(){ return {on:!!S.stream, v:Object.assign({}, S.teleV)}; },
    setPot(i, v){ S.ana[4 + i] = lim(-1024, Math.round(v), 1024); },
    setSwitch(i, pos){ S.hw[i] = pos; },           /* pos 0 up, 1 middle, 2 down */
    setFs(i, on){ S.cfs[i] = !!on; },
    /* a finger on a button of the radio: its group follows (evalFunctionSwitches): the others go off, and in a group « always on » the button cannot go off */
    pressFs(i, on){ const g = (M.fsStart[i] || {}).group || 0; if (!on && M.groupOn[g]) return; S.cfs[i] = !!on; if (g && on) M.fsStart.forEach((x, j) => { if (j !== i && x && x.group === g) S.cfs[j] = false; }); },
    setTrim:setTrimValue,
    /* a trim button: idx 0..7 (Rud, Ele, Thr, Ail, T5…), up: plus; held until set to false */
    setTrimKey(idx, up, on){ S.tkeys[idx * 2 + (up ? 1 : 0)].on = !!on; },
    trimKey(idx, up){ return S.tkeys[idx * 2 + (up ? 1 : 0)].on; },
    trimValue(fm, idx){ return getTrimValue(fm, idx); },
    /* what a trim does now: {mode:'off'|'3pos'|'gv'|'trim', v, max, fm, gv} */
    trimState(idx){ const f = S.curFm, m = M.fms[f].trims[idx].mode, g = S.trimGvar[idx];
      if (g >= 0) return {mode:'gv', gv:g, v:gvValue(g, f), max:GVAR_MAX};
      if (m === TRIM_NONE) return {mode:'off', v:0, max:128}; if (m === TRIM_3POS) return {mode:'3pos', v:0, max:128};
      return {mode:'trim', v:getTrimValue(f, idx), max:M.extendedTrims ? 512 : 128}; },
    state(){ const fm = getFlightMode(); return {fm, out:S.out.slice(), ls:S.lsw[S.curFm].map(c => c.state), gv:M.gvars.map((g, i) => gvValue(i, fm)), hw:S.hw.slice(), ana:S.ana.slice(), cfs:S.cfs.slice()}; }
  };
}

return {TRIM_KEYS, SOUNDS, create, load, lswTimerValue, timerValue2lsw};
})();
if (typeof module !== 'undefined') module.exports = MODELSIM;
