const {REF, FIXT} = require('./paths.js');
global.ETX_DATA = eval(require('fs').readFileSync('src/etxdata.js','utf8').replace('const ETX_DATA = ','(').replace(/;\s*$/,')'));
const R = require('../src/radio.js'); const fs = require('fs');
const radio = {gv:15}; let bad = 0;
const dir = REF + 'SCRIPTS/SWPAGE/';
const files = [dir + 'TinyWhoop.txt', ...fs.readdirSync(dir + 'LANG').map(l => dir + 'LANG/' + l + '/MODEL_EXAMPLE.txt')];
for (const scr of ['480x320', '480x272', '320x240', '800x480']){
  for (const f of files){
    const r = R.load(fs.readFileSync(f, 'utf8'), radio, scr);
    if (r.err){ console.log(scr, f.replace(dir, ''), 'ERR', r.err.msg); if (scr === '480x320' || scr === '800x480') bad++; }
    else if (f.endsWith('TinyWhoop.txt')) console.log(scr, 'TinyWhoop OK: rh', r.layouts[1].rh, 'tiers', r.layouts.slice(1).map(L => L.tier).join(','), 'status fi', r.S.fi, 'rs', r.S.rs, 'footer y0', r.FL && r.FL.y0);
  }
}
const t = fs.readFileSync(dir + 'TinyWhoop.txt', 'utf8');
const tests = [['SW1 = pcent_1,', 'SW1 = pcent 1,'], ['HIGHLIGHT = FRAME', 'HIGHLIGHT = FRAMES'], ['MAX_COLUMNS    = 6', 'MAX_COLUMNS    = 2']];
for (const [a, b] of tests){ const r = R.load(t.replace(a, b), radio, '480x320'); console.log(JSON.stringify(b), '->', r.err ? r.err.ln + ' | ' + r.err.msg : 'ok'); if (!r.err) bad++; }
console.log(bad ? bad + ' PROBLEM(S)' : 'loader OK');
process.exit(bad ? 1 : 0);
