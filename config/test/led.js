/* The LEDs around the sticks (src/led.js): the same colours as EdgeTX 2.12.5, cycle by cycle, for its own scripts and for
   scripts written for the test (fixtures/led_reference.json.gz, recorded from the firmware by tools/oracle/leds.js).
   Then what the editor adds: missing script, error, endless script, other radios, a setting changed during the test. */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib'); const {src, fixtures} = (() => { const d = path.join(__dirname, '..', 'src'); return {src:d, fixtures:path.join(__dirname, 'fixtures')}; })();
const MS = require(path.join(src, 'modelsim.js')), LEDS = require(path.join(src, 'led.js')), DATA = require(path.join(src, 'leddata.js'));
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c){ bad++; if (bad < 25) console.log('  FAIL ' + m); } };
const rd = (f) => fs.readFileSync(path.join(fixtures, f), 'latin1'), cut = (tx) => tx.replace(/^customFn:[^\n]*\n(?:[ \t]+[^\n]*\n)*/m, '');
const sfs = (l) => 'customFn: \r\n' + l.map((f, i) => '   ' + (f.at === undefined ? i : f.at) + ':\r\n      swtch: "' + f.sw + '"\r\n      func: RGB_LED\r\n      def: "' + f.name + ',' + (f.off ? 0 : 1) + ',' + (f.once ? '1x' : 'On') + '"\r\n').join('');
const ref = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(fixtures, 'led_reference.json.gz'))));
const hex = (l) => l.map(c => c.map(v => v.toString(16).padStart(2, '0')).join('')).join(' ');
const text = (own) => (k) => own && own[k] !== undefined ? own[k] : DATA.scripts[k] !== undefined ? DATA.scripts[k] : null;
let cycles = 0, worst = 0;
ref.runs.forEach((R, i) => {
  const sim = MS.create(cut(rd(ref.model)) + sfs(R.fns), cut(rd(R.radio)) + (R.glob.length ? sfs(R.glob) : '')); sim.step(1);
  const E = LEDS.create(DATA); E.load(sim, 'tx15', text(ref.scripts)); let t = R.t0, k = 0, m = 0, diff = null; const flat = R.led;
  for (const [acts, len] of R.steps){
    for (const a of acts) if (a[0] === 'sw') sim.setSwitch(a[1], a[2]); else sim.setAnalog(a[1], a[2]);
    for (let q = 0; q < len; q++){
      t += 5; sim.step(5); E.cycle(t); const want = flat[k][1], got = hex(E.buf); cycles++;
      if (want !== got){ const W = want.split(' '), G = got.split(' '); let d = 0; W.forEach((w, j) => { for (let c = 0; c < 6; c += 2) d = Math.max(d, Math.abs(parseInt(w.substr(c, 2), 16) - parseInt(G[j].substr(c, 2), 16))); }); worst = Math.max(worst, d); if (d > 1 && !diff) diff = 'cycle ' + (t - R.t0) / 5 + '\n    radio  ' + want + '\n    editor ' + got; }
      if (++m >= flat[k][0]){ k++; m = 0; }
    }
  }
  ok(!diff, 'run ' + i + ' ' + R.fns.concat(R.glob).map(f => f.name + '@' + f.sw).join(' + ') + ' ' + diff);
});
console.log('  ' + ref.runs.length + ' runs, ' + cycles + ' cycles of ' + ref.firmware + ', largest difference of a colour: ' + worst + ' of 255');
/* ---------- what the editor adds ---------- */
const mk = (fns, radio) => { const s = MS.create(cut(rd(ref.model)) + sfs(fns), radio || cut(rd('radio_20261213.yml'))); s.step(1); return s; }, uniq = (E) => [...new Set(E.led.map(c => c.join()))].join(' ');
const OWN = {bad:'local n = 0\nreturn {run = function() local a = nil + 1 end}', loop:'return {run = function() while true do end end}', tone:'return {run = function() playTone(1) end}', none:'local a = 1', len:'return {run = function() for i = 0, 19 do setRGBLedColor(i, LED_STRIP_LENGTH, BLING_LED_STRIP_LENGTH or 0, 1) end applyRGBLedColors() end}',
  count:'n = (n or 0) return {init = function() n = n + 1 end, run = function() setRGBLedColor(0, n, 0, 0) applyRGBLedColors() end}', safe:'return {run = function() setRGBLedColor(0, (os or debug or coroutine or io.open("/etc/passwd") or loadScript("/etc/passwd")) and 1 or 2, 0, 0) applyRGBLedColors() end}'};
{ const E = LEDS.create(DATA), s = mk([{name:'nope', sw:'ON'}, {name:'bad', sw:'ON'}, {name:'loop', sw:'ON'}, {name:'none', sw:'ON'}, {name:'green', sw:'ON'}]); E.load(s, 'tx15', text(OWN)); for (let k = 1; k < 9; k++) E.cycle(k * 5);
  ok(E.missing.join() === 'nope' && E.errors.map(e => e.name).join() === 'none,bad,loop' && /^bad\.lua:2:/.test(E.errors[1].msg) && /CPU limit/.test(E.errors[2].msg), 'missing, wrong and endless scripts named: ' + JSON.stringify([E.missing, E.errors])); ok(uniq(E) === '0,50,0' && E.active, 'the others go on'); }
{ const E = LEDS.create(DATA), s = mk([{name:'red', sw:'SA2'}, {name:'blue', sw:'SA0'}]); s.setSwitch(0, 0); s.step(3); E.load(s, 'tx15', text()); const r0 = E.rev; ok(E.cycle(5) && uniq(E) === '0,0,50' && E.rev === r0 + 1, 'SA up: blue'); ok(!E.cycle(10) && E.rev === r0 + 1, 'nothing new: no change'); s.setSwitch(0, 2); s.step(3); E.cycle(15); ok(uniq(E) === '50,0,0', 'SA down: red');
  s.setSwitch(0, 1); s.step(3); E.cycle(20); ok(uniq(E) === '50,0,0', 'no function on: the LEDs keep their colour'); }
{ const E = LEDS.create(DATA), two = [{name:'rainbw', sw:'ON'}, {name:'red', sw:'ON'}], s = mk(two); E.load(s, 'tx15', text()); E.cycle(5); const r = E.rev; for (let k = 2; k < 40; k++) E.cycle(k * 5); ok(E.rev === r && uniq(E) === '50,0,0', 'two scripts on the same LEDs: the last one, and no change to draw'); }
{ const E = LEDS.create(DATA), s = mk([{name:'count', sw:'ON'}]); E.load(s, 'tx15', text(OWN)); E.cycle(5); E.follow(mk([{name:'count', sw:'ON'}])); E.cycle(10); ok(E.led[0][0] === 1, 'another model with the same functions: not started again'); E.load(s, 'tx15', text(OWN), true); ok(E.led[0][0] === 1, 'started again: the LEDs keep their colour'); E.load(s, 'tx15', text(OWN)); ok(uniq(E) === '0,0,0', 'radio switched on: LEDs off'); }
{ const E = LEDS.create(DATA), s = mk([{name:'len', sw:'ON'}]); for (const [v, want] of [['2.12.5', '26,0,1'], ['3.0.0', '26,20,1'], ['', '26,0,1']]){ E.load(s, 'tx15', text(OWN), false, v); E.cycle(5); ok(uniq(E) === want, 'EdgeTX ' + v + ': ' + uniq(E)); } }
{ const E = LEDS.create(DATA), s = mk([{name:'len', sw:'ON'}]); for (const [b, n3] of [['tx15', 26], ['gx15', 26], ['tx16smk3', 26], ['gx10', 26], ['st16', 24], ['t15pro', 7], ['t22', 7], ['t18h7', 7]]){ E.load(s, b, text(OWN)); E.cycle(5); ok(E.led[0][0] === n3, b + ': LED_STRIP_LENGTH ' + E.led[0][0] + ', in EdgeTX ' + n3); } }
{ const E = LEDS.create(DATA), s = mk([{name:'safe', sw:'ON'}]); E.load(s, 'tx15', text(OWN)); E.cycle(5); ok(E.led[0][0] === 2, 'a script has no file, no system, nothing to load'); }
for (const [b, n2] of [['tx15', 20], ['gx15', 20], ['tx16smk3', 20], ['gx10', 20], ['st16', 12], ['t15pro', 1], ['t22', 1], ['t18h7', 1], ['t15', 0], ['v12', 0], ['nosuch', 0]]){ const E = LEDS.create(DATA), bad2 = []; for (const n1 of Object.keys(DATA.scripts)){ E.load(mk([{name:n1, sw:'ON'}]), b, text()); for (let k = 1; k < 30; k++) E.cycle(k * 5); if (E.led.length !== n2 || E.errors.length || E.led.some(c => c.length !== 3 || c.some(v => !(v >= 0 && v <= 255 && Number.isInteger(v))))) bad2.push(n1); } ok(!bad2.length && LEDS.count(b) === n2, b + ': ' + n2 + ' LEDs, every script of EdgeTX ' + bad2.join()); }
{ const S2 = Object.assign({}, DATA.scripts), d = path.join(__dirname, '..', 'third_party', 'edgetx-leds'), f = fs.readdirSync(d).filter(x => x.endsWith('.lua')); ok(f.length === 21 && f.every(x => fs.readFileSync(path.join(d, x), 'utf8').split(/\r?\n/).filter(l => !/^\s*--(?!\[)/.test(l)).join('\n').replace(/^\n+/, '') === S2[x.slice(0, -4)]), 'the scripts of the editor are those of the folder, without their lines of comments'); }
if (bad) process.exitCode = 1; else console.log('led: ' + n + ' checks OK');
