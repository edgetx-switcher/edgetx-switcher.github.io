/* Telemetry confirmation: the port of the editor (src/tele.js, src/radio.js) against the real engine of the radio.
   test/fixtures/tele_reference.json.gz is recorded from swpage.lua by widget/test/record_tele.py: sections accepted or
   refused, and random sequences of events (channels, link, sensors) with the marks and the announcements of every cycle.
   Then the reading and writing of the section by the editor (src/core.js), its checks, and the sensor added to the model. */
const fs = require('fs'), zlib = require('zlib'), crypto = require('crypto'), path = require('path');
const {REF, FIXT} = require('./paths.js');
global.ETX_DATA = eval(fs.readFileSync('src/etxdata.js', 'utf8').replace('const ETX_DATA = ', '(').replace(/;\s*$/, ')'));
const R = require('../src/radio.js'), TELE = require('../src/tele.js'), U = require('../src/core.js'), MODEL = require('../src/model.js');
let n = 0; const ok = (c, m) => { n++; if (!c){ console.log('FAIL', m); process.exit(1); } };
const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ref = JSON.parse(zlib.gunzipSync(fs.readFileSync(FIXT + 'tele_reference.json.gz')));
ok(crypto.createHash('sha256').update(fs.readFileSync(REF + 'SCRIPTS/FUNCTIONS/swpage.lua')).digest('hex') === ref.engine, 'the engine has changed since the recording: run python3 widget/test/record_tele.py');

const TINY = fs.readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8');
/* ---------- verdicts of the loader, and of the checks of the editor ---------- */
for (const [sec, msg] of ref.bad){
  const r = R.load(ref.user + sec, {gv:15}, '480x320');
  ok(!!r.err === !!msg && (!msg || plain(r.err.msg).trim() === plain(msg).trim()), 'verdict for ' + JSON.stringify(sec.slice(0, 80)) + ': ' + (r.err && r.err.msg) + ' / radio: ' + msg);
  const c = U.parse(ref.user + sec), errs = U.validate(c, {}).filter(i => i.sev === 'error' && !/sound file/.test(i.msg));
  ok(!!errs.length === !!msg, 'check of the editor for ' + JSON.stringify(sec.slice(0, 80)) + ': ' + JSON.stringify(errs.map(i => i.code)) + ' / radio: ' + msg);
  ok(U.serialize(U.parse(TINY + sec)) === TINY + sec, 'written back identical: ' + sec.slice(0, 60));
}

/* ---------- events, cycle by cycle ---------- */
let anns = 0, ms = 0;
for (const [k, run] of ref.runs.entries()){
  const r = R.load(ref.user + run.sec, {gv:15}, '480x320'); ok(!r.err, 'run ' + k + ': ' + (r.err && r.err.msg));
  const files = new Set(run.files), ch = {}, sen = {}, old = new Set(); let rssi = run.rssi0, said = [];
  const dflt = r.cfg.tele.snd && files.has(r.cfg.tele.snd) ? r.cfg.tele.snd : 'telfail';
  const T = TELE.create(r.cfg.tele, {chan:c => (c in ch ? Math.round(ch[c] * 10.24) / 10.24 : 0), rssi:() => rssi, own:c => files.has(c.snd), sensor:s => s in sen ? [sen[s], !old.has(s)] : null, say:(own) => said.push(own || dflt)});
  let at = 0, marks = 0, want = [], got = [];
  const byI = new Map(run.steps.map(e => [e.i, e]));
  for (let i = 0; i < 700; i++){
    const e = byI.get(i) || {};
    if (e.c) for (const [c, v] of Object.entries(e.c)) ch[c] = v;
    if (e.r !== undefined) rssi = e.r; if (e.s){ sen[e.s[0]] = e.s[1]; old.delete(e.s[0]); } if (e.o) old.add(e.o);
    at += 5; T.cycle(run.t0 + at); if (e.m !== undefined) marks = e.m;
    ok(T.marks === marks, 'run ' + k + ', cycle ' + i + ': marks ' + T.marks + ' instead of ' + marks + run.sec);
    if (said.length) got.push([i, said.splice(0).join()]); if (e.a) want.push([i, e.a.join()]);
    if (e.m !== undefined) ms++;
  }
  /* announcements: the same, in the same order, at the same time (the script says them within the two next cycles) */
  const f1 = got.flatMap(([i, a]) => a.split(',').map(x => [i, x])), f2 = want.flatMap(([i, a]) => a.split(',').map(x => [i, x]));
  while (f1.length > f2.length && f1[f1.length - 1][0] > 696) f1.pop();
  ok(f1.map(x => x[1]).join() === f2.map(x => x[1]).join() && f1.every((x, j) => f2[j][0] - x[0] >= 0 && f2[j][0] - x[0] <= 2), 'run ' + k + ': announcements ' + JSON.stringify(f1) + ' instead of ' + JSON.stringify(f2) + run.sec); anns += f2.length;
}
ok(anns > 150 && ms > 600, 'enough events: ' + anns + ' announcements, ' + ms + ' changes of marks');
/* ---------- what the editor proposes: a channel recognised by its texts, each value with its answer; and the checks that follow the cell ---------- */
const cellCfg = (ch, vals, lock) => { const c = U.parse('[GENERAL]\n' + (lock ? 'LOCK_ARMED = ' + lock + '\n' : '') + '[PAGE]\nNAME = A\nSW1 = a, A, L20\n[STATUS]\nCELLS = 2\nS1 = CH' + ch + '\n' + vals.map(([v, x, a]) => 'S1 = ' + v + ', ' + (a || '-') + ', ' + x + ', NONE').join('\n') + '\n'); return c; };
for (const [vals, kind, want] of [
  [[[0, 'DÉSARMÉ'], [100, 'ARMÉ']], 'arm', 'DISARMED|ARMED'], [[[-100, 'ARM_OFF'], [100, 'ARM_ON']], 'arm', 'DISARMED|ARMED'], [[[100, 'DISARM'], [-100, 'ARM']], 'arm', 'DISARMED|ARMED'],
  [[[-100, 'ANGLE'], [0, 'HORIZON'], [100, 'ACRO']], 'mode', 'IS ANGL STAB|IS HOR|IS ACRO AIR'], [[[-100, 'STAB'], [100, 'RATE']], 'mode', 'IS ANGL STAB|IS ACRO AIR'], [[[-100, 'M1', 'mdv_angl'], [0, 'M2', 'mdv_horz'], [100, 'RTH']], 'mode', 'IS ANGL STAB|IS HOR|IS RTH'],
  [[[100, 'AIRM_ON'], [-100, 'AIRM_OFF']], 'air', 'IS AIR|IS ACRO'], [[[0, 'ALARM'], [100, 'CHARME']], '', '|'], [[[0, 'TORT_OFF'], [100, 'TORTUE']], '', '|'], [[[0, '25MW'], [100, 'PIT_ON']], '', '|'], [[[0, 'BUZZ_OFF'], [100, 'BUZZER']], '', '|']]){
  const c = cellCfg(5, vals), r = U.teleRow(c, 5); ok(U.teleKind(c, 5) === kind && r.vals.map(v => v.test).join('|') === want && r.vals.map(v => +v.v).join() === vals.map(v => v[0]).join(), JSON.stringify(vals) + ': ' + U.teleKind(c, 5) + ' ' + r.vals.map(v => v.test).join('|'));
  c.tele = U.teleStart(c); ok(c.tele.rows.length === (['arm', 'mode'].includes(kind) ? 1 : 0), 'watched at once: arming and flight mode only');
}
{ const c = cellCfg(7, [[0, 'X'], [100, 'Y']], 'CH7 > 50'); ok(U.teleRow(c, 7).vals.map(v => v.test).join() === 'DISARMED,ARMED', 'the channel of the lock is the arming, whatever its texts');
  const d = cellCfg(9, [[0, 'X']], 'CH7 < -50'), r = U.teleRow(d, 7); ok(r.vals.map(v => [+v.v, v.test].join()).join('|') === '0,DISARMED|-100,ARMED' && U.teleStart(d).rows.map(x => x.ch).join() === '7', 'arming without a cell: watched too ' + JSON.stringify(r.vals.map(v => [v.v, v.test]))); }
{ /* a random life of the cell: every value of the cell always has a check, and none is left for a value that is gone */
  let seed = 11; const rnd = (k) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return Math.floor(seed / 65536) % k; };
  for (let n = 0; n < 400; n++){
    const c = cellCfg(5, [[0, 'DISARMED'], [100, 'ARMED']]); c.tele = U.teleStart(c); c.tele.rows[0].snd = 'ech';
    for (let k = 0; k < 8; k++){
      const x = c.status.cells[1], was = U.teleWas(c, 1), q = rnd(4);
      if (q === 0 && x.vals.length > 1) x.vals.splice(rnd(x.vals.length), 1); else if (q === 1) x.vals.push({v:String(rnd(41) * 5 - 100), ann:'', txt:'V' + k, disp:'NONE', color:'', blink:'', x:[], pre:[], cm:''}); else if (q === 2) x.vals[rnd(x.vals.length)].v = String(rnd(41) * 5 - 100); else x.ch = 1 + rnd(16);
      U.teleSync(c, 1, was); const r = c.tele.rows[0], a = [...new Set(x.vals.map(v => +v.v))].sort((i, j) => i - j).join(), b = r.vals.map(v => +v.v).sort((i, j) => i - j).join();
      ok(c.tele.rows.length === 1 && r.ch === x.ch && r.snd === 'ech' && a === b, 'the checks follow the cell: ' + a + ' / ' + b); ok(!U.validate(U.parse(U.serialize(c)), {}).some(i => i.sev === 'error' && i.where.tele), 'and the file stays right');
    } } }
/* ---------- the sensor of the flight mode, added to the model when it is missing. The block is the one the firmware writes
   itself (checked with tools/oracle, command crsffm: a CRSF frame 0x21 fills this sensor; model written back identical) ---------- */
const FM = ['   10:', '      id1: ', '         id: 33', '      id2: ', '         instance: 0', '      label: "FM"', '      subId: 0', '      type: TYPE_CUSTOM', '      unit: 42', '      prec: 0', '      autoOffset: 0', '      filter: 0', '      logs: 1', '      persistent: 0', '      onlyPositive: 0', '      cfg: ', '         param: 0'];
const dir = FIXT + 'user_20261215/', CH5 = '\r\n[TELEMETRY]\r\nCH5 = FM\r\nCH5 = 0, DISARMED\r\nCH5 = 100, ARMED\r\n';
for (const [file, ind] of [['radio_model1.yml', 3], ['companion_model1.yml', 2]]){
  const m = fs.readFileSync(dir + file, 'utf8'), rad = fs.readFileSync(dir + 'companion_radio.yml', 'utf8'), btn = fs.readFileSync(dir + 'TinyWhoop.txt', 'utf8');
  const plan = (x, mm) => MODEL.plan(U.parse(btn + x), U, mm || m, {radioYml:rad});
  ok(!plan('').changes.some(c => c.id === 'senFM'), file + ': nothing added without telemetry');
  const p = plan(CH5), o = MODEL.apply(m, p.changes), want = FM.map(l => ' '.repeat((l.length - l.trimStart().length) / 3 * ind) + l.trimStart());
  ok(p.changes.filter(c => c.id === 'senFM').length === 1 && MODEL.verify(m, o, p.changes), file + ': FM added');
  const eol = m.includes('\r\n') ? '\r\n' : '\n', at = o.indexOf(want.join(eol)); ok(at > 0, file + ': block as the firmware writes it');
  ok(o.slice(0, at) + o.slice(at + want.join(eol).length + eol.length) === m, file + ': nothing else changes');
  ok(!plan(CH5, o).changes.some(c => c.id === 'senFM'), file + ': added once');
  ok(!plan('\r\n[TELEMETRY]\r\nCH5 = FM\r\nCH5 = 0, -\r\n').changes.some(c => c.id === 'senFM'), 'a section that checks nothing asks for nothing');
  ok(plan(CH5.replace('= FM', '= Toto')).issues.some(i => i.id === 'noSensor' && i.v === 'Toto') && !plan(CH5.replace('= FM', '= RQly')).issues.length, 'another sensor missing: said, never invented');
  const pp = plan(CH5, m.replace('TYPE_CROSSFIRE', 'TYPE_XJT')); ok(!pp.changes.some(c => c.id === 'senFM') && pp.issues.some(i => i.id === 'noSensor'), 'no CRSF module: the sensor is not invented');
}
console.log('tele OK: ' + ref.bad.length + ' sections, ' + ref.runs.length + ' runs, ' + ms + ' changes of marks, ' + anns + ' announcements, ' + n + ' checks');
