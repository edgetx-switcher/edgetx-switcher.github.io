const {REF, FIXT} = require('./paths.js');
const S = require('../src/core.js');
const SAMPLE = require('fs').readFileSync(REF + 'SCRIPTS/SWPAGE/TinyWhoop.txt', 'utf8');
let fails = 0;
const ok = (c, m) => { if (!c){ fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
const measure = (t, px, b) => [...t].reduce((a, ch) => a + px * (/[MW%]/.test(ch) ? 0.85 : /[A-Z0-9_]/.test(ch) ? (b ? 0.64 : 0.6) : 0.5), 0);
const env = {measure, screen:'480x320'};

// 1. round trip
const c1 = S.parse(SAMPLE);
const t1 = S.serialize(c1);
const c2 = S.parse(t1);
ok(S.semantic(c1) === S.semantic(c2), 'round trip keeps meaning');
ok(S.serialize(c2) === t1, 'serialize is stable (idempotent)');
ok(c1.pages.length === 5, '5 pages');
ok(t1 === SAMPLE, 'unchanged file written back identically');
const errs = S.validate(c1, env).filter(x => x.sev === 'error');
ok(errs.length === 0, 'sample has no error ' + JSON.stringify(errs.map(e => e.msg)));
const warns = S.validate(c1, env).filter(x => x.sev === 'warn');
console.log('   warnings:', warns.map(w => w.msg));

// 3. error detection
const bad = (txt, code) => { const c = S.parse(txt); const e = S.validate(c, env).filter(x => x.sev === 'error').map(x => x.code); ok(e.includes(code), 'detects ' + code + (e.includes(code) ? '' : ' got ' + e.join(','))); };
const base = '[GENERAL]\n[PAGE]\nNAME = A\n';
bad(base + 'GROUP = SW1 SW3 : RADIO\nSW1 = a, A, -, RED, -\nSW3 = c, C, -, RED, -\n', 'grpConsec');
bad(base + 'SW1 = a, A, L10, RED, -\nSW2 = b, B, L10 L11, RED, -\n', 'linkRule');
bad(base + 'GROUP = SW1 SW2 : RADIO\nSW1 = a, A, L10, RED, -\nSW2 = b, B, L11, RED, -\nSW3 = c, C, L10, RED, -\n', 'lsUsed');
{ const c = S.parse(base + 'SW1 = a, A, L10, RED, -\n[PAGE]\nNAME = B\nSW4 = b, B, L10, RED, -\n'); const e = S.validate(c, env).filter(x => x.sev === 'error');
  ok(e.length === 0, 'linked buttons (same outputs, outside groups) accepted ' + JSON.stringify(e.map(x => x.msg))); }
bad(base + 'SW1 = a, A, GV3=100, RED, -\n', 'gvTwo');
bad(base + 'GROUP = SW1 SW2 : RADIO\nSW1 = a, A, GV3=100/0, RED, -\nSW2 = b, B, GV3=0/1, RED, -\n', 'gvSameOff');
bad(base + 'SW1 = a, TOOLONGTEXT, -, RED, -\n', 'txtLen');
bad(base + 'SW1 = a b, A, -, RED, -\n', 'soundBad');
bad(base + 'SW1 = a, A, -, REDD, -\n', 'colorBad');
bad(base + 'SW1 = a, A, -, RED, -, BLINK=INACTIVE\n', 'blinkInactiveOff');
bad(base + 'GROUP = SW1 SW2 : RADIO\nSW1 = a, A, -, RED, -, TEXT_OFF=x\nSW2 = b, B, -, RED, -\n', 'textOffSingle');
bad(base + 'MAX_COLUMNS = 2\n', 'colsRows');
bad('[GENERAL]\nFOO = 1\n[PAGE]\n', 'unknownKey');
bad('[GENERAL]\nLOCK_ARMED = CH5 > 50\n[PAGE]\n', 'armedNeedsLock');
bad('[GENERAL]\n[PAGE]\n[STATUS]\nS1 = CH5\nS1 = 0, a, A, FILL\n', 'stColor');
bad('[GENERAL]\n[PAGE]\n[STATUS]\nS1 = 0, a, A, NONE\n', 'stNoCh');
bad('[GENERAL]\n[PAGE]\n[FOOTER_MENU]\nSWITCH = SW3_\n', 'fSwitchBtn');
bad('[GENERAL]\nPAGE_PREV = SA^, SA^\n[PAGE]\n', 'listDup');
bad('[GENERAL]\n[PAGE]\nSW1 = a, A, PAGE_NEXT, RED, -\n', 'pageOut');
// TITLE without name
{ const c = S.parse('[GENERAL]\n[PAGE]\nTITLE = YES\n'); ok(S.validate(c, env).some(x => x.code === 'titleNoName'), 'detects titleNoName'); }
// pictograms
ok(S.picto('£P£ARROW_L_OFF£P£').name === 'ARROW_L' && S.picto('£P£ARROW_L_OFF£P£').variant === 'OFF', 'picto parse');
ok(S.picto('£P£LOCK£P£').ok && !S.picto('£P£NOPE£P£').ok, 'picto known/unknown');
// new config is valid
const n = S.newCfg();
ok(S.validate(n, env).filter(x => x.sev === 'error').length === 0, 'new file is valid');
const nt = S.serialize(n); ok(S.semantic(S.parse(nt)) === S.semantic(n), 'new file round trip');
console.log(nt);
bad(base + 'SW1 = GLOBAL\n', 'globalName');
// several pages and nothing to turn them: a warning (no trim is taken by default); none with a Footer arrow or AUTO
const warnsOf = (txt) => S.validate(S.parse(txt), env).filter(x => x.sev === 'warn').map(x => x.code);
const two = '[GENERAL]\n[PAGE]\nSW1 = a, A, -, RED, -\n[PAGE]\nSW1 = b, B, -, RED, -\n';
ok(warnsOf(two).includes('noNav'), 'two pages, nothing to turn them: warned');
ok(!warnsOf(two.replace('[GENERAL]\n', '[GENERAL]\nPAGE_NEXT = AUTO\n')).includes('noNav'), 'with AUTO: no warning');
ok(!warnsOf(two + '[FOOTER_MENU]\nGROUP = SW6 : MOMENTARY\nSW6 = next, N, PAGE_NEXT, YELLOW, -\n').includes('noNav'), 'with a Footer arrow: no warning');
ok(!warnsOf(SAMPLE).includes('noNav'), 'delivered file: no warning');
// CRLF + BOM + unknown section preserved
const c3 = S.parse('﻿# hi\r\n[GENERAL]\r\nMUTE = SC-   # muet\r\n[PAGE]\r\nSW1 = a, A, -, RED, -\r\n[WHATEVER]\r\nX = 1\r\n');
const t3 = S.serialize(c3); ok(t3.includes('\r\n') && t3.includes('[WHATEVER]') && t3.includes('X = 1') && t3.includes('# muet') && t3.startsWith('# hi'), 'CRLF/comments/unknown kept');
console.log(fails ? fails + ' FAILED' : 'ALL OK');
process.exit(fails ? 1 : 0);
