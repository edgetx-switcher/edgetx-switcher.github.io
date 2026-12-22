/* The settings changed one by one (src/modeledit.js, 0.11.0): timers, model settings, trainer, RF alarms, radio
   modules, failsafe, telemetry sensors, and the radio settings of radio.yml.
   - 2000 changes checked against the firmware itself (tools/oracle/settings.js, EdgeTX 2.12.5 TX15 compiled from its
     sources): the firmware read each changed file and wrote it back identical to the byte; the editor must still
     write exactly those bytes;
   - the checks done before anything may be saved: impossible values refused, nothing else changed, each value read
     back, radio.yml checksum recomputed, a read-only value or a missing structure refused. */
const fs = require('fs'), zlib = require('zlib'), crypto = require('crypto');
const {FIXT} = require('./paths.js');
const ED = require('../src/modeledit.js'), Y = require('../src/etxyaml.js');
let bad = 0; const ok = (c, w) => { if (!c){ bad++; console.log('FAIL -', w); } else console.log('ok -', w); };
const rd = (f) => fs.readFileSync(FIXT + f, 'latin1');
const ref = JSON.parse(zlib.gunzipSync(fs.readFileSync(FIXT + 'settings_reference.json.gz')));
const MODEL = rd(ref.model), RADIO = rd(ref.radio);
const sha = (t) => crypto.createHash('sha256').update(t, 'latin1').digest('hex').slice(0, 20);

/* ---------- against the firmware ---------- */
let same = 0; const kinds = {};
for (const c of ref.cases){
  const r = c.kind === 'radio' ? ED.applyRadio(RADIO, c.patches, {board:'tx15'}) : ED.apply(MODEL, [], {board:'tx15', sections:c.sections, patches:c.patches});
  if (r.ok && sha(r.text) === c.sha) same++; else if (bad < 3) console.log('  different:', JSON.stringify(c).slice(0, 300), JSON.stringify(r.issues));
  const k = c.kind === 'radio' ? (c.patches.some(p => p.path[0] === 'trainer') ? 'radio trainer' : 'radio') : Object.keys(c.sections || {}).concat([...new Set((c.patches || []).map(p => p.path[0]))]).join('+');
  kinds[k] = (kinds[k] || 0) + 1;
}
ok(ref.cases.length === 2000 && same === ref.cases.length, same + ' / ' + ref.cases.length + ' changes written exactly as the firmware writes them back (' + Object.keys(kinds).length + ' kinds of change)');

/* ---------- the checks before saving ---------- */
{
  const r = ED.applyRadio(RADIO, [{path:['inactivityTimer'], value:'33'}]);
  ok(r.ok && Y.declaredChecksum(r.text) === Y.checksum(r.text) && Y.declaredChecksum(r.text) !== Y.declaredChecksum(RADIO), 'radio.yml: checksum recomputed after a change');
  ok(r.ok && r.text.split('\r\n').filter((l, i) => l !== RADIO.split('\r\n')[i]).length === 2, 'radio.yml: one setting = its line and the checksum line only');
  const c = rd('user_20261215/companion_radio.yml'), r2 = ED.applyRadio(c, [{path:['inactivityTimer'], value:'20'}]);
  ok(r2.ok && /^checksum: \d+\r\n/.test(r2.text) && Y.declaredChecksum(r2.text) === Y.checksum(r2.text) && !/(^|[^\r])\n/.test(r2.text), 'radio.yml written by Companion (LF, 2 spaces): changed, written as the radio writes, valid checksum');
  ok(!ED.applyRadio(RADIO, [{path:['board'], value:'tx16s'}]).ok, 'a read-only value (board) is refused');
  ok(!ED.applyRadio(RADIO, [{path:['nothere'], value:'1'}]).ok, 'a key the radio does not have is refused');
  ok(!ED.apply(MODEL, [], {patches:[{path:['moduleData', 0, 'mod', 'nope', 'x'], value:'1'}]}).ok, 'a module variant that does not exist is refused');
  const r3 = ED.apply(MODEL, [], {patches:[{path:['telemetrySensors', 5], del:true}]});
  ok(r3.ok && !(Y.obj(Y.parse(r3.text).root).telemetrySensors || {})[5] && Object.keys(Y.obj(Y.parse(r3.text).root).telemetrySensors).length === 9, 'a telemetry sensor deleted, the others kept');
  const r4 = ED.apply(MODEL, [], {patches:[{path:['trainerData', 'mode'], value:'OFF'}]});
  ok(r4.ok && !/^trainerData:/m.test(r4.text), 'trainer set to OFF with everything else at zero: not written (as the firmware)');
  const r5 = ED.apply(MODEL, [], {sections:{timers:{1:Object.assign({}, ED.TIMER0, {mode:'ON', start:'90', name:'Vol'})}}});
  ok(r5.ok && /^timers: \r\n   1:\r\n      start: 90\r\n/m.test(r5.text) && /name: "Vol"/.test(r5.text), 'a timer added: written in place, the name in quotes');
  const r6 = ED.apply(MODEL, [], {patches:[{path:['thrTrim'], value:'1'}, {path:['thrTrim'], value:'0'}, {path:['thrTrim'], value:'1'}]});
  ok(r6.ok && /^thrTrim: 1\r$/m.test(r6.text), 'the same value changed several times: the last one counts');
}
/* 0.12.0: what belongs to one radio stays there; what the flight depends on is recognised */
{
  const RAD = rd('radio_20261213.yml'), TW = rd('tinywhoop_20261213.yml'), CO = rd('user_20261215/companion_radio.yml');
  const other = RAD.replace('mid: 1067', 'mid: 1501').replace('internalModuleBaudrate: 3', 'internalModuleBaudrate: 1').replace('currModelFilename: "model1.yml"', 'currModelFilename: "model9.yml"').replace('speakerVolume: 20', 'speakerVolume: 3');
  const k = ED.radioKeepOwn(other, RAD), O = (t) => Y.obj(Y.parse(t).root);
  ok(k && !/1501|model9/.test(k) && /speakerVolume: 3\r/.test(k) && /internalModuleBaudrate: 3\r/.test(k) && Y.declaredChecksum(k) === Y.checksum(k), 'radio.yml of another radio: calibration, module speed and selected model of the destination, the rest taken, checksum right');
  ok(ED.radioKeepOwn(RAD, RAD) === RAD, 'the same radio: not a byte changed');
  const noCal = RAD.replace(/calib: \r\n(?:   .*\r\n)+/, ''), k2 = ED.radioKeepOwn(noCal, RAD);
  ok(k2 && JSON.stringify(O(k2).calib) === JSON.stringify(O(RAD).calib) && k2.indexOf('calib:') < k2.indexOf('vBatWarn:'), 'no calibration in the new file: that of the destination is put in its place');
  const k3 = ED.radioKeepOwn(RAD, CO), k4 = ED.radioKeepOwn(CO, RAD);
  ok(k3 && k4 && JSON.stringify(O(k3).calib || null) === JSON.stringify(O(CO).calib || null) && JSON.stringify(O(k4).calib) === JSON.stringify(O(RAD).calib), 'with the radio.yml written by Companion, both ways');
  const d = (m, r) => ED.criticalDiff({model:TW, radio:RAD}, {model:m || TW, radio:r || RAD}).join();
  const cases = [[TW.replace('Thr,-95', 'Thr,-90'), 0, 'arm'], [TW.replace('swtch: "L9"', 'swtch: "SA2"'), 0, 'arm'], [TW.replace('type: TYPE_CROSSFIRE', 'type: TYPE_GHOST'), 0, 'module'], [TW.replace('crsfArmingMode: 0', 'crsfArmingMode: 1'), 0, 'arm,module'],
    [TW.replace('weight: "gv(0)"', 'weight: 100'), 0, 'thr,sticks'], [TW.replace(/disableThrottleWarning: 0/, 'disableThrottleWarning: 1'), 0, 'warn'], [0, RAD.replace('stickMode: 1', 'stickMode: 0'), 'sticks'], [TW.replace('trimInc: 0', 'trimInc: 1'), RAD.replace('speakerVolume: 20', 'speakerVolume: 3'), '']];
  for (const [m, r, want] of cases) ok(d(m, r) === want, 'flight settings changed: ' + (want || 'none') + ' (' + d(m, r) + ')');
  ok(!ED.failsafeUsed({type:'TYPE_CROSSFIRE'}) && ED.failsafeUsed({type:'TYPE_ISRM_PXX2'}) && ED.failsafeUsed({type:'TYPE_XJT_PXX1', subType:'0'}) && !ED.failsafeUsed({type:'TYPE_XJT_PXX1', subType:'1'}) && !ED.failsafeUsed({type:'TYPE_GHOST'}), 'failsafe: only the modules whose failsafe the firmware sends');
}
/* every value offered is valid, and only those */
{
  let n = 0, wrong = 0;
  for (const s of [].concat(ED.SET_MODEL, ED.SET_TIMER, ED.SET_MODULE, ED.SET_SENSOR, ED.SET_RADIO, ED.SET_RTRAINER)){
    const good = s.t === 'bool' ? ['0', '1'] : s.t === 'enum' ? s.v : s.t === 'int' ? [String(s.r[0]), String(s.r[1])] : s.t === 'text' ? ['', 'A'.repeat(s.n)] : ['NONE', 'SA0', '!L3'];
    const badv = s.t === 'bool' ? ['2', ''] : s.t === 'enum' ? ['x'] : s.t === 'int' ? [String(s.r[0] - 1), String(s.r[1] + 1), '1.5'] : s.t === 'text' ? ['A'.repeat(s.n + 1), 'é'] : ['!NONE', 'XX9'];
    for (const v of good){ n++; if (!ED.validSetting(s, v)) wrong++; }
    for (const v of badv){ n++; if (ED.validSetting(s, v)) wrong++; }
  }
  ok(!wrong, n + ' values checked: the limits accepted, the values beyond refused');
}
console.log(bad ? 'settings: ' + bad + ' FAIL' : 'settings: all good');
process.exit(bad ? 1 : 0);
