/* The beeps of the TEST: 1. the tones and the timers computed by src/modelsim.js against those recorded from the EdgeTX firmware
   (tools/oracle/beeps.js, beep_reference.json.gz); 2. what is played and shown for each tone (src/beep.js). */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const {play, section, setKey} = require('../tools/oracle/beeps.js'), B = require('../src/beep.js'), MS = require('../src/modelsim.js');
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); };
const FX = path.join(__dirname, 'fixtures'), ref = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(FX, 'beep_reference.json.gz'))).toString('utf8')), un = (x) => zlib.inflateSync(Buffer.from(x, 'base64')).toString('latin1');
let tones = 0; const kinds = new Set();
ref.runs.forEach((r, k) => { const got = play(un(r.m), un(r.r), r.lines), i = r.ref.findIndex((l, j) => l !== got[j]); tones += r.ref.filter(l => l[0] === 'B').length; ok(i < 0 && got.length === r.ref.length, 'run ' + k + ' line ' + i + ': firmware ' + r.ref[i] + ' / engine ' + got[i]); });
ok(ref.runs.length >= 30 && tones > 10000, 'reference: ' + ref.runs.length + ' runs, ' + tones + ' tones');

/* every kind of beep, with its reason */
const M0 = fs.readFileSync(path.join(FX, 'tinywhoop_20261213.yml'), 'latin1'), R0 = fs.readFileSync(path.join(FX, 'radio_20261213.yml'), 'latin1');
const T = (i, o) => { const d = Object.assign({start:0, swtch:'"NONE"', value:0, mode:'OFF', countdownBeep:0, minuteBeep:0, persistent:0, countdownStart:0, showElapsed:0, extraHaptic:0, name:'""'}, o); return '   ' + i + ':\r\n' + Object.keys(d).map(k => '      ' + k + ': ' + d[k] + '\r\n').join(''); };
const F = (i, sw, f, d) => '   ' + i + ':\r\n      swtch: "' + sw + '"\r\n      func: ' + f + '\r\n      def: "' + d + '"\r\n';
const take = (s, k) => { const o = []; for (let i = 0; i < k; i++){ s.step(1); o.push(...s.takeBeeps()); } o.forEach(b => kinds.add(b.id)); return o; };
{ const m = section(M0, 'timers', T(0, {start:12, mode:'ON', countdownBeep:1, countdownStart:-2}) + T(1, {start:70, mode:'ON', minuteBeep:1}) + T(2, {start:4, mode:'ON', countdownBeep:2})); let s = MS.create(m, R0), l = take(s, 1300);
  const c = l.filter(b => b.id === 'countdown' && b.n === 0).map(b => b.v + '/' + b.tones[0][1]); ok(c.join() === '10/120,5/100,4/100,3/100,2/100,1/100', 'countdown of 12 s from 5 s, then the end of the timer: ' + c);
  ok(l.filter(b => b.id === 'timerEnd').map(b => b.n + '@' + Math.round(b.t / 100)).join() === '2@4,0@12', 'each timer says that it has elapsed, once'); ok(l.filter(b => b.id === 'minute').map(b => b.min).join() === '1', 'the minute is told: 1');
  ok(l.filter(b => b.id === 'countdown' && b.n === 2).map(b => b.say).join() === '3,2,1', 'countdown by voice'); ok(s.timer(0) === -1 && s.timer(2) === -9, 'the timers go on below 0: ' + s.timer(0) + ' ' + s.timer(2));
  s = MS.create(m, setKey(R0, 'beepMode', 'mode_quiet')); l = take(s, 1300); ok(l.some(b => b.id === 'countdown') && !l.some(b => b.id === 'timerEnd'), 'radio without sounds: the countdown alone, as the firmware'); }
{ const m = section(M0, 'customFn', F(0, 'SA2', 'PLAY_SOUND', 'Wrn1,1,1x') + F(1, 'SB2', 'PLAY_SOUND', 'Bp1,1,2') + F(2, 'SC2', 'PLAY_SOUND', 'Bp2,0,1x') + F(3, 'SD2', 'RESET', 'Tmr1,1')), s = MS.create(m, R0); ok(!take(s, 100).length, 'nothing moves: no beep');
  s.setSwitch(0, 2); let l = take(s, 100); ok(l.length === 1 && l[0].id === 'sf' && l[0].n === 0 && l[0].name === 'Wrn1' && B.plan(l[0].tones).list.length === 3, 'Play sound Warn 1: once, three beeps'); s.setSwitch(0, 0); take(s, 5); s.setSwitch(0, 2); ok(take(s, 50).length === 1, 'switched off and on: again');
  s.setSwitch(1, 2); l = take(s, 650); ok(l.map(b => b.t - l[0].t).join() === '0,200,400,600', 'repeated every 2 s'); s.setSwitch(2, 2); ok(!take(s, 100).some(b => b.name === 'Bp2'), 'a function turned off is silent');
  const st = s.save(); s.setSwitch(0, 0); s.step(5); s.setSwitch(0, 2); s.step(5); s.restore(st); ok(!s.takeBeeps().length, 'a try taken back leaves no beep'); }
{ const s = MS.create(setKey(M0, 'beepANACenter', 63), R0); s.setAnalog(0, 500); take(s, 10); s.setAnalog(0, 0); const l = take(s, 10); ok(l.length === 1 && l[0].id === 'centre' && l[0].n === 0 && l[0].file === 'midstck1', 'a stick back at its centre'); }
{ const m = M0.replace(/mixWarn: 0/, 'mixWarn: 3'), s = MS.create(m, R0), l = take(s, 900).filter(b => b.id === 'mixWarn'); ok(m !== M0 && l.length >= 2 && l.every(b => b.n === 3 && B.plan(b.tones).list.length === 3) && l[1].t - l[0].t === 400, 'mix warning 3: three beeps, every 4 s'); }
{ const m = M0.replace(/(?:mode: )31/g, 'mode: 0'), s = MS.create(m, R0); s.setTrimKey(1, true, true); let l = take(s, 2000); s.setTrimKey(1, true, false); take(s, 10); ok(l[0].id === 'trim' && l[0].v > 0 && l[l.length - 1].id === 'trimMax' && l[1].tones[0][0] > l[0].tones[0][0], 'a trim kept pressed: higher and higher, up to its end'); s.setTrimKey(1, false, true); l = take(s, 3000); { const i = l.findIndex(b => b.id === 'trimMid'); ok(i > 0 && l[i + 1].t === l[i].t && l[i + 2].t - l[i].t > 60 && l[l.length - 1].id === 'trimMin', 'back: a stop at the centre, then the other end'); } }
{ const s = MS.create(M0, R0); s.setTrimKey(1, true, true); ok(!take(s, 200).length, 'a trim turned off in the flight mode: silent, as on the radio'); }
ok([...kinds].sort().join() === 'centre,countdown,minute,mixWarn,sf,timerEnd,trim,trimMax,trimMid,trimMin', 'every kind seen: ' + [...kinds].sort());

/* the timer zone of the top bar, written as timerText() of the widget */
global.ETX_DATA = eval(fs.readFileSync(path.join(__dirname, '../src/etxdata.js'), 'utf8').replace('const ETX_DATA = ', '(').replace(/;\s*$/, ')'));
{ const Q = require('../src/radio.js').timerText, w = (v, name) => Q({v, name}, 2).join(' '); ok([w(0), w(65), w(-65), w(3725), w(-3600), w(9, 'Vol'), Q(null, 1).join(' ')].join('|') === 'TMR2 00:00|TMR2 01:05|TMR2 -01:05|TMR2 1:02:05|TMR2 -1:00:00|Vol 00:09|TMR1 00:00', 'timer zone: ' + w(-65)); }

/* what is heard */
const S = MS.SOUNDS, NB = {Bp1:1, Bp2:1, Bp3:1, Wrn1:3, Wrn2:3, Chee:3, Rata:11, Tick:3, Sirn:3, Ring:24, SciF:7, Robt:6, Chrp:7, Tada:5, Crck:10, Alrm:10};
for (const k of Object.keys(S)) ok(B.plan(S[k]).list.length === NB[k], k + ': ' + B.plan(S[k]).list.length + ' beeps');
ok(JSON.stringify(B.plan(S.Wrn1).list.map(b => [b.at, b.len])) === '[[0,120],[160,120],[320,120]]', 'Warn 1: 120 ms, 40 ms between'); ok(B.plan(S.Sirn).list.every(b => b.f === 450 && b.f2 === 770), 'the siren goes up at each repeat, from the same note');
ok(B.plan(S.Bp1, {len:1}).list[0].len === 120 && B.plan(S.Bp1, {len:-1}).list[0].len === 30 && B.plan(S.Bp1, {len:-2}).list[0].len === 20, 'Beep length of the radio'); ok(B.plan(S.Bp1, {pitch:30}).list[0].f === 2280, 'pitch of the radio');
ok(B.plan([[2400, 100, 20, 0x10, 0]]).now && B.plan([[2400, 100, 20, 0x12, 0]]).list.length === 1 && !B.plan(S.Bp1).now, 'at once: played once'); ok(!B.plan([]).list.length && !B.flashes(B.plan([])).length, 'nothing: nothing');
/* what is seen: one flash per beep, that the eye can tell apart */
for (const k of Object.keys(S)) for (const len of [-2, 0, 2]){ const p = B.plan(S[k], {len}), f = B.flashes(p), c = p.list.length; ok(c <= 6 ? f.length === c : f.length >= 6 && f.length <= c, k + ': ' + c + ' beeps, ' + f.length + ' flashes');
  ok(f.every((x, i) => x.len >= B.ON - 1 && (i === f.length - 1 || f[i + 1].at - x.at - x.len >= B.OFF - 1)), k + ' ' + len + ': each flash and each gap long enough'); const e = f[f.length - 1], pe = p.list[c - 1]; ok(e.at + e.len <= Math.max(pe.at + pe.len, 0) + 800, k + ' ' + len + ': the light does not trail behind the sound'); }
if (fails.length){ console.log(fails.slice(0, 12).join('\n')); console.log('beep: ' + fails.length + ' of ' + n + ' FAILED'); process.exit(1); }
console.log('beep: ' + n + ' checks OK, ' + tones + ' tones as the firmware');
