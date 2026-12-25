/* ready-made profiles: every profile, both languages, with and without lock: no error, loads on every screen */
const fs = require('fs');
global.ETX_DATA = eval(fs.readFileSync('src/etxdata.js', 'utf8').replace('const ETX_DATA = ', '(').replace(/;\s*$/, ')'));
const SAMPLES = eval(fs.readFileSync('src/sample.js', 'utf8').replace(/^[\s\S]*?const SAMPLES = /, '(').replace(/;\s*$/, ')'));
const U = require('../src/core.js'), R = require('../src/radio.js'), P = require('../src/profiles.js');
let bad = 0, n = 0;
for (const pf of P.LIST) for (const lang of ['fr', 'en']) for (const arm of ['', 'CH5']){
  const o = {lang:lang.toUpperCase(), uiLang:lang, name:'Test', arm, armDir:'>', gvMax:15, nb:6, avoidLs:new Set([10, 11, 12]), avoidGv:new Set([1])};
  const r = P.build(pf.id, o, U, SAMPLES[lang]); n++;
  const c = U.parse(r.text), errs = U.validate(c, {gvMax:15}).filter(i => i.sev === 'error');
  if (errs.length){ bad++; console.log('FAIL', pf.id, lang, arm || 'nolock', errs.map(e => e.msg).join(' | ')); continue; }
  for (const scr of ['480x320', '480x272', '320x240', '800x480']){ const L = R.load(r.text, {gv:15}, scr); if (L.err){ bad++; console.log('FAIL load', pf.id, lang, scr, L.err.msg); } }
  if (r.outs.some(x => x.kind === 'GV' && x.n === 1) || r.outs.some(x => x.kind === 'L' && [10, 11, 12, 60].includes(x.n))){ bad++; console.log('FAIL resources', pf.id); }
  if (!arm && /LOCK_ARMED|^\s*S1\s*=/m.test(r.text.replace(/#.*$/gm, ''))){ bad++; console.log('FAIL lock left', pf.id); }
  if (arm && !/^LOCK_ARMED\s*=\s*CH5 > 50/m.test(r.text)){ bad++; console.log('FAIL lock missing', pf.id); }
}
/* 6-position selector: one RADIO group per page, no Footer menu, no lock */
for (const pf of P.LIST){
  const r = P.build(pf.id, {lang:'EN', uiLang:'en', six:true, arm:'CH5', gvMax:9, nb:6}, U, SAMPLES.en); n++;
  const errs = U.validate(U.parse(r.text), {gvMax:9}).filter(i => i.sev === 'error');
  if (errs.length){ bad++; console.log('FAIL six', pf.id, errs.map(e => e.msg).join(' | ')); }
  const L = R.load(r.text, {gv:9, six:true}, '480x272'); if (L.err){ bad++; console.log('FAIL six load', pf.id, L.err.msg); }
  if (/^\[FOOTER_MENU\]|^LOCK_ARMED/m.test(r.text)){ bad++; console.log('FAIL six footer/lock', pf.id); }
}
/* a radio with 4 buttons: groups that do not fit are left out, nothing beyond SW4 */
const r4 = P.build('ardu', {lang:'EN', uiLang:'en', nb:4, gvMax:9}, U, SAMPLES.en);
if (/^SW[56]\s*=/m.test(r4.text.split('[FOOTER_MENU]')[0])){ bad++; console.log('FAIL 4 buttons'); }
console.log(bad ? bad + ' PROBLEM(S)' : 'profiles OK (' + n + ' builds, ' + P.LIST.length + ' profiles)');
process.exit(bad ? 1 : 0);
