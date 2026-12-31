// Everything a language of the interface has to say, read in the sources: the texts by name (UI_TEXT), the pairs [French, English] written beside what they
// name (catalogue of needs, profiles), the remarks of the checks and the names of the colours.
//   node tools/lang_keys.js          writes src/lang/keys.json, the list that build.py follows; to run again after any change of a text
//   node tools/lang_keys.js <code>   lists the texts that src/lang/<code>.json lacks, and those it has for nothing
const fs = require('fs'), path = require('path'), vm = require('vm'), SRC = path.join(__dirname, '..', 'src');
const FILES = ['core', 'etxdata', 'radio', 'draw', 'i18n', 'model', 'etxschema', 'etxyaml', 'modelread', 'modelsim', 'modeledit', 'links', 'wires', 'leddata', 'luamdl', 'luafn', 'led', 'radioart', 'pdffont', 'pdf', 'wireprint', 'wireui', 'fcsheet', 'modelui', 'profiles'];
const read = (f) => fs.readFileSync(path.join(SRC, f + '.js'), 'utf8');
const ctx = {console, navigator:{language:'en'}, Math, Date}; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(FILES.map(read).join('\n') + ';globalThis.OUT = {UI_TEXT, COLOR_NAMES, MSG:SWP.MSG, WIRES, PROFILES};', ctx);
const O = ctx.OUT, out = {ui:{}, ph:{}, msg:{}, col:{}}, both = (o, a) => { for (const k of Object.keys(a.en)) o[k] = [a.fr[k], a.en[k]]; };
both(out.ui, O.UI_TEXT); both(out.msg, O.MSG); both(out.col, O.COLOR_NAMES);
/* the names written on the radio (tag: six letters) stay French or English */
const seen = new Set(), pair = (x) => { if (x[0] !== undefined && x[1] !== undefined && /[A-Za-zÀ-ÿ]{2}/.test(x[1])) out.ph[x[0] + '\u0001' + x[1]] = [x[0], x[1]]; };
const isPair = (x) => Array.isArray(x) && x.length === 2 && x.every(y => typeof y === 'string');
function walk(x, k){ if (x === null || typeof x !== 'object' || seen.has(x)) return; if (k === 'tag') return; if (isPair(x) && ['n', 'on', 'off', 'note', 'ground', 'title', 'adj', ''].includes(k)){ pair(x); return; } seen.add(x); for (const q of Object.keys(x)) walk(x[q], Array.isArray(x) || /^(bf|inav|ap|rf|none|quad|plane|glider|heli|car|boat|safe|fly|nav|mec|cam|snd|set|radio|mine)$/.test(q) ? (k === 'v' || k === 'u' || k === 'fc' || k === 'syn' ? 'x' : k) : q); }
for (const o of [O.WIRES.NEEDS, O.WIRES.MODES]) walk(o, 'n'); for (const o of [O.WIRES.VEH, O.WIRES.CATS, O.WIRES.FCS]) for (const x of Object.values(o)) if (isPair(x)) pair(x);
for (const f of O.WIRES.FAMILY || []) if (isPair(f[2])) pair(f[2]);
for (const p of O.PROFILES.LIST) pair([p.fr, p.en]);
/* those given to I18N.pair in the code itself */
for (const f of fs.readdirSync(SRC).filter(x => x.endsWith('.js') && x !== 'i18n.js')) for (const m of fs.readFileSync(path.join(SRC, f), 'utf8').matchAll(/I18N\.pair\(\['((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'\]\)/g)) pair([m[1], m[2]]);
/* in the files of src/lang/, a pair is named "English | French" */
const flat = {ui:out.ui, ph:{}, msg:out.msg, col:out.col}; for (const v of Object.values(out.ph)) flat.ph[v[1] + ' | ' + v[0]] = v;
module.exports = flat;
if (require.main === module){
  const l = process.argv[2], dir = path.join(SRC, 'lang');
  if (!l) fs.writeFileSync(path.join(dir, 'keys.json'), JSON.stringify(Object.fromEntries(Object.entries(flat).map(([g, o]) => [g, Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v[1]]))])), null, 1) + '\n');
  else { const has = JSON.parse(fs.readFileSync(path.join(dir, l + '.json'), 'utf8')); for (const g of Object.keys(flat)){ for (const k of Object.keys(flat[g])) if (flat[g][k][1] && !(has[g] || {})[k]) console.log('missing', g, k, '=', flat[g][k][1]); for (const k of Object.keys(has[g] || {})) if (!flat[g][k]) console.log('useless', g, k); } }
}
