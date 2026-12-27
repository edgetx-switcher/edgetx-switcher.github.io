/* ===== PROFILES: ready-made configurations (quad, whoop, plane, glider, heli...) =====
   A profile lists pages of buttons. Built on the example file of the language (general settings, Footer menu,
   comments), with the pilot's answers: model name, arming channel (lock), and outputs numbered so that they do
   not take what the EdgeTX model already uses. Groups of choices drive one global variable (one value per
   button, to send on an AUX channel with a mix); single buttons drive a logical switch.
   Never on a soft button: arming, throttle cut / hold (they stay on physical switches). ===== */
const PROFILES = (() => {
'use strict';
/* a page: [name, items]; an item: {g:'RADIO', b:[[text, colour, value]...]} or {s:'EXCLUSIVE', b:[text, colour]} (a button on its own: on / off) */
const R = (b) => ({g:'RADIO', b});
const X = (text, col) => ({s:'EXCLUSIVE', b:[text, col]});
const V3 = [-100, 0, 100], V2 = [-100, 100], V4 = [-100, -33, 33, 100];
const tri = (a, b, c, cols) => R([[a, cols[0], V3[0]], [b, cols[1], V3[1]], [c, cols[2], V3[2]]]);
const GAR = ['GREEN', 'AMBER', 'RED'];
/* ArduPilot: six flight modes on one channel, centre of each PWM band (1165 ... 1815 us) */
const AP6 = [-67, -41, -15, 11, 37, 63];
const LIST = [
  {id:'quad', fr:'Quad FPV (Betaflight)', en:'FPV quad (Betaflight)', pages:[
    ['MODES', [tri('ANGLE', 'HORIZON', 'ACRO', GAR), tri('RATE_1', 'RATE_2', 'RATE_3', ['BLUE', 'CYAN', 'PURPLE'])]],
    ['OPTIONS', [X('BEEPER', 'YELLOW'), X('TURTLE', 'RED'), X('AIRMODE', 'ORANGE'), tri('VTX_LOW', 'VTX_MID', 'VTX_HIGH', ['GREEN', 'AMBER', 'RED'])]]]},
  {id:'whoop', fr:'Tinywhoop (Betaflight)', en:'Tinywhoop (Betaflight)', pages:[
    ['MODES', [tri('ANGLE', 'HORIZON', 'ACRO', GAR), tri('PID_1', 'PID_2', 'PID_3', ['RED', 'AMBER', 'GREEN'])]],
    ['LEDS', [tri('LED_ON', 'LED_BLNK', 'LED_OFF', ['GREEN', 'AMBER', 'RED']), X('BEEPER', 'YELLOW'), X('TURTLE', 'RED'), X('AIRMODE', 'ORANGE')]]]},
  {id:'cine', fr:'Cinewhoop (Betaflight)', en:'Cinewhoop (Betaflight)', pages:[
    ['MODES', [tri('ANGLE', 'HORIZON', 'ACRO', GAR), R([['RATE_LOW', 'BLUE', -100], ['RATE_HI', 'PURPLE', 100]]), X('BEEPER', 'YELLOW')]],
    ['CAMERA', [X('REC', 'RED'), X('TURTLE', 'RED'), X('PITMODE', 'BLUE'), tri('VTX_LOW', 'VTX_MID', 'VTX_HIGH', ['GREEN', 'AMBER', 'RED'])]]]},
  {id:'lr', fr:'Longue portée GPS (Betaflight)', en:'GPS long range (Betaflight)', pages:[
    ['MODES', [R([['ANGLE', 'GREEN', -100], ['ACRO', 'RED', 100]]), X('GPS_RESC', 'RED'), X('BEEPER', 'YELLOW'), X('PITMODE', 'BLUE'), X('LED', 'WHITE')]],
    ['VTX', [R([['VTX_25', 'GREEN', -100], ['VTX_200', 'AMBER', -33], ['VTX_600', 'ORANGE', 33], ['VTX_1W', 'RED', 100]]), X('OSD_2', 'CYAN')]]]},
  {id:'inavplane', fr:'Avion INAV', en:'INAV plane', pages:[
    ['MODES', [tri('MANUAL', 'ANGLE', 'HORIZON', ['RED', 'GREEN', 'AMBER']), X('RTH', 'RED'), X('LOITER', 'BLUE'), X('CRUISE', 'CYAN')]],
    ['OPTIONS', [X('LAUNCH', 'ORANGE'), X('BEEPER', 'YELLOW'), X('FAILSAFE', 'RED'), X('CAM', 'WHITE')]]]},
  {id:'inavwing', fr:'Aile volante INAV', en:'INAV flying wing', pages:[
    ['MODES', [tri('MANUAL', 'ANGLE', 'ACRO', ['RED', 'GREEN', 'AMBER']), X('RTH', 'RED'), X('LOITER', 'BLUE'), X('AUTOLNCH', 'ORANGE')]],
    ['OPTIONS', [X('CRUISE', 'CYAN'), X('BEEPER', 'YELLOW'), X('CAM', 'WHITE'), X('TRIM', 'PURPLE')]]]},
  {id:'ardu', fr:'Drone ArduPilot (6 modes de vol)', en:'ArduPilot drone (6 flight modes)', pages:[
    ['MODES', [R([['STAB', 'GREEN', AP6[0]], ['ALT_HOLD', 'GREEN', AP6[1]], ['LOITER', 'BLUE', AP6[2]], ['POSHOLD', 'BLUE', AP6[3]], ['RTL', 'RED', AP6[4]], ['LAND', 'ORANGE', AP6[5]]])]],
    ['OPTIONS', [X('GIMBAL', 'CYAN'), X('CAM', 'WHITE'), X('LIGHTS', 'YELLOW')]]]},
  {id:'plane', fr:'Avion RC classique', en:'Classic RC plane', pages:[
    ['VOL', [tri('FLAP_UP', 'FLAP_MID', 'FLAP_DN', ['GREEN', 'AMBER', 'RED']), R([['GEAR_UP', 'GREEN', -100], ['GEAR_DN', 'RED', 100]]), X('LIGHTS', 'YELLOW')]],
    ['REGLAGES', [R([['DR_LOW', 'BLUE', -100], ['DR_HIGH', 'PURPLE', 100]]), X('SMOKE', 'WHITE'), X('BRAKE', 'RED')]]]},
  {id:'glider', fr:'Planeur', en:'Glider', pages:[
    ['PHASES', [R([['LAUNCH', 'ORANGE', -100], ['CRUISE', 'GREEN', -33], ['THERMAL', 'AMBER', 33], ['SPEED', 'RED', 100]]), X('VARIO', 'CYAN'), X('CALLOUT', 'WHITE')]]]},
  {id:'heli', fr:'Hélicoptère', en:'Helicopter', pages:[
    ['VOL', [tri('NORMAL', 'IDLE_1', 'IDLE_2', ['GREEN', 'AMBER', 'RED']), X('RESCUE', 'RED'), R([['GYRO_HH', 'BLUE', -100], ['GYRO_RT', 'PURPLE', 100]])]]]},
  {id:'car', fr:'Voiture', en:'Car', pages:[
    ['VOITURE', [tri('ESC_1', 'ESC_2', 'ESC_3', ['GREEN', 'AMBER', 'RED']), X('LIGHTS', 'YELLOW'), X('SOUND', 'WHITE'), X('DRIFT', 'PURPLE')]]]},
  {id:'boat', fr:'Bateau', en:'Boat', pages:[
    ['BATEAU', [R([['SLOW', 'GREEN', -100], ['FAST', 'RED', 100]]), X('LIGHTS', 'YELLOW'), X('PUMP', 'BLUE'), X('SOUND', 'WHITE')]]]},
  {id:'crawler', fr:'Crawler / camion', en:'Crawler / truck', pages:[
    ['CAMION', [R([['GEAR_1', 'GREEN', -100], ['GEAR_2', 'RED', 100]]), X('DIG', 'ORANGE'), X('WINCH', 'AMBER'), X('LIGHTS', 'YELLOW'), X('SOUND', 'WHITE')]]]},
  {id:'drone', fr:'Drone de prise de vues', en:'Camera drone', pages:[
    ['CAMERA', [X('REC', 'RED'), R([['TILT_UP', 'GREEN', -100], ['TILT_MID', 'AMBER', 0], ['TILT_DN', 'BLUE', 100]]), X('PHOTO', 'WHITE'), X('LIGHTS', 'YELLOW')]],
    ['MODES', [tri('POS', 'ALT', 'SPORT', ['GREEN', 'AMBER', 'RED']), X('RTH', 'RED')]]]},
  {id:'empty', fr:'Vide : une page à remplir', en:'Empty: one page to fill', pages:[['PAGE 1', []]]}
];
const ann = (text) => text.toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 12);

/* build the file. o = {lang, name, arm:'CH5' | '', armDir:'>' | '<', avoidLs:Set, avoidGv:Set, gvMax, nb (buttons of the radio)} */
function build(id, o, U, sample){
  const pf = LIST.find(p => p.id === id); if (!pf) throw new Error('profile ' + id);
  const usedLs = new Set(o.avoidLs || []), usedGv = new Set(o.avoidGv || []), gvMax = o.gvMax || 9, nb = o.nb || 6;
  if (o.arm) usedLs.add(60);
  const nextGv = () => { for (let i = 1; i <= gvMax; i++) if (!usedGv.has(i)){ usedGv.add(i); return i; } return 0; };
  const nextLs = () => { for (let i = 20; i <= 64; i++) if (!usedLs.has(i)){ usedLs.add(i); return i; } for (let i = 1; i < 20; i++) if (!usedLs.has(i)){ usedLs.add(i); return i; } return 0; };
  const outs = [], dropped = [];                      /* what each output does, for the summary */
  const pages = [];
  /* 6-position selector: one RADIO group per page, no button on its own */
  let plist = pf.pages;
  if (o.six){
    plist = [];
    for (const [pname, items] of pf.pages){
      const groups = items.filter(it => it.g);
      groups.forEach((g, k) => plist.push([groups.length > 1 ? (pname + '_' + (k + 1)).slice(0, 20) : pname, [g]]));
      for (const it of items) if (!it.g) dropped.push(it.b[0]);
    }
    if (!plist.length) plist = [['PAGE 1', []]];
  }
  for (const [pname, items] of plist){
    const lines = ['[PAGE]', 'NAME   = ' + pname];
    let sw = 1; const btn = [];
    for (const it of items){
      if (it.g){
        const n = it.b.length; if (sw + n - 1 > nb) continue;
        const gv = nextGv(); if (!gv) continue;
        const sws = it.b.map((_, k) => 'SW' + (sw + k));
        lines.push('GROUP  = ' + sws.join(' ') + ' : RADIO');
        it.b.forEach(([text, col, v], k) => btn.push([sw + k, ann(text), text, 'GV' + gv + '=' + v, col]));
        outs.push({kind:'GV', n:gv, page:pname, vals:it.b.map(([text, , v]) => text + ' ' + v)});
        sw += n;
      } else {
        if (sw > nb) continue;
        const [text, col] = it.b, l = nextLs(); if (!l) continue;
        lines.push('GROUP  = SW' + sw + ' : ' + it.s);
        btn.push([sw, ann(text), text, 'L' + l, col]);
        outs.push({kind:'L', n:l, page:pname, vals:[text]});
        sw++;
      }
    }
    for (const [n, a, text, out, col] of btn) lines.push('SW' + n + ' = ' + a + ', ' + text + ', ' + out + ', ' + col + ', -');
    pages.push(lines.join('\n'));
  }
  const pageCfg = U.parse(pages.join('\n\n') + '\n');
  const c = U.parse(sample);
  c.pages = pageCfg.pages;
  /* lock: only with an arming channel; else no padlock in the Footer menu */
  const kv = c.general.kv, set = (k, v) => { if (kv[k]) kv[k].v = v; else kv[k] = {v, pre:[], cm:''}; };
  if (o.lang) set('LANGUAGE', o.lang);
  if (o.six){
    /* no Footer menu with the selector: pages turn with the momentary SH (they loop), never with a trim by default */
    set('SIXPOS', '6POS'); set('PAGE_NEXT', 'SH_'); delete kv.BUTTONS; delete kv.LOCK_ARMED; delete kv.LOCK_TOUCH; delete kv.LOCK_TEXT; c.status = null; c.footer = null;
  } else if (o.arm){
    set('LOCK_ARMED', o.arm + ' ' + (o.armDir || '>') + ' 50'); set('LOCK_TOUCH', 'L60');
    const st = U.parse('[STATUS]\nS1 = ' + o.arm + '\nS1 = 0,    disarm, DISARMED, NONE\nS1 = ' + (o.armDir === '<' ? '-100' : '100') + ',  armed,  ARMED,    FRAME, RED, BLINK=YES\n');
    c.status = st.status;
  } else {
    delete kv.LOCK_ARMED; delete kv.LOCK_TOUCH; delete kv.LOCK_TEXT; c.status = null;
    if (c.footer) for (const n of Object.keys(c.footer.btn)){ const b = c.footer.btn[n]; if (b && b.kind === 'def' && (b.opts || []).some(x => x.k === 'LOCK')) delete c.footer.btn[n]; }
  }
  return {text:U.serialize(c), outs, dropped, name:typeof I18N !== 'undefined' ? I18N.pair([pf.fr, pf.en]) : pf[o.uiLang === 'fr' ? 'fr' : 'en']};
}
const api = {LIST, build};
if (typeof module !== 'undefined') module.exports = api;
return api;
})();
