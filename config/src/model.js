/* ===== MODEL: the EdgeTX model file (/MODELS/*.yml) seen from EdgeTX Switcher Config =====
   Reads the settings the script depends on, works out what the model needs for the open configuration, and
   applies those changes line by line: everything else in the file stays exactly as it was (order, spacing,
   values). Never changes what the editor did not create, except the few settings the script itself requires
   (SW1..SW6 type and LED colour control, trims used to turn pages), each listed before writing. ===== */
const MODEL = (() => {
'use strict';
/* EdgeTX versions whose model format this editor writes */
const SUPPORTED = ['2.10', '2.11', '2.12'];
const IND = 3;                                       /* EdgeTX writes 3 spaces per level */
const STICKS = {RUD:0, ELE:1, THR:2, AIL:3};
const TRIMPOS = [[3, 3, 0, 0], [2, 1, 2, 1], [1, 2, 1, 2], [0, 0, 3, 3]];   /* Tn -> stick, by mode 1..4 (as swlib) */
const TRIM_OFF = '31';
/* order of the top-level keys in EdgeTX model files: a missing block goes at its usual place */
const ORDER = ['semver', 'header', 'timers', 'telemetryProtocol', 'thrTrim', 'noGlobalFunctions', 'displayTrims', 'ignoreSensorIds', 'trimInc', 'disableThrottleWarning', 'displayChecklist', 'extendedLimits', 'extendedTrims', 'throttleReversed', 'enableCustomThrottleWarning', 'disableTelemetryWarning', 'showInstanceIds', 'checklistInteractive', 'customThrottleWarningPosition', 'beepANACenter', 'mixData', 'limitData', 'expoData', 'curves', 'points', 'logicalSw', 'customFn', 'swashR', 'flightModeData', 'thrTraceSrc', 'switchWarning', 'gvars', 'varioData', 'rssiSource', 'rfAlarms', 'thrTrimSw', 'potsWarnMode', 'jitterFilter', 'moduleData', 'failsafeChannels', 'trainerData', 'scriptsData', 'inputNames', 'potsWarnEnabled', 'potsWarnPosition', 'telemetrySensors', 'usbJoystickExtMode', 'screenData', 'topbarData', 'topbarWidgetWidth', 'view', 'modelRegistrationID', 'customSwitches', 'cfsGroupOn'];

/* ---------- a tree over the lines: every key knows where its block starts and ends ---------- */
function split(text){
  const eol = /\r\n/.test(text) ? '\r\n' : '\n';
  const L = String(text).split(/\r?\n/);
  const last = L.length && L[L.length - 1] === '' ? L.pop() : null;
  const m = /^( +)\S/m.exec(text);                 /* 3 on the radio, 2 when Companion has written the file */
  return {L, eol, endEol:last !== null, ind:m ? m[1].length : IND};
}
function join(f){ return f.L.join(f.eol) + (f.endEol ? f.eol : ''); }
function tree(L){
  const root = {key:'', ind:-1, line:-1, end:L.length, kids:new Map(), val:null};
  const stack = [root];
  for (let i = 0; i < L.length; i++){
    const raw = L[i]; if (!raw.trim() || /^\s*#/.test(raw)) continue;
    const ind = raw.length - raw.trimStart().length, s = raw.trim();
    while (stack.length > 1 && ind <= stack[stack.length - 1].ind){ stack.pop().end = i; }
    if (s === '-' || s.startsWith('- ')){ const n = {key:'-', ind, line:i, end:L.length, kids:new Map(), val:null, seq:true}; const p = stack[stack.length - 1]; (p.items || (p.items = [])).push(n); stack.push(n); continue; }
    const m = /^("[^"]*"|[^:]+?)\s*:(?:\s(.*))?$/.exec(s); if (!m) continue;
    const key = m[1].replace(/^"|"$/g, ''), v = (m[2] || '').trim();
    const n = {key, ind, line:i, end:L.length, kids:new Map(), val:v === '' ? null : v};
    stack[stack.length - 1].kids.set(key, n);
    if (v === '') stack.push(n);
  }
  while (stack.length > 1) stack.pop().end = L.length;
  /* a block ends after its last non-empty line */
  const fix = (n) => { for (const k of n.kids.values()) fix(k); if (n.items) n.items.forEach(fix); if (n.line >= 0){ let e = n.end; while (e - 1 > n.line && !L[e - 1].trim()) e--; n.end = e; } };
  fix(root);
  return root;
}
const unq = v => v == null ? null : String(v).replace(/^"(.*)"$/, '$1');
function node(root, path){ let n = root; for (const k of path){ n = n && n.kids.get(String(k)); if (!n) return null; } return n; }
function val(root, path){ const n = node(root, path); return n ? unq(n.val) : null; }

/* ---------- reading ---------- */
function read(text){
  const f = split(text), r = tree(f.L), o = {semver:val(r, ['semver']) || '', name:val(r, ['header', 'name']) || '', ls:{}, cf:{}, csw:{}, fm:{}, ok:r.kids.size > 0};
  const sub = (n) => { const x = {}; if (n) for (const [k, c] of n.kids) x[k] = c.kids.size ? sub(c) : unq(c.val); return x; };
  const ls = node(r, ['logicalSw']); if (ls) for (const [k, c] of ls.kids) o.ls[+k] = sub(c);
  const cf = node(r, ['customFn']); if (cf) for (const [k, c] of cf.kids) o.cf[+k] = sub(c);
  const cs = node(r, ['customSwitches']); if (cs) for (const [k, c] of cs.kids) o.csw[k] = sub(c);
  const fm = node(r, ['flightModeData']); if (fm) for (const [k, c] of fm.kids) o.fm[+k] = sub(c);
  o.tel = {}; const te = node(r, ['telemetrySensors']); if (te) for (const [k, c] of te.kids) o.tel[+k] = sub(c);
  o.mod = {}; const md = node(r, ['moduleData']); if (md) for (const [k, c] of md.kids) o.mod[+k] = sub(c);
  o.scr = {}; const sc = node(r, ['screenData']); if (sc) for (const [k, c] of sc.kids) o.scr[+k] = sub(c);
  o.sww = {}; const ww = node(r, ['switchWarning']); if (ww) for (const [k, c] of ww.kids) o.sww[k] = unq((c.kids.get('pos') || {}).val) || '';
  o.view = val(r, ['view']); o.sfFlag = val(r, ['modelSFDisabled']) || 'GLOBAL';
  o.barZ = {}; const bz = node(r, ['topbarData', 'zones']); if (bz) for (const [k, c] of bz.kids) o.barZ[+k] = unq((c.kids.get('widgetName') || {}).val) || '';
  o.barW = {}; const bw = node(r, ['topbarWidgetWidth']); if (bw) for (const [k, c] of bw.kids) o.barW[+k] = +unq((c.kids.get('val') || {}).val) || 0;
  return o;
}
const minor = v => { const m = /^(\d+)\.(\d+)/.exec(String(v || '')); return m ? m[1] + '.' + m[2] : ''; };
function supported(semver){ return SUPPORTED.includes(minor(semver)); }

/* ---------- what the configuration needs ---------- */
const up = s => String(s || '').trim().toUpperCase();
function needs(cfg, U, radioYml){
  const g = k => up(U.gval(cfg, k));
  const six = up(U.gval(cfg, 'SIXPOS')), noSw = !!six && six !== 'OFF' && six !== 'NONE';   /* 6-position selector: no SW1..SW6 */
  const sws = noSw ? [] : String(U.gval(cfg, 'BUTTONS') || 'SW1 SW2 SW3 SW4 SW5 SW6').split(/\s+/).filter(x => /^SW[1-6]$/i.test(x)).map(x => x.toUpperCase());
  const ls = new Set();
  const secs = [...cfg.pages, cfg.footer].filter(Boolean);
  for (const sec of secs) for (const b of Object.values(sec.btn || {})) if (b && b.kind === 'def') for (const o of b.outs || []){ const m = /^L(\d{1,2})$/.exec(o); if (m && +m[1] >= 1 && +m[1] <= 64) ls.add(+m[1]); }
  const lock = /^L(\d{1,2})$/.exec(g('LOCK_TOUCH')), armed = !!g('LOCK_ARMED');
  /* trims given to EdgeTX Switcher in the file (page turning, Footer menu): they must not trim anything. A trim
     that no line names is never touched: it belongs to the pilot. The list is cut as the script cuts it (swlib.lua:
     commas or spaces), and without a line there is no trim (AUTO is written, never assumed) */
  const trims = new Set(); let trimUnknown = '';
  const mode = radioYml ? (parseInt(val(tree(split(radioYml).L), ['stickMode']), 10) + 1) : NaN;
  const lists = [g('PAGE_PREV'), g('PAGE_NEXT'), cfg.footer && cfg.footer.kv && cfg.footer.kv.SWITCH ? up(cfg.footer.kv.SWITCH.v) : ''];
  for (let k = 0; k < lists.length; k++){
    for (const it of lists[k].split(/[,\s]+/).filter(Boolean).map(x => x.replace(/^!/, ''))){
      let m;
      if ((it === 'AUTO' && k < 2) || (m = /^T([1-4])[-+]$/.exec(it))){
        const n = it === 'AUTO' ? 1 : +m[1];
        if (mode >= 1 && mode <= 4) trims.add(TRIMPOS[n - 1][mode - 1]); else trimUnknown = it;
      } else if ((m = /^(RUD|ELE|THR|AIL)[-+]$/.exec(it))) trims.add(STICKS[m[1]]);
    }
  }
  /* sensors the telemetry confirmation reads, once per name (a channel without any test asks nothing) */
  const sens = new Set(); if (cfg.tele) for (const w of cfg.tele.rows || []) if (w.src && (w.vals || []).some(v => { const x = U.telTest(v.test); return x && x.op; })) sens.add(w.src);
  return {sens:[...sens], sws, ls:[...ls].sort((a, b) => a - b), lock:lock && armed ? +lock[1] : 0, trims:[...trims].sort(), trimUnknown, touch:g('TOUCH') === 'ON', mute:!!g('MUTE')};
}

/* ---------- the plan: changes (each applied separately) and problems (nothing written for them) ---------- */
/* owned = {ls:[1-based numbers], cf:[0-based indices]} : what this editor created in this model before */
function plan(cfg, U, text, o){
  o = o || {};
  const y = read(text), nd = needs(cfg, U, o.radioYml), owned = o.owned || {ls:[], cf:[]};
  const changes = [], issues = [];
  if (!y.ok){ issues.push({sev:'error', id:'notModel'}); return {changes, issues, y, nd}; }
  if (!supported(y.semver)){ issues.push({sev:'error', id:'version', v:y.semver || '?'}); return {changes, issues, y, nd}; }
  /* SW1..SW6: 2POS, no EdgeTX group, LED colours driven by the script */
  for (const sw of nd.sws){
    const c = y.csw[sw], set = [];
    if (!c) set.push(['name', '""'], ['type', '2POS'], ['group', '0'], ['start', 'START_PREVIOUS'], ['state', '0'], ['onColorLuaOverride', 'ON'], ['offColorLuaOverride', 'ON']);
    else {
      if (c.type !== '2POS') set.push(['type', '2POS']);
      if (c.group !== undefined && c.group !== '0') set.push(['group', '0']);
      if (c.onColorLuaOverride !== 'ON') set.push(['onColorLuaOverride', 'ON']);
      if (c.offColorLuaOverride !== 'ON') set.push(['offColorLuaOverride', 'ON']);
    }
    if (set.length) changes.push({id:'sw', sw, add:!c, was:c ? {type:c.type, group:c.group} : null, set:set.map(([k, v]) => ({path:['customSwitches', sw, k], v}))});
  }
  /* a new model of EdgeTX checks the position of SW1..SW6 at each start (model_init.cpp): the script puts back the state of the
     buttons, so the radio would stop on this warning */
  const sww = nd.sws.filter(k => y.sww[k] && y.sww[k] !== 'none'); if (sww.length) changes.push({id:'swWarn', list:sww, set:sww.map(k => ({path:['switchWarning', k, 'pos'], v:'none'}))});
  /* logical switches: outputs (Sticky, persistent) and the lock (Sticky, not persistent) */
  const lsWant = nd.ls.map(n => ({n, persist:'1', role:'out'})).concat(nd.lock ? [{n:nd.lock, persist:'0', role:'lock'}] : []);
  for (const w of lsWant){
    const i = w.n - 1, c = y.ls[i], mine = owned.ls.includes(w.n);
    if (!c){
      changes.push({id:'lsAdd', n:w.n, role:w.role, own:{ls:w.n}, set:[['func', 'FUNC_STICKY'], ['def', '"NONE,NONE"'], ['andsw', '"NONE"'], ['lsPersist', w.persist], ['lsState', '0'], ['delay', '0'], ['duration', '0']].map(([k, v]) => ({path:['logicalSw', String(i), k], v}))});
      continue;
    }
    if (c.func !== 'FUNC_STICKY'){ issues.push({sev:'error', id:'lsOther', n:w.n, func:String(c.func || '').replace(/^FUNC_/, ''), role:w.role}); continue; }
    if (c.lsPersist !== w.persist){
      if (mine || w.role === 'lock') changes.push({id:'lsPersist', n:w.n, role:w.role, set:[{path:['logicalSw', String(i), 'lsPersist'], v:w.persist}]});
      else issues.push({sev:'warn', id:'lsPersistHand', n:w.n, persist:w.persist});
    }
  }
  /* special functions: start the script; cut the touch screen when locked */
  const cfs = Object.entries(y.cf);
  const free = () => { for (let i = 0; i < 64; i++) if (!y.cf[i] && !changes.some(c => c.cf === i)) return i; return -1; };
  const mine = cfs.filter(([, c]) => c.func === 'PLAY_SCRIPT' && /^swpage(,|$)/i.test(c.def || '')), runs = ([, c]) => c.swtch === 'ON' && !/^swpage,0/i.test(c.def || '');
  if (!mine.length){
    const i = free(); if (i < 0) issues.push({sev:'error', id:'cfFull'});
    else changes.push({id:'cfScript', cf:i, own:{cf:i}, set:[['swtch', '"ON"'], ['func', 'PLAY_SCRIPT'], ['def', '"swpage,1,On"']].map(([k, v]) => ({path:['customFn', String(i), k], v}))});
  } else if (!mine.some(runs)){
    /* there, but switched off or tied to a switch: the script would not run ("name,enabled,repeat": edgetx functions, yaml_datastructs_funcs.cpp) */
    const i = +mine[0][0]; changes.push({id:'cfScriptOn', cf:i, set:[{path:['customFn', String(i), 'swtch'], v:'"ON"'}, {path:['customFn', String(i), 'def'], v:'"swpage,1,On"'}]});
  }
  /* special functions switched off for this model, or for the whole radio: nothing would start (edgetx.cpp, FEATURE_ENABLED) */
  const radioOff = [o.radioYml, o.radioThere].some(x => x && /^modelSFDisabled:[ \t]*1/m.test(x));
  if (y.sfFlag === 'OFF' || (y.sfFlag === 'GLOBAL' && radioOff)) changes.push({id:'sfOn', set:[{path:['modelSFDisabled'], v:'ON'}]});
  if (nd.lock){
    const want = 'L' + nd.lock;
    const has = cfs.filter(([, c]) => c.func === 'DISABLE_TOUCH' && c.swtch === want), live = ([, c]) => !/^0/.test(c.def || '1');
    if (has.length && !has.some(live)) changes.push({id:'cfTouchOn', cf:+has[0][0], n:nd.lock, set:[{path:['customFn', has[0][0], 'def'], v:'"1"'}]});
    else if (!has.length){
      const i = free(); if (i < 0) issues.push({sev:'error', id:'cfFull'});
      else changes.push({id:'cfTouch', cf:i, n:nd.lock, own:{cf:i}, set:[['swtch', '"' + want + '"'], ['func', 'DISABLE_TOUCH'], ['def', '"1"']].map(([k, v]) => ({path:['customFn', String(i), k], v}))});
    }
  }
  /* trims given to EdgeTX Switcher: off in every flight mode (they would trim the stick at each press) */
  if (nd.trimUnknown) issues.push({sev:'warn', id:'trimMode', v:nd.trimUnknown});
  const fms = (Object.keys(y.fm).length ? Object.keys(y.fm) : ['0']).sort((a, b) => a - b); if (!fms.includes('0')) fms.unshift('0');
  for (const s of nd.trims){ const off = new Set(); for (const fm of fms){
    const t = y.fm[fm] && y.fm[fm].trim && y.fm[fm].trim[s];
    /* a mode that takes the trim of another one, itself off, trims nothing: left as it is (getTrimValue, flightmodes.cpp) */
    const trims = (f, n) => { const q = y.fm[f] && y.fm[f].trim && y.fm[f].trim[s], m = off.has(f) ? 31 : +(q && q.mode) || 0; if (m === 31 || m === 18) return false; return +f === 0 || (m >> 1) === +f || m % 2 === 1 || n > 9 ? true : trims(String(m >> 1), n + 1); };
    if (trims(fm, 0)){ off.add(fm); changes.push({id:'trim', stick:s, fm:+fm, set:[{path:['flightModeData', fm, 'trim', String(s), 'mode'], v:TRIM_OFF}].concat(t ? [] : [{path:['flightModeData', fm, 'trim', String(s), 'value'], v:'0', before:'mode'}])}); }
  } }
  /* sensor of the flight mode, read to confirm the state of the drone: added as the firmware creates it when it
     discovers it (crossfire.cpp: frame 0x21, instance 0, text). Another sensor is only asked for */
  const known = Object.values(y.tel).map(x => String(x.label || '')), crsf = Object.values(y.mod).some(m => m && /CROSSFIRE|ELRS|MULTIMODULE_ELRS/i.test(m.type || ''));
  for (const s of nd.sens) if (!known.includes(s)){
    let i = -1; for (let k = 0; k < 60 && i < 0; k++) if (!y.tel[k] && !changes.some(c => c.sen === k)) i = k;
    if (s === 'FM' && crsf && i >= 0) changes.push({id:'senFM', sen:i, set:[[['id1', 'id'], '33'], [['id2', 'instance'], '0'], [['label'], '"FM"'], [['subId'], '0'], [['type'], 'TYPE_CUSTOM'], [['unit'], '42'], [['prec'], '0'], [['autoOffset'], '0'], [['filter'], '0'], [['logs'], '1'], [['persistent'], '0'], [['onlyPositive'], '0'], [['cfg', 'param'], '0']].map(([k, v]) => ({path:['telemetrySensors', String(i)].concat(k), v}))});
    else issues.push({sev:'warn', id:'noSensor', v:s});
  }
  /* the view showing the widget: the widget needs the whole zone EdgeTX gives under the top bar (layout 1 x 1, top bar
     on, flight mode, sliders and trims off: layout.cpp getMainZone), or the whole screen in touch mode (App mode) */
  const scr = Object.entries(y.scr).find(([, c]) => c && c.layoutData && c.layoutData.zones && c.layoutData.zones['0'] && c.layoutData.zones['0'].widgetName === 'SwPage');
  const idx = Object.keys(y.scr).map(Number), next = idx.length ? Math.max(...idx) + 1 : 0; let place = null;
  if (!scr && next >= 10) issues.push({sev:'error', id:'noScreen'});   /* MAX_CUSTOM_SCREENS */
  else if (!scr){
    /* no screen has the widget: one more is added, after the others or at the place the pilot gives it (o.at, from 1): those that follow go
       one further, as they are, and the special functions that show one of them by its number follow. The radio opens on the first
       screen: that of the pilot, unless the buttons come first (EdgeTX then opens on the last one shown) */
    const at = Math.min(next, Math.max(0, (o.at || next + 1) - 1)), b = ['screenData', String(at)], set = [{path:b.concat('LayoutId'), v:nd.touch ? 'Layout1x1AM' : 'Layout1x1'}, {path:b.concat('layoutData', 'zones', '0', 'widgetName'), v:'"SwPage"'}];
    if (!nd.touch) ['1', '0', '0', '0', '0'].forEach((v, k) => { const p = b.concat('layoutData', 'options', String(k)); set.push({path:p.concat('type'), v:'Bool'}, {path:p.concat('value', 'boolValue'), v}); });
    if (y.view !== '0') set.push({path:['view'], v:'0'});
    changes.push({id:'screenAdd', n:at + 1, total:next + 1, opens:at === 0, touch:nd.touch, shift:at < next ? at : null, set});
    place = {at:at + 1, total:next + 1, others:Object.keys(y.scr).map(Number).sort((a, c) => a - c).map(k => Object.values((((y.scr[k] || {}).layoutData || {}).zones) || {}).map(z => z.widgetName).filter(Boolean))};
    if (at < next) for (const [k, c] of cfs){ const m = c.func === 'SET_SCREEN' ? /^(\d+)(,.*)?$/.exec(c.def || '') : null; if (m && +m[1] > at) changes.push({id:'sfScreen', cf:+k, a:+m[1], b:+m[1] + 1, set:[{path:['customFn', k, 'def'], v:'"' + (+m[1] + 1) + (m[2] || '') + '"'}]}); }
  }
  else {
    const [i, c] = scr, set = [], opt = (c.layoutData.options || {});
    /* the widget accepts both (main.lua: zone of 1 x 1 under the top bar, or the whole screen): without touch mode,
       App mode set on the radio is kept */
    if (nd.touch){ if (c.LayoutId !== 'Layout1x1AM') set.push({path:['screenData', i, 'LayoutId'], v:'Layout1x1AM'}); }
    else if (c.LayoutId !== 'Layout1x1AM'){
      if (c.LayoutId !== 'Layout1x1') set.push({path:['screenData', i, 'LayoutId'], v:'Layout1x1'});
      [['0', '1'], ['1', '0'], ['2', '0'], ['3', '0']].forEach(([k, v]) => {
        const x = opt[k];
        if (!x || x.type !== 'Bool') set.push({path:['screenData', i, 'layoutData', 'options', k, 'type'], v:'Bool'});
        if (!x || !x.value || x.value.boolValue !== v) set.push({path:['screenData', i, 'layoutData', 'options', k, 'value', 'boolValue'], v});
      });
    }
    if (set.length) changes.push({id:'screen', n:+i + 1, touch:nd.touch, was:c.LayoutId, set});
  }
  /* the indicators of EdgeTX Switcher in the top bar of EdgeTX: the page (SwPgNum) and, when a switch cuts the announcements,
     AUDIO ON / OFF (SwAudio). Asked for with the screen, unless the pilot says no (o.bar); one place of the bar each.
     o.auto: nobody to ask, so only what has room */
  const bar = nd.touch ? null : barOf(y, o.units);
  if (bar){
    const has = (re) => bar.zones.some(z => re.test(z.name)), first = changes.some(c => c.id === 'screenAdd'), ask = o.bar || {page:first, audio:first};
    bar.page = {can:!has(/^SwPgNum$/i)}; bar.audio = {can:nd.mute && !has(/^(Sw)?Audio/i)};
    for (const k of ['page', 'audio']) bar[k].on = bar[k].can && !!ask[k];
    bar.gone = []; bar.short = bar.need() > bar.free;
    if (bar.short && !o.auto) for (const z of bar.zones) if ((o.drop || []).includes(z.i) && z.name && !z.own){ bar.gone.push({i:z.i, name:z.name}); z.name = ''; bar.free += z.w; }
    if (o.auto && bar.need() > bar.free) bar.audio.on = false;
    if (o.auto && bar.need() > bar.free) bar.page.on = false;
    bar.ok = bar.need() <= bar.free;
    const put = [bar.page.on ? 'SwPgNum' : '', bar.audio.on ? 'SwAudio' : ''].filter(Boolean);
    if (put.length && bar.ok){ bar.out = barPlace(bar.zones, put); changes.push({id:'bar', page:bar.page.on, audio:bar.audio.on, gone:bar.gone.map(z => z.name), set:[], bar:{zones:bar.out, widths:bar.widths}}); }
  }
  return {changes, issues, y, nd, bar, place};
}
/* the top bar as EdgeTX shares it: `units` places, each zone takes one or more (topbar.cpp, screen_user_interface.cpp).
   A model never opened on a radio has no width: EdgeTX then gives one place to each, and fills the last three itself
   (storage_common.cpp: Internal GPS on some radios, Radio Info, Date Time) */
function barOf(y, units){
  if (!units || minor(y.semver) !== '2.12') return null;
  const zones = [], widths = +y.barW[0] > 0, name = (i) => (y.barZ[i] === '---' ? '' : y.barZ[i] || '');
  if (widths){ for (let i = 0, n = 0; i < units && y.barW[i] > 0 && n < units; i++){ const w = Math.min(y.barW[i], units - n); zones.push({i, w, name:name(i)}); n += w; }
    for (let r = units - zones.reduce((n, z) => n + z.w, 0); r > 0; r--) zones.push({i:null, w:1, name:''}); }
  else for (let i = 0; i < units; i++){ const own = i >= units - 3 && !name(i); zones.push({i, w:1, name:own ? ['Internal GPS', 'Radio Info', 'Date Time'][i - units + 3] : name(i), own}); }
  const b = {units, zones, widths, free:zones.reduce((n, z) => n + (z.name ? 0 : z.w), 0)}; b.need = () => (b.page.on ? 1 : 0) + (b.audio.on ? 1 : 0); return b;
}
/* names: from the right to the left, one place each; a wide free zone gives one of its places */
function barPlace(zones, names){
  const z = zones.map(x => Object.assign({}, x));
  for (const n of names){
    let k = z.length - 1; while (z[k].name) k--;
    if (z[k].w > 1){ z[k].w--; z.splice(++k, 0, {i:null, w:1}); }
    z[k].name = n; z[k].put = true;
  }
  return z;
}
/* a place made among the screens: from this one on, each takes the next number */
function shiftScreens(f, at){ const s = node(tree(f.L), ['screenData']); for (const [k, c] of s.kids) if (+k >= at) f.L[c.line] = f.L[c.line].replace(/\d+(?=:)/, String(+k + 1)); }
/* written as EdgeTX does; the lines of the zones that stay are copied as they are */
function writeBar(f, b){
  const I = ' '.repeat(f.ind || IND), old = node(tree(f.L), ['topbarData', 'zones']), z = ['topbarData: ', I + 'zones: '];
  const block = (key, lines) => { const r = tree(f.L), n = node(r, [key]);
    if (n){ f.L.splice(n.line, n.end - n.line, ...lines); return; }
    const k0 = ORDER.indexOf(key), nxt = sibs0(r).find(x => ORDER.indexOf(x.key) > k0); let at = nxt ? nxt.line : f.L.length; while (at > 0 && !f.L[at - 1].trim()) at--; f.L.splice(at, 0, ...lines); };
  b.zones.forEach((x, k) => {
    if (x.put){ z.push(I + I + k + ':', I + I + I + 'widgetName: "' + x.name + '"', I + I + I + 'widgetData: '); return; }
    const s = x.i == null || !old || !x.name ? null : old.kids.get(String(x.i)); if (s && s.end > s.line + 1) z.push(I + I + k + ':', ...f.L.slice(s.line + 1, s.end));
  });
  block('topbarData', z);
  if (b.widths) block('topbarWidgetWidth', ['topbarWidgetWidth: ', ...b.zones.flatMap((x, k) => [I + k + ':', I + I + 'val: ' + x.w])]);
}
const linesOf = (text, path) => { const f = split(text), n = node(tree(f.L), path); return n ? f.L.slice(n.line + 1, n.end).join('\n') : ''; };

/* ---------- applying: set one value, creating the missing parents, keeping everything else ----------
   As EdgeTX writes them: "key: " opens a block, "12:" / "SW1:" (an element) has no space after the colon */
function setPath(f, path, v, before){
  let r = tree(f.L), parent = r;
  for (let d = 0; d < path.length; d++){
    const k = String(path[d]), last = d === path.length - 1;
    let n = parent.kids.get(k);
    if (n){
      if (last){ const raw = f.L[n.line], ind = raw.length - raw.trimStart().length; f.L[n.line] = ' '.repeat(ind) + raw.trim().replace(/:.*$/, ':') + ' ' + v; return; }
      parent = n; continue;
    }
    /* insert the missing key (and the rest of the path) at its place among its siblings */
    const kid = [...parent.kids.values()][0], ind = parent === r ? 0 : kid ? kid.ind : parent.ind + (f.ind || IND);
    const lines = []; let ii = ind;
    for (let e = d; e < path.length; e++){ const kk = String(path[e]); lines.push(' '.repeat(ii) + kk + ':' + (e === path.length - 1 ? ' ' + v : /^(\d+|[A-Z]+\d+)$/.test(kk) ? '' : ' ')); ii += f.ind || IND; }
    let at = parent === r ? f.L.length : parent.end;
    if (parent === r){ const k0 = ORDER.indexOf(k); if (k0 >= 0){ const nxt = sibs0(parent).find(x => ORDER.indexOf(x.key) > k0); if (nxt) at = nxt.line; } }
    const sibs = [...parent.kids.values()];
    if (/^\d+$/.test(k)){ const nxt = sibs.find(s => /^\d+$/.test(s.key) && +s.key > +k); if (nxt) at = nxt.line; }
    else if (before && last){ const b = parent.kids.get(before); if (b) at = b.line; }
    if (parent === r){ while (at > 0 && !f.L[at - 1].trim()) at--; }
    f.L.splice(at, 0, ...lines);
    return;
  }
}
const sibs0 = p => [...p.kids.values()].sort((a, b) => a.line - b.line);
function apply(text, changes){
  const f = split(text);
  for (const c of changes){ if (c.shift != null) shiftScreens(f, c.shift); for (const s of c.set) setPath(f, s.path, s.v, s.before); if (c.bar) writeBar(f, c.bar); }
  return join(f);
}
/* same text once re-read, apart from the changed values: a safety net before writing */
function verify(before, after, changes){
  const a = read(after);
  if (!a.ok || a.semver !== read(before).semver || a.name !== read(before).name) return false;
  const r = tree(split(after).L);
  for (const c of changes) for (const s of c.set){ const n = node(r, s.path); if (!n || String(n.val) !== s.v) return false; }
  for (const c of changes) if (c.id === 'screenAdd') for (const k of Object.keys(read(before).scr)) if (linesOf(before, ['screenData', k]) !== linesOf(after, ['screenData', c.shift != null && +k >= c.shift ? +k + 1 : k])) return false;
  /* the bar: each zone at its place, the widgets of the pilot with their own settings */
  for (const c of changes) if (c.bar) for (let k = 0; k < c.bar.zones.length; k++){ const x = c.bar.zones[k];
    if (c.bar.widths && a.barW[k] !== x.w) return false; if (x.own) continue; if ((a.barZ[k] || '').replace(/^---$/, '') !== x.name) return false;
    if (!x.put && x.name && x.i != null && linesOf(before, ['topbarData', 'zones', x.i]) !== linesOf(after, ['topbarData', 'zones', k])) return false; }
  return true;
}
/* one screen (main view): its layout, and the 5 common options as the firmware writes them (layout.h:
   top bar, flight mode, sliders, trims, mirrored); App mode has no option */
function setScreen(text, i, v){
  const f = split(text), set = [], base = ['screenData', String(i)];
  if (v.layout) set.push({path:base.concat('LayoutId'), v:v.layout});
  if (v.layout !== 'Layout1x1AM') (v.opts || []).forEach((b, k) => { set.push({path:base.concat('layoutData', 'options', String(k), 'type'), v:'Bool'}); set.push({path:base.concat('layoutData', 'options', String(k), 'value', 'boolValue'), v:String(+b ? 1 : 0)}); });
  for (const x of set) setPath(f, x.path, x.v);
  return {text:join(f), set};
}
const api = {barOf, read, plan, apply, verify, needs, supported, SUPPORTED, minor, setScreen};
if (typeof module !== 'undefined') module.exports = api;
return api;
})();
