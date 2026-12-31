/* model file (.yml): read, plan, apply line by line, re-read */
const fs = require('fs');
const {REF, FIXT} = require('./paths.js');
const U = require('../src/core.js'), M = require('../src/model.js');
let bad = 0; const ok = (c, w) => { if (!c){ bad++; console.log('FAIL -', w); } else console.log('ok -', w); };
const yml = fs.readFileSync(FIXT + 'model1.yml', 'utf8'), radio = fs.readFileSync(FIXT + 'radio.yml', 'utf8');
const tiny = fs.readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8');
const y = M.read(yml);
ok(y.semver === '2.12.5' && y.name === 'TinyWhoop', 'read: version and name');
ok(y.ls[9].func === 'FUNC_STICKY' && y.ls[9].lsPersist === '1' && y.cf[6].def === 'swpage,1,On' && y.csw.SW1.type === '2POS' && y.fm[0].trim[3].mode === '31', 'read: LS, CF, SW, trims');
/* the user's model already has everything the TinyWhoop file needs */
let p = M.plan(U.parse(tiny), U, yml, {radioYml:radio});
ok(p.changes.length === 0, 'TinyWhoop on its own model: nothing to change ' + JSON.stringify(p.changes.map(c => c.id)));
ok(p.issues.length === 0, 'no problem ' + JSON.stringify(p.issues));
/* a bare model: everything is added */
const bare = 'semver: 2.12.5\nheader: \n   name: "Bare"\n   labels: ""\nmixData: \n -\n   destCh: 0\n   srcRaw: "I0"\nflightModeData: \n   0:\n      trim: \n         0:\n            value: 0\n            mode: 0\n      name: ""\nview: 0\n';
p = M.plan(U.parse(tiny), U, bare, {radioYml:radio});
const ids = p.changes.map(c => c.id + (c.sw || c.n || '')).join(' ');
ok(/sw.*SW1/.test(ids) && p.changes.filter(c => c.id === 'sw').length === 6, 'bare: SW1..SW6 set');
ok(p.changes.filter(c => c.id === 'lsAdd').map(c => c.n).join(',') === '10,11,12,60', 'bare: L10 L11 L12 outputs + L60 lock: ' + ids);
ok(p.changes.some(c => c.id === 'cfScript' && c.cf === 0) && p.changes.some(c => c.id === 'cfTouch' && c.cf === 1), 'bare: script and touch-lock special functions');
ok(p.changes.some(c => c.id === 'trim' && c.stick === 3), 'bare: aileron trim turned off (pages)');
const out = M.apply(bare, p.changes);
ok(M.verify(bare, out, p.changes), 'bare: verified after applying');
const y2 = M.read(out);
ok(y2.ls[9].func === 'FUNC_STICKY' && y2.ls[9].lsPersist === '1' && y2.ls[59].lsPersist === '0', 'bare: LS written');
ok(y2.cf[0].func === 'PLAY_SCRIPT' && y2.cf[1].swtch === 'L60' && y2.csw.SW6.onColorLuaOverride === 'ON' && y2.fm[0].trim[3].mode === '31' && y2.fm[0].trim[0].mode === '0', 'bare: CF, SW, trim written; other trims kept');
ok(out.indexOf('logicalSw:') > out.indexOf('mixData:') && out.indexOf('logicalSw:') < out.indexOf('flightModeData:') && out.indexOf('customSwitches:') > out.indexOf('view:'), 'bare: new blocks at their usual place');
ok(M.plan(U.parse(tiny), U, out, {radioYml:radio, owned:{ls:[10, 11, 12, 60], cf:[0, 1]}}).changes.length === 0, 'bare: second pass, nothing more to do');
ok(/\n   9:\n      func: FUNC_STICKY/.test(out) && /\nlogicalSw: \n/.test(out) && /\n   SW1:\n      name: ""/.test(out) && /\ncustomSwitches: \n/.test(out), 'bare: written as EdgeTX writes ("9:", "SW1:", "logicalSw: ")');
ok(out.startsWith(bare.split('mixData')[0]) && out.includes(' -\n   destCh: 0\n   srcRaw: "I0"\n'), 'bare: the rest is untouched');
/* never change what was made by hand: an AND on L10 stays, reported */
const ylf = yml.replace(/\r\n/g, '\n');
const hand = ylf.replace(/   9:\n      func: FUNC_STICKY\n      def: "NONE,NONE"/, '   9:\n      func: FUNC_AND\n      def: "SA0,SB0"');
p = M.plan(U.parse(tiny), U, hand, {radioYml:radio});
ok(p.issues.some(i => i.id === 'lsOther' && i.n === 10 && i.func === 'AND') && !p.changes.some(c => c.n === 10), 'hand-made L10 (AND): reported, not changed');
/* a persistent flag set by hand on an output: warned, kept; on an LS the editor created: fixed */
const np = ylf.replace(/(   10:\n(?:      .*\n){2}      andsw: "NONE"\n      lsPersist: )1/, '$10');
p = M.plan(U.parse(tiny), U, np, {radioYml:radio});
ok(p.issues.some(i => i.id === 'lsPersistHand' && i.n === 11) && !p.changes.length, 'hand-made L11 not persistent: warned only');
p = M.plan(U.parse(tiny), U, np, {radioYml:radio, owned:{ls:[11], cf:[]}});
ok(p.changes.some(c => c.id === 'lsPersist' && c.n === 11), 'L11 created by the editor: persistent flag fixed');
/* unknown EdgeTX version: nothing written */
p = M.plan(U.parse(tiny), U, yml.replace('semver: 2.12.5', 'semver: 3.0.0'), {radioYml:radio});
ok(!p.changes.length && p.issues.some(i => i.id === 'version'), 'EdgeTX 3.0: refused politely');
/* CRLF kept */
const crlf = bare.replace(/\n/g, '\r\n'), o2 = M.apply(crlf, M.plan(U.parse(tiny), U, crlf, {radioYml:radio}).changes);
ok(!/[^\r]\n/.test(o2), 'Windows line ends kept');
/* AUTO page trims follow the stick mode of the radio; 0.13.0: only when it is written. Without a line, the script takes
   no trim, so none may be switched off (before 0.13.0 the aileron trim was) */
const none = tiny.replace(/PAGE_PREV\s*=.*\n/, '').replace(/PAGE_NEXT\s*=.*\n/, '').replace(/^(SWITCH\s*=).*$/m, '$1 SF_'), tr = (t, r) => M.needs(U.parse(t), U, r || radio).trims.join(), pp = (v, w) => none.replace(/^\[GENERAL\][^\n]*\n/m, '$&PAGE_PREV = ' + v + '\nPAGE_NEXT = ' + (w || v) + '\n');
ok(tr(pp('AUTO')) === '3', 'AUTO, mode 2: aileron trim (T1)');
ok(tr(pp('AUTO'), radio.replace('stickMode: 1', 'stickMode: 2')) === '0', 'AUTO, mode 3: rudder trim (T1)');
ok(tr(none) === '' && !M.plan(U.parse(none), U, bare, {radioYml:radio}).changes.some(c => c.id === 'trim'), 'no page control in the file: no trim touched');
ok(tr(pp('L25,Ail-', 'L26,  Ele+')) === '1,3' && tr(pp('Ail- L25', '!Thr+')) === '2,3', 'lists cut as the script does: commas or spaces, "!" allowed');
ok(tr(pp('SE_', 'L30')) === '', 'switches and logical switches: no trim');
ok(tr(none.replace(/^(SWITCH\s*=).*$/m, '$1 SF_, T3-')) === '2', 'a trim that shows the Footer menu: switched off too (T3 in mode 2: throttle)');
ok(tr(U.serialize(U.newCfg())) === '', 'new file: no trim');
{ const P = require('../src/profiles.js'), S2 = eval(fs.readFileSync(__dirname + '/../src/sample.js', 'utf8').replace(/^[\s\S]*?const SAMPLES = /, '(').replace(/;\s*$/, ')')); const bad2 = [];
  for (const x of P.LIST) for (const l of ['fr', 'en']) if (tr(P.build(x.id, {lang:l.toUpperCase(), uiLang:l, name:'T', arm:'CH5', armDir:'>', gvMax:15, nb:6, avoidLs:new Set(), avoidGv:new Set()}, U, S2[l]).text)) bad2.push(x.id + l);
  for (const l of ['fr', 'en']) if (tr(S2[l])) bad2.push('sample ' + l);
  ok(!bad2.length, 'ready-made profiles and example: no trim taken ' + bad2.join(' ')); }
/* flight modes: a mode that takes its trim from another one that is off is left as it is; an own trim, or an own shift on
   another trim, is switched off; a 3-position trim is no trim */
{ const fmT = (m) => 'semver: 2.12.5\nheader: \n   name: "X"\nflightModeData: \n' + m.map((x, i) => x === null ? '' : '   ' + i + ':\n      trim: \n         3:\n            value: 5\n            mode: ' + x + '\n').join(''), hit = (m) => M.plan(U.parse(pp('Ail-', 'Ail+')), U, fmT(m), {radioYml:radio}).changes.filter(c => c.id === 'trim').map(c => c.fm).join();
  ok(hit([0, 0, 4]) === '0,2', 'FM0 and an own trim: off; FM1 follows FM0: untouched (' + hit([0, 0, 4]) + ')'); ok(hit([31, 0, 1]) === '2', 'FM0 off: only the mode with a shift of its own'); ok(hit([31, 18, 31]) === '', 'a 3-position trim is left alone');
  ok(hit([null, 2]) === '0,1', 'FM0 absent from the file (all at zero): its trim is active, so switched off'); }
/* 0.9.9: the screen of the widget. The user's structure model (TinyWhoop, 14/12) shows the widget in 1 x 1 with flight
   mode and the S1 / S2 sliders on: the widget then lacks room ("zone 465x238"). Each completion gives it back: 1 x 1 with
   the top bar only, or App mode when TOUCH = ON. Both results were read and written back by the firmware (EdgeTX 2.12.5
   TX15 compiled from its sources, tools/oracle) identical to the byte: their fingerprints are kept here. */
{
  const crypto = require('crypto'), st = fs.readFileSync(FIXT + 'tinywhoop_struct_20261214.yml', 'latin1'), rad = fs.readFileSync(FIXT + 'radio_20261213.yml', 'latin1');
  const FW = {OFF:'8fa4be5659ef2b16bffd', ON:'4b91680d9841a35085cf'};
  for (const touch of ['OFF', 'ON']){
    const tx = tiny.replace(/^\[GENERAL\]\s*\n/m, '[GENERAL]\nTOUCH = ' + touch + '\n');
    const q = M.plan(U.parse(tx), U, st, {radioYml:rad}), sc = q.changes.filter(c => c.id === 'screen');
    const o2 = M.apply(st, q.changes), r = M.read(o2), s0 = (r.scr || {})[0] || {};
    const opts = [0, 1, 2, 3].map(k => (((s0.layoutData || {}).options || {})[k] || {}).value);
    ok(sc.length === 1 && sc[0].touch === (touch === 'ON') && M.verify(st, o2, q.changes), 'screen, TOUCH = ' + touch + ': one screen change, verified');
    ok(touch === 'ON' ? s0.LayoutId === 'Layout1x1AM' : s0.LayoutId === 'Layout1x1' && opts.map(v => v && v.boolValue).join() === '1,0,0,0',
      'screen, TOUCH = ' + touch + ': ' + (touch === 'ON' ? 'App mode' : '1 x 1, top bar only (no flight mode, sliders, trims)'));
    ok(crypto.createHash('sha256').update(o2, 'latin1').digest('hex').slice(0, 20) === FW[touch], 'screen, TOUCH = ' + touch + ': the very bytes the firmware writes back');
    ok(M.plan(U.parse(tx), U, o2, {radioYml:rad}).changes.filter(c => c.id === 'screen').length === 0, 'screen, TOUCH = ' + touch + ': second pass, nothing more to do');
  }
  const am = st.replace('LayoutId: Layout1x1\r\n', 'LayoutId: Layout1x1AM\r\n');
  ok(am !== st && M.plan(U.parse(tiny), U, am, {radioYml:rad}).changes.filter(c => c.id === 'screen').length === 0, 'screen already in App mode, TOUCH not set: kept (the widget accepts the whole screen too)');
  const none = st.replace(/widgetName: "SwPage"/g, 'widgetName: "Other"');
  { const q = M.plan(U.parse(tiny), U, none, {radioYml:rad}); ok(!q.issues.length && q.changes.map(c => c.id).join() === 'screenAdd' && !q.bar, 'no screen shows the widget: one is added (test/screens.js), and nothing in the bar when its places are not known'); }
}
console.log(bad ? bad + ' PROBLEM(S)' : 'model OK');
process.exit(bad ? 1 : 0);
