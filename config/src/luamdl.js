/* The model and the radio as the Lua scripts of EdgeTX see them: the numbers and the names of the sources and of the switches, and what model.get… answers.
   Everything follows EdgeTX 2.12 for the colour radios (dataconstants.h, strhelpers.cpp, lua/api_general.cpp, lua/api_model.cpp) and is compared with it in tools/oracle/lua_api. */
const LUAMDL = (function(){
'use strict';
const C = (n) => String.fromCharCode(n), CH = {RIGHT:C(0x80), LEFT:C(0x81), UP:C(0x82), DOWN:C(0x83), DELTA:C(0x88), STICK:C(0x89), POT:C(0x8a), SLIDER:C(0x8b), SWITCH:C(0x8c), TRIM:C(0x8d), INPUT:C(0x8e), FUNCTION:C(0x8f), CYC:C(0x90), TRAINER:C(0x91), CHANNEL:C(0x92), TELEMETRY:C(0x93), LUA:C(0x94), LS:C(0x95), CURVE:C(0x96)};
/* the names scripts give to the pots and sliders, board by board (util/hw_defs/legacy_names.py) */
const POTS = [[/^(x10|x10express|t16|t18|tx16s|f16|v16)$/, 's1 6pos s2', 'ls rs'], [/^(gx15|tx16smk3|st16|c14|t15h7)$/, 's1 s2', 'ls rs'], [/^x12s$/, 's1 6pos s2', 'ls rs s3 s4'], [/^(t20|t20v2|t22)$/, 's1 s2', 's3 s4 sl sr'], [/^h17$/, 's1 6pos s4', 's2 s3'], [/^t18h7$/, 's1 s2 s3 s4', ''], [/^pl18/, 's1 s2 s3', 'ls rs'], [/^pa01$/, '', 'ls rs']];
function potName(id, board){ const r = POTS.find(x => x[0].test(String(board || '').toLowerCase())) || [0, 's1 s2 s3 s4', 'ls rs'], m = /^(P|SL|EXT)(\d)$/.exec(id); return !m ? String(id).toLowerCase() : m[1] === 'EXT' ? 'ext' + m[2] : r[m[1] === 'P' ? 1 : 2].split(' ')[+m[2] - 1] || id.toLowerCase(); }
/* first number of each family: sources (MIXSRC_…) and positions of switches (SWSRC_…) */
const SRC = {input:1, lua:33, stick:87, pot:91, tilt:107, sm:109, min:115, max:116, cyc:117, trim:120, sw:128, group:148, ls:151, trn:215, ch:231, gvar:263, volt:278, clock:279, gps:280, timer:281, telem:284, end:509};
const SWS = {sw:1, multi:61, trim:157, ls:173, on:237, one:238, fm:239, tele:248, sensor:249, act:324, trn:325, off:326};
const ROWS = [['input', 32, 'Input [I%d]'], ['lua', 54, 'Lua mix output %d'], ['ls', 64, 'Logical switch L%d'], ['trn', 16, 'Trainer input %d'], ['ch', 32, 'Channel CH%d'], ['gvar', 15, 'Global variable %d'], ['telem', 75, 'Telemetry sensor %d'], ['timer', 3, 'Timer %d value [seconds]'], ['cyc', 3, 'Cyclic %d']];
const STICKS = ['Rud', 'Ele', 'Thr', 'Ail'], LONG = ['Rudder', 'Elevator', 'Throttle', 'Aileron'];
const LSF = 'NONE VEQUAL VALMOSTEQUAL VPOS VNEG APOS ANEG AND OR XOR EDGE EQUAL GREATER LESS DIFFEGREATER ADIFFEGREATER TIMER STICKY'.split(' ');
const SFF = 'OVERRIDE_CHANNEL TRAINER INSTANT_TRIM RESET SET_TIMER ADJUST_GVAR VOLUME SET_FAILSAFE RANGECHECK BIND PLAY_SOUND PLAY_TRACK PLAY_VALUE PLAY_SCRIPT BACKGND_MUSIC BACKGND_MUSIC_PAUSE VARIO HAPTIC LOGS BACKLIGHT SCREENSHOT RACING_MODE DISABLE_TOUCH SET_SCREEN DISABLE_AUDIO_AMP RGB_LED PUSH_CUST_SWITCH TEST'.split(' ');
const MODULES = 'NONE PPM XJT_PXX1 ISRM_PXX2 DSM2 CROSSFIRE MULTIMODULE R9M_PXX1 R9M_PXX2 R9M_LITE_PXX1 R9M_LITE_PXX2 GHOST R9M_LITE_PRO_PXX2 SBUS XJT_LITE_PXX2 FLYSKY_AFHDS2A FLYSKY_AFHDS3 LEMON_DSMP'.split(' ');
const SOUNDS = ['Bp1', 'Bp2', 'Bp3', 'Wrn1', 'Wrn2', 'Chee', 'Rata', 'Tick', 'Sirn', 'Ring', 'SciF', 'Robt', 'Chrp', 'Tada', 'Crck', 'Alrm'], GMODE = ['Cst', 'Src', 'SrcRaw', 'GVar', 'IncDec'], FORMULAS = ['ADD', 'AVERAGE', 'MIN', 'MAX', 'MULTIPLY', 'TOTALIZE', 'CELL', 'CONSUMPTION', 'DIST'];
const TRIM_KEYS = ['TrimRudLeft', 'TrimRudRight', 'TrimEleDown', 'TrimEleUp', 'TrimThrDown', 'TrimThrUp', 'TrimAilLeft', 'TrimAilRight', 'TrimT5Down', 'TrimT5Up', 'TrimT6Down', 'TrimT6Up', 'TrimT7Down', 'TrimT7Up', 'TrimT8Down', 'TrimT8Up'];
const YC = () => typeof ETXYAML !== 'undefined' ? ETXYAML : require('./etxyaml.js');
const unq = (v) => v == null ? '' : String(v).trim().replace(/^"([\s\S]*)"$/, '$1'), int = (v) => Math.trunc(+unq(v) || 0), pad = (n) => String(n).padStart(2, '0');
const lswt = (t) => t < 20 ? t - 129 : t < 600 ? Math.trunc(t / 5) - 113 : Math.trunc(t / 10) - 53;

/* m, r: the files of the model and of the radio (YAML objects) · M: the model of the simulator (its switches and pots) · board, trims */
function build(m, r, M, o){
  m = m || {}; r = r || {}; o = o || {}; const trims = o.trims || 4, pots = (M.pots || []).map(p => ({id:p, lua:potName(p, o.board), slider:/^SL/.test(p), cfg:(r.potsConfig || {})[p] || {}})), sw = M.swNames || [], swType = M.swType || [];
  const list = (x) => Array.isArray(x) ? x : Object.keys(x || {}).sort((a, b) => a - b).map(k => x[k]), at = (x, i) => (x || {})[i] || {}, sens = [], cs = m.customSwitches || YC().oldButtons(m), stickName = (i) => unq(at(r.sticksConfig, STICKS[i]).name);
  for (let i = 0; i < 75; i++){ const s = at(m.telemetrySensors, i); sens.push(unq(s.label) ? s : null); }
  const swOwn = (n) => unq(((r.switchConfig || {})[n] || {}).name) || unq((cs[n] || cs[String(+n.slice(2) - 1)] || {}).name), mixes = list(m.mixData).filter(x => unq(x.srcRaw) && unq(x.srcRaw) !== 'NONE').map((x, i) => [x, i]).sort((a, b) => int(a[0].destCh) - int(b[0].destCh) || a[1] - b[1]).map(x => x[0]), expos = list(m.expoData).filter(x => unq(x.srcRaw) && unq(x.srcRaw) !== 'NONE' && int(x.mode));
  const outNames = {}, lsOf = (i) => { const l = at(m.logicalSw, i); return unq(l.func).replace(/^FUNC_/, '') || 'NONE'; };

  /* ----- sources ----- */
  const single = new Map(), byId = new Map(), put = (id, n, d) => { single.set(n, id); byId.set(id, [n, d]); };
  STICKS.forEach((s, i) => put(SRC.stick + i, s.toLowerCase(), LONG[i])); pots.forEach((p, i) => put(SRC.pot + i, p.lua, (p.slider ? 'Slider ' : 'Potentiometer ') + (p.lua === '6pos' ? '6POS' : p.lua.toUpperCase()))); sw.forEach((s, i) => put(SRC.sw + i, s, s));
  for (let i = 0; i < trims; i++) put(SRC.trim + i, 'trim-' + (i < 4 ? STICKS[i].toLowerCase() : 't' + (i + 1)), i < 4 ? LONG[i] + ' trim' : 'Aux trim T' + (i + 1));
  put(SRC.tilt, 'tiltx', 'Tilt X'); put(SRC.tilt + 1, 'tilty', 'Tilt Y'); 'abcdef'.split('').forEach((c, i) => put(SRC.sm + i, 'sm' + c, 'SpaceMouse ' + c.toUpperCase())); put(SRC.min, 'min', 'MIN'); put(SRC.max, 'max', 'MAX'); put(SRC.volt, 'tx-voltage', 'Transmitter battery voltage [volts]'); put(SRC.clock, 'clock', 'RTC clock [minutes from midnight]');
  const row = (id) => ROWS.find(f => id >= SRC[f[0]] && id < SRC[f[0]] + f[1]);   /* a sensor without a name is only known up to the 25th, as in EdgeTX */
  const tail = ['', '-', '+'];
  /* luaFindFieldByName */
  function find(name){
    const n = String(name); if (single.has(n)) return single.get(n); let k = /^s[a-z]$/.test(n) ? sw.indexOf(n.toUpperCase()) : -1; if (k >= 0) return SRC.sw + k;
    const q = /^(input|lua|ls|trn|ch|gvar|telem|timer|cyc)(\d{1,2})/.exec(n), f = q && ROWS.find(x => x[0] === q[1]); if (f && +q[2] >= 1 && +q[2] <= f[1]) return SRC[f[0]] + (f[0] === 'telem' ? 3 * (+q[2] - 1) + (n.slice(-1) === '-' ? 1 : n.slice(-1) === '+' ? 2 : 0) : +q[2] - 1);
    for (let i = 0; i < 75; i++) if (sens[i]){ const l = unq(sens[i].label); for (let j = 0; j < 3; j++) if (n === l + tail[j]) return SRC.telem + 3 * i + j; }
    k = sw.findIndex(s => s.toLowerCase() === n.toLowerCase()); return k >= 0 ? SRC.sw + k : 0;
  }
  /* luaFindFieldById: the name a script gives to it */
  function nameOf(id){
    if (byId.has(id)) return byId.get(id)[0]; if (id >= SRC.telem && id < SRC.end){ const i = (id - SRC.telem) / 3 | 0; if (sens[i]) return unq(sens[i].label) + tail[(id - SRC.telem) % 3]; }
    const f = row(id); if (!f) return ''; const k = id - SRC[f[0]]; return f[0] === 'telem' ? 'telem' + ((k / 3 | 0) + 1) + tail[k % 3] : f[0] + (k + 1);
  }
  const desc = (id, byName) => { if (byId.has(id)) return byId.get(id)[1]; if (id >= SRC.telem && sens[(id - SRC.telem) / 3 | 0]) return ''; const f = row(id); return f ? f[2].replace('%d', (f[0] === 'telem' && !byName ? (id - SRC.telem) / 3 | 0 : id - SRC[f[0]]) + 1) : ''; };
  const unit = (id) => id >= SRC.telem && id < SRC.end ? int(at(m.telemetrySensors, (id - SRC.telem) / 3 | 0).unit) : null;
  /* getSourceString: the name the radio shows; own = false: without the names chosen by the user */
  function label(id, own){
    if (id === 0) return '---';
    if (id < 0) return '-' + label(-id, own); const i = (f) => id - SRC[f], x = (v) => own === false ? '' : unq(v), inn = (f, n) => id >= SRC[f] && id < SRC[f] + n;
    if (inn('input', 32)) return CH.INPUT + (x(at(m.inputNames, i('input')).val) || pad(i('input') + 1));
    if (inn('lua', 54)){ const a = i('lua') / 6 | 0, b = i('lua') % 6, s = at(m.scriptsData, a); return (outNames[a] || [])[b] === undefined ? '' : CH.LUA + (unq(s.name) || a + 1 + '-' + unq(s.file)) + '/' + outNames[a][b]; }
    if (inn('stick', 4)) return CH.STICK + (own === false ? '' : stickName(i('stick'))) + (own !== false && stickName(i('stick')) ? '' : STICKS[i('stick')]);
    if (inn('pot', 16)){ const p = pots[i('pot')]; return p ? (p.slider ? CH.SLIDER : CH.POT) + (x(p.cfg.name) || (p.lua === '6pos' ? '6POS' : p.lua.toUpperCase())) : ''; }
    if (inn('tilt', 2)) return ['TltX', 'TltY'][i('tilt')]; if (id === SRC.min) return CH.FUNCTION + 'MIN'; if (id === SRC.max) return CH.FUNCTION + 'MAX'; if (inn('cyc', 3)) return 'CYC' + (i('cyc') + 1);
    if (inn('trim', 8)){ const k = i('trim'); return CH.TRIM + (k < 4 ? (own === false ? '' : stickName(k)) || STICKS[k] : 'T' + (k + 1)); }
    if (inn('sw', 20)){ const n = sw[i('sw')]; return n ? CH.SWITCH + (own === false ? n : swOwn(n) || n) : ''; } if (inn('group', 3)) return CH.SWITCH + 'GR' + (i('group') + 1); if (inn('ls', 64)) return 'L' + pad(i('ls') + 1); if (inn('trn', 16)) return 'TR' + (i('trn') + 1);
    if (inn('ch', 32)) return x(at(m.limitData, i('ch')).name) || 'CH' + (i('ch') + 1); if (inn('gvar', 15)){ const n = x(at(m.gvars, i('gvar')).name); return 'GV' + (i('gvar') + 1) + (n ? ':' + n : ''); }
    if (id === SRC.volt) return 'Batt'; if (id === SRC.clock) return 'Time'; if (id === SRC.gps) return 'GPS'; if (inn('timer', 3)) return x(at(m.timers, i('timer')).name) || 'Tmr' + (i('timer') + 1);
    if (id >= SRC.telem && id < SRC.end) return CH.TELEMETRY + unq(at(m.telemetrySensors, i('telem') / 3 | 0).label) + tail[i('telem') % 3]; return '';
  }
  /* isSourceAvailable */
  const mixUi = (() => { const v = unq(m.modelCustomScriptsDisabled); return v === 'ON' || (v !== 'OFF' && unq(r.modelCustomScriptsDisabled === undefined ? 1 : r.modelCustomScriptsDisabled) === '0'); })();   /* the menu of the mix scripts switched off: they still run, but their outputs are no longer offered */
  const potThere = (p) => { const t = unq(p.cfg.type); return t !== 'none' && t !== 'NONE'; }, swThere = (i) => !!swType[i] && swType[i] !== 'NONE', lsThere = (i) => lsOf(i) !== 'NONE';
  function there(id0){
    const id = Math.abs(id0), i = (f) => id - SRC[f], inn = (f, n) => id >= SRC[f] && id < SRC[f] + n; if (id === 0) return true;
    if (inn('input', 32)) return expos.some(x => int(x.chn) === i('input')); if (inn('lua', 54)) return mixUi && ((outNames[i('lua') / 6 | 0] || [])[i('lua') % 6]) !== undefined; if (inn('stick', 4)) return true; if (inn('pot', 16)) return !!pots[i('pot')] && potThere(pots[i('pot')]);
    if (inn('tilt', 2)) return true; if (inn('sm', 6)) return false; if (id === SRC.min || id === SRC.max) return true; if (inn('cyc', 3)) return true; if (inn('trim', 8)) return i('trim') < trims; if (inn('sw', 20)) return swThere(i('sw'));
    if (inn('group', 3)) return Object.values(cs).some(c => int(c.group) === i('group') + 1); if (inn('ls', 64)) return lsThere(i('ls')); if (inn('trn', 16)) return true; if (inn('ch', 32)) return mixes.some(x => int(x.destCh) === i('ch')); if (inn('gvar', 15)) return true;
    if (id >= SRC.volt && id <= SRC.gps) return true; if (inn('timer', 3)) return !['', 'OFF'].includes(unq(at(m.timers, i('timer')).mode)); if (id >= SRC.telem && id < SRC.end) return !!sens[i('telem') / 3 | 0]; return false;
  }
  const same = (a, b) => a.toLowerCase() === b.toLowerCase() || (a.charCodeAt(0) >= 0x80 && a.charCodeAt(0) < 0xa0 && a.slice(1).toLowerCase() === b.toLowerCase());
  function srcByLabel(n){ n = String(n); for (let id = 0; id < SRC.end; id++){ if (id >= SRC.pot + pots.length && id < SRC.tilt && !n) return id; const a = label(id, false), b = label(id); if ((a && same(a, n)) || (b && same(b, n))) return id; } return -1; }
  const descOf = (n, id) => /^s[a-z]$/.test(n) && id >= SRC.sw && id < SRC.group ? 'Switch ' + n[1].toUpperCase() : id >= SRC.sw && id < SRC.group && sw[id - SRC.sw] !== n ? 'Switch ' + sw[id - SRC.sw] : desc(id, true);
  /* from the text of the file: SA, P1, ls(1), ch(4), tele(3)… */
  function srcId(s0){
    let s = unq(s0), no = 1, q; if (s[0] === '!' || s[0] === '-'){ no = -1; s = s.slice(1); } let id = 0;
    if ((q = /^I(\d+)$/.exec(s))) id = SRC.input + +q[1]; else if ((q = /^lua\((\d+),(\d+)\)$/.exec(s))) id = SRC.lua + +q[1] * 6 + +q[2]; else if ((q = /^ls\((\d+)\)$/.exec(s))) id = SRC.ls + +q[1] - 1; else if ((q = /^ch\((\d+)\)$/.exec(s))) id = SRC.ch + +q[1]; else if ((q = /^tr\((\d+)\)$/.exec(s))) id = SRC.trn + +q[1];
    else if ((q = /^gv\((\d+)\)$/.exec(s))) id = SRC.gvar + +q[1]; else if ((q = /^GV(\d+)$/.exec(s))) id = SRC.gvar + +q[1] - 1; else if ((q = /^T([1-8])$/.exec(s))) id = SRC.trim + +q[1] - 1; else if ((q = /^Tmr([1-3])$/.exec(s))) id = SRC.timer + +q[1] - 1; else if ((q = /^tele\((-?|\+?)(\d+)\)$/.exec(s))) id = SRC.telem + 3 * +q[2] + (q[1] === '-' ? 1 : q[1] === '+' ? 2 : 0); else if ((q = /^GR(\d)$/.exec(s))) id = SRC.group + +q[1] - 1;
    else if ((q = /^CYC([1-3])$/.exec(s))) id = SRC.cyc + +q[1] - 1; else if (STICKS.includes(s)) id = SRC.stick + STICKS.indexOf(s); else if (sw.includes(s)) id = SRC.sw + sw.indexOf(s); else if (pots.some(p => p.id === s)) id = SRC.pot + pots.findIndex(p => p.id === s); else id = {MIN:SRC.min, MAX:SRC.max, TILT_X:SRC.tilt, TILT_Y:SRC.tilt + 1, TX_VOLTAGE:SRC.volt, TX_TIME:SRC.clock, TX_GPS:SRC.gps}[s] || 0;
    return no * id;
  }
  const num = (v) => { const s = unq(v); if (/^-?\d+$/.test(s) || !s) return +s || 0; const id = srcId(s); return id < 0 ? id - 1024 : id + 1024; };   /* SourceNumVal: a number, or a source from 1024 on */

  /* ----- positions of switches ----- */
  /* the token of the files: SA0, L5, FM2, ON…, « ! » before for « not » */
  function swTok(id0){
    const no = id0 < 0 ? '!' : '', id = Math.abs(id0), i = (f) => id - SWS[f]; let t = '';
    if (id >= SWS.sw && id < SWS.multi){ const n = sw[i('sw') / 3 | 0]; t = n ? n + i('sw') % 3 : ''; } else if (id < SWS.trim && id >= SWS.multi) t = '6P' + (i('multi') / 6 | 0) + i('multi') % 6; else if (id >= SWS.trim && id < SWS.ls) t = TRIM_KEYS[i('trim')]; else if (id >= SWS.ls && id < SWS.on) t = 'L' + (i('ls') + 1);
    else if (id === SWS.on) t = 'ON'; else if (id === SWS.one) t = 'ONE'; else if (id >= SWS.fm && id < SWS.tele) t = 'FM' + i('fm'); else if (id === SWS.tele) t = 'TELEMETRY_STREAMING'; else if (id >= SWS.sensor && id < SWS.act) t = 'T' + (i('sensor') + 1); else if (id === SWS.act) t = 'RADIO_ACTIVITY'; else if (id === SWS.trn) t = 'TRAINER_CONNECTED';
    return t ? no + t : '';
  }
  function swId(s0){
    let s = unq(s0), no = 1, id = 0, q; if (s[0] === '!'){ no = -1; s = s.slice(1); }
    if ((q = /^(S[A-V]|S[W-Z]\d|FL\d)([0-2])$/.exec(s))) id = sw.includes(q[1]) ? SWS.sw + 3 * sw.indexOf(q[1]) + +q[2] : 0; else if ((q = /^6P(\d+)([0-5])$/.exec(s))) id = SWS.multi + 6 * +q[1] + +q[2]; else if ((q = /^TR([1-9])([-+])$/.exec(s))) id = SWS.trim + 2 * (+q[1] - 1) + (q[2] === '+' ? 1 : 0); else if (TRIM_KEYS.includes(s)) id = SWS.trim + TRIM_KEYS.indexOf(s);
    else if ((q = /^L(\d+)$/.exec(s))) id = SWS.ls + +q[1] - 1; else if ((q = /^FM(\d)$/.exec(s))) id = SWS.fm + +q[1]; else if ((q = /^T(\d+)$/.exec(s))) id = SWS.sensor + +q[1] - 1; else id = {ON:SWS.on, ONE:SWS.one, TELEMETRY_STREAMING:SWS.tele, RADIO_ACTIVITY:SWS.act, TRAINER_CONNECTED:SWS.trn}[s] || 0;
    return no * id;
  }
  /* getSwitchPositionName */
  function swLabel(id0, own){
    const no = id0 < 0 ? '!' : '', id = Math.abs(id0), i = (f) => id - SWS[f]; if (!id) return '---'; if (id === SWS.off) return 'OFF'; let t = '';
    if (id < SWS.multi){ const n = sw[i('sw') / 3 | 0]; t = n ? ((own === false ? '' : swOwn(n)) || n) + [CH.UP, '-', CH.DOWN][i('sw') % 3] : ''; } else if (id < SWS.trim){ const p = pots[i('multi') / 6 | 0]; t = p ? (unq(p.cfg.name) || (p.lua === '6pos' ? '6POS' : p.lua.toUpperCase())) + (i('multi') % 6 + 1) : ''; }
    else if (id < SWS.ls){ const k = i('trim') >> 1; t = (k < 4 ? stickName(k) || STICKS[k] : 'T' + (k + 1)) + (i('trim') & 1 ? '+' : '-'); } else if (id < SWS.on) t = 'L' + pad(i('ls') + 1); else t = id === SWS.on ? 'ON' : id === SWS.one ? 'One' : id < SWS.tele ? 'FM' + i('fm') : id === SWS.tele ? 'Tele' : id === SWS.act ? 'Act' : id === SWS.trn ? 'Trn' : id < SWS.act ? unq(at(m.telemetrySensors, i('sensor')).label) : '';
    return t ? no + t : '';
  }
  function swThereId(id0){
    const id = Math.abs(id0), i = (f) => id - SWS[f]; if (id0 < 0 && (id === SWS.on || id === SWS.one)) return false; if (id < 1 || id >= SWS.off) return id === 0;
    if (id < SWS.multi){ const k = i('sw') / 3 | 0; return !!sw[k] && swThere(k) && (i('sw') % 3 !== 1 || swType[k] === '3POS'); } if (id < SWS.trim){ const p = pots[i('multi') / 6 | 0]; return !!p && (/multipos/i.test(unq(p.cfg.type)) || p.lua === '6pos' && !unq(p.cfg.type)); }
    if (id < SWS.ls) return i('trim') >> 1 < trims; if (id < SWS.on) return lsThere(i('ls')); if (id >= SWS.fm && id < SWS.tele) return i('fm') === 0 || swId(at(m.flightModeData, i('fm')).swtch) !== 0; if (id >= SWS.sensor && id < SWS.act) return !!sens[i('sensor')]; return true;
  }
  function swByLabel(n0){
    let n = String(n0), no = 1; if (n[0] === '!'){ no = -1; n = n.slice(1); } const q = n.toLowerCase(); if (q === '---') return 0; if (!q) return no * (SWS.sensor + sens.findIndex(s => !s));
    for (let id = 1; id < SWS.off; id++) if (swLabel(id, false).toLowerCase() === q || swLabel(id).toLowerCase() === q) return no * id; return /^[1-6]$/.test(q) && pots.length < 16 ? no * (SWS.multi + 6 * pots.length + +q - 1) : null;   /* the pots the radio does not have carry no name but their position */
  }

  /* ----- model.get… ----- */
  const bits = (s) => { let b = 0; unq(s).split('').forEach((c, i) => { if (c === '1') b |= 1 << i; }); return b; }, yes = (v) => unq(v) === '1', cv = (c) => c || {}, inp = (n) => expos.filter(x => int(x.chn) === n), mx = (n) => mixes.filter(x => int(x.destCh) === n), n = (v) => Math.trunc(+v || 0);
  const pts = []; for (const k of Object.keys(m.points || {})) pts[+k] = int((m.points[k] || {}).val !== undefined ? m.points[k].val : m.points[k]);
  const raw = {
    getInfo:() => ({name:unq((m.header || {}).name), extendedLimits:yes(m.extendedLimits), jitterFilter:{GLOBAL:0, OFF:1, ON:2}[unq(m.jitterFilter)] || 0, bitmap:unq((m.header || {}).bitmap), labels:unq((m.header || {}).labels), filename:o.fname || 'model1.yml'}),
    getInputsCount:(c) => inp(n(c)).length, getMixesCount:(c) => mx(n(c)).length,
    getInput:(c, i) => { const x = inp(n(c))[n(i)]; return x ? {name:unq(x.name), inputName:unq(at(m.inputNames, n(c)).val), source:srcId(x.srcRaw), scale:int(x.scale), weight:num(x.weight), offset:num(x.offset), switch:swId(x.swtch), curveType:int(cv(x.curve).type), curveValue:num(cv(x.curve).value), trimSource:-int(x.trimSource), side:int(x.mode), flightModes:bits(x.flightModes)} : null; },
    getMix:(c, i) => { const x = mx(n(c))[n(i)]; return x ? {name:unq(x.name), source:srcId(x.srcRaw), weight:num(x.weight), offset:num(x.offset), switch:swId(x.swtch), curveType:int(cv(x.curve).type), curveValue:num(cv(x.curve).value), multiplex:Math.max(0, ['ADD', 'MUL', 'REPL'].indexOf(unq(x.mltpx))), flightModes:bits(x.flightModes), carryTrim:int(x.carryTrim) !== 0, mixWarn:int(x.mixWarn), delayPrec:int(x.delayPrec), delayUp:int(x.delayUp), delayDown:int(x.delayDown), speedPrec:int(x.speedPrec), speedUp:int(x.speedUp), speedDown:int(x.speedDown)} : null; },
    getLogicalSwitch:(i) => { const k = n(i); if (k < 0 || k > 63) return null; const l = at(m.logicalSw, k), f = lsOf(k), p = unq(l.def).split(','); let v1 = 0, v2 = 0, v3 = 0; if (['AND', 'OR', 'XOR', 'STICKY'].includes(f)){ v1 = swId(p[0]); v2 = swId(p[1]); } else if (f === 'EDGE'){ v1 = swId(p[0]); v2 = lswt(+p[1] || 0); v3 = p[2] === '<' ? -1 : p[2] === '-' ? 0 : lswt(+p[2] || 0) - v2; }
      else if (['EQUAL', 'GREATER', 'LESS'].includes(f)){ v1 = srcId(p[0]); v2 = srcId(p[1]); } else if (f === 'TIMER'){ v1 = lswt(+p[0] || 0); v2 = lswt(+p[1] || 0); } else if (f !== 'NONE'){ v1 = srcId(p[0]); v2 = int(p[1]); }
      return {func:Math.max(0, LSF.indexOf(f)), v1, v2, v3, and:swId(l.andsw), delay:int(l.delay), duration:int(l.duration), state:f === 'STICKY' && o.lsState ? !!o.lsState(k) : yes(l.lsState), persistent:yes(l.lsPersist)}; },
    getCustomFunction:(i) => { const k = n(i); if (k < 0 || k > 63) return null; const x = at(m.customFn, k), f = unq(x.func), z = YC().cfDef(f, x.def), p = z.p, s = swId(x.swtch), r = {switch:s, func:s || f ? Math.max(0, SFF.indexOf(f)) : 0}; let value = 0, mode = 0, param = 0;
      if (['PLAY_TRACK', 'BACKGND_MUSIC', 'PLAY_SCRIPT', 'RGB_LED'].includes(f)) r.name = p[0]; else { if (f === 'OVERRIDE_CHANNEL'){ param = int(p[0]); value = int(p[1]); } else if (f === 'TRAINER') param = p[0] === 'sticks' ? 0 : p[0] === 'chans' ? 5 : STICKS.indexOf(p[0]) + 1; else if (f === 'RESET') value = {Tmr1:0, Tmr2:1, Tmr3:2, All:3, Tele:4, Trims:5}[p[0]]; else if (['VOLUME', 'BACKLIGHT', 'PLAY_VALUE'].includes(f)) value = srcId(p[0]); else if (f === 'PLAY_SOUND') value = Math.max(0, SOUNDS.indexOf(p[0]));
        else if (f === 'SET_TIMER'){ param = int(p[0].slice(-1)) - 1; value = int(p[1]); } else if (f === 'SET_FAILSAFE') value = p[0] === 'Ext' ? 1 : 0; else if (['SET_SCREEN', 'HAPTIC', 'LOGS'].includes(f)) value = int(p[0]); else if (f === 'PUSH_CUST_SWITCH'){ param = int(p[0]); value = int(p[1]); } else if (f === 'ADJUST_GVAR'){ param = int(p[0]); mode = Math.max(0, GMODE.indexOf(p[1])); value = mode === 0 || mode === 4 ? int(p[2]) : mode === 3 ? srcId(p[2]) - SRC.gvar : srcId(p[2]); }
        if (value === undefined) value = 6 + int(p[0]); Object.assign(r, {value, mode, param}); }
      const w = z.repeat, play = f === 'PLAY_SCRIPT' || f === 'RGB_LED'; return Object.assign(r, {active:(s || f) && z.active ? 1 : 0, repetition:play ? (w === '1x' ? 1 : 0) : w === null || w === '1x' ? 0 : w === '!1x' ? -1 : int(w)}); },
    getOutput:(c) => { const k = n(c); if (k < 0 || k > 31) return null; const l = at(m.limitData, k), g = (v) => { const q = /^(-?)GV(\d+)$/.exec(unq(v)), z = q ? (q[1] ? -1024 - +q[2] : 1023 + +q[2]) : int(v); return ((z + 1024) & 2047) - 1024; }, r = {name:unq(l.name), min:g(l.min) - 1000, max:g(l.max) + 1000, offset:g(l.offset), ppmCenter:int(l.ppmCenter), symetrical:int(l.symetrical), revert:int(l.revert)}; if (int(l.curve)) r.curve = int(l.curve) - 1; return r; },
    getCurve:(c) => { const k = n(c); if (k < 0 || k > 31) return null; let off = 0; for (let i = 0; i < k; i++){ const h = at(m.curves, i), q = 5 + int(h.points); off += int(h.type) ? 2 * q - 2 : q; } const h = at(m.curves, k), q = 5 + int(h.points), y = []; for (let i = 0; i < q; i++) y.push(pts[off + i] || 0); const r = {name:unq(h.name), type:int(h.type), smooth:yes(h.smooth), points:q, y}; if (r.type){ r.x = [-100]; for (let i = 0; i < q - 2; i++) r.x.push(pts[off + q + i] || 0); r.x.push(100); } return r; },
    getFlightMode:(c) => { const k = n(c); if (k < 0 || k > 8) return null; const f = at(m.flightModeData, k), v = [], d = []; for (let i = 0; i < trims; i++){ const t = at(f.trim, i); v.push(o.trim ? o.trim(k, i) : int(t.value)); d.push(int(t.mode)); } return {name:unq(f.name), switch:swId(f.swtch), fadeIn:int(f.fadeIn), fadeOut:int(f.fadeOut), trimsValues:v, trimsModes:d}; },
    getSensor:(c) => { const k = n(c); if (k < 0 || k > 74) return null; const s = at(m.telemetrySensors, k), calc = unq(s.type) === 'TYPE_CALCULATED', r = {type:calc ? 1 : 0, name:unq(s.label), unit:int(s.unit), prec:int(s.prec)}; if (calc) r.formula = Math.max(0, FORMULAS.indexOf(unq((s.id2 || {}).formula || (s.id2 || {}).instance).replace(/^FORMULA_/, ''))); else { r.id = int((s.id1 || {}).id); r.instance = int((s.id2 || {}).instance); } return r; },
    getModule:(c) => { const k = n(c); if (k < 0 || k > 1) return null; const x = at(m.moduleData, k), t = Math.max(0, MODULES.indexOf(unq(x.type).replace(/^TYPE_/, ''))), r = {subType:int(x.subType), modelId:int((at((m.header || {}).modelId, k) || {}).val), firstChannel:int(x.channelsStart), channelsCount:x.channelsCount === undefined ? 8 : int(x.channelsCount), Type:t}; if (t === 6){ const q = (x.mod || {}).multi || {}; const st = unq(x.subType).split(','); r.protocol = int(st[0]) + (st.length > 1 ? 0 : int(q.rfProtocol)) + 1; r.subProtocol = r.subType = int(st[1]); r.channelsOrder = -1; } if (t === 17) r.channelsOrder = -1; return r; },
    getSwashRing:() => { const s = m.swashR || {}; return {type:Math.max(0, ['NONE', '120', '120X', '140', '90'].indexOf(unq(s.type).replace(/^TYPE_/, ''))), value:int(s.value), collectiveSource:srcId(s.collectiveSource) & 255, aileronSource:srcId(s.aileronSource) & 255, elevatorSource:srcId(s.elevatorSource) & 255, collectiveWeight:int(s.collectiveWeight), aileronWeight:int(s.aileronWeight), elevatorWeight:int(s.elevatorWeight)}; },
    getTimer:(i) => { const k = n(i); if (k < 0 || k > 2) return null; const t = at(m.timers, k); return {mode:Math.max(0, ['OFF', 'ON', 'START', 'THR', 'THR_REL', 'THR_START'].indexOf(unq(t.mode))), start:int(t.start), value:o.timer ? o.timer(k) : int(t.value), countdownBeep:int(t.countdownBeep), minuteBeep:yes(t.minuteBeep), persistent:int(t.persistent), name:unq(t.name), showElapsed:yes(t.showElapsed), switch:swId(t.swtch), countdownStart:int(t.countdownStart), extraHaptic:int(t.extraHaptic)}; },
    getGlobalVariableDetails:(i) => { const k = n(i); if (k < 0 || k > 14) return null; const g = at(m.gvars, k); return {name:unq(g.name), min:int(g.min) - 1024, max:1024 - int(g.max), prec:int(g.prec), unit:int(g.unit), popup:yes(g.popup)}; }
  };
  const lang = unq(r.uiLanguage).toUpperCase().slice(0, 2) || 'EN', dec = (v) => ({f:Math.fround(Math.round(v) * Math.fround(.1))});
  const general = () => ({battWarn:dec(int(r.vBatWarn)), battMin:dec(int(r.vBatMin)), battMax:dec(int(r.vBatMax)), imperial:int(r.imperial), language:lang, voice:unq(r.ttsLanguage) || 'en', gtimer:int(r.globalTimer)});
  const fsw = (id) => { const k = id - SRC.sw; return k >= 0 && k < sw.length ? {type:Math.max(0, ['NONE', 'TOGGLE', '2POS', '3POS'].indexOf(swType[k])), isCustomisableSwitch:!!(M.isFs || [])[k], name:swOwn(sw[k]) || sw[k]} : null; };
  return {find, nameOf, desc, descOf, unit, label, there, srcByLabel, srcId, swTok, swId, swLabel, swThere:swThereId, swByLabel, model:raw, general, switchInfo:fsw, outs:(i, names) => { outNames[i] = names; }, sens:sens.map(s => s ? {label:unq(s.label), unit:int(s.unit), prec:int(s.prec)} : null), sw, swType, trims, isFloat:(id) => id === SRC.volt || (id >= SRC.gvar && id < SRC.gvar + 15 && int(at(m.gvars, id - SRC.gvar).prec) > 0) || (id >= SRC.telem && id < SRC.end && int(at(m.telemetrySensors, (id - SRC.telem) / 3 | 0).prec) > 0), fmName:(k) => unq(at(m.flightModeData, k).name)};
}
return {build, potName, CH, SRC, SWS};
})();
if (typeof module !== 'undefined') module.exports = LUAMDL;
