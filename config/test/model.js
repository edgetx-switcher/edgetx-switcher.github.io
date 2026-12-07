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
/* AUTO page trims follow the stick mode of the radio */
const auto = tiny.replace(/PAGE_PREV\s*=.*\n/, '').replace(/PAGE_NEXT\s*=.*\n/, '');
ok(M.needs(U.parse(auto), U, radio).trims.join() === '3', 'AUTO, mode 2: aileron trim (T1)');
ok(M.needs(U.parse(auto), U, radio.replace('stickMode: 1', 'stickMode: 2')).trims.join() === '0', 'AUTO, mode 3: rudder trim (T1)');
console.log(bad ? bad + ' PROBLEM(S)' : 'model OK');
process.exit(bad ? 1 : 0);
