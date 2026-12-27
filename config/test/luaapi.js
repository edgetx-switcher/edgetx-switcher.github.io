/* What the editor gives to a Lua script against what EdgeTX 2.12.5 gives to it (fixtures/luaapi_reference.json.gz, recorded from the firmware by tools/oracle/lua_api/record.py):
   every source, every position of switch and the whole model on two models, the answers to 209 good and bad calls, and the announcements of a script over 155 gestures. */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib'), S = (f) => require(path.join(__dirname, '..', 'src', f)), L = S('luafn.js'), DATA = S('leddata.js'), SIM = S('modelsim.js');
const REF = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(__dirname, 'fixtures', 'luaapi_reference.json.gz')))), lua = (f) => fs.readFileSync(path.join(__dirname, '..', 'tools', 'oracle', 'lua_api', f), 'utf8');
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c){ bad++; if (bad < 30) console.log('  FAIL ' + m); } };
const esc = (x) => x.replace(/[\u0080-\u00ff]/g, c => [...Buffer.from(c, 'utf8')].map(b => '\\x' + b.toString(16)).join('')), rows = (l, re) => l.map(x => re.exec(x)).filter(Boolean);
/* the same radio, in the same state as the firmware when it wrote its lines */
function radio(model, rd, lines){
  const s = SIM.create(model, rd); for (let i = 0; i < 4; i++) s.setAnalog(i, -1024); s.model.pots.forEach((p, i) => s.setPot(i, -1024));
  for (const m of rows(lines, /^src\|(SW\d)\|[^|]*\|[^|]*\|[^|]*\|(-?\d+)/)) s.setFs(s.model.swNames.indexOf(m[1]), m[2] === '1024'); s.step(100);
  for (const m of rows(lines, /^src\|ls(\d+)\|[^|]*\|[^|]*\|[^|]*\|(-?\d+)/)){ const k = +m[1] - 1; if (s.model.ls[k].func === 'FUNC_STICKY' && (m[2] === '1024') !== !!s.state().ls[k]){ s.setStickySwitch(k, m[2] === '1024'); s.step(5); } } return s;
}
/* the script writes in a file on the radio; here, in a list */
function written(s, code, o){
  const out = []; let now = 0; const H = L.host(s, Object.assign({time:() => now, fx:(x) => { if (x.k === 'file' && /^\/P\//.test(x.v)) out.push(x.v.slice(3).replace(/\n$/, '')); }, lang:'en', board:'tx15', version:'2.12.5'}, o)), Q = L.state(DATA, H);
  const z = Q.add('local OUT = {}\n' + code.replace(/\\128-\\255/g, '\\194\\128-\\255').replace('io.open("/probe.txt", "w")', 'nil').replace(/io\.write\(f, /g, '(function(x) OUT[#OUT + 1] = x end)(').replace('io.close(f)', 'for i = 1, #OUT do playFile("/P/" .. OUT[i]) end'), 'probe');
  for (let i = 0; i < 400 && !z.err; i++){ s.step(1); now++; if (i % 5 === 0) z.run('run'); } ok(!z.err, z.err); return out.map(esc);
}
/* what cannot be the same: the name of the board (the firmware is built for a computer), the clock, the address of a table, the free number of seconds of the radio */
const own = (l) => /^(ver|tg)\|/.test(l) || /^src\|clock\|/.test(l) ? '' : l;
const key = (l) => { const p = l.split('|'); return ['mix', 'in', 'gv'].includes(p[0]) ? p.slice(0, 3).join('|') : ['sw', 'src'].includes(p[0]) ? '' : p.slice(0, 2).join('|'); };
for (const name of ['full', 'rich']){
  const R = REF[name], s = radio(R.model, R.radio, R.lines); s.step(400); const got = written(s, lua('full.lua'), {lang:rows(R.lines, /voice=(\w+)/)[0][1]}); ok(got.length === R.lines.length, name + ': ' + got.length + ' lines, ' + R.lines.length + ' from the firmware');
  const turn = new Set(s.model.ls.flatMap((l, i) => l.func === 'FUNC_TIMER' ? ['sw|L' + String(i + 1).padStart(2, '0'), 'src|ls' + (i + 1)] : []));   /* a Timer function turns on and off by itself */
  R.lines.forEach((l, i) => { if (/^sw\|Act\|/.test(l) || turn.has(l.split('|').slice(0, 2).join('|'))) return; ok(own(got[i] || '') === own(l), name + ' line ' + i + ' (' + key(l) + ')\n    editor   ' + got[i] + '\n    firmware ' + l); });
}
{ const s = radio(REF.full.model, REF.full.radio, REF.full.lines), N = (x) => String(x).replace(/ to '[\w.?]+' /g, ' ').replace(/^(\d+\|get\w+\().*?\) true/, '$1..) true').replace(/count\) true ; .*/, '').replace(/\\x0a.*/, '').replace(/\\x[89a-f][0-9a-f]/g, '?'), got = written(s, lua('args.lua'), {leds:26, led:{set:() => true, apply(){}}, lang:'fr'});
  ok(got.length === REF.args.lines.length, 'args: ' + got.length + ' answers'); REF.args.lines.forEach((l, i) => ok(N(got[i]) === N(l), 'answer ' + l.split('|')[0] + '\n    editor   ' + got[i] + '\n    firmware ' + l)); }
/* the announcements, in time: the logical switches of the radio are read every 100 ms, the scripts every 50 ms */
{ const s = radio(REF.full.model, REF.full.radio, REF.full.lines), got = []; let t = 0; const V = L.live(DATA, (x) => { if (x.k === 'file') got.push([t, x.v.replace(/\.wav$/, '')]); }), code = fs.readFileSync(path.join(__dirname, 'fixtures', 'lua', 'voice.lua'), 'utf8');
  V.load(s, L.scripts(s, []).map(x => Object.assign(x, {code})), {lang:'fr', board:'tx15', version:'2.12.5'});
  for (const g of REF.voice.gestures) if (g[0] === 'sw') s.setSwitch(s.model.swNames.indexOf(g[1]), g[2] + 1); else if (g[0] === 'ana'){ if (g[1] < 4) s.setAnalog(g[1], g[2]); else s.setPot(g[1] - 4, g[2]); } else for (let i = 0; i < g[1] / 10; i++){ s.step(1); t++; V.step(1); }
  const want = REF.voice.play.filter(x => x[0] > 100).map(([a, b]) => [a, b.replace(/\.wav$/, '')]), rest = got.filter(x => x[0] > 100); let far = 0;
  for (const [a, f] of want){ const i = rest.findIndex(x => x[1] === f && Math.abs(x[0] - a) <= 20); ok(i >= 0, 'announcement of the firmware at ' + a * 10 + ' ms: ' + f); if (i >= 0){ far = Math.max(far, Math.abs(rest[i][0] - a)); rest.splice(i, 1); } } ok(!rest.length, 'announcements the firmware does not make: ' + JSON.stringify(rest)); ok(want.length > 50, want.length + ' announcements');
  console.log('  ' + want.length + ' announcements over ' + REF.voice.gestures.filter(g => g[0] !== 'wait').length + ' gestures, ' + far * 10 + ' ms apart at most'); }
/* the outputs of a mix script, as another script sees them: their names, and whether the radio still offers them when the menu of the mix scripts is off */
for (const [m, r, line] of REF.mixes.got){ const s = SIM.create(m, r), got = [], o = require('../src/etxyaml.js'), V = L.live(DATA, (x) => { if (x.k === 'file') got.push(x.v.slice(3).trim()); }), code = REF.mixes.script.replace('io.open("/probe.txt", "w")', 'nil').replace('io.write(f, ', '(function(x) playFile("/P/" .. x) end)(').replace('io.close(f)', '');
  V.load(s, L.scripts(s, L.mixScripts(o.obj(o.parse(m).root))).map(x => Object.assign(x, {code:x.kind === 'mix' ? REF.mixes.mix : code})), {}); for (let i = 0; i < 200; i++){ s.step(1); V.step(1); }
  ok(got.join() === line, 'outputs of a mix script\n    editor   ' + got.join() + '\n    firmware ' + line); }
/* the buttons of the radio in groups: what they leave on, and the channels that follow the groups */
{ const B = REF.buttons, s = SIM.create(B.model, REF.full.radio), got = [], V = L.live(DATA, (x) => { if (x.k === 'file') got.push(x.v); }), go = (k) => { for (let i = 0; i < k; i++){ s.step(1); V.step(1); } }; V.load(s, L.scripts(s, []).map(x => Object.assign(x, {code:B.script})), {});
  const last = (l) => l.map(x => x.replace('/P/', '')).filter((x, i, a) => i === a.length - 1 || a[i + 1].slice(0, 6) !== x.slice(0, 6)), idx = [1, 2, 3, 4, 5, 6].map(k => s.model.swNames.indexOf('SW' + k)); go(60); for (const p of B.press){ const i = idx[p - 1]; s.pressFs(i, !s.state().cfs[i]); go(40); }
  /* the script may read the buttons one cycle before the channels follow: only the end of each press is compared */
  ok(last(got).join() === last(B.play).join(), 'buttons in groups\n    editor   ' + last(got).join(' | ') + '\n    firmware ' + last(B.play).join(' | ')); ok(last(got).length > 15, last(got).length + ' states of the buttons'); }
if (bad){ console.log(bad + ' FAIL of ' + n); process.exitCode = 1; } else console.log('luaapi: ' + n + ' checks OK');
