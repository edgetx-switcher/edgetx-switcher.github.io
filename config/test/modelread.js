/* EdgeTX model files read in plain words (etxschema.js, etxyaml.js, modelread.js):
   - format made from the EdgeTX sources: versions, radios, limits of the TX15 (64 L, 64 mixes, 32 channels, 15 GV...);
   - every model and radio file of the fixtures read then written back identical to the byte, every key checked;
   - wrong files detected (unknown key, value out of range, unknown value, index too high, bad indentation, quotes);
   - radio.yml checksum (CRC16 CCITT: reference value of "123456789" = 0x29B1);
   - decoding of every form of source, switch, logical switch and special function, numbering as on the radio;
   - the user's TinyWhoop: channels, chains, logical switches, special functions, global variables. */
const fs = require('fs');
const {FIXT} = require('./paths.js');
const SCH = require('../src/etxschema.js'), Y = require('../src/etxyaml.js'), MR = require('../src/modelread.js');
let bad = 0; const ok = (c, w) => { if (!c){ bad++; console.log('FAIL -', w); } else console.log('ok -', w); };
const rd = f => fs.readFileSync(FIXT + f, 'latin1');

/* ---------- the format ---------- */
ok(['2.10.7', '2.11.9', '2.12.6'].every(v => SCH.versions[v]), 'format: EdgeTX 2.10, 2.11 and 2.12 ' + Object.keys(SCH.versions));
ok(Object.keys(SCH.versions['2.12.6']).length >= 30 && SCH.versions['2.12.6'].gx10 && SCH.versions['2.12.6'].tx15, 'format: every radio of 2.12.6, TX15 among them');
const tx = Y.schemaFor('2.12.5', 'tx15').get('tx15'), MD = Y.fields(tx.model);
const arr = n => Y.field(MD, n);
ok(arr('logicalSw')[2] === 64 && arr('mixData')[2] === 64 && arr('limitData')[2] === 32 && arr('customFn')[2] === 64 && arr('flightModeData')[2] === 9 && arr('gvars')[2] === 15 && arr('expoData')[2] === 64 && arr('curves')[2] === 32,
  'TX15 limits from the firmware: 64 L, 64 mixes, 32 channels, 64 SF, 9 FM, 15 GV, 64 inputs, 32 curves');
ok(Y.schemaFor('2.12.0', null).version === '2.12.6' && Y.schemaFor('2.11.3', null).version === '2.11.9' && Y.schemaFor('2.9.4', null) === null, 'format: same minor version, unknown version refused');

/* ---------- files read and written back ---------- */
const files = [['tinywhoop_20261213.yml', 'model'], ['model1.yml', 'model'], ['fakesd/SD/MODELS/model1.yml', 'model'], ['fakesd/SD/MODELS/DELETED/model01.yml', 'model'], ['radio_20261213.yml', 'radio'], ['radio.yml', 'radio']];
for (const [f, kind] of files){
  if (!fs.existsSync(FIXT + f)) continue;
  const txt = rd(f), radio = kind === 'radio' ? txt : null;
  const r = Y.read(txt, {kind, board:kind === 'radio' ? (/^board: (\S+)/m.exec(txt) || [])[1] : 'tx15'});
  const handMade = /fakesd/.test(f);    /* written by hand for other tests, not by a radio: other spacing */
  if (!handMade) ok(r.known && r.roundTrip, f + ': read then written back identical to the byte (' + txt.length + ' octets)');
  else { const again = Y.serialize(r.doc, r.rootIdx); ok(r.known && !r.roundTrip && JSON.stringify(Y.obj(Y.parse(again).root)) === JSON.stringify(Y.obj(r.doc.root)) && Y.read(again, {kind, board:'tx15'}).roundTrip,
    f + ': other spacing, rewritten the radio\'s way with the same content, then stable'); }
  ok(r.issues.length === 0, f + ': ' + (r.stats ? r.stats.fields : 0) + ' settings checked against EdgeTX ' + r.version + ' ' + r.board + ', ' + r.issues.length + ' difference(s) ' + JSON.stringify(r.issues.slice(0, 3)));
}
/* LF files (written by a computer) are read and written back with LF */
{ const lf = rd('tinywhoop_20261213.yml').replace(/\r\n/g, '\n'), r = Y.read(lf, {board:'tx15'}); ok(r.roundTrip && r.issues.length === 0, 'LF line ends: identical, no difference'); }
/* "- key: value" lists (other programs): same content as the radio's form */
{ const t1 = 'semver: 2.12.5\nheader: \n   name: "X"\nmixData: \n -\n   destCh: 0\n   srcRaw: "I0"\n -\n   destCh: 1\n   srcRaw: "I1"\n';
  const t2 = 'semver: 2.12.5\nheader:\n  name: "X"\nmixData:\n  - destCh: 0\n    srcRaw: "I0"\n  - destCh: 1\n    srcRaw: "I1"\n\n# comment\n';
  const a = Y.read(t1, {board:'tx15'}), b = Y.read(t2, {board:'tx15'});
  ok(a.roundTrip && !b.roundTrip && JSON.stringify(Y.obj(a.doc.root)) === JSON.stringify(Y.obj(b.doc.root)) && b.issues.length === 0 && Y.serialize(b.doc, b.rootIdx) === t1, '"- key: value" lists, blank lines, comments: same content, rewritten the radio\'s way'); }
/* the radio is found from the file when radio.yml is missing */
{ const r = Y.read(rd('tinywhoop_20261213.yml')); ok(r.issues.length === 0 && r.boardGuessed, 'radio worked out from the model alone: ' + r.board); }

/* ---------- wrong files ---------- */
const base = rd('tinywhoop_20261213.yml');
const wrong = {
  key:base.replace('thrTrim: 0', 'thrTrimm: 0'), range:base.replace('destCh: 0', 'destCh: 40'), enum:base.replace('mltpx: ADD', 'mltpx: ADDX'),
  index:base.replace('\r\n   59:\r\n', '\r\n   64:\r\n'), quote:base.replace('name: "TinyWhoop"', 'name: TinyWhoop')};
for (const [id, txt] of Object.entries(wrong)){ const r = Y.read(txt, {board:'tx15'}); ok(r.issues.some(x => x.id === id), 'wrong file detected: ' + id + ' ' + JSON.stringify(r.issues[0])); }
{ const txt = base.replace('   destCh: 0', '    destCh: 0'), r = Y.read(txt, {board:'tx15'}); ok(!r.roundTrip, 'bad indentation: writing back would differ (detected)'); }
{ let err = null; try { Y.parse('semver: 2.12.5\r\n:::\r\n'); } catch (e) { err = e; } ok(err && /line 2/.test(err.message), 'unreadable line: refused with its number'); }

/* ---------- radio.yml checksum ---------- */
{ const r = rd('radio_20261213.yml'); ok(Y.checksum(r) === Y.declaredChecksum(r), 'radio.yml: checksum ' + Y.declaredChecksum(r) + ' recomputed'); }
ok((() => { let c = 0xFFFF; for (const b of Buffer.from('123456789')){ c ^= b << 8; for (let k = 0; k < 8; k++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; } return c === 0x29B1; })()
  && Y.checksum('checksum: 1\r\n123456789') === 0x29B1, 'CRC16 CCITT reference value (0x29B1)');

/* ---------- decoding: sources, switches (yaml_datastructs_funcs.cpp) ---------- */
const ctx = {inputs:{0:'Rud', 3:'Ail'}, sensors:{0:'1RSS', 2:'RQly'}, swType:{}, swName:{}, gvNames:{0:'GzR'}, chNames:{4:'ARM'}, potNames:{}};
const S = (x) => MR.src(x, ctx).t, W = (x) => MR.sw(x, ctx).t;
const srcCases = {'"I0"':'[I1] Rud', 'I3':'[I4] Ail', 'I5':'[I6]', 'ls(18)':'L18', 'ch(4)':'CH5 ARM', 'gv(0)':'GV1 GzR', 'gv(2)':'GV3', 'tr(0)':'TR1', 'tele(0)':'1RSS', 'tele(-2)':'RQly-', 'tele(+2)':'RQly+',
  'CYC2':'CYC2', 'Tmr1':'Tmr1', 'TIMER2':'Tmr2', 'T1':'Trim Rud', 'Thr':'Thr', 'SA':'SA', 'SW3':'SW3', 'P1':'P1', 'MAX':'MAX', 'NONE':'—', 'lua(0,2)':'LUA1:3', 'GR1':'GR1', '!SB':'!SB', '!ls(3)':'!L3', 'TX_VOLTAGE':'TX_VOLTAGE'};
for (const [k, v] of Object.entries(srcCases)) ok(S(k) === v, 'source ' + k + ' -> ' + v + ' (' + S(k) + ')');
ok(MR.src('ls(18)', ctx).ref.n === 18 && MR.src('ch(4)', ctx).ref.n === 4 && MR.src('gv(0)', ctx).ref.n === 0 && MR.src('I3', ctx).ref.n === 3, 'source references (L18 = file 17, CH5 = ch(4), GV1 = gv(0), I4 = I3)');
const swCases = {'"SA0"':'SA↑', 'SA1':'SA−', 'SB2':'SB↓', '!SC1':'!SC−', 'SW12':'SW1↓', 'SW10':'SW1↑', 'L9':'L9', '!L21':'!L21', 'FM0':'FM0', 'FM3':'FM3', 'T1':'1RSS', 'T3':'RQly', 'ON':'ON', 'NONE':'—', 'TR2+':'TR2+', 'TrimEleUp':'Ele↑', '6P02':'6P1-3', 'TELEMETRY_STREAMING':'Tele'};
for (const [k, v] of Object.entries(swCases)) ok(W(k) === v, 'switch ' + k + ' -> ' + v + ' (' + W(k) + ')');
ok(MR.sw('L9', ctx).ref.n === 9 && MR.sw('FM3', ctx).ref.n === 3 && MR.sw('T3', ctx).ref.n === 2, 'switch references: L9 = file 8 (written "L9"), FM3, sensor T3 = third sensor');
const N = (x) => MR.numSrc(x, ctx, '%').t;
ok(N('100') === '100%' && N('-35') === '-35%' && N('gv(0)') === 'GV1 GzR' && N('GV1') === 'GV1 GzR' && N('-GV2') === '-GV2' && N('"ls(2)"') === 'L2', 'weights: numbers, global variables (gv(0), GV1, -GV2) and sources');
ok(JSON.stringify(MR.fmOff('010000001')) === '[1,8]', 'flight modes: a set bit = line off in that mode (FM1, FM8)');

/* ---------- logical switch families ---------- */
const L = (f, d) => MR.lsDef(f, d, ctx);
ok(L('FUNC_AND', 'SB2,SF2').a.t === 'SB↓' && L('FUNC_AND', 'SB2,SF2').b.t === 'SF↓', 'LS AND: two switches');
ok(L('FUNC_STICKY', 'L8,SE0').a.t === 'L8' && L('FUNC_STICKY', 'L8,SE0').refs[0].n === 8, 'LS Sticky: set L8 (reference to L8)');
ok(L('FUNC_VNEG', 'Thr,-95').a.t === 'Thr' && L('FUNC_VNEG', 'Thr,-95').b.t === '-95', 'LS a<x: source and value');
ok(L('FUNC_GREATER', 'ch(0),I1').b.t === '[I2]', 'LS a>b: two sources');
ok(L('FUNC_EDGE', 'SA2,5,<').b.t === '0.5 s' && L('FUNC_EDGE', 'SA2,5,<').c.hold === true && !L('FUNC_EDGE', 'SA2,5,<').c.open && L('FUNC_EDGE', 'SA2,5,-').c.open === true && !L('FUNC_EDGE', 'SA2,5,-').c.hold && L('FUNC_EDGE', 'SA2,0,30').c.t === '3 s', 'LS Edge: times in tenths, "-" = no upper limit, "<" = true while held (no release awaited)');
ok(L('FUNC_TIMER', '10,25').a.t === '1 s' && L('FUNC_TIMER', '10,25').b.t === '2.5 s', 'LS Timer: on / off times');
ok(L('FUNC_DIFFEGREATER', 'Thr,10').fam === 'diff' && L('FUNC_VPOS', 'tele(0),30').tele, 'LS Δ≥x; telemetry value flagged as raw unit');

/* ---------- special functions ---------- */
const C = (f, d) => MR.cfDef(f, d, ctx);
ok(C('OVERRIDE_CHANNEL', '4,-100,1').params.map(p => p.t).join('|') === 'CH5 ARM|-100%' && C('OVERRIDE_CHANNEL', '4,-100,1').active, 'SF Override: CH5 (written 4), value, active');
ok(C('ADJUST_GVAR', '0,Cst,25,1').params.map(p => p.t).join('|') === 'GV1 GzR|Cst|25' && C('ADJUST_GVAR', '1,Src,P1,0').params[2].t === 'P1' && !C('ADJUST_GVAR', '1,Src,P1,0').active, 'SF Adjust GV: index, mode, value or source, active flag');
ok(C('PLAY_SCRIPT', 'swpage,1,On').params[0].t === 'swpage' && C('PLAY_SCRIPT', 'swpage,1,On').repeat === 'On', 'SF Lua script: name, repeat On');
ok(C('PLAY_TRACK', 'hello,0,1x').active === false && C('PLAY_TRACK', 'hello,0,1x').repeat === '1x', 'SF play track: off, 1x');
ok(C('DISABLE_TOUCH', '1').active === true && C('DISABLE_TOUCH', '1').params.length === 0, 'SF without parameter: only the active flag');
ok(C('RESET', 'Tmr1,1').params[0].t === 'Tmr1' && C('RESET', '2,1').params[0].t === 'RQly', 'SF reset: timer or sensor');
ok(C('SET_TIMER', 'Tmr2,90,1').params.map(p => p.t).join('|') === 'Tmr2|90 s', 'SF set timer');

/* ---------- the user's TinyWhoop, as on the radio ---------- */
const o = MR.build(rd('tinywhoop_20261213.yml'), rd('radio_20261213.yml'));
ok(o.name === 'TinyWhoop' && o.read.board === 'tx15' && !o.read.boardGuessed && o.read.issues.length === 0 && o.radioRead.issues.length === 0, 'TinyWhoop + radio.yml: tx15 given by radio.yml, no difference');
const ch = n => o.channels.find(c => c.n === n);
ok(ch(1).lines[0].src.t === '[I4] Ail' && ch(4).lines[0].src.t === '[I1] Rud', 'CH1 = [I4] Ail, CH4 = [I1] Rud (AETR)');
ok(ch(3).lines[0].weight.t === 'GV1 GzR' && ch(3).lines[0].offset.t === 'GV2 GzD' && ch(3).lines[0].name === 'max', 'CH3: weight GV1 GzR, offset GV2 GzD');
ok(ch(5).lines[0].src.t === 'MAX' && ch(5).lines[0].sw.t === 'L9' && ch(5).lines[0].name === 'ARM', 'CH5 ARM: MAX if L9');
ok(ch(9).lines.map(x => x.mltpx + ':' + x.sw.t + ':' + x.weight.t).join(' ') === 'ADD:L10:-100% REPL:L11:0% REPL:L12:100%', 'CH9: three lines, replace');
ok(ch(8).lines[0].sw.t === 'SC↓' && ch(11).lines[0].src.t === 'L18', 'CH8 if SC↓; CH11 source L18');
const l = n => o.lsByN[n];
ok(o.ls.map(x => x.n).join(',') === '7,8,9,10,11,12,16,17,18,19,20,21,60', 'logical switches numbered as on the radio: L7…L21, L60');
ok(l(9).func === 'FUNC_STICKY' && l(9).def.a.t === 'L8' && l(9).def.b.t === 'SE↑', 'L9 = Sticky set L8, reset SE↑ (SE 2 positions from radio.yml)');
ok(l(8).def.a.t === 'SE↓' && l(8).and.t === 'L16', 'L8 = SE↓ AND SF↓, and only if L16');
ok(l(16).def.a.t === 'Thr' && l(16).def.b.t === '-95' && l(19).def.a.t === 'S1' && l(20).def.b.t === '!SC−', 'L16 = Thr < -95, L19 = S1 < -90 (P1 is labelled S1 on the TX15), L20 = L19 AND !SC−');
ok(l(10).persist && !l(9).persist, 'L10 persistent, L9 not');
const tree = MR.expand(o, {k:'ls', n:9}, new Set());
ok(tree.kids[0].ls.n === 8 && tree.kids[0].kids[0].ls.n === 16, 'chain of CH5: L9 <- L8 <- L16');
ok(o.sfs.map(s => 'SF' + s.n + ':' + s.func).join(' ') === 'SF2:DISABLE_TOUCH SF3:RGB_LED SF4:RGB_LED SF5:RGB_LED SF6:PLAY_SCRIPT SF7:PLAY_SCRIPT', 'special functions SF2…SF7 (file 1…6)');
ok(o.sfs[5].def.params[0].t === 'swpage' && o.sfs[0].sw.t === 'L60', 'SF7 = Lua script swpage, SF2 if L60');
ok(o.gvars[0].name === 'GzR' && o.gvars[0].vals[0].v === 80 && o.gvars[1].vals[0].v === -20 && o.gvars[0].vals[1].link === 0, 'GV1 GzR = 80, GV2 GzD = -20 in FM0, other modes = FM0');
ok(o.switches.find(s => s.name === 'SE').type === '2POS' && o.switches.find(s => s.name === 'SF').type === 'TOGGLE' && o.switches.find(s => s.name === 'SA').warn === 'up', 'switches: SE 2 positions, SF momentary, SA expected up at start');
ok(o.switches.map(s => s.name).join(',') === 'SA,SB,SC,SD,SE,SF,SW1,SW2,SW3,SW4,SW5,SW6' && o.switches.find(s => s.name === 'SW1').fs.start === 'START_PREVIOUS', 'switches: SA…SF and SW1…SW6 by name (customSwitches written "SW1:"), no other');
ok(o.fms[0].trims.length === 4 && o.fms[0].trims.every(x => x.kind === 'off') && o.fms[0].trims.map(x => x.name).join() === 'Rud,Ele,Thr,Ail', 'FM0 trims: Rud, Ele, Thr, Ail, all off (mode 31)');
{ const o2 = MR.build(rd('tinywhoop_20261213.yml'), null), m0 = o2.mixes[0];
  ok(m0.raw.carryTrim === '1' && m0.trim === false && o2.mixes.every(x => x.trim === (x.raw.carryTrim === '0')), 'mixes: carryTrim 1 = no trim added (mixer.cpp adds the trim when carryTrim is 0); the TinyWhoop mixes have none'); }
{ const T = MR.build(rd('tinywhoop_20261213.yml').replace('trim: \r\n         0:\r\n            value: 0\r\n            mode: 31', 'trim: \r\n         0:\r\n            value: 12\r\n            mode: 0'), null);
  const tr = T.fms[0].trims[0]; ok(tr.kind === 'own' && tr.value === 12, 'trim mode 0 in FM0 = own trim, value 12');
  ok(JSON.stringify(MR.build(rd('tinywhoop_20261213.yml'), null).fms[0].trims.map(x => x.kind)) === '["off","off","off","off"]', 'trims without radio.yml'); }
{ const bad = JSON.stringify(o, (k, v) => (k === 'read' || k === 'radioRead' || k === 'raw' || k === 'model' || k === 'radio') ? undefined : v); ok(!/NaN|undefined/.test(bad), 'nothing decoded as NaN or undefined'); }
ok(o.outputs[0].min === '-100.0' && o.outputs[0].max === '100.0' && !o.outputs[0].set, 'outputs absent from the file: default -100 / 100');
ok(o.warnings.length === 1 && o.warnings[0].id === 'lsLater' && o.warnings[0].n === 8, 'one remark: L8 uses L16, computed after it');
/* a file of another version than the radio's formats: read anyway, said */
{ const old = rd('tinywhoop_20261213.yml').replace('semver: 2.12.5', 'semver: 2.9.4'), p = MR.build(old, null); ok(!p.read.known && p.ls.length === 13, 'EdgeTX 2.9: read without format check, content still decoded'); }

console.log(bad ? bad + ' FAIL' : 'all model reading tests OK');
process.exit(bad ? 1 : 0);
