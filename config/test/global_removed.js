/* [GLOBAL] no longer exists (SwPage 0.9.1): kept in place as an unknown section, written back unchanged, refused like the radio does */
const fs = require('fs'), U = require('../src/core.js'); const {FIXT} = require('./paths.js');
const txt = fs.readFileSync(FIXT + 'glob1.txt', 'utf8').replace(/\r?\n/g, '\r\n');
const c = U.parse(txt);
const same = U.serialize(c) === txt;
const errs = U.validate(c).filter(i => i.sev === 'error').map(i => i.code);
global.ETX_DATA = eval(fs.readFileSync('src/etxdata.js','utf8').replace('const ETX_DATA = ','(').replace(/;\s*$/,')'));
const R = require('../src/radio.js');
const r = R.load(txt, {gv:15}, '480x320');
console.log('byte-identical:', same, '| editor:', errs.join(','), '| radio port:', r.err ? r.err.msg : 'OK');
const ok = same && errs.includes('unknownSection') && r.err && /\[GLOBAL\]/.test(r.err.msg);
console.log(ok ? 'global_removed OK' : 'global_removed FAILED');
process.exit(ok ? 0 : 1);
